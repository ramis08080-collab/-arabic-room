-- Return who has read a chat message and when (for Telegram-style read receipts in context menu)
CREATE OR REPLACE FUNCTION public.get_message_read_receipts(p_message_id uuid)
RETURNS TABLE (
  user_id uuid,
  full_name text,
  avatar_url text,
  read_at timestamptz
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_room_id uuid;
  v_sender_id uuid;
  v_created_at timestamptz;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  SELECT m.room_id, m.sender_id, m.created_at
    INTO v_room_id, v_sender_id, v_created_at
  FROM public.chat_messages m
  WHERE m.id = p_message_id;

  IF v_room_id IS NULL THEN
    RETURN;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.chat_participants cp
    WHERE cp.room_id = v_room_id AND cp.user_id = v_uid
  ) THEN
    RAISE EXCEPTION 'Access denied';
  END IF;

  RETURN QUERY
  SELECT
    cp.user_id,
    COALESCE(NULLIF(trim(p.full_name), ''), 'Ученик')::text AS full_name,
    p.avatar_url::text AS avatar_url,
    cp.last_read_at AS read_at
  FROM public.chat_participants cp
  LEFT JOIN public.profiles p ON p.id = cp.user_id
  WHERE cp.room_id = v_room_id
    AND cp.user_id <> v_sender_id
    AND cp.last_read_at >= v_created_at
  ORDER BY cp.last_read_at DESC;
END;
$$;

REVOKE ALL ON FUNCTION public.get_message_read_receipts(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_message_read_receipts(uuid) TO authenticated;
