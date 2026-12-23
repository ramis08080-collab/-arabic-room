-- Support selecting multiple lessons per homework assignment (lesson_ids integer[])
BEGIN;

ALTER TABLE public.assignments
  ADD COLUMN IF NOT EXISTS lesson_ids integer[];

-- Backfill lesson_ids from existing lesson_id where present
UPDATE public.assignments
SET lesson_ids = ARRAY[lesson_id]
WHERE lesson_id IS NOT NULL AND lesson_ids IS NULL;

DROP FUNCTION IF EXISTS public.create_group_assignment(uuid, integer, text, text, integer, text, date, text, boolean);

CREATE OR REPLACE FUNCTION public.create_group_assignment(
  p_group_id uuid,
  p_lesson_id integer,
  p_title text,
  p_type text,
  p_question_count integer DEFAULT 8,
  p_instructions text DEFAULT NULL,
  p_due_date date DEFAULT NULL,
  p_ref_body text DEFAULT NULL,
  p_notify boolean DEFAULT true,
  p_lesson_ids integer[] DEFAULT NULL
)
RETURNS public.assignments
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_row public.assignments;
  v_qcount smallint := greatest(1, least(coalesce(p_question_count, 8), 30))::smallint;
  v_due_str text;
  v_lids integer[];
  v_primary_lid integer;
BEGIN
  IF (SELECT auth.uid()) IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;
  IF NOT (SELECT private.teaches_group(p_group_id)) THEN
    RAISE EXCEPTION 'Нет прав на создание задания в этой группе';
  END IF;
  IF p_type NOT IN ('written', 'mix', 'grammar', 'translate', 'ar2ru', 'reading', 'listen_pick', 'build_sentence', 'ru2ar', 'cards') THEN
    RAISE EXCEPTION 'Недопустимый тип домашнего задания';
  END IF;

  IF coalesce(array_length(p_lesson_ids, 1), 0) > 0 THEN
    SELECT array_agg(DISTINCT x ORDER BY x) INTO v_lids FROM unnest(p_lesson_ids) AS x WHERE x IS NOT NULL;
    v_primary_lid := v_lids[1];
  ELSIF p_lesson_id IS NOT NULL THEN
    v_lids := ARRAY[p_lesson_id];
    v_primary_lid := p_lesson_id;
  ELSE
    v_lids := NULL;
    v_primary_lid := NULL;
  END IF;

  INSERT INTO public.assignments (group_id, lesson_id, lesson_ids, title, type, question_count, instructions, due_date)
  VALUES (
    p_group_id,
    v_primary_lid,
    v_lids,
    btrim(p_title),
    p_type,
    v_qcount,
    nullif(btrim(coalesce(p_instructions, '')), ''),
    p_due_date
  )
  RETURNING * INTO v_row;

  IF nullif(btrim(coalesce(p_ref_body, '')), '') IS NOT NULL THEN
    INSERT INTO public.assignment_refs (assignment_id, body)
    VALUES (v_row.id, btrim(p_ref_body))
    ON CONFLICT (assignment_id) DO UPDATE SET body = EXCLUDED.body;
  END IF;

  IF coalesce(p_notify, true) THEN
    v_due_str := CASE WHEN p_due_date IS NOT NULL THEN ' Срок сдачи: ' || to_char(p_due_date, 'DD.MM.YYYY') || '.' ELSE '' END;
    PERFORM public.send_teacher_message(
      left('Новое задание: ' || v_row.title, 120),
      coalesce(v_row.instructions, 'Откройте раздел «Мои задания» в Личном кабинете для выполнения.') || v_due_str,
      'group',
      p_group_id::text,
      v_row.id
    );
  END IF;

  RETURN v_row;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.create_group_assignment(uuid, integer, text, text, integer, text, date, text, boolean, integer[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_group_assignment(uuid, integer, text, text, integer, text, date, text, boolean, integer[]) TO authenticated, service_role;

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
      OR (v_a.type = 'build_sentence' AND ex.type IN ('build_sentence', 'compose_sentence'))
      OR ex.type = v_a.type
    )
  ORDER BY random()
  LIMIT greatest(1, coalesce(v_a.question_count, 8));
END;
$$;

COMMIT;
