-- Real-time read receipts (✓ sent -> ✓✓ read) for group, peer_group, and direct chats
BEGIN;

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
    ORDER BY m.created_at DESC
    LIMIT v_lim
  ) sub
  ORDER BY sub.created_at ASC;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_chat_messages(uuid, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_chat_messages(uuid, integer) TO authenticated, service_role;

-- Enable Realtime on chat_participants so ✓ flips to ✓✓ instantly when recipient reads
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'chat_participants'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.chat_participants;
  END IF;
END $$;

COMMIT;
