-- ============================================================================
-- ARABIC ROOM — Переозвучка всех 9 хадисов Уровня 1 со старого Azure TTS на
-- ElevenLabs v4 (голос Mohammed) + устранение двойного «№ №» в hadith_number
-- ============================================================================

BEGIN;

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_hadith_0104_mohammed.mp3?v=1798747360119',
    updated_at = now()
WHERE id = '11111111-1111-4111-a111-000000000104';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/hadith_demo_mohammed.mp3?v=1798747210863',
    hadith_number = '5027 (Книга достоинств Корана, гл. 21)',
    updated_at = now()
WHERE id = '11111111-1111-4111-a111-000000000113';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_hadith_0117_mohammed.mp3?v=1798747362412',
    hadith_number = '223 (Книга очищения, гл. 1)',
    updated_at = now()
WHERE id = '11111111-1111-4111-a111-000000000117';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_hadith_0120_mohammed.mp3?v=1798747367329',
    hadith_number = '713 (Книга молитвы путников, гл. 9)',
    updated_at = now()
WHERE id = '11111111-1111-4111-a111-000000000120';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_hadith_0125_mohammed.mp3?v=1798747369449',
    hadith_number = '6412 (Книга смягчения сердец — ар-Рикак, гл. 1)',
    updated_at = now()
WHERE id = '11111111-1111-4111-a111-000000000125';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_hadith_0128_mohammed.mp3?v=1798747372647',
    updated_at = now()
WHERE id = '11111111-1111-4111-a111-000000000128';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_hadith_0130_mohammed.mp3?v=1798747374828',
    updated_at = now()
WHERE id = '11111111-1111-4111-a111-000000000130';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_hadith_0132_mohammed.mp3?v=1798747379983',
    updated_at = now()
WHERE id = '11111111-1111-4111-a111-000000000132';

UPDATE public.islamic_sources
SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_hadith_0134_mohammed.mp3?v=1798747381312',
    hadith_number = '3616 и № 5656 (Книга больных, гл. 10)',
    updated_at = now()
WHERE id = '11111111-1111-4111-a111-000000000134';

-- Инкремент content_version уроков, к которым привязаны эти хадисы
UPDATE public.lessons l
SET content_version = coalesce(l.content_version, 1) + 1
WHERE l.id IN (
  SELECT DISTINCT lesson_id
  FROM public.content_source_links
  WHERE source_id IN (
    '11111111-1111-4111-a111-000000000104',
    '11111111-1111-4111-a111-000000000113',
    '11111111-1111-4111-a111-000000000117',
    '11111111-1111-4111-a111-000000000120',
    '11111111-1111-4111-a111-000000000125',
    '11111111-1111-4111-a111-000000000128',
    '11111111-1111-4111-a111-000000000130',
    '11111111-1111-4111-a111-000000000132',
    '11111111-1111-4111-a111-000000000134'
  )
);

COMMIT;
