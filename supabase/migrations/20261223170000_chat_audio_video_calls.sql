-- Audio & Video Calls for Arabic Room Chat (LiveKit + Realtime signaling + VoIP tokens)
BEGIN;

-- 1. Active & historical calls per chat room
CREATE TABLE IF NOT EXISTS public.chat_calls (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES public.chat_rooms(id) ON DELETE CASCADE,
  started_by uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  call_type text NOT NULL DEFAULT 'audio' CHECK (call_type IN ('audio', 'video')),
  status text NOT NULL DEFAULT 'ringing' CHECK (status IN ('ringing', 'active', 'ended', 'missed', 'declined')),
  participant_ids uuid[] NOT NULL DEFAULT ARRAY[]::uuid[],
  started_at timestamptz NOT NULL DEFAULT now(),
  answered_at timestamptz,
  ended_at timestamptz
);

CREATE INDEX IF NOT EXISTS chat_calls_room_active_idx
  ON public.chat_calls (room_id, started_at DESC)
  WHERE status IN ('ringing', 'active');

CREATE INDEX IF NOT EXISTS chat_calls_started_by_idx
  ON public.chat_calls (started_by);

ALTER TABLE public.chat_calls ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS chat_calls_select ON public.chat_calls;
CREATE POLICY chat_calls_select ON public.chat_calls
  FOR SELECT TO authenticated
  USING ((SELECT private.can_access_chat_room(room_id)));

ALTER TABLE public.chat_calls REPLICA IDENTITY FULL;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime'
      AND schemaname = 'public'
      AND tablename = 'chat_calls'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.chat_calls;
  END IF;
END $$;

-- 2. Native iOS PushKit VoIP / Android call tokens (for locked-screen incoming calls)
CREATE TABLE IF NOT EXISTS public.user_voip_tokens (
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  token text NOT NULL,
  platform text NOT NULL DEFAULT 'ios' CHECK (platform IN ('ios', 'android')),
  sandbox boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, token)
);

CREATE INDEX IF NOT EXISTS user_voip_tokens_user_idx
  ON public.user_voip_tokens (user_id);

ALTER TABLE public.user_voip_tokens ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS user_voip_tokens_own ON public.user_voip_tokens;
CREATE POLICY user_voip_tokens_own ON public.user_voip_tokens
  FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

-- 3. Helper: format duration in Russian for chat call log message
CREATE OR REPLACE FUNCTION private.format_call_duration(p_seconds integer)
RETURNS text
LANGUAGE plpgsql
IMMUTABLE
SET search_path = ''
AS $$
DECLARE
  v_sec integer := greatest(coalesce(p_seconds, 0), 0);
  v_min integer := v_sec / 60;
  v_rem integer := v_sec % 60;
BEGIN
  IF v_min = 0 THEN
    RETURN v_rem::text || ' сек';
  ELSIF v_rem = 0 THEN
    RETURN v_min::text || ' мин';
  ELSE
    RETURN v_min::text || ' мин ' || v_rem::text || ' сек';
  END IF;
END;
$$;

