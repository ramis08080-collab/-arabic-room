-- Per-chat Telegram-style auto-delete timer (1..6 days, 1..3 weeks, 1..6 months, 1 year, or NULL = off)
BEGIN;

ALTER TABLE public.chat_rooms
  ADD COLUMN IF NOT EXISTS auto_delete_days integer
  CHECK (auto_delete_days IS NULL OR auto_delete_days IN (1, 2, 3, 4, 5, 6, 7, 14, 21, 30, 60, 90, 120, 150, 180, 365));

CREATE OR REPLACE FUNCTION public.get_chat_room_auto_delete(p_room_id uuid)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_days integer;
BEGIN
  IF v_uid IS NULL OR NOT (SELECT private.can_access_chat_room(p_room_id)) THEN
    RETURN NULL;
  END IF;

  SELECT auto_delete_days INTO v_days
  FROM public.chat_rooms
  WHERE id = p_room_id;

  -- Lazily purge expired messages in this room when opened
  IF v_days IS NOT NULL THEN
    DELETE FROM public.chat_messages
    WHERE room_id = p_room_id
      AND created_at < now() - make_interval(days => v_days);
  END IF;

  RETURN v_days;
END;
$$;

CREATE OR REPLACE FUNCTION public.set_chat_room_auto_delete(
  p_room_id uuid,
  p_days integer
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
  v_can_change boolean := false;
  v_label text;
  v_notice text;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT (SELECT private.can_access_chat_room(p_room_id)) THEN
    RAISE EXCEPTION 'Нет доступа к этому чату';
  END IF;

  IF p_days IS NOT NULL AND p_days NOT IN (1, 2, 3, 4, 5, 6, 7, 14, 21, 30, 60, 90, 120, 150, 180, 365) THEN
    RAISE EXCEPTION 'Некорректный срок автоудаления';
  END IF;

  SELECT * INTO v_room FROM public.chat_rooms WHERE id = p_room_id;
  IF v_room.id IS NULL THEN
    RETURN;
  END IF;

  IF v_room.kind = 'direct' THEN
    v_can_change := true;
  ELSE
    SELECT (role = 'admin') INTO v_is_admin FROM public.profiles WHERE id = v_uid;
    IF coalesce(v_is_admin, false) OR v_room.created_by = v_uid THEN
      v_can_change := true;
    ELSIF v_room.group_id IS NOT NULL THEN
      SELECT EXISTS (
        SELECT 1 FROM public.groups g WHERE g.id = v_room.group_id AND g.teacher_id = v_uid
      ) INTO v_can_change;
    END IF;
  END IF;

  IF NOT v_can_change THEN
    RAISE EXCEPTION 'Изменять автоудаление в группе может только администратор или преподаватель';
  END IF;

  UPDATE public.chat_rooms
  SET auto_delete_days = p_days
  WHERE id = p_room_id;

  IF p_days IS NOT NULL THEN
    DELETE FROM public.chat_messages
    WHERE room_id = p_room_id
      AND created_at < now() - make_interval(days => p_days);
  END IF;

  v_label := CASE p_days
    WHEN 1 THEN '1 день'
    WHEN 2 THEN '2 дня'
    WHEN 3 THEN '3 дня'
    WHEN 4 THEN '4 дня'
    WHEN 5 THEN '5 дней'
    WHEN 6 THEN '6 дней'
    WHEN 7 THEN '1 неделя'
    WHEN 14 THEN '2 недели'
    WHEN 21 THEN '3 недели'
    WHEN 30 THEN '1 месяц'
    WHEN 60 THEN '2 месяца'
    WHEN 90 THEN '3 месяца'
    WHEN 120 THEN '4 месяца'
    WHEN 150 THEN '5 месяцев'
    WHEN 180 THEN '6 месяцев'
    WHEN 365 THEN '1 год'
    ELSE NULL
  END;

  v_notice := CASE
    WHEN v_label IS NULL THEN '⏱ Автоудаление сообщений отключено'
    ELSE '⏱ Автоудаление сообщений: ' || v_label
  END;

  INSERT INTO public.chat_messages (room_id, sender_id, body)
  VALUES (p_room_id, v_uid, v_notice);

  UPDATE public.chat_rooms
  SET last_message_at = now(),
      last_message_preview = v_notice
  WHERE id = p_room_id;
END;
$$;

REVOKE ALL ON FUNCTION public.get_chat_room_auto_delete(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_chat_room_auto_delete(uuid) TO authenticated;

REVOKE ALL ON FUNCTION public.set_chat_room_auto_delete(uuid, integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.set_chat_room_auto_delete(uuid, integer) TO authenticated;

COMMIT;
