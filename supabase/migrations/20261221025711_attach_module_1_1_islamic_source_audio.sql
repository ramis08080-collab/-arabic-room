-- ============================================================================
-- Привязка аудиозаписей к проверенным исламским источникам Модуля 1.1:
-- 1) Живые чтения Корана (шейх Махмуд Халиль аль-Хусари): 49:13 и 20:114
-- 2) Студийная озвучка достоверных хадисов аль-Бухари и Муслима
-- ============================================================================

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/hadith_104_kalima.mp3?v=1797821705846'
WHERE id = '11111111-1111-4111-a111-000000000104';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/049013_husary.mp3?v=1797821700387'
WHERE id = '11111111-1111-4111-a111-000000000108';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/020114_husary.mp3?v=1797821700842'
WHERE id = '11111111-1111-4111-a111-000000000112';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/hadith_113_quran.mp3?v=1797821707136'
WHERE id = '11111111-1111-4111-a111-000000000113';

UPDATE public.lessons SET content_version = content_version + 1 WHERE id > 9;
