-- ============================================================================
-- ARABIC ROOM — Начисление +5 XP за каждое направление флеш-карточек (+5 + +5 = +10 XP)
-- - Уроки: 1 раз навсегда за каждый урок и каждое направление (lesson:<id>:ar2tr / tr2ar)
-- - Практика: 1 раз в сутки за каждое направление (practice:YYYY-MM-DD:ar2tr / tr2ar)
-- ============================================================================

BEGIN;

CREATE TABLE IF NOT EXISTS public.flashcard_rewards (
  student_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  reward_key text NOT NULL,
  xp_amount smallint NOT NULL DEFAULT 5 CHECK (xp_amount >= 0),
  awarded_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (student_id, reward_key)
);

CREATE INDEX IF NOT EXISTS flashcard_rewards_student_idx
  ON public.flashcard_rewards (student_id);

ALTER TABLE public.flashcard_rewards ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.flashcard_rewards TO authenticated;
GRANT ALL ON public.flashcard_rewards TO service_role;

DROP POLICY IF EXISTS "flashcard_rewards_select" ON public.flashcard_rewards;
CREATE POLICY "flashcard_rewards_select"
  ON public.flashcard_rewards
  FOR SELECT
  TO authenticated
  USING (
    student_id = (SELECT auth.uid())
    OR (SELECT private.teaches_student(student_id))
  );

CREATE OR REPLACE FUNCTION public.complete_flashcards(
  p_scope text,
  p_direction text,
  p_lesson_id integer DEFAULT NULL,
  p_cards_count integer DEFAULT 0
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_scope text := lower(trim(coalesce(p_scope, '')));
  v_dir text := lower(trim(coalesce(p_direction, '')));
  v_day date;
  v_key text;
  v_opp_key text;
  v_awarded_now integer := 0;
  v_opp_claimed boolean := false;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF v_scope NOT IN ('lesson', 'practice') THEN
    RAISE EXCEPTION 'Недопустимый scope';
  END IF;

  IF v_dir NOT IN ('ar2tr', 'tr2ar') THEN
    RAISE EXCEPTION 'Недопустимое направление';
  END IF;

  v_day := private.local_today(v_uid);

  IF v_scope = 'lesson' THEN
    IF p_lesson_id IS NULL OR NOT EXISTS (
      SELECT 1
      FROM public.lessons l
      JOIN public.lesson_words lw ON lw.lesson_id = l.id
      WHERE l.id = p_lesson_id
        AND l.status = 'published'
    ) THEN
      RAISE EXCEPTION 'Урок со словами не найден';
    END IF;
    v_key := 'lesson:' || p_lesson_id::text || ':' || v_dir;
    v_opp_key := 'lesson:' || p_lesson_id::text || ':' || CASE WHEN v_dir = 'ar2tr' THEN 'tr2ar' ELSE 'ar2tr' END;
  ELSE
    IF coalesce(p_cards_count, 0) < 1 THEN
      RAISE EXCEPTION 'Колода пуста';
    END IF;
    v_key := 'practice:' || to_char(v_day, 'YYYY-MM-DD') || ':' || v_dir;
    v_opp_key := 'practice:' || to_char(v_day, 'YYYY-MM-DD') || ':' || CASE WHEN v_dir = 'ar2tr' THEN 'tr2ar' ELSE 'ar2tr' END;
  END IF;

  INSERT INTO public.flashcard_rewards (student_id, reward_key, xp_amount)
  VALUES (v_uid, v_key, 5)
  ON CONFLICT DO NOTHING;

  IF FOUND THEN
    PERFORM private.grant_xp(v_uid, v_day, 'skill', v_key, 5, true);
    v_awarded_now := 5;
  END IF;

  SELECT EXISTS (
    SELECT 1
    FROM public.flashcard_rewards
    WHERE student_id = v_uid AND reward_key = v_opp_key
  ) INTO v_opp_claimed;

  RETURN jsonb_build_object(
    'reward_key', v_key,
    'awarded_now', v_awarded_now,
    'already_claimed', (v_awarded_now = 0),
    'opposite_claimed', v_opp_claimed
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.complete_flashcards(text, text, integer, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.complete_flashcards(text, text, integer, integer) TO authenticated, service_role;

COMMIT;
