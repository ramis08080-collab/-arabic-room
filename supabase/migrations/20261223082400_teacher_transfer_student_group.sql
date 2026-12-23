-- Allow teachers (for their groups) and admins to transfer a student from one group to another preserving all progress
BEGIN;

CREATE OR REPLACE FUNCTION public.teacher_transfer_student_group(
  p_student_id uuid,
  p_from_group_id uuid,
  p_to_group_id uuid
)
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

  IF p_from_group_id = p_to_group_id THEN
    RETURN;
  END IF;

  IF NOT (
    (SELECT private.is_admin())
    OR (
      (SELECT private.teaches_group(p_from_group_id))
      AND (SELECT private.teaches_group(p_to_group_id))
    )
  ) THEN
    RAISE EXCEPTION 'Нет прав для перевода ученика между этими группами';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.groups WHERE id = p_to_group_id AND archived_at IS NULL) THEN
    RAISE EXCEPTION 'Целевая группа не найдена или находится в архиве';
  END IF;

  DELETE FROM public.group_members
  WHERE group_id = p_from_group_id AND student_id = p_student_id;

  INSERT INTO public.group_members (group_id, student_id)
  VALUES (p_to_group_id, p_student_id)
  ON CONFLICT DO NOTHING;

  UPDATE public.profiles
  SET study_mode = 'group',
      onboarding_completed_at = coalesce(onboarding_completed_at, now())
  WHERE id = p_student_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.teacher_transfer_student_group(uuid, uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.teacher_transfer_student_group(uuid, uuid, uuid) TO authenticated, service_role;

COMMIT;
