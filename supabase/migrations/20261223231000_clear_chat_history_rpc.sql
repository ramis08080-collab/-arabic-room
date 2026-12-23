-- RPC to clear all messages in a chat room (for me only, or for both/all)
BEGIN;

CREATE OR REPLACE FUNCTION public.clear_chat_history(
  p_room_id uuid,
  p_for_everyone boolean DEFAULT false
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_room public.chat_rooms%ROWTYPE;
  v_is_admin boolean := false;
  v_can_clear_all boolean := false;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT (SELECT private.can_access_chat_room(p_room_id)) THEN
    RAISE EXCEPTION 'Нет доступа к этому чату';
  END IF;

  SELECT * INTO v_room FROM public.chat_rooms WHERE id = p_room_id;
  IF v_room.id IS NULL THEN
    RETURN;
  END IF;

  IF NOT coalesce(p_for_everyone, false) THEN
    INSERT INTO public.chat_hidden_messages (user_id, message_id)
    SELECT v_uid, m.id
    FROM public.chat_messages m
    WHERE m.room_id = p_room_id
    ON CONFLICT (user_id, message_id) DO NOTHING;
    RETURN;
  END IF;

  -- For everyone: allowed in direct chats for either participant, or in groups for admin/teacher/creator
  IF v_room.kind = 'direct' THEN
    v_can_clear_all := true;
  ELSE
    SELECT (role = 'admin') INTO v_is_admin FROM public.profiles WHERE id = v_uid;
    IF coalesce(v_is_admin, false) OR v_room.created_by = v_uid THEN
      v_can_clear_all := true;
    ELSIF v_room.group_id IS NOT NULL THEN
      SELECT EXISTS (
        SELECT 1 FROM public.groups g WHERE g.id = v_room.group_id AND g.teacher_id = v_uid
      ) INTO v_can_clear_all;
    END IF;
  END IF;

  IF NOT v_can_clear_all THEN
    RAISE EXCEPTION 'Нет прав для удаления истории у всех участников';
  END IF;

  DELETE FROM public.chat_messages WHERE room_id = p_room_id;

  UPDATE public.chat_rooms
  SET last_message_preview = NULL,
      pinned_message_id = NULL
  WHERE id = p_room_id;
END;
$$;

REVOKE ALL ON FUNCTION public.clear_chat_history(uuid, boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.clear_chat_history(uuid, boolean) TO authenticated;

COMMIT;
