-- ============================================================================
-- ARABIC ROOM — Финальная зачистка правок Уровня 4 (правки_Книга4_B2.md):
-- 1. 6 заголовков диалогов (Уроки 14, 15, 25) + 2 упражнения (797, 802):
--    Халид/Хадиджа → Биляль/Фатима на всех 5 языках (ru, uz, uz-Cyrl, tt, tg)
-- 2. Реплики 1081, 1093, 1196, 1200 + синхронизация дублей field='ru' (1024, 1071, 1308, 1314)
-- 3. Упражнение 762 (Урок 7): بَطَاقَةَ → بِطَاقَةَ (ru + 4 языка)
-- 4. Слово 1221 (Урок 35): الْمُسْتَوَى الْمُتَوَسِّطِ → الْمُسْتَوَى الْخَامِسِ (ru + 4 языка)
-- 5. Оставшиеся 15 мест с огласовкой хамзы аль-васль (words 992/993,
--    grammar_blocks 123/134, exercises 752/757/759/761/788 + их переводы на 4 языках)
-- ============================================================================

BEGIN;

-- 1. Заголовки секций диалогов в Уроках 14, 15, 25 (RU)
UPDATE public.lesson_sections SET title = replace(title, 'Халид', 'Биляль') WHERE id IN (755, 761, 818);
UPDATE public.lesson_sections SET title = replace(title, 'Хадиджа', 'Фатима') WHERE id IN (756, 762, 819);

-- Заголовки секций диалогов в Уроках 14, 15, 25 (uz, uz-Cyrl, tt, tg)
UPDATE public.translations
SET text = replace(replace(replace(text, 'Xolid', 'Bilol'), 'Холид', 'Билол'), 'Халид', 'Биляль')
WHERE entity_type = 'section' AND entity_id IN ('755', '761', '818');

UPDATE public.translations
SET text = replace(replace(replace(replace(replace(replace(
  text,
  'Xadija', 'Fotima'),
  'Xadicha', 'Fotima'),
  'Хадижа', 'Фотима'),
  'Хадича', 'Фотима'),
  'Хәдичә', 'Фатыйма'),
  'Хәдиҗә', 'Фатыйма')
WHERE entity_type = 'section' AND entity_id IN ('756', '762', '819') AND lang IN ('uz', 'uz-Cyrl', 'tt');

UPDATE public.translations
SET text = replace(text, 'Хадиҷа', 'Фотима')
WHERE entity_type = 'section' AND entity_id IN ('756', '762', '819') AND lang = 'tg';

-- 2. Упражнения 797 (Урок 14) и 802 (Урок 15): Хадиджа → Фатима (RU + 4 языка)
UPDATE public.exercises
SET
  prompt_ru = replace(prompt_ru, 'Хадиджи', 'Фатимы'),
  explanation = replace(coalesce(explanation, ''), 'Хадиджа', 'Фатима')
WHERE id IN (797, 802);

UPDATE public.translations
SET text = replace(replace(replace(replace(replace(replace(replace(
  text,
  'Xadijaning', 'Fotimaning'),
  'Xadija', 'Fotima'),
  'Хадижанинг', 'Фотиманинг'),
  'Хадижа', 'Фотима'),
  'Хәдичә', 'Фатыйма'),
  'Хәдиҗә', 'Фатыйма'),
  'Хадиҷа', 'Фотима')
WHERE entity_type = 'exercise' AND entity_id IN ('797', '802');

-- 3. Переводы реплик 1081, 1093, 1196, 1200 (Хадиджа → Фатима)
UPDATE public.translations
SET text = replace(replace(replace(replace(
  text,
  'Xadija', 'Fotima'),
  'Хадижа', 'Фотима'),
  'Хәдичә', 'Фатыйма'),
  'Хадиҷа', 'Фотима')
WHERE entity_type = 'dialog_line' AND entity_id IN ('1081', '1093', '1196', '1200');

-- Синхронизация устаревших строк field='ru' с актуальными field='text' на репликах 1024, 1071, 1308, 1314
UPDATE public.translations t_old
SET text = t_new.text
FROM public.translations t_new
WHERE t_old.entity_type = 'dialog_line'
  AND t_old.entity_id IN ('1024', '1071', '1308', '1314')
  AND t_old.field = 'ru'
  AND t_new.entity_type = t_old.entity_type
  AND t_new.entity_id = t_old.entity_id
  AND t_new.lang = t_old.lang
  AND t_new.field = 'text';

