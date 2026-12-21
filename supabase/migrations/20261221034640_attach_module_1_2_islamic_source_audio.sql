-- ============================================================================
-- Привязка аудиозаписей к проверенным исламским источникам Модуля 1.2:
-- 1) Живые чтения Корана (шейх Махмуд Халиль аль-Хусари): 24:27, 4:103 и 62:9
-- 2) Студийная озвучка достоверных хадисов Муслима (№ 223, № 713) и аль-Бухари (№ 6412)
-- ============================================================================

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/024027_husary.mp3?v=1797824831556'
WHERE id = '11111111-1111-4111-a111-000000000116';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/hadith_117_tuhur.mp3?v=1797824834578'
WHERE id = '11111111-1111-4111-a111-000000000117';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/004103_husary.mp3?v=1797824832198'
WHERE id = '11111111-1111-4111-a111-000000000119';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/hadith_120_masjid.mp3?v=1797824835858'
WHERE id = '11111111-1111-4111-a111-000000000120';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/062009_husary.mp3?v=1797824832509'
WHERE id = '11111111-1111-4111-a111-000000000124';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/hadith_125_nimatan.mp3?v=1797824836505'
WHERE id = '11111111-1111-4111-a111-000000000125';

UPDATE public.lessons SET content_version = content_version + 1 WHERE sort BETWEEN 13 AND 24;
