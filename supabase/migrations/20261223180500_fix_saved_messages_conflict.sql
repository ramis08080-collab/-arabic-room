-- Fix open_saved_messages_chat() ON CONFLICT for partial unique index on chat_rooms.direct_key
BEGIN;

CREATE OR REPLACE FUNCTION public.open_saved_messages_chat()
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

  v_key := 'saved:' || v_uid::text;

  SELECT id INTO v_room_id
  FROM public.chat_rooms
  WHERE kind = 'direct' AND direct_key = v_key;

  IF v_room_id IS NULL THEN
    BEGIN
      INSERT INTO public.chat_rooms (kind, direct_key)
      VALUES ('direct', v_key)
      RETURNING id INTO v_room_id;
    EXCEPTION WHEN unique_violation THEN
      SELECT id INTO v_room_id
      FROM public.chat_rooms
      WHERE kind = 'direct' AND direct_key = v_key;
    END;
  END IF;

  INSERT INTO public.chat_participants (room_id, user_id, last_read_at)
  VALUES (v_room_id, v_uid, now())
  ON CONFLICT (room_id, user_id) DO NOTHING;

  RETURN v_room_id;
END;
$$;

COMMIT;
