-- ============================================================================
-- ARABIC ROOM — Назначение подтверждённых женских голосов ElevenLabs v4:
--   • Устаза Сальма (salma): Farah · ElevenLabs v4 (el:brtiSvnurnJNVsq4iW0N)
--   • Марьям (maryam):       Zagu  · ElevenLabs v4 (el:XqBsupHsDWDlQoYIcsuE)
--   • Амина (amina):         Leen  · ElevenLabs v4 (el:AHbaqQt1RVWdzjGu18Q4)
-- ============================================================================

UPDATE public.characters
SET tts_voice = 'el:brtiSvnurnJNVsq4iW0N', tts_pitch = '0%'
WHERE code = 'salma';

UPDATE public.characters
SET tts_voice = 'el:XqBsupHsDWDlQoYIcsuE', tts_pitch = '0%'
WHERE code = 'maryam';

UPDATE public.characters
SET tts_voice = 'el:AHbaqQt1RVWdzjGu18Q4', tts_pitch = '0%'
WHERE code = 'amina';
