-- ============================================================================
-- ARABIC ROOM — Облачный прогресс и начисление +20 XP за «فَهْمُ الْمَسْمُوعِ»
-- - Таблица public.listening_progress (синхронизация между Web, iOS и Android)
-- - Серверная RPC public.complete_listening_comprehension(p_code, p_correct, p_total)
--   с проверкой существования упражнения и однократным начислением +20 XP при ≥ 75%
-- ============================================================================

BEGIN;

CREATE TABLE IF NOT EXISTS public.listening_progress (
  student_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  code text NOT NULL,
  best_correct smallint NOT NULL DEFAULT 0 CHECK (best_correct >= 0),
  total smallint NOT NULL DEFAULT 4 CHECK (total > 0),
  xp_awarded boolean NOT NULL DEFAULT false,
  completed_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (student_id, code)
);

CREATE INDEX IF NOT EXISTS listening_progress_student_idx
  ON public.listening_progress (student_id);

ALTER TABLE public.listening_progress ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.listening_progress TO authenticated;
GRANT ALL ON public.listening_progress TO service_role;

DROP POLICY IF EXISTS "listening_progress_select" ON public.listening_progress;
CREATE POLICY "listening_progress_select"
  ON public.listening_progress
  FOR SELECT
  TO authenticated
  USING (
    student_id = (SELECT auth.uid())
    OR (SELECT private.teaches_student(student_id))
  );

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
    FROM public.exercises
    WHERE type = 'listening_comprehension'
      AND status = 'published'
      AND payload->>'code' = v_code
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
      PERFORM private.grant_xp(v_uid, v_day, 'skill', v_code, 20, true);
      v_awarded_now := 20;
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
      PERFORM private.grant_xp(v_uid, v_day, 'skill', v_code, 20, true);
      v_awarded_now := 20;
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
