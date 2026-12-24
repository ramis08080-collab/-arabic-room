-- Allow students to delete individual notifications or clear all notifications from their own inbox.
CREATE OR REPLACE FUNCTION public.delete_my_notification(p_message_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  DELETE FROM public.message_recipients
  WHERE student_id = v_uid
    AND message_id = p_message_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.clear_my_notifications()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  DELETE FROM public.message_recipients
  WHERE student_id = v_uid;
END;
$$;

REVOKE ALL ON FUNCTION public.delete_my_notification(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.delete_my_notification(uuid) TO authenticated;

REVOKE ALL ON FUNCTION public.clear_my_notifications() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.clear_my_notifications() TO authenticated;
