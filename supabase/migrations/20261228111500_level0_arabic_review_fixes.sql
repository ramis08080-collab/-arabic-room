-- Arabic Room — Level 0 (Pre-A1) linguistic & methodological review fixes
-- Covers all 11 approved items from правки_Книга0_PreA1.md + 2 methodological hints
-- Preserves all existing audio_url and audio_map entries (adds aliases for updated name_ar keys)

BEGIN;

-- 1. Item 6: Complete vocalization (tashkil) in Module 1, Lesson 1, Section 1 titles
UPDATE public.modules
SET title_ar = 'الْوَحْدَةُ الْأُولَى: الْحُرُوفُ الْأُولَى وَالْحَرَكَاتُ'
WHERE id = 1;

UPDATE public.lessons
SET title_ar = 'الدَّرْسُ الْأَوَّلُ: ا · ب · ت · ث وَالْحَرَكَاتُ'
WHERE id = 1;

UPDATE public.lesson_sections
SET
  title_ar = 'الْحُرُوفُ وَأَشْكَالُهَا',
  config = jsonb_set(
    jsonb_set(
      jsonb_set(
        jsonb_set(
          config,
          '{letters,0,tip}',
          to_jsonb('Пишется сверху вниз к строке и слева руку следующей букве не подаёт. Сам Алиф (ا) огласовок не принимает (это буква долготы), а слоги أَ / إِ / أُ читаются с хамзой, которую вы подробно изучите в Уроке 7.'::text)
        ),
        '{harakat,0,desc}',
        to_jsonb('Косая чёрточка НАД буквой — краткий звук [а]: بَ [ба] · تَ [та] · ثَ [са].'::text)
      ),
      '{harakat,1,desc}',
      to_jsonb('Косая чёрточка ПОД буквой — краткий звук [и]: بِ [би] · تِ [ти] · ثِ [си].'::text)
    ),
    '{harakat,2,desc}',
    to_jsonb('Запятая-петелька НАД буквой — краткий звук [у]: بُ [бу] · تُ [ту] · ثُ [су].'::text)
  )
WHERE id = 1;

-- 2. Items 1 & 6: Lesson 1 grammar block (replace non-existent بَتَثَ -> ثَبَتَ, add fatha to تَابَ & بَابٌ, vocalize title)
UPDATE public.grammar_blocks
SET
  title_ar = 'اتِّصَالُ الْحُرُوفِ فِي الْكَلِمَةِ',
  examples_json = jsonb_set(
    jsonb_set(
      examples_json,
      '{1,ar}',
      to_jsonb('بَ + ا + بٌ = بَابٌ'::text)
    ),
    '{1,highlight}',
    to_jsonb('بَابٌ'::text)
  ),
  comparisons_json = jsonb_set(
    jsonb_set(
      comparisons_json,
      '{0,left}',
      to_jsonb('ثَ + بَ + تَ → ثَبَتَ'::text)
    ),
    '{0,right}',
    to_jsonb('تَ + ا + بَ → تَابَ'::text)
  )
WHERE id = 1;

-- 3. Item 2: Fix root of بِنْتٌ (ب ن ت -> ب ن و)
UPDATE public.words
SET root = 'ب ن و'
WHERE id = 22 AND ar_plain = 'بنت';

-- 4. Items 3 & 6: Lesson 2 exercises (replace unlearned ي distractors بَيْتٌ / تِينٌ; add fatha to بَابٌ)
UPDATE public.exercises
SET payload = jsonb_set(
  payload,
  '{options}',
  '["بِنْتٌ", "بَابٌ", "بَدْرٌ", "تَابَ"]'::jsonb
)
WHERE id = 36 AND lesson_id = 3;

UPDATE public.exercises
SET payload = jsonb_set(
  payload,
  '{pairs,3,left}',
  to_jsonb('بَابٌ'::text)
)
WHERE id = 37 AND lesson_id = 3;

-- 5. Item 8: Lesson 2 grammar block natural Arabic title
UPDATE public.grammar_blocks
SET title_ar = 'الْحُرُوفُ الَّتِي لَا تَتَّصِلُ بِمَا بَعْدَهَا وَالسُّكُونُ'
WHERE id = 3;

-- 6. Item 9: Lesson 4 grammar block precise tajwid antonym pair (الْمُنْفَتِحَةِ وَالْمُطْبَقَةِ)
UPDATE public.grammar_blocks
SET title_ar = 'الْفَرْقُ بَيْنَ الْحُرُوفِ الْمُنْفَتِحَةِ وَالْمُطْبَقَةِ'
WHERE id = 5;