-- 4. Упражнение 762 (Урок 7): بَطَاقَةَ → بِطَاقَةَ (RU + 4 языка)
UPDATE public.exercises
SET prompt_ru = replace(prompt_ru, 'بَطَاقَةَ', 'بِطَاقَةَ')
WHERE id = 762;

UPDATE public.translations
SET text = replace(text, 'بَطَاقَةَ', 'بِطَاقَةَ')
WHERE entity_type = 'exercise' AND entity_id = '762';

-- 5. Слово 1221 (Урок 35): الْمُسْتَوَى الْمُتَوَسِّطِ → الْمُسْتَوَى الْخَامِسِ (RU + 4 языка)
UPDATE public.words
SET grammar_notes = replace(grammar_notes, 'الْمُسْتَوَى الْمُتَوَسِّطِ', 'الْمُسْتَوَى الْخَامِسِ'),
    updated_at = now()
WHERE id = 1221;

UPDATE public.translations
SET text = replace(text, 'الْمُسْتَوَى الْمُتَوَسِّطِ', 'الْمُسْتَوَى الْخَامِسِ')
WHERE entity_type = 'word' AND entity_id = '1221';

-- 6. Оставшиеся места с лишней огласовкой хамзы аль-васль (words 992/993, grammar_blocks 123/134, exercises 752/757/759/761/788 + translations)
UPDATE public.words
SET grammar_notes = replace(replace(grammar_notes, 'الْاِسْتِقْبَالِ', 'الِاسْتِقْبَالِ'), 'الْاِسْتِمَارَةَ', 'الِاسْتِمَارَةَ'),
    updated_at = now()
WHERE id IN (992, 993);

UPDATE public.grammar_blocks
SET
  explanation_md = replace(replace(coalesce(explanation_md, ''), 'الْاِسْتِمَارَةَ', 'الِاسْتِمَارَةَ'), 'الْاِسْمِيَّةُ', 'الِاسْمِيَّةُ'),
  comparisons_json = replace(comparisons_json::text, 'الْاِسْتِمَارَةَ', 'الِاسْتِمَارَةَ')::jsonb
WHERE id IN (123, 134);

UPDATE public.exercises
SET
  prompt_ru = replace(replace(replace(replace(replace(replace(replace(
    prompt_ru,
    'وَاِجْلِسْ', 'وَاجْلِسْ'),
    'وَاِقْرَأْ', 'وَاقْرَأْ'),
    'وَاِشْتَرُوا', 'وَاشْتَرُوا'),
    'وَاِنْتَظِرُوا', 'وَانْتَظِرُوا'),
    'الْاِنْتِظَارِ', 'الِانْتِظَارِ'),
    'الْاِسْتِمَارَةَ', 'الِاسْتِمَارَةَ'),
    'الْاِسْتِقْبَالِ', 'الِاسْتِقْبَالِ'),
  payload = replace(payload::text, 'اَلْأَمَانَةُ', 'الْأَمَانَةُ')::jsonb
WHERE id IN (752, 757, 759, 761, 788);

UPDATE public.translations
SET text = replace(replace(replace(replace(replace(replace(replace(replace(replace(
  text,
  'وَاِجْلِسْ', 'وَاجْلِسْ'),
  'وَاِقْرَأْ', 'وَاقْرَأْ'),
  'وَاِشْتَرُوا', 'وَاشْتَرُوا'),
  'وَاِنْتَظِرُوا', 'وَانْتَظِرُوا'),
  'الْاِنْتِظَارِ', 'الِانْتِظَارِ'),
  'الْاِسْتِمَارَةَ', 'الِاسْتِمَارَةَ'),
  'الْاِسْتِقْبَالِ', 'الِاسْتِقْبَالِ'),
  'الْاِسْمِيَّةُ', 'الِاسْمِيَّةُ'),
  'اَلْأَمَانَةُ', 'الْأَمَانَةُ')
WHERE (entity_type = 'word' AND entity_id IN ('992', '993'))
   OR (entity_type = 'grammar_block' AND entity_id IN ('123', '134'))
   OR (entity_type = 'exercise' AND entity_id IN ('752', '757', '759', '761', '788'));

-- 7. Инкремент content_version всех затронутых уроков Уровня 4
UPDATE public.lessons
SET content_version = coalesce(content_version, 1) + 1
WHERE id IN (124, 125, 126, 128, 131, 132, 133, 134, 137, 144, 154, 155);

COMMIT;
