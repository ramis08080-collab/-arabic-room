-- ============================================================================
-- ARABIC ROOM — Сброс кэша для всех 72 очищенных треков «فَهْمُ الْمَسْمُوعِ»
-- После студийной очистки (highpass + afftdn + agate + loudnorm + afade + 192k)
-- обновляем ?v=clean20270102 в audio_url и payload.audio_url (только listening_exercises)
-- и поднимаем content_version затронутых уроков.
-- ============================================================================

BEGIN;

UPDATE public.listening_exercises
SET
  audio_url = regexp_replace(audio_url, '\?.*$', '') || '?v=clean20270102',
  payload = jsonb_set(
    payload,
    '{audio_url}',
    to_jsonb(regexp_replace(coalesce(payload->>'audio_url', audio_url), '\?.*$', '') || '?v=clean20270102')
  ),
  updated_at = now()
WHERE audio_url IS NOT NULL;

UPDATE public.lessons
SET content_version = coalesce(content_version, 1) + 1
WHERE id IN (SELECT DISTINCT lesson_id FROM public.listening_exercises WHERE lesson_id IS NOT NULL);

COMMIT;
