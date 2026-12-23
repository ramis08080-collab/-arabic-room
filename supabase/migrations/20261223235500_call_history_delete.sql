-- Per-user call history deletion (single item & clear all) for the Telegram-style Calls tab
BEGIN;

CREATE TABLE IF NOT EXISTS public.chat_hidden_calls (
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  call_id uuid NOT NULL REFERENCES public.chat_calls(id) ON DELETE CASCADE,
  hidden_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, call_id)
);

CREATE INDEX IF NOT EXISTS chat_hidden_calls_user_idx
  ON public.chat_hidden_calls (user_id);

ALTER TABLE public.chat_hidden_calls ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS chat_hidden_calls_own ON public.chat_hidden_calls;
CREATE POLICY chat_hidden_calls_own ON public.chat_hidden_calls
  FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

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
    AND NOT EXISTS (
      SELECT 1 FROM public.chat_hidden_calls hc
      WHERE hc.user_id = v_uid AND hc.call_id = c.id
    )
  ORDER BY c.started_at DESC
  LIMIT v_lim;
END;
$$;

CREATE OR REPLACE FUNCTION public.hide_call_history_item(p_call_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL OR p_call_id IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.chat_hidden_calls (user_id, call_id)
  VALUES (v_uid, p_call_id)
  ON CONFLICT (user_id, call_id) DO NOTHING;
END;
$$;

CREATE OR REPLACE FUNCTION public.clear_my_call_history()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.chat_hidden_calls (user_id, call_id)
  SELECT v_uid, c.id
  FROM public.chat_calls c
  WHERE (SELECT private.can_access_chat_room(c.room_id))
  ON CONFLICT (user_id, call_id) DO NOTHING;
END;
$$;

REVOKE ALL ON FUNCTION public.hide_call_history_item(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.hide_call_history_item(uuid) TO authenticated;

REVOKE ALL ON FUNCTION public.clear_my_call_history() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.clear_my_call_history() TO authenticated;

COMMIT;
