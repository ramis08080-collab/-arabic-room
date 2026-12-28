-- Ensure profiles.avatar_url exists (required by get_my_blocked_users and get_profiles_avatars)
BEGIN;

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS avatar_url text;

COMMIT;
