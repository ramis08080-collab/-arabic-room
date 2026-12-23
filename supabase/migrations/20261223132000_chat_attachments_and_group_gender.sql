-- Chat photo attachments (Storage bucket + attachment_url on chat_messages)
BEGIN;

-- 1. Storage bucket for chat photos (compressed JPEG/PNG/WebP up to 5 MB)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'chat-images',
  'chat-images',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']
)
ON CONFLICT (id) DO UPDATE
SET public = true,
    file_size_limit = 5242880,
    allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];

DROP POLICY IF EXISTS chat_images_select ON storage.objects;
CREATE POLICY chat_images_select ON storage.objects
  FOR SELECT TO public
  USING (bucket_id = 'chat-images');

DROP POLICY IF EXISTS chat_images_insert ON storage.objects;
CREATE POLICY chat_images_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'chat-images'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );

DROP POLICY IF EXISTS chat_images_delete ON storage.objects;
CREATE POLICY chat_images_delete ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'chat-images'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );

-- 2. Add attachment_url to chat_messages & allow photo-only messages
ALTER TABLE public.chat_messages
  ADD COLUMN IF NOT EXISTS attachment_url text;

ALTER TABLE public.chat_messages
  DROP CONSTRAINT IF EXISTS chat_messages_body_check;

ALTER TABLE public.chat_messages
  ADD CONSTRAINT chat_messages_body_or_attachment_chk CHECK (
    (char_length(btrim(coalesce(body, ''))) BETWEEN 1 AND 2000)
    OR (attachment_url IS NOT NULL AND char_length(btrim(body)) <= 2000)
  );

-- 3. Update get_chat_messages to return attachment_url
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
      m.attachment_url,
      m.reply_to_id,
      CASE
        WHEN rm.deleted_at IS NULL THEN coalesce(nullif(btrim(rm.body), ''), CASE WHEN rm.attachment_url IS NOT NULL THEN '📷 Фото' ELSE NULL END)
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
    ORDER BY m.created_at DESC
    LIMIT v_lim
  ) sub
  ORDER BY sub.created_at ASC;
END;
$$;

-- 4. Update send_chat_message to accept optional p_attachment_url
DROP FUNCTION IF EXISTS public.send_chat_message(uuid, text, uuid);
CREATE OR REPLACE FUNCTION public.send_chat_message(
  p_room_id uuid,
  p_body text,
  p_reply_to_id uuid DEFAULT NULL,
  p_attachment_url text DEFAULT NULL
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
  v_room record;
  v_msg_id uuid;
  v_preview text;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF v_att IS NULL AND (char_length(v_clean) < 1 OR char_length(v_clean) > 2000) THEN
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

  INSERT INTO public.chat_messages (room_id, sender_id, body, reply_to_id, attachment_url)
  VALUES (p_room_id, v_uid, v_clean, p_reply_to_id, v_att)
  RETURNING id INTO v_msg_id;

  IF v_att IS NOT NULL AND char_length(v_clean) > 0 THEN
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

REVOKE EXECUTE ON FUNCTION public.get_chat_messages(uuid, integer) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.send_chat_message(uuid, text, uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_chat_messages(uuid, integer) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.send_chat_message(uuid, text, uuid, text) TO authenticated, service_role;

COMMIT;
