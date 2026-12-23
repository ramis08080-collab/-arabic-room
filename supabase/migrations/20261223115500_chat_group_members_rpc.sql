-- RPC to list members of a group chat room (teacher first, then students) for the Members drawer
BEGIN;

CREATE OR REPLACE FUNCTION public.get_chat_room_members(p_room_id uuid)
RETURNS TABLE (
  user_id uuid,
  full_name text,
  role text,
  is_teacher boolean,
  is_me boolean
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_group_id uuid;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT (SELECT private.can_access_chat_room(p_room_id)) THEN
    RAISE EXCEPTION 'Нет доступа к этому чату';
  END IF;

  SELECT r.group_id INTO v_group_id
  FROM public.chat_rooms r
  WHERE r.id = p_room_id AND r.kind = 'group';

  IF v_group_id IS NULL THEN
    RETURN;
  END IF;

  RETURN QUERY
  WITH teacher_row AS (
    SELECT
      tp.id AS u_id,
      coalesce(nullif(btrim(tp.full_name), ''), 'Преподаватель') AS u_name,
      coalesce(tp.role, 'teacher') AS u_role,
      true AS u_is_teacher
    FROM public.groups g
    JOIN public.profiles tp ON tp.id = g.teacher_id
    WHERE g.id = v_group_id
  ),
  student_rows AS (
    SELECT
      sp.id AS u_id,
      coalesce(nullif(btrim(sp.full_name), ''), 'Ученик') AS u_name,
      coalesce(sp.role, 'student') AS u_role,
      false AS u_is_teacher
    FROM public.group_members gm
    JOIN public.profiles sp ON sp.id = gm.student_id
    WHERE gm.group_id = v_group_id
      AND sp.id NOT IN (SELECT tr.u_id FROM teacher_row tr)
  ),
  all_m AS (
    SELECT * FROM teacher_row
    UNION ALL
    SELECT * FROM student_rows
  )
  SELECT
    a.u_id AS user_id,
    a.u_name AS full_name,
    a.u_role AS role,
    a.u_is_teacher AS is_teacher,
    (a.u_id = v_uid) AS is_me
  FROM all_m a
  ORDER BY a.u_is_teacher DESC, a.u_name ASC;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_chat_room_members(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_chat_room_members(uuid) TO authenticated, service_role;

COMMIT;
