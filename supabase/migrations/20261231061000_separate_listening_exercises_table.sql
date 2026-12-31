-- ============================================================================
-- ARABIC ROOM — Выделение «Понимания на слух» в отдельную таблицу
-- public.listening_exercises для полной обратной совместимости старых мобильных
-- клиентов (Android Google Play / iOS App Store) и чистой архитектуры уровней 1–8.
-- ============================================================================

BEGIN;

CREATE TABLE IF NOT EXISTS public.listening_exercises (
  id bigserial PRIMARY KEY,
  code text NOT NULL UNIQUE,
  lesson_id integer NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  prompt_ru text NOT NULL,
  prompt_ar text,
  audio_url text NOT NULL,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  difficulty smallint NOT NULL DEFAULT 1,
  status text NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  sort integer NOT NULL DEFAULT 99,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS listening_exercises_lesson_idx
  ON public.listening_exercises (lesson_id, sort);

ALTER TABLE public.listening_exercises ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.listening_exercises TO anon, authenticated;
GRANT ALL ON public.listening_exercises TO service_role;

DROP POLICY IF EXISTS "listening_exercises_select" ON public.listening_exercises;
CREATE POLICY "listening_exercises_select"
  ON public.listening_exercises
  FOR SELECT
  TO anon, authenticated
  USING (
    (status = 'published' AND (SELECT private.is_lesson_tree_published(lesson_id)))
    OR (SELECT private.is_admin())
  );

DROP POLICY IF EXISTS "listening_exercises_admin_insert" ON public.listening_exercises;
CREATE POLICY "listening_exercises_admin_insert"
  ON public.listening_exercises
  FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT private.is_admin()));

DROP POLICY IF EXISTS "listening_exercises_admin_update" ON public.listening_exercises;
CREATE POLICY "listening_exercises_admin_update"
  ON public.listening_exercises
  FOR UPDATE
  TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));

DROP POLICY IF EXISTS "listening_exercises_admin_delete" ON public.listening_exercises;
CREATE POLICY "listening_exercises_admin_delete"
  ON public.listening_exercises
  FOR DELETE
  TO authenticated
  USING ((SELECT private.is_admin()));

-- 1. Переносим все существующие аудирования глав из public.exercises
WITH moved AS (
  INSERT INTO public.listening_exercises (
    code, lesson_id, prompt_ru, prompt_ar, audio_url, payload, difficulty, status, sort
  )
  SELECT
    coalesce(nullif(e.payload->>'code', ''), 'lc_' || e.id::text),
    e.lesson_id,
    e.prompt_ru,
    e.prompt_ar,
    coalesce(nullif(e.audio_url, ''), e.payload->>'audio_url', ''),
    e.payload,
    coalesce(e.difficulty, 1),
    e.status,
    coalesce(e.sort, 99)
  FROM public.exercises e
  WHERE e.type = 'listening_comprehension'
    AND e.lesson_id IS NOT NULL
  ON CONFLICT (code) DO UPDATE SET
    lesson_id = EXCLUDED.lesson_id,
    prompt_ru = EXCLUDED.prompt_ru,
    prompt_ar = EXCLUDED.prompt_ar,
    audio_url = EXCLUDED.audio_url,
    payload = EXCLUDED.payload,
    difficulty = EXCLUDED.difficulty,
    status = EXCLUDED.status,
    sort = EXCLUDED.sort,
    updated_at = now()
  RETURNING lesson_id
),
bumped AS (
  UPDATE public.lessons l
  SET content_version = coalesce(l.content_version, 1) + 1
  WHERE l.id IN (SELECT DISTINCT lesson_id FROM moved)
  RETURNING l.id
)
DELETE FROM public.exercises
WHERE type = 'listening_comprehension';

-- 2. Обновляем RPC проверки и начисления +15 XP на новую таблицу public.listening_exercises
CREATE OR REPLACE FUNCTION public.complete_listening_comprehension(
  p_code text,
  p_correct integer,
  p_total integer
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_code text := trim(coalesce(p_code, ''));
  v_total integer;
  v_correct integer;
  v_passed boolean;
  v_day date;
  v_prev public.listening_progress;
  v_awarded_now integer := 0;
  v_best integer;
  v_xp_awarded boolean;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF v_code = '' OR NOT EXISTS (
    SELECT 1
    FROM public.listening_exercises
    WHERE status = 'published'
      AND code = v_code
  ) THEN
    RAISE EXCEPTION 'Аудирование не найдено';
  END IF;

  v_total := greatest(1, least(coalesce(p_total, 4), 20));
  v_correct := greatest(0, least(coalesce(p_correct, 0), v_total));
  v_passed := (v_correct * 100) >= (v_total * 75);

  SELECT * INTO v_prev
  FROM public.listening_progress
  WHERE student_id = v_uid AND code = v_code
  FOR UPDATE;

  IF NOT FOUND THEN
    v_best := v_correct;
    v_xp_awarded := v_passed;
    INSERT INTO public.listening_progress (student_id, code, best_correct, total, xp_awarded, completed_at, updated_at)
    VALUES (v_uid, v_code, v_best, v_total, v_xp_awarded, now(), now());

    IF v_passed THEN
      v_day := private.local_today(v_uid);
      PERFORM private.grant_xp(v_uid, v_day, 'skill', v_code, 15, true);
      v_awarded_now := 15;
    END IF;
  ELSE
    v_best := greatest(v_prev.best_correct, v_correct);
    v_xp_awarded := v_prev.xp_awarded OR v_passed;

    UPDATE public.listening_progress
    SET
      best_correct = v_best,
      total = v_total,
      xp_awarded = v_xp_awarded,
      updated_at = now()
    WHERE student_id = v_uid AND code = v_code;

    IF NOT v_prev.xp_awarded AND v_passed THEN
      v_day := private.local_today(v_uid);
      PERFORM private.grant_xp(v_uid, v_day, 'skill', v_code, 15, true);
      v_awarded_now := 15;
    END IF;
  END IF;

  RETURN jsonb_build_object(
    'code', v_code,
    'best_correct', v_best,
    'total', v_total,
    'xp_awarded', v_xp_awarded,
    'awarded_now', v_awarded_now
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.complete_listening_comprehension(text, integer, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.complete_listening_comprehension(text, integer, integer) TO authenticated, service_role;

COMMIT;
