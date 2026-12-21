-- ============================================================================
-- ARABIC ROOM — Назначение подтверждённых мужских голосов ElevenLabs v4
-- с эталонным тафхымом в имени Аллаха (Mohammed и Celil):
--   • Устаз Мансур (mansur) и Тарик (tariq): Mohammed · Deep Arabic Narrator (el:TL2AdQgi37ZHBi9kafrE)
--   • Ясир (yasir):                          Celil · Arabic Narrator (el:BrKeRgI6Ivb2zWjD6qte)
--   • Женские персонажи (Марьям, Сальма, Амина): без изменений (эталонный тафхым)
-- ============================================================================

UPDATE public.characters
SET tts_voice = 'el:TL2AdQgi37ZHBi9kafrE', tts_pitch = '0%'
WHERE code IN ('mansur', 'tariq');

UPDATE public.characters
SET tts_voice = 'el:BrKeRgI6Ivb2zWjD6qte', tts_pitch = '0%'
WHERE code = 'yasir';
