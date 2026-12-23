-- Group leaderboard RPC: weekly (since Monday), today, and all-time XP + learned words strictly within the student's own group
BEGIN;

CREATE OR REPLACE FUNCTION public.get_group_leaderboard(
  p_group_id uuid,
  p_period text DEFAULT 'week'
)
RETURNS TABLE (
  rank integer,
  student_id uuid,
  full_name text,
  xp integer,
  words_learned integer,
  is_me boolean
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_tz text := 'Europe/Moscow';
  v_today date;
  v_monday date;
  v_period text := coalesce(nullif(btrim(p_period), ''), 'week');
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT (
    (SELECT private.in_group(p_group_id))
    OR (SELECT private.teaches_group(p_group_id))
    OR (SELECT private.is_admin())
  ) THEN
    RAISE EXCEPTION 'Нет доступа к рейтингу этой группы';
  END IF;

  SELECT coalesce(nullif(btrim(p.tz), ''), 'Europe/Moscow')
  INTO v_tz
  FROM public.profiles p
  WHERE p.id = v_uid;

  v_today := (now() AT TIME ZONE v_tz)::date;
  v_monday := date_trunc('week', v_today::timestamp)::date;

  RETURN QUERY
  WITH members AS (
    SELECT gm.student_id, coalesce(nullif(btrim(p.full_name), ''), 'Ученик') AS full_name, coalesce(p.xp, 0) AS total_xp
    FROM public.group_members gm
    JOIN public.profiles p ON p.id = gm.student_id
    WHERE gm.group_id = p_group_id
  ),
  xp_agg AS (
    SELECT
      xl.student_id,
      coalesce(sum(xl.amount), 0)::integer AS period_xp
    FROM public.xp_log xl
    WHERE xl.student_id IN (SELECT m.student_id FROM members m)
      AND (
        (v_period = 'today' AND xl.day = v_today)
        OR (v_period = 'week' AND xl.day >= v_monday)
      )
    GROUP BY xl.student_id
  ),
  words_agg AS (
    SELECT
      wp.student_id,
      count(*)::integer AS learned_cnt
    FROM public.word_progress wp
    WHERE wp.student_id IN (SELECT m.student_id FROM members m)
      AND (wp.known = true OR wp.stage >= 3)
    GROUP BY wp.student_id
  ),
  scored AS (
    SELECT
      m.student_id,
      m.full_name,
      CASE
        WHEN v_period = 'all' THEN m.total_xp::integer
        ELSE coalesce(xa.period_xp, 0)::integer
      END AS score_xp,
      coalesce(wa.learned_cnt, 0)::integer AS learned_cnt
    FROM members m
    LEFT JOIN xp_agg xa ON xa.student_id = m.student_id
    LEFT JOIN words_agg wa ON wa.student_id = m.student_id
  )
  SELECT
    row_number() OVER (ORDER BY s.score_xp DESC, s.learned_cnt DESC, s.full_name ASC)::integer AS rank,
    s.student_id,
    s.full_name,
    s.score_xp AS xp,
    s.learned_cnt AS words_learned,
    (s.student_id = v_uid) AS is_me
  FROM scored s
  ORDER BY rank ASC;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_group_leaderboard(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_group_leaderboard(uuid, text) TO authenticated, service_role;

COMMIT;
