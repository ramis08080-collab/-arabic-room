-- Fix circular RLS recursion between public.messages and public.message_recipients
BEGIN;

CREATE OR REPLACE FUNCTION public.is_message_sender(p_message_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.messages m
    WHERE m.id = p_message_id
      AND m.sender_id = (SELECT auth.uid())
  );
$$;

REVOKE ALL ON FUNCTION public.is_message_sender(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_message_sender(uuid) TO authenticated;

DROP POLICY IF EXISTS "message_recipients_select" ON public.message_recipients;
CREATE POLICY "message_recipients_select" ON public.message_recipients
  FOR SELECT TO authenticated
  USING (
    student_id = (SELECT auth.uid())
    OR public.is_message_sender(message_id)
  );

COMMIT;
