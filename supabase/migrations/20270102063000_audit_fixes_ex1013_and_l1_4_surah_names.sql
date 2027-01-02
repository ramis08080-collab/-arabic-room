-- ============================================================================
-- ARABIC ROOM — Закрытие пунктов технического аудита (п. 2 и п. 4):
-- 1. Упражнение #1013 (Уровень 5, Урок 21): исправлен банк слов
--    (["الْمُؤْمِنُ","مُخْلِصٌ","وَ","مُحْسِنٌ"] -> ["الْمُؤْمِنُ","مُخْلِصٌ","وَمُحْسِنٌ"])
-- 2. Огласованы оставшиеся 31 название сур в public.islamic_sources (Уровни 1–4)
-- ============================================================================

BEGIN;

-- 1. Fix ex#1013 (Level 5, Lesson 21) word bank so union matches accepted answer cleanly
UPDATE public.exercises
SET payload = jsonb_set(
  payload,
  '{hint_words}',
  '["الْمُؤْمِنُ","مُخْلِصٌ","وَمُحْسِنٌ"]'::jsonb
)
WHERE id = 1013;

-- 2. Vocalize all 31 unvocalized surah_name_ar on Levels 1–4
UPDATE public.islamic_sources SET surah_name_ar = 'طَهَ', updated_at = now() WHERE id IN ('11111111-1111-4111-a111-000000000112', '11111111-1111-4111-a111-000000000404');
UPDATE public.islamic_sources SET surah_name_ar = 'النُّورِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000116';
UPDATE public.islamic_sources SET surah_name_ar = 'النِّسَاءِ', updated_at = now() WHERE id IN ('11111111-1111-4111-a111-000000000119', '11111111-1111-4111-a111-000000000304');
UPDATE public.islamic_sources SET surah_name_ar = 'الْجُمُعَةِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000124';
UPDATE public.islamic_sources SET surah_name_ar = 'الْإِسْرَاءِ', updated_at = now() WHERE id IN ('11111111-1111-4111-a111-000000000127', '11111111-1111-4111-a111-000000000307', '11111111-1111-4111-a111-000000000403');
UPDATE public.islamic_sources SET surah_name_ar = 'الْبَقَرَةِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000131';
UPDATE public.islamic_sources SET surah_name_ar = 'آلِ عِمْرَانَ', updated_at = now() WHERE id IN ('11111111-1111-4111-a111-000000000133', '11111111-1111-4111-a111-000000000408');
UPDATE public.islamic_sources SET surah_name_ar = 'الْمُجَادَلَةِ', updated_at = now() WHERE id IN ('11111111-1111-4111-a111-000000000136', '11111111-1111-4111-a111-000000000308');
UPDATE public.islamic_sources SET surah_name_ar = 'إِبْرَاهِيمَ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000207';
UPDATE public.islamic_sources SET surah_name_ar = 'النَّصْرِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000210';
UPDATE public.islamic_sources SET surah_name_ar = 'الْحُجُرَاتِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000211';
UPDATE public.islamic_sources SET surah_name_ar = 'الْعَلَقِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000214';
UPDATE public.islamic_sources SET surah_name_ar = 'الضُّحَى', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000215';
UPDATE public.islamic_sources SET surah_name_ar = 'الْعَنْكَبُوتِ', updated_at = now() WHERE id IN ('11111111-1111-4111-a111-000000000217', '11111111-1111-4111-a111-000000000402');
UPDATE public.islamic_sources SET surah_name_ar = 'الْفَاتِحَةِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000301';
UPDATE public.islamic_sources SET surah_name_ar = 'الْمُؤْمِنُونَ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000302';
UPDATE public.islamic_sources SET surah_name_ar = 'التَّوْبَةِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000303';
UPDATE public.islamic_sources SET surah_name_ar = 'الشَّرْحِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000305';
UPDATE public.islamic_sources SET surah_name_ar = 'التِّينِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000306';
UPDATE public.islamic_sources SET surah_name_ar = 'لُقْمَانَ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000309';
UPDATE public.islamic_sources SET surah_name_ar = 'الشُّعَرَاءِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000401';
UPDATE public.islamic_sources SET surah_name_ar = 'الزُّمَرِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000405';
UPDATE public.islamic_sources SET surah_name_ar = 'الْأَحْزَابِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000406';
UPDATE public.islamic_sources SET surah_name_ar = 'الْعَصْرِ', updated_at = now() WHERE id = '11111111-1111-4111-a111-000000000409';

-- 3. Bump content_version on affected lessons (ex#1013 + linked islamic_sources)
UPDATE public.lessons
SET content_version = coalesce(content_version, 1) + 1
WHERE id = (SELECT lesson_id FROM public.exercises WHERE id = 1013)
   OR id IN (
     SELECT DISTINCT lesson_id FROM public.content_source_links
     WHERE source_id IN (
       '11111111-1111-4111-a111-000000000112','11111111-1111-4111-a111-000000000116',
       '11111111-1111-4111-a111-000000000119','11111111-1111-4111-a111-000000000124',
       '11111111-1111-4111-a111-000000000127','11111111-1111-4111-a111-000000000131',
       '11111111-1111-4111-a111-000000000133','11111111-1111-4111-a111-000000000136',
       '11111111-1111-4111-a111-000000000207','11111111-1111-4111-a111-000000000210',
       '11111111-1111-4111-a111-000000000211','11111111-1111-4111-a111-000000000214',
       '11111111-1111-4111-a111-000000000215','11111111-1111-4111-a111-000000000217',
       '11111111-1111-4111-a111-000000000301','11111111-1111-4111-a111-000000000302',
       '11111111-1111-4111-a111-000000000303','11111111-1111-4111-a111-000000000304',
       '11111111-1111-4111-a111-000000000305','11111111-1111-4111-a111-000000000306',
       '11111111-1111-4111-a111-000000000307','11111111-1111-4111-a111-000000000308',
       '11111111-1111-4111-a111-000000000309','11111111-1111-4111-a111-000000000401',
       '11111111-1111-4111-a111-000000000402','11111111-1111-4111-a111-000000000403',
       '11111111-1111-4111-a111-000000000404','11111111-1111-4111-a111-000000000405',
       '11111111-1111-4111-a111-000000000406','11111111-1111-4111-a111-000000000408',
       '11111111-1111-4111-a111-000000000409'
     )
   );

COMMIT;
