-- ============================================================================
-- ARABIC ROOM — Привязка озвучки ElevenLabs v4 ко всем 12 новым примерам слов
-- Уровня 1 (word_examples id 799..810) и инкремент content_version их уроков
-- ============================================================================

BEGIN;

UPDATE public.word_examples SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_ex_799_baraka.mp3?v=1798743862182' WHERE id = 799;
UPDATE public.word_examples SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_ex_800_mufid.mp3?v=1798743863602' WHERE id = 800;
UPDATE public.word_examples SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_ex_801_amal.mp3?v=1798743865274' WHERE id = 801;
UPDATE public.word_examples SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_ex_802_bab.mp3?v=1798743866497' WHERE id = 802;
UPDATE public.word_examples SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_ex_803_allama.mp3?v=1798743868906' WHERE id = 803;
UPDATE public.word_examples SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_ex_804_kabir.mp3?v=1798743870323' WHERE id = 804;
UPDATE public.word_examples SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_ex_805_ustadha.mp3?v=1798743871829' WHERE id = 805;
UPDATE public.word_examples SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_ex_806_min_ayna.mp3?v=1798743873217' WHERE id = 806;
UPDATE public.word_examples SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_ex_807_jiddan.mp3?v=1798743875308' WHERE id = 807;
UPDATE public.word_examples SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_ex_808_am.mp3?v=1798743876740' WHERE id = 808;
UPDATE public.word_examples SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_ex_809_hait.mp3?v=1798743878143' WHERE id = 809;
UPDATE public.word_examples SET audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_ex_810_bikam.mp3?v=1798743879183' WHERE id = 810;

UPDATE public.lessons
SET content_version = coalesce(content_version, 1) + 1
WHERE id IN (2, 11, 13, 14, 15, 17, 20, 22, 33, 39);

COMMIT;
