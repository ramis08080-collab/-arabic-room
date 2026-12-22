-- ============================================================================
-- ARABIC ROOM — Уровень 3 (Базовый I) · Модуль 3.2
-- Глава 4 (Уроки 13–16): «Глагол كَانَ и его «сёстры» (كَانَ وَأَخَوَاتُهَا)»
--   • Урок 13: Глагол كَانَ и винительный падеж сказуемого (كَانَ الطَّالِبُ مُجْتَهِدًا)
--   • Урок 14: Отрицание именного предложения с لَيْسَ (لَيْسَ الْأَمْرُ صَعْبًا) и глагол أَصْبَحَ (стал)
--   • Урок 15: Глаголы продолжительности (مَا زَالَ / ظَلَّ / صَارَ) и спряжение كَانَ (يَكُونُ / كُنْتُ)
--   • Урок 16 (Книжное чтение): «Знание и мудрость: покаяние и стремление к благу» + Коран 4:17
--   • Экзамен после Главы 4 (Уровень 3)
-- ============================================================================

DO $$
DECLARE
  v_l3 integer;
  v_m32 integer;
  v_c4 integer;

  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  v_les13 integer;
  v_les14 integer;
  v_les15 integer;
  v_les16 integer;

  v_s_d1 integer;
  v_s_d2 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_nisa17 uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer;
