-- Call history RPC for the Telegram-style "Звонки" tab
BEGIN;

CREATE OR REPLACE FUNCTION public.get_my_call_history(p_limit integer DEFAULT 50)
RETURNS TABLE (
  id uuid,
  room_id uuid,
  room_kind text,
  title text,
  peer_id uuid,
  started_by uuid,
  direction text,
  call_type text,
  status text,
  duration_sec integer,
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
  v_lim integer := greatest(1, least(coalesce(p_limit, 50), 100));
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
      ELSE coalesce(
        (
          SELECT nullif(btrim(pp.full_name), '')
          FROM public.chat_participants peer_cp
          JOIN public.profiles pp ON pp.id = peer_cp.user_id
          WHERE peer_cp.room_id = r.id AND peer_cp.user_id <> v_uid
          LIMIT 1
        ),
        'Пользователь'
      )
    END AS title,
    CASE
      WHEN r.kind = 'direct' THEN (
        SELECT peer_cp.user_id
        FROM public.chat_participants peer_cp
        WHERE peer_cp.room_id = r.id AND peer_cp.user_id <> v_uid
        LIMIT 1
      )
      ELSE NULL::uuid
    END AS peer_id,
    c.started_by,
    CASE WHEN c.started_by = v_uid THEN 'outgoing' ELSE 'incoming' END AS direction,
    c.call_type,
    c.status,
    CASE
      WHEN c.answered_at IS NOT NULL AND c.ended_at IS NOT NULL
        THEN greatest(0, extract(epoch FROM (c.ended_at - c.answered_at))::integer)
      ELSE 0
    END AS duration_sec,
    c.started_at
  FROM public.chat_calls c
  JOIN public.chat_rooms r ON r.id = c.room_id
  WHERE (SELECT private.can_access_chat_room(c.room_id))
  ORDER BY c.started_at DESC
  LIMIT v_lim;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.get_my_call_history(integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_my_call_history(integer) TO authenticated, service_role;

COMMIT;
