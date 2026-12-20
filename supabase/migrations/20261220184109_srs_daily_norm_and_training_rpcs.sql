-- ============================================================================
-- ARABIC ROOM — Этап 7.2: Интервальное повторение (SRS), Ежедневная норма,
-- Тренировка дня, начисление XP и серии дней + запись истории повторений (Часть 7 ТЗ)
-- ============================================================================

-- 1. Журнал выполнения «Тренировки дня» (+10 очков один раз в сутки)
CREATE TABLE IF NOT EXISTS public.training_log (
  student_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  day date NOT NULL,
  words smallint NOT NULL DEFAULT 0 CHECK (words >= 0),
  accuracy smallint CHECK (accuracy IS NULL OR accuracy BETWEEN 0 AND 100),
  completed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (student_id, day)
);
ALTER TABLE public.training_log ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.training_log TO authenticated;
GRANT ALL ON public.training_log TO service_role;

DROP POLICY IF EXISTS "training_log_select" ON public.training_log;
CREATE POLICY "training_log_select" ON public.training_log FOR SELECT TO authenticated
  USING (student_id = (SELECT auth.uid()) OR (SELECT private.teaches_student(student_id)));

DROP POLICY IF EXISTS "training_log_insert" ON public.training_log;
CREATE POLICY "training_log_insert" ON public.training_log FOR INSERT TO authenticated
  WITH CHECK (student_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "training_log_update" ON public.training_log;
CREATE POLICY "training_log_update" ON public.training_log FOR UPDATE TO authenticated
  USING (student_id = (SELECT auth.uid()))
  WITH CHECK (student_id = (SELECT auth.uid()));

-- 2. Закрытая серверная функция начисления очков опыта (XP) и обновления ударной серии (streak)
CREATE OR REPLACE FUNCTION private.grant_xp(
  p_uid uuid,
  p_day date,
  p_source text,
  p_ref text,
  p_amount integer,
  p_streak boolean DEFAULT true
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.xp_log (student_id, day, source, ref, amount)
  VALUES (p_uid, p_day, p_source, p_ref, greatest(coalesce(p_amount, 0), 0));

  IF p_streak THEN
    UPDATE public.profiles
    SET
      xp = xp + greatest(coalesce(p_amount, 0), 0),
      streak = CASE
        WHEN last_active = p_day THEN streak
        WHEN last_active = p_day - 1 THEN streak + 1
        ELSE 1
      END,
      last_active = p_day
    WHERE id = p_uid;
  ELSE
    UPDATE public.profiles
    SET xp = xp + greatest(coalesce(p_amount, 0), 0)
    WHERE id = p_uid;
  END IF;
END;
$$;

REVOKE EXECUTE ON FUNCTION private.grant_xp(uuid, date, text, text, integer, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION private.grant_xp(uuid, date, text, text, integer, boolean) TO service_role;

-- 3. Выбор уровня ежедневной нормы (3 / 5 / 7 / 10 новых слов в день)
CREATE OR REPLACE FUNCTION public.set_daily_goal(g integer)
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
  IF g NOT IN (3, 5, 7, 10) THEN
    RAISE EXCEPTION 'Допустимые уровни нормы: 3, 5, 7 или 10 слов в день';
  END IF;
  UPDATE public.profiles SET daily_goal = g WHERE id = v_uid;
END;
$$;

-- 4. Фиксация сегодняшнего плана Ежедневной нормы
CREATE OR REPLACE FUNCTION public.start_day(p_new integer[], p_review integer[])
RETURNS public.daily_log
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_day date;
  v_goal smallint;
  v_row public.daily_log;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  v_day := private.local_today(v_uid);
  SELECT daily_goal INTO v_goal FROM public.profiles WHERE id = v_uid;
  IF v_goal IS NULL THEN
    RAISE EXCEPTION 'Сначала выберите уровень ежедневной нормы';
  END IF;

  SELECT * INTO v_row FROM public.daily_log WHERE student_id = v_uid AND day = v_day;
  IF FOUND THEN
    RETURN v_row;
  END IF;

  p_new := coalesce(p_new, '{}');
  p_review := coalesce(p_review, '{}');

  IF coalesce(array_length(p_new, 1), 0) > v_goal OR coalesce(array_length(p_review, 1), 0) > 25 THEN
    RAISE EXCEPTION 'Превышен лимит слов дневного плана';
  END IF;

  IF EXISTS (
    SELECT 1 FROM unnest(p_new || p_review) AS x
    WHERE NOT EXISTS (SELECT 1 FROM public.words w WHERE w.id = x)
  ) THEN
    RAISE EXCEPTION 'В списке обнаружено несуществующее слово';
  END IF;

  INSERT INTO public.daily_log (student_id, day, goal, new_ids, review_ids)
  VALUES (v_uid, v_day, v_goal, p_new, p_review)
  RETURNING * INTO v_row;

  RETURN v_row;
END;
$$;

-- 5. Отметка прохождения очередного шага нормы (intro -> speak -> practice -> review -> final)
CREATE OR REPLACE FUNCTION public.day_step(p_step text)
RETURNS public.daily_log
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_row public.daily_log;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;
  IF p_step NOT IN ('intro', 'speak', 'practice', 'review', 'final') THEN
    RAISE EXCEPTION 'Неизвестный шаг дневной нормы';
  END IF;

  UPDATE public.daily_log
  SET steps = steps || jsonb_build_object(p_step, true)
  WHERE student_id = v_uid AND day = private.local_today(v_uid)
  RETURNING * INTO v_row;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Дневная сессия ещё не начата';
  END IF;

  RETURN v_row;
END;
$$;

-- 6. Отметка «Слово уже знакомо» (без начисления очков и без постановки в очередь повторений)
CREATE OR REPLACE FUNCTION public.mark_word_known(p_word_id integer)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_day date;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.words WHERE id = p_word_id) THEN
    RAISE EXCEPTION 'Слово не найдено';
  END IF;

  v_day := private.local_today(v_uid);

  INSERT INTO public.word_progress (student_id, word_id, stage, known, first_seen, learned_at, updated_at)
  VALUES (v_uid, p_word_id, 0, true, v_day, now(), now())
  ON CONFLICT (student_id, word_id) DO UPDATE
    SET known = true, next_review = NULL, updated_at = now();
END;
$$;

-- 7. Интервальный алгоритм SRS + автоматическая запись в review_history
CREATE OR REPLACE FUNCTION public.record_words(items jsonb)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_day date;
  it jsonb;
  wid integer;
  ok boolean;
  is_new boolean;
  r smallint;
  p public.word_progress;
  base integer;
  iv integer;
  ns smallint;
  st_before smallint;
  st_after smallint;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;
  IF jsonb_typeof(items) <> 'array' OR jsonb_array_length(items) > 60 THEN
    RAISE EXCEPTION 'Некорректный пакет ответов';
  END IF;

  v_day := private.local_today(v_uid);

  FOR it IN SELECT * FROM jsonb_array_elements(items) LOOP
    wid := (it->>'id')::integer;
    ok := coalesce((it->>'ok')::boolean, false);
    is_new := coalesce((it->>'new')::boolean, false);
    r := CASE
      WHEN NOT ok THEN 0
      WHEN (it->>'r') IN ('1', '2', '3') THEN (it->>'r')::smallint
      ELSE 2
    END;

    IF NOT EXISTS (SELECT 1 FROM public.words WHERE id = wid) THEN
      CONTINUE;
    END IF;

    INSERT INTO public.word_progress (student_id, word_id)
    VALUES (v_uid, wid)
    ON CONFLICT DO NOTHING;

    SELECT * INTO p FROM public.word_progress WHERE student_id = v_uid AND word_id = wid;
    st_before := p.stage;
    st_after := p.stage;

    IF is_new THEN
      IF p.stage = 0 AND (SELECT count(*) FROM public.word_progress WHERE student_id = v_uid AND first_seen = v_day) < 50 THEN
        st_after := 1;
        UPDATE public.word_progress
        SET
          stage = 1,
          first_seen = v_day,
          learned_at = now(),
          interval_days = 1,
          next_review = v_day + 1,
          mistakes = p.mistakes + (CASE WHEN ok THEN 0 ELSE 1 END),
          last_rating = r,
          updated_at = now()
        WHERE student_id = v_uid AND word_id = wid;
      END IF;
    ELSIF p.stage > 0 THEN
      base := coalesce(p.interval_days, (ARRAY[0, 1, 3, 7, 14, 30])[p.stage + 1]);
      IF p.first_seen = v_day AND p.stage = 1 THEN
        UPDATE public.word_progress
        SET
          mistakes = p.mistakes + (CASE WHEN ok THEN 0 ELSE 1 END),
          lapses = p.lapses + (CASE WHEN ok THEN 0 ELSE 1 END),
          last_rating = r,
          updated_at = now()
        WHERE student_id = v_uid AND word_id = wid;
      ELSIF ok AND p.next_review IS NOT NULL AND p.next_review > v_day THEN
        UPDATE public.word_progress
        SET last_rating = r, updated_at = now()
        WHERE student_id = v_uid AND word_id = wid;
      ELSIF ok THEN
        iv := CASE r
          WHEN 1 THEN greatest(base, round(base * 1.2)::integer)
          WHEN 3 THEN greatest(base + 2, round(base * 2.8)::integer)
          ELSE greatest(base + 1, round(base * 2.0)::integer)
        END;
        iv := least(iv, 180);
        ns := CASE WHEN iv < 3 THEN 1 WHEN iv < 7 THEN 2 WHEN iv < 14 THEN 3 WHEN iv < 30 THEN 4 ELSE 5 END;
        st_after := ns;
        UPDATE public.word_progress
        SET
          stage = ns,
          interval_days = iv,
          next_review = v_day + iv,
          known = (ns >= 3),
          mistakes = greatest(p.mistakes - 1, 0),
          last_rating = r,
          updated_at = now()
        WHERE student_id = v_uid AND word_id = wid;
      ELSE
        iv := greatest(1, base / 4);
        ns := CASE WHEN iv < 3 THEN 1 WHEN iv < 7 THEN 2 WHEN iv < 14 THEN 3 WHEN iv < 30 THEN 4 ELSE 5 END;
        st_after := ns;
        UPDATE public.word_progress
        SET
          stage = ns,
          interval_days = iv,
          next_review = v_day + 1,
          known = (ns >= 3),
          mistakes = p.mistakes + 1,
          lapses = p.lapses + 1,
          last_rating = 0,
          updated_at = now()
        WHERE student_id = v_uid AND word_id = wid;
      END IF;
    ELSE
      -- Индивидуальная тренировка избранного слова, которое ещё не проходило дневную норму
      st_after := 1;
      UPDATE public.word_progress
      SET
        stage = 1,
        first_seen = coalesce(p.first_seen, v_day),
        learned_at = coalesce(p.learned_at, now()),
        interval_days = 1,
        next_review = v_day + 1,
        mistakes = p.mistakes + (CASE WHEN ok THEN 0 ELSE 1 END),
        last_rating = r,
        updated_at = now()
      WHERE student_id = v_uid AND word_id = wid;
    END IF;

    INSERT INTO public.review_history (student_id, word_id, is_correct, rating, stage_before, stage_after)
    VALUES (v_uid, wid, ok, r, st_before, st_after);
  END LOOP;
END;
$$;

-- 8. Завершение Ежедневной нормы (+50 очков и обновление серии дней)
CREATE OR REPLACE FUNCTION public.complete_day(p_accuracy integer)
RETURNS public.daily_log
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_day date;
  v_row public.daily_log;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  v_day := private.local_today(v_uid);
  SELECT * INTO v_row FROM public.daily_log WHERE student_id = v_uid AND day = v_day FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Дневная норма ещё не начата';
  END IF;
  IF v_row.completed_at IS NOT NULL THEN
    RETURN v_row;
  END IF;

  IF (coalesce(array_length(v_row.new_ids, 1), 0) > 0 AND NOT (
        v_row.steps ? 'intro' AND v_row.steps ? 'speak' AND v_row.steps ? 'practice' AND v_row.steps ? 'final'
      ))
     OR (coalesce(array_length(v_row.review_ids, 1), 0) > 0 AND NOT (v_row.steps ? 'review')) THEN
    RAISE EXCEPTION 'Сначала завершите все шаги ежедневной нормы';
  END IF;

  UPDATE public.daily_log
  SET
    completed_at = now(),
    accuracy = greatest(0, least(100, coalesce(p_accuracy, 100)))
  WHERE student_id = v_uid AND day = v_day
  RETURNING * INTO v_row;

  PERFORM private.grant_xp(v_uid, v_day, 'norm', NULL, 50, true);
  RETURN v_row;
END;
$$;

-- 9. Завершение Тренировки дня (+10 очков один раз в день)
CREATE OR REPLACE FUNCTION public.complete_training(p_words integer, p_accuracy integer)
RETURNS public.training_log
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_day date;
  v_row public.training_log;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  v_day := private.local_today(v_uid);
  INSERT INTO public.training_log (student_id, day, words, accuracy)
  VALUES (
    v_uid,
    v_day,
    least(greatest(coalesce(p_words, 0), 0), 40),
    least(greatest(coalesce(p_accuracy, 0), 0), 100)
  )
  ON CONFLICT DO NOTHING
  RETURNING * INTO v_row;

  IF FOUND THEN
    PERFORM private.grant_xp(v_uid, v_day, 'training', NULL, 10, true);
  ELSE
    SELECT * INTO v_row FROM public.training_log WHERE student_id = v_uid AND day = v_day;
  END IF;

  RETURN v_row;
END;
$$;

-- Запрет вызова анонимными пользователями (только для авторизованных учеников)
REVOKE EXECUTE ON FUNCTION public.set_daily_goal(integer) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.start_day(integer[], integer[]) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.day_step(text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.mark_word_known(integer) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.record_words(jsonb) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.complete_day(integer) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.complete_training(integer, integer) FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.set_daily_goal(integer) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.start_day(integer[], integer[]) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.day_step(text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.mark_word_known(integer) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.record_words(jsonb) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.complete_day(integer) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.complete_training(integer, integer) TO authenticated, service_role;
