-- Support direct Apple APNs alert tokens on iOS (works reliably when app is closed/locked)
BEGIN;

ALTER TABLE public.device_tokens
  DROP CONSTRAINT IF EXISTS device_tokens_platform_check;

ALTER TABLE public.device_tokens
  ADD CONSTRAINT device_tokens_platform_check
  CHECK (platform IN ('ios', 'android', 'ios_apns'));

ALTER TABLE public.device_tokens
  ADD COLUMN IF NOT EXISTS apns_sandbox boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS bundle_id text;

COMMIT;
