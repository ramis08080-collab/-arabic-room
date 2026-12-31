-- ============================================================================
-- ARABIC ROOM — Обновление озвучки أَهْلًا بِكَ / بِكِ (word_id=7, Урок 1)
-- Привязан одобренный дубль ElevenLabs v4 (Вариант А) с чёткими «бика / бики»
-- ============================================================================

BEGIN;

UPDATE public.words
SET
  audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_fix_bika_v1.mp3?v=1798744884783',
  tts_hint = 'أَهْلًا بِكَا، أَهْلًا بِكِي.',
  updated_at = now()
WHERE id = 7;

UPDATE public.lessons
SET content_version = coalesce(content_version, 1) + 1
WHERE id IN (
  SELECT DISTINCT lesson_id FROM public.lesson_words WHERE word_id = 7
);

COMMIT;
