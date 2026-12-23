-- Ensure onboarding_completed_at is always persisted in DB (for solo and group learners)
BEGIN;

-- 1. Backfill existing students who already joined a group or started learning
UPDATE public.profiles p
SET onboarding_completed_at = coalesce(p.onboarding_completed_at, now())
WHERE p.onboarding_completed_at IS NULL
  AND (
    p.study_mode = 'group'
    OR coalesce(p.xp, 0) > 0
    OR EXISTS (SELECT 1 FROM public.group_members gm WHERE gm.student_id = p.id)
  );

-- 2. Update join_group so joining a group always marks onboarding as completed
CREATE OR REPLACE FUNCTION public.join_group(p_code text)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_gid uuid;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;
  SELECT id INTO v_gid
  FROM public.groups
  WHERE invite_code = upper(btrim(p_code)) AND archived_at IS NULL;

  IF v_gid IS NULL THEN
    RAISE EXCEPTION 'Группа с таким кодом не найдена';
  END IF;

  INSERT INTO public.group_members (group_id, student_id)
  VALUES (v_gid, v_uid)
  ON CONFLICT DO NOTHING;

  UPDATE public.profiles
  SET study_mode = 'group',
      onboarding_completed_at = coalesce(onboarding_completed_at, now())
  WHERE id = v_uid;

  RETURN v_gid;
END;
$$;

-- 3. Dedicated SECURITY DEFINER RPC to reliably persist study_mode + onboarding_completed_at
CREATE OR REPLACE FUNCTION public.complete_onboarding(p_mode text DEFAULT 'solo')
RETURNS timestamptz
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_mode text := CASE WHEN p_mode = 'group' THEN 'group' ELSE 'solo' END;
  v_done_at timestamptz;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  UPDATE public.profiles
  SET study_mode = v_mode,
      onboarding_completed_at = coalesce(onboarding_completed_at, now())
  WHERE id = v_uid
  RETURNING onboarding_completed_at INTO v_done_at;

  RETURN coalesce(v_done_at, now());
END;
$$;

REVOKE EXECUTE ON FUNCTION public.complete_onboarding(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.complete_onboarding(text) TO authenticated, service_role;

COMMIT;