BEGIN
  SELECT id INTO v_l3 FROM public.levels WHERE number = 3;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  -- Модуль 3.2 Уровня 3
  INSERT INTO public.modules (level_id, number, title, title_ar, description, objectives, status, sort)
  VALUES (
    v_l3, 2,
    'Модуль 3.2 · Частицы كَانَ и إِنَّ, степени сравнения и причастия',
    'الْوَحْدَةُ الثَّانِيَةُ: كَانَ وَإِنَّ وَالتَّفْضِيلُ وَالْمُشْتَقَّاتُ',
    'Второй модуль Уровня 3 (Базовый I): управление именным предложением через глагол كَانَ и его «сестёр» (لَيْسَ، أَصْبَحَ، صَارَ، ظَلَّ، مَا زَالَ), усилительные частицы إِنَّ и её «сестёр», образование степеней сравнения прилагательных (اسْمُ التَّفْضِيلِ) и ключевые отглагольные производные — причастия действительного и страдательного залога (اسْمُ الْفَاعِلِ وَاسْمُ الْمَفْعُولِ).',
    '["Уверенно строить именные предложения с глаголом كَانَ и его «сёстрами», ставя сказуемое в винительный падеж (النَّصْبُ)", "Отрицать именные предложения глаголом لَيْسَ и выражать изменение или продолжительность состояния через أَصْبَحَ، صَارَ، ظَلَّ، مَا زَالَ", "Правильно использовать частицу إِنَّ и её «сестёр» с постановкой подлежащего в винительный падеж", "Образовывать и применять сравнительную и превосходную степень прилагательных по модели أَفْعَلُ", "Узнавать и образовывать причастия действительного (فَاعِلٌ) и страдательного (مَفْعُولٌ) залога в живой речи и коранических текстах"]'::jsonb,
    'published', 2
  )
  ON CONFLICT (level_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    description = EXCLUDED.description,
    objectives = EXCLUDED.objectives,
    status = 'published',
    sort = 2
  RETURNING id INTO v_m32;

  -- Глава 4 (первая глава Модуля 3.2)
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m32, 1,
    'Глава 4 · Глагол كَانَ и его «сёстры»',
    'الْفَصْلُ الرَّابِعُ: كَانَ وَأَخَوَاتُهَا',
    'Недостаточные глаголы (الْأَفْعَالُ النَّاقِصَةُ): كَانَ، لَيْسَ، أَصْبَحَ، صَارَ، ظَلَّ، مَا زَالَ; именительный падеж подлежащего (اسْمُ كَانَ) и винительный падеж сказуемого (خَبَرُ كَانَ); спряжение كَانَ в прошедшем и настоящем времени',
    'published', 4
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 4
  RETURNING id INTO v_c4;

  -- Верифицированный исламский первоисточник (Shamela: Коран 4:17)
  v_src_nisa17 := '11111111-1111-4111-a111-000000000304'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_nisa17, 'quran',
    'Коран · Сура 4 «Ан-Ниса (Женщины)», аят 17',
    'إِنَّمَا التَّوْبَةُ عَلَى اللَّهِ لِلَّذِينَ يَعْمَلُونَ السُّوءَ بِجَهَالَةٍ ثُمَّ يَتُوبُونَ مِنْ قَرِيبٍ فَأُولَئِكَ يَتُوبُ اللَّهُ عَلَيْهِمْ وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا',
    'Воистину, Аллах обязуется принимать покаяния только от тех, которые совершают зло по своему невежеству и вскоре раскаиваются. Их покаяния Аллах принимает, ведь Аллах — Знающий, Мудрый.',
    4, 'النساء', 'Ан-Ниса (Женщины)', 17, 17,
    'shamela', 'quran:4:17 (aya_id=510)',
    true, 'verified', now(), 'Сверено по Shamela Mushaf Hafs (aya_id=510).'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  -- ==========================================================================
  -- УРОК 13 (L3): Глагол كَانَ и винительный падеж сказуемого
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c4, 13,
    'Урок 13 · Глагол كَانَ и винительный падеж сказуемого (كَانَ الطَّالِبُ مُجْتَهِدًا)',
    'الدَّرْسُ الثَّالِثَ عَشَرَ: كَانَ وَنَصْبُ الْخَبَرِ',
    'standard',
    'Как глагол كَانَ («был») преобразует именное предложение: оставляет подлежащее (اسْمُ كَانَ) в именительном падеже с даммой и переводит сказуемое (خَبَرُ كَانَ) в винительный падеж с фатхой и танвином ـًا.',
    20, 'published', 13
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 13
  RETURNING id INTO v_les13;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les13;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les13;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les13;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les13;
  DELETE FROM public.exercises WHERE lesson_id = v_les13;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les13, 'dialog', 'Мужской диалог · Как прошёл вчерашний урок?', 'الْحِوَارُ الْأَوَّلُ: كَيْفَ كَانَ الدَّرْسُ أَمْسِ؟', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les13, 'dialog', 'Женский диалог · Впечатления от экзамена и чтения', 'الْحِوَارُ الثَّانِي: كَيْفَ كَانَ الِاخْتِبَارُ؟', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les13, 'vocabulary', 'Словарь урока', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les13, 'grammar', 'Грамматика', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les13, 'exercises', 'Упражнения', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les13, 'final_check', 'Итоговая проверка', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    -- Мужской диалог (6 реплик)
    (v_les13, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'السَّلَامُ عَلَيْكُمْ يَا طُلَّابُ، كَيْفَ كَانَ الدَّرْسُ أَمْسِ فِي الْمَعْهَدِ؟', 'Мир вам, ученики, каким был вчерашний урок в институте?', 1),
    (v_les13, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'وَعَلَيْكُمُ السَّلَامُ يَا أُسْتَاذُ، كَانَ الدَّرْسُ مُفِيدًا وَوَاضِحًا جِدًّا.', 'И вам мир, устаз, урок был очень полезным и ясным.', 2),
    (v_les13, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'نَعَمْ، وَكَانَ الطَّالِبُ يَاسِرُ مُجْتَهِدًا، فَقَدْ أَجَابَ عَنْ جَمِيعِ الْأَسْئِلَةِ.', 'Да, и ученик Ясир был старательным: он ответил на все вопросы.', 3),
    (v_les13, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'بَارَكَ اللَّهُ فِيكُمَا! وَكَيْفَ كَانَ الْجَوُّ عِنْدَ الْخُرُوجِ مِنَ الْمَسْجِدِ؟', 'Да благословит вас Аллах! А какой была погода при выходе из мечети?', 4),
    (v_les13, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'كَانَ الْجَوُّ لَطِيفًا، وَكَانَ الْمَسْجِدُ مَمْلُوءًا بِالْمُصَلِّينَ.', 'Погода была приятной, а мечеть была полна молящихся.', 5),
    (v_les13, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'لَاحَظْتُ أَنَّ الْخَبَرَ بَعْدَ «كَانَ» مَنْصُوبٌ: مُفِيدًا، مُجْتَهِدًا، لَطِيفًا!', 'Я заметил, что сказуемое после «каана» стоит в винительном падеже: муфиидан, муджтахидан, лятиифан!', 6),
    -- Женский диалог (6 реплик)
    (v_les13, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'السَّلَامُ عَلَيْكُنَّ يَا بَنَاتُ، كَيْفَ كَانَ الِاخْتِبَارُ الْقَصِيرُ أَمْسِ؟', 'Мир вам, девочки, каким был вчерашний небольшой экзамен?', 7),
    (v_les13, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'وَعَلَيْكُنَّ السَّلَامُ يَا أُسْتَاذَةُ، كَانَ الِاخْتِبَارُ سَهْلًا بِفَضْلِ اللَّهِ.', 'И вам мир, устаза, экзамен был лёгким по милости Аллаха.', 8),
    (v_les13, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'وَكَانَتِ الْقَاعَةُ هَادِئَةً، وَكَانَتِ الْأَسْئِلَةُ وَاضِحَةً جِدًّا.', 'И аудитория была тихой, и вопросы были очень понятными.', 9),
    (v_les13, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'مَا شَاءَ اللَّهُ! هَلْ كَانَتْ مَرْيَمُ مُسْتَعِدَّةً لِلِاخْتِبَارِ؟', 'Ма ша Аллах! Марьям была готова к экзамену?', 10),
    (v_les13, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'نَعَمْ، كَانَتْ مَرْيَمُ حَرِيصَةً عَلَى الْمُرَاجَعَةِ مُنْذُ بِدَايَةِ الْأُسْبُوعِ.', 'Да, Марьям была усердна в повторении с самого начала недели.', 11),
    (v_les13, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'وَالْحَمْدُ لِلَّهِ، كَانَتِ النَّتِيجَةُ مُمْتَازَةً لِجَمِيعِ الطَّالِبَاتِ.', 'И хвала Аллаху, результат был отличным у всех учениц.', 12);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('كَانَ', 'он был (глагол-связка)', 'каана', 'verb', NULL, NULL, 'ك و ن', 'Недостаточный глагол (فِعْلٌ نَاقِصٌ): ставит اسْمُ كَانَ в им. п. (дамма), а خَبَرُ كَانَ — в вин. п. (фатха); ж.р. كَانَتْ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مُجْتَهِدٌ', 'старательный, усердный', 'муджтахидун', 'adj', 'm', 'مُجْتَهِدُونَ', 'ج ه د', 'В вин. п. после كَانَ: مُجْتَهِدًا; ж.р. مُجْتَهِدَةً', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('لَطِيفٌ', 'приятный, мягкий, добрый', 'лятиифун', 'adj', 'm', 'لُطَفَاءُ', 'ل ط ف', 'В вин. п.: لَطِيفًا (كَانَ الْجَوُّ لَطِيفًا — погода была приятной)', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مَمْلُوءٌ', 'полный, наполненный', 'мамлююун', 'adj', 'm', 'مَمْلُوءُونَ', 'م ل أ', 'Причастие страд. залога от مَلَأَ; управляет предлогом بِـ: مَمْلُوءًا بِالْمُصَلِّينَ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('هَادِئٌ', 'тихий, спокойный', 'хаадиун', 'adj', 'm', 'هَادِئُونَ', 'ه د أ', 'Ж.р. в вин. п.: هَادِئَةً (كَانَتِ الْقَاعَةُ هَادِئَةً)', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مُسْتَعِدٌّ', 'готовый, подготовленный', 'муста‘иддун', 'adj', 'm', 'مُسْتَعِدُّونَ', 'ع د د', 'Управляет предлогом لِـ: مُسْتَعِدَّةً لِلِاخْتِبَارِ (готовой к экзамену)', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('حَرِيصٌ', 'стремящийся, заботливый, усердный', 'хариисун', 'adj', 'm', 'حُرَصَاءُ', 'ح ر ص', 'Управляет предлогом عَلَى: حَرِيصَةً عَلَى الْمُرَاجَعَةِ', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('نَتِيجَةٌ', 'результат, итог', 'натииджатун', 'noun', 'f', 'نَتَائِجُ', 'ن ت ج', 'Существительное женского рода: كَانَتِ النَّتِيجَةُ مُمْتَازَةً', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les13, w1, true, 1), (v_les13, w2, true, 2), (v_les13, w3, true, 3), (v_les13, w4, true, 4),
    (v_les13, w5, true, 5), (v_les13, w6, true, 6), (v_les13, w7, true, 7), (v_les13, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'كَانَ الطَّالِبُ مُجْتَهِدًا فِي دِرَاسَتِهِ.', 'Ученик был старательным в своей учёбе.', 1),
    (w5, 'كَانَتِ الْمَكْتَبَةُ هَادِئَةً فِي الصَّبَاحِ.', 'Библиотека была тихой утром.', 1),
    (w8, 'كَانَتِ النَّتِيجَةُ مُفْرِحَةً لِلْجَمِيعِ.', 'Результат был радостным для всех.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les13, v_s_gr,
    'Глагол كَانَ и его действие на именное предложение',
    'عَمَلُ «كَانَ» فِي الْجُمْلَةِ الِاسْمِيَّةِ',
    'В обычном именном предложении и подлежащее (`الْمُبْتَدَأُ`), и сказуемое (`الْخَبَرُ`) стоят в **именительном падеже (`الرَّفْعُ`)**: `الطَّالِبُ مُجْتَهِدٌ` (*Ученик старателен*).\n\nКогда перед именным предложением ставится глагол **`كَانَ`** (*был*), происходят два точных изменения:\n1. Подлежащее называется **`اسْمُ كَانَ`** и **остаётся в именительном падеже (`الرَّفْعُ` — дамма `ـُ`)**: `الطَّالِبُ`.\n2. Сказуемое называется **`خَبَرُ كَانَ`** и **переходит в винительный падеж (`النَّصْبُ` — фатха `ـَ` или танвин-фатха `ـًا`)**: `مُجْتَهِدًا`.\n3. Если подлежащее **женского рода**, используется форма **`كَانَتْ`** (перед артиклем `الـ` сукун меняется на кясру для плавности чтения: `كَانَتِ الْقَاعَةُ هَادِئَةً`). Обратите внимание: у слов с `ة` танвин-фатха пишется без дополнительного алифа (`هَادِئَةً`, `وَاضِحَةً`).',
    '[{"caption":"Преобразование именного предложения с помощью كَانَ / كَانَتْ","headers":["Обычное предложение (دامма + дамма)","С глаголом كَانَ (дамма + фатха)","Перевод"],"rows":[["الطَّالِبُ مُجْتَهِدٌ","كَانَ الطَّالِبُ مُجْتَهِدًا","Ученик был старательным"],["الدَّرْسُ مُفِيدٌ","كَانَ الدَّرْسُ مُفِيدًا","Урок был полезным"],["الْجَوُّ لَطِيفٌ","كَانَ الْجَوُّ لَطِيفًا","Погода была приятной"],["الْقَاعَةُ هَادِئَةٌ","كَانَتِ الْقَاعَةُ هَادِئَةً","Аудитория была тихой"],["النَّتِيجَةُ مُمْتَازَةٌ","كَانَتِ النَّتِيجَةُ مُمْتَازَةً","Результат был отличным"]]}]'::jsonb,
    '[{"left":"كَانَ الدَّرْسُ مُفِيدٌ (НЕВЕРНО — сказуемое с даммой)","right":"كَانَ الدَّرْسُ مُفِيدًا (ВЕРНО — сказуемое в вин. п. с ـًا)","note":"После كَانَ именное сказуемое (خَبَرُ كَانَ) всегда переходит в винительный падеж (النَّصْبُ)."},{"left":"كَانَ الْقَاعَةُ هَادِئَةً (НЕВЕРНО — мужской глагол при ж.р.)","right":"كَانَتِ الْقَاعَةُ هَادِئَةً (ВЕРНО — форма كَانَتْ для ж.р.)","note":"Глагол كَانَ согласуется с подлежащим (اسْمُ كَانَ) в роде."}]'::jsonb,
    '[{"ar":"كَانَ الطَّالِبُ مُجْتَهِدًا وَحَرِيصًا عَلَى الْعِلْمِ.","ru":"Ученик был старательным и усердным в стремлении к знанию."},{"ar":"كَانَتِ الْأَسْئِلَةُ وَاضِحَةً وَكَانَ الِاخْتِبَارُ سَهْلًا.","ru":"Вопросы были ясными, а экзамен был лёгким."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les13, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите грамматически верное предложение со значением «Урок был полезным»:', NULL,
     '{"options":["كَانَ الدَّرْسُ مُفِيدًا","كَانَ الدَّرْسُ مُفِيدٌ","كَانَ الدَّرْسَ مُفِيدٌ","كَانَتْ الدَّرْسُ مُفِيدًا"],"correct":0}'::jsonb,
     'После كَانَ подлежащее (الدَّرْسُ) стоит с даммой, а сказуемое (مُفِيدًا) — в винительном падеже с танвином-фатхой.', 1, 'published'),
    (v_les13, v_s_ex, 'fill_blank', 'grammar_vocab', '2. Вставьте правильную форму сказуемого: «Аудитория была тихой»', 'كَانَتِ الْقَاعَةُ ___.',
     '{"options":["هَادِئَةً","هَادِئَةٌ","هَادِئًا","هَادِئَةٍ"],"correct":0}'::jsonb,
     'الْقَاعَةُ — женского рода, поэтому сказуемое после كَانَتْ должно быть в женском роде и винительном падеже: هَادِئَةً.', 2, 'published'),
    (v_les13, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Как переводится предложение «كَانَ الْجَوُّ لَطِيفًا»?', 'كَانَ الْجَوُّ لَطِيفًا',
     '{"options":["Погода была приятной","Погода будет жаркой","Урок был длинным","Мечеть была тихой"],"correct":0}'::jsonb,
     'الْجَوُّ — погода/атмосфера, لَطِيفًا — приятной.', 3, 'published'),
    (v_les13, v_s_ex, 'reading_comprehension', 'reading', '4. Прочитайте реплику из диалога и ответьте: почему Марьям была хорошо готова к экзамену?', 'كَانَتْ مَرْيَمُ حَرِيصَةً عَلَى الْمُرَاجَعَةِ مُنْذُ بِدَايَةِ الْأُسْبُوعِ.',
     '{"passage_ru":"Марьям была усердна в повторении с самого начала недели.","options":["Она усердно повторяла материал с начала недели","Она получила ответы заранее","Экзамен перенесли на следующую неделю","Устаза помогла ей на экзамене"],"correct":0}'::jsonb,
     'В предложении указано: حَرِيصَةً عَلَى الْمُرَاجَعَةِ مُنْذُ بِدَايَةِ الْأُسْبُوعِ («усердна в повторении с начала недели»).', 4, 'published'),
    (v_les13, v_s_ex, 'translate_sentence', 'writing', '5. Переведите на арабский: «Ученик был старательным»', NULL,
     '{"accepted":["كَانَ الطَّالِبُ مُجْتَهِدًا","كان الطالب مجتهدا"],"hint_words":["كَانَ","الطَّالِبُ","مُجْتَهِدًا"]}'::jsonb,
     'كَانَ الطَّالِبُ مُجْتَهِدًا.', 5, 'published');

  -- ==========================================================================
  -- УРОК 14 (L3): Отрицание с لَيْسَ и глагол أَصْبَحَ (стал)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c4, 14,
    'Урок 14 · Отрицание именного предложения с لَيْسَ (لَيْسَ الْأَمْرُ صَعْبًا) и глагол أَصْبَحَ (стал)',
    'الدَّرْسُ الرَّابِعَ عَشَرَ: لَيْسَ لِلنَّفْيِ وَالْفِعْلُ أَصْبَحَ',
    'standard',
    'Изучение двух важнейших «сестёр» глагола كَانَ: отрицательного глагола لَيْسَ («не является») и глагола становления أَصْبَحَ («стал»), а также их спряжение и управление падежами.',
    20, 'published', 14
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 14
  RETURNING id INTO v_les14;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les14;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les14;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les14;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les14;
  DELETE FROM public.exercises WHERE lesson_id = v_les14;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les14, 'dialog', 'Мужской диалог · Дело не трудное, если стараться', 'الْحِوَارُ الْأَوَّلُ: لَيْسَ الْأَمْرُ صَعْبًا', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les14, 'dialog', 'Женский диалог · Утром в институте', 'الْحِوَارُ الثَّانِي: أَصْبَحَتِ الْقَاعِدَةُ وَاضِحَةً', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les14, 'vocabulary', 'Словарь урока', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les14, 'grammar', 'Грамматика', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les14, 'exercises', 'Упражнения', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les14, 'final_check', 'Итоговая проверка', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    -- Мужской диалог (6 реплик)
    (v_les14, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'يَا أُسْتَاذُ مَنْصُورُ، أَشْعُرُ أَنَّ قَوَاعِدَ النَّحْوِ صَعْبَةٌ قَلِيلًا.', 'Устаз Мансур, мне кажется, что правила грамматики немного сложные.', 1),
    (v_les14, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'لَا تَقْلَقْ يَا طَارِقُ، لَيْسَ الْأَمْرُ صَعْبًا مَعَ التَّدْرِيبِ وَالصَّبْرِ.', 'Не переживай, Тарик, дело не трудное при практике и терпении.', 2),
    (v_les14, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'صَحِيحٌ! فِي الْبِدَايَةِ لَمْ أَفْهَمِ الْإِضَافَةَ، ثُمَّ أَصْبَحَ الدَّرْسُ سَهْلًا.', 'Верно! Вначале я не понимал идафу, а потом урок стал лёгким.', 3),
    (v_les14, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَحْسَنْتَ يَا يَاسِرُ! الْوَقْتُ لَيْسَ ضَيِّقًا، وَأَصْبَحَ مُسْتَوَاكُمَا مُتَقَدِّمًا.', 'Молодец, Ясир! Времени достаточно (не в обрез), и ваш уровень стал продвинутым.', 4),
    (v_les14, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'الْحَمْدُ لِلَّهِ، لَسْتُ قَلِقًا الْآنَ، وَأَصْبَحَ الطَّقْسُ بَارِدًا فِي هٰذَا الصَّبَاحِ.', 'Хвала Аллаху, я теперь не встревожен, а погода этим утром стала прохладной.', 5),
    (v_les14, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'هَيَّا نَدْخُلِ الْقَاعَةَ، فَلَيْسَ الْبَابُ مُغْلَقًا.', 'Пойдём войдём в аудиторию, ведь дверь не закрыта.', 6),
    -- Женский диалог (6 реплик)
    (v_les14, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'يَا أُسْتَاذَةُ سَلْمَى، هَلِ الْمَسْأَلَةُ الْجَدِيدَةُ مُعَقَّدَةٌ؟', 'Устаза Сальма, новый вопрос сложный (запутанный)?', 7),
    (v_les14, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'لَا يَا آمِنَةُ، لَيْسَتِ الْمَسْأَلَةُ مُعَقَّدَةً، بَلْ هِيَ مُنَظَّمَةٌ جِدًّا.', 'Нет, Амина, вопрос не сложный, напротив, он очень упорядоченный.', 8),
    (v_les14, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'بَعْدَ شَرْحِكِ يَا أُسْتَاذَةُ، أَصْبَحَتِ الْقَاعِدَةُ وَاضِحَةً تَمَامًا.', 'После вашего объяснения, устаза, правило стало совершенно ясным.', 9),
    (v_les14, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'وَأَنْتُنَّ لَسْتُنَّ مُبْتَدِئَاتٍ الْآنَ، بَلْ أَصْبَحَتْ قِرَاءَتُكُنَّ طَلِيقَةً.', 'И вы уже не начинающие, напротив, ваше чтение стало беглым.', 10),
    (v_les14, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'جَزَاكِ اللَّهُ خَيْرًا! لَيْسَتِ الْمَكْتَبَةُ بَعِيدَةً، سَأَسْتَعِيرُ كِتَابًا جَدِيدًا.', 'Да воздаст вам Аллах благом! Библиотека недалеко, я возьму новую книгу.', 11),
    (v_les14, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'مُمْتَازٌ، وَأَصْبَحَ حُبُّنَا لِلُّغَةِ الْعَرَبِيَّةِ أَقْوَى كُلَّ يَوْمٍ.', 'Отлично, и наша любовь к арабскому языку с каждым днём стала крепче.', 12);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('لَيْسَ', 'не есть, не является', 'ляйса', 'verb', NULL, NULL, 'ل ي س', 'Отрицательная «сестра» كَانَ (только в прош. форме, значение — настоящее): لَسْتُ (я не), لَيْسَتْ (она не)', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('أَصْبَحَ', 'стал, сделался (утром / вообще)', 'асбаха', 'verb', NULL, NULL, 'ص ب ح', '«Сестра» كَانَ: оставляет подлежащее с даммой, а сказуемое ставит в вин. п.; ж.р. أَصْبَحَتْ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('أَمْرٌ', 'дело, вопрос, повеление', 'амрун', 'noun', 'm', 'أُمُورٌ', 'أ م ر', 'Частое выражение: لَيْسَ الْأَمْرُ صَعْبًا (дело не трудное)', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('تَدْرِيبٌ', 'тренировка, практика, упражнение', 'тадриибун', 'noun', 'm', 'تَدْرِيبَاتٌ', 'د ر ب', 'Масдар II породы от دَرَّبَ (тренировать)', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('ضَيِّقٌ', 'узкий, тесный, ограниченный', 'даййикун', 'adj', 'm', 'ضَيِّقُونَ', 'ض ي ق', 'В переносном смысле о времени: الْوَقْتُ لَيْسَ ضَيِّقًا', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مُغْلَقٌ', 'закрытый, запертый', 'муглякун', 'adj', 'm', 'مُغْلَقُونَ', 'غ ل ق', 'Причастие страд. залога IV породы; антоним: مَفْتُوحٌ', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مُعَقَّدٌ', 'сложный, запутанный', 'му‘аккадун', 'adj', 'm', 'مُعَقَّدُونَ', 'ع ق د', 'Ж.р. в вин. п.: مُعَقَّدَةً (لَيْسَتِ الْمَسْأَلَةُ مُعَقَّدَةً)', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('طَلِيقٌ', 'беглый, свободный (о речи/чтении)', 'талиикун', 'adj', 'm', 'طُلَقَاءُ', 'ط ل ق', 'Ж.р. в вин. п.: طَلِيقَةً (أَصْبَحَتْ قِرَاءَتُكُنَّ طَلِيقَةً)', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les14, w1, true, 1), (v_les14, w2, true, 2), (v_les14, w3, true, 3), (v_les14, w4, true, 4),
    (v_les14, w5, true, 5), (v_les14, w6, true, 6), (v_les14, w7, true, 7), (v_les14, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'لَيْسَ الْأَمْرُ صَعْبًا عَلَى الْمُجْتَهِدِ.', 'Дело не трудное для старательного.', 1),
    (w2, 'أَصْبَحَتِ اللُّغَةُ الْعَرَبِيَّةُ قَرِيبَةً مِنْ قَلْبِي.', 'Арабский язык стал близок моему сердцу.', 1),
    (w6, 'لَيْسَ بَابُ الْمَسْجِدِ مُغْلَقًا.', 'Дверь мечети не закрыта.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les14, v_s_gr,
    'Отрицание именного предложения через لَيْسَ и глагол становления أَصْبَحَ',
    'لَيْسَ لِلنَّفْيِ وَالْفِعْلُ أَصْبَحَ',
    'Глаголы **`لَيْسَ`** (*не является*) и **`أَصْبَحَ`** (*стал*) относятся к «сёстрам» `كَانَ` (`أَخَوَاتُ كَانَ`). Они действуют **точно по тому же падежному правилу**: оставляют подлежащее в **именительном падеже (`الرَّفْعُ`)**, а сказуемое переводят в **винительный падеж (`النَّصْبُ`)**.\n\n1. **Глагол `لَيْسَ`** служит главным средством отрицания именного предложения в настоящем времени. У него нет формы настоящего времени — он спрягается только по образцу прошедшего:\n   - `لَسْتُ` (я не), `لَسْتَ` (ты м.р. не), `لَسْتِ` (ты ж.р. не), `لَيْسَ` (он не), `لَيْسَتْ` (она не), `لَسْنَا` (мы не), `لَيْسُوا` (они м.р. не).\n   - Заметьте: перед местоимениями с сукуном буква `ي` в `لَيْسَ` выпадает (`لَسْتُ`, а не `لَيْسْتُ`).\n2. **Глагол `أَصْبَحَ`** изначально означает *«вступил в утро»*, а как «сестра `كَانَ`» широко употребляется в значении **«стал, сделался»**: `أَصْبَحَ الدَّرْسُ سَهْلًا` (*Урок стал лёгким*), `أَصْبَحَتِ الْقَاعِدَةُ وَاضِحَةً` (*Правило стало ясным*).',
    '[{"caption":"Спряжение لَيْسَ и примеры с لَيْسَ / أَصْبَحَ","headers":["Местоимение","Форма لَيْسَ","Пример","Перевод"],"rows":[["أَنَا","لَسْتُ","لَسْتُ قَلِقًا","Я не встревожен"],["أَنْتَ","لَسْتَ","لَسْتَ مُتَأَخِّرًا","Ты не опоздал"],["أَنْتِ","لَسْتِ","لَسْتِ مُقَصِّرَةً","Ты (ж.р.) не нерадива"],["هُوَ","لَيْسَ","لَيْسَ الْأَمْرُ صَعْبًا","Дело не трудное"],["هِيَ","لَيْسَتْ","لَيْسَتِ الْمَسْأَلَةُ مُعَقَّدَةً","Вопрос не сложный"],["نَحْنُ","لَسْنَا","لَسْنَا كَسَالَى","Мы не ленивы"]]}]'::jsonb,
    '[{"left":"لَا الْأَمْرُ صَعْبٌ (НЕВЕРНО — для отрицания именного предложения нужна لَيْسَ)","right":"لَيْسَ الْأَمْرُ صَعْبًا (ВЕРНО — глагол لَيْسَ + вин. п. сказуемого)","note":"Именное предложение отрицается глаголом لَيْسَ, а не обычной глагольной частицей لَا."},{"left":"لَيْسَتِ الْمَسْأَلَةُ مُعَقَّدَةٌ (НЕВЕРНО — сказуемое с даммой)","right":"لَيْسَتِ الْمَسْأَلَةُ مُعَقَّدَةً (ВЕРНО — винительный падеж сказуемого)","note":"Все «сёстры» كَانَ (включая لَيْسَ и أَصْبَحَ) требуют винительного падежа от сказуемого."}]'::jsonb,
    '[{"ar":"لَيْسَ الْأَمْرُ صَعْبًا مَعَ الصَّبْرِ وَالتَّدْرِيبِ.","ru":"Дело не трудное при терпении и практике."},{"ar":"أَصْبَحَتِ الْقَاعِدَةُ وَاضِحَةً بَعْدَ الشَّرْحِ.","ru":"Правило стало ясным после объяснения."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les14, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильное отрицание предложения «الْبَابُ مُغْلَقٌ» (Дверь закрыта):', 'الْبَابُ مُغْلَقٌ',
     '{"options":["لَيْسَ الْبَابُ مُغْلَقًا","لَيْسَ الْبَابُ مُغْلَقٌ","لَيْسَتِ الْبَابُ مُغْلَقًا","لَيْسَ الْبَابَ مُغْلَقًا"],"correct":0}'::jsonb,
     'الْبَابُ — мужского рода, остаётся с даммой, а сказуемое مُغْلَقًا переходит в винительный падеж.', 1, 'published'),
    (v_les14, v_s_ex, 'fill_blank', 'grammar_vocab', '2. Вставьте правильную форму для «Я не встревожен»:', '___ قَلِقًا الْآنَ.',
     '{"options":["لَسْتُ","لَيْسَ","لَيْسَتْ","لَسْنَا"],"correct":0}'::jsonb,
     'Для 1-го лица ед. ч. (أَنَا) используется форма لَسْتُ (с выпадением ي).', 2, 'published'),
    (v_les14, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Как переводится предложение «أَصْبَحَتِ الْقَاعِدَةُ وَاضِحَةً»?', 'أَصْبَحَتِ الْقَاعِدَةُ وَاضِحَةً',
     '{"options":["Правило стало ясным","Правило не ясное","Правило было трудным","Аудитория стала тихой"],"correct":0}'::jsonb,
     'أَصْبَحَتْ — стала, الْقَاعِدَةُ — правило, وَاضِحَةً — ясным.', 3, 'published'),
    (v_les14, v_s_ex, 'reading_comprehension', 'reading', '4. Прочитайте реплику и ответьте: как изменилось чтение учениц по словам устазы Сальмы?', 'لَسْتُنَّ مُبْتَدِئَاتٍ الْآنَ، بَلْ أَصْبَحَتْ قِرَاءَتُكُنَّ طَلِيقَةً.',
     '{"passage_ru":"Вы уже не начинающие, напротив, ваше чтение стало беглым.","options":["Их чтение стало беглым","Они всё ещё начинающие","Им нужно повторить алфавит","Чтение стало медленнее"],"correct":0}'::jsonb,
     'В тексте сказано: أَصْبَحَتْ قِرَاءَتُكُنَّ طَلِيقَةً («ваше чтение стало беглым»).', 4, 'published'),
    (v_les14, v_s_ex, 'translate_sentence', 'writing', '5. Переведите на арабский: «Дело не трудное»', NULL,
     '{"accepted":["لَيْسَ الْأَمْرُ صَعْبًا","ليس الأمر صعبا"],"hint_words":["لَيْسَ","الْأَمْرُ","صَعْبًا"]}'::jsonb,
     'لَيْسَ الْأَمْرُ صَعْبًا.', 5, 'published');

  -- ==========================================================================
  -- УРОК 15 (L3): Глаголы продолжительности (مَا زَالَ / ظَلَّ / صَارَ) и спряжение كَانَ
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c4, 15,
    'Урок 15 · Глаголы продолжительности (مَا زَالَ / ظَلَّ / صَارَ) и спряжение كَانَ (يَكُونُ / كُنْتُ)',
    'الدَّرْسُ الْخَامِسَ عَشَرَ: أَخَوَاتُ كَانَ وَتَصْرِيفُ كَانَ',
    'standard',
    'Освоение глаголов продолжительности и перехода в новое состояние (مَا زَالَ «всё ещё», ظَلَّ «оставался», صَارَ «стал»), а также полного спряжения كَانَ в прошедшем (كُنْتُ) и настоящем (يَكُونُ) времени.',
    22, 'published', 15
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 15
  RETURNING id INTO v_les15;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les15;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les15;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les15;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les15;
  DELETE FROM public.exercises WHERE lesson_id = v_les15;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les15, 'dialog', 'Мужской диалог · Постоянство в учёбе и планы на будущее', 'الْحِوَارُ الْأَوَّلُ: مَا زَالَ الطَّالِبُ مُجْتَهِدًا', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les15, 'dialog', 'Женский диалог · Как трудное становится лёгким', 'الْحِوَارُ الثَّانِي: صَارَ الصَّعْبُ سَهْلًا', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les15, 'vocabulary', 'Словарь урока', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les15, 'grammar', 'Грамматика', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les15, 'exercises', 'Упражнения', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les15, 'final_check', 'Итоговая проверка', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    -- Мужской диалог (6 реплик)
    (v_les15, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَيْنَ كُنْتَ فِي الصَّبَاحِ يَا يَاسِرُ؟ ظَلَّ مَقْعَدُكَ فَارِغًا فِي الْحِصَّةِ الْأُولَى.', 'Где ты был утром, Ясир? Твоё место оставалось пустым на первом занятии.', 1),
    (v_les15, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'كُنْتُ فِي الْمُقَابَلَةِ الطِّبِّيَّةِ مَعَ وَالِدِي، وَالْحَمْدُ لِلَّهِ صَارَ بِخَيْرٍ الْآنَ.', 'Я был на врачебном приёме с отцом, и, хвала Аллаху, ему теперь хорошо.', 2),
    (v_les15, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'شَفَاهُ اللَّهُ! هَلْ مَا زِلْتَ مُوَاظِبًا عَلَى حِفْظِ الْمُفْرَدَاتِ يَوْمِيًّا؟', 'Да исцелит его Аллах! Ты всё ещё регулярно заучиваешь слова каждый день?', 3),
    (v_les15, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'نَعَمْ يَا أُسْتَاذُ، مَا زَالَ حِفْظُ الْكَلِمَاتِ عَادَةً يَوْمِيَّةً عِنْدِي.', 'Да, устаз, заучивание слов всё ещё остаётся моей ежедневной привычкой.', 4),
    (v_les15, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'وَبِفَضْلِ الْمُثَابَرَةِ صَارَ الْحَدِيثُ بِالْعَرَبِيَّةِ أَسْهَلَ، وَسَيَكُونُ يَاسِرُ مُعَلِّمًا نَاجِحًا إِنْ شَاءَ اللَّهُ.', 'И благодаря настойчивости говорить по-арабски стало легче, а Ясир, если пожелает Аллах, будет успешным учителем.', 5),
    (v_les15, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'كُونُوا صَابِرِينَ وَمُخْلِصِينَ، فَالْعِلْمُ يَكُونُ نُورًا لِصَاحِبِهِ.', 'Будьте терпеливыми и искренними, ведь знание становится светом для его обладателя.', 6),
    -- Женский диалог (6 реплик)
    (v_les15, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'مَا شَاءَ اللَّهُ يَا بَنَاتُ، مَا زَالَتِ الْمَكْتَبَةُ مَفْتُوحَةً حَتَّى الْمَسَاءِ.', 'Ма ша Аллах, девочки, библиотека всё ещё открыта до самого вечера.', 7),
    (v_les15, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ، ظَلَّتْ آمِنَةُ مُنْشَغِلَةً بِتَلْخِيصِ الدَّرْسِ طَوَالَ النَّهَارِ.', 'Да, устаза, Амина весь день оставалась занятой конспектированием урока.', 8),
    (v_les15, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'فِي الْأُسْبُوعِ الْمَاضِي كُنْتُ أَجِدُ التَّصْرِيفَ صَعْبًا، وَالْيَوْمَ صَارَ الصَّعْبُ سَهْلًا.', 'На прошлой неделе я находила спряжение трудным, а сегодня трудное стало лёгким.', 9),
    (v_les15, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'أَحْسَنْتِ يَا آمِنَةُ! مَتَى تَكُونُ الْحَلْقَةُ الْقَادِمَةُ لِمُرَاجَعَةِ «كَانَ وَأَخَوَاتِهَا»؟', 'Молодец, Амина! Когда будет следующий кружок для повторения «каана и её сестёр»?', 10),
    (v_les15, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'تَكُونُ الْحَلْقَةُ يَوْمَ الْخَمِيسِ بَعْدَ صَلَاةِ الْعَصْرِ إِنْ شَاءَ اللَّهُ.', 'Кружок будет в четверг после послеполуденной молитвы, ин ша Аллах.', 11),
    (v_les15, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'سَأَكُونُ حَاضِرَةً مُبَكِّرَةً مَعَ دَفْتَرِ النَّحْوِ.', 'Я буду присутствовать пораньше с тетрадью по грамматике.', 12);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مَا زَالَ', 'всё ещё, продолжает быть', 'маа зааля', 'verb', NULL, NULL, 'ز و ل', '«Сестра» كَانَ, выражает непрерывность; ж.р. مَا زَالَتْ; 2-е л. м.р. مَا زِلْتَ; наст. вр. لَا يَزَالُ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('ظَلَّ', 'оставался (днём / долгое время)', 'залля', 'verb', NULL, NULL, 'ظ ل ل', '«Сестра» كَانَ; ж.р. ظَلَّتْ; наст. вр. يَظَلُّ; требует вин. п. от сказуемого', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('صَارَ', 'стал, превратился', 'саара', 'verb', NULL, NULL, 'ص ي ر', '«Сестра» كَانَ, обозначает переход в новое состояние; наст. вр. يَصِيرُ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مُوَاظِبٌ', 'постоянный, регулярный, усердный', 'муваазибун', 'adj', 'm', 'مُوَاظِبُونَ', 'و ظ ب', 'Управляет предлогом عَلَى: مُوَاظِبًا عَلَى حِفْظِ الْمُفْرَدَاتِ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('عَادَةٌ', 'привычка, обычай', '‘аадатун', 'noun', 'f', 'عَادَاتٌ', 'ع و د', 'В вин. п.: عَادَةً يَوْمِيَّةً (ежедневной привычкой)', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مُثَابَرَةٌ', 'настойчивость, упорство', 'мусаабаратун', 'noun', 'f', NULL, 'ث ب ر', 'Масдар III породы: بِفَضْلِ الْمُثَابَرَةِ (благодаря настойчивости)', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('فَارِغٌ', 'пустой, свободный', 'фааригун', 'adj', 'm', 'فَارِغُونَ', 'ف ر غ', 'В вин. п.: فَارِغًا (ظَلَّ مَقْعَدُكَ فَارِغًا — твоё место оставалось пустым)', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مُخْلِصٌ', 'искренний, преданный', 'мухлисун', 'adj', 'm', 'مُخْلِصُونَ', 'خ ل ص', 'Причастие IV породы; мн. ч. в вин. п.: مُخْلِصِينَ (كُونُوا مُخْلِصِينَ)', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les15, w1, true, 1), (v_les15, w2, true, 2), (v_les15, w3, true, 3), (v_les15, w4, true, 4),
    (v_les15, w5, true, 5), (v_les15, w6, true, 6), (v_les15, w7, true, 7), (v_les15, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'مَا زَالَتِ الْمَكْتَبَةُ مَفْتُوحَةً لِلطُّلَّابِ.', 'Библиотека всё ещё открыта для учеников.', 1),
    (w3, 'صَارَ الصَّعْبُ سَهْلًا بِالْمُثَابَرَةِ.', 'Трудное стало лёгким благодаря настойчивости.', 1),
    (w8, 'كُنْ مُخْلِصًا فِي طَلَبِ الْعِلْمِ.', 'Будь искренним в стремлении к знанию.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les15, v_s_gr,
    'Глаголы مَا زَالَ / ظَلَّ / صَارَ и спряжение كَانَ во временах',
    'أَخَوَاتُ كَانَ وَتَصْرِيفُ «كَانَ / يَكُونُ / كُنْ»',
    'К «сёстрам `كَانَ`» относятся также глаголы, передающие **длительность** или **перемену состояния**:\n- **`مَا زَالَ`** (*всё ещё, продолжает быть*): `مَا زَالَتِ الْمَكْتَبَةُ مَفْتُوحَةً`.\n- **`ظَلَّ`** (*оставался [в течение дня / долго]*): `ظَلَّ مَقْعَدُكَ فَارِغًا`.\n- **`صَارَ`** (*стал, превратился*): `صَارَ الصَّعْبُ سَهْلًا`.\n\n**Спряжение `كَانَ` во всех временах сохраняет правило винительного падежа для сказуемого (`خَبَرُ كَانَ`):**\n- **Прошедшее время:** перед личными окончаниями `ـتُ / ـتَ / ـتِ / ـنَا` долгий алиф сокращается и меняется на дамму: **`كُنْتُ`** (*я был*), **`كُنْتَ`** (*ты был*), **`كُنْتِ`** (*ты была*), **`كُنَّا`** (*мы были*).\n- **Настоящее / будущее время (`يَكُونُ`):** `أَكُونُ` (*я буду*), `تَكُونُ` (*ты будешь / она будет*), `يَكُونُ` (*он будет*), `نَكُونُ` (*мы будем*). С приставкой `سَـ`: `سَأَكُونُ حَاضِرَةً` (*Я буду присутствовать*).\n- **Повелительное наклонение:** **`كُنْ`** (*будь!* м.р.), **`كُونِي`** (*будь!* ж.р.), **`كُونُوا`** (*будьте!* мн.ч.): `كُنْ مُخْلِصًا` (*Будь искренним!*).',
    '[{"caption":"Спряжение глагола كَانَ в прошедшем и настоящем времени","headers":["Лицо","Прошедшее время","Настоящее время","Пример со сказуемым в вин. п."],"rows":[["أَنَا","كُنْتُ","أَكُونُ","سَأَكُونُ حَاضِرَةً (Я буду присутствовать)"],["أَنْتَ","كُنْتَ","تَكُونُ","أَيْنَ كُنْتَ؟ / كُنْ مُخْلِصًا!"],["أَنْتِ","كُنْتِ","تَكُونِينَ","كُونِي صَابِرَةً!"],["هُوَ","كَانَ","يَكُونُ","يَكُونُ الْعِلْمُ نُورًا"],["هِيَ","كَانَتْ","تَكُونُ","تَكُونُ الْحَلْقَةُ مُفِيدَةً"],["نَحْنُ","كُنَّا","نَكُونُ","كُنَّا مُجْتَهِدِينَ"]]}]'::jsonb,
    '[{"left":"يَكُونُ يَاسِرُ مُعَلِّمٌ نَاجِحٌ (НЕВЕРНО — в настоящем времени сказуемое с даммой)","right":"يَكُونُ يَاسِرُ مُعَلِّمًا نَاجِحًا (ВЕРНО — يَكُونُ так же ставит сказуемое в вин. п.)","note":"Не только прошедшая форма كَانَ, но и настоящее يَكُونُ и повелительное كُنْ требуют винительного падежа от сказуемого."},{"left":"كَانْتُ فِي الْمَكْتَبَةِ (НЕВЕРНО — алиф не сохраняется)","right":"كُنْتُ فِي الْمَكْتَبَةِ (ВЕРНО — основа كُنْـ перед ـتُ)","note":"В 1-м и 2-м лице прошедшего времени основа كَانَ превращается в كُنْـ: كُنْتُ، كُنْتَ، كُنْتِ، كُنَّا."}]'::jsonb,
    '[{"ar":"مَا زَالَ الطَّالِبُ مُوَاظِبًا عَلَى حِفْظِ الْمُفْرَدَاتِ.","ru":"Ученик всё ещё регулярно заучивает слова."},{"ar":"صَارَ الصَّعْبُ سَهْلًا وَسَيَكُونُ الْمُسْتَقْبَلُ مُشْرِقًا.","ru":"Трудное стало лёгким, и будущее будет светлым."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les15, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильную форму сказуемого после глагола «يَكُونُ»:', 'يَكُونُ الْعِلْمُ ___ لِصَاحِبِهِ.',
     '{"options":["نُورًا","نُورٌ","نُورٍ","النُّورُ"],"correct":0}'::jsonb,
     'Настоящее время يَكُونُ действует так же, как كَانَ: сказуемое стоит в винительном падеже (نُورًا).', 1, 'published'),
    (v_les15, v_s_ex, 'fill_blank', 'grammar_vocab', '2. Вставьте правильную форму глагола «كَانَ» для 1-го лица (Я был в институте):', '___ فِي الْمَعْهَدِ صَبَاحًا.',
     '{"options":["كُنْتُ","كَانَ","كُنْتَ","كَانَتْ"],"correct":0}'::jsonb,
     'Для местоимения أَنَا («я») используется форма كُنْتُ.', 2, 'published'),
    (v_les15, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает предложение «مَا زَالَتِ الْمَكْتَبَةُ مَفْتُوحَةً»?', 'مَا زَالَتِ الْمَكْتَبَةُ مَفْتُوحَةً',
     '{"options":["Библиотека всё ещё открыта","Библиотека уже закрыта","Библиотека была пустой","Библиотека станет большой"],"correct":0}'::jsonb,
     'مَا زَالَتْ — всё ещё (ж.р.), الْمَكْتَبَةُ — библиотека, مَفْتُوحَةً — открыта.', 3, 'published'),
    (v_les15, v_s_ex, 'reading_comprehension', 'reading', '4. Прочитайте фрагмент и ответьте: чем Амина была занята весь день?', 'ظَلَّتْ آمِنَةُ مُنْشَغِلَةً بِتَلْخِيصِ الدَّرْسِ طَوَالَ النَّهَارِ.',
     '{"passage_ru":"Амина весь день оставалась занятой конспектированием урока.","options":["Конспектированием урока","Поиском ключей от аудитории","Подготовкой экзамена","Поездкой в другой город"],"correct":0}'::jsonb,
     'В предложении сказано: بِتَلْخِيصِ الدَّرْسِ («конспектированием урока»).', 4, 'published'),
    (v_les15, v_s_ex, 'translate_sentence', 'writing', '5. Переведите на арабский: «Трудное стало лёгким»', NULL,
     '{"accepted":["صَارَ الصَّعْبُ سَهْلًا","صار الصعب سهلا"],"hint_words":["صَارَ","الصَّعْبُ","سَهْلًا"]}'::jsonb,
     'صَارَ الصَّعْبُ سَهْلًا.', 5, 'published');

  -- ==========================================================================
  -- УРОК 16 (L3 · Книжное чтение): «Знание и мудрость» + Коран 4:17
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c4, 16,
    'Урок 16 · Чтение: «Знание и мудрость: покаяние и стремление к благу»',
    'الدَّرْسُ السَّادِسَ عَشَرَ (قِرَاءَةٌ): الْعِلْمُ وَالْحِكْمَةُ — التَّوْبَةُ وَالسَّعْيُ إِلَى الْخَيْرِ',
    'reading',
    'Связный книжный текст о покаянии, знании и мудрости с закреплением всех правил Главы 4 (كَانَ وَأَخَوَاتُهَا) и грамматическим разбором коранического аята 4:17 «وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا».',
    22, 'published', 16
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'published', sort = 16
  RETURNING id INTO v_les16;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les16;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les16;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les16;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les16;
  DELETE FROM public.exercises WHERE lesson_id = v_les16;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les16;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_nisa17, v_les16, 'lesson', v_les16);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les16, 'dialog', 'Текст для чтения · Знание и мудрость: покаяние и стремление к благу', 'النَّصُّ: الْعِلْمُ وَالْحِكْمَةُ — التَّوْبَةُ وَالسَّعْيُ إِلَى الْخَيْرِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les16, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les16, 'grammar', 'Обобщение Главы 4 и кораническое «وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا»', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les16, 'exercises', 'Понимание текста и письмо', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les16, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les16, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'لَيْسَ الْإِنْسَانُ مَعْصُومًا مِنَ الْخَطَأِ، وَلٰكِنَّ الْمُؤْمِنَ الصَّادِقَ يُسَارِعُ إِلَى التَّوْبَةِ وَالِاسْتِغْفَارِ.', 'Человек не защищён от ошибок, однако искренний верующий спешит к покаянию и испрашиванию прощения.', 1),
    (v_les16, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'إِذَا تَعَلَّمَ الْعَبْدُ دِينَهُ وَرَجَعَ إِلَى رَبِّهِ، أَصْبَحَ قَلْبُهُ مُطْمَئِنًّا وَصَارَ عَمَلُهُ صَالِحًا.', 'Когда раб Аллаха изучает свою религию и возвращается к своему Господу, его сердце становится спокойным, а его деяния становятся праведными.', 2),
    (v_les16, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'وَمَا زَالَ بَابُ التَّوْبَةِ مَفْتُوحًا لِمَنْ نَدِمَ عَلَى ذَنْبِهِ وَعَزَمَ عَلَى إِصْلَاحِ نَفْسِهِ.', 'И врата покаяния всё ещё открыты для того, кто раскаялся в своём грехе и твёрдо решил исправить себя.', 3),
    (v_les16, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'يَقْرَأُ طُلَّابُ الْعِلْمِ قَوْلَ اللَّهِ تَعَالَى فِي سُورَةِ النِّسَاءِ: «وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا».', 'Ищущие знание читают слова Всевышнего Аллаха в суре «Ан-Ниса»: «Ведь Аллах — Знающий, Мудрый».', 4),
    (v_les16, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'فَيَظَلُّ الْمُسْلِمُ حَرِيصًا عَلَى الْعِلْمِ النَّافِعِ وَالْحِكْمَةِ فِي الْقَوْلِ وَالْعَمَلِ.', 'И мусульманин постоянно остаётся стремящимся к полезному знанию и мудрости в слове и деле.', 5),
    (v_les16, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'كُنْ صَادِقًا مَعَ اللَّهِ، وَمُجْتَهِدًا فِي الْخَيْرِ، تَكُنْ حَيَاتُكَ مُبَارَكَةً وَمَلِيئَةً بِالسَّكِينَةِ.', 'Будь искренним с Аллахом и усердным в благе — и твоя жизнь станет благословенной и наполненной покоем.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('تَوْبَةٌ', 'покаяние, возвращение к Аллаху', 'таубатун', 'noun', 'f', NULL, 'ت و ب', 'Масдар от تَابَ — يَتُوبُ; ключевое слово аята 4:17', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('حِكْمَةٌ', 'мудрость', 'хикматун', 'noun', 'f', 'حِكَمٌ', 'ح ك م', 'Однокоренное с حَكِيمٌ (Мудрый)', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('عَلِيمٌ', 'Знающий, Всеведущий', '‘алиимун', 'adj', 'm', 'عُلَمَاءُ', 'ع ل م', 'В аяте 4:17: وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا (первое сказуемое كَانَ в вин. п.)', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('حَكِيمٌ', 'Мудрый', 'хакиимун', 'adj', 'm', 'حُكَمَاءُ', 'ح ك م', 'В аяте 4:17: حَكِيمًا (второе сказуемое كَانَ в вин. п.)', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مَعْصُومٌ', 'защищённый (от ошибок), безгрешный', 'ма‘суумун', 'adj', 'm', 'مَعْصُومُونَ', 'ع ص م', 'Причастие страд. залога: لَيْسَ الْإِنْسَانُ مَعْصُومًا مِنَ الْخَطَأِ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مُطْمَئِنٌّ', 'спокойный, умиротворённый', 'мутмаиннун', 'adj', 'm', 'مُطْمَئِنُّونَ', 'ط م أ ن', 'В вин. п. после أَصْبَحَ: أَصْبَحَ قَلْبُهُ مُطْمَئِنًّا', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('إِصْلَاحٌ', 'исправление, улучшение', 'ислаахун', 'noun', 'm', 'إِصْلَاحَاتٌ', 'ص ل ح', 'Масдар IV породы от أَصْلَحَ: إِصْلَاحُ النَّفْسِ (исправление себя)', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('سَكِينَةٌ', 'покой, душевное умиротворение', 'сакиинатун', 'noun', 'f', NULL, 'س ك ن', 'В тексте: مَلِيئَةً بِالسَّكِينَةِ (наполненной покоем)', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les16, w1, true, 1), (v_les16, w2, true, 2), (v_les16, w3, true, 3), (v_les16, w4, true, 4),
    (v_les16, w5, true, 5), (v_les16, w6, true, 6), (v_les16, w7, true, 7), (v_les16, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'مَا زَالَ بَابُ التَّوْبَةِ مَفْتُوحًا لِكُلِّ عَبْدٍ.', 'Врата покаяния всё ещё открыты для каждого раба.', 1),
    (w6, 'أَصْبَحَ قَلْبُ الْمُؤْمِنِ مُطْمَئِنًّا بِذِكْرِ اللَّهِ.', 'Сердце верующего стало спокойным благодаря поминанию Аллаха.', 1),
    (w8, 'تَكُونُ الْحَيَاةُ مَلِيئَةً بِالسَّكِينَةِ مَعَ الطَّاعَةِ.', 'Жизнь наполняется покоем вместе с покорностью Аллаху.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les16, v_s_gr,
    'Итог Главы 4: разбор «وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا» (Коран 4:17)',
    'خُلَاصَةُ كَانَ وَأَخَوَاتِهَا فِي الْآيَةِ الْكَرِيمَةِ',
    'В завершении аята **4:17** суры **«Ан-Ниса»** (`وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا`) мы видим классический коранический образец работы глагола **`كَانَ`**:\n1. **`كَانَ`** — недостаточный глагол. В отношении качеств Всевышнего Аллаха `كَانَ` в Коране указывает не на «прошедшее, которое закончилось», а на **извечность и постоянство** качества (*Аллах извечно и неизменно Знающий, Мудрый*).\n2. **`اللَّهُ`** — подлежащее (`اسْمُ كَانَ`), стоит в **именительном падеже (`الرَّفْعُ`)** с даммой.\n3. **`عَلِيمًا`** — первое сказуемое (`خَبَرُ كَانَ الْأَوَّلُ`), стоит в **винительном падеже (`النَّصْبُ`)** с танвином-фатхой `ـًا`.\n4. **`حَكِيمًا`** — второе сказуемое (`خَبَرُ كَانَ الثَّانِي`), также в **винительном падеже (`النَّصْبُ`)** с танвином-фатхой `ـًا`.\n\nВ тексте урока собраны все шесть изученных глаголов Главы 4: **`لَيْسَ`**, **`أَصْبَحَ`**, **`صَارَ`**, **`مَا زَالَ`**, **`ظَلَّ` (`يَظَلُّ`)** и **`كَانَ` (`كُنْ` / `تَكُنْ`)**.',
    '[{"caption":"Сводная таблица Главы 4: كَانَ и её «сёстры» в тексте урока","headers":["Глагол","Значение","Пример из текста","Падеж сказуемого"],"rows":[["كَانَ","был / извечно есть","وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا","النَّصْبُ (عَلِيمًا، حَكِيمًا)"],["لَيْسَ","не является","لَيْسَ الْإِنْسَانُ مَعْصُومًا","النَّصْبُ (مَعْصُومًا)"],["أَصْبَحَ","стал","أَصْبَحَ قَلْبُهُ مُطْمَئِنًّا","النَّصْبُ (مُطْمَئِنًّا)"],["صَارَ","стал, превратился","صَارَ عَمَلُهُ صَالِحًا","النَّصْبُ (صَالِحًا)"],["مَا زَالَ","всё ещё","مَا زَالَ بَابُ التَّوْبَةِ مَفْتُوحًا","النَّصْبُ (مَفْتُوحًا)"],["ظَلَّ / يَظَلُّ","остаётся","يَظَلُّ الْمُسْلِمُ حَرِيصًا","النَّصْبُ (حَرِيصًا)"]]}]'::jsonb,
    '[{"left":"اللَّهُ عَلِيمٌ حَكِيمٌ (без كَانَ: дамма + дамма + дамма)","right":"وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا (с كَانَ: дамма + фатха + фатха)","note":"У глагола كَانَ может быть несколько однородных сказуемых подряд, и каждое из них стоит в винительном падеже."}]'::jsonb,
    '[{"ar":"وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا.","ru":"Ведь Аллах — Знающий, Мудрый."},{"ar":"مَا زَالَ بَابُ التَّوْبَةِ مَفْتُوحًا وَأَصْبَحَ قَلْبُهُ مُطْمَئِنًّا.","ru":"Врата покаяния всё ещё открыты, и его сердце стало спокойным."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les16, v_s_ex, 'reading_comprehension', 'reading', '1. Прочитайте фрагмент текста и ответьте: для кого всё ещё открыты врата покаяния?', 'مَا زَالَ بَابُ التَّوْبَةِ مَفْتُوحًا لِمَنْ نَدِمَ عَلَى ذَنْبِهِ وَعَزَمَ عَلَى إِصْلَاحِ نَفْسِهِ.',
     '{"passage_ru":"Врата покаяния всё ещё открыты для того, кто раскаялся в своём грехе и твёрдо решил исправить себя.","options":["Для того, кто раскаялся в грехе и решил исправить себя","Только для тех, кто никогда не ошибался","Только в начале учебного года","Для того, кто откладывает исправление"],"correct":0}'::jsonb,
     'В тексте прямо сказано: لِمَنْ نَدِمَ عَلَى ذَنْبِهِ وَعَزَمَ عَلَى إِصْلَاحِ نَفْسِهِ.', 1, 'published'),
    (v_les16, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Почему в кораническом аяте «وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا» оба слова «عَلِيمًا» и «حَكِيمًا» стоят с танвином-фатхой?', 'وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا',
     '{"options":["Потому что оба слова — сказуемые (خَبَرُ كَانَ) в винительном падеже","Потому что это подлежащие","Потому что перед ними предлог родительного падежа","Потому что это глаголы прошедшего времени"],"correct":0}'::jsonb,
     'اللَّهُ — подлежащее (اسْمُ كَانَ) с даммой, а عَلِيمًا и حَكِيمًا — первое и второе сказуемые (خَبَرُ كَانَ) в винительном падеже.', 2, 'published'),
    (v_les16, v_s_ex, 'fill_blank', 'grammar_vocab', '3. Вставьте правильную форму сказуемого: «Человек не защищён от ошибки»', 'لَيْسَ الْإِنْسَانُ ___ مِنَ الْخَطَأِ.',
     '{"options":["مَعْصُومًا","مَعْصُومٌ","مَعْصُومٍ","الْمَعْصُومُ"],"correct":0}'::jsonb,
     'После لَيْسَ сказуемое стоит в винительном падеже: مَعْصُومًا.', 3, 'published'),
    (v_les16, v_s_ex, 'ar2ru', 'grammar_vocab', '4. Как переводится выражение «أَصْبَحَ قَلْبُهُ مُطْمَئِنًّا»?', 'أَصْبَحَ قَلْبُهُ مُطْمَئِنًّا',
     '{"options":["Его сердце стало спокойным","Его сердце не спокойно","Его сердце было закрытым","Его дело стало трудным"],"correct":0}'::jsonb,
     'أَصْبَحَ — стало, قَلْبُهُ — его сердце, مُطْمَئِنًّا — спокойным (умиротворённым).', 4, 'published'),
    (v_les16, v_s_ex, 'translate_sentence', 'writing', '5. Переведите на арабский: «Врата покаяния всё ещё открыты»', NULL,
     '{"accepted":["مَا زَالَ بَابُ التَّوْبَةِ مَفْتُوحًا","ما زال باب التوبة مفتوحا"],"hint_words":["مَا زَالَ","بَابُ","التَّوْبَةِ","مَفْتُوحًا"]}'::jsonb,
     'مَا زَالَ بَابُ التَّوْبَةِ مَفْتُوحًا.', 5, 'published');

  -- Экзамен Главы 4 (Уровень 3)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000321',
    'chapter', v_l3, v_m32, v_c4,
    'Экзамен после Главы 4 (Уровень 3) · Глагол كَانَ и его «сёстры»',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';
END $$;
