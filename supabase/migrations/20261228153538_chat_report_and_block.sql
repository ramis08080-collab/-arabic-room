-- User-generated content safety controls (Apple App Store Guideline 1.2):
-- Allows any user to report offensive chat content/users and block/unblock abusive users.
BEGIN;

-- 1. Blocked users table
CREATE TABLE IF NOT EXISTS public.chat_blocked_users (
  blocker_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  blocked_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (blocker_id, blocked_id),
  CONSTRAINT chat_blocked_users_no_self_chk CHECK (blocker_id <> blocked_id)
);

CREATE INDEX IF NOT EXISTS idx_chat_blocked_users_blocked
  ON public.chat_blocked_users (blocked_id, blocker_id);

ALTER TABLE public.chat_blocked_users ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.chat_blocked_users FROM PUBLIC, anon;
GRANT SELECT, INSERT, DELETE ON public.chat_blocked_users TO authenticated, service_role;

DROP POLICY IF EXISTS chat_blocked_users_select ON public.chat_blocked_users;
CREATE POLICY chat_blocked_users_select ON public.chat_blocked_users
  FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = blocker_id OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS chat_blocked_users_insert ON public.chat_blocked_users;
CREATE POLICY chat_blocked_users_insert ON public.chat_blocked_users
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = blocker_id AND blocker_id <> blocked_id);

DROP POLICY IF EXISTS chat_blocked_users_delete ON public.chat_blocked_users;
CREATE POLICY chat_blocked_users_delete ON public.chat_blocked_users
  FOR DELETE TO authenticated
  USING ((SELECT auth.uid()) = blocker_id OR (SELECT private.is_admin()));

-- 2. Content/user moderation reports table
CREATE TABLE IF NOT EXISTS public.chat_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  reported_user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  room_id uuid REFERENCES public.chat_rooms(id) ON DELETE SET NULL,
  message_id uuid REFERENCES public.chat_messages(id) ON DELETE SET NULL,
  reason text NOT NULL CHECK (reason IN ('spam', 'harassment', 'inappropriate', 'other')),
  details text CHECK (details IS NULL OR char_length(details) <= 1000),
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'reviewed', 'resolved', 'dismissed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz,
  reviewed_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  CONSTRAINT chat_reports_no_self_chk CHECK (reporter_id <> reported_user_id)
);

CREATE INDEX IF NOT EXISTS idx_chat_reports_reporter
  ON public.chat_reports (reporter_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_chat_reports_status
  ON public.chat_reports (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_chat_reports_reported_user
  ON public.chat_reports (reported_user_id);

ALTER TABLE public.chat_reports ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.chat_reports FROM PUBLIC, anon;
GRANT SELECT, INSERT, UPDATE ON public.chat_reports TO authenticated, service_role;

DROP POLICY IF EXISTS chat_reports_select ON public.chat_reports;
CREATE POLICY chat_reports_select ON public.chat_reports
  FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = reporter_id OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS chat_reports_insert ON public.chat_reports;
CREATE POLICY chat_reports_insert ON public.chat_reports
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = reporter_id AND reporter_id <> reported_user_id);

DROP POLICY IF EXISTS chat_reports_update ON public.chat_reports;
CREATE POLICY chat_reports_update ON public.chat_reports
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));

-- 3. Private helper: check if a direct chat room is blocked in either direction
CREATE OR REPLACE FUNCTION private.is_direct_chat_blocked(p_room_id uuid, p_uid uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.chat_rooms r
    JOIN public.chat_participants cp
      ON cp.room_id = r.id
     AND cp.user_id <> p_uid
    JOIN public.chat_blocked_users bu
      ON (bu.blocker_id = p_uid AND bu.blocked_id = cp.user_id)
      OR (bu.blocker_id = cp.user_id AND bu.blocked_id = p_uid)
    WHERE r.id = p_room_id
      AND r.kind = 'direct'
  );
$$;

