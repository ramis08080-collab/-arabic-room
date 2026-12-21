-- ============================================================================
-- ARABIC ROOM — Каскадное скрытие отключённых уровней (status = 'draft')
-- При переводе любого уровня (например, Уровня 0) в статус 'draft' от учеников
-- и гостей автоматически скрываются все его модули, главы, уроки, разделы,
-- реплики, эксклюзивные слова уровня, блоки грамматики, упражнения, экзамены
-- и ступень Уровня 0 во Вступительном тестировании.
-- При возврате уровня в 'published' всё содержимое возвращается одним кликом.
-- ============================================================================

-- 1. Приватные SECURITY DEFINER хелперы проверки каскадной публикации дерева
CREATE OR REPLACE FUNCTION private.is_module_tree_published(p_module_id integer)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.modules m
    JOIN public.levels lv ON lv.id = m.level_id
    WHERE m.id = p_module_id
      AND m.status = 'published'
      AND lv.status = 'published'
  );
$$;

CREATE OR REPLACE FUNCTION private.is_chapter_tree_published(p_chapter_id integer)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.chapters c
    JOIN public.modules m ON m.id = c.module_id
    JOIN public.levels lv ON lv.id = m.level_id
    WHERE c.id = p_chapter_id
      AND c.status = 'published'
      AND m.status = 'published'
      AND lv.status = 'published'
  );
$$;

CREATE OR REPLACE FUNCTION private.is_lesson_tree_published(p_lesson_id integer)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.lessons l
    JOIN public.chapters c ON c.id = l.chapter_id
    JOIN public.modules m ON m.id = c.module_id
    JOIN public.levels lv ON lv.id = m.level_id
    WHERE l.id = p_lesson_id
      AND l.status = 'published'
      AND c.status = 'published'
      AND m.status = 'published'
      AND lv.status = 'published'
  );
$$;

CREATE OR REPLACE FUNCTION private.is_exam_tree_published(
  p_level_id integer,
  p_module_id integer,
  p_chapter_id integer
)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    (
      p_level_id IS NULL
      OR EXISTS (
        SELECT 1 FROM public.levels lv
        WHERE lv.id = p_level_id AND lv.status = 'published'
      )
    )
    AND (
      p_module_id IS NULL
      OR private.is_module_tree_published(p_module_id)
    )
    AND (
      p_chapter_id IS NULL
      OR private.is_chapter_tree_published(p_chapter_id)
    );
$$;

REVOKE EXECUTE ON FUNCTION private.is_module_tree_published(integer) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION private.is_chapter_tree_published(integer) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION private.is_lesson_tree_published(integer) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION private.is_exam_tree_published(integer, integer, integer) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION private.is_module_tree_published(integer) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.is_chapter_tree_published(integer) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.is_lesson_tree_published(integer) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.is_exam_tree_published(integer, integer, integer) TO anon, authenticated, service_role;

-- 2. Обновляем RLS-политики чтения учебного дерева, контента уроков и экзаменов
DROP POLICY IF EXISTS "modules_select" ON public.modules;
CREATE POLICY "modules_select" ON public.modules FOR SELECT TO anon, authenticated
  USING (
    (SELECT private.is_module_tree_published(id))
    OR (SELECT private.is_admin())
    OR (SELECT private.is_teacher())
  );

DROP POLICY IF EXISTS "chapters_select" ON public.chapters;
CREATE POLICY "chapters_select" ON public.chapters FOR SELECT TO anon, authenticated
  USING (
    (SELECT private.is_chapter_tree_published(id))
    OR (SELECT private.is_admin())
    OR (SELECT private.is_teacher())
  );

DROP POLICY IF EXISTS "lessons_select" ON public.lessons;
CREATE POLICY "lessons_select" ON public.lessons FOR SELECT TO anon, authenticated
  USING (
    (SELECT private.is_lesson_tree_published(id))
    OR (SELECT private.is_admin())
    OR (SELECT private.is_teacher())
  );

DROP POLICY IF EXISTS "lesson_sections_select" ON public.lesson_sections;
CREATE POLICY "lesson_sections_select" ON public.lesson_sections FOR SELECT TO anon, authenticated
  USING (
    (SELECT private.is_lesson_tree_published(lesson_id))
    OR (SELECT private.is_admin())
    OR (SELECT private.is_teacher())
  );

DROP POLICY IF EXISTS "dialog_lines_select" ON public.dialog_lines;
CREATE POLICY "dialog_lines_select" ON public.dialog_lines FOR SELECT TO anon, authenticated
  USING (
    (SELECT private.is_lesson_tree_published(lesson_id))
    OR (SELECT private.is_admin())
    OR (SELECT private.is_teacher())
  );

