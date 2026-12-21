-- ============================================================================
-- Привязка аудиозаписей к проверенным исламским источникам Модуля 1.3:
-- 1) Живые чтения Корана (шейх Махмуд Халиль аль-Хусари): 17:23, 2:172, 3:190 и 58:11
-- 2) Студийная озвучка достоверных хадисов аль-Бухари и Муслима
-- ============================================================================

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/017023_husary.mp3?v=1797827090604'
WHERE id = '11111111-1111-4111-a111-000000000127';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/hadith_128_rahim.mp3?v=1797827093588'
WHERE id = '11111111-1111-4111-a111-000000000128';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/hadith_130_yamin.mp3?v=1797827094540'
WHERE id = '11111111-1111-4111-a111-000000000130';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/002172_husary.mp3?v=1797827091372'
WHERE id = '11111111-1111-4111-a111-000000000131';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/hadith_132_dayf.mp3?v=1797827095782'
WHERE id = '11111111-1111-4111-a111-000000000132';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/003190_husary.mp3?v=1797827091590'
WHERE id = '11111111-1111-4111-a111-000000000133';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/hadith_134_tahur.mp3?v=1797827096405'
WHERE id = '11111111-1111-4111-a111-000000000134';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/quran/058011_husary.mp3?v=1797827091770'
WHERE id = '11111111-1111-4111-a111-000000000136';

UPDATE public.lessons SET content_version = content_version + 1 WHERE sort BETWEEN 25 AND 36;
