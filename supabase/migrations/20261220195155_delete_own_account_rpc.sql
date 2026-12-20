-- ============================================================================
-- ARABIC ROOM — Самостоятельное удаление аккаунта пользователем из Настроек
-- (обязательное требование Apple App Store Guideline 5.1.1(v) и Google Play)
-- ============================================================================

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

  -- Удаляем загруженные файлы домашних заданий ученика из бакета homework
  DELETE FROM storage.objects
  WHERE bucket_id = 'homework'
    AND (storage.foldername(name))[1] = v_uid::text;

  -- Каскадное удаление из auth.users очищает профиль, прогресс, экзамены и членство в группах
  DELETE FROM auth.users WHERE id = v_uid;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.delete_own_account() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.delete_own_account() TO authenticated, service_role;
