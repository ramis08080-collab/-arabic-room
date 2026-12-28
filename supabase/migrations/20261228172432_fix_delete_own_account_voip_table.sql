-- Fix public.delete_own_account():
-- The actual VoIP token table is public.user_voip_tokens (not public.voip_tokens).
CREATE OR REPLACE FUNCTION public.delete_own_account()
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

  IF EXISTS (SELECT 1 FROM public.profiles WHERE id = v_uid AND role = 'admin') THEN
    RAISE EXCEPTION 'Учётная запись администратора платформы защищена от случайного удаления.';
  END IF;

  -- Clean up direct device / VoIP token rows cleanly
  DELETE FROM public.device_tokens WHERE user_id = v_uid;
  DELETE FROM public.user_voip_tokens WHERE user_id = v_uid;

  -- Cascade-delete the user from auth.users (clears profiles, progress, exams, groups, chat, etc.)
  DELETE FROM auth.users WHERE id = v_uid;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.delete_own_account() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.delete_own_account() TO authenticated, service_role;
