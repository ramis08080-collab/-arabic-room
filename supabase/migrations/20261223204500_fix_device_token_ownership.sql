-- Fix push/VoIP token ownership when switching accounts on the same iOS/Android device.
-- Previously, device_tokens RLS ("device_tokens_own") blocked UPSERT when a device token
-- was still registered to the previous user on that phone, causing push notifications
-- meant for the other account (e.g. teacher) to arrive on the current user's phone.
BEGIN;

CREATE OR REPLACE FUNCTION public.register_device_token(
  p_token text,
  p_platform text,
  p_apns_sandbox boolean DEFAULT false,
  p_bundle_id text DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_tok text := trim(coalesce(p_token, ''));
BEGIN
  IF v_uid IS NULL OR v_tok = '' THEN
    RETURN;
  END IF;

  IF p_platform NOT IN ('ios', 'android', 'ios_apns') THEN
    RAISE EXCEPTION 'Invalid platform: %', p_platform;
  END IF;

  INSERT INTO public.device_tokens (token, user_id, platform, apns_sandbox, bundle_id, updated_at)
  VALUES (
    v_tok,
    v_uid,
    p_platform,
    coalesce(p_apns_sandbox, false),
    nullif(trim(coalesce(p_bundle_id, '')), ''),
    now()
  )
  ON CONFLICT (token) DO UPDATE
  SET user_id = EXCLUDED.user_id,
      platform = EXCLUDED.platform,
      apns_sandbox = EXCLUDED.apns_sandbox,
      bundle_id = EXCLUDED.bundle_id,
      updated_at = now();
END;
$$;

CREATE OR REPLACE FUNCTION public.register_voip_token(
  p_token text,
  p_platform text DEFAULT 'ios',
  p_sandbox boolean DEFAULT false,
  p_bundle_id text DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_tok text := trim(coalesce(p_token, ''));
BEGIN
  IF v_uid IS NULL OR v_tok = '' THEN
    RETURN;
  END IF;

  IF p_platform NOT IN ('ios', 'android') THEN
    RAISE EXCEPTION 'Invalid VoIP platform: %', p_platform;
  END IF;

  -- A physical device's VoIP token must only belong to the currently signed-in account
  DELETE FROM public.user_voip_tokens
  WHERE token = v_tok AND user_id <> v_uid;

  INSERT INTO public.user_voip_tokens (user_id, token, platform, sandbox, bundle_id, updated_at)
  VALUES (
    v_uid,
    v_tok,
    p_platform,
    coalesce(p_sandbox, false),
    nullif(trim(coalesce(p_bundle_id, '')), ''),
    now()
  )
  ON CONFLICT (user_id, token) DO UPDATE
  SET platform = EXCLUDED.platform,
      sandbox = EXCLUDED.sandbox,
      bundle_id = EXCLUDED.bundle_id,
      updated_at = now();
END;
$$;

CREATE OR REPLACE FUNCTION public.unregister_device_tokens(p_tokens text[])
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
BEGIN
  IF v_uid IS NULL OR p_tokens IS NULL OR array_length(p_tokens, 1) IS NULL THEN
    RETURN;
  END IF;

  DELETE FROM public.device_tokens
  WHERE user_id = v_uid AND token = ANY(p_tokens);

  DELETE FROM public.user_voip_tokens
  WHERE user_id = v_uid AND token = ANY(p_tokens);
END;
$$;

REVOKE ALL ON FUNCTION public.register_device_token(text, text, boolean, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.register_device_token(text, text, boolean, text) TO authenticated;

REVOKE ALL ON FUNCTION public.register_voip_token(text, text, boolean, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.register_voip_token(text, text, boolean, text) TO authenticated;

REVOKE ALL ON FUNCTION public.unregister_device_tokens(text[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.unregister_device_tokens(text[]) TO authenticated;

COMMIT;
