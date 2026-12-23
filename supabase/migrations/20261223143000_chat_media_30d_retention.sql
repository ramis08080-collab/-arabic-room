-- 30-day retention support for chat voice messages & photos
BEGIN;

ALTER TABLE public.chat_messages
  ADD COLUMN IF NOT EXISTS media_expired boolean NOT NULL DEFAULT false;

ALTER TABLE public.chat_messages
  DROP CONSTRAINT IF EXISTS chat_messages_body_or_attachment_chk;

ALTER TABLE public.chat_messages
  ADD CONSTRAINT chat_messages_body_or_attachment_chk CHECK (
    (char_length(btrim(coalesce(body, ''))) BETWEEN 1 AND 2000)
    OR ((attachment_url IS NOT NULL OR voice_url IS NOT NULL OR media_expired = true) AND char_length(btrim(coalesce(body, ''))) <= 2000)
  );

CREATE INDEX IF NOT EXISTS idx_chat_messages_media_retention
  ON public.chat_messages (created_at)
  WHERE (voice_url IS NOT NULL OR attachment_url IS NOT NULL);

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
    ORDER BY m.created_at DESC
    LIMIT v_lim
  ) sub
  ORDER BY sub.created_at ASC;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_chat_messages(uuid, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_chat_messages(uuid, integer) TO authenticated, service_role;

COMMIT;
