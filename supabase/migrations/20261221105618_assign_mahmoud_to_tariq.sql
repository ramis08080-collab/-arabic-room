-- ============================================================================
-- ARABIC ROOM — Индивидуальный голос ElevenLabs v4 для Тарика:
--   • Тарик (tariq): Mahmoud — Arabic Teacher (el:AaPQgKx5hTECmrEMhiZn)
-- Теперь у каждого из 6 персонажей свой отдельный голос ElevenLabs v4.
-- ============================================================================

UPDATE public.characters
SET tts_voice = 'el:AaPQgKx5hTECmrEMhiZn', tts_pitch = '0%'
WHERE code = 'tariq';
