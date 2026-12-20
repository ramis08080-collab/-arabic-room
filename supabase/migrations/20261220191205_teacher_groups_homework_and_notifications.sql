-- ============================================================================
-- ARABIC ROOM — Этап 7.4: Панель преподавателя, учебные группы, журнал
-- успеваемости, интерактивные и письменные ДЗ (с фото тетради) и уведомления
-- ============================================================================

-- 1. Индекс очереди непроверенных письменных работ для быстрого журнала учителя
CREATE INDEX IF NOT EXISTS written_subs_pending_idx
  ON public.written_subs (assignment_id, submitted_at DESC)
  WHERE status = 'accepted' AND reviewed_at IS NULL;

-- 2. Доработка Storage RLS для защищённого бакета homework (фото тетрадей и эталоны ответов)
DROP POLICY IF EXISTS "storage_hw_read" ON storage.objects;
CREATE POLICY "storage_hw_read" ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'homework'
    AND (
      (storage.foldername(name))[1] = ((SELECT auth.uid()))::text
      OR EXISTS (
        SELECT 1 FROM public.assignments a
        WHERE (a.id)::text = (storage.foldername(objects.name))[2]
          AND (SELECT private.teaches_group(a.group_id))
      )
      OR (
        (storage.foldername(name))[1] = 'ref'
        AND EXISTS (
          SELECT 1 FROM public.written_subs ws
          WHERE (ws.assignment_id)::text = (storage.foldername(objects.name))[2]
            AND ws.student_id = (SELECT auth.uid())
        )
      )
    )
  );

DROP POLICY IF EXISTS "storage_hw_update" ON storage.objects;
CREATE POLICY "storage_hw_update" ON storage.objects FOR UPDATE TO authenticated
  USING (
    bucket_id = 'homework'
    AND (
      (storage.foldername(name))[1] = ((SELECT auth.uid()))::text
      OR ((storage.foldername(name))[1] = 'ref' AND (SELECT private.is_teacher()))
    )
  )
  WITH CHECK (
    bucket_id = 'homework'
    AND (
      (storage.foldername(name))[1] = ((SELECT auth.uid()))::text
      OR ((storage.foldername(name))[1] = 'ref' AND (SELECT private.is_teacher()))
    )
  );

DROP POLICY IF EXISTS "storage_hw_delete" ON storage.objects;
CREATE POLICY "storage_hw_delete" ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'homework'
    AND (
      (storage.foldername(name))[1] = ((SELECT auth.uid()))::text
      OR ((storage.foldername(name))[1] = 'ref' AND (SELECT private.is_teacher()))
    )
  );

