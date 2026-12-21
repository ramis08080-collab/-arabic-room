-- ============================================================================
-- ARABIC ROOM — Модуль 2.1 (Уровень 2 · Начальный II):
-- Привязка аудиозаписей к 6 верифицированным исламским первоисточникам:
--   • 3 аята Корана (17:78, 39:9, 103:1–3) — чтение шейха Махмуда Халиля аль-Хусари
--   • 3 достоверных хадиса (Бухари 527 / Муслим 85, Муслим 2699, Бухари 6465 / Муслим 782) — ElevenLabs v4
-- ============================================================================

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/017078_husary.mp3?v=1797853230372'
WHERE id = '11111111-1111-4111-a111-000000000201';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/src_202.mp3?v=1797853234948'
WHERE id = '11111111-1111-4111-a111-000000000202';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/src_203.mp3?v=1797853238487'
WHERE id = '11111111-1111-4111-a111-000000000203';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/039009_husary.mp3?v=1797853230542'
WHERE id = '11111111-1111-4111-a111-000000000204';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/103001_103003_husary.mp3?v=1797853230730'
WHERE id = '11111111-1111-4111-a111-000000000205';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/src_206.mp3?v=1797853240904'
WHERE id = '11111111-1111-4111-a111-000000000206';

-- Инкремент content_version уроков Модуля 2.1 с привязанными первоисточниками
UPDATE public.lessons l
SET content_version = l.content_version + 1
WHERE l.id IN (
  SELECT DISTINCT lesson_id
  FROM public.content_source_links
  WHERE source_id IN (
    '11111111-1111-4111-a111-000000000201',
    '11111111-1111-4111-a111-000000000202',
    '11111111-1111-4111-a111-000000000203',
    '11111111-1111-4111-a111-000000000204',
    '11111111-1111-4111-a111-000000000205',
    '11111111-1111-4111-a111-000000000206'
  )
);
