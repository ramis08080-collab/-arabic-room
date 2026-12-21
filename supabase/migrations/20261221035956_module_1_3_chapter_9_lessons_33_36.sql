-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 1 · Модуль 1.3 · Глава 9 (Уроки 33–36)
-- Завершение Уровня 1 (все 36 уроков!):
--   • Урок 33: Времена года, погода, союзы وَ / أَوْ / وَلٰكِنَّ и сура «Али Имран» (3:190)
--   • Урок 34: Посещение больного, мольба «لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ» (Бухари № 3616)
--              и полная таблица всех личных и слитных местоимений
--   • Урок 35: 📜 Большой обзорный книжный рассказ на всех 6 героев Arabic Room
--   • Урок 36: 📜 Выпускной урок Уровня 1 (сура «Аль-Муджадаля», 58:11),
--              Экзамен Главы 9, Экзамен Модуля 1.3 и Выпускной экзамен Уровня 1 (40 вопросов)
-- ============================================================================

DO $$
DECLARE
  v_l1 integer;
  v_m13 integer;
  v_c9 integer;

  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  v_les33 integer;
  v_les34 integer;
  v_les35 integer;
  v_les36 integer;

  v_s_d1 integer;
  v_s_d2 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_imran190 uuid;
  v_src_tahur uuid;
  v_src_mujadala uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer; w9 integer; w10 integer; w11 integer;