DROP POLICY IF EXISTS "lesson_words_select" ON public.lesson_words;
CREATE POLICY "lesson_words_select" ON public.lesson_words FOR SELECT TO anon, authenticated
  USING (
    (SELECT private.is_lesson_tree_published(lesson_id))
    OR (SELECT private.is_admin())
    OR (SELECT private.is_teacher())
  );

DROP POLICY IF EXISTS "words_select" ON public.words;
CREATE POLICY "words_select" ON public.words FOR SELECT TO anon, authenticated
  USING (
    (SELECT private.is_admin())
    OR (SELECT private.is_teacher())
    OR (
      status = 'published'
      AND (
        NOT EXISTS (SELECT 1 FROM public.lesson_words lw WHERE lw.word_id = words.id)
        OR EXISTS (
          SELECT 1
          FROM public.lesson_words lw
          WHERE lw.word_id = words.id
            AND (SELECT private.is_lesson_tree_published(lw.lesson_id))
        )
      )
    )
  );

DROP POLICY IF EXISTS "grammar_blocks_select" ON public.grammar_blocks;
CREATE POLICY "grammar_blocks_select" ON public.grammar_blocks FOR SELECT TO anon, authenticated
  USING (
    (SELECT private.is_lesson_tree_published(lesson_id))
    OR (SELECT private.is_admin())
    OR (SELECT private.is_teacher())
  );

DROP POLICY IF EXISTS "exercises_select" ON public.exercises;
CREATE POLICY "exercises_select" ON public.exercises FOR SELECT TO anon, authenticated
  USING (
    (
      status = 'published'
      AND NOT is_exam_pool
      AND (lesson_id IS NULL OR (SELECT private.is_lesson_tree_published(lesson_id)))
    )
    OR (SELECT private.is_admin())
    OR (SELECT private.is_teacher())
  );

DROP POLICY IF EXISTS "exams_select" ON public.exams;
CREATE POLICY "exams_select" ON public.exams FOR SELECT TO anon, authenticated
  USING (
    (SELECT private.is_admin())
    OR (group_id IS NOT NULL AND (SELECT private.teaches_group(group_id)))
    OR (
      status = 'published'
      AND (SELECT private.is_exam_tree_published(level_id, module_id, chapter_id))
      AND (
        group_id IS NULL
        OR (
          (SELECT private.in_group(group_id))
          AND (student_ids IS NULL OR (SELECT auth.uid()) = ANY (student_ids))
        )
      )
    )
  );

-- 3. При регистрации нового ученика выбираем первый ОПУБЛИКОВАННЫЙ уровень (например, L1 если L0 отключён)
CREATE OR REPLACE FUNCTION private.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_lang text := coalesce(NEW.raw_user_meta_data->>'lang', 'ru');
  v_start_level integer;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.languages WHERE code = v_lang) THEN
    v_lang := 'ru';
  END IF;

  SELECT id INTO v_start_level
  FROM public.levels
  WHERE status = 'published'
  ORDER BY sort ASC, number ASC
  LIMIT 1;

  IF v_start_level IS NULL THEN
    SELECT id INTO v_start_level
    FROM public.levels
    ORDER BY sort ASC, number ASC
    LIMIT 1;
  END IF;

  INSERT INTO public.profiles (id, full_name, lang, current_level_id)
  VALUES (
    NEW.id,
    btrim(coalesce(
      nullif(NEW.raw_user_meta_data->>'full_name', ''),
      nullif(NEW.raw_user_meta_data->>'name', ''),
      ''
    )),
    v_lang,
    v_start_level
  );
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION private.handle_new_user() FROM PUBLIC, anon, authenticated;

-- 4. Обновляем RPC get_exam_questions: каскадная проверка уровня и пропуск ступени L0 во вступительном тесте, если L0 отключён
CREATE OR REPLACE FUNCTION public.get_exam_questions(p_exam_id uuid)
RETURNS SETOF public.exercises
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_is_admin boolean := (v_uid IS NOT NULL AND (SELECT private.is_admin()));
  v_exam public.exams;
  v_limit integer;
