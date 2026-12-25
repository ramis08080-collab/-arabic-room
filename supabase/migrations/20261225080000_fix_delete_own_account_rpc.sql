-- Fix public.delete_own_account():
-- Supabase Storage blocks direct SQL `DELETE FROM storage.objects` via the protect_delete trigger
-- ("Direct deletion from storage tables is not allowed. Use the Storage API instead.").
-- Removing the direct storage.objects DELETE allows students (and App Store reviewers!) to delete
-- their own account cleanly via `DELETE FROM auth.users`, which cascades all user data tables.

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

  -- Clean up any direct references that might not cascade cleanly
  DELETE FROM public.device_tokens WHERE user_id = v_uid;
  DELETE FROM public.voip_tokens WHERE user_id = v_uid;

  -- Cascade-delete the user from auth.users (clears profiles, progress, exams, groups, chat, etc.)
  DELETE FROM auth.users WHERE id = v_uid;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.delete_own_account() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.delete_own_account() TO authenticated, service_role;
