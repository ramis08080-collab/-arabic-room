-- Lock chat_calls row FOR UPDATE in leave_chat_call / decline_chat_call so simultaneous hangups never log duplicate call messages
BEGIN;

CREATE OR REPLACE FUNCTION public.leave_chat_call(p_call_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_call public.chat_calls%ROWTYPE;
  v_kind text;
  v_remaining uuid[];
  v_final_status text;
  v_dur integer;
  v_log text;
BEGIN
  IF v_uid IS NULL THEN
    RETURN;
  END IF;

  -- Row-level lock prevents concurrent hangups from both peers from inserting 2 call log messages
  SELECT * INTO v_call
  FROM public.chat_calls c
  WHERE c.id = p_call_id
  FOR UPDATE;

  IF v_call.id IS NULL OR v_call.status NOT IN ('ringing', 'active') THEN
    RETURN;
  END IF;

  IF NOT (SELECT private.can_access_chat_room(v_call.room_id)) THEN
    RETURN;
  END IF;

  SELECT kind INTO v_kind FROM public.chat_rooms WHERE id = v_call.room_id;
  v_remaining := array_remove(v_call.participant_ids, v_uid);

  IF v_kind = 'direct' OR coalesce(array_length(v_remaining, 1), 0) = 0 THEN
    v_final_status := CASE WHEN v_call.status = 'ringing' THEN 'missed' ELSE 'ended' END;

    UPDATE public.chat_calls
    SET participant_ids = ARRAY[]::uuid[],
        status = v_final_status,
        ended_at = now()
    WHERE id = p_call_id;

    IF v_final_status = 'missed' THEN
      v_log := CASE WHEN v_call.call_type = 'video' THEN '📹 Пропущенный видеозвонок' ELSE '📞 Пропущенный звонок' END;
    ELSE
      v_dur := extract(epoch FROM (now() - coalesce(v_call.answered_at, v_call.started_at)))::integer;
      v_log := (CASE WHEN v_call.call_type = 'video' THEN '📹 Видеозвонок · ' ELSE '📞 Звонок · ' END)
        || private.format_call_duration(v_dur);
    END IF;

    INSERT INTO public.chat_messages (room_id, sender_id, body)
    VALUES (v_call.room_id, v_call.started_by, v_log);

    UPDATE public.chat_rooms
    SET last_message_at = now(),
        last_message_preview = v_log
    WHERE id = v_call.room_id;
  ELSE
    UPDATE public.chat_calls
    SET participant_ids = v_remaining
    WHERE id = p_call_id;
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.decline_chat_call(p_call_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_call public.chat_calls%ROWTYPE;
  v_kind text;
  v_log text;
BEGIN
  IF v_uid IS NULL THEN
    RETURN;
  END IF;

  SELECT * INTO v_call
  FROM public.chat_calls c
  WHERE c.id = p_call_id
  FOR UPDATE;

  IF v_call.id IS NULL OR v_call.status <> 'ringing' THEN
    RETURN;
  END IF;

  IF NOT (SELECT private.can_access_chat_room(v_call.room_id)) THEN
    RETURN;
  END IF;

  SELECT kind INTO v_kind FROM public.chat_rooms WHERE id = v_call.room_id;

  IF v_kind = 'direct' THEN
    UPDATE public.chat_calls
    SET status = 'declined',
        participant_ids = ARRAY[]::uuid[],
        ended_at = now()
    WHERE id = p_call_id;

    v_log := CASE WHEN v_call.call_type = 'video' THEN '📹 Видеозвонок отклонён' ELSE '📞 Звонок отклонён' END;

    INSERT INTO public.chat_messages (room_id, sender_id, body)
    VALUES (v_call.room_id, v_call.started_by, v_log);

    UPDATE public.chat_rooms
    SET last_message_at = now(),
        last_message_preview = v_log
    WHERE id = v_call.room_id;
  END IF;
END;
$$;

COMMIT;