-- 3. Перевыпуск 6-значного кода приглашения группы
CREATE OR REPLACE FUNCTION public.regenerate_group_invite_code(p_group_id uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_code text;
  v_attempt int := 0;
  i int;
BEGIN
  IF (SELECT auth.uid()) IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;
  IF NOT (SELECT private.teaches_group(p_group_id)) THEN
    RAISE EXCEPTION 'Нет прав на управление этой группой';
  END IF;

  LOOP
    v_attempt := v_attempt + 1;
    v_code := '';
    FOR i IN 1..6 LOOP
      v_code := v_code || substr(v_alphabet, 1 + floor(random() * length(v_alphabet))::int, 1);
    END LOOP;

    EXIT WHEN NOT EXISTS (SELECT 1 FROM public.groups WHERE invite_code = v_code) OR v_attempt > 20;
  END LOOP;

  UPDATE public.groups
  SET invite_code = v_code
  WHERE id = p_group_id;

  RETURN v_code;
END;
$$;

-- 4. Выход ученика из группы с автоматическим обновлением study_mode
CREATE OR REPLACE FUNCTION public.leave_group(p_group_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  DELETE FROM public.group_members
  WHERE group_id = p_group_id AND student_id = v_uid;

  IF NOT EXISTS (SELECT 1 FROM public.group_members WHERE student_id = v_uid) THEN
    UPDATE public.profiles SET study_mode = 'solo' WHERE id = v_uid;
  END IF;
END;
$$;

-- 5. Агрегированный журнал успеваемости учеников группы без N+1 запросов
CREATE OR REPLACE FUNCTION public.get_group_gradebook(p_group_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_result jsonb;
BEGIN
  IF (SELECT auth.uid()) IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;
  IF NOT (SELECT private.teaches_group(p_group_id)) THEN
    RAISE EXCEPTION 'Нет прав на просмотр журнала этой группы';
  END IF;

  WITH members AS (
    SELECT
      gm.student_id,
      gm.joined_at,
      p.full_name,
      p.xp,
      p.streak,
      p.last_active,
      p.current_level_id,
      lv.title AS level_title
    FROM public.group_members gm
    JOIN public.profiles p ON p.id = gm.student_id
    LEFT JOIN public.levels lv ON lv.id = p.current_level_id
    WHERE gm.group_id = p_group_id
  ),
  lp_agg AS (
    SELECT
      lp.student_id,
      count(*) FILTER (WHERE lp.best_score >= 70 OR lp.completed_at IS NOT NULL)::int AS lessons_completed,
      count(*) FILTER (WHERE lp.golden)::int AS golden_lessons,
      coalesce(round(avg(lp.best_score))::int, 0) AS avg_lesson_score
    FROM public.lesson_progress lp
    WHERE lp.student_id IN (SELECT student_id FROM members)
    GROUP BY lp.student_id
  ),
  wp_agg AS (
    SELECT
      wp.student_id,
      count(*) FILTER (WHERE wp.known OR wp.stage >= 3)::int AS words_learned,
      count(*) FILTER (WHERE NOT wp.known AND wp.stage BETWEEN 1 AND 2)::int AS words_learning
    FROM public.word_progress wp
    WHERE wp.student_id IN (SELECT student_id FROM members)
    GROUP BY wp.student_id
  ),
  ex_agg AS (
    SELECT
      ea.student_id,
      count(*) FILTER (WHERE ea.passed)::int AS exams_passed,
      max(ea.score_pct)::int AS best_exam_score
    FROM public.exam_attempts ea
    WHERE ea.student_id IN (SELECT student_id FROM members)
    GROUP BY ea.student_id
  ),
  hw_quiz_agg AS (
    SELECT
      s.student_id,
      count(*)::int AS quiz_submitted,
      coalesce(round(avg(s.score))::int, 0) AS avg_quiz_score
    FROM public.submissions s
    JOIN public.assignments a ON a.id = s.assignment_id
    WHERE a.group_id = p_group_id
    GROUP BY s.student_id
  ),
  hw_written_agg AS (
    SELECT
      ws.student_id,
      count(*)::int AS written_submitted,
      count(*) FILTER (WHERE ws.status = 'checked')::int AS written_checked,
      count(*) FILTER (WHERE ws.status = 'accepted' AND ws.reviewed_at IS NULL)::int AS written_pending
    FROM public.written_subs ws
    JOIN public.assignments a ON a.id = ws.assignment_id
    WHERE a.group_id = p_group_id
    GROUP BY ws.student_id
  )
  SELECT coalesce(
    jsonb_agg(
      jsonb_build_object(
        'student_id', m.student_id,
        'full_name', m.full_name,
        'joined_at', m.joined_at,
        'xp', m.xp,
        'streak', m.streak,
        'last_active', m.last_active,
        'current_level_id', m.current_level_id,
        'level_title', m.level_title,
        'lessons_completed', coalesce(lp.lessons_completed, 0),
        'golden_lessons', coalesce(lp.golden_lessons, 0),
        'avg_lesson_score', coalesce(lp.avg_lesson_score, 0),
        'words_learned', coalesce(wp.words_learned, 0),
        'words_learning', coalesce(wp.words_learning, 0),
        'exams_passed', coalesce(ex.exams_passed, 0),
        'best_exam_score', ex.best_exam_score,
        'hw_submitted', coalesce(hq.quiz_submitted, 0) + coalesce(hw.written_submitted, 0),
        'avg_quiz_score', hq.avg_quiz_score,
        'written_checked', coalesce(hw.written_checked, 0),
        'written_pending', coalesce(hw.written_pending, 0)
      )
      ORDER BY m.xp DESC, m.joined_at ASC
    ),
    '[]'::jsonb
  )
  INTO v_result
  FROM members m
  LEFT JOIN lp_agg lp ON lp.student_id = m.student_id
  LEFT JOIN wp_agg wp ON wp.student_id = m.student_id
  LEFT JOIN ex_agg ex ON ex.student_id = m.student_id
  LEFT JOIN hw_quiz_agg hq ON hq.student_id = m.student_id
  LEFT JOIN hw_written_agg hw ON hw.student_id = m.student_id;

  RETURN v_result;
END;
$$;

-- 6. Рассылка объявлений и уведомлений от преподавателя / администратора
CREATE OR REPLACE FUNCTION public.send_teacher_message(
  p_title text,
  p_body text DEFAULT '',
  p_audience text DEFAULT 'group',
  p_audience_ref text DEFAULT NULL,
  p_assignment_id uuid DEFAULT NULL
)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_is_admin boolean := (SELECT private.is_admin());
  v_title text := btrim(coalesce(p_title, ''));
  v_body text := left(btrim(coalesce(p_body, '')), 4000);
  v_label text := '';
  v_gid uuid;
  v_sid uuid;
  v_msg_id uuid;
  v_count integer := 0;
BEGIN
  IF v_uid IS NULL OR NOT (SELECT private.is_teacher()) THEN
    RAISE EXCEPTION 'Отправлять уведомления могут только преподаватели и администраторы';
  END IF;
  IF length(v_title) < 1 OR length(v_title) > 120 THEN
    RAISE EXCEPTION 'Заголовок уведомления должен быть от 1 до 120 символов';
  END IF;
  IF p_audience NOT IN ('all', 'section', 'group', 'student') THEN
    RAISE EXCEPTION 'Недопустимый тип аудитории';
  END IF;

  IF p_audience = 'group' THEN
    v_gid := p_audience_ref::uuid;
    IF NOT (SELECT private.teaches_group(v_gid)) THEN
      RAISE EXCEPTION 'Нет прав на рассылку в указанную группу';
    END IF;
    SELECT 'Группа: ' || name INTO v_label FROM public.groups WHERE id = v_gid;
  ELSIF p_audience = 'student' THEN
    v_sid := p_audience_ref::uuid;
    IF NOT (v_is_admin OR (SELECT private.teaches_student(v_sid))) THEN
      RAISE EXCEPTION 'Нет прав на отправку сообщения этому ученику';
    END IF;
    SELECT 'Лично: ' || coalesce(nullif(full_name, ''), 'Ученик') INTO v_label FROM public.profiles WHERE id = v_sid;
  ELSIF p_audience = 'section' THEN
    IF p_audience_ref NOT IN ('male', 'female') THEN
      RAISE EXCEPTION 'Для секции укажите male или female';
    END IF;
    v_label := CASE WHEN p_audience_ref = 'male' THEN 'Мужские группы' ELSE 'Женские группы' END;
  ELSE
    v_label := CASE WHEN v_is_admin THEN 'Все ученики платформы' ELSE 'Все ученики моих групп' END;
  END IF;

  INSERT INTO public.messages (sender_id, title, body, assignment_id, audience, audience_ref, audience_label)
  VALUES (v_uid, v_title, v_body, p_assignment_id, p_audience, p_audience_ref, v_label)
  RETURNING id INTO v_msg_id;

  IF p_audience = 'group' THEN
    INSERT INTO public.message_recipients (message_id, student_id)
    SELECT v_msg_id, gm.student_id
    FROM public.group_members gm
    WHERE gm.group_id = v_gid
    ON CONFLICT DO NOTHING;
  ELSIF p_audience = 'student' THEN
    INSERT INTO public.message_recipients (message_id, student_id)
    VALUES (v_msg_id, v_sid)
    ON CONFLICT DO NOTHING;
  ELSIF p_audience = 'section' THEN
    INSERT INTO public.message_recipients (message_id, student_id)
    SELECT DISTINCT v_msg_id, gm.student_id
    FROM public.group_members gm
    JOIN public.groups g ON g.id = gm.group_id
    WHERE g.archived_at IS NULL
      AND g.section = p_audience_ref
      AND (v_is_admin OR g.teacher_id = v_uid)
    ON CONFLICT DO NOTHING;
  ELSE
    IF v_is_admin THEN
      INSERT INTO public.message_recipients (message_id, student_id)
      SELECT v_msg_id, p.id
      FROM public.profiles p
      WHERE p.id <> v_uid
      ON CONFLICT DO NOTHING;
    ELSE
      INSERT INTO public.message_recipients (message_id, student_id)
      SELECT DISTINCT v_msg_id, gm.student_id
      FROM public.group_members gm
      JOIN public.groups g ON g.id = gm.group_id
      WHERE g.archived_at IS NULL AND g.teacher_id = v_uid
      ON CONFLICT DO NOTHING;
    END IF;
  END IF;

  GET DIAGNOSTICS v_count = ROW_COUNT;
  RETURN v_count;
END;
$$;

-- 7. Создание домашнего задания (с эталоном ответа и авто-уведомлением группы)
CREATE OR REPLACE FUNCTION public.create_group_assignment(
  p_group_id uuid,
  p_lesson_id integer,
  p_title text,
  p_type text,
  p_question_count integer DEFAULT 8,
  p_instructions text DEFAULT NULL,
  p_due_date date DEFAULT NULL,
  p_ref_body text DEFAULT NULL,
  p_notify boolean DEFAULT true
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
BEGIN
  IF (SELECT auth.uid()) IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;
  IF NOT (SELECT private.teaches_group(p_group_id)) THEN
    RAISE EXCEPTION 'Нет прав на создание задания в этой группе';
  END IF;
  IF p_type NOT IN ('mix', 'ar2ru', 'ru2ar', 'listen_pick', 'build_sentence', 'cards', 'written') THEN
    RAISE EXCEPTION 'Недопустимый тип домашнего задания';
  END IF;

  INSERT INTO public.assignments (group_id, lesson_id, title, type, question_count, instructions, due_date)
  VALUES (
    p_group_id,
    p_lesson_id,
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

-- 8. Выдача вопросов интерактивного домашнего задания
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

  RETURN QUERY
  SELECT ex.*
  FROM public.exercises ex
  LEFT JOIN public.lessons l ON l.id = ex.lesson_id
  LEFT JOIN public.chapters ch ON ch.id = l.chapter_id
  LEFT JOIN public.modules m ON m.id = ch.module_id
  WHERE ex.status = 'published'
    AND ex.type <> 'pronunciation_repeat'
    AND (v_a.lesson_id IS NULL OR ex.lesson_id = v_a.lesson_id)
    AND (v_a.lesson_id IS NOT NULL OR v_level_id IS NULL OR m.level_id = v_level_id)
    AND (
      v_a.type IN ('mix', 'cards')
      OR ex.type = v_a.type
    )
  ORDER BY random()
  LIMIT greatest(1, coalesce(v_a.question_count, 8));
END;
$$;

-- 9. Сдача интерактивного домашнего задания (+25 XP за первое выполнение)
CREATE OR REPLACE FUNCTION public.submit_homework_quiz(
  p_assignment_id uuid,
  p_score integer,
  p_answers jsonb DEFAULT '[]'::jsonb
)
RETURNS public.submissions
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_a public.assignments;
  v_tz text;
  v_today date;
  v_clamped smallint := greatest(0, least(coalesce(p_score, 0), 100))::smallint;
  v_row public.submissions;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT * INTO v_a FROM public.assignments WHERE id = p_assignment_id;
  IF v_a.id IS NULL THEN
    RAISE EXCEPTION 'Задание не найдено';
  END IF;
  IF NOT ((SELECT private.in_group(v_a.group_id)) OR (SELECT private.teaches_group(v_a.group_id))) THEN
    RAISE EXCEPTION 'Вы не состоите в группе этого задания';
  END IF;

  INSERT INTO public.submissions (assignment_id, student_id, score, answers, submitted_at)
  VALUES (p_assignment_id, v_uid, v_clamped, coalesce(p_answers, '[]'::jsonb), now())
  ON CONFLICT (assignment_id, student_id) DO UPDATE
    SET score = greatest(public.submissions.score, EXCLUDED.score),
        answers = EXCLUDED.answers,
        submitted_at = now()
  RETURNING * INTO v_row;

  IF NOT EXISTS (
    SELECT 1 FROM public.xp_log
    WHERE student_id = v_uid AND source = 'hw' AND ref = p_assignment_id::text
  ) THEN
    SELECT coalesce(tz, 'Europe/Moscow') INTO v_tz FROM public.profiles WHERE id = v_uid;
    v_today := (now() AT TIME ZONE coalesce(v_tz, 'Europe/Moscow'))::date;
    PERFORM private.grant_xp(v_uid, v_today, 'hw', p_assignment_id::text, 25, true);
  END IF;

  RETURN v_row;
END;
$$;

-- 10. Сдача письменного домашнего задания (текст + пути фото тетради в бакете homework, +25 XP)
CREATE OR REPLACE FUNCTION public.submit_written_homework(
  p_assignment_id uuid,
  p_note text DEFAULT '',
  p_files text[] DEFAULT '{}'
)
RETURNS public.written_subs
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_a public.assignments;
  v_tz text;
  v_today date;
  v_late boolean;
  v_files text[] := coalesce(p_files, '{}');
  v_row public.written_subs;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;
  IF coalesce(array_length(v_files, 1), 0) > 10 THEN
    RAISE EXCEPTION 'Можно прикрепить не более 10 файлов';
  END IF;

  SELECT * INTO v_a FROM public.assignments WHERE id = p_assignment_id;
  IF v_a.id IS NULL THEN
    RAISE EXCEPTION 'Задание не найдено';
  END IF;
  IF NOT ((SELECT private.in_group(v_a.group_id)) OR (SELECT private.teaches_group(v_a.group_id))) THEN
    RAISE EXCEPTION 'Вы не состоите в группе этого задания';
  END IF;

  SELECT coalesce(tz, 'Europe/Moscow') INTO v_tz FROM public.profiles WHERE id = v_uid;
  v_today := (now() AT TIME ZONE coalesce(v_tz, 'Europe/Moscow'))::date;
  v_late := (v_a.due_date IS NOT NULL AND v_today > v_a.due_date);

  INSERT INTO public.written_subs (
    assignment_id, student_id, files, note, status, late, submitted_at, updated_at
  )
  VALUES (
    p_assignment_id,
    v_uid,
    v_files,
    nullif(btrim(coalesce(p_note, '')), ''),
    'accepted',
    v_late,
    now(),
    now()
  )
  ON CONFLICT (assignment_id, student_id) DO UPDATE
    SET files = EXCLUDED.files,
        note = EXCLUDED.note,
        status = 'accepted',
        late = EXCLUDED.late,
        reviewed_at = NULL,
        updated_at = now()
  RETURNING * INTO v_row;

  IF NOT EXISTS (
    SELECT 1 FROM public.xp_log
    WHERE student_id = v_uid AND source = 'hw' AND ref = p_assignment_id::text
  ) THEN
    PERFORM private.grant_xp(v_uid, v_today, 'hw', p_assignment_id::text, 25, true);
  END IF;

  RETURN v_row;
END;
$$;

-- 11. Проверка письменного ДЗ преподавателем + персональное уведомление ученику
CREATE OR REPLACE FUNCTION public.review_written_homework(
  p_submission_id uuid,
  p_status text,
  p_comment text DEFAULT ''
)
RETURNS public.written_subs
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_ws public.written_subs;
  v_a public.assignments;
  v_status_ru text;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;
  IF p_status NOT IN ('checked', 'redo', 'accepted') THEN
    RAISE EXCEPTION 'Недопустимый статус проверки';
  END IF;

  SELECT * INTO v_ws FROM public.written_subs WHERE id = p_submission_id;
  IF v_ws.id IS NULL THEN
    RAISE EXCEPTION 'Работа не найдена';
  END IF;

  SELECT * INTO v_a FROM public.assignments WHERE id = v_ws.assignment_id;
  IF NOT (SELECT private.teaches_group(v_a.group_id)) THEN
    RAISE EXCEPTION 'Нет прав на проверку работ этой группы';
  END IF;

  UPDATE public.written_subs
  SET status = p_status,
      teacher_comment = nullif(btrim(coalesce(p_comment, '')), ''),
      reviewed_at = now(),
      updated_at = now()
  WHERE id = p_submission_id
  RETURNING * INTO v_ws;

  v_status_ru := CASE
    WHEN p_status = 'checked' THEN 'Работа проверена и зачтена ✓'
    WHEN p_status = 'redo' THEN 'Отправлено на доработку ↻'
    ELSE 'Статус работы обновлён'
  END;

  PERFORM public.send_teacher_message(
    left('Проверка ДЗ: ' || v_a.title, 120),
    v_status_ru || CASE
      WHEN v_ws.teacher_comment IS NOT NULL THEN E'\nКомментарий преподавателя: ' || v_ws.teacher_comment
      ELSE ''
    END,
    'student',
    v_ws.student_id::text,
    v_a.id
  );

  RETURN v_ws;
END;
$$;

-- 12. Отметка уведомлений прочитанными (колокольчик ученика)
CREATE OR REPLACE FUNCTION public.mark_message_read(p_message_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL THEN
    RETURN;
  END IF;
  UPDATE public.message_recipients
  SET read_at = coalesce(read_at, now())
  WHERE message_id = p_message_id AND student_id = v_uid;
END;
$$;

CREATE OR REPLACE FUNCTION public.mark_all_messages_read()
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_cnt integer := 0;
BEGIN
  IF v_uid IS NULL THEN
    RETURN 0;
  END IF;
  UPDATE public.message_recipients
  SET read_at = now()
  WHERE student_id = v_uid AND read_at IS NULL;
  GET DIAGNOSTICS v_cnt = ROW_COUNT;
  RETURN v_cnt;
END;
$$;

-- 13. Права вызова всех новых RPC (строго authenticated и service_role)
REVOKE EXECUTE ON FUNCTION public.regenerate_group_invite_code(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.regenerate_group_invite_code(uuid) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.leave_group(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.leave_group(uuid) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.get_group_gradebook(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_group_gradebook(uuid) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.send_teacher_message(text, text, text, text, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.send_teacher_message(text, text, text, text, uuid) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.create_group_assignment(uuid, integer, text, text, integer, text, date, text, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_group_assignment(uuid, integer, text, text, integer, text, date, text, boolean) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.get_homework_questions(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_homework_questions(uuid) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.submit_homework_quiz(uuid, integer, jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_homework_quiz(uuid, integer, jsonb) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.submit_written_homework(uuid, text, text[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_written_homework(uuid, text, text[]) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.review_written_homework(uuid, text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.review_written_homework(uuid, text, text) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.mark_message_read(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.mark_message_read(uuid) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.mark_all_messages_read() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.mark_all_messages_read() TO authenticated, service_role;
