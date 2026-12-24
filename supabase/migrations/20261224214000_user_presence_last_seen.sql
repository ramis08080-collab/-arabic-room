-- Online presence & last_seen_at with privacy toggle (hide_online_status)
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS last_seen_at timestamptz,
  ADD COLUMN IF NOT EXISTS hide_online_status boolean NOT NULL DEFAULT false;

CREATE OR REPLACE FUNCTION public.touch_my_last_seen()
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
  UPDATE public.profiles
  SET last_seen_at = now()
  WHERE id = v_uid;
END;
$$;

CREATE OR REPLACE FUNCTION public.set_hide_online_status(p_hide boolean)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;
  UPDATE public.profiles
  SET hide_online_status = COALESCE(p_hide, false)
  WHERE id = v_uid;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_users_presence(p_user_ids uuid[])
RETURNS TABLE (
  user_id uuid,
  last_seen_at timestamptz,
  hide_online_status boolean
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  RETURN QUERY
  SELECT
    p.id AS user_id,
    CASE WHEN COALESCE(p.hide_online_status, false) THEN NULL ELSE p.last_seen_at END AS last_seen_at,
    COALESCE(p.hide_online_status, false) AS hide_online_status
  FROM public.profiles p
  WHERE p.id = ANY(COALESCE(p_user_ids, ARRAY[]::uuid[]));
END;
$$;

REVOKE ALL ON FUNCTION public.touch_my_last_seen() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.touch_my_last_seen() TO authenticated;

REVOKE ALL ON FUNCTION public.set_hide_online_status(boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.set_hide_online_status(boolean) TO authenticated;

REVOKE ALL ON FUNCTION public.get_users_presence(uuid[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_users_presence(uuid[]) TO authenticated;
