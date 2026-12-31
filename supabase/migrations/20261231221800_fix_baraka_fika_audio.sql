-- ============================================================================
-- ARABIC ROOM — Обновление озвучки بَارَكَ اللَّهُ فِيكَ / فِيكِ (Урок 1)
-- Привязан одобренный дубль ElevenLabs v4 (Вариант Б) с чёткими «фика / фики»
-- ============================================================================

BEGIN;

UPDATE public.words
SET
  audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_fix_fika_v2.mp3?v=1798744598972',
  tts_hint = 'بَارَكَ اللَّهُ فِيكَا، بَارَكَ اللَّهُ فِيكِي.',
  updated_at = now()
WHERE ar_vocalized = 'بَارَكَ اللَّهُ فِيكَ / فِيكِ';

UPDATE public.lessons
SET content_version = coalesce(content_version, 1) + 1
WHERE id IN (
  SELECT DISTINCT lw.lesson_id
  FROM public.lesson_words lw
  JOIN public.words w ON w.id = lw.word_id
  WHERE w.ar_vocalized = 'بَارَكَ اللَّهُ فِيكَ / فِيكِ'
);

COMMIT;
