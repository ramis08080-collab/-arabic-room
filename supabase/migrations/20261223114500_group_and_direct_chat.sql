-- Group and Direct Text Chat (Telegram-style, text + emoji only, strict group isolation + Realtime)
BEGIN;

-- 1. Core tables
CREATE TABLE IF NOT EXISTS public.chat_rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (kind IN ('group', 'direct')),
  group_id uuid REFERENCES public.groups(id) ON DELETE CASCADE,
  direct_key text,
  teacher_only boolean NOT NULL DEFAULT false,
  pinned_message_id uuid,
  last_message_at timestamptz,
  last_message_preview text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT chat_rooms_kind_ref_chk CHECK (
    (kind = 'group' AND group_id IS NOT NULL AND direct_key IS NULL)
    OR (kind = 'direct' AND group_id IS NULL AND direct_key IS NOT NULL)
  )
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_rooms_group_unique
  ON public.chat_rooms (group_id) WHERE kind = 'group';

CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_rooms_direct_unique
  ON public.chat_rooms (direct_key) WHERE kind = 'direct';

CREATE INDEX IF NOT EXISTS idx_chat_rooms_last_msg
  ON public.chat_rooms (last_message_at DESC NULLS LAST);

CREATE TABLE IF NOT EXISTS public.chat_participants (
  room_id uuid NOT NULL REFERENCES public.chat_rooms(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  last_read_at timestamptz NOT NULL DEFAULT now(),
  muted boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (room_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_chat_participants_user
  ON public.chat_participants (user_id, room_id);

CREATE TABLE IF NOT EXISTS public.chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES public.chat_rooms(id) ON DELETE CASCADE,
  sender_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  body text NOT NULL CHECK (char_length(btrim(body)) BETWEEN 1 AND 2000),
  reply_to_id uuid REFERENCES public.chat_messages(id) ON DELETE SET NULL,
  reactions jsonb NOT NULL DEFAULT '{}'::jsonb,
  edited_at timestamptz,
  deleted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_chat_messages_room_created
  ON public.chat_messages (room_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_chat_messages_sender
  ON public.chat_messages (sender_id);

ALTER TABLE public.chat_rooms
  DROP CONSTRAINT IF EXISTS chat_rooms_pinned_message_fk;
ALTER TABLE public.chat_rooms
  ADD CONSTRAINT chat_rooms_pinned_message_fk
  FOREIGN KEY (pinned_message_id) REFERENCES public.chat_messages(id) ON DELETE SET NULL;

-- 2. Private security helper functions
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
          r.kind = 'direct'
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
      AND r.kind = 'group'
      AND (
        private.teaches_group(r.group_id)
        OR private.is_admin()
      )
  );
$$;

CREATE OR REPLACE FUNCTION private.can_dm_user(p_target_id uuid)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_my_role text;
  v_target_role text;
BEGIN
  IF v_uid IS NULL OR p_target_id IS NULL OR v_uid = p_target_id THEN
    RETURN false;
  END IF;

  SELECT role INTO v_my_role FROM public.profiles WHERE id = v_uid;
  SELECT role INTO v_target_role FROM public.profiles WHERE id = p_target_id;

  IF v_target_role IS NULL THEN
    RETURN false;
  END IF;

  -- Admin can DM anyone
  IF v_my_role = 'admin' THEN
    RETURN true;
  END IF;

  -- Teacher can DM any student in their active groups, or other teachers/admins
  IF v_my_role = 'teacher' THEN
    IF v_target_role IN ('teacher', 'admin') THEN
      RETURN true;
    END IF;
    RETURN EXISTS (
      SELECT 1
      FROM public.groups g
      JOIN public.group_members gm ON gm.group_id = g.id
      WHERE g.teacher_id = v_uid
        AND g.archived_at IS NULL
        AND gm.student_id = p_target_id
    );
  END IF;

  -- Student can DM the teacher of any active group they belong to (or admin)
  IF EXISTS (
    SELECT 1
    FROM public.group_members gm
    JOIN public.groups g ON g.id = gm.group_id
    WHERE gm.student_id = v_uid
      AND g.archived_at IS NULL
      AND g.teacher_id = p_target_id
  ) THEN
    RETURN true;
  END IF;

  -- Student can DM another student ONLY if they share an active group (strict male/female isolation)
  RETURN EXISTS (
    SELECT 1
    FROM public.group_members gm1
    JOIN public.group_members gm2 ON gm2.group_id = gm1.group_id
    JOIN public.groups g ON g.id = gm1.group_id
    WHERE gm1.student_id = v_uid
      AND gm2.student_id = p_target_id
      AND g.archived_at IS NULL
  );
END;
$$;

-- 3. Row Level Security
ALTER TABLE public.chat_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS chat_rooms_select ON public.chat_rooms;
CREATE POLICY chat_rooms_select ON public.chat_rooms
  FOR SELECT TO authenticated
  USING ((SELECT private.can_access_chat_room(id)));

DROP POLICY IF EXISTS chat_participants_select ON public.chat_participants;
CREATE POLICY chat_participants_select ON public.chat_participants
  FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT private.can_access_chat_room(room_id)));

DROP POLICY IF EXISTS chat_messages_select ON public.chat_messages;
CREATE POLICY chat_messages_select ON public.chat_messages
  FOR SELECT TO authenticated
  USING ((SELECT private.can_access_chat_room(room_id)));

-- 4. RPC Functions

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
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_role text;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT role INTO v_role FROM public.profiles WHERE id = v_uid;

  -- Ensure every active group visible to this user has a chat_room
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
  ON CONFLICT (group_id) WHERE (kind = 'group') DO NOTHING;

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
    (CASE WHEN ar.r_kind = 'group' THEN 0 ELSE 1 END) ASC,
    ar.r_last_at DESC NULLS LAST,
    ar.r_title ASC;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_chat_contacts()
RETURNS TABLE (
  user_id uuid,
  full_name text,
  role text,
  group_name text,
  is_teacher boolean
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

  SELECT p.role INTO v_role FROM public.profiles p WHERE p.id = v_uid;

  IF v_role IN ('teacher', 'admin') THEN
    RETURN QUERY
    SELECT DISTINCT ON (p.id)
      p.id AS user_id,
      coalesce(nullif(btrim(p.full_name), ''), 'Ученик') AS full_name,
      p.role,
      g.name AS group_name,
      (p.role IN ('teacher', 'admin')) AS is_teacher
    FROM public.groups g
    JOIN public.group_members gm ON gm.group_id = g.id
    JOIN public.profiles p ON p.id = gm.student_id
    WHERE g.archived_at IS NULL
      AND (v_role = 'admin' OR g.teacher_id = v_uid)
      AND p.id <> v_uid
    ORDER BY p.id, g.name ASC;
  ELSE
    RETURN QUERY
    WITH teachers AS (
      SELECT DISTINCT ON (tp.id)
        tp.id AS u_id,
        coalesce(nullif(btrim(tp.full_name), ''), 'Преподаватель') AS u_name,
        tp.role AS u_role,
        g.name AS g_name,
        true AS u_is_teacher
      FROM public.group_members gm
      JOIN public.groups g ON g.id = gm.group_id
      JOIN public.profiles tp ON tp.id = g.teacher_id
      WHERE gm.student_id = v_uid
        AND g.archived_at IS NULL
        AND tp.id <> v_uid
      ORDER BY tp.id, g.name ASC
    ),
    peers AS (
      SELECT DISTINCT ON (pp.id)
        pp.id AS u_id,
        coalesce(nullif(btrim(pp.full_name), ''), 'Ученик') AS u_name,
        pp.role AS u_role,
        g.name AS g_name,
        false AS u_is_teacher
      FROM public.group_members my_gm
      JOIN public.groups g ON g.id = my_gm.group_id
      JOIN public.group_members peer_gm ON peer_gm.group_id = g.id
      JOIN public.profiles pp ON pp.id = peer_gm.student_id
      WHERE my_gm.student_id = v_uid
        AND g.archived_at IS NULL
        AND pp.id <> v_uid
      ORDER BY pp.id, g.name ASC
    ),
    combined AS (
      SELECT * FROM teachers
      UNION ALL
      SELECT * FROM peers
    )
    SELECT c.u_id, c.u_name, c.u_role, c.g_name, c.u_is_teacher
    FROM combined c
    ORDER BY c.u_is_teacher DESC, c.u_name ASC;
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.open_direct_chat(p_target_user_id uuid)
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

  IF NOT (SELECT private.can_dm_user(p_target_user_id)) THEN
    RAISE EXCEPTION 'Личная переписка разрешена только с преподавателем и участниками вашей группы';
  END IF;

  IF v_uid::text < p_target_user_id::text THEN
    v_key := v_uid::text || ':' || p_target_user_id::text;
  ELSE
    v_key := p_target_user_id::text || ':' || v_uid::text;
  END IF;

  SELECT id INTO v_room_id
  FROM public.chat_rooms
  WHERE kind = 'direct' AND direct_key = v_key;

  IF v_room_id IS NULL THEN
    INSERT INTO public.chat_rooms (kind, direct_key)
    VALUES ('direct', v_key)
    ON CONFLICT (direct_key) WHERE (kind = 'direct') DO NOTHING
    RETURNING id INTO v_room_id;

    IF v_room_id IS NULL THEN
      SELECT id INTO v_room_id
      FROM public.chat_rooms
      WHERE kind = 'direct' AND direct_key = v_key;
    END IF;
  END IF;

  INSERT INTO public.chat_participants (room_id, user_id, last_read_at)
  VALUES
    (v_room_id, v_uid, now()),
    (v_room_id, p_target_user_id, '1970-01-01'::timestamptz)
  ON CONFLICT (room_id, user_id) DO NOTHING;

  RETURN v_room_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_chat_messages(
  p_room_id uuid,
  p_limit integer DEFAULT 80
)
RETURNS TABLE (
  id uuid,
  room_id uuid,
  sender_id uuid,
  sender_name text,
  sender_role text,
  body text,
  reply_to_id uuid,
  reply_body text,
  reply_sender_name text,
  reactions jsonb,
  edited_at timestamptz,
  created_at timestamptz
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_lim integer := greatest(1, least(coalesce(p_limit, 80), 200));
BEGIN
  IF (SELECT auth.uid()) IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT (SELECT private.can_access_chat_room(p_room_id)) THEN
    RAISE EXCEPTION 'Нет доступа к этому чату';
  END IF;

  RETURN QUERY
  SELECT * FROM (
    SELECT
      m.id,
      m.room_id,
      m.sender_id,
      coalesce(nullif(btrim(sp.full_name), ''), 'Участник') AS sender_name,
      coalesce(sp.role, 'student') AS sender_role,
      m.body,
      m.reply_to_id,
      CASE WHEN rm.deleted_at IS NULL THEN rm.body ELSE NULL END AS reply_body,
      CASE WHEN rm.deleted_at IS NULL THEN coalesce(nullif(btrim(rp.full_name), ''), 'Участник') ELSE NULL END AS reply_sender_name,
      m.reactions,
      m.edited_at,
      m.created_at
    FROM public.chat_messages m
    JOIN public.profiles sp ON sp.id = m.sender_id
    LEFT JOIN public.chat_messages rm ON rm.id = m.reply_to_id
    LEFT JOIN public.profiles rp ON rp.id = rm.sender_id
    WHERE m.room_id = p_room_id
      AND m.deleted_at IS NULL
    ORDER BY m.created_at DESC
    LIMIT v_lim
  ) sub
  ORDER BY sub.created_at ASC;
END;
$$;

CREATE OR REPLACE FUNCTION public.send_chat_message(
  p_room_id uuid,
  p_body text,
  p_reply_to_id uuid DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_clean text := btrim(coalesce(p_body, ''));
  v_room record;
  v_msg_id uuid;
  v_preview text;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF char_length(v_clean) < 1 OR char_length(v_clean) > 2000 THEN
    RAISE EXCEPTION 'Сообщение должно содержать от 1 до 2000 символов';
  END IF;

  IF NOT (SELECT private.can_access_chat_room(p_room_id)) THEN
    RAISE EXCEPTION 'Нет доступа к этому чату';
  END IF;

  SELECT * INTO v_room FROM public.chat_rooms WHERE id = p_room_id;

  IF v_room.kind = 'group' AND v_room.teacher_only = true THEN
    IF NOT (SELECT private.can_moderate_chat_room(p_room_id)) THEN
      RAISE EXCEPTION 'В этом чате сейчас может писать только преподаватель';
    END IF;
  END IF;

  INSERT INTO public.chat_messages (room_id, sender_id, body, reply_to_id)
  VALUES (p_room_id, v_uid, v_clean, p_reply_to_id)
  RETURNING id INTO v_msg_id;

  v_preview := left(regexp_replace(v_clean, '\s+', ' ', 'g'), 100);

  UPDATE public.chat_rooms
  SET last_message_at = now(),
      last_message_preview = v_preview
  WHERE id = p_room_id;

  INSERT INTO public.chat_participants (room_id, user_id, last_read_at)
  VALUES (p_room_id, v_uid, now())
  ON CONFLICT (room_id, user_id)
  DO UPDATE SET last_read_at = now();

  RETURN v_msg_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.mark_chat_room_read(p_room_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL THEN
    RETURN;
  END IF;

  IF NOT (SELECT private.can_access_chat_room(p_room_id)) THEN
    RETURN;
  END IF;

  INSERT INTO public.chat_participants (room_id, user_id, last_read_at)
  VALUES (p_room_id, v_uid, now())
  ON CONFLICT (room_id, user_id)
  DO UPDATE SET last_read_at = now();
END;
$$;

CREATE OR REPLACE FUNCTION public.toggle_chat_reaction(
  p_message_id uuid,
  p_emoji text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_emoji text := btrim(coalesce(p_emoji, ''));
  v_room_id uuid;
  v_reactions jsonb;
  v_list jsonb;
  v_uid_text text;
  v_new_list jsonb;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF char_length(v_emoji) < 1 OR char_length(v_emoji) > 12 THEN
    RAISE EXCEPTION 'Некорректный эмодзи';
  END IF;

  SELECT room_id, reactions INTO v_room_id, v_reactions
  FROM public.chat_messages
  WHERE id = p_message_id AND deleted_at IS NULL;

  IF v_room_id IS NULL OR NOT (SELECT private.can_access_chat_room(v_room_id)) THEN
    RAISE EXCEPTION 'Сообщение не найдено';
  END IF;

  v_uid_text := v_uid::text;
  v_list := coalesce(v_reactions -> v_emoji, '[]'::jsonb);

  IF v_list ? v_uid_text THEN
    SELECT coalesce(jsonb_agg(elem), '[]'::jsonb)
    INTO v_new_list
    FROM jsonb_array_elements_text(v_list) AS elem
    WHERE elem <> v_uid_text;
  ELSE
    v_new_list := v_list || to_jsonb(v_uid_text);
  END IF;

  IF jsonb_array_length(v_new_list) = 0 THEN
    v_reactions := v_reactions - v_emoji;
  ELSE
    v_reactions := jsonb_set(coalesce(v_reactions, '{}'::jsonb), ARRAY[v_emoji], v_new_list, true);
  END IF;

  UPDATE public.chat_messages
  SET reactions = v_reactions
  WHERE id = p_message_id;

  RETURN v_reactions;
END;
$$;

CREATE OR REPLACE FUNCTION public.edit_chat_message(
  p_message_id uuid,
  p_body text
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_clean text := btrim(coalesce(p_body, ''));
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF char_length(v_clean) < 1 OR char_length(v_clean) > 2000 THEN
    RAISE EXCEPTION 'Сообщение должно содержать от 1 до 2000 символов';
  END IF;

  UPDATE public.chat_messages
  SET body = v_clean,
      edited_at = now()
  WHERE id = p_message_id
    AND sender_id = v_uid
    AND deleted_at IS NULL;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Нельзя редактировать это сообщение';
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.delete_chat_message(p_message_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_msg record;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT id, room_id, sender_id INTO v_msg
  FROM public.chat_messages
  WHERE id = p_message_id AND deleted_at IS NULL;

  IF v_msg.id IS NULL THEN
    RETURN;
  END IF;

  IF v_msg.sender_id <> v_uid AND NOT (SELECT private.can_moderate_chat_room(v_msg.room_id)) THEN
    RAISE EXCEPTION 'Недостаточно прав для удаления этого сообщения';
  END IF;

  UPDATE public.chat_messages
  SET deleted_at = now()
  WHERE id = p_message_id;

  UPDATE public.chat_rooms
  SET pinned_message_id = NULL
  WHERE id = v_msg.room_id AND pinned_message_id = p_message_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.set_chat_room_pinned(
  p_room_id uuid,
  p_message_id uuid DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NOT (SELECT private.can_moderate_chat_room(p_room_id)) THEN
    RAISE EXCEPTION 'Закреплять сообщения может только преподаватель группы';
  END IF;

  UPDATE public.chat_rooms
  SET pinned_message_id = p_message_id
  WHERE id = p_room_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.set_chat_room_teacher_only(
  p_room_id uuid,
  p_teacher_only boolean
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NOT (SELECT private.can_moderate_chat_room(p_room_id)) THEN
    RAISE EXCEPTION 'Изменять режим чата может только преподаватель группы';
  END IF;

  UPDATE public.chat_rooms
  SET teacher_only = coalesce(p_teacher_only, false)
  WHERE id = p_room_id;
END;
$$;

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
    WHERE r.kind = 'direct' AND cp.user_id = v_uid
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
REVOKE EXECUTE ON FUNCTION public.get_my_chat_rooms() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_chat_contacts() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.open_direct_chat(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_chat_messages(uuid, integer) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.send_chat_message(uuid, text, uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.mark_chat_room_read(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.toggle_chat_reaction(uuid, text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.edit_chat_message(uuid, text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.delete_chat_message(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.set_chat_room_pinned(uuid, uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.set_chat_room_teacher_only(uuid, boolean) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_total_unread_chat_count() FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.get_my_chat_rooms() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_chat_contacts() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.open_direct_chat(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_chat_messages(uuid, integer) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.send_chat_message(uuid, text, uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.mark_chat_room_read(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.toggle_chat_reaction(uuid, text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.edit_chat_message(uuid, text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.delete_chat_message(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.set_chat_room_pinned(uuid, uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.set_chat_room_teacher_only(uuid, boolean) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_total_unread_chat_count() TO authenticated, service_role;

-- 5. Enable Supabase Realtime for chat tables
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'chat_messages'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.chat_messages;
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'chat_rooms'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.chat_rooms;
  END IF;
END $$;

COMMIT;
