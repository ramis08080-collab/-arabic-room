-- ============================================================================
-- ARABIC ROOM — Модуль 2.2 (Уровень 2 · Начальный II):
-- Привязка аудиозаписей к 6 верифицированным исламским первоисточникам:
--   • 3 аята Корана (14:7, 110:1–3, 49:13) — чтение шейха Махмуда Халиля аль-Хусари
--   • 3 достоверных хадиса (Бухари 5027, Бухари 1 / Муслим 1907, Муслим 2999) — ElevenLabs v4
-- ============================================================================

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/014007_husary.mp3?v=1797875078840'
WHERE id = '11111111-1111-4111-a111-000000000207';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/src_208.mp3?v=1797875081338'
WHERE id = '11111111-1111-4111-a111-000000000208';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/src_209.mp3?v=1797875084159'
WHERE id = '11111111-1111-4111-a111-000000000209';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/110001_110003_husary.mp3?v=1797875079048'
WHERE id = '11111111-1111-4111-a111-000000000210';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/049013_husary.mp3?v=1797875079240'
WHERE id = '11111111-1111-4111-a111-000000000211';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/src_212.mp3?v=1797875090603'
WHERE id = '11111111-1111-4111-a111-000000000212';

-- Инкремент content_version уроков Модуля 2.2 с привязанными первоисточниками
UPDATE public.lessons l
SET content_version = l.content_version + 1
WHERE l.id IN (
  SELECT DISTINCT lesson_id
  FROM public.content_source_links
  WHERE source_id IN (
    '11111111-1111-4111-a111-000000000207',
    '11111111-1111-4111-a111-000000000208',
    '11111111-1111-4111-a111-000000000209',
    '11111111-1111-4111-a111-000000000210',
    '11111111-1111-4111-a111-000000000211',
    '11111111-1111-4111-a111-000000000212'
  )
);
