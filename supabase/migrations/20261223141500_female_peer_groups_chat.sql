-- Female-only peer group chats (created & administered by sisters without teacher)
BEGIN;

-- 1. Extend chat_rooms & chat_participants
ALTER TABLE public.chat_rooms
  ADD COLUMN IF NOT EXISTS custom_title text,
  ADD COLUMN IF NOT EXISTS created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL;

ALTER TABLE public.chat_rooms
  DROP CONSTRAINT IF EXISTS chat_rooms_kind_check;
ALTER TABLE public.chat_rooms
  ADD CONSTRAINT chat_rooms_kind_check CHECK (kind IN ('group', 'direct', 'peer_group'));

ALTER TABLE public.chat_rooms
  DROP CONSTRAINT IF EXISTS chat_rooms_kind_ref_chk;
ALTER TABLE public.chat_rooms
  ADD CONSTRAINT chat_rooms_kind_ref_chk CHECK (
    (kind = 'group' AND group_id IS NOT NULL AND direct_key IS NULL)
    OR (kind = 'direct' AND group_id IS NULL AND direct_key IS NOT NULL)
    OR (kind = 'peer_group' AND group_id IS NULL AND direct_key IS NULL AND char_length(btrim(coalesce(custom_title, ''))) BETWEEN 2 AND 80)
  );

ALTER TABLE public.chat_participants
  ADD COLUMN IF NOT EXISTS is_room_admin boolean NOT NULL DEFAULT false;

-- 2. Private security helpers
CREATE OR REPLACE FUNCTION private.is_in_female_group()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.group_members gm
    JOIN public.groups g ON g.id = gm.group_id
    JOIN public.profiles p ON p.id = gm.student_id
    WHERE gm.student_id = (SELECT auth.uid())
      AND g.archived_at IS NULL
      AND g.section = 'female'
      AND p.role = 'student'
  );
$$;

-- Strictly isolate peer_group to its participants ONLY (no teacher, no admin, no outsiders)
CREATE OR REPLACE FUNCTION private.can_access_chat_room(p_room_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.chat_rooms r
    WHERE r.id = p_room_id
      AND (
        (
          r.kind = 'group'
          AND (
            private.in_group(r.group_id)
            OR private.teaches_group(r.group_id)
            OR private.is_admin()
          )
        )
        OR (
          r.kind IN ('direct', 'peer_group')
          AND EXISTS (
            SELECT 1
            FROM public.chat_participants cp
            WHERE cp.room_id = r.id
              AND cp.user_id = (SELECT auth.uid())
          )
        )
      )
  );
$$;

CREATE OR REPLACE FUNCTION private.can_moderate_chat_room(p_room_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.chat_rooms r
    WHERE r.id = p_room_id
      AND (
        (
          r.kind = 'group'
          AND (private.teaches_group(r.group_id) OR private.is_admin())
        )
        OR (
          r.kind = 'peer_group'
          AND EXISTS (
            SELECT 1
            FROM public.chat_participants cp
            WHERE cp.room_id = r.id
              AND cp.user_id = (SELECT auth.uid())
              AND cp.is_room_admin = true
          )
        )
      )
  );
$$;