-- 7. Items 4 & 10: Lesson 6 alphabet/madd/shadda/tanwin section fixes + audio_map alias
UPDATE public.lesson_sections
SET config = jsonb_set(
  jsonb_set(
    jsonb_set(
      jsonb_set(
        jsonb_set(
          jsonb_set(
            jsonb_set(
              jsonb_set(
                config,
                '{letters,1,forms,final}',
                to_jsonb('يَدْعُو'::text)
              ),
              '{letters,3,name_ar}',
              to_jsonb('أَلِفٌ مَقْصُورَةٌ'::text)
            ),
            '{letters,3,forms}',
            '{"isolated": "ى", "initial": "—", "medial": "—", "final": "عَلَى / مُوسَى"}'::jsonb
          ),
          '{harakat,0,desc}',
          to_jsonb('Значок «w» над буквой означает удвоенную согласную (первая с сукуном, вторая с гласной): عَلَّمَ [‘алляма] · مُعَلِّمٌ [му‘аллимун]. Кясра при шадде пишется под самой шаддой (ـِّ)!'::text)
        ),
        '{harakat,1,desc}',
        to_jsonb('Двойная дамма на конце неопределённого имени звучит как [-ун]: قَلَمٌ [къалямун] · نُورٌ [нӯрун].'::text)
      ),
      '{harakat,2,desc}',
      to_jsonb('Двойная кясра под последней буквой звучит как [-ин]: قَلَمٍ [къалямин] · نُورٍ [нӯрин].'::text)
    ),
    '{harakat,3,desc}',
    to_jsonb('Двойная фатха на конце слова звучит как [-ан] и почти всегда опирается на немой Алиф: كِتَابًا [кита̄бан] · نُورًا [нӯран].'::text)
  ),
  '{audio_map}',
  COALESCE(config->'audio_map', '{}'::jsonb) ||
    CASE
      WHEN config->'audio_map' ? 'أَلِف مَقْصُورَة'
      THEN jsonb_build_object('أَلِفٌ مَقْصُورَةٌ', config->'audio_map'->'أَلِف مَقْصُورَة')
      ELSE '{}'::jsonb
    END
)
WHERE id = 32;

-- 8. Item 5 & Tip 16.3: Lesson 7 ta-marbuta, hamza forms, article tips + audio_map aliases
UPDATE public.lesson_sections
SET config = jsonb_set(
  jsonb_set(
    jsonb_set(
      jsonb_set(
        jsonb_set(
          jsonb_set(
            jsonb_set(
              config,
              '{letters,0,name_ar}',
              to_jsonb('تَاءٌ مَرْبُوطَةٌ'::text)
            ),
            '{letters,0,forms}',
            '{"isolated": "ة", "initial": "—", "medial": "—", "final": "ـة / ة"}'::jsonb
          ),
          '{letters,1,name_ar}',
          to_jsonb('هَمْزَةٌ'::text)
        ),
        '{letters,1,forms}',
        '{"isolated": "ء", "initial": "أ / إ", "medial": "ـؤ / ـئـ / ـأ", "final": "ـأ / ء"}'::jsonb
      ),
      '{letters,2,tip}',
      to_jsonb('Перед 14 лунными буквами (ا ب ج ح خ ع غ ف ق ك م ه و ي) над Лям стоит сукун (الْـ), и звук [ль] слышен отчётливо. Артикль الـ ставится только в начале слова — в карточке показаны 4 примера его чтения.'::text)
    ),
    '{letters,3,tip}',
    to_jsonb('Перед 14 переднеязычными («солнечными») буквами (ت ث د ذ ر ز س ش ص ض ط ظ ل ن) буква ل пишется, но при чтении сливается со следующей буквой: [аш-шамсу], [ас-саля̄му]! Артикль الـ ставится только в начале слова — в карточке показаны 4 примера его чтения.'::text)
  ),
  '{audio_map}',
  COALESCE(config->'audio_map', '{}'::jsonb) ||
    CASE
      WHEN config->'audio_map' ? 'تَاء مَرْبُوطَة'
      THEN jsonb_build_object('تَاءٌ مَرْبُوطَةٌ', config->'audio_map'->'تَاء مَرْبُوطَة')
      ELSE '{}'::jsonb
    END ||
    CASE
      WHEN config->'audio_map' ? 'هَمْزَة'
      THEN jsonb_build_object('هَمْزَةٌ', config->'audio_map'->'هَمْزَة')
      ELSE '{}'::jsonb
    END
)
WHERE id = 37;

-- 9. Item 11: Lesson 8 grammar block final damma on اللَّهُ
UPDATE public.grammar_blocks
SET
  comparisons_json = jsonb_set(
    comparisons_json,
    '{0,note}',
    to_jsonb('Предыдущая гласная определяет твёрдость или мягкость чтения имени اللَّهُ.'::text)
  ),
  tables_json = jsonb_set(
    jsonb_set(
      tables_json,
      '{0,rows,2,1}',
      to_jsonb('кясра перед اللَّهُ'::text)
    ),
    '{0,rows,3,1}',
    to_jsonb('фатха перед اللَّهُ'::text)
  )
WHERE id = 9;

COMMIT;
