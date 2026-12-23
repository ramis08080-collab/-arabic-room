-- Saved Messages ("Избранное") — personal notes chat with oneself
BEGIN;

CREATE OR REPLACE FUNCTION public.open_saved_messages_chat()
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_key text;
  v_room_id uuid;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  v_key := 'saved:' || v_uid::text;

  SELECT id INTO v_room_id
  FROM public.chat_rooms
  WHERE kind = 'direct' AND direct_key = v_key;

  IF v_room_id IS NULL THEN
    INSERT INTO public.chat_rooms (kind, direct_key)
    VALUES ('direct', v_key)
    ON CONFLICT (direct_key) DO NOTHING
    RETURNING id INTO v_room_id;

    IF v_room_id IS NULL THEN
      SELECT id INTO v_room_id
      FROM public.chat_rooms
      WHERE kind = 'direct' AND direct_key = v_key;
    END IF;
  END IF;

  INSERT INTO public.chat_participants (room_id, user_id, last_read_at)
  VALUES (v_room_id, v_uid, now())
  ON CONFLICT (room_id, user_id) DO NOTHING;

  RETURN v_room_id;
END;
$$;

-- Include Saved Messages ("Избранное") in get_my_chat_rooms()
CREATE OR REPLACE FUNCTION public.get_my_chat_rooms()
RETURNS TABLE (
  room_id uuid,
  kind text,
  group_id uuid,
  title text,
  subtitle text,
  peer_id uuid,
  peer_role text,
  teacher_only boolean,
  can_moderate boolean,
  pinned_message_id uuid,
  pinned_body text,
  pinned_sender_name text,
  last_message_at timestamptz,
  last_message_preview text,
  unread_count integer,
  member_count integer
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
#variable_conflict use_column
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_role text;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT p.role INTO v_role FROM public.profiles p WHERE p.id = v_uid;

  INSERT INTO public.chat_rooms (kind, group_id)
  SELECT 'group', g.id
  FROM public.groups g
  WHERE g.archived_at IS NULL
    AND (
      v_role = 'admin'
      OR g.teacher_id = v_uid
      OR EXISTS (
        SELECT 1 FROM public.group_members gm
        WHERE gm.group_id = g.id AND gm.student_id = v_uid
      )
    )
    AND NOT EXISTS (
      SELECT 1 FROM public.chat_rooms cr
      WHERE cr.kind = 'group' AND cr.group_id = g.id
    );

  RETURN QUERY
  WITH my_group_rooms AS (
    SELECT
      r.id AS r_id,
      r.kind AS r_kind,
      r.group_id AS r_group_id,
      g.name AS r_title,
      coalesce(
        (SELECT nullif(btrim(tp.full_name), '') FROM public.profiles tp WHERE tp.id = g.teacher_id),
        'Преподаватель'
      ) AS r_subtitle,
      NULL::uuid AS r_peer_id,
      NULL::text AS r_peer_role,
      r.teacher_only AS r_teacher_only,
      (v_role = 'admin' OR g.teacher_id = v_uid) AS r_can_moderate,
      r.pinned_message_id AS r_pinned_id,
      r.last_message_at AS r_last_at,
      r.last_message_preview AS r_last_preview,
      (SELECT count(*)::integer FROM public.group_members gm WHERE gm.group_id = g.id) + 1 AS r_member_count
    FROM public.chat_rooms r
    JOIN public.groups g ON g.id = r.group_id
    WHERE r.kind = 'group'
      AND g.archived_at IS NULL
      AND (
        v_role = 'admin'
        OR g.teacher_id = v_uid
        OR EXISTS (
          SELECT 1 FROM public.group_members gm
          WHERE gm.group_id = g.id AND gm.student_id = v_uid
        )
      )
  ),
  my_peer_rooms AS (
    SELECT
      r.id AS r_id,
      r.kind AS r_kind,
      NULL::uuid AS r_group_id,
      r.custom_title AS r_title,
      CASE
        WHEN r.peer_section = 'male' THEN 'Мужской чат · без учителя'
        ELSE 'Женский чат · без учителя'
      END AS r_subtitle,
      NULL::uuid AS r_peer_id,
      NULL::text AS r_peer_role,
      false AS r_teacher_only,
      my_cp.is_room_admin AS r_can_moderate,
      r.pinned_message_id AS r_pinned_id,
      r.last_message_at AS r_last_at,
      r.last_message_preview AS r_last_preview,
      (SELECT count(*)::integer FROM public.chat_participants cp2 WHERE cp2.room_id = r.id) AS r_member_count
    FROM public.chat_rooms r
    JOIN public.chat_participants my_cp ON my_cp.room_id = r.id AND my_cp.user_id = v_uid
    WHERE r.kind = 'peer_group'
  ),
  my_saved_room AS (
    SELECT
      r.id AS r_id,
      r.kind AS r_kind,
      NULL::uuid AS r_group_id,
      'Избранное'::text AS r_title,
      'Личные заметки'::text AS r_subtitle,
      v_uid AS r_peer_id,
      'saved'::text AS r_peer_role,
      false AS r_teacher_only,
      true AS r_can_moderate,
      r.pinned_message_id AS r_pinned_id,
      r.last_message_at AS r_last_at,
      r.last_message_preview AS r_last_preview,
      1::integer AS r_member_count
    FROM public.chat_rooms r
    JOIN public.chat_participants my_cp ON my_cp.room_id = r.id AND my_cp.user_id = v_uid
    WHERE r.kind = 'direct'
      AND r.direct_key = ('saved:' || v_uid::text)
  ),
  my_direct_rooms AS (
    SELECT
      r.id AS r_id,
      r.kind AS r_kind,
      NULL::uuid AS r_group_id,
      coalesce(nullif(btrim(pp.full_name), ''), 'Пользователь') AS r_title,
      CASE
        WHEN pp.role = 'teacher' THEN 'Преподаватель'
        WHEN pp.role = 'admin' THEN 'Администратор'
        ELSE 'Участник группы'
      END AS r_subtitle,
      pp.id AS r_peer_id,
      pp.role AS r_peer_role,
      false AS r_teacher_only,
      false AS r_can_moderate,
      r.pinned_message_id AS r_pinned_id,
      r.last_message_at AS r_last_at,
      r.last_message_preview AS r_last_preview,
      2::integer AS r_member_count
    FROM public.chat_rooms r
    JOIN public.chat_participants my_cp ON my_cp.room_id = r.id AND my_cp.user_id = v_uid
    JOIN public.chat_participants peer_cp ON peer_cp.room_id = r.id AND peer_cp.user_id <> v_uid
    JOIN public.profiles pp ON pp.id = peer_cp.user_id
    WHERE r.kind = 'direct'
      AND coalesce(r.direct_key, '') NOT LIKE 'saved:%'
  ),
  all_rooms AS (
    SELECT * FROM my_group_rooms
    UNION ALL
    SELECT * FROM my_peer_rooms
    UNION ALL
    SELECT * FROM my_saved_room
    UNION ALL
    SELECT * FROM my_direct_rooms
  )
  SELECT
    ar.r_id AS room_id,
    ar.r_kind AS kind,
    ar.r_group_id AS group_id,
    ar.r_title AS title,
    ar.r_subtitle AS subtitle,
    ar.r_peer_id AS peer_id,
    ar.r_peer_role AS peer_role,
    ar.r_teacher_only AS teacher_only,
    ar.r_can_moderate AS can_moderate,
    ar.r_pinned_id AS pinned_message_id,
    pm.body AS pinned_body,
    coalesce(nullif(btrim(pmp.full_name), ''), 'Преподаватель') AS pinned_sender_name,
    ar.r_last_at AS last_message_at,
    ar.r_last_preview AS last_message_preview,
    (
      SELECT count(*)::integer
      FROM public.chat_messages cm
      LEFT JOIN public.chat_participants cp ON cp.room_id = ar.r_id AND cp.user_id = v_uid
      WHERE cm.room_id = ar.r_id
        AND cm.deleted_at IS NULL
        AND cm.sender_id <> v_uid
        AND cm.created_at > coalesce(cp.last_read_at, '1970-01-01'::timestamptz)
    ) AS unread_count,
    ar.r_member_count AS member_count
  FROM all_rooms ar
  LEFT JOIN public.chat_messages pm ON pm.id = ar.r_pinned_id AND pm.deleted_at IS NULL
  LEFT JOIN public.profiles pmp ON pmp.id = pm.sender_id
  ORDER BY
    (CASE WHEN ar.r_kind = 'group' THEN 0 WHEN ar.r_kind = 'peer_group' THEN 1 ELSE 2 END) ASC,
    ar.r_last_at DESC NULLS LAST,
    ar.r_title ASC;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.open_saved_messages_chat() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.open_saved_messages_chat() TO authenticated, service_role;

COMMIT;
