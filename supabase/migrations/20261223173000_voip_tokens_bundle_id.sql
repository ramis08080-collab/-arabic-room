-- Add bundle_id to user_voip_tokens so both dev/prod bundle IDs work seamlessly with APNs VoIP
BEGIN;

ALTER TABLE public.user_voip_tokens
  ADD COLUMN IF NOT EXISTS bundle_id text;

COMMIT;
