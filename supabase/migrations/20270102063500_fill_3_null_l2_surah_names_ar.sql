-- ============================================================================
-- ARABIC ROOM — Заполнение 3 пустых (NULL) surah_name_ar на Уровне 2
-- Чтобы все 73/73 коранических источника имели огласованное название суры.
-- ============================================================================

BEGIN;

UPDATE public.islamic_sources
SET surah_name_ar = 'الْإِسْرَاءِ', updated_at = now()
WHERE id = '11111111-1111-4111-a111-000000000201';

UPDATE public.islamic_sources
SET surah_name_ar = 'الزُّمَرِ', updated_at = now()
WHERE id = '11111111-1111-4111-a111-000000000204';

UPDATE public.islamic_sources
SET surah_name_ar = 'الْعَصْرِ', updated_at = now()
WHERE id = '11111111-1111-4111-a111-000000000205';

UPDATE public.lessons
SET content_version = coalesce(content_version, 1) + 1
WHERE id IN (
  SELECT DISTINCT lesson_id FROM public.content_source_links
  WHERE source_id IN (
    '11111111-1111-4111-a111-000000000201',
    '11111111-1111-4111-a111-000000000204',
    '11111111-1111-4111-a111-000000000205'
  )
);

COMMIT;
