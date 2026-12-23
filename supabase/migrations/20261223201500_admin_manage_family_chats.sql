-- Admin-only management of existing private Family Chats (titles & member names only; zero access to messages)
BEGIN;

CREATE OR REPLACE FUNCTION public.admin_list_family_chats()
RETURNS TABLE (
  room_id uuid,
  title text,
  member_ids uuid[],
  member_names text[],
  created_at timestamptz
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_role text;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT role INTO v_role FROM public.profiles WHERE id = v_uid;
  IF v_role <> 'admin' THEN
    RAISE EXCEPTION 'Доступно только администратору';
  END IF;

  RETURN QUERY
  SELECT
    r.id AS room_id,
    coalesce(r.custom_title, 'Семейный чат') AS title,
    coalesce(
      (SELECT array_agg(cp.user_id ORDER BY p.full_name ASC)
       FROM public.chat_participants cp
       JOIN public.profiles p ON p.id = cp.user_id
       WHERE cp.room_id = r.id),
      ARRAY[]::uuid[]
    ) AS member_ids,
    coalesce(
      (SELECT array_agg(coalesce(nullif(btrim(p.full_name), ''), 'Участник') ORDER BY p.full_name ASC)
       FROM public.chat_participants cp
       JOIN public.profiles p ON p.id = cp.user_id
       WHERE cp.room_id = r.id),
      ARRAY[]::text[]
    ) AS member_names,
    r.created_at
  FROM public.chat_rooms r
  WHERE r.kind = 'peer_group'
    AND r.peer_section = 'family'
  ORDER BY r.created_at DESC;
END;
$$;

CREATE OR REPLACE FUNCTION public.admin_add_family_chat_members(
  p_room_id uuid,
  p_member_ids uuid[]
)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_role text;
  v_added integer := 0;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT role INTO v_role FROM public.profiles WHERE id = v_uid;
  IF v_role <> 'admin' THEN
    RAISE EXCEPTION 'Доступно только администратору';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.chat_rooms r
    WHERE r.id = p_room_id
      AND r.kind = 'peer_group'
      AND r.peer_section = 'family'
  ) THEN
    RAISE EXCEPTION 'Семейный чат не найден';
  END IF;

  IF p_member_ids IS NULL OR array_length(p_member_ids, 1) IS NULL THEN
    RETURN 0;
  END IF;

  INSERT INTO public.chat_participants (room_id, user_id, is_room_admin, last_read_at)
  SELECT DISTINCT p_room_id, p.id, false, now()
  FROM public.profiles p
  WHERE p.id = ANY(p_member_ids)
    AND p.id <> v_uid
  ON CONFLICT (room_id, user_id) DO NOTHING;

  GET DIAGNOSTICS v_added = ROW_COUNT;
  RETURN v_added;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.admin_list_family_chats() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.admin_add_family_chat_members(uuid, uuid[]) FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.admin_list_family_chats() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.admin_add_family_chat_members(uuid, uuid[]) TO authenticated, service_role;

COMMIT;