-- 3. New RPCs for female-only peer groups
CREATE OR REPLACE FUNCTION public.can_create_female_peer_group()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT (SELECT private.is_in_female_group());
$$;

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
BEGIN
  IF v_uid IS NULL OR NOT (SELECT private.is_in_female_group()) THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT DISTINCT ON (pp.id)
    pp.id AS user_id,
    coalesce(nullif(btrim(pp.full_name), ''), 'Участница') AS full_name,
    g.name AS group_name
  FROM public.group_members my_gm
  JOIN public.groups g ON g.id = my_gm.group_id
  JOIN public.group_members peer_gm ON peer_gm.group_id = g.id
  JOIN public.profiles pp ON pp.id = peer_gm.student_id
  WHERE my_gm.student_id = v_uid
    AND g.archived_at IS NULL
    AND g.section = 'female'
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
  v_title text := btrim(coalesce(p_title, ''));
  v_room_id uuid;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT (SELECT private.is_in_female_group()) THEN
    RAISE EXCEPTION 'Создавать женский чат без учителя могут только участницы женской группы';
  END IF;

  IF char_length(v_title) < 2 OR char_length(v_title) > 80 THEN
    RAISE EXCEPTION 'Название группы должно быть от 2 до 80 символов';
  END IF;

  INSERT INTO public.chat_rooms (kind, custom_title, created_by)
  VALUES ('peer_group', v_title, v_uid)
  RETURNING id INTO v_room_id;

  -- Creator becomes room admin
  INSERT INTO public.chat_participants (room_id, user_id, is_room_admin, last_read_at)
  VALUES (v_room_id, v_uid, true, now());

  -- Add only verified sisters from the creator's active female group(s) (strictly students, no teachers)
  IF p_member_ids IS NOT NULL AND array_length(p_member_ids, 1) > 0 THEN
    INSERT INTO public.chat_participants (room_id, user_id, is_room_admin, last_read_at)
    SELECT DISTINCT v_room_id, pp.id, false, '1970-01-01'::timestamptz
    FROM public.group_members my_gm
    JOIN public.groups g ON g.id = my_gm.group_id
    JOIN public.group_members peer_gm ON peer_gm.group_id = g.id
    JOIN public.profiles pp ON pp.id = peer_gm.student_id
    WHERE my_gm.student_id = v_uid
      AND g.archived_at IS NULL
      AND g.section = 'female'
      AND pp.role = 'student'
      AND pp.id <> v_uid
      AND pp.id = ANY(p_member_ids)
    ON CONFLICT (room_id, user_id) DO NOTHING;
  END IF;

  RETURN v_room_id;
END;
$$;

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
  v_added integer := 0;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.chat_rooms r
    JOIN public.chat_participants cp ON cp.room_id = r.id
    WHERE r.id = p_room_id
      AND r.kind = 'peer_group'
      AND cp.user_id = v_uid
      AND cp.is_room_admin = true
  ) THEN
    RAISE EXCEPTION 'Добавлять участниц может только администратор этой группы';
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
    AND g.section = 'female'
    AND pp.role = 'student'
    AND pp.id <> v_uid
    AND pp.id = ANY(p_member_ids)
  ON CONFLICT (room_id, user_id) DO NOTHING;

  GET DIAGNOSTICS v_added = ROW_COUNT;
  RETURN v_added;
END;
$$;

