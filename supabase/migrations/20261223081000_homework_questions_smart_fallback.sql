-- Smart fallback for get_homework_questions: if selected lessons have 0 exercises of the narrow type, fall back to all exercises in those same selected lessons
BEGIN;

CREATE OR REPLACE FUNCTION public.get_homework_questions(p_assignment_id uuid)
RETURNS SETOF public.exercises
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_a public.assignments;
  v_level_id integer;
  v_has_lids boolean;
  v_limit integer;
BEGIN
  IF (SELECT auth.uid()) IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT * INTO v_a FROM public.assignments WHERE id = p_assignment_id;
  IF v_a.id IS NULL THEN
    RAISE EXCEPTION 'Задание не найдено';
  END IF;

  IF NOT ((SELECT private.in_group(v_a.group_id)) OR (SELECT private.teaches_group(v_a.group_id))) THEN
    RAISE EXCEPTION 'Нет доступа к этому заданию';
  END IF;

  SELECT current_level_id INTO v_level_id FROM public.groups WHERE id = v_a.group_id;
  v_has_lids := coalesce(array_length(v_a.lesson_ids, 1), 0) > 0;
  v_limit := greatest(1, coalesce(v_a.question_count, 8));

  -- 1. Try matching the exact requested exercise format within the selected lessons (or group level)
  RETURN QUERY
  SELECT ex.*
  FROM public.exercises ex
  LEFT JOIN public.lessons l ON l.id = ex.lesson_id
  LEFT JOIN public.chapters ch ON ch.id = l.chapter_id
  LEFT JOIN public.modules m ON m.id = ch.module_id
  WHERE ex.status = 'published'
    AND ex.type <> 'pronunciation_repeat'
    AND (
      (v_has_lids AND ex.lesson_id = ANY(v_a.lesson_ids))
      OR (NOT v_has_lids AND v_a.lesson_id IS NOT NULL AND ex.lesson_id = v_a.lesson_id)
      OR (NOT v_has_lids AND v_a.lesson_id IS NULL AND (v_level_id IS NULL OR m.level_id = v_level_id))
    )
    AND (
      v_a.type IN ('mix', 'cards')
      OR (v_a.type = 'grammar' AND ex.type IN ('grammar_choice', 'fill_blank'))
      OR (v_a.type IN ('translate', 'ru2ar') AND ex.type IN ('translate_sentence', 'ru2ar'))
      OR (v_a.type = 'ar2ru' AND ex.type IN ('ar2ru', 'matching'))
      OR (v_a.type = 'reading' AND ex.type IN ('reading_comprehension', 'dialog_comprehension'))
      OR (v_a.type = 'listen_pick' AND ex.type IN ('listen_pick', 'dictation'))
      OR (v_a.type = 'build_sentence' AND ex.type IN ('build_sentence', 'compose_sentence', 'translate_sentence'))
      OR ex.type = v_a.type
    )
  ORDER BY random()
  LIMIT v_limit;

  IF FOUND THEN
    RETURN;
  END IF;

  -- 2. Fallback: return any published exercises from those exact selected lessons (or group level)
  RETURN QUERY
  SELECT ex.*
  FROM public.exercises ex
  LEFT JOIN public.lessons l ON l.id = ex.lesson_id
  LEFT JOIN public.chapters ch ON ch.id = l.chapter_id
  LEFT JOIN public.modules m ON m.id = ch.module_id
  WHERE ex.status = 'published'
    AND ex.type <> 'pronunciation_repeat'
    AND (
      (v_has_lids AND ex.lesson_id = ANY(v_a.lesson_ids))
      OR (NOT v_has_lids AND v_a.lesson_id IS NOT NULL AND ex.lesson_id = v_a.lesson_id)
      OR (NOT v_has_lids AND v_a.lesson_id IS NULL AND (v_level_id IS NULL OR m.level_id = v_level_id))
    )
  ORDER BY random()
  LIMIT v_limit;
END;
$$;

COMMIT;
