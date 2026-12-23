-- Allow teachers (for their students/groups) and admins (for any user) to assign a student's level
BEGIN;

CREATE OR REPLACE FUNCTION public.teacher_set_student_level(
  p_student_id uuid,
  p_level_id integer
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_mod_id integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT (
    (SELECT private.is_admin())
    OR (SELECT private.teaches_student(p_student_id))
  ) THEN
    RAISE EXCEPTION 'Нет прав для изменения уровня этого ученика';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.levels WHERE id = p_level_id) THEN
    RAISE EXCEPTION 'Уровень не найден';
  END IF;

  SELECT id INTO v_mod_id
  FROM public.modules
  WHERE level_id = p_level_id AND status = 'published'
  ORDER BY sort, number
  LIMIT 1;

  UPDATE public.profiles
  SET current_level_id = p_level_id,
      current_module_id = v_mod_id,
      placement_completed_at = coalesce(placement_completed_at, now())
  WHERE id = p_student_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.teacher_set_student_level(uuid, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.teacher_set_student_level(uuid, integer) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.teacher_set_group_students_level(
  p_group_id uuid,
  p_level_id integer
)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_mod_id integer;
  v_updated integer := 0;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT (
    (SELECT private.is_admin())
    OR (SELECT private.teaches_group(p_group_id))
  ) THEN
    RAISE EXCEPTION 'Нет прав для перевода учеников этой группы';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.levels WHERE id = p_level_id) THEN
    RAISE EXCEPTION 'Уровень не найден';
  END IF;

  SELECT id INTO v_mod_id
  FROM public.modules
  WHERE level_id = p_level_id AND status = 'published'
  ORDER BY sort, number
  LIMIT 1;

  UPDATE public.groups
  SET current_level_id = p_level_id
  WHERE id = p_group_id;

  UPDATE public.profiles p
  SET current_level_id = p_level_id,
      current_module_id = v_mod_id,
      placement_completed_at = coalesce(p.placement_completed_at, now())
  WHERE p.id IN (
    SELECT gm.student_id FROM public.group_members gm WHERE gm.group_id = p_group_id
  );

  GET DIAGNOSTICS v_updated = ROW_COUNT;
  RETURN v_updated;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.teacher_set_group_students_level(uuid, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.teacher_set_group_students_level(uuid, integer) TO authenticated, service_role;

COMMIT;