CREATE OR REPLACE FUNCTION public.remove_peer_group_member(
  p_room_id uuid,
  p_target_user_id uuid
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

  IF NOT EXISTS (
    SELECT 1 FROM public.chat_rooms r
    JOIN public.chat_participants cp ON cp.room_id = r.id
    WHERE r.id = p_room_id
      AND r.kind = 'peer_group'
      AND cp.user_id = v_uid
      AND cp.is_room_admin = true
  ) THEN
    RAISE EXCEPTION 'Исключать участниц может только администратор этой группы';
  END IF;

  IF p_target_user_id = v_uid THEN
    RAISE EXCEPTION 'Используйте кнопку «Выйти из группы»';
  END IF;

  DELETE FROM public.chat_participants
  WHERE room_id = p_room_id AND user_id = p_target_user_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.leave_peer_group(p_room_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_remaining integer;
  v_admins integer;
  v_next_admin uuid;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.chat_rooms r
    WHERE r.id = p_room_id AND r.kind = 'peer_group'
  ) THEN
    RAISE EXCEPTION 'Из учебной группы преподавателя нельзя выйти через чат';
  END IF;

  DELETE FROM public.chat_participants
  WHERE room_id = p_room_id AND user_id = v_uid;

  SELECT count(*)::integer INTO v_remaining
  FROM public.chat_participants
  WHERE room_id = p_room_id;

  IF v_remaining = 0 THEN
    DELETE FROM public.chat_rooms WHERE id = p_room_id;
    RETURN;
  END IF;

  SELECT count(*)::integer INTO v_admins
  FROM public.chat_participants
  WHERE room_id = p_room_id AND is_room_admin = true;

  IF v_admins = 0 THEN
    SELECT user_id INTO v_next_admin
    FROM public.chat_participants
    WHERE room_id = p_room_id
    ORDER BY created_at ASC
    LIMIT 1;

    IF v_next_admin IS NOT NULL THEN
      UPDATE public.chat_participants
      SET is_room_admin = true
      WHERE room_id = p_room_id AND user_id = v_next_admin;
    END IF;
  END IF;
END;
$$;

-- 4. Update get_my_chat_rooms to include peer_group rooms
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
      'Женский чат · без учителя'::text AS r_subtitle,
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

-- 5. Update get_chat_room_members to support both 'group' and 'peer_group'
DROP FUNCTION IF EXISTS public.get_chat_room_members(uuid);
CREATE OR REPLACE FUNCTION public.get_chat_room_members(p_room_id uuid)
RETURNS TABLE (
  user_id uuid,
  full_name text,
  role text,
  is_teacher boolean,
  is_room_admin boolean,
  is_me boolean
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_room record;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT (SELECT private.can_access_chat_room(p_room_id)) THEN
    RAISE EXCEPTION 'Нет доступа к этому чату';
  END IF;

  SELECT id, kind, group_id INTO v_room
  FROM public.chat_rooms
  WHERE id = p_room_id;

  IF v_room.kind = 'peer_group' THEN
    RETURN QUERY
    SELECT
      p.id AS user_id,
      coalesce(nullif(btrim(p.full_name), ''), 'Участница') AS full_name,
      coalesce(p.role, 'student') AS role,
      false AS is_teacher,
      cp.is_room_admin,
      (p.id = v_uid) AS is_me
    FROM public.chat_participants cp
    JOIN public.profiles p ON p.id = cp.user_id
    WHERE cp.room_id = p_room_id
    ORDER BY cp.is_room_admin DESC, full_name ASC;
    RETURN;
  END IF;

  IF v_room.kind = 'group' AND v_room.group_id IS NOT NULL THEN
    RETURN QUERY
    WITH teacher_row AS (
      SELECT
        tp.id AS u_id,
        coalesce(nullif(btrim(tp.full_name), ''), 'Преподаватель') AS u_name,
        coalesce(tp.role, 'teacher') AS u_role,
        true AS u_is_teacher,
        true AS u_is_admin
      FROM public.groups g
      JOIN public.profiles tp ON tp.id = g.teacher_id
      WHERE g.id = v_room.group_id
    ),
    student_rows AS (
      SELECT
        sp.id AS u_id,
        coalesce(nullif(btrim(sp.full_name), ''), 'Ученик') AS u_name,
        coalesce(sp.role, 'student') AS u_role,
        false AS u_is_teacher,
        false AS u_is_admin
      FROM public.group_members gm
      JOIN public.profiles sp ON sp.id = gm.student_id
      WHERE gm.group_id = v_room.group_id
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
      a.u_is_admin AS is_room_admin,
      (a.u_id = v_uid) AS is_me
    FROM all_m a
    ORDER BY a.u_is_teacher DESC, a.u_name ASC;
  END IF;
END;
$$;

-- 6. Update get_total_unread_chat_count to include peer_group rooms
CREATE OR REPLACE FUNCTION public.get_total_unread_chat_count()
RETURNS integer
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_role text;
  v_total integer := 0;
BEGIN
  IF v_uid IS NULL THEN
    RETURN 0;
  END IF;

  SELECT role INTO v_role FROM public.profiles WHERE id = v_uid;

  WITH accessible AS (
    SELECT r.id AS room_id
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
    UNION
    SELECT cp.room_id
    FROM public.chat_participants cp
    JOIN public.chat_rooms r ON r.id = cp.room_id
    WHERE r.kind IN ('direct', 'peer_group') AND cp.user_id = v_uid
  )
  SELECT count(*)::integer
  INTO v_total
  FROM public.chat_messages cm
  JOIN accessible a ON a.room_id = cm.room_id
  LEFT JOIN public.chat_participants cp ON cp.room_id = cm.room_id AND cp.user_id = v_uid
  WHERE cm.deleted_at IS NULL
    AND cm.sender_id <> v_uid
    AND cm.created_at > coalesce(cp.last_read_at, '1970-01-01'::timestamptz);

  RETURN coalesce(v_total, 0);
END;
$$;

-- Grants
REVOKE EXECUTE ON FUNCTION public.can_create_female_peer_group() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_female_peer_candidates(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.create_female_peer_group(text, uuid[]) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.add_peer_group_members(uuid, uuid[]) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.remove_peer_group_member(uuid, uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.leave_peer_group(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_chat_room_members(uuid) FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.can_create_female_peer_group() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_female_peer_candidates(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.create_female_peer_group(text, uuid[]) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.add_peer_group_members(uuid, uuid[]) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.remove_peer_group_member(uuid, uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.leave_peer_group(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_chat_room_members(uuid) TO authenticated, service_role;

COMMIT;
