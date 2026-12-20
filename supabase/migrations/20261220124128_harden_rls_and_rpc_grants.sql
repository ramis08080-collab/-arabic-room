-- ============================================================================
-- Оптимизация RLS-политик (устранение multiple_permissive_policies)
-- и ужесточение прав вызова SECURITY DEFINER функций по результатам db advisors
-- ============================================================================

-- 1. Переносим триггерную функцию handle_new_user в закрытую схему private
CREATE OR REPLACE FUNCTION private.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_lang text := coalesce(NEW.raw_user_meta_data->>'lang', 'ru');
  v_level0 integer;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.languages WHERE code = v_lang) THEN
    v_lang := 'ru';
  END IF;
  SELECT id INTO v_level0 FROM public.levels WHERE number = 0 LIMIT 1;

  INSERT INTO public.profiles (id, full_name, lang, current_level_id)
  VALUES (
    NEW.id,
    btrim(coalesce(
      nullif(NEW.raw_user_meta_data->>'full_name', ''),
      nullif(NEW.raw_user_meta_data->>'name', ''),
      ''
    )),
    v_lang,
    v_level0
  );
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION private.handle_new_user() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION private.handle_new_user();

DROP FUNCTION IF EXISTS public.handle_new_user();

-- 2. Запрещаем анонимный вызов RPC claim_initial_admin и join_group
REVOKE EXECUTE ON FUNCTION public.claim_initial_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.claim_initial_admin() TO authenticated;

REVOKE EXECUTE ON FUNCTION public.join_group(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.join_group(text) TO authenticated;

-- 3. Разделяем FOR ALL на INSERT / UPDATE / DELETE, чтобы на SELECT работала ровно одна политика
DO $$
DECLARE
  t text;
  admin_tables text[] := ARRAY[
    'languages', 'characters', 'levels', 'modules', 'chapters', 'lessons',
    'lesson_sections', 'dialog_lines', 'line_parts', 'words', 'lesson_words',
    'word_examples', 'grammar_blocks', 'exercises', 'islamic_sources',
    'content_source_links', 'translations'
  ];
BEGIN
  FOREACH t IN ARRAY admin_tables LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I;', t || '_admin_write', t);
    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR INSERT TO authenticated WITH CHECK ((SELECT private.is_admin()));',
      t || '_admin_insert', t
    );
    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR UPDATE TO authenticated USING ((SELECT private.is_admin())) WITH CHECK ((SELECT private.is_admin()));',
      t || '_admin_update', t
    );
    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR DELETE TO authenticated USING ((SELECT private.is_admin()));',
      t || '_admin_delete', t
    );
  END LOOP;
END $$;

-- 4. Объединяем двойные UPDATE-политики на profiles в одну
DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
DROP POLICY IF EXISTS "profiles_admin_update" ON public.profiles;
CREATE POLICY "profiles_update" ON public.profiles FOR UPDATE TO authenticated
  USING (id = (SELECT auth.uid()) OR (SELECT private.is_admin()))
  WITH CHECK (
    (SELECT private.is_admin())
    OR (
      id = (SELECT auth.uid())
      AND role = (SELECT p.role FROM public.profiles p WHERE p.id = (SELECT auth.uid()))
    )
  );

-- 5. Объединяем SELECT и разделяем запись на таблицах прогресса ученика
DO $$
DECLARE
  t text;
  prog_tables text[] := ARRAY[
    'word_progress', 'review_history', 'daily_log', 'lesson_progress', 'skill_sessions', 'exam_attempts'
  ];
BEGIN
  FOREACH t IN ARRAY prog_tables LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I;', t || '_own', t);
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I;', t || '_teacher_read', t);
    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR SELECT TO authenticated USING (student_id = (SELECT auth.uid()) OR (SELECT private.teaches_student(student_id)));',
      t || '_select', t
    );
    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR INSERT TO authenticated WITH CHECK (student_id = (SELECT auth.uid()));',
      t || '_insert', t
    );
    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR UPDATE TO authenticated USING (student_id = (SELECT auth.uid())) WITH CHECK (student_id = (SELECT auth.uid()));',
      t || '_update', t
    );
    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR DELETE TO authenticated USING (student_id = (SELECT auth.uid()));',
      t || '_delete', t
    );
  END LOOP;
END $$;

-- 6. Разделяем FOR ALL на assignments, assignment_refs и exams
DROP POLICY IF EXISTS "assignments_teacher_write" ON public.assignments;
CREATE POLICY "assignments_teacher_insert" ON public.assignments FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.teaches_group(group_id)));
CREATE POLICY "assignments_teacher_update" ON public.assignments FOR UPDATE TO authenticated
  USING ((SELECT private.teaches_group(group_id))) WITH CHECK ((SELECT private.teaches_group(group_id)));
CREATE POLICY "assignments_teacher_delete" ON public.assignments FOR DELETE TO authenticated
  USING ((SELECT private.teaches_group(group_id)));

DROP POLICY IF EXISTS "assignment_refs_teacher_write" ON public.assignment_refs;
CREATE POLICY "assignment_refs_teacher_insert" ON public.assignment_refs FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.assignments a WHERE a.id = assignment_refs.assignment_id AND (SELECT private.teaches_group(a.group_id))));
CREATE POLICY "assignment_refs_teacher_update" ON public.assignment_refs FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.assignments a WHERE a.id = assignment_refs.assignment_id AND (SELECT private.teaches_group(a.group_id))))
  WITH CHECK (EXISTS (SELECT 1 FROM public.assignments a WHERE a.id = assignment_refs.assignment_id AND (SELECT private.teaches_group(a.group_id))));
CREATE POLICY "assignment_refs_teacher_delete" ON public.assignment_refs FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.assignments a WHERE a.id = assignment_refs.assignment_id AND (SELECT private.teaches_group(a.group_id))));

DROP POLICY IF EXISTS "exams_write" ON public.exams;
CREATE POLICY "exams_insert" ON public.exams FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_admin()) OR (group_id IS NOT NULL AND (SELECT private.teaches_group(group_id))));
CREATE POLICY "exams_update" ON public.exams FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()) OR (group_id IS NOT NULL AND (SELECT private.teaches_group(group_id))))
  WITH CHECK ((SELECT private.is_admin()) OR (group_id IS NOT NULL AND (SELECT private.teaches_group(group_id))));
CREATE POLICY "exams_delete" ON public.exams FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()) OR (group_id IS NOT NULL AND (SELECT private.teaches_group(group_id))));
