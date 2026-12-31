-- ============================================================================
-- ARABIC ROOM — Исправление озвучки танвина у слов بَرَكَةٌ (id=289) и طَالِبَةٌ (id=13)
-- Написание на карточках не меняется; привязаны одобренные дубли ElevenLabs v4 (Вариант А)
-- ============================================================================

BEGIN;

UPDATE public.words
SET
  audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_fix_baraka_v1.mp3?v=1798744252029',
  tts_hint = 'بَرَكَتُنْ.',
  updated_at = now()
WHERE id = 289;

UPDATE public.words
SET
  audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_fix_taliba_v1.mp3?v=1798744255092',
  tts_hint = 'طَالِبَتُنْ.',
  updated_at = now()
WHERE id = 13;

UPDATE public.lessons
SET content_version = coalesce(content_version, 1) + 1
WHERE id IN (
  SELECT DISTINCT lesson_id FROM public.lesson_words WHERE word_id IN (13, 289)
);

COMMIT;