-- 4. RPC: Block a user
CREATE OR REPLACE FUNCTION public.block_chat_user(p_target_user_id uuid)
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

  IF p_target_user_id IS NULL OR p_target_user_id = v_uid THEN
    RAISE EXCEPTION 'Нельзя заблокировать самого себя';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = p_target_user_id) THEN
    RAISE EXCEPTION 'Пользователь не найден';
  END IF;

  INSERT INTO public.chat_blocked_users (blocker_id, blocked_id)
  VALUES (v_uid, p_target_user_id)
  ON CONFLICT (blocker_id, blocked_id) DO NOTHING;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.block_chat_user(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.block_chat_user(uuid) TO authenticated, service_role;

-- 5. RPC: Unblock a user
CREATE OR REPLACE FUNCTION public.unblock_chat_user(p_target_user_id uuid)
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

  DELETE FROM public.chat_blocked_users
  WHERE blocker_id = v_uid
    AND blocked_id = p_target_user_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.unblock_chat_user(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.unblock_chat_user(uuid) TO authenticated, service_role;

-- 6. RPC: List users I have blocked
CREATE OR REPLACE FUNCTION public.get_my_blocked_users()
RETURNS TABLE (
  user_id uuid,
  full_name text,
  avatar_url text,
  blocked_at timestamptz
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  RETURN QUERY
  SELECT
    bu.blocked_id AS user_id,
    coalesce(nullif(btrim(p.full_name), ''), 'Участник') AS full_name,
    p.avatar_url,
    bu.created_at AS blocked_at
  FROM public.chat_blocked_users bu
  JOIN public.profiles p ON p.id = bu.blocked_id
  WHERE bu.blocker_id = v_uid
  ORDER BY bu.created_at DESC;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_my_blocked_users() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_my_blocked_users() TO authenticated, service_role;

-- 7. RPC: Submit a report on a chat message or user
CREATE OR REPLACE FUNCTION public.report_chat_content(
  p_reported_user_id uuid,
  p_room_id uuid DEFAULT NULL,
  p_message_id uuid DEFAULT NULL,
  p_reason text DEFAULT 'inappropriate',
  p_details text DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_reason text := lower(btrim(coalesce(p_reason, 'inappropriate')));
  v_details text := nullif(btrim(coalesce(p_details, '')), '');
  v_report_id uuid;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF p_reported_user_id IS NULL OR p_reported_user_id = v_uid THEN
    RAISE EXCEPTION 'Нельзя отправить жалобу на самого себя';
  END IF;

  IF v_reason NOT IN ('spam', 'harassment', 'inappropriate', 'other') THEN
    v_reason := 'other';
  END IF;

  IF p_room_id IS NOT NULL AND NOT (SELECT private.can_access_chat_room(p_room_id)) THEN
    RAISE EXCEPTION 'Нет доступа к этому чату';
  END IF;

  INSERT INTO public.chat_reports (
    reporter_id,
    reported_user_id,
    room_id,
    message_id,
    reason,
    details
  )
  VALUES (
    v_uid,
    p_reported_user_id,
    p_room_id,
    p_message_id,
    v_reason,
    CASE WHEN v_details IS NOT NULL THEN left(v_details, 1000) ELSE NULL END
  )
  RETURNING id INTO v_report_id;

  RETURN v_report_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.report_chat_content(uuid, uuid, uuid, text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.report_chat_content(uuid, uuid, uuid, text, text) TO authenticated, service_role;

-- 8. Update get_chat_messages so messages from blocked users are hidden immediately
DROP FUNCTION IF EXISTS public.get_chat_messages(uuid, integer);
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
  attachment_url text,
  voice_url text,
  voice_duration_sec integer,
  media_expired boolean,
  is_read boolean,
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
  v_uid uuid := (SELECT auth.uid());
  v_lim integer := greatest(1, least(coalesce(p_limit, 80), 200));
BEGIN
  IF v_uid IS NULL THEN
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
      m.attachment_url,
      m.voice_url,
      m.voice_duration_sec,
      m.media_expired,
      EXISTS (
        SELECT 1
        FROM public.chat_participants cp
        WHERE cp.room_id = m.room_id
          AND cp.user_id <> m.sender_id
          AND cp.last_read_at >= m.created_at
      ) AS is_read,
      m.reply_to_id,
      CASE
        WHEN rm.deleted_at IS NULL THEN coalesce(
          nullif(btrim(rm.body), ''),
          CASE
            WHEN rm.voice_url IS NOT NULL THEN '🎤 Голосовое сообщение'
            WHEN rm.attachment_url IS NOT NULL THEN '📷 Фото'
            WHEN rm.media_expired THEN '⏳ Медиафайл удалён (30 дн.)'
            ELSE NULL
          END
        )
        ELSE NULL
      END AS reply_body,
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
      AND NOT EXISTS (
        SELECT 1 FROM public.chat_hidden_messages hm
        WHERE hm.user_id = v_uid AND hm.message_id = m.id
      )
      AND NOT EXISTS (
        SELECT 1 FROM public.chat_blocked_users bu
        WHERE bu.blocker_id = v_uid AND bu.blocked_id = m.sender_id
      )
    ORDER BY m.created_at DESC
    LIMIT v_lim
  ) sub
  ORDER BY sub.created_at ASC;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_chat_messages(uuid, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_chat_messages(uuid, integer) TO authenticated, service_role;

-- 9. Update send_chat_message to prevent direct messages when either side blocked the other
CREATE OR REPLACE FUNCTION public.send_chat_message(
  p_room_id uuid,
  p_body text,
  p_reply_to_id uuid DEFAULT NULL,
  p_attachment_url text DEFAULT NULL,
  p_voice_url text DEFAULT NULL,
  p_voice_duration_sec integer DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_clean text := btrim(coalesce(p_body, ''));
  v_att text := nullif(btrim(coalesce(p_attachment_url, '')), '');
  v_voice text := nullif(btrim(coalesce(p_voice_url, '')), '');
  v_dur integer := CASE WHEN p_voice_duration_sec IS NOT NULL THEN greatest(1, least(p_voice_duration_sec, 245)) ELSE NULL END;
  v_room record;
  v_msg_id uuid;
  v_preview text;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF v_att IS NULL AND v_voice IS NULL AND (char_length(v_clean) < 1 OR char_length(v_clean) > 2000) THEN
    RAISE EXCEPTION 'Сообщение должно содержать от 1 до 2000 символов';
  END IF;

  IF char_length(v_clean) > 2000 THEN
    RAISE EXCEPTION 'Подпись слишком длинная (максимум 2000 символов)';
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

  IF v_room.kind = 'direct' AND (SELECT private.is_direct_chat_blocked(p_room_id, v_uid)) THEN
    RAISE EXCEPTION 'Отправка сообщений недоступна: пользователь заблокирован';
  END IF;

  INSERT INTO public.chat_messages (room_id, sender_id, body, reply_to_id, attachment_url, voice_url, voice_duration_sec)
  VALUES (p_room_id, v_uid, v_clean, p_reply_to_id, v_att, v_voice, v_dur)
  RETURNING id INTO v_msg_id;

  IF v_voice IS NOT NULL THEN
    v_preview := '🎤 Голосовое сообщение';
  ELSIF v_att IS NOT NULL AND char_length(v_clean) > 0 THEN
    v_preview := '📷 ' || left(regexp_replace(v_clean, '\s+', ' ', 'g'), 95);
  ELSIF v_att IS NOT NULL THEN
    v_preview := '📷 Фото';
  ELSE
    v_preview := left(regexp_replace(v_clean, '\s+', ' ', 'g'), 100);
  END IF;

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

REVOKE EXECUTE ON FUNCTION public.send_chat_message(uuid, text, uuid, text, text, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.send_chat_message(uuid, text, uuid, text, text, integer) TO authenticated, service_role;

-- 10. Update start_chat_call to prevent direct calls when either side blocked the other
CREATE OR REPLACE FUNCTION public.start_chat_call(
  p_room_id uuid,
  p_call_type text DEFAULT 'audio'
)
RETURNS TABLE (
  id uuid,
  room_id uuid,
  started_by uuid,
  call_type text,
  status text,
  participant_ids uuid[],
  started_at timestamptz,
  joined_existing boolean
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
#variable_conflict use_column
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_type text := CASE WHEN p_call_type = 'video' THEN 'video' ELSE 'audio' END;
  v_existing public.chat_calls%ROWTYPE;
  v_created public.chat_calls%ROWTYPE;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT (SELECT private.can_access_chat_room(p_room_id)) THEN
    RAISE EXCEPTION 'Нет доступа к этому чату';
  END IF;

  IF (SELECT private.is_direct_chat_blocked(p_room_id, v_uid)) THEN
    RAISE EXCEPTION 'Звонок недоступен: пользователь заблокирован';
  END IF;

  -- Clean up stale calls in this room (ringing > 90s or active > 6h)
  UPDATE public.chat_calls c
  SET status = CASE WHEN c.status = 'ringing' THEN 'missed' ELSE 'ended' END,
      ended_at = now()
  WHERE c.room_id = p_room_id
    AND (
      (c.status = 'ringing' AND c.started_at < now() - interval '90 seconds')
      OR (c.status = 'active' AND c.started_at < now() - interval '6 hours')
    );

  -- If there is already a live call in this room, join it instead of creating a duplicate
  SELECT * INTO v_existing
  FROM public.chat_calls c
  WHERE c.room_id = p_room_id
    AND c.status IN ('ringing', 'active')
  ORDER BY c.started_at DESC
  LIMIT 1;

  IF v_existing.id IS NOT NULL THEN
    UPDATE public.chat_calls c
    SET
      participant_ids = CASE
        WHEN v_uid = ANY(c.participant_ids) THEN c.participant_ids
        ELSE array_append(c.participant_ids, v_uid)
      END,
      status = CASE
        WHEN c.status = 'ringing' AND c.started_by <> v_uid THEN 'active'
        ELSE c.status
      END,
      answered_at = CASE
        WHEN c.answered_at IS NULL AND c.started_by <> v_uid THEN now()
        ELSE c.answered_at
      END
    WHERE c.id = v_existing.id
    RETURNING * INTO v_existing;

    RETURN QUERY SELECT
      v_existing.id,
      v_existing.room_id,
      v_existing.started_by,
      v_existing.call_type,
      v_existing.status,
      v_existing.participant_ids,
      v_existing.started_at,
      true;
    RETURN;
  END IF;

  INSERT INTO public.chat_calls (room_id, started_by, call_type, status, participant_ids)
  VALUES (p_room_id, v_uid, v_type, 'ringing', ARRAY[v_uid])
  RETURNING * INTO v_created;

  RETURN QUERY SELECT
    v_created.id,
    v_created.room_id,
    v_created.started_by,
    v_created.call_type,
    v_created.status,
    v_created.participant_ids,
    v_created.started_at,
    false;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.start_chat_call(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.start_chat_call(uuid, text) TO authenticated, service_role;

COMMIT;
