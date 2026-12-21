-- ============================================================================
-- ARABIC ROOM — Модуль 2.3 (Уровень 2 · Начальный II):
-- Привязка аудиозаписей к 6 верифицированным исламским первоисточникам:
--   • 3 аята Корана (96:1–5, 93:4–5, 29:69) — чтение шейха Махмуда Халиля аль-Хусари
--   • 3 достоверных хадиса (Бухари 6116, Муслим 2664, Бухари 71 / Муслим 1037) — ElevenLabs v4
-- ============================================================================

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/src_213.mp3?v=1797875927037'
WHERE id = '11111111-1111-4111-a111-000000000213';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/096001_096005_husary.mp3?v=1797875921567'
WHERE id = '11111111-1111-4111-a111-000000000214';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/093004_093005_husary.mp3?v=1797875922008'
WHERE id = '11111111-1111-4111-a111-000000000215';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/src_216.mp3?v=1797875929597'
WHERE id = '11111111-1111-4111-a111-000000000216';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/029069_husary.mp3?v=1797875922482'
WHERE id = '11111111-1111-4111-a111-000000000217';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/src_218.mp3?v=1797875931695'
WHERE id = '11111111-1111-4111-a111-000000000218';

-- Инкремент content_version уроков Модуля 2.3 с привязанными первоисточниками
UPDATE public.lessons l
SET content_version = l.content_version + 1
WHERE l.id IN (
  SELECT DISTINCT lesson_id
  FROM public.content_source_links
  WHERE source_id IN (
    '11111111-1111-4111-a111-000000000213',
    '11111111-1111-4111-a111-000000000214',
    '11111111-1111-4111-a111-000000000215',
    '11111111-1111-4111-a111-000000000216',
    '11111111-1111-4111-a111-000000000217',
    '11111111-1111-4111-a111-000000000218'
  )
);
