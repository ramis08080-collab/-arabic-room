-- Allow teachers (for their students) and admins (for any user) to fix/edit a student's display name
BEGIN;

CREATE OR REPLACE FUNCTION public.teacher_rename_student(
  p_student_id uuid,
  p_full_name text
)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_name text := left(btrim(coalesce(p_full_name, '')), 80);
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT (
    (SELECT private.is_admin())
    OR (SELECT private.teaches_student(p_student_id))
  ) THEN
    RAISE EXCEPTION 'Нет прав для изменения имени этого ученика';
  END IF;

  IF length(v_name) < 2 THEN
    RAISE EXCEPTION 'Имя должно содержать не менее 2 символов';
  END IF;

  UPDATE public.profiles
  SET full_name = v_name
  WHERE id = p_student_id;

  RETURN v_name;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.teacher_rename_student(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.teacher_rename_student(uuid, text) TO authenticated, service_role;

COMMIT;