BEGIN
  SELECT id INTO v_l1 FROM public.levels WHERE number = 1;
  SELECT id INTO v_m13 FROM public.modules WHERE level_id = v_l1 AND number = 3;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m13, 3,
    'Глава 9 · Погода, здоровье и выпускное обобщение Уровня 1',
    'الْفَصْلُ التَّاسِعُ: الْفُصُولُ وَالصِّحَّةُ وَخِتَامُ الْمُسْتَوَى الْأَوَّلِ',
    'Времена года и природа как знамения Творца, посещение заболевшего товарища и полный свод Уровня 1',
    'published', 9
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 9
  RETURNING id INTO v_c9;

  -- ==========================================================================
  -- УРОК 33 · Времена года и погода за окном (Коран 3:190 · وَلٰكِنَّ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c9, 1,
    'Урок 33 · Времена года, небо и погода за окном',
    'الدَّرْسُ الثَّالِثُ وَالثَّلَاثُونَ: فُصُولُ السَّنَةِ وَحَالَةُ الْجَوِّ',
    'standard',
    'Прогулка устаза Мансура и студентов после занятий: беседа о четырёх временах года, солнце, луне, дожде и аяте суры «Али Имран» (3:190). Союзы وَ (и), أَوْ (или) и противительная частица وَلٰكِنَّ (но).',
    19, 'draft', 33
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'draft', sort = 33
  RETURNING id INTO v_les33;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les33;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les33;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les33;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les33;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les33;
  DELETE FROM public.exercises WHERE lesson_id = v_les33;

  -- Проверенный источник: Коран, сура «Али Имран» (3:190, Shamela aya_id=483)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000133',
    'quran',
    'Сотворение небес и земли и смена ночи и дня — знамения для обладателей разума',
    'إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِأُولِي الْأَلْبَابِ',
    'Воистину, в сотворении небес и земли, а также в смене ночи и дня заключены знамения для обладателей разума.',
    3, 'آل عمران', 'Али Имран (Семейство Имрана)', 190, 190,
    'shamela', 'quran:3:190 (aya_id=483)',
    true, 'verified', now(),
    'Аят 3:190 сверен по мусхафу Хафс в Shamela (aya_id=483). Озвучка — живое чтение шейха Махмуда Халиля аль-Хусари. Соответствует акыде ахлю-с-Сунна валь-Джамаа (размышление над творениями Аллаха укрепляет веру в Господа-Творца).'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_imran190;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_imran190, v_les33, 'lesson', v_les33);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les33, 'dialog', 'Сцена 1 · Прогулка в саду после урока', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les33, 'dialog', 'Сцена 2 · Устаза Сальма и Амина говорят о четырёх временах года', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les33, 'vocabulary', 'Словарь урока (11 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les33, 'grammar', 'Союзы وَ / أَوْ и противительная частица وَلٰكِنَّ (+ винительный падеж!)', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les33, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les33, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les33, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'كَيْفَ الْجَوُّ الْيَوْمَ يَا أُسْتَاذُ؟ السَّمَاءُ صَافِيَةٌ، وَالشَّمْسُ مُشْرِقَةٌ.', 'Какая сегодня погода, устаз? Небо ясное, и солнце сияет.', 'كَيْفَ الْجَوُّ الْيَوْمَ يَا أُسْتَاذُ؟ {br:180} السَّمَاءُ صَافِيَةٌ، وَالشَّمْسُ مُشْرِقَةٌ.', 1),
    (v_les33, v_s_d1, v_mansur, 'b', 'مَنْصُورٌ', 'm', 'الْجَوُّ بَارِدٌ قَلِيلًا فِي هٰذَا الْخَرِيفِ، وَلٰكِنَّ الشَّمْسَ دَافِئَةٌ وَمُرِيحَةٌ.', 'Погода немного прохладная этой осенью, однако солнце тёплое и приятное.', 'الْجَوُّ بَارِدٌ قَلِيلًا فِي هٰذَا الْخَرِيفِ، {br:180} وَلٰكِنَّ الشَّمْسَ دَافِئَةٌ وَمُرِيحَةٌ.', 2),
    (v_les33, v_s_d1, v_tariq,  'c', 'طَارِقٌ',  'm', 'وَفِي اللَّيْلِ يَظْهَرُ الْقَمَرُ فِي السَّمَاءِ! السَّمَاءُ وَالشَّمْسُ وَالْقَمَرُ وَالْمَطَرُ آيَاتٌ عَظِيمَةٌ مِنْ آيَاتِ اللَّهِ.', 'А ночью на небе появляется луна! Небо, солнце, луна и дождь — великие знамения из знамений Аллаха.', 'وَفِي اللَّيْلِ يَظْهَرُ الْقَمَرُ فِي السَّمَاءِ! {br:180} السَّمَاءُ وَالشَّمْسُ وَالْقَمَرُ وَالْمَطَرُ آيَاتٌ عَظِيمَةٌ مِنْ آيَاتِ اللَّهِ.', 3),

    (v_les33, v_s_d2, v_salma,  'a', 'سَلْمَى', 'f', 'فِي السَّنَةِ أَرْبَعَةُ فُصُولٍ يَا آمِنَةُ: هَلْ تُفَضِّلِينَ الصَّيْفَ أَوِ الشِّتَاءَ؟', 'В году четыре времени года, Амина: ты предпочитаешь лето или зиму?', 'فِي السَّنَةِ أَرْبَعَةُ فُصُولٍ يَا آمِنَةُ: {br:180} هَلْ تُفَضِّلِينَ الصَّيْفَ أَوِ الشِّتَاءَ؟', 4),
    (v_les33, v_s_d2, v_amina,  'b', 'آمِنَةُ', 'f', 'الصَّيْفُ حَارٌّ، وَالشِّتَاءُ بَارِدٌ، وَلٰكِنَّ الرَّبِيعَ مُعْتَدِلٌ وَجَمِيلٌ، وَفِيهِ مَطَرٌ نَافِعٌ لِلْأَشْجَارِ.', 'Лето жаркое, а зима холодная, но весна умеренная и красивая, и в ней полезный для деревьев дождь.', 'الصَّيْفُ حَارٌّ، وَالشِّتَاءُ بَارِدٌ، {br:180} وَلٰكِنَّ الرَّبِيعَ مُعْتَدِلٌ وَجَمِيلٌ، وَفِيهِ مَطَرٌ نَافِعٌ لِلْأَشْجَارِ.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('جَوٌّ', 'погода; воздух, атмосфера', 'джаўўун', 'noun', 'm', 'أَجْوَاءٌ', 'ج و و', 'كَيْفَ الْجَوُّ الْيَوْمَ؟ — Какая сегодня погода?', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('شَمْسٌ', 'солнце', 'шамсун', 'noun', 'f', 'ش م س', 'ЖЕНСКИЙ РОД без буквы ة! Поэтому: الشَّمْسُ مُشْرِقَةٌ (солнце сияющее). От него же «солнечные буквы» (الْحُرُوفُ الشَّمْسِيَّةُ)!', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('قَمَرٌ', 'луна, месяц', 'къамарун', 'noun', 'm', 'أَقْمَارٌ', 'ق م ر', 'Мужской род! От него же «лунные буквы» (الْحُرُوفُ الْقَمَرِيَّةُ)!', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('سَمَاءٌ', 'небо', 'сама̄’ун', 'noun', 'f', 'سَمَاوَاتٌ', 'س م و', 'В Коране чаще употребляется в женском роде и во мн. ч. السَّمَاوَاتُ (небеса).', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مَطَرٌ', 'дождь', 'матˤарун', 'noun', 'm', 'أَمْطَارٌ', 'م ط ر', 'مَطَرٌ نَافِعٌ — благодатный, полезный дождь.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('رَبِيعٌ', 'весна', 'рабӣ‘ун', 'noun', 'm', 'ر ب ع', 'فَصْلُ الرَّبِيعِ — весенняя пора.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('صَيْفٌ', 'лето', 'сˤайфун', 'noun', 'm', 'ص ي ف', 'الصَّيْفُ حَارٌّ — лето жаркое.', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('خَرِيفٌ', 'осень', 'харӣфун', 'noun', 'm', 'خ ر ف', 'فِي الْخَرِيفِ — осенью.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('شِتَاءٌ', 'зима', 'шита̄’ун', 'noun', 'm', 'ش ت و', 'الشِّتَاءُ بَارِدٌ — зима холодная.', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مُعْتَدِلٌ', 'умеренный, мягкий (о погоде, воде)', 'му‘тадилюн', 'adj', 'm', 'ع د ل', 'От корня ع-د-ل («равновесие, справедливость»): جَوٌّ مُعْتَدِلٌ — умеренная погода.', 'published') RETURNING id INTO w10;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('لٰكِنَّ', 'но, однако (противительная частица)', 'ля̄кинна', 'particle', 'Со скрытым долгим Алифом после ل и шаддой над ن! Ставит следующее за ней подлежащее в ВИНИТЕЛЬНЫЙ падеж с фатхой: وَلٰكِنَّ الشَّمْسَ مُشْرِقَةٌ.', 'published') RETURNING id INTO w11;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w2, 'الْجَوُّ بَارِدٌ قَلِيلًا، وَلٰكِنَّ الشَّمْسَ دَافِئَةٌ.', 'Погода немного прохладная, но солнце тёплое.', 'الْجَوُّ بَارِدٌ قَلِيلًا، {br:180} وَلٰكِنَّ الشَّمْسَ دَافِئَةٌ.', 1),
    (w6, 'الرَّبِيعُ مُعْتَدِلٌ وَجَمِيلٌ.', 'Весна умеренная и красивая.', 'الرَّبِيعُ مُعْتَدِلٌ وَجَمِيلٌ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les33, w1, true, 'كَيْفَ الْجَوُّ؟ — какая погода?', 1),
    (v_les33, w2, true, 'Женский род без ة: الشَّمْسُ', 2),
    (v_les33, w3, true, 'Мужской род: الْقَمَرُ', 3),
    (v_les33, w4, true, 'Мн. ч. السَّمَاوَاتُ (небеса)', 4),
    (v_les33, w5, true, 'Мн. ч. أَمْطَارٌ (дожди)', 5),
    (v_les33, w6, true, '1. Весна', 6),
    (v_les33, w7, true, '2. Лето (حَارٌّ)', 7),
    (v_les33, w8, true, '3. Осень', 8),
    (v_les33, w9, true, '4. Зима (بَارِدٌ)', 9),
    (v_les33, w10, true, 'Умеренный, мягкий', 10),
    (v_les33, w11, true, 'وَلٰكِنَّ (+ фатха у подлежащего!)', 11);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les33, v_s_gr,
    'Союзы وَ / أَوْ и действие частицы وَلٰكِنَّ («но, однако»)',
    'حُرُوفُ الْعَطْفِ وَ«لٰكِنَّ» مِنْ أَخَوَاتِ «إِنَّ»',
    'Для связывания мыслей в сложные предложения используются три ключевых слова:\n\n1. **وَ** (*и, а*) — соединяет слова и предложения без изменения падежа другого предложения: **الصَّيْفُ حَارٌّ، وَالشِّتَاءُ بَارِدٌ.**\n2. **أَوْ** (*или*) — выбор между однородными словами: **الصَّيْفَ أَوِ الشِّتَاءَ**.\n3. **وَلٰكِنَّ** (*но, однако*) — «сестра» усилительной частицы **إِنَّ** (которую вы часто видите в аятах Корана: **إِنَّ اللَّهَ...**, **إِنَّ الصَّلَاةَ...**)! Как и **إِنَّ**, частица **لٰكِنَّ** ставит **подлежащее** в **винительный падеж с фатхой**, а сказуемое оставляет в именительном падеже с даммой:\n   - **الْجَوُّ بَارِدٌ، وَلٰكِنَّ الشَّمْسَ دَافِئَةٌ.** (*Погода прохладная, однако солнце тёплое.*)\n   - **الصَّيْفُ حَارٌّ، وَلٰكِنَّ الرَّبِيعَ مُعْتَدِلٌ.** (*Лето жаркое, но весна умеренная.*)',
    '[
      {
        "caption": "Сравнение действия لَيْسَ и إِنَّ / لٰكِنَّ на именное предложение",
        "headers": ["Слово-управитель", "Падеж подлежащего", "Падеж сказуемого", "Пример"],
        "rows": [
          ["Обычное предложение", "Дамма (им. п.)", "Танвин дамм (им. п.)", "الرَّبِيعُ مُعْتَدِلٌ."],
          ["С отрицанием لَيْسَ", "Дамма (им. п.)", "Танвин ФАТХ (вин. п.!)", "الشِّتَاءُ لَيْسَ حَارًّا."],
          ["С частицей إِنَّ / وَلٰكِنَّ", "ФАТХА (вин. п.!)", "Танвин дамм (им. п.)", "وَلٰكِنَّ الرَّبِيعَ مُعْتَدِلٌ."]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "الشَّمْسُ (солнце — ЖЕНСКИЙ род без ة: الشَّمْسُ مُشْرِقَةٌ)", "right": "الْقَمَرُ (луна — МУЖСКОЙ род: الْقَمَرُ مُنِيرٌ)", "note": "В арабском языке род небесных светил обратен русскому: «солнце» — она, а «луна» — он!" }
    ]'::jsonb,
    '[
      { "ar": "الصَّيْفُ حَارٌّ، وَالشِّتَاءُ بَارِدٌ، وَلٰكِنَّ الرَّبِيعَ مُعْتَدِلٌ.", "ru": "Лето жаркое, а зима холодная, но весна умеренная." },
      { "ar": "السَّمَاءُ وَالشَّمْسُ وَالْقَمَرُ آيَاتٌ مِنْ آيَاتِ اللَّهِ.", "ru": "Небо, солнце и луна — знамения из знамений Аллаха." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les33, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу устазы Сальмы и Амины: какое время года Амина называет умеренным и красивым?', NULL,
      '{"options": ["Весну (الرَّبِيعَ مُعْتَدِلٌ وَجَمِيلٌ)", "Жаркое лето", "Холодную зиму", "Осень"], "correct": 0}'::jsonb,
      'Амина говорит: وَلٰكِنَّ الرَّبِيعَ مُعْتَدِلٌ وَجَمِيلٌ.', 1, false, 'published', 1),
    (v_les33, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Какую огласовку получает подлежащее сразу после противительной частицы «وَلٰكِنَّ»?', NULL,
      '{"options": ["Фатху винительного падежа: وَلٰكِنَّ الرَّبِيعَ مُعْتَدِلٌ", "Дамму: وَلٰكِنَّ الرَّبِيعُ", "Кясру: وَلٰكِنَّ الرَّبِيعِ", "Сукун"], "correct": 0}'::jsonb,
      'لٰكِنَّ (из группы «сестёр إِنَّ») ставит подлежащее в винительный падеж с фатхой!', 2, false, 'published', 2),
    (v_les33, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Какого грамматического рода слово «الشَّمْسُ» (солнце) в арабском языке?', 'الشَّمْسُ',
      '{"options": ["Женского рода (الشَّمْسُ مُشْرِقَةٌ وَدَافِئَةٌ)", "Мужского рода", "Среднего рода", "Двойственного числа"], "correct": 0}'::jsonb,
      'الشَّمْسُ — слово женского рода без ة (в отличие от الْقَمَرُ — мужского рода).', 1, false, 'published', 3),
    (v_les33, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'الصَّيْفُ حَارٌّ، وَالشِّتَاءُ بَارِدٌ، وَلٰكِنَّ الرَّبِيعَ مُعْتَدِلٌ.',
      '{"tts_text": "الصَّيْفُ حَارٌّ، وَالشِّتَاءُ بَارِدٌ، وَلٰكِنَّ الرَّبِيعَ مُعْتَدِلٌ.", "options": ["الصَّيْفُ حَارٌّ، وَالشِّتَاءُ بَارِدٌ، وَلٰكِنَّ الرَّبِيعَ مُعْتَدِلٌ.", "كَيْفَ الْجَوُّ الْيَوْمَ؟", "فِي اللَّيْلِ يَظْهَرُ الْقَمَرُ فِي السَّمَاءِ.", "فِي السَّنَةِ أَرْبَعَةُ فُصُولٍ."], "correct": 0}'::jsonb,
      'Прозвучало: الصَّيْفُ حَارٌّ، وَالشِّتَاءُ بَارِدٌ، وَلٰكِنَّ الرَّبِيعَ مُعْتَدِلٌ.', 1, false, 'published', 4),
    (v_les33, v_s_ex, 'grammar_vocab', 'fill_blank', 'Поставьте слово «солнце» в правильный падеж после وَلٰكِنَّ: «الْجَوُّ بَارِدٌ، وَلٰكِنَّ ___ دَافِئَةٌ.»', 'الْجَوُّ بَارِدٌ، وَلٰكِنَّ ___ دَافِئَةٌ.',
      '{"options": ["الشَّمْسَ", "الشَّمْسُ", "الشَّمْسِ", "شَمْسٌ"], "correct": 0}'::jsonb,
      'После وَلٰكِنَّ подлежащее принимает фатху: وَلٰكِنَّ الشَّمْسَ دَافِئَةٌ.', 2, false, 'published', 5),
    (v_les33, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Погода прохладная, но солнце тёплое»:', NULL,
      '{"target_tokens": ["الْجَوُّ", "بَارِدٌ،", "وَلٰكِنَّ", "الشَّمْسَ", "دَافِئَةٌ."], "distractors": ["الشَّمْسُ", "دَافِئٌ"]}'::jsonb,
      'الْجَوُّ بَارِدٌ، وَلٰكِنَّ الشَّمْسَ دَافِئَةٌ.', 2, false, 'published', 6),
    (v_les33, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте четыре времени года и явления природы:', NULL,
      '{"pairs": [{"left": "رَبِيعٌ · صَيْفٌ", "right": "весна · лето"}, {"left": "خَرِيفٌ · شِتَاءٌ", "right": "осень · зима"}, {"left": "شَمْسٌ · قَمَرٌ", "right": "солнце · луна"}, {"left": "سَمَاءٌ · مَطَرٌ", "right": "небо · дождь"}]}'::jsonb,
      'Великолепно!', 1, false, 'published', 7),
    (v_les33, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Лето жаркое, а зима холодная»', NULL,
      '{"accepted": ["الصَّيْفُ حَارٌّ وَالشِّتَاءُ بَارِدٌ", "الصيف حار والشتاء بارد", "الصَّيْفُ حَارٌّ، وَالشِّتَاءُ بَارِدٌ."], "hint_words": ["الصَّيْفُ", "حَارٌّ", "وَالشِّتَاءُ", "بَارِدٌ"]}'::jsonb,
      'الصَّيْفُ حَارٌّ، وَالشِّتَاءُ بَارِدٌ.', 2, false, 'published', 8);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les33;

  -- ==========================================================================
  -- УРОК 34 · Посещение заболевшего товарища (Бухари № 3616 · Все местоимения)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c9, 2,
    'Урок 34 · Посещение заболевшего товарища и мольба об исцелении',
    'الدَّرْسُ الرَّابِعُ وَالثَّلَاثُونَ: عِيَادَةُ الْمَرِيضِ وَالدُّعَاءُ بِالشِّفَاءِ',
    'standard',
    'Тарик простудился и остался дома; Ясир и устаз Мансур навещают его и произносят пророческие слова «لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ» (Сахих аль-Бухари № 3616). Полная сводная система всех личных и слитных местоимений.',
    19, 'draft', 34
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'draft', sort = 34
  RETURNING id INTO v_les34;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les34;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les34;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les34;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les34;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les34;
  DELETE FROM public.exercises WHERE lesson_id = v_les34;

  -- Проверенный источник: Сахих аль-Бухари № 3616 / № 5656 (Shamela book_id=1681, page=5537)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, graded_by_scholar,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000134',
    'hadith',
    'Слова утешения и благой вести при посещении больного',
    'لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ',
    'Не беда! Очищение (от грехов), если пожелает Аллах.',
    'Сахих аль-Бухари',
    '№ 3616 и № 5656 (Книга больных, гл. 10)',
    'sahih',
    'Имам аль-Бухари',
    'shamela',
    'shamela:book_id=1681,page=5537; page=8462',
    true, 'verified', now(),
    'Достоверный хадис Ибн Аббаса (да будет доволен ими обоими Аллах) по изданию ас-Султанийя «Сахих аль-Бухари» (4/202 и 7/117, book_id=1681, page=5537). Соответствует акыде ахлю-с-Сунна валь-Джамаа (терпение верующего при болезни искупает грехи с дозволения Аллаха).'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_tahur;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_tahur, v_les34, 'lesson', v_les34);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les34, 'dialog', 'Сцена 1 · Ясир и устаз Мансур навещают заболевшего Тарика', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les34, 'dialog', 'Сцена 2 · Амина навещает Марьям и приносит мёд', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les34, 'vocabulary', 'Словарь урока (10 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les34, 'grammar', 'Полная таблица всех личных и слитных местоимений Уровня 1', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les34, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les34, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les34, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'السَّلَامُ عَلَيْكُمْ يَا طَارِقُ! لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ. كَيْفَ صِحَّتُكَ الْيَوْمَ؟', 'Мир вам, Тарик! Не беда, очищение, иншаАллах. Как твоё здоровье сегодня?', 'السَّلَامُ عَلَيْكُمْ يَا طَارِقُ! {br:180} لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ. {br:180} كَيْفَ صِحَّتُكَ الْيَوْمَ؟', 1),
    (v_les34, v_s_d1, v_tariq,  'b', 'طَارِقٌ',  'm', 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ! أَنَا مَرِيضٌ قَلِيلًا وَأَشْعُرُ بِضَعْفٍ، وَلٰكِنَّ حَالِي أَفْضَلُ الْآنَ بَعْدَ الدَّوَاءِ وَالرَّاحَةِ.', 'И вам мир и милость Аллаха! Я немного болен и чувствую слабость, однако моё состояние сейчас лучше после лекарства и отдыха.', 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ! {br:180} {ph:ˈʔa.na|أَنَا} مَرِيضٌ قَلِيلًا وَأَشْعُرُ بِضَعْفٍ، {br:180} وَلٰكِنَّ حَالِي أَفْضَلُ الْآنَ بَعْدَ الدَّوَاءِ وَالرَّاحَةِ.', 2),
    (v_les34, v_s_d1, v_yasir,  'c', 'يَاسِرٌ',  'm', 'عِيَادَةُ الْمَرِيضِ حَقٌّ عَلَيْنَا يَا أَخِي! نَسْأَلُ اللَّهَ الْعَظِيمَ لَكَ الشِّفَاءَ وَالْعَافِيَةَ.', 'Навещание больного — наша обязанность перед тобой, брат мой! Мы просим Великого Аллаха даровать тебе исцеление и здравие.', 'عِيَادَةُ الْمَرِيضِ حَقٌّ عَلَيْنَا يَا أَخِي! {br:180} نَسْأَلُ اللَّهَ الْعَظِيمَ لَكَ الشِّفَاءَ وَالْعَافِيَةَ.', 3),
    (v_les34, v_s_d1, v_tariq,  'b', 'طَارِقٌ',  'm', 'جَزَاكُمُ اللَّهُ خَيْرًا عَلَى زِيَارَتِكُمْ وَدُعَائِكُمُ الطَّيِّبِ!', 'Да воздаст вам Аллах благом за ваш визит и вашу добрую мольбу!', 'جَزَاكُمُ اللَّهُ خَيْرًا عَلَى زِيَارَتِكُمْ وَدُعَائِكُمُ الطَّيِّبِ!', 4),

    (v_les34, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'لَا بَأْسَ عَلَيْكِ يَا مَرْيَمُ، طَهُورٌ إِنْ شَاءَ اللَّهُ! أَحْضَرْتُ لَكِ عَسَلًا طَبِيعِيًّا وَشَايًا دَافِئًا.', 'Не беда, Марьям, очищение, иншаАллах! Я принесла тебе натуральный мёд и тёплый чай.', 'لَا بَأْسَ عَلَيْكِ يَا مَرْيَمُ، طَهُورٌ إِنْ شَاءَ اللَّهُ! {br:180} أَحْضَرْتُ لَكِ عَسَلًا طَبِيعِيًّا وَشَايًا دَافِئًا.', 5),
    (v_les34, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'شُكْرًا يَا صَدِيقَتِي! أَنَا الْآنَ بِعَافِيَةٍ، وَسَأَرْجِعُ إِلَى الدَّرْسِ غَدًا قَوِيَّةً وَنَشِيطَةً إِنْ شَاءَ اللَّهُ.', 'Спасибо, моя подруга! Я сейчас уже в здравии и завтра вернусь на урок окрепшей и бодрой, если пожелает Аллах.', 'شُكْرًا يَا صَدِيقَتِي! {br:160} {ph:ˈʔa.na|أَنَا} الْآنَ بِعَافِيَةٍ، {br:180} وَسَأَرْجِعُ إِلَى الدَّرْسِ غَدًا قَوِيَّةً وَنَشِيطَةً إِنْ شَاءَ اللَّهُ.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مَرِيضٌ', 'больной, заболевший', 'марӣдˤун', 'adj', 'm', 'مَرْضَى', 'م ر ض', 'Женский род: مَرِيضَةٌ.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('دَوَاءٌ', 'лекарство, целебное средство', 'даўа̄’ун', 'noun', 'm', 'أَدْوِيَةٌ', 'د و ي', 'دَوَاءٌ نَافِعٌ — полезное лекарство.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('عِيَادَةٌ', 'посещение больного; врачебный кабинет, клиника', '‘ийа̄датун', 'noun', 'f', 'ع و د', 'В Сунне: عِيَادَةُ الْمَرِيضِ — навещание заболевшего брата или сестры по вере.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('شِفَاءٌ', 'исцеление, выздоровление', 'шифа̄’ун', 'noun', 'm', 'ش ف ي', 'الشَّافِي — Исцеляющий (Аллах).', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('رَاحَةٌ', 'отдых, покой', 'ра̄х̣атун', 'noun', 'f', 'ر و ح', 'Однокоренное с изученным словом مُرِيحٌ (уютный, удобный).', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('قَوِيٌّ', 'сильный, крепкий', 'къаўиййун', 'adj', 'm', 'أَقْوِيَاءُ', 'ق و ي', 'С шаддой над ي; женский род: قَوِيَّةٌ.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('ضَعِيفٌ', 'слабый', 'дˤа‘ӣфун', 'adj', 'm', 'ضُعَفَاءُ', 'ض ع ف', 'Антоним слова قَوِيٌّ; женский род: ضَعِيفَةٌ.', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('عَافِيَةٌ', 'здравие, благополучие, избавление от недугов', '‘а̄фийатун', 'noun', 'f', 'ع ف و', 'الشِّفَاءُ وَالْعَافِيَةُ — исцеление и полное здравие.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('دُعَاءٌ', 'мольба, обращение к Аллаху (дуа)', 'ду‘а̄’ун', 'noun', 'm', 'أَدْعِيَةٌ', 'د ع و', 'دُعَاءٌ طَيِّبٌ — добрая мольба.', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('إِنْ شَاءَ اللَّهُ', 'если пожелает Аллах (иншаАллах)', 'ин ша̄’а Лла̄hу', 'phrase', 'ش ي أ', 'Произносится при любом намерении или надежде на будущее; пишется в ТРИ отдельных слова: إِنْ + شَاءَ + اللَّهُ!', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w3, 'عِيَادَةُ الْمَرِيضِ مِنَ الْآدَابِ الْإِسْلَامِيَّةِ.', 'Посещение больного — часть исламской благовоспитанности.', 'عِيَادَةُ الْمَرِيضِ مِنَ الْآدَابِ الْإِسْلَامِيَّةِ.', 1),
    (w10, 'لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ.', 'Не беда, очищение, если пожелает Аллах.', 'لَا بَأْسَ، {br:160} طَهُورٌ إِنْ شَاءَ اللَّهُ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les34, w1, true, 'Мн. ч. مَرْضَى (больные)', 1),
    (v_les34, w2, true, 'Мн. ч. أَدْوِيَةٌ (лекарства)', 2),
    (v_les34, w3, true, 'عِيَادَةُ الْمَرِيضِ — визит к больному', 3),
    (v_les34, w4, true, 'Исцеление от Аллаха', 4),
    (v_les34, w5, true, 'Отдых и покой', 5),
    (v_les34, w6, true, 'Антоним: ضَعِيفٌ', 6),
    (v_les34, w7, true, 'Антоним: قَوِيٌّ', 7),
    (v_les34, w8, true, 'Здравие и благополучие', 8),
    (v_les34, w9, true, 'Мн. ч. أَدْعِيَةٌ (мольбы)', 9),
    (v_les34, w10, true, 'Пишется раздельно: إِنْ شَاءَ اللَّهُ!', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les34, v_s_gr,
    'Полный свод всех личных и слитных местоимений Уровня 1',
    'جَدْوَلُ الضَّمَائِرِ الْمُنْفَصِلَةِ وَالْمُتَّصِلَةِ',
    'В течение трёх модулей Уровня 1 вы шаг за шагом освоили всю базовую систему арабских местоимений — теперь сведём их в единую эталонную таблицу, где каждому **раздельному местоимению** соответствует его **слитная притяжательная/предложная пара**!\n\n**Орфографическое правило, о котором важно помнить**: выражение **إِنْ شَاءَ اللَّهُ** всегда пишется в **три отдельных слова** (**إِنْ** — *«если»* + **شَاءَ** — *«пожелал»* + **اللَّهُ** — *«Аллах»*), никогда не сливайте `إن` и `شاء` в одно слово!',
    '[
      {
        "caption": "Единая система раздельных и слитных местоимений",
        "headers": ["Значение", "Раздельное", "Слитное", "Со словом بَيْتٌ", "С предлогом لِـ"],
        "rows": [
          ["Я (1 л. ед.)", "أَنَا", "ـِي", "بَيْتِي (мой дом)", "لِي (мне / у меня)"],
          ["Ты, муж. (2 л. м.р.)", "أَنْتَ", "ـكَ", "بَيْتُكَ (твой дом)", "لَكَ (тебе)"],
          ["Ты, жен. (2 л. ж.р.)", "أَنْتِ", "ـكِ", "بَيْتُكِ (твой дом)", "لَكِ (тебе)"],
          ["Он (3 л. м.р.)", "هُوَ", "ـهُ (ـهِ)", "بَيْتُهُ / فِي بَيْتِهِ", "لَهُ (ему)"],
          ["Она (3 л. ж.р.)", "هِيَ", "ـهَا", "بَيْتُهَا (её дом)", "لَهَا (ей)"],
          ["Мы (1 л. мн.)", "نَحْنُ", "ـنَا", "بَيْتُنَا (наш дом)", "لَنَا (нам / у нас)"],
          ["Вы (2 л. мн.)", "أَنْتُمْ", "ـكُمْ", "بَيْتُكُمْ (ваш дом)", "لَكُمْ (вам)"],
          ["Они (3 л. мн.)", "هُمْ", "ـهُمْ (ـهِمْ)", "بَيْتُهُمْ / فِي بَيْتِهِمْ", "لَهُمْ (им)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "НЕВЕРНО: إِنْشَاءَ اللَّهُ (слитно — меняет корень на «строительство/сочинение»!)", "right": "ВЕРНО: إِنْ شَاءَ اللَّهُ (в три отдельных слова: «если пожелает Аллах»)", "note": "Раздельное написание إِنْ + شَاءَ бережёт правильный смысл поминания воли Всевышнего." }
    ]'::jsonb,
    '[
      { "ar": "لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ!", "ru": "Не беда, очищение, если пожелает Аллах!" },
      { "ar": "جَزَاكُمُ اللَّهُ خَيْرًا عَلَى زِيَارَتِكُمْ وَدُعَائِكُمْ.", "ru": "Да воздаст вам Аллах благом за ваше посещение и вашу мольбу." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les34, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу: что принесла Амина заболевшей подруге Марьям?', NULL,
      '{"options": ["Натуральный мёд и тёплый чай (عَسَلًا طَبِيعِيًّا وَشَايًا دَافِئًا)", "Холодное молоко", "Два словаря", "Хлеб и рис"], "correct": 0}'::jsonb,
      'Амина говорит: أَحْضَرْتُ لَكِ عَسَلًا طَبِيعِيًّا وَشَايًا دَافِئًا.', 1, false, 'published', 1),
    (v_les34, v_s_ex, 'grammar_vocab', 'ar2ru', 'Что произносит мусульманин по Сунне, навещая больного («لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ»)?', 'لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ',
      '{"options": ["Не беда! Очищение (от грехов), если пожелает Аллах", "Добро пожаловать на урок", "Почём это лекарство?", "Счастливого пути"], "correct": 0}'::jsonb,
      'Пророческие слова утешения из «Сахиха» аль-Бухари (№ 3616).', 1, false, 'published', 2),
    (v_les34, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Выберите ЕДИНСТВЕННО правильное арабское написание выражения «если пожелает Аллах»:', NULL,
      '{"options": ["إِنْ شَاءَ اللَّهُ (в три отдельных слова)", "إِنْشَاءَ اللَّهُ (слитно)", "إِن شَا اللَّه", "أَنْ شَاءَ اللَّهُ"], "correct": 0}'::jsonb,
      'Условная частица إِنْ («если») и глагол شَاءَ («пожелал») всегда пишутся раздельно!', 1, false, 'published', 3),
    (v_les34, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'نَسْأَلُ اللَّهَ الْعَظِيمَ لَكَ الشِّفَاءَ وَالْعَافِيَةَ.',
      '{"tts_text": "نَسْأَلُ اللَّهَ الْعَظِيمَ لَكَ الشِّفَاءَ وَالْعَافِيَةَ.", "options": ["نَسْأَلُ اللَّهَ الْعَظِيمَ لَكَ الشِّفَاءَ وَالْعَافِيَةَ.", "لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ.", "كَيْفَ صِحَّتُكَ الْيَوْمَ؟", "حَالِي أَفْضَلُ الْآنَ بَعْدَ الدَّوَاءِ وَالرَّاحَةِ."], "correct": 0}'::jsonb,
      'Прозвучало: نَسْأَلُ اللَّهَ الْعَظِيمَ لَكَ الشِّفَاءَ وَالْعَافِيَةَ.', 1, false, 'published', 4),
    (v_les34, v_s_ex, 'grammar_vocab', 'fill_blank', 'Поблагодарите ГРУППУ друзей («ваш визит»): «جَزَاكُمُ اللَّهُ خَيْرًا عَلَى ___!»', 'جَزَاكُمُ اللَّهُ خَيْرًا عَلَى ___!',
      '{"options": ["زِيَارَتِكُمْ", "زِيَارَتِي", "زِيَارَتِهَا", "زِيَارَةٌ"], "correct": 0}'::jsonb,
      'Слитное местоимение 2-го лица мн. числа («ваш») — ـكُمْ: عَلَى زِيَارَتِكُمْ.', 2, false, 'published', 5),
    (v_les34, v_s_ex, 'writing', 'build_sentence', 'Соберите пророческие слова при посещении больного:', NULL,
      '{"target_tokens": ["لَا", "بَأْسَ،", "طَهُورٌ", "إِنْ", "شَاءَ", "اللَّهُ."], "distractors": ["مَرِيضٌ", "بِكَمْ"]}'::jsonb,
      'لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ.', 2, false, 'published', 6),
    (v_les34, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте слова по теме «Здоровье и исцеление»:', NULL,
      '{"pairs": [{"left": "مَرِيضٌ · دَوَاءٌ", "right": "больной · лекарство"}, {"left": "شِفَاءٌ · عَافِيَةٌ", "right": "исцеление · здравие"}, {"left": "قَوِيٌّ ↔ ضَعِيفٌ", "right": "сильный ↔ слабый"}, {"left": "عِيَادَةُ الْمَرِيضِ", "right": "посещение больного"}]}'::jsonb,
      'Безупречно!', 1, false, 'published', 7),
    (v_les34, v_s_ex, 'writing', 'translate_sentence', 'Запишите по-арабски: «Не беда, очищение, если пожелает Аллах»', NULL,
      '{"accepted": ["لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ", "لا بأس طهور إن شاء الله", "لا باس طهور ان شاء الله", "لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ."], "hint_words": ["لَا", "بَأْسَ،", "طَهُورٌ", "إِنْ", "شَاءَ", "اللَّهُ"]}'::jsonb,
      'لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ.', 2, false, 'published', 8);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les34;

  -- ==========================================================================
  -- УРОК 35 · 📜 Большой обзорный рассказ Уровня 1 (Все 6 героев Arabic Room)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c9, 3,
    'Урок 35 · Большой обзорный рассказ Уровня 1: «Наш путь к арабскому языку»',
    'الدَّرْسُ الْخَامِسُ وَالثَّلَاثُونَ: رِحْلَتُنَا مَعَ اللُّغَةِ الْعَرَبِيَّةِ',
    'reading',
    'Большой книжный рассказ из 8 предложений (~125 слов), объединяющий всех шестерых героев Arabic Room и темы всех трёх модулей Уровня 1, плюс архитектурная сводная карта грамматики перед выпускным уроком.',
    22, 'published', 35
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'published', sort = 35
  RETURNING id INTO v_les35;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les35;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les35;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les35;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les35;
  DELETE FROM public.exercises WHERE lesson_id = v_les35;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les35, 'text', 'Наш путь к арабскому языку (Большой обзорный текст)', 'قِصَّةُ الْأَصْدِقَاءِ فِي مَرْكَزِ اللُّغَةِ الْعَرَبِيَّةِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les35, 'vocabulary', 'Словарь урока (8 новых слов)', 'الْمُفْرَدَاتُ', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les35, 'grammar', 'Архитектурная карта всей грамматики Уровня 1', 'خَرِيطَةُ قَوَاعِدِ الْمُسْتَوَى الْأَوَّلِ', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les35, 'exercises', 'Комплексная тренировка по всем 3 модулям', 'التَّدْرِيبَاتُ الشَّامِلَةُ', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les35, 'final_check', 'Итоговая проверка Урока 35', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les35, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'بَدَأَتْ رِحْلَتُنَا مَعَ اللُّغَةِ الْعَرَبِيَّةِ فِي صَبَاحٍ جَمِيلٍ مِنْ فَصْلِ الْخَرِيفِ فِي مَرْكَزِ الْعِلْمِ النَّافِعِ.', 'Наш путь изучения арабского языка начался в одно прекрасное осеннее утро в центре полезного знания.', 'بَدَأَتْ رِحْلَتُنَا مَعَ اللُّغَةِ الْعَرَبِيَّةِ فِي صَبَاحٍ جَمِيلٍ مِنْ فَصْلِ الْخَرِيفِ {br:180} فِي مَرْكَزِ الْعِلْمِ النَّافِعِ.', 1),
    (v_les35, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'فِي قَاعَةِ الدَّرْسِ الْوَاسِعَةِ التَقَى يَاسِرٌ بِزَمِيلِهِ طَارِقٍ وَبِالْأُسْتَاذِ مَنْصُورٍ، وَفِي قَاعَةِ الطَّالِبَاتِ التَقَتْ مَرْيَمُ بِصَدِيقَتِهَا آمِنَةَ وَبِالْأُسْتَاذَةِ سَلْمَى.', 'В просторной учебной аудитории Ясир встретился со своим однокурсником Тариком и устазом Мансуром, а в зале студенток Марьям познакомилась со своей подругой Аминой и устазой Сальмой.', 'فِي قَاعَةِ الدَّرْسِ الْوَاسِعَةِ التَقَى يَاسِرٌ بِزَمِيلِهِ طَارِقٍ وَبِالْأُسْتَاذِ مَنْصُورٍ، {br:180} وَفِي قَاعَةِ الطَّالِبَاتِ التَقَتْ مَرْيَمُ بِصَدِيقَتِهَا آمِنَةَ وَبِالْأُسْتَاذَةِ سَلْمَى.', 2),
    (v_les35, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'الْجَمِيعُ مِنْ بُلْدَانٍ وَمُدُنٍ مُخْتَلِفَةٍ، وَلٰكِنَّ هَدَفَهُمْ وَاحِدٌ: فَهْمُ الْقُرْآنِ الْكَرِيمِ وَالسُّنَّةِ النَّبَوِيَّةِ بِلِسَانٍ عَرَبِيٍّ مُبِينٍ.', 'Все они из разных стран и городов, однако цель у них одна: понимание Благородного Корана и пророческой Сунны на ясном арабском языке.', 'الْجَمِيعُ مِنْ بُلْدَانٍ وَمُدُنٍ مُخْتَلِفَةٍ، {br:180} وَلٰكِنَّ هَدَفَهُمْ وَاحِدٌ: {br:160} فَهْمُ الْقُرْآنِ الْكَرِيمِ وَالسُّنَّةِ النَّبَوِيَّةِ بِلِسَانٍ عَرَبِيٍّ مُبِينٍ.', 3),
    (v_les35, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'فِي كُلِّ يَوْمٍ مِنَ الْأَيَّامِ السَّبْعَةِ يُحَافِظُ الطُّلَّابُ وَالطَّالِبَاتُ عَلَى الطَّهَارَةِ وَالصَّلَوَاتِ الْخَمْسِ فِي أَوْقَاتِهَا.', 'В каждый из семи дней недели студенты и студентки бережно соблюдают чистоту и пять обязательных молитв в их установленные времена.', 'فِي كُلِّ يَوْمٍ مِنَ الْأَيَّامِ السَّبْعَةِ {br:160} يُحَافِظُ الطُّلَّابُ وَالطَّالِبَاتُ عَلَى الطَّهَارَةِ وَالصَّلَوَاتِ الْخَمْسِ فِي أَوْقَاتِهَا.', 4),
    (v_les35, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'قَبْلَ الدَّرْسِ يَقْرَؤُونَ الْمُفْرَدَاتِ الْجَدِيدَةَ فِي الْمَكْتَبَةِ، وَعَلَى مَكَاتِبِهِمْ دَفْتَرَانِ وَمُعْجَمٌ وَأَقْلَامٌ مُرَتَّبَةٌ.', 'Перед уроком они читают новые слова в библиотеке, а на их партах лежат две тетради, словарь и аккуратно сложенные ручки.', 'قَبْلَ الدَّرْسِ يَقْرَؤُونَ الْمُفْرَدَاتِ الْجَدِيدَةَ فِي الْمَكْتَبَةِ، {br:180} وَعَلَى مَكَاتِبِهِمْ دَفْتَرَانِ وَمُعْجَمٌ وَأَقْلَامٌ مُرَتَّبَةٌ.', 5),
    (v_les35, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'وَفِي الْبَيْتِ يُكْرِمُونَ الْوَالِدَيْنِ وَالضُّيُوفَ وَالْجِيرَانَ بِقَوْلٍ كَرِيمٍ وَطَعَامٍ حَلَالٍ طَيِّبٍ.', 'А дома они оказывают почёт родителям, гостям и соседям благородным словом и дозволенным благим угощением.', 'وَفِي الْبَيْتِ يُكْرِمُونَ الْوَالِدَيْنِ وَالضُّيُوفَ وَالْجِيرَانَ {br:180} بِقَوْلٍ كَرِيمٍ وَطَعَامٍ حَلَالٍ طَيِّبٍ.', 6),
    (v_les35, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'التَّعَاوُنُ بَيْنَ الزُّمَلَاءِ وَعِيَادَةُ الْمَرِيضِ وَالدُّعَاءُ بِالشِّفَاءِ مِنْ أَجْمَلِ ثِمَارِ الْأُخُوَّةِ الْإِسْلَامِيَّةِ.', 'Взаимопомощь между однокурсниками, навещание больного и мольба об исцелении — из прекраснейших плодов исламского братства.', 'التَّعَاوُنُ بَيْنَ الزُّمَلَاءِ وَعِيَادَةُ الْمَرِيضِ وَالدُّعَاءُ بِالشِّفَاءِ {br:180} مِنْ أَجْمَلِ ثِمَارِ الْأُخُوَّةِ الْإِسْلَامِيَّةِ.', 7),
    (v_les35, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'الْآنَ نَحْنُ فِي نِهَايَةِ الْمُسْتَوَى الْأَوَّلِ: الطَّرِيقُ لَيْسَ صَعْبًا، وَنَحْنُ مُسْتَعِدُّونَ لِلنَّجَاحِ فِي الِاخْتِبَارِ الشَّامِلِ إِنْ شَاءَ اللَّهُ!', 'Сейчас мы подошли к завершению Первого уровня: путь не труден, и мы готовы к успеху на итоговом экзамене, если пожелает Аллах!', 'الْآنَ نَحْنُ فِي نِهَايَةِ الْمُسْتَوَى الْأَوَّلِ: {br:180} الطَّرِيقُ لَيْسَ صَعْبًا، وَنَحْنُ مُسْتَعِدُّونَ لِلنَّجَاحِ فِي الِاخْتِبَارِ الشَّامِلِ إِنْ شَاءَ اللَّهُ!', 8);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('قِصَّةٌ', 'история, рассказ, повествование', 'къисˤсˤатун', 'noun', 'f', 'قِصَصٌ', 'ق ص ص', 'قِصَّةٌ مُفِيدَةٌ — поучительный рассказ.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('رِحْلَةٌ', 'путешествие, путь (в т.ч. путь поиска знаний)', 'рих̣лятун', 'noun', 'f', 'رِحَلَاتٌ', 'ر ح ل', 'رِحْلَةُ طَلَبِ الْعِلْمِ — путь требования знаний.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('هَدَفٌ', 'цель', 'hадафун', 'noun', 'm', 'أَهْدَافٌ', 'ه د ف', 'هَدَفُنَا وَاحِدٌ — наша цель едина.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('فَهْمٌ', 'понимание', 'фаhмун', 'noun', 'm', 'ف ه م', 'فَهْمُ الْقُرْآنِ الْكَرِيمِ — понимание Благородного Корана.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('تَعَاوُنٌ', 'взаимопомощь, сотрудничество', 'та‘а̄ўунун', 'noun', 'm', 'ع و ن', 'От корня ع-و-ن («помощь, поддержка»).', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('نَجَاحٌ', 'успех, преуспеяние', 'наджа̄х̣ун', 'noun', 'm', 'ن ج ح', 'النَّجَاحُ فِي الِاخْتِبَارِ — успех на экзамене.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, grammar_notes, status) VALUES
    ('مُسْتَوًى', 'уровень, ступень', 'мустаўан', 'noun', 'm', 'مُسْتَوَيَاتٌ', 'С артиклем танвин отпадает: الْمُسْتَوَى الْأَوَّلُ — Первый уровень.', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مُسْتَعِدٌّ', 'готовый, подготовленный', 'муста‘иддун', 'adj', 'm', 'مُسْتَعِدُّونَ', 'ع د د', 'Целое мн. ч. м.р.: نَحْنُ مُسْتَعِدُّونَ! ж.р.: مُسْتَعِدَّةٌ / مُسْتَعِدَّاتٌ.', 'published') RETURNING id INTO w8;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w3, 'هَدَفُنَا فَهْمُ الْقُرْآنِ الْكَرِيمِ وَالسُّنَّةِ النَّبَوِيَّةِ.', 'Наша цель — понимание Благородного Корана и пророческой Сунны.', 'هَدَفُنَا فَهْمُ الْقُرْآنِ الْكَرِيمِ وَالسُّنَّةِ النَّبَوِيَّةِ.', 1),
    (w8, 'نَحْنُ مُسْتَعِدُّونَ لِلنَّجَاحِ إِنْ شَاءَ اللَّهُ!', 'Мы готовы к успеху, если пожелает Аллах!', 'نَحْنُ مُسْتَعِدُّونَ لِلنَّجَاحِ إِنْ شَاءَ اللَّهُ!', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les35, w1, true, 'Мн. ч. قِصَصٌ (истории)', 1),
    (v_les35, w2, true, 'Путь поиска знаний', 2),
    (v_les35, w3, true, 'Мн. ч. أَهْدَافٌ (цели)', 3),
    (v_les35, w4, true, 'فَهْمُ الْقُرْآنِ — понимание Корана', 4),
    (v_les35, w5, true, 'Взаимопомощь во благе', 5),
    (v_les35, w6, true, 'Успех, преуспеяние', 6),
    (v_les35, w7, true, 'الْمُسْتَوَى الْأَوَّلُ — Уровень 1', 7),
    (v_les35, w8, true, 'Мн. ч. مُسْتَعِدُّونَ / مُسْتَعِدَّاتٌ', 8);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les35, v_s_gr,
    'Полная карта трёх падежей имени на материале всех 35 уроков Уровня 1',
    'خَرِيطَةُ إِعْرَابِ الِاسْمِ فِي الْمُسْتَوَى الْأَوَّلِ',
    'Оглянитесь назад и оцените масштаб пройденного пути: вы уже знаете **все три падежа арабского имени** в реальной живой речи!\n\n1. **Именительный падеж (الْمَرْفُوعُ — дамма `ـُ / ـٌ`, в дв. ч. `ـَانِ`, в целом мн. ч. `ـُونَ`)**:\n   - подлежащее и сказуемое именного предложения (**الطَّالِبُ مُجْتَهِدٌ**, **الطُّلَّابُ مُسْتَعِدُّونَ**, **عَلَى الْمَكْتَبِ دَفْتَرَانِ**).\n2. **Родительный падеж (الْمَجْرُورُ — кясра `ـِ / ـٍ`, в дв. ч. `ـَيْنِ`, в целом мн. ч. `ـِينَ`)**:\n   - после всех предлогов и обстоятельств (**فِي الْمَسْجِدِ**, **إِلَى السُّوقِ**, **قَبْلَ الْأَذَانِ**, **بَعْدَ الصَّلَاةِ**);\n   - второй член любой идафы (**كِتَابُ الطَّالِبِ**, **خَمْسُ صَلَوَاتٍ**, **يَوْمُ الْجُمُعَةِ**).\n3. **Винительный падеж (الْمَنْصُوبُ — фатха `ـَ / ـًا`)**:\n   - сказуемое после отрицания **لَيْسَ** (**الطَّرِيقُ لَيْسَ صَعْبًا**);\n   - подлежащее после **إِنَّ / وَلٰكِنَّ** (**وَلٰكِنَّ هَدَفَهُمْ وَاحِدٌ**, **وَلٰكِنَّ الرَّبِيعَ مُعْتَدِلٌ**);\n   - обстоятельства времени и слова после **كَمْ** (**صَبَاحًا، مَسَاءً، مَعًا، كَمْ كِتَابًا؟**).',
    '[
      {
        "caption": "Три падежа арабского имени в разных числах",
        "headers": ["Падеж", "Единственное ч.", "Двойственное ч.", "Целое мн. м.р.", "Целое мн. ж.р."],
        "rows": [
          ["Именительный (الرَّفْعُ)", "مُسْلِمٌ / الْمُسْلِمُ", "مُسْلِمَانِ", "مُسْلِمُونَ", "مُسْلِمَاتٌ"],
          ["Родительный (الْجَرُّ)", "مُسْلِمٍ / الْمُسْلِمِ", "مُسْلِمَيْنِ", "مُسْلِمِينَ", "مُسْلِمَاتٍ"],
          ["Винительный (النَّصْبُ)", "مُسْلِمًا / الْمُسْلِمَ", "مُسْلِمَيْنِ", "مُسْلِمِينَ", "مُسْلِمَاتٍ"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "الطَّرِيقُ لَيْسَ صَعْبًا. (لَيْسَ меняет СКАЗУЕМОЕ → صَعْبًا)", "right": "وَلٰكِنَّ الطَّرِيقَ وَاضِحٌ. (لٰكِنَّ меняет ПОДЛЕЖАЩЕЕ → الطَّرِيقَ)", "note": "Две зеркальные конструкции арабского синтаксиса, которые вы теперь уверенно различаете!" }
    ]'::jsonb,
    '[
      { "ar": "وَلٰكِنَّ هَدَفَهُمْ وَاحِدٌ: فَهْمُ الْقُرْآنِ الْكَرِيمِ.", "ru": "Однако цель у них одна: понимание Благородного Корана." },
      { "ar": "الطَّرِيقُ لَيْسَ صَعْبًا، وَنَحْنُ مُسْتَعِدُّونَ لِلنَّجَاحِ!", "ru": "Путь не труден, и мы готовы к успеху!" }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les35, v_s_ex, 'reading', 'reading_comprehension', 'По большому обзорному рассказу: какая единая цель объединяет студентов из разных стран и городов?', 'الْجَمِيعُ مِنْ بُلْدَانٍ وَمُدُنٍ مُخْتَلِفَةٍ، وَلٰكِنَّ هَدَفَهُمْ وَاحِدٌ: فَهْمُ الْقُرْآنِ الْكَرِيمِ وَالسُّنَّةِ النَّبَوِيَّةِ بِلِسَانٍ عَرَبِيٍّ مُبِينٍ.',
      '{"passage_ru": "", "options": ["Понимание Благородного Корана и пророческой Сунны на ясном арабском языке", "Туристическая поездка", "Торговля на рынке", "Спортивное соревнование"], "correct": 0}'::jsonb,
      'В тексте сказано: هَدَفَهُمْ وَاحِدٌ: فَهْمُ الْقُرْآنِ الْكَرِيمِ وَالسُّنَّةِ النَّبَوِيَّةِ بِلِسَانٍ عَرَبِيٍّ مُبِينٍ.', 1, false, 'published', 1),
    (v_les35, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Почему в предложении «وَلٰكِنَّ هَدَفَهُمْ وَاحِدٌ» на букве ف в слове «هَدَفَهُمْ» стоит фатха?', 'وَلٰكِنَّ هَدَفَهُمْ وَاحِدٌ',
      '{"options": ["Потому что هَدَفَ — подлежащее после частицы وَلٰكِنَّ в винительном падеже!", "Из-за местоимения ـهُمْ", "Это глагол", "Потому что слово женского рода"], "correct": 0}'::jsonb,
      'После وَلٰكِنَّ подлежащее (هَدَفَ + ـهُمْ) ставится в винительный падеж с фатхой, а сказуемое (وَاحِدٌ) остаётся в именительном падеже.', 2, false, 'published', 2),
    (v_les35, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Найдите предложение, в котором правильно употреблены ВСЕ три элемента: двойственное число, отрицание لَيْسَ и целое мн. число:', NULL,
      '{"options": ["عِنْدِي دَفْتَرَانِ، وَالدَّرْسُ لَيْسَ صَعْبًا، وَنَحْنُ مُسْتَعِدُّونَ.", "عِنْدِي دَفْتَرَانِ، وَالدَّرْسُ لَيْسَ صَعْبٌ، وَنَحْنُ مُسْتَعِدٌّ.", "عِنْدِي اثْنَانِ دَفْتَرٌ، وَلَيْسَتْ الدَّرْسُ صَعْبًا.", "فِي الدَّفْتَرَانِ لَيْسَ صَعْبٌ."], "correct": 0}'::jsonb,
      'دَفْتَرَانِ (дв. ч. им. п.), لَيْسَ صَعْبًا (вин. п. сказуемого после لَيْسَ), نَحْنُ مُسْتَعِدُّونَ (целое мн. ч. м.р.)!', 2, false, 'published', 3),
    (v_les35, v_s_ex, 'listening', 'listen_pick', 'Прослушайте предложение из рассказа и выберите его:', 'الطَّرِيقُ لَيْسَ صَعْبًا، وَنَحْنُ مُسْتَعِدُّونَ لِلنَّجَاحِ!',
      '{"tts_text": "الطَّرِيقُ لَيْسَ صَعْبًا، وَنَحْنُ مُسْتَعِدُّونَ لِلنَّجَاحِ!", "options": ["الطَّرِيقُ لَيْسَ صَعْبًا، وَنَحْنُ مُسْتَعِدُّونَ لِلنَّجَاحِ!", "بَدَأَتْ رِحْلَتُنَا مَعَ اللُّغَةِ الْعَرَبِيَّةِ.", "عَلَى مَكَاتِبِهِمْ دَفْتَرَانِ وَمُعْجَمٌ.", "هَدَفُنَا فَهْمُ الْقُرْآنِ الْكَرِيمِ."], "correct": 0}'::jsonb,
      'Прозвучало: الطَّرِيقُ لَيْسَ صَعْبًا، وَنَحْنُ مُسْتَعِدُّونَ لِلنَّجَاحِ!', 1, false, 'published', 4),
    (v_les35, v_s_ex, 'grammar_vocab', 'fill_blank', 'Подставьте сказуемое в целом множественном числе: «نَحْنُ ___ لِلنَّجَاحِ فِي الِاخْتِبَارِ!»', 'نَحْنُ ___ لِلنَّجَاحِ فِي الِاخْتِبَارِ!',
      '{"options": ["مُسْتَعِدُّونَ", "مُسْتَعِدٌّ", "مُسْتَعِدًّا", "مُسْتَعِدٍّ"], "correct": 0}'::jsonb,
      'С местоимением نَحْنُ сказуемое мн. числа м.р. принимает окончание ـُونَ: مُسْتَعِدُّونَ.', 1, false, 'published', 5),
    (v_les35, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Наша цель — понимание Благородного Корана»:', NULL,
      '{"target_tokens": ["هَدَفُنَا", "فَهْمُ", "الْقُرْآنِ", "الْكَرِيمِ."], "distractors": ["الْفَهْمُ", "الْكَرِيمُ"]}'::jsonb,
      'هَدَفُنَا (подлежащее) + فَهْمُ الْقُرْآنِ الْكَرِيمِ (идафа с согласованным определением в род. падеже).', 2, false, 'published', 6),
    (v_les35, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте обобщающую лексику урока с переводом:', NULL,
      '{"pairs": [{"left": "رِحْلَةٌ · قِصَّةٌ", "right": "путь (путешествие) · история"}, {"left": "هَدَفٌ · نَجَاحٌ", "right": "цель · успех"}, {"left": "فَهْمٌ · تَعَاوُنٌ", "right": "понимание · взаимопомощь"}, {"left": "الْمُسْتَوَى الْأَوَّلُ", "right": "Первый уровень"}]}'::jsonb,
      'Отлично!', 1, false, 'published', 7),
    (v_les35, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Мы готовы к успеху»', NULL,
      '{"accepted": ["نَحْنُ مُسْتَعِدُّونَ لِلنَّجَاحِ", "نحن مستعدون للنجاح", "نَحْنُ مُسْتَعِدَّاتٌ لِلنَّجَاحِ", "نحن مستعدات للنجاح", "نَحْنُ مُسْتَعِدُّونَ لِلنَّجَاحِ!"], "hint_words": ["نَحْنُ", "مُسْتَعِدُّونَ", "لِلنَّجَاحِ", "مُسْتَعِدٌّ"]}'::jsonb,
      'نَحْنُ مُسْتَعِدُّونَ لِلنَّجَاحِ!', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 36 · 📜 Выпускной урок Уровня 1 и переход на Уровень 2 (Коран 58:11)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c9, 4,
    'Урок 36 · Ступени знания: выпускной урок Уровня 1',
    'الدَّرْسُ السَّادِسُ وَالثَّلَاثُونَ: دَرَجَاتُ الْعِلْمِ وَخِتَامُ الْمُسْتَوَى الْأَوَّلِ',
    'reading',
    'Торжественный выпускной урок Уровня 1 (все 36 уроков!): напутственный книжный текст устаза Мансура и устазы Сальмы, аят суры «Аль-Муджадаля» (58:11) о возвышении обладателей веры и знания по степеням и выход на Выпускной экзамен Уровня 1 из 40 вопросов.',
    25, 'draft', 36
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'draft', sort = 36
  RETURNING id INTO v_les36;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les36;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les36;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les36;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les36;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les36;
  DELETE FROM public.exercises WHERE lesson_id = v_les36;

  -- Проверенный источник: Коран, сура «Аль-Муджадаля» (58:11, Shamela aya_id=5115)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000136',
    'quran',
    'Возвышение верующих и обладателей знания по степеням',
    'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قِيلَ لَكُمْ تَفَسَّحُوا فِي الْمَجَالِسِ فَافْسَحُوا يَفْسَحِ اللَّهُ لَكُمْ ۖ وَإِذَا قِيلَ انْشُزُوا فَانْشُزُوا يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنْكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ',
    'О те, которые уверовали! Когда вам говорят: «Потеснитесь на собраниях», то потеснитесь, и тогда Аллах сделает просторно для вас. А когда говорят: «Поднимитесь», то поднимитесь. Аллах возвышает по степеням тех из вас, кто уверовал, и тех, кому даровано знание. И Аллах ведает о том, что вы совершаете.',
    58, 'المجادلة', 'Аль-Муджадаля (Препирающаяся)', 11, 11,
    'shamela', 'quran:58:11 (aya_id=5115)',
    true, 'verified', now(),
    'Аят 58:11 сверен по мусхафу Хафс в Shamela (aya_id=5115). Озвучка — живое чтение шейха Махмуда Халиля аль-Хусари. Соответствует акыде ахлю-с-Сунна валь-Джамаа (превосходство веры и шариатского знания, а также всеведение Аллаха о деяниях рабов).'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_mujadala;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_mujadala, v_les36, 'lesson', v_les36);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les36, 'text', 'Напутствие выпускникам Первого уровня', 'كَلِمَةُ الْخِتَامِ لِطُلَّابِ الْمُسْتَوَى الْأَوَّلِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les36, 'vocabulary', 'Словарь выпускного урока (7 новых слов)', 'الْمُفْرَدَاتُ', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les36, 'grammar', 'Итоги 36 уроков Уровня 1 и мост к Уровню 2', 'مِنَ الْمُسْتَوَى الْأَوَّلِ إِلَى الْمُسْتَوَى الثَّانِي', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les36, 'exercises', 'Выпускной практикум Уровня 1', 'التَّدْرِيبَاتُ الْخِتَامِيَّةُ', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les36, 'final_check', 'Выпускная проверка Урока 36', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les36, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ! الْيَوْمَ أَتْمَمْتُمْ سِتَّةً وَثَلَاثِينَ دَرْسًا فِي الْمُسْتَوَى الْأَوَّلِ.', 'Хвала Аллаху, по милости Которого завершаются благие дела! Сегодня вы завершили тридцать шесть уроков Первого уровня.', 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ! {br:180} الْيَوْمَ أَتْمَمْتُمْ سِتَّةً وَثَلَاثِينَ دَرْسًا فِي الْمُسْتَوَى الْأَوَّلِ.', 1),
    (v_les36, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'طَلَبُ الْعِلْمِ يَحْتَاجُ إِلَى إِيمَانٍ صَادِقٍ، وَصَبْرٍ جَمِيلٍ، وَخُطْوَاتٍ ثَابِتَةٍ فِي كُلِّ يَوْمٍ.', 'Стремление к знанию требует искренней веры, прекрасного терпения и твёрдых ежедневных шагов.', 'طَلَبُ الْعِلْمِ يَحْتَاجُ إِلَى إِيمَانٍ صَادِقٍ، {br:160} وَصَبْرٍ جَمِيلٍ، وَخُطْوَاتٍ ثَابِتَةٍ فِي كُلِّ يَوْمٍ.', 2),
    (v_les36, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'كُلُّ كَلِمَةٍ عَرَبِيَّةٍ جَدِيدَةٍ هِيَ مِفْتَاحٌ لِدَرَجَةٍ جَدِيدَةٍ مِنَ الْفَهْمِ وَالْحِكْمَةِ.', 'Каждое новое арабское слово — это ключ к новой ступени понимания и мудрости.', 'كُلُّ كَلِمَةٍ عَرَبِيَّةٍ جَدِيدَةٍ هِيَ مِفْتَاحٌ {br:160} لِدَرَجَةٍ جَدِيدَةٍ مِنَ الْفَهْمِ وَالْحِكْمَةِ.', 3),
    (v_les36, v_s_d1, v_salma,  'narrator', NULL, 'f', 'أَنْتُمُ الْآنَ تَقْرَؤُونَ الْجُمَلَ وَالنُّصُوصَ الْعَرَبِيَّةَ، وَتَفْهَمُونَ الْحِوَارَاتِ وَالْآيَاتِ وَالْأَحَادِيثَ النَّبَوِيَّةَ الصَّحِيحَةَ.', 'Теперь вы читаете арабские предложения и связные тексты, понимаете диалоги, аяты и достоверные пророческие хадисы.', 'أَنْتُمُ الْآنَ تَقْرَؤُونَ الْجُمَلَ وَالنُّصُوصَ الْعَرَبِيَّةَ، {br:180} وَتَفْهَمُونَ الْحِوَارَاتِ وَالْآيَاتِ وَالْأَحَادِيثَ النَّبَوِيَّةَ الصَّحِيحَةَ.', 4),
    (v_les36, v_s_d1, v_salma,  'narrator', NULL, 'f', 'فِي الْمُسْتَوَى الثَّانِي سَتَدْرُسُونَ نِظَامَ الْفِعْلِ الْعَرَبِيِّ فِي الْمَاضِي وَالْمُضَارِعِ وَالْأَمْرِ بِتَفْصِيلٍ وَوُضُوحٍ.', 'На Втором уровне вы подробно и ясно изучите систему арабского глагола в прошедшем, настоящем-будущем и повелительном времени.', 'فِي الْمُسْتَوَى الثَّانِي سَتَدْرُسُونَ نِظَامَ الْفِعْلِ الْعَرَبِيِّ {br:180} فِي الْمَاضِي وَالْمُضَارِعِ وَالْأَمْرِ بِتَفْصِيلٍ وَوُضُوحٍ.', 5),
    (v_les36, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'نَسْأَلُ اللَّهَ لَكُمُ التَّوْفِيقَ وَالسَّدَادَ فِي الِاخْتِبَارِ النِّهَائِيِّ، وَنَقُولُ دَائِمًا: رَبِّ زِدْنِي عِلْمًا!', 'Мы просим у Аллаха для вас содействия и правильности на итоговом выпускном экзамене и всегда повторяем: «Господи, приумножь мои знания!»', 'نَسْأَلُ اللَّهَ لَكُمُ التَّوْفِيقَ وَالسَّدَادَ فِي الِاخْتِبَارِ النِّهَائِيِّ، {br:180} وَنَقُولُ دَائِمًا: رَبِّ زِدْنِي عِلْمًا!', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('دَرَجَةٌ', 'ступень, степень, уровень', 'дараджатун', 'noun', 'f', 'دَرَجَاتٌ', 'د ر ج', 'В аяте 58:11: يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنْكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('إِيمَانٌ', 'вера (иман)', 'ӣма̄нун', 'noun', 'm', 'أ م ن', 'إِيمَانٌ صَادِقٌ — искренняя вера.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('صَبْرٌ', 'терпение, стойкость', 'сˤабрун', 'noun', 'm', 'ص ب ر', 'صَبْرٌ جَمِيلٌ — прекрасное, достойное терпение.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('حِكْمَةٌ', 'мудрость', 'х̣икматун', 'noun', 'f', 'حِكَمٌ', 'ح ك م', 'الْعِلْمُ وَالْحِكْمَةُ — знание и мудрость.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('خُطْوَةٌ', 'шаг', 'хутˤўатун', 'noun', 'f', 'خُطُوَاتٌ', 'خ ط و', 'خُطْوَةٌ ثَابِتَةٌ — твёрдый, уверенный шаг.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('نَصٌّ', 'текст', 'насˤсˤун', 'noun', 'm', 'نُصُوصٌ', 'ن ص ص', 'النُّصُوصُ الْعَرَبِيَّةُ — арабские связные тексты.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('تَوْفِيقٌ', 'помощь и содействие к благу от Аллаха (тауфик)', 'таўфӣкъун', 'noun', 'm', 'و ف ق', 'نَسْأَلُ اللَّهَ لَكُمُ التَّوْفِيقَ — просим у Аллаха для вас успеха и содействия.', 'published') RETURNING id INTO w7;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'كُلُّ كَلِمَةٍ جَدِيدَةٍ مِفْتَاحٌ لِدَرَجَةٍ جَدِيدَةٍ مِنَ الْفَهْمِ.', 'Каждое новое слово — ключ к новой ступени понимания.', 'كُلُّ كَلِمَةٍ جَدِيدَةٍ مِفْتَاحٌ لِدَرَجَةٍ جَدِيدَةٍ مِنَ الْفَهْمِ.', 1),
    (w3, 'طَلَبُ الْعِلْمِ يَحْتَاجُ إِلَى إِيمَانٍ صَادِقٍ وَصَبْرٍ جَمِيلٍ.', 'Стремление к знанию нуждается в искренней вере и прекрасном терпении.', 'طَلَبُ الْعِلْمِ يَحْتَاجُ إِلَى إِيمَانٍ صَادِقٍ وَصَبْرٍ جَمِيلٍ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les36, w1, true, 'Мн. ч. دَرَجَاتٌ (ступени, степени)', 1),
    (v_les36, w2, true, 'Искренняя вера', 2),
    (v_les36, w3, true, 'صَبْرٌ جَمِيلٌ — прекрасное терпение', 3),
    (v_les36, w4, true, 'Мудрость (корень ح-ك-م)', 4),
    (v_les36, w5, true, 'Мн. ч. خُطُوَاتٌ (шаги)', 5),
    (v_les36, w6, true, 'Мн. ч. نُصُوصٌ (тексты)', 6),
    (v_les36, w7, true, 'Содействие к успеху от Аллаха', 7);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les36, v_s_gr,
    'Выпускной итог Уровня 1 (36 уроков · ~330 слов) и переход к Уровню 2',
    'حَصَادُ الْمُسْتَوَى الْأَوَّلِ وَالِانْتِقَالُ إِلَى الْمُسْتَوَى الثَّانِي',
    'Поздравляем вас с завершением **всех 3 модулей, 9 глав и 36 уроков Уровня 1 Arabic Room**!\n\n- **Что вы уже умеете**: строить и отрицать любые именные предложения, согласовывать род, число и падеж, владеть всеми раздельными и слитными местоимениями, идафой, предлогами места, направления и времени, двойственным и множественным числом, счётом 1–10, днями недели и чтением связных книжных текстов.\n- **Что ждёт дальше**: откройте вкладку **«🎓 Экзамены и уровень»** и пройдите **Итоговый выпускной экзамен Уровня 1 (40 вопросов)** — он проверит все 5 навыков и откроет вам переход на **Уровень 2**, посвящённый системе арабского глагола и глагольного предложения!',
    '[
      {
        "caption": "Путь, пройденный вами на Уровне 1",
        "headers": ["Модуль", "Главы и уроки", "Главные достижения"],
        "rows": [
          ["Модуль 1.1", "Главы 1–3 · Уроки 1–12", "Салам, знакомство, страны, нисба, класс, предлоги места и аль-идафа"],
          ["Модуль 1.2", "Главы 4–6 · Уроки 13–24", "Дом (عِنْدِي / لِي), ذٰلِكَ / تِلْكَ, чистота, мечеть, 5 молитв, дв. число, счёт 1–10 и дни недели"],
          ["Модуль 1.3", "Главы 7–9 · Уроки 25–36", "Семья, мн. число ـُونَ / ـَاتٌ, لَيْسَ, адаб трапезы, рынок, времена года (وَلٰكِنَّ) и книжные тексты"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "Уровень 1 — мир ИМЕННОГО предложения (الْجُمْلَةُ الِاسْمِيَّةُ)", "right": "Уровень 2 — мир ГЛАГОЛЬНОГО предложения (الْجُمْلَةُ الْفِعْلِيَّةُ)", "note": "Прочный фундамент падежей, местоимений и идафы Уровня 1 сделает освоение глаголов на Уровне 2 лёгким и естественным!" }
    ]'::jsonb,
    '[
      { "ar": "يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنْكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ.", "ru": "Аллах возвышает по степеням тех из вас, кто уверовал, и тех, кому даровано знание." },
      { "ar": "الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ!", "ru": "Хвала Аллаху, по милости Которого завершаются благие дела!" }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les36, v_s_ex, 'reading', 'reading_comprehension', 'По напутственному тексту Урока 36: в каких трёх качествах нуждается путь стремления к знанию?', 'طَلَبُ الْعِلْمِ يَحْتَاجُ إِلَى إِيمَانٍ صَادِقٍ، وَصَبْرٍ جَمِيلٍ، وَخُطْوَاتٍ ثَابِتَةٍ فِي كُلِّ يَوْمٍ.',
      '{"passage_ru": "", "options": ["В искренней вере, прекрасном терпении и твёрдых ежедневных шагах", "В спешке без повторения", "Только в чтении без письма", "В отдыхе всю неделю"], "correct": 0}'::jsonb,
      'إِيمَانٍ صَادِقٍ (искренняя вера), وَصَبْرٍ جَمِيلٍ (прекрасное терпение), وَخُطْوَاتٍ ثَابِتَةٍ (и твёрдые шаги).', 1, false, 'published', 1),
    (v_les36, v_s_ex, 'grammar_vocab', 'ar2ru', 'Что означает слово «دَرَجَاتٍ» в аяте суры «Аль-Муджадаля» (58:11): «يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنْكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ»?', 'دَرَجَاتٍ',
      '{"options": ["по степеням (ступеням возвышения)", "по городам", "по часам", "по страницам"], "correct": 0}'::jsonb,
      'دَرَجَةٌ (мн. ч. دَرَجَاتٌ) — ступень, степень достоинства.', 1, false, 'published', 2),
    (v_les36, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Почему в сочетании из текста «إِلَى إِيمَانٍ صَادِقٍ، وَصَبْرٍ جَمِيلٍ، وَخُطْوَاتٍ ثَابِتَةٍ» целое мн. число ж.р. «خُطُوَاتٍ» имеет танвин КЯСР, а его определение «ثَابِتَةٍ» стоит в ЕД. ЧИСЛЕ ж.р.?', 'وَخُطْوَاتٍ ثَابِتَةٍ',
      '{"options": ["Потому что после предлога إِلَى все однородные члены стоят в род. падеже, а мн. ч. неразумных предметов (خُطُوَاتٍ — шаги) согласуется с прилагательным как ед. ч. женского рода!", "Это случайное совпадение", "Потому что خُطْوَةٌ мужского рода", "Из-за союза وَ"], "correct": 0}'::jsonb,
      'Вы блестяще видите структуру классической арабской фразы!', 2, false, 'published', 3),
    (v_les36, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу из текста и выберите её:', 'طَلَبُ الْعِلْمِ يَحْتَاجُ إِلَى إِيمَانٍ صَادِقٍ وَصَبْرٍ جَمِيلٍ.',
      '{"tts_text": "طَلَبُ الْعِلْمِ يَحْتَاجُ إِلَى إِيمَانٍ صَادِقٍ وَصَبْرٍ جَمِيلٍ.", "options": ["طَلَبُ الْعِلْمِ يَحْتَاجُ إِلَى إِيمَانٍ صَادِقٍ وَصَبْرٍ جَمِيلٍ.", "الْيَوْمَ أَتْمَمْتُمْ سِتَّةً وَثَلَاثِينَ دَرْسًا.", "نَسْأَلُ اللَّهَ لَكُمُ التَّوْفِيقَ وَالسَّدَادَ.", "كُلُّ كَلِمَةٍ عَرَبِيَّةٍ مِفْتَاحٌ جَدِيدٌ."], "correct": 0}'::jsonb,
      'Прозвучало: طَلَبُ الْعِلْمِ يَحْتَاجُ إِلَى إِيمَانٍ صَادِقٍ وَصَبْرٍ جَمِيلٍ.', 1, false, 'published', 4),
    (v_les36, v_s_ex, 'grammar_vocab', 'fill_blank', 'Дополните благодарность Всевышнему при завершении благого дела: «الْحَمْدُ لِلَّهِ الَّذِي ___ تَتِمُّ الصَّالِحَاتُ!»', 'الْحَمْدُ لِلَّهِ الَّذِي ___ تَتِمُّ الصَّالِحَاتُ!',
      '{"options": ["بِنِعْمَتِهِ", "بِسُوقِهِ", "بِمَكْتَبِهِ", "بِسَطْرِهِ"], "correct": 0}'::jsonb,
      'بِنِعْمَتِهِ — «по милости Его» (завершаются благие дела).', 1, false, 'published', 5),
    (v_les36, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Каждое новое слово — ключ к новой ступени»:', NULL,
      '{"target_tokens": ["كُلُّ", "كَلِمَةٍ", "جَدِيدَةٍ", "مِفْتَاحٌ", "لِدَرَجَةٍ", "جَدِيدَةٍ."], "distractors": ["جَدِيدٌ", "الْمِفْتَاحُ"]}'::jsonb,
      'كُلُّ كَلِمَةٍ جَدِيدَةٍ مِفْتَاحٌ لِدَرَجَةٍ جَدِيدَةٍ.', 2, false, 'published', 6),
    (v_les36, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте ключевые слова выпускного урока с переводом:', NULL,
      '{"pairs": [{"left": "دَرَجَةٌ (دَرَجَاتٌ)", "right": "ступень, степень"}, {"left": "إِيمَانٌ · صَبْرٌ", "right": "вера · терпение"}, {"left": "حِكْمَةٌ · نُصُوصٌ", "right": "мудрость · тексты"}, {"left": "تَوْفِيقٌ", "right": "содействие к успеху от Аллаха"}]}'::jsonb,
      'Превосходно!', 1, false, 'published', 7),
    (v_les36, v_s_ex, 'writing', 'translate_sentence', 'Переведите словосочетание: «Искренняя вера и прекрасное терпение»', NULL,
      '{"accepted": ["إِيمَانٌ صَادِقٌ وَصَبْرٌ جَمِيلٌ", "إيمان صادق وصبر جميل", "ايمان صادق وصبر جميل"], "hint_words": ["إِيمَانٌ", "صَادِقٌ", "وَصَبْرٌ", "جَمِيلٌ"]}'::jsonb,
      'إِيمَانٌ صَادِقٌ وَصَبْرٌ جَمِيلٌ.', 2, false, 'published', 8),
    (v_les36, v_s_ex, 'writing', 'writing_prompt', 'Выпускное сочинение Уровня 1: напишите связный рассказ о себе (4–5 предложений: ваше имя, откуда вы, ваша семья, ваш дом/мечеть, расписание и цель изучения арабского языка):', NULL,
      '{"min_words": 8, "required_any": ["اسمي", "أنا", "من", "في", "أسرة", "أسرتي", "أسرتنا", "بيت", "غرفة", "مسجد", "العربية", "القرآن", "علم", "طالب", "طالبة"], "sample_answer": "السَّلَامُ عَلَيْكُمْ! أَنَا طَالِبٌ فِي مَرْكَزِ اللُّغَةِ الْعَرَبِيَّةِ، وَأُسْرَتُنَا كَبِيرَةٌ وَسَعِيدَةٌ. عِنْدِي غُرْفَةٌ هَادِئَةٌ، وَمَسْجِدُ الْحَيِّ قَرِيبٌ مِنْ بَيْتِنَا. أَقْرَأُ الدُّرُوسَ وَالنُّصُوصَ الْعَرَبِيَّةَ صَبَاحًا وَمَسَاءً، وَهَدَفِي فَهْمُ الْقُرْآنِ الْكَرِيمِ وَالْعِلْمِ النَّافِعِ إِنْ شَاءَ اللَّهُ.", "hint_words": ["السَّلَامُ", "عَلَيْكُمْ!", "أَنَا", "طَالِبٌ،", "وَأُسْرَتُنَا", "سَعِيدَةٌ.", "عِنْدِي", "غُرْفَةٌ", "هَادِئَةٌ،", "وَالْمَسْجِدُ", "قَرِيبٌ", "مِنْ", "بَيْتِنَا.", "هَدَفِي", "فَهْمُ", "الْقُرْآنِ", "الْكَرِيمِ", "إِنْ", "شَاءَ", "اللَّهُ."]}'::jsonb,
      'Поздравляем с полным завершением всех 36 уроков Уровня 1 Arabic Room!', 3, false, 'published', 9);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les36;

  -- 1) Экзамен после Главы 9
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000133',
    'chapter', v_l1, v_m13, v_c9,
    'Экзамен после Главы 9 · Времена года (وَلٰكِنَّ), посещение больного и обзор Уровня 1',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';

  -- 2) Итоговый экзамен Модуля 1.3 (Уроки 25–36)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000134',
    'module', v_l1, v_m13, NULL,
    'Итоговый экзамен Модуля 1.3 · Семья, благие нравы, трапеза, рынок и времена года',
    '{"question_count": 15}'::jsonb, 20, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, module_id = EXCLUDED.module_id, status = 'published';

  -- 3) Большой выпускной экзамен всего Уровня 1 (40 вопросов по всем 36 урокам!)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000199',
    'level', v_l1, NULL, NULL,
    'Выпускной экзамен Уровня 1 · Все 36 уроков (Переход на Уровень 2)',
    '{"question_count": 40, "description": "Комплексная итоговая аттестация по всем 3 модулям, 9 главам и 36 урокам Уровня 1: аудирование, лексика, грамматика именного предложения, понимание диалогов и связных книжных текстов."}'::jsonb,
    45, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, config = EXCLUDED.config, time_limit_min = 45, pass_pct = 80, status = 'published';

END $$;
