-- Extend private peer-group chats (without teacher) to BOTH male and female student groups with strict same-section isolation
BEGIN;

ALTER TABLE public.chat_rooms
  ADD COLUMN IF NOT EXISTS peer_section text;

ALTER TABLE public.chat_rooms
  DROP CONSTRAINT IF EXISTS chat_rooms_peer_section_chk;
ALTER TABLE public.chat_rooms
  ADD CONSTRAINT chat_rooms_peer_section_chk CHECK (
    peer_section IS NULL OR peer_section IN ('male', 'female')
  );

UPDATE public.chat_rooms
SET peer_section = 'female'
WHERE kind = 'peer_group' AND peer_section IS NULL;

-- Returns 'male' or 'female' for students enrolled in an active group, NULL for teachers/admins/solo
CREATE OR REPLACE FUNCTION private.my_student_section()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT g.section
  FROM public.group_members gm
  JOIN public.groups g ON g.id = gm.group_id
  JOIN public.profiles p ON p.id = gm.student_id
  WHERE gm.student_id = (SELECT auth.uid())
    AND g.archived_at IS NULL
    AND g.section IN ('male', 'female')
    AND p.role = 'student'
  ORDER BY gm.joined_at DESC NULLS LAST
  LIMIT 1;
$$;

-- Both male and female students can create private peer groups without teacher
CREATE OR REPLACE FUNCTION public.can_create_female_peer_group()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT (SELECT private.my_student_section()) IS NOT NULL;
$$;

-- Return only same-section classmates (strictly students, no teachers, no opposite gender)
CREATE OR REPLACE FUNCTION public.get_female_peer_candidates(p_room_id uuid DEFAULT NULL)
RETURNS TABLE (
  user_id uuid,
  full_name text,
  group_name text
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_sec text := (SELECT private.my_student_section());
  v_room_sec text;
BEGIN
  IF v_uid IS NULL OR v_sec IS NULL THEN
    RETURN;
  END IF;

  IF p_room_id IS NOT NULL THEN
    SELECT r.peer_section INTO v_room_sec
    FROM public.chat_rooms r
    WHERE r.id = p_room_id AND r.kind = 'peer_group';
    IF v_room_sec IS NOT NULL THEN
      v_sec := v_room_sec;
    END IF;
  END IF;

  RETURN QUERY
  SELECT DISTINCT ON (pp.id)
    pp.id AS user_id,
    coalesce(nullif(btrim(pp.full_name), ''), 'Участник') AS full_name,
    g.name AS group_name
  FROM public.group_members my_gm
  JOIN public.groups g ON g.id = my_gm.group_id
  JOIN public.group_members peer_gm ON peer_gm.group_id = g.id
  JOIN public.profiles pp ON pp.id = peer_gm.student_id
  WHERE my_gm.student_id = v_uid
    AND g.archived_at IS NULL
    AND g.section = v_sec
    AND pp.role = 'student'
    AND pp.id <> v_uid
    AND (
      p_room_id IS NULL
      OR NOT EXISTS (
        SELECT 1 FROM public.chat_participants cp
        WHERE cp.room_id = p_room_id AND cp.user_id = pp.id
      )
    )
  ORDER BY pp.id, g.name ASC;
END;
$$;

-- Create private peer group (male OR female, strictly same-section students, without teacher)
CREATE OR REPLACE FUNCTION public.create_female_peer_group(
  p_title text,
  p_member_ids uuid[] DEFAULT ARRAY[]::uuid[]
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_sec text := (SELECT private.my_student_section());
  v_title text := btrim(coalesce(p_title, ''));
  v_room_id uuid;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF v_sec IS NULL THEN
    RAISE EXCEPTION 'Создавать чат без учителя могут только ученики учебной группы';
  END IF;

  IF char_length(v_title) < 2 OR char_length(v_title) > 80 THEN
    RAISE EXCEPTION 'Название группы должно быть от 2 до 80 символов';
  END IF;

  INSERT INTO public.chat_rooms (kind, custom_title, created_by, peer_section)
  VALUES ('peer_group', v_title, v_uid, v_sec)
  RETURNING id INTO v_room_id;

  -- Creator becomes room admin
  INSERT INTO public.chat_participants (room_id, user_id, is_room_admin, last_read_at)
  VALUES (v_room_id, v_uid, true, now());

  -- Add only verified same-section classmates (strictly students, no teachers/admins)
  IF p_member_ids IS NOT NULL AND array_length(p_member_ids, 1) > 0 THEN
    INSERT INTO public.chat_participants (room_id, user_id, is_room_admin, last_read_at)
    SELECT DISTINCT v_room_id, pp.id, false, '1970-01-01'::timestamptz
    FROM public.group_members my_gm
    JOIN public.groups g ON g.id = my_gm.group_id
    JOIN public.group_members peer_gm ON peer_gm.group_id = g.id
    JOIN public.profiles pp ON pp.id = peer_gm.student_id
    WHERE my_gm.student_id = v_uid
      AND g.archived_at IS NULL
      AND g.section = v_sec
      AND pp.role = 'student'
      AND pp.id <> v_uid
      AND pp.id = ANY(p_member_ids)
    ON CONFLICT (room_id, user_id) DO NOTHING;
  END IF;

  RETURN v_room_id;
END;
$$;

-- Admin adds verified same-section classmates
CREATE OR REPLACE FUNCTION public.add_peer_group_members(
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
  v_room_sec text;
  v_added integer := 0;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT r.peer_section INTO v_room_sec
  FROM public.chat_rooms r
  JOIN public.chat_participants cp ON cp.room_id = r.id
  WHERE r.id = p_room_id
    AND r.kind = 'peer_group'
    AND cp.user_id = v_uid
    AND cp.is_room_admin = true;

  IF v_room_sec IS NULL THEN
    RAISE EXCEPTION 'Добавлять участников может только администратор этой группы';
  END IF;

  IF p_member_ids IS NULL OR array_length(p_member_ids, 1) IS NULL THEN
    RETURN 0;
  END IF;

  INSERT INTO public.chat_participants (room_id, user_id, is_room_admin, last_read_at)
  SELECT DISTINCT p_room_id, pp.id, false, now()
  FROM public.group_members my_gm
  JOIN public.groups g ON g.id = my_gm.group_id
  JOIN public.group_members peer_gm ON peer_gm.group_id = g.id
  JOIN public.profiles pp ON pp.id = peer_gm.student_id
  WHERE my_gm.student_id = v_uid
    AND g.archived_at IS NULL
    AND g.section = v_room_sec
    AND pp.role = 'student'
    AND pp.id <> v_uid
    AND pp.id = ANY(p_member_ids)
  ON CONFLICT (room_id, user_id) DO NOTHING;

  GET DIAGNOSTICS v_added = ROW_COUNT;
  RETURN v_added;
END;
$$;

-- Update get_my_chat_rooms subtitle for male vs female peer groups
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
  ),
  all_rooms AS (
    SELECT * FROM my_group_rooms
    UNION ALL
    SELECT * FROM my_peer_rooms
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

COMMIT;