-- 4. Start (or join existing active) call in a chat room
CREATE OR REPLACE FUNCTION public.start_chat_call(
  p_room_id uuid,
  p_call_type text DEFAULT 'audio'
)
RETURNS TABLE (
  id uuid,
  room_id uuid,
  started_by uuid,
  call_type text,
  status text,
  participant_ids uuid[],
  started_at timestamptz,
  joined_existing boolean
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
#variable_conflict use_column
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_type text := CASE WHEN p_call_type = 'video' THEN 'video' ELSE 'audio' END;
  v_existing public.chat_calls%ROWTYPE;
  v_created public.chat_calls%ROWTYPE;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  IF NOT (SELECT private.can_access_chat_room(p_room_id)) THEN
    RAISE EXCEPTION 'Нет доступа к этому чату';
  END IF;

  -- Clean up stale calls in this room (ringing > 90s or active > 6h)
  UPDATE public.chat_calls c
  SET status = CASE WHEN c.status = 'ringing' THEN 'missed' ELSE 'ended' END,
      ended_at = now()
  WHERE c.room_id = p_room_id
    AND (
      (c.status = 'ringing' AND c.started_at < now() - interval '90 seconds')
      OR (c.status = 'active' AND c.started_at < now() - interval '6 hours')
    );

  -- If there is already a live call in this room, join it instead of creating a duplicate
  SELECT * INTO v_existing
  FROM public.chat_calls c
  WHERE c.room_id = p_room_id
    AND c.status IN ('ringing', 'active')
  ORDER BY c.started_at DESC
  LIMIT 1;

  IF v_existing.id IS NOT NULL THEN
    UPDATE public.chat_calls c
    SET
      participant_ids = CASE
        WHEN v_uid = ANY(c.participant_ids) THEN c.participant_ids
        ELSE array_append(c.participant_ids, v_uid)
      END,
      status = CASE
        WHEN c.status = 'ringing' AND c.started_by <> v_uid THEN 'active'
        ELSE c.status
      END,
      answered_at = CASE
        WHEN c.answered_at IS NULL AND c.started_by <> v_uid THEN now()
        ELSE c.answered_at
      END
    WHERE c.id = v_existing.id
    RETURNING * INTO v_existing;

    RETURN QUERY SELECT
      v_existing.id,
      v_existing.room_id,
      v_existing.started_by,
      v_existing.call_type,
      v_existing.status,
      v_existing.participant_ids,
      v_existing.started_at,
      true;
    RETURN;
  END IF;

  INSERT INTO public.chat_calls (room_id, started_by, call_type, status, participant_ids)
  VALUES (p_room_id, v_uid, v_type, 'ringing', ARRAY[v_uid])
  RETURNING * INTO v_created;

  RETURN QUERY SELECT
    v_created.id,
    v_created.room_id,
    v_created.started_by,
    v_created.call_type,
    v_created.status,
    v_created.participant_ids,
    v_created.started_at,
    false;
END;
$$;

-- 5. Join an existing call
CREATE OR REPLACE FUNCTION public.join_chat_call(p_call_id uuid)
RETURNS TABLE (
  id uuid,
  room_id uuid,
  started_by uuid,
  call_type text,
  status text,
  participant_ids uuid[],
  started_at timestamptz
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
#variable_conflict use_column
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_call public.chat_calls%ROWTYPE;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT * INTO v_call FROM public.chat_calls c WHERE c.id = p_call_id;
  IF v_call.id IS NULL THEN
    RAISE EXCEPTION 'Звонок не найден';
  END IF;

  IF NOT (SELECT private.can_access_chat_room(v_call.room_id)) THEN
    RAISE EXCEPTION 'Нет доступа к этому чату';
  END IF;

  IF v_call.status NOT IN ('ringing', 'active') THEN
    RAISE EXCEPTION 'Звонок уже завершён';
  END IF;

  UPDATE public.chat_calls c
  SET
    participant_ids = CASE
      WHEN v_uid = ANY(c.participant_ids) THEN c.participant_ids
      ELSE array_append(c.participant_ids, v_uid)
    END,
    status = 'active',
    answered_at = coalesce(c.answered_at, now())
  WHERE c.id = p_call_id
  RETURNING * INTO v_call;

  RETURN QUERY SELECT
    v_call.id,
    v_call.room_id,
    v_call.started_by,
    v_call.call_type,
    v_call.status,
    v_call.participant_ids,
    v_call.started_at;
END;
$$;

-- 6. Leave a call (auto-ends when last participant leaves and writes call log to chat_messages)
CREATE OR REPLACE FUNCTION public.leave_chat_call(p_call_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_call public.chat_calls%ROWTYPE;
  v_remaining uuid[];
  v_final_status text;
  v_dur integer;
  v_log text;
BEGIN
  IF v_uid IS NULL THEN
    RETURN;
  END IF;

  SELECT * INTO v_call FROM public.chat_calls c WHERE c.id = p_call_id;
  IF v_call.id IS NULL OR v_call.status NOT IN ('ringing', 'active') THEN
    RETURN;
  END IF;

  IF NOT (SELECT private.can_access_chat_room(v_call.room_id)) THEN
    RETURN;
  END IF;

  v_remaining := array_remove(v_call.participant_ids, v_uid);

  IF coalesce(array_length(v_remaining, 1), 0) = 0 THEN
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

-- 7. Decline an incoming direct call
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

  SELECT * INTO v_call FROM public.chat_calls c WHERE c.id = p_call_id;
  IF v_call.id IS NULL OR v_call.status <> 'ringing' THEN
    RETURN;
  END IF;

  IF NOT (SELECT private.can_access_chat_room(v_call.room_id)) THEN
    RETURN;
  END IF;

  SELECT kind INTO v_kind FROM public.chat_rooms WHERE id = v_call.room_id;

  -- Only end the call on decline if it is a 1-on-1 direct call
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

-- 8. List currently ringing/active calls in rooms accessible to the user
CREATE OR REPLACE FUNCTION public.get_active_chat_calls()
RETURNS TABLE (
  id uuid,
  room_id uuid,
  room_kind text,
  room_title text,
  started_by uuid,
  caller_name text,
  call_type text,
  status text,
  participant_count integer,
  is_in_call boolean,
  started_at timestamptz
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
#variable_conflict use_column
DECLARE
  v_uid uuid := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT
    c.id,
    c.room_id,
    r.kind AS room_kind,
    CASE
      WHEN r.kind = 'group' THEN coalesce((SELECT g.name FROM public.groups g WHERE g.id = r.group_id), 'Группа')
      WHEN r.kind = 'peer_group' THEN coalesce(r.custom_title, 'Группа')
      ELSE coalesce(nullif(btrim(cp.full_name), ''), 'Пользователь')
    END AS room_title,
    c.started_by,
    coalesce(nullif(btrim(cp.full_name), ''), 'Пользователь') AS caller_name,
    c.call_type,
    c.status,
    coalesce(array_length(c.participant_ids, 1), 0)::integer AS participant_count,
    (v_uid = ANY(c.participant_ids)) AS is_in_call,
    c.started_at
  FROM public.chat_calls c
  JOIN public.chat_rooms r ON r.id = c.room_id
  JOIN public.profiles cp ON cp.id = c.started_by
  WHERE c.status IN ('ringing', 'active')
    AND (
      (c.status = 'ringing' AND c.started_at >= now() - interval '90 seconds')
      OR (c.status = 'active' AND c.started_at >= now() - interval '6 hours')
    )
    AND (SELECT private.can_access_chat_room(c.room_id))
  ORDER BY c.started_at DESC;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.start_chat_call(uuid, text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.join_chat_call(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.leave_chat_call(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.decline_chat_call(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_active_chat_calls() FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.start_chat_call(uuid, text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.join_chat_call(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.leave_chat_call(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.decline_chat_call(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_active_chat_calls() TO authenticated, service_role;

COMMIT;
