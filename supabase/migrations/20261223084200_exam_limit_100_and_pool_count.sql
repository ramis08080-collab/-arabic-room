-- Raise exam random question limit from 40 to 100 and add live pool counter RPC for teachers/admins
BEGIN;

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

  v_limit := greatest(3, least(100, coalesce((v_exam.config->>'question_count')::integer, 12)));

  -- Вступительный тест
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
        OR (v_exam.chapter_id IS NULL AND v_exam.module_id IS NOT NULL AND c.module_id = v_exam.module_id)
        OR (v_exam.chapter_id IS NULL AND v_exam.module_id IS NULL AND v_exam.level_id IS NOT NULL AND m.level_id = v_exam.level_id)
        OR (v_exam.chapter_id IS NULL AND v_exam.module_id IS NULL AND v_exam.level_id IS NULL AND e.lesson_id IS NOT NULL)
      )
    ORDER BY random()
    LIMIT v_limit;
END;
$$;

CREATE OR REPLACE FUNCTION public.count_exam_pool_questions(
  p_level_id integer DEFAULT NULL,
  p_module_id integer DEFAULT NULL,
  p_chapter_id integer DEFAULT NULL
)
RETURNS integer
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_cnt integer := 0;
BEGIN
  SELECT count(*)::integer
  INTO v_cnt
  FROM public.exercises e
  JOIN public.lessons l ON l.id = e.lesson_id
  JOIN public.chapters c ON c.id = l.chapter_id
  JOIN public.modules m ON m.id = c.module_id
  JOIN public.levels lv ON lv.id = m.level_id
  WHERE e.status = 'published'
    AND e.type <> 'pronunciation_repeat'
    AND l.status = 'published'
    AND c.status = 'published'
    AND m.status = 'published'
    AND lv.status = 'published'
    AND (
      (p_chapter_id IS NOT NULL AND l.chapter_id = p_chapter_id)
      OR (p_chapter_id IS NULL AND p_module_id IS NOT NULL AND c.module_id = p_module_id)
      OR (p_chapter_id IS NULL AND p_module_id IS NULL AND p_level_id IS NOT NULL AND m.level_id = p_level_id)
      OR (p_chapter_id IS NULL AND p_module_id IS NULL AND p_level_id IS NULL)
    );

  RETURN coalesce(v_cnt, 0);
END;
$$;

REVOKE EXECUTE ON FUNCTION public.count_exam_pool_questions(integer, integer, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.count_exam_pool_questions(integer, integer, integer) TO authenticated, service_role;

COMMIT;
