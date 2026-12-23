-- Support deleting a chat message "only for me" (chat_hidden_messages) or "for everyone"
BEGIN;

CREATE TABLE IF NOT EXISTS public.chat_hidden_messages (
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  message_id uuid NOT NULL REFERENCES public.chat_messages(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, message_id)
);

CREATE INDEX IF NOT EXISTS idx_chat_hidden_messages_msg
  ON public.chat_hidden_messages (message_id);

ALTER TABLE public.chat_hidden_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS chat_hidden_messages_own ON public.chat_hidden_messages;
CREATE POLICY chat_hidden_messages_own ON public.chat_hidden_messages
  FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

-- Hide a message only for the current user
CREATE OR REPLACE FUNCTION public.hide_chat_message_for_me(p_message_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_room_id uuid;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT room_id INTO v_room_id
  FROM public.chat_messages
  WHERE id = p_message_id;

  IF v_room_id IS NULL OR NOT (SELECT private.can_access_chat_room(v_room_id)) THEN
    RETURN;
  END IF;

  INSERT INTO public.chat_hidden_messages (user_id, message_id)
  VALUES (v_uid, p_message_id)
  ON CONFLICT (user_id, message_id) DO NOTHING;
END;
$$;

-- Update get_chat_messages to exclude messages hidden by the current user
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

-- Update delete_chat_message (delete for everyone) to also refresh last_message_preview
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

  SELECT body, attachment_url, created_at INTO v_prev
  FROM public.chat_messages
  WHERE room_id = v_msg.room_id AND deleted_at IS NULL
  ORDER BY created_at DESC
  LIMIT 1;

  UPDATE public.chat_rooms
  SET pinned_message_id = CASE WHEN pinned_message_id = p_message_id THEN NULL ELSE pinned_message_id END,
      last_message_at = v_prev.created_at,
      last_message_preview = CASE
        WHEN v_prev.created_at IS NULL THEN NULL
        WHEN v_prev.attachment_url IS NOT NULL AND char_length(btrim(coalesce(v_prev.body, ''))) > 0
          THEN '📷 ' || left(regexp_replace(btrim(v_prev.body), '\s+', ' ', 'g'), 95)
        WHEN v_prev.attachment_url IS NOT NULL THEN '📷 Фото'
        ELSE left(regexp_replace(btrim(v_prev.body), '\s+', ' ', 'g'), 100)
      END
  WHERE id = v_msg.room_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.hide_chat_message_for_me(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.hide_chat_message_for_me(uuid) TO authenticated, service_role;

COMMIT;