BEGIN
  SELECT * INTO v_exam FROM public.exams WHERE id = p_exam_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Экзамен не найден';
  END IF;

  IF NOT (
    v_is_admin
    OR (v_uid IS NOT NULL AND v_exam.group_id IS NOT NULL AND (SELECT private.teaches_group(v_exam.group_id)))
    OR (
      v_exam.status = 'published'
      AND (SELECT private.is_exam_tree_published(v_exam.level_id, v_exam.module_id, v_exam.chapter_id))
      AND (
        v_exam.group_id IS NULL
        OR (
          v_uid IS NOT NULL
          AND (SELECT private.in_group(v_exam.group_id))
          AND (v_exam.student_ids IS NULL OR v_uid = ANY (v_exam.student_ids))
        )
      )
    )
  ) THEN
    RAISE EXCEPTION 'Нет доступа к этому экзамену';
  END IF;

  v_limit := greatest(3, least(40, coalesce((v_exam.config->>'question_count')::integer, 12)));

  -- Вступительный тест: если Уровень 0 отключён (draft), вопросы ступени 0 не задаются
  IF v_exam.scope = 'placement' THEN
    RETURN QUERY
      SELECT e.*
      FROM public.exercises e
      WHERE e.is_exam_pool = true
        AND e.lesson_id IS NULL
        AND e.status = 'published'
        AND (e.payload ? 'placement_tier')
        AND (
          coalesce((e.payload->>'placement_tier')::integer, 0) > 0
          OR EXISTS (
            SELECT 1 FROM public.levels lv
            WHERE lv.number = 0 AND lv.status = 'published'
          )
        )
      ORDER BY e.sort ASC;
    RETURN;
  END IF;

  -- Экзамен после главы
  IF v_exam.scope = 'chapter' AND v_exam.chapter_id IS NOT NULL THEN
    RETURN QUERY
      SELECT e.*
      FROM public.exercises e
      JOIN public.lessons l ON l.id = e.lesson_id
      WHERE l.chapter_id = v_exam.chapter_id
        AND (v_is_admin OR (SELECT private.is_lesson_tree_published(l.id)))
        AND e.status = 'published'
        AND e.type <> 'pronunciation_repeat'
      ORDER BY e.is_exam_pool DESC, random()
      LIMIT v_limit;
    RETURN;
  END IF;

  -- Экзамен после модуля
  IF v_exam.scope = 'module' AND v_exam.module_id IS NOT NULL THEN
    RETURN QUERY
      SELECT e.*
      FROM public.exercises e
      JOIN public.lessons l ON l.id = e.lesson_id
      JOIN public.chapters c ON c.id = l.chapter_id
      WHERE c.module_id = v_exam.module_id
        AND (v_is_admin OR (SELECT private.is_lesson_tree_published(l.id)))
        AND e.status = 'published'
        AND e.type <> 'pronunciation_repeat'
      ORDER BY e.is_exam_pool DESC, random()
      LIMIT v_limit;
    RETURN;
  END IF;

  -- Итоговый экзамен после уровня
  IF v_exam.scope = 'level' AND v_exam.level_id IS NOT NULL THEN
    RETURN QUERY
      SELECT e.*
      FROM public.exercises e
      JOIN public.lessons l ON l.id = e.lesson_id
      JOIN public.chapters c ON c.id = l.chapter_id
      JOIN public.modules m ON m.id = c.module_id
      WHERE m.level_id = v_exam.level_id
        AND (v_is_admin OR (SELECT private.is_lesson_tree_published(l.id)))
        AND e.status = 'published'
        AND e.type <> 'pronunciation_repeat'
      ORDER BY e.is_exam_pool DESC, random()
      LIMIT v_limit;
    RETURN;
  END IF;

  -- Авторский экзамен преподавателя / администратора
  RETURN QUERY
    SELECT e.*
    FROM public.exercises e
    LEFT JOIN public.lessons l ON l.id = e.lesson_id
    LEFT JOIN public.chapters c ON c.id = l.chapter_id
    LEFT JOIN public.modules m ON m.id = c.module_id
    WHERE e.status = 'published'
      AND e.type <> 'pronunciation_repeat'
      AND (l.id IS NULL OR v_is_admin OR (SELECT private.is_lesson_tree_published(l.id)))
      AND (
        (v_exam.chapter_id IS NOT NULL AND l.chapter_id = v_exam.chapter_id)
        OR (v_exam.module_id IS NOT NULL AND c.module_id = v_exam.module_id)
        OR (v_exam.level_id IS NOT NULL AND m.level_id = v_exam.level_id)
        OR (v_exam.chapter_id IS NULL AND v_exam.module_id IS NULL AND v_exam.level_id IS NULL AND e.lesson_id IS NOT NULL)
      )
    ORDER BY random()
    LIMIT v_limit;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_exam_questions(uuid) TO anon, authenticated, service_role;
