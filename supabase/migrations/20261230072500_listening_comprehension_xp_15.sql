-- ============================================================================
-- ARABIC ROOM — Изменение награды за «Понимание на слух» с +20 XP на +15 XP
-- ============================================================================

BEGIN;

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
