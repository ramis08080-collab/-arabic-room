-- Fix infinite RLS recursion in profiles_update policy for non-admin users:
-- Reading public.profiles inside its own WITH CHECK policy triggered recursive RLS evaluation.
-- Use a SECURITY DEFINER helper private.my_role() to check role immutability safely without recursion.

CREATE OR REPLACE FUNCTION private.my_role()
RETURNS text
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_role text;
BEGIN
  SELECT p.role INTO v_role
  FROM public.profiles p
  WHERE p.id = (SELECT auth.uid());
  RETURN v_role;
END;
$$;

REVOKE ALL ON FUNCTION private.my_role() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION private.my_role() TO authenticated;

DROP POLICY IF EXISTS "profiles_update" ON public.profiles;
CREATE POLICY "profiles_update" ON public.profiles FOR UPDATE TO authenticated
  USING (id = (SELECT auth.uid()) OR (SELECT private.is_admin()))
  WITH CHECK (
    (SELECT private.is_admin())
    OR (
      id = (SELECT auth.uid())
      AND role = (SELECT private.my_role())
    )
  );
