-- Compressed Voice Messages in Chat (up to 4 minutes, AAC/Opus)
BEGIN;

-- 1. Storage bucket for compressed voice notes (max 4 MB)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'chat-voice',
  'chat-voice',
  true,
  4194304,
  ARRAY['audio/mp4', 'audio/aac', 'audio/x-m4a', 'audio/webm', 'audio/ogg', 'audio/mpeg', 'audio/wav']
)
ON CONFLICT (id) DO UPDATE
SET public = true,
    file_size_limit = 4194304,
    allowed_mime_types = ARRAY['audio/mp4', 'audio/aac', 'audio/x-m4a', 'audio/webm', 'audio/ogg', 'audio/mpeg', 'audio/wav'];

DROP POLICY IF EXISTS chat_voice_select ON storage.objects;
CREATE POLICY chat_voice_select ON storage.objects
  FOR SELECT TO public
  USING (bucket_id = 'chat-voice');

DROP POLICY IF EXISTS chat_voice_insert ON storage.objects;
CREATE POLICY chat_voice_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'chat-voice'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );

DROP POLICY IF EXISTS chat_voice_delete ON storage.objects;
CREATE POLICY chat_voice_delete ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'chat-voice'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );

-- 2. Add voice_url & voice_duration_sec to chat_messages
ALTER TABLE public.chat_messages
  ADD COLUMN IF NOT EXISTS voice_url text,
  ADD COLUMN IF NOT EXISTS voice_duration_sec integer;

ALTER TABLE public.chat_messages
  DROP CONSTRAINT IF EXISTS chat_messages_body_or_attachment_chk;

ALTER TABLE public.chat_messages
  ADD CONSTRAINT chat_messages_body_or_attachment_chk CHECK (
    (char_length(btrim(coalesce(body, ''))) BETWEEN 1 AND 2000)
    OR ((attachment_url IS NOT NULL OR voice_url IS NOT NULL) AND char_length(btrim(coalesce(body, ''))) <= 2000)
  );

-- 3. Update get_chat_messages to return voice_url & voice_duration_sec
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
      m.reply_to_id,
      CASE
        WHEN rm.deleted_at IS NULL THEN coalesce(
          nullif(btrim(rm.body), ''),
          CASE
            WHEN rm.voice_url IS NOT NULL THEN '🎤 Голосовое сообщение'
            WHEN rm.attachment_url IS NOT NULL THEN '📷 Фото'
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
    ORDER BY m.created_at DESC
    LIMIT v_lim
  ) sub
  ORDER BY sub.created_at ASC;
END;
$$;

-- 4. Update send_chat_message to accept voice_url & voice_duration_sec
DROP FUNCTION IF EXISTS public.send_chat_message(uuid, text, uuid, text);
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

-- 5. Update delete_chat_message preview fallback to recognize voice_url
CREATE OR REPLACE FUNCTION public.delete_chat_message(p_message_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_msg record;
  v_prev record;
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
    RAISE EXCEPTION 'Недостаточно прав для удаления этого сообщения у всех';
  END IF;

  UPDATE public.chat_messages
  SET deleted_at = now()
  WHERE id = p_message_id;

  SELECT body, attachment_url, voice_url, created_at INTO v_prev
  FROM public.chat_messages
  WHERE room_id = v_msg.room_id AND deleted_at IS NULL
  ORDER BY created_at DESC
  LIMIT 1;

  UPDATE public.chat_rooms
  SET pinned_message_id = CASE WHEN pinned_message_id = p_message_id THEN NULL ELSE pinned_message_id END,
      last_message_at = v_prev.created_at,
      last_message_preview = CASE
        WHEN v_prev.created_at IS NULL THEN NULL
        WHEN v_prev.voice_url IS NOT NULL THEN '🎤 Голосовое сообщение'
        WHEN v_prev.attachment_url IS NOT NULL AND char_length(btrim(coalesce(v_prev.body, ''))) > 0
          THEN '📷 ' || left(regexp_replace(btrim(v_prev.body), '\s+', ' ', 'g'), 95)
        WHEN v_prev.attachment_url IS NOT NULL THEN '📷 Фото'
        ELSE left(regexp_replace(btrim(v_prev.body), '\s+', ' ', 'g'), 100)
      END
  WHERE id = v_msg.room_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_chat_messages(uuid, integer) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.send_chat_message(uuid, text, uuid, text, text, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_chat_messages(uuid, integer) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.send_chat_message(uuid, text, uuid, text, text, integer) TO authenticated, service_role;

COMMIT;
