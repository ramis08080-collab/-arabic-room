-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 1 · Модуль 1.2 · Глава 6 (Уроки 21–24)
-- Тема: «Счёт от 1 до 10, дни недели и порядок в делах» — двойственное число
-- (الْمُثَنَّى: ـَانِ), числа 1–10 с вопросом كَمْ؟, 7 дней недели с مَتَى؟,
-- сура «Аль-Джуму’а» (62:9), хадис аль-Бухари № 6412 и Экзамен Модуля 1.2
-- ============================================================================

DO $$
DECLARE
  v_l1 integer;
  v_m12 integer;
  v_c6 integer;

  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  v_les21 integer;
  v_les22 integer;
  v_les23 integer;
  v_les24 integer;

  v_s_d1 integer;
  v_s_d2 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_jumuah uuid;
  v_src_nimatan uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer; w9 integer; w10 integer;
BEGIN
  SELECT id INTO v_l1 FROM public.levels WHERE number = 1;
  SELECT id INTO v_m12 FROM public.modules WHERE level_id = v_l1 AND number = 2;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m12, 3,
    'Глава 6 · Счёт от 1 до 10, дни недели и порядок в делах',
    'الْفَصْلُ السَّادِسُ: الْأَعْدَادُ وَأَيَّامُ الْأُسْبُوعِ وَتَنْظِيمُ الْوَقْتِ',
    'Двойственное число, количественный счёт от 1 до 10, дни недели, расписание занятий и бережное отношение ко времени',
    'published', 6
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 6
  RETURNING id INTO v_c6;

  -- ==========================================================================
  -- УРОК 21 · Двойственное число (الْمُثَنَّى): «две книги, два урока»
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c6, 1,
    'Урок 21 · Двойственное число: «две книги, два урока»',
    'الدَّرْسُ الْحَادِي وَالْعِشْرُونَ: الْمُثَنَّى — كِتَابَانِ وَدَرْسَانِ',
    'standard',
    'Ясир берёт в библиотеке у устаза Мансура два тома словаря и две тетради, а Амина и Марьям повторяют два урока. Особая гордость арабской грамматики — двойственное число (الْمُثَنَّى) с окончанием ـَانِ.',
    18, 'published', 21
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 21
  RETURNING id INTO v_les21;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les21;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les21;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les21;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les21;
  DELETE FROM public.exercises WHERE lesson_id = v_les21;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les21, 'dialog', 'Сцена 1 · Ясир берёт в библиотеке два тома словаря', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les21, 'dialog', 'Сцена 2 · Амина и Марьям разбирают два примера и две строчки', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les21, 'vocabulary', 'Словарь урока (9 новых слов с формами дв. числа)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les21, 'grammar', 'Двойственное число (الْمُثَنَّى): окончание ـَانِ без слова «два»!', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les21, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les21, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les21, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'السَّلَامُ عَلَيْكُمْ يَا أُسْتَاذُ مَنْصُورُ! هَلْ هٰذَا الْمُعْجَمُ جُزْءٌ وَاحِدٌ فَقَطْ؟', 'Мир вам, устаз Мансур! Этот словарь состоит только из одного тома?', 'السَّلَامُ عَلَيْكُمْ يَا أُسْتَاذُ مَنْصُورُ! {br:180} هَلْ هٰذَا الْمُعْجَمُ جُزْءٌ وَاحِدٌ فَقَطْ؟', 1),
    (v_les21, v_s_d1, v_mansur, 'b', 'مَنْصُورٌ', 'm', 'وَعَلَيْكُمُ السَّلَامُ يَا يَاسِرُ. لَا، هٰذَا الْمُعْجَمُ جُزْآنِ اثْنَانِ: الْجُزْءُ الْأَوَّلُ وَالْجُزْءُ الثَّانِي.', 'И вам мир, Ясир. Нет, в этом словаре два тома: первый том и второй том.', 'وَعَلَيْكُمُ السَّلَامُ يَا يَاسِرُ. {br:160} لَا، هٰذَا الْمُعْجَمُ جُزْآنِ اثْنَانِ: {br:160} الْجُزْءُ الْأَوَّلُ وَالْجُزْءُ الثَّانِي.', 2),
    (v_les21, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'مُمْتَازٌ! وَعِنْدِي فِي الْحَقِيبَةِ دَفْتَرَانِ جَدِيدَانِ وَقَلَمَانِ.', 'Отлично! А у меня в сумке две новые тетради и две ручки.', 'مُمْتَازٌ! {br:160} وَعِنْدِي فِي الْحَقِيبَةِ دَفْتَرَانِ جَدِيدَانِ وَقَلَمَانِ.', 3),
    (v_les21, v_s_d1, v_mansur, 'b', 'مَنْصُورٌ', 'm', 'بَارَكَ اللَّهُ فِيكَ! وَفِي صَلَاةِ الْفَجْرِ رَكْعَتَانِ، وَبَعْدَهَا نَقْرَأُ صَفْحَتَيْنِ مِنَ الْكِتَابِ.', 'Да благословит тебя Аллах! А в рассветной молитве аль-Фаджр — два ракаата, и после неё мы читаем две страницы из книги.', 'بَارَكَ اللَّهُ فِيكَ! {br:180} وَفِي صَلَاةِ الْفَجْرِ رَكْعَتَانِ، وَبَعْدَهَا نَقْرَأُ صَفْحَتَيْنِ مِنَ الْكِتَابِ.', 4),

    (v_les21, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'انْظُرِي يَا مَرْيَمُ: فِي هٰذِهِ الصَّفْحَةِ مِثَالَانِ وَاضِحَانِ وَسَطْرَانِ لِلْكِتَابَةِ.', 'Посмотри, Марьям: на этой странице два понятных примера и две строчки для письма.', 'انْظُرِي يَا مَرْيَمُ: {br:180} فِي هٰذِهِ الصَّفْحَةِ مِثَالَانِ وَاضِحَانِ وَسَطْرَانِ لِلْكِتَابَةِ.', 5),
    (v_les21, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ، وَفِي السَّطْرِ الْأَوَّلِ كَلِمَتَانِ جَدِيدَتَانِ. قَرَأْتُ الْمِثَالَ مَرَّةً وَاحِدَةً، ثُمَّ قَرَأْتُهُ مَرَّتَيْنِ!', 'Да, а в первой строчке два новых слова. Я прочитала пример один раз, а затем прочитала его дважды!', 'نَعَمْ، وَفِي السَّطْرِ الْأَوَّلِ كَلِمَتَانِ جَدِيدَتَانِ. {br:180} قَرَأْتُ الْمِثَالَ مَرَّةً وَاحِدَةً، ثُمَّ قَرَأْتُهُ مَرَّتَيْنِ!', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('وَاحِدٌ', 'один, единый', 'ўа̄х̣идун', 'numeral', 'm', 'و ح د', 'Женский род: وَاحِدَةٌ; всегда ставится ПОСЛЕ существительного как определение: كِتَابٌ وَاحِدٌ، مَرَّةٌ وَاحِدَةٌ.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('اِثْنَانِ', 'два', 'исна̄ни', 'numeral', 'm', 'ث ن ي', 'Женский род: اِثْنَتَانِ (две). Обычно само двойственное число обходится без него, а اِثْنَانِ добавляют только для усиления!', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, dual_ar, plural_ar, root, grammar_notes, status) VALUES
    ('مَرَّةٌ', 'раз', 'марратун', 'noun', 'f', 'مَرَّتَانِ', 'مَرَّاتٌ', 'م ر ر', 'В качестве обстоятельства: مَرَّةً وَاحِدَةً (один раз), مَرَّتَيْنِ (дважды).', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, dual_ar, plural_ar, root, grammar_notes, status) VALUES
    ('جُزْءٌ', 'часть, том, джуз (1/30 часть Корана)', 'джуз’ун', 'noun', 'm', 'جُزْآنِ', 'أَجْزَاءٌ', 'ج ز أ', 'В двойственном числе хамза + Алиф сливаются под знаком мадды: جُزْآنِ!', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, dual_ar, plural_ar, root, grammar_notes, status) VALUES
    ('مِثَالٌ', 'пример, образец', 'миса̄люн', 'noun', 'm', 'مِثَالَانِ', 'أَمْثِلَةٌ', 'م ث ل', 'مِثَالَانِ وَاضِحَانِ — два понятных примера.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, dual_ar, plural_ar, root, grammar_notes, status) VALUES
    ('سَطْرٌ', 'строка, строчка', 'сатˤрун', 'noun', 'm', 'سَطْرَانِ', 'سُطُورٌ', 'س ط ر', 'سَطْرَانِ — две строчки.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, dual_ar, plural_ar, root, grammar_notes, status) VALUES
    ('كَلِمَةٌ', 'слово; высказывание', 'калиматун', 'noun', 'f', 'كَلِمَتَانِ', 'كَلِمَاتٌ', 'ك ل م', 'كَلِمَتَانِ جَدِيدَتَانِ — два новых слова (ة → ت перед ـَانِ).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, dual_ar, plural_ar, root, grammar_notes, status) VALUES
    ('رَكْعَةٌ', 'ракаат (цикл молитвы)', 'рак‘атун', 'noun', 'f', 'رَكْعَتَانِ', 'رَكَعَاتٌ', 'ر ك ع', 'فِي صَلَاةِ الْفَجْرِ رَكْعَتَانِ — в молитве аль-Фаджр два ракаата.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('فَقَطْ', 'только, лишь', 'факъатˤ', 'particle', 'Ставится после слова или фразы, которую ограничивает: جُزْءٌ وَاحِدٌ فَقَطْ (только один том).', 'published') RETURNING id INTO w9;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w5, 'فِي الصَّفْحَةِ مِثَالَانِ وَاضِحَانِ.', 'На странице два понятных примера.', 'فِي الصَّفْحَةِ مِثَالَانِ وَاضِحَانِ.', 1),
    (w8, 'فِي صَلَاةِ الْفَجْرِ رَكْعَتَانِ.', 'В утренней молитве аль-Фаджр два ракаата.', 'فِي صَلَاةِ الْفَجْرِ رَكْعَتَانِ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les21, w1, true, 'Ставится после имени: جُزْءٌ وَاحِدٌ', 1),
    (v_les21, w2, true, 'اِثْنَانِ (м.р.) / اِثْنَتَانِ (ж.р.)', 2),
    (v_les21, w3, true, 'Дв. ч. مَرَّتَانِ / مَرَّتَيْنِ', 3),
    (v_les21, w4, true, 'Дв. ч. جُزْآنِ · мн. ч. أَجْزَاءٌ', 4),
    (v_les21, w5, true, 'Дв. ч. مِثَالَانِ · мн. ч. أَمْثِلَةٌ', 5),
    (v_les21, w6, true, 'Дв. ч. سَطْرَانِ · мн. ч. سُطُورٌ', 6),
    (v_les21, w7, true, 'Дв. ч. كَلِمَتَانِ · мн. ч. كَلِمَاتٌ', 7),
    (v_les21, w8, true, 'Дв. ч. رَكْعَتَانِ · мн. ч. رَكَعَاتٌ', 8),
    (v_les21, w9, true, 'Частица «только, лишь»', 9);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les21, v_s_gr,
    'Двойственное число (الْمُثَنَّى): как сказать «два» одним окончанием ـَانِ',
    'صِيغَةُ الْمُثَنَّى بِزِيَادَةِ (ـَانِ / ـَيْنِ)',
    'В русском языке есть только единственное и множественное число, а в арабском между ними стоит особая, предельно логичная форма — **двойственное число (الْمُثَنَّى)**!\n\nЧтобы назвать **два любых предмета**, не нужно ставить перед словом числительное «два» — достаточно добавить к форме единственного числа окончание **ـَانِ** (в именительном падеже):\n\n1. **Мужской род**: **كِتَابٌ → كِتَابَانِ** (*две книги*), **دَفْتَرٌ → دَفْتَرَانِ** (*две тетради*).\n2. **Женский род (ة → ت + ـَانِ)**: **كَلِمَةٌ → كَلِمَتَانِ** (*два слова*), **سَاعَةٌ → سَاعَتَانِ** (*два часа*), **رَكْعَةٌ → رَكْعَتَانِ** (*два ракаата*).\n3. **Согласование прилагательного**: определение тоже принимает **ـَانِ**: **دَفْتَرَانِ جَدِيدَانِ** (*две новые тетради*), **كَلِمَتَانِ جَدِيدَتَانِ** (*два новых слова*).\n4. **В косвенном падеже** (после предлогов или в качестве прямого дополнения) **ـَانِ** меняется на **ـَيْنِ**: **فِي يَوْمَيْنِ** (*за два дня*), **قَرَأْتُ صَفْحَتَيْنِ** (*я прочитал две страницы*).',
    '[
      {
        "caption": "Образование двойственного числа в мужском и женском роде",
        "headers": ["Единственное число", "Двойственное (им. п. ـَانِ)", "Двойственное (род./вин. п. ـَيْنِ)", "Перевод"],
        "rows": [
          ["كِتَابٌ جَدِيدٌ", "كِتَابَانِ جَدِيدَانِ", "كِتَابَيْنِ جَدِيدَيْنِ", "две новые книги"],
          ["مِثَالٌ وَاضِحٌ", "مِثَالَانِ وَاضِحَانِ", "مِثَالَيْنِ وَاضِحَيْنِ", "два понятных примера"],
          ["كَلِمَةٌ جَدِيدَةٌ", "كَلِمَتَانِ جَدِيدَتَانِ", "كَلِمَتَيْنِ جَدِيدَتَيْنِ", "два новых слова"],
          ["رَكْعَةٌ", "رَكْعَتَانِ", "رَكْعَتَيْنِ", "два ракаата"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "НЕВЕРНО: اِثْنَانِ كِتَابٌ", "right": "ВЕРНО: كِتَابَانِ (или для усиления كِتَابَانِ اثْنَانِ)", "note": "В классическом арабском числительное 1 и 2 НИКОГДА не ставится перед существительным — само окончание ـَانِ уже означает «два»!" }
    ]'::jsonb,
    '[
      { "ar": "عِنْدِي دَفْتَرَانِ جَدِيدَانِ وَقَلَمَانِ.", "ru": "У меня есть две новые тетради и две ручки." },
      { "ar": "فِي صَلَاةِ الْفَجْرِ رَكْعَتَانِ.", "ru": "В утренней молитве аль-Фаджр два ракаата." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les21, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу Ясира и устаза Мансура: из скольких томов состоит словарь в библиотеке?', NULL,
      '{"options": ["Из двух томов (جُزْآنِ اثْنَانِ)", "Только из одного тома", "Из десяти томов", "Из пяти томов"], "correct": 0}'::jsonb,
      'Устаз Мансур отвечает: لَا، هٰذَا الْمُعْجَمُ جُزْآنِ اثْنَانِ.', 1, false, 'published', 1),
    (v_les21, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Как правильно сказать по-арабски «две новые книги» (в именительном падеже)?', NULL,
      '{"options": ["كِتَابَانِ جَدِيدَانِ", "اِثْنَانِ كِتَابٌ جَدِيدٌ", "كِتَابَانِ جَدِيدٌ", "كِتَابٌ جَدِيدَانِ"], "correct": 0}'::jsonb,
      'И существительное, и согласованное прилагательное получают окончание двойственного числа ـَانِ: كِتَابَانِ جَدِيدَانِ!', 1, false, 'published', 2),
    (v_les21, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Выберите правильную форму двойственного числа от слова женского рода «كَلِمَةٌ» (слово) с прилагательным «جَدِيدَةٌ»:', NULL,
      '{"options": ["كَلِمَتَانِ جَدِيدَتَانِ", "كَلِمَانِ جَدِيدَانِ", "كَلِمَةَانِ جَدِيدَةَانِ", "كَلِمَتَانِ جَدِيدَانِ"], "correct": 0}'::jsonb,
      'Буква ة раскрывается в ت перед окончанием ـَانِ в обоих словах: كَلِمَتَانِ جَدِيدَتَانِ.', 2, false, 'published', 3),
    (v_les21, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'عِنْدِي دَفْتَرَانِ جَدِيدَانِ وَقَلَمَانِ.',
      '{"tts_text": "عِنْدِي دَفْتَرَانِ جَدِيدَانِ وَقَلَمَانِ.", "options": ["عِنْدِي دَفْتَرَانِ جَدِيدَانِ وَقَلَمَانِ.", "فِي صَلَاةِ الْفَجْرِ رَكْعَتَانِ.", "فِي هٰذِهِ الصَّفْحَةِ مِثَالَانِ وَاضِحَانِ.", "هٰذَا الْمُعْجَمُ جُزْءٌ وَاحِدٌ فَقَطْ."], "correct": 0}'::jsonb,
      'Прозвучало: عِنْدِي دَفْتَرَانِ جَدِيدَانِ وَقَلَمَانِ.', 1, false, 'published', 4),
    (v_les21, v_s_ex, 'grammar_vocab', 'fill_blank', 'Дополните предложение об утренней молитве: «فِي صَلَاةِ الْفَجْرِ ___ فَقَطْ.» («два ракаата»):', 'فِي صَلَاةِ الْفَجْرِ ___ فَقَطْ.',
      '{"options": ["رَكْعَتَانِ", "رَكْعَةٌ", "رَكْعَتَيْنِ", "سَطْرَانِ"], "correct": 0}'::jsonb,
      'Подлежащее в двойственном числе стоит в именительном падеже с окончанием ـَانِ: رَكْعَتَانِ.', 1, false, 'published', 5),
    (v_les21, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «На этой странице два понятных примера»:', NULL,
      '{"target_tokens": ["فِي", "هٰذِهِ", "الصَّفْحَةِ", "مِثَالَانِ", "وَاضِحَانِ."], "distractors": ["مِثَالٌ", "وَاضِحَتَانِ"]}'::jsonb,
      'مِثَالَانِ وَاضِحَانِ — мужской род двойственного числа.', 2, false, 'published', 6),
    (v_les21, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте формы единственного и двойственного числа:', NULL,
      '{"pairs": [{"left": "جُزْءٌ → جُزْآنِ", "right": "том → два тома"}, {"left": "سَطْرٌ → سَطْرَانِ", "right": "строка → две строки"}, {"left": "مَرَّةٌ → مَرَّتَانِ", "right": "раз → два раза"}, {"left": "كَلِمَةٌ → كَلِمَتَانِ", "right": "слово → два слова"}]}'::jsonb,
      'Отлично!', 1, false, 'published', 7),
    (v_les21, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Две новые тетради»', NULL,
      '{"accepted": ["دَفْتَرَانِ جَدِيدَانِ", "دفتران جديدان"], "hint_words": ["دَفْتَرَانِ", "جَدِيدَانِ", "دَفْتَرٌ", "جَدِيدَتَانِ"]}'::jsonb,
      'دَفْتَرَانِ جَدِيدَانِ.', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 22 · Числа от 3 до 10 и вопрос كَمْ؟
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c6, 2,
    'Урок 22 · Счёт от 3 до 10 и вопрос «Сколько?» (كَمْ؟)',
    'الدَّرْسُ الثَّانِي وَالْعِشْرُونَ: الْأَعْدَادُ مِنْ ٣ إِلَى ١٠ وَالسُّؤَالُ بِـ «كَمْ»',
    'standard',
    'Тарик и устаз Мансур считают книги на полке и пять обязательных молитв, а устаза Сальма и Амина считают дни недели и страницы урока. Вопрос о количестве كَمْ؟ и классическое правило чисел от 3 до 10.',
    19, 'published', 22
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 22
  RETURNING id INTO v_les22;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les22;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les22;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les22;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les22;
  DELETE FROM public.exercises WHERE lesson_id = v_les22;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les22, 'dialog', 'Сцена 1 · Считаем молитвы, комнаты и книги на полке', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les22, 'dialog', 'Сцена 2 · Амина и устаза Сальма считают дни недели и страницы', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les22, 'vocabulary', 'Словарь урока (10 новых слов: كَمْ и числа 3–10)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les22, 'grammar', 'Вопрос كَمْ كِتَابًا؟ и числа 3–10 (обратное согласование рода)', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les22, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les22, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les22, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'يَا طَارِقُ، كَمْ صَلَاةً مَفْرُوضَةً فِي الْيَوْمِ وَاللَّيْلَةِ؟', 'Тарик, сколько обязательных молитв в сутках?', 'يَا طَارِقُ، {br:160} كَمْ صَلَاةً مَفْرُوضَةً فِي الْيَوْمِ وَاللَّيْلَةِ؟', 1),
    (v_les22, v_s_d1, v_tariq,  'b', 'طَارِقٌ',  'm', 'فِي الْيَوْمِ وَاللَّيْلَةِ خَمْسُ صَلَوَاتٍ يَا أُسْتَاذُ.', 'В сутках пять молитв, устаз.', 'فِي الْيَوْمِ وَاللَّيْلَةِ خَمْسُ صَلَوَاتٍ يَا أُسْتَاذُ.', 2),
    (v_les22, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'أَحْسَنْتَ! وَكَمْ غُرْفَةً فِي شَقَّتِكَ، وَكَمْ كِتَابًا فِي خِزَانَتِكَ؟', 'Молодец! А сколько комнат в твоей квартире и сколько книг в твоём шкафу?', 'أَحْسَنْتَ! {br:160} وَكَمْ غُرْفَةً فِي شَقَّتِكَ، وَكَمْ كِتَابًا فِي خِزَانَتِكَ؟', 3),
    (v_les22, v_s_d1, v_tariq,  'b', 'طَارِقٌ',  'm', 'فِي شَقَّتِي ثَلَاثُ غُرَفٍ، وَفِي خِزَانَتِي ثَمَانِيَةُ كُتُبٍ وَأَرْبَعَةُ مَعَاجِمَ.', 'В моей квартире три комнаты, а в моём шкафу восемь книг и четыре словаря.', 'فِي شَقَّتِي ثَلَاثُ غُرَفٍ، {br:180} وَفِي خِزَانَتِي ثَمَانِيَةُ كُتُبٍ وَأَرْبَعَةُ مَعَاجِمَ.', 4),

    (v_les22, v_s_d2, v_salma,  'a', 'سَلْمَى', 'f', 'كَمْ يَوْمًا فِي الْأُسْبُوعِ يَا آمِنَةُ؟', 'Сколько дней в неделе, Амина?', 'كَمْ يَوْمًا فِي الْأُسْبُوعِ يَا آمِنَةُ؟', 5),
    (v_les22, v_s_d2, v_amina,  'b', 'آمِنَةُ', 'f', 'فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ: سِتَّةُ أَيَّامٍ لِلدِّرَاسَةِ وَالْعَمَلِ، وَيَوْمٌ وَاحِدٌ لِلْعُطْلَةِ.', 'В неделе семь дней: шесть дней для учёбы и труда и один день для отдыха.', 'فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ: {br:180} سِتَّةُ أَيَّامٍ لِلدِّرَاسَةِ وَالْعَمَلِ، وَيَوْمٌ وَاحِدٌ لِلْعُطْلَةِ.', 6),
    (v_les22, v_s_d2, v_salma,  'a', 'سَلْمَى', 'f', 'مُمْتَازٌ! وَفِي هٰذَا الْفَصْلِ تِسْعُ طَالِبَاتٍ، وَفِي الدَّرْسِ عَشَرُ صَفَحَاتٍ.', 'Превосходно! А в этом классе девять учениц, и в уроке десять страниц.', 'مُمْتَازٌ! {br:160} وَفِي هٰذَا الْفَصْلِ تِسْعُ طَالِبَاتٍ، وَفِي الدَّرْسِ عَشَرُ صَفَحَاتٍ.', 7);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('كَمْ', 'сколько?', 'кам', 'particle', 'После вопросительного كَمْ исчисляемое ставится в ЕДИНСТВЕННОМ числе винительного падежа (танвин фатх): كَمْ كِتَابًا؟ كَمْ غُرْفَةً؟', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('ثَلَاثَةٌ', 'три (٣)', 'саля̄сатун', 'numeral', 'ث ل ث', 'С м.р. — ثَلَاثَةُ كُتُبٍ (с ة); с ж.р. — ثَلَاثُ غُرَفٍ (без ة).', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('أَرْبَعَةٌ', 'четыре (٤)', 'арба‘атун', 'numeral', 'ر ب ع', 'С м.р. — أَرْبَعَةُ أَقْلَامٍ; с ж.р. — أَرْبَعُ سَاعَاتٍ.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('خَمْسَةٌ', 'пять (٥)', 'хамсатун', 'numeral', 'خ م س', 'С м.р. — خَمْسَةُ أَيَّامٍ; с ж.р. — خَمْسُ صَلَوَاتٍ (пять молитв).', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('سِتَّةٌ', 'шесть (٦)', 'ситтатун', 'numeral', 'س د س', 'Обратите внимание на шадду над ت: سِتَّةُ أَيَّامٍ (шесть дней) / سِتُّ صَفَحَاتٍ.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('سَبْعَةٌ', 'семь (٧)', 'саб‘атун', 'numeral', 'س ب ع', 'فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ — в неделе семь дней (однокоренные слова سَبْعَةٌ и أُسْبُوعٌ!).', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('ثَمَانِيَةٌ', 'восемь (٨)', 'сама̄нийатун', 'numeral', 'ث م ن', 'С м.р. — ثَمَانِيَةُ كُتُبٍ; с ж.р. в идафе — ثَمَانِي طَالِبَاتٍ.', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('تِسْعَةٌ', 'девять (٩)', 'тис‘атун', 'numeral', 'ت س ع', 'С м.р. — تِسْعَةُ طُلَّابٍ; с ж.р. — تِسْعُ طَالِبَاتٍ.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('عَشَرَةٌ', 'десять (١٠)', '‘ашаратун', 'numeral', 'ع ش ر', 'С м.р. — عَشَرَةُ دُرُوسٍ (ش с фатхой); с ж.р. — عَشْرُ صَفَحَاتٍ / عَشَرُ.', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('أُسْبُوعٌ', 'неделя', 'усбӯ‘ун', 'noun', 'm', 'أَسَابِيعُ', 'س ب ع', 'Образовано от корня س-ب-ع («семь» — семидневка)!', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'كَمْ يَوْمًا فِي الْأُسْبُوعِ؟ — فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.', 'Сколько дней в неделе? — В неделе семь дней.', 'كَمْ يَوْمًا فِي الْأُسْبُوعِ؟ {br:180} فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.', 1),
    (w4, 'فِي الْيَوْمِ وَاللَّيْلَةِ خَمْسُ صَلَوَاتٍ.', 'В сутках пять молитв.', 'فِي الْيَوْمِ وَاللَّيْلَةِ خَمْسُ صَلَوَاتٍ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les22, w1, true, 'كَمْ كِتَابًا؟ (+ ед. ч. с танвином фатх)', 1),
    (v_les22, w2, true, '٣ · ثَلَاثَةُ / ثَلَاثُ', 2),
    (v_les22, w3, true, '٤ · أَرْبَعَةُ / أَرْبَعُ', 3),
    (v_les22, w4, true, '٥ · خَمْسَةُ / خَمْسُ', 4),
    (v_les22, w5, true, '٦ · سِتَّةُ / سِتُّ', 5),
    (v_les22, w6, true, '٧ · سَبْعَةُ / سَبْعُ', 6),
    (v_les22, w7, true, '٨ · ثَمَانِيَةُ / ثَمَانِي', 7),
    (v_les22, w8, true, '٩ · تِسْعَةُ / تِسْعُ', 8),
    (v_les22, w9, true, '١٠ · عَشَرَةُ / عَشْرُ', 9),
    (v_les22, w10, true, 'Корень س-ب-ع («семидневка»)', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les22, v_s_gr,
    'Вопрос كَمْ؟ («Сколько?») и золотое правило чисел от 3 до 10',
    'الِاسْتِفْهَامُ بِـ «كَمْ» وَقَاعِدَةُ الْأَعْدَادِ (٣ – ١٠)',
    'Запомните две чёткие формулы счёта в классическом арабском языке:\n\n1. **После вопросительного слова كَمْ («Сколько?»)** предмет всегда стоит в **единственном числе с танвином фатх**: **كَمْ كِتَابًا؟** (*Сколько книг?*), **كَمْ يَوْمًا؟** (*Сколько дней?*), **كَمْ غُرْفَةً؟** (*Сколько комнат?*).\n2. **Числа от 3 до 10** образуют идафу со **множественным числом в родительном падеже** и подчиняются **правилу обратного рода** (ориентируемся по *единственному числу* предмета!):\n   - Если предмет в ед. ч. **мужского рода** (`كِتَابٌ`, `يَوْمٌ`), числительное берёт **ة**: **سَبْعَةُ أَيَّامٍ** (*7 дней*), **ثَمَانِيَةُ كُتُبٍ** (*8 книг*).\n   - Если предмет в ед. ч. **женского рода** (`صَلَاةٌ`, `غُرْفَةٌ`, `صَفْحَةٌ`), числительное стоит **БЕЗ ة**: **خَمْسُ صَلَوَاتٍ** (*5 молитв*), **ثَلَاثُ غُرَفٍ** (*3 комнаты*).',
    '[
      {
        "caption": "Полная лестница счёта от 1 до 10 на примере мужского и женского рода",
        "headers": ["Число", "С предметом м.р. (كِتَابٌ / يَوْمٌ)", "С предметом ж.р. (غُرْفَةٌ / صَلَاةٌ)"],
        "rows": [
          ["1", "كِتَابٌ وَاحِدٌ (1 книга)", "غُرْفَةٌ وَاحِدَةٌ (1 комната)"],
          ["2", "كِتَابَانِ (2 книги — двойств. ч.)", "غُرْفَتَانِ (2 комнаты — двойств. ч.)"],
          ["3", "ثَلَاثَةُ كُتُبٍ (с ة + мн. ч.)", "ثَلَاثُ غُرَفٍ (без ة + мн. ч.)"],
          ["5", "خَمْسَةُ أَيَّامٍ (5 дней)", "خَمْسُ صَلَوَاتٍ (5 молитв)"],
          ["7", "سَبْعَةُ أَيَّامٍ (7 дней)", "سَبْعُ صَفَحَاتٍ (7 страниц)"],
          ["10", "عَشَرَةُ كُتُبٍ (10 книг)", "عَشْرُ صَفَحَاتٍ (10 страниц)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "ВОПРОС: كَمْ يَوْمًا؟ (ед. ч. с танвином фатх!)", "right": "ОТВЕТ: سَبْعَةُ أَيَّامٍ. (мн. ч. в родительном падеже!)", "note": "В вопросе с كَمْ предмет всегда в единственном числе, а в ответе с числами 3–10 — всегда во множественном числе." }
    ]'::jsonb,
    '[
      { "ar": "كَمْ غُرْفَةً فِي شَقَّتِكَ؟ — فِي شَقَّتِي ثَلَاثُ غُرَفٍ.", "ru": "Сколько комнат в твоей квартире? — В моей квартире три комнаты." },
      { "ar": "فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.", "ru": "В неделе семь дней." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les22, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу Тарика и устаза Мансура: сколько книг и словарей в шкафу у Тарика?', NULL,
      '{"options": ["Восемь книг и четыре словаря (ثَمَانِيَةُ كُتُبٍ وَأَرْبَعَةُ مَعَاجِمَ)", "Две книги и один словарь", "Десять книг", "Пять тетрадей"], "correct": 0}'::jsonb,
      'Тарик отвечает: وَفِي خِزَانَتِي ثَمَانِيَةُ كُتُبٍ وَأَرْبَعَةُ مَعَاجِمَ.', 1, false, 'published', 1),
    (v_les22, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Как грамматически правильно задать вопрос «Сколько книг?» со словом «كَمْ»?', NULL,
      '{"options": ["كَمْ كِتَابًا؟", "كَمْ كُتُبٌ؟", "كَمْ الْكِتَابُ؟", "كَمْ كِتَابٍ؟"], "correct": 0}'::jsonb,
      'После вопросительного كَمْ имя ставится в единственном числе винительного падежа с танвином фатх: كَمْ كِتَابًا؟!', 1, false, 'published', 2),
    (v_les22, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Почему мы говорим «سَبْعَةُ أَيَّامٍ» (с буквой ة у числа 7), но «خَمْسُ صَلَوَاتٍ» (БЕЗ буквы ة у числа 5)?', NULL,
      '{"options": ["По правилу обратного рода чисел 3–10: يَوْمٌ — м.р. (число с ة), а صَلَاةٌ — ж.р. (число без ة)", "Это исключения без правила", "Зависит от времени суток", "После 5 буква ة никогда не пишется"], "correct": 0}'::jsonb,
      'Числа от 3 до 10 принимают противоположный род по отношению к единственному числу исчисляемого слова!', 2, false, 'published', 3),
    (v_les22, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.',
      '{"tts_text": "فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.", "options": ["فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.", "فِي الْيَوْمِ وَاللَّيْلَةِ خَمْسُ صَلَوَاتٍ.", "فِي شَقَّتِي ثَلَاثُ غُرَفٍ.", "فِي الدَّرْسِ عَشَرُ صَفَحَاتٍ."], "correct": 0}'::jsonb,
      'Прозвучало: فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.', 1, false, 'published', 4),
    (v_les22, v_s_ex, 'grammar_vocab', 'fill_blank', 'Выберите правильную форму числа «три» перед словом женского рода «غُرَفٍ» (от ед. ч. غُرْفَةٌ): «فِي شَقَّتِي ___ غُرَفٍ.»', 'فِي شَقَّتِي ___ غُرَفٍ.',
      '{"options": ["ثَلَاثُ", "ثَلَاثَةُ", "ثَلَاثًا", "ثَلَاثَانِ"], "correct": 0}'::jsonb,
      'Поскольку غُرْفَةٌ женского рода, числительное «три» берётся без ة: ثَلَاثُ غُرَفٍ!', 2, false, 'published', 5),
    (v_les22, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «В неделе семь дней»:', NULL,
      '{"target_tokens": ["فِي", "الْأُسْبُوعِ", "سَبْعَةُ", "أَيَّامٍ."], "distractors": ["سَبْعُ", "يَوْمًا"]}'::jsonb,
      'فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.', 2, false, 'published', 6),
    (v_les22, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте арабские числительные с цифрами:', NULL,
      '{"pairs": [{"left": "ثَلَاثَةٌ · أَرْبَعَةٌ", "right": "3 · 4"}, {"left": "خَمْسَةٌ · سِتَّةٌ", "right": "5 · 6"}, {"left": "سَبْعَةٌ · ثَمَانِيَةٌ", "right": "7 · 8"}, {"left": "تِسْعَةٌ · عَشَرَةٌ", "right": "9 · 10"}]}'::jsonb,
      'Отлично! Все числа от 3 до 10 освоены.', 1, false, 'published', 7),
    (v_les22, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Пять молитв»', NULL,
      '{"accepted": ["خَمْسُ صَلَوَاتٍ", "خمس صلوات"], "hint_words": ["خَمْسُ", "صَلَوَاتٍ", "خَمْسَةُ", "صَلَاةً"]}'::jsonb,
      'خَمْسُ صَلَوَاتٍ (صَلَاةٌ — ж.р., поэтому числительное без ة).', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 23 · Дни недели и расписание кружка (مَتَى؟)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c6, 3,
    'Урок 23 · Дни недели и учебное расписание',
    'الدَّرْسُ الثَّالِثُ وَالْعِشْرُونَ: أَيَّامُ الْأُسْبُوعِ وَالْجَدْوَلُ الدِّرَاسِيُّ',
    'standard',
    'Ясир и Тарик сверяют расписание уроков грамматики, чтения и письма по дням недели, а Амина и Марьям обсуждают пятничный день и выходной. Названия всех семи дней недели и вопрос مَتَى؟ («Когда?»).',
    18, 'published', 23
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 23
  RETURNING id INTO v_les23;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les23;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les23;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les23;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les23;
  DELETE FROM public.exercises WHERE lesson_id = v_les23;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les23, 'dialog', 'Сцена 1 · Ясир и Тарик изучают расписание на неделю', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les23, 'dialog', 'Сцена 2 · Амина и Марьям говорят о четверге, пятнице и субботе', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les23, 'vocabulary', 'Словарь урока (10 новых слов: 7 дней недели, مَتَى, جَدْوَلٌ, عُطْلَةٌ)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les23, 'grammar', 'Логика корней в названиях дней недели и вопрос مَتَى؟', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les23, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les23, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les23, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'هٰذَا جَدْوَلُ الدُّرُوسِ الْجَدِيدُ يَا طَارِقُ! مَتَى دَرْسُ الْقَوَاعِدِ؟', 'Вот новое расписание уроков, Тарик! Когда урок грамматики?', 'هٰذَا جَدْوَلُ الدُّرُوسِ الْجَدِيدُ يَا طَارِقُ! {br:180} مَتَى دَرْسُ الْقَوَاعِدِ؟', 1),
    (v_les23, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'دَرْسُ الْقَوَاعِدِ يَوْمَ الْأَحَدِ وَيَوْمَ الثُّلَاثَاءِ صَبَاحًا.', 'Урок грамматики в воскресенье и во вторник утром.', 'دَرْسُ الْقَوَاعِدِ يَوْمَ الْأَحَدِ وَيَوْمَ الثُّلَاثَاءِ صَبَاحًا.', 2),
    (v_les23, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'وَمَاذَا عِنْدَنَا يَوْمَ الِاثْنَيْنِ وَيَوْمَ الْأَرْبِعَاءِ؟', 'А что у нас в понедельник и в среду?', 'وَمَاذَا عِنْدَنَا يَوْمَ الِاثْنَيْنِ وَيَوْمَ الْأَرْبِعَاءِ؟', 3),
    (v_les23, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'يَوْمَ الِاثْنَيْنِ دَرْسُ الْقِرَاءَةِ، وَيَوْمَ الْأَرْبِعَاءِ دَرْسُ الْكِتَابَةِ وَالْإِمْلَاءِ.', 'В понедельник — урок чтения, а в среду — урок письма и диктанта.', 'يَوْمَ الِاثْنَيْنِ دَرْسُ الْقِرَاءَةِ، {br:180} وَيَوْمَ الْأَرْبِعَاءِ دَرْسُ الْكِتَابَةِ وَالْإِمْلَاءِ.', 4),

    (v_les23, v_s_d2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'مَتَى الْمُرَاجَعَةُ مَعَ الْأُسْتَاذَةِ سَلْمَى يَا آمِنَةُ؟', 'Когда повторение с устазой Сальмой, Амина?', 'مَتَى الْمُرَاجَعَةُ مَعَ الْأُسْتَاذَةِ سَلْمَى يَا آمِنَةُ؟', 5),
    (v_les23, v_s_d2, v_amina,  'b', 'آمِنَةُ', 'f', 'الْمُرَاجَعَةُ يَوْمَ الْخَمِيسِ. وَيَوْمُ الْجُمُعَةِ يَوْمٌ مُبَارَكٌ لِلصَّلَاةِ وَقِرَاءَةِ الْقُرْآنِ، وَيَوْمُ السَّبْتِ عُطْلَةٌ.', 'Повторение в четверг. А пятница — благословенный день для молитвы и чтения Корана, и суббота — выходной.', 'الْمُرَاجَعَةُ يَوْمَ الْخَمِيسِ. {br:180} وَيَوْمُ الْجُمُعَةِ يَوْمٌ مُبَارَكٌ لِلصَّلَاةِ وَقِرَاءَةِ الْقُرْآنِ، {br:160} وَيَوْمُ السَّبْتِ عُطْلَةٌ.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('مَتَى', 'когда?', 'мата̄', 'particle', 'Вопросительное слово времени; на конце пишется алиф максура (ى), читается протяжно [мата̄].', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('الْأَحَدُ', 'воскресенье (букв. «первый день»)', 'аль-ах̣аду', 'noun', 'm', 'و ح د', 'Однокоренное с числительным وَاحِدٌ (1): يَوْمُ الْأَحَدِ — воскресенье.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('الِاثْنَيْنِ', 'понедельник (букв. «второй день»)', 'аль-иснайни', 'noun', 'm', 'ث ن ي', 'Однокоренное с числительным اِثْنَانِ (2): يَوْمُ الِاثْنَيْنِ — понедельник.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('الثُّلَاثَاءُ', 'вторник (букв. «третий день»)', 'ас-суля̄са̄’у', 'noun', 'm', 'ث ل ث', 'Однокоренное с ثَلَاثَةٌ (3): يَوْمُ الثُّلَاثَاءِ — вторник.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('الْأَرْبِعَاءُ', 'среда (букв. «четвёртый день»)', 'аль-арби‘а̄’у', 'noun', 'm', 'ر ب ع', 'Однокоренное с أَرْبَعَةٌ (4): يَوْمُ الْأَرْبِعَاءِ — среда.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('الْخَمِيسُ', 'четверг (букв. «пятый день»)', 'аль-хамӣсу', 'noun', 'm', 'خ م س', 'Однокоренное с خَمْسَةٌ (5): يَوْمُ الْخَمِيسِ — четверг.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('الْجُمُعَةُ', 'пятница (день собрания на пятничную молитву)', 'аль-джуму‘ату', 'noun', 'f', 'ج م ع', 'От корня ج-م-ع («собираться вместе»): يَوْمُ الْجُمُعَةِ — день пятницы.', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('السَّبْتُ', 'суббота', 'ас-сабту', 'noun', 'm', 'س ب ت', 'يَوْمُ السَّبْتِ — суббота.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('جَدْوَلٌ', 'расписание, таблица, график', 'джадўалюн', 'noun', 'm', 'جَدَاوِلُ', 'ج د ل', 'جَدْوَلُ الدُّرُوسِ — расписание уроков.', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('عُطْلَةٌ', 'выходной день, каникулы', '‘утˤлятун', 'noun', 'f', 'عُطَلٌ', 'ع ط ل', 'يَوْمُ الْعُطْلَةِ — выходной день.', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'مَتَى دَرْسُ الْقَوَاعِدِ؟ — يَوْمَ الْأَحَدِ صَبَاحًا.', 'Когда урок грамматики? — В воскресенье утром.', 'مَتَى دَرْسُ الْقَوَاعِدِ؟ {br:180} يَوْمَ الْأَحَدِ صَبَاحًا.', 1),
    (w7, 'يَوْمُ الْجُمُعَةِ يَوْمٌ مُبَارَكٌ لِلْمُسْلِمِينَ.', 'Пятница — благословенный день для мусульман.', 'يَوْمُ الْجُمُعَةِ يَوْمٌ مُبَارَكٌ لِلْمُسْلِمِينَ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les23, w1, true, 'Вопросительное слово «когда?»', 1),
    (v_les23, w2, true, '1-й день (от وَاحِدٌ) — воскресенье', 2),
    (v_les23, w3, true, '2-й день (от اِثْنَانِ) — понедельник', 3),
    (v_les23, w4, true, '3-й день (от ثَلَاثَةٌ) — вторник', 4),
    (v_les23, w5, true, '4-й день (от أَرْبَعَةٌ) — среда', 5),
    (v_les23, w6, true, '5-й день (от خَمْسَةٌ) — четверг', 6),
    (v_les23, w7, true, 'День собрания (ج-م-ع) — пятница', 7),
    (v_les23, w8, true, 'يَوْمُ السَّبْتِ — суббота', 8),
    (v_les23, w9, true, 'جَدْوَلُ الدُّرُوسِ — расписание уроков', 9),
    (v_les23, w10, true, 'Выходной, каникулы', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les23, v_s_gr,
    'Как запомнить все 7 дней недели за одну минуту благодаря числам 1–5!',
    'أَيَّامُ الْأُسْبُوعِ وَالظَّرْفُ «يَوْمَ»',
    'То, что вы выучили числа от 1 до 5 в прошлом уроке, мгновенно открывает вам названия **первых пяти дней арабской недели** (отсчёт в арабской традиции начинается с **воскресенья**!):\n\n- **1 (`وَاحِدٌ`)** → **يَوْمُ الْأَحَدِ** (*воскресенье — день первый*)\n- **2 (`اِثْنَانِ`)** → **يَوْمُ الِاثْنَيْنِ** (*понедельник — день второй*)\n- **3 (`ثَلَاثَةٌ`)** → **يَوْمُ الثُّلَاثَاءِ** (*вторник — день третий*)\n- **4 (`أَرْبَعَةٌ`)** → **يَوْمُ الْأَرْبِعَاءِ** (*среда — день четвёртый*)\n- **5 (`خَمْسَةٌ`)** → **يَوْمُ الْخَمِيسِ** (*четверг — день пятый*)\n- **Пятница** — **يَوْمُ الْجُمُعَةِ** (день общего собрания в мечети, корень **ج-م-ع**)\n- **Суббота** — **يَوْمُ السَّبْتِ**.\n\n**Грамматическая тонкость**:\n- Если день недели является **подлежащим** (*«Пятница — благословенный день»*), слово **يَوْمُ** стоит с даммой: **يَوْمُ الْجُمُعَةِ يَوْمٌ مُبَارَكٌ.**\n- Если же мы отвечаем на вопрос **مَتَى؟** (*«В какой день? Когда?»*), слово **يَوْمَ** ставится в винительный падеж обстоятельства времени с фатхой (или с предлогом **فِي يَوْمِ**): **دَرْسُ الْقَوَاعِدِ يَوْمَ الْأَحَدِ.** (*Урок грамматики — в воскресенье.*)',
    '[
      {
        "caption": "Семь дней недели в идафе со словом يَوْم",
        "headers": ["День", "Как название дня (им. п.)", "В ответе на مَتَى؟ («в ...»)", "Связь с корнем"],
        "rows": [
          ["Воскресенье", "يَوْمُ الْأَحَدِ", "يَوْمَ الْأَحَدِ", "و - ح - د (1)"],
          ["Понедельник", "يَوْمُ الِاثْنَيْنِ", "يَوْمَ الِاثْنَيْنِ", "ث - ن - ي (2)"],
          ["Вторник", "يَوْمُ الثُّلَاثَاءِ", "يَوْمَ الثُّلَاثَاءِ", "ث - ل - ث (3)"],
          ["Среда", "يَوْمُ الْأَرْبِعَاءِ", "يَوْمَ الْأَرْبِعَاءِ", "ر - ب - ع (4)"],
          ["Четверг", "يَوْمُ الْخَمِيسِ", "يَوْمَ الْخَمِيسِ", "خ - م - س (5)"],
          ["Пятница", "يَوْمُ الْجُمُعَةِ", "يَوْمَ الْجُمُعَةِ", "ج - م - ع (собрание)"],
          ["Суббота", "يَوْمُ السَّبْتِ", "يَوْمَ السَّبْتِ", "س - ب - ت"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "يَوْمُ الْجُمُعَةِ يَوْمٌ مُبَارَكٌ. (Пятница — подлежащее с даммой)", "right": "نَلْتَقِي يَوْمَ الْجُمُعَةِ. (Встречаемся в пятницу — обстоятельство с фатхой)", "note": "Второе слово идафы (الْجُمُعَةِ، الْخَمِيسِ) всегда сохраняет родительный падеж!" }
    ]'::jsonb,
    '[
      { "ar": "مَتَى دَرْسُ الْقِرَاءَةِ؟ — يَوْمَ الِاثْنَيْنِ صَبَاحًا.", "ru": "Когда урок чтения? — В понедельник утром." },
      { "ar": "الْمُرَاجَعَةُ يَوْمَ الْخَمِيسِ، وَيَوْمُ السَّبْتِ عُطْلَةٌ.", "ru": "Повторение в четверг, а суббота — выходной." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les23, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу Ясира и Тарика: в какие дни проходит урок грамматики (دَرْسُ الْقَوَاعِدِ)?', NULL,
      '{"options": ["В воскресенье и во вторник утром (يَوْمَ الْأَحَدِ وَيَوْمَ الثُّلَاثَاءِ)", "Только в субботу", "В среду ночью", "В пятницу вечером"], "correct": 0}'::jsonb,
      'Тарик отвечает: دَرْسُ الْقَوَاعِدِ يَوْمَ الْأَحَدِ وَيَوْمَ الثُّلَاثَاءِ صَبَاحًا.', 1, false, 'published', 1),
    (v_les23, v_s_ex, 'grammar_vocab', 'ar2ru', 'Какой день недели по-арабски называется «يَوْمُ الْخَمِيسِ» (от корня числа 5 — خَمْسَةٌ)?', 'يَوْمُ الْخَمِيسِ',
      '{"options": ["Четверг", "Понедельник", "Пятница", "Воскресенье"], "correct": 0}'::jsonb,
      'Отсчёт идёт с воскресенья (1 — الْأَحَدُ), поэтому 5-й день (الْخَمِيسُ) — это четверг!', 1, false, 'published', 2),
    (v_les23, v_s_ex, 'grammar_vocab', 'ru2ar', 'Как по-арабски называется «среда» (четвёртый день от воскресенья)?', NULL,
      '{"options": ["يَوْمُ الْأَرْبِعَاءِ", "يَوْمُ الثُّلَاثَاءِ", "يَوْمُ الِاثْنَيْنِ", "يَوْمُ السَّبْتِ"], "correct": 0}'::jsonb,
      'От корня числа 4 (أَرْبَعَةٌ): يَوْمُ الْأَرْبِعَاءِ — среда.', 1, false, 'published', 3),
    (v_les23, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'دَرْسُ الْقَوَاعِدِ يَوْمَ الْأَحَدِ وَيَوْمَ الثُّلَاثَاءِ.',
      '{"tts_text": "دَرْسُ الْقَوَاعِدِ يَوْمَ الْأَحَدِ وَيَوْمَ الثُّلَاثَاءِ.", "options": ["دَرْسُ الْقَوَاعِدِ يَوْمَ الْأَحَدِ وَيَوْمَ الثُّلَاثَاءِ.", "يَوْمُ السَّبْتِ عُطْلَةٌ.", "الْمُرَاجَعَةُ يَوْمَ الْخَمِيسِ.", "هٰذَا جَدْوَلُ الدُّرُوسِ الْجَدِيدُ."], "correct": 0}'::jsonb,
      'Прозвучало: دَرْسُ الْقَوَاعِدِ يَوْمَ الْأَحَدِ وَيَوْمَ الثُّلَاثَاءِ.', 1, false, 'published', 4),
    (v_les23, v_s_ex, 'grammar_vocab', 'fill_blank', 'Вставьте вопросительное слово «Когда?»: «___ الْمُرَاجَعَةُ مَعَ الْأُسْتَاذَةِ سَلْمَى؟»', '___ الْمُرَاجَعَةُ مَعَ الْأُسْتَاذَةِ سَلْمَى؟',
      '{"options": ["مَتَى", "كَمْ", "لِمَنْ", "مَنْ"], "correct": 0}'::jsonb,
      'مَتَى؟ — «Когда?».', 1, false, 'published', 5),
    (v_les23, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Пятница — благословенный день»:', NULL,
      '{"target_tokens": ["يَوْمُ", "الْجُمُعَةِ", "يَوْمٌ", "مُبَارَكٌ."], "distractors": ["الْيَوْمُ", "الْمُبَارَكُ"]}'::jsonb,
      'يَوْمُ الْجُمُعَةِ (подлежащее-идафа) + يَوْمٌ مُبَارَكٌ (сказуемое с определением).', 2, false, 'published', 6),
    (v_les23, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте дни недели по порядку:', NULL,
      '{"pairs": [{"left": "الْأَحَدُ · الِاثْنَيْنِ", "right": "воскресенье · понедельник"}, {"left": "الثُّلَاثَاءُ · الْأَرْبِعَاءُ", "right": "вторник · среда"}, {"left": "الْخَمِيسُ · الْجُمُعَةُ", "right": "четверг · пятница"}, {"left": "السَّبْتُ · عُطْلَةٌ", "right": "суббота · выходной"}]}'::jsonb,
      'Великолепно!', 1, false, 'published', 7),
    (v_les23, v_s_ex, 'writing', 'translate_sentence', 'Переведите вопрос на арабский язык: «Когда урок чтения?»', NULL,
      '{"accepted": ["مَتَى دَرْسُ الْقِرَاءَةِ", "متى درس القراءة", "مَتَى دَرْسُ الْقِرَاءَةِ؟", "متى درس القراءة؟"], "hint_words": ["مَتَى", "دَرْسُ", "الْقِرَاءَةِ", "كَمْ", "الدَّرْسُ"]}'::jsonb,
      'مَتَى دَرْسُ الْقِرَاءَةِ؟', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 24 · Итог Модуля 1.2: ценность времени (Коран 62:9 + аль-Бухари № 6412)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c6, 4,
    'Урок 24 · Моё расписание и ценность времени (Итог Модуля 1.2)',
    'الدَّرْسُ الرَّابِعُ وَالْعِشْرُونَ: نِظَامُ الْمُسْلِمِ وَمُرَاجَعَةُ الْوَحْدَةِ الثَّانِيَةِ',
    'standard',
    'Выпускной урок Модуля 1.2: связный рассказ о распорядке недели студента, аят суры «Аль-Джуму’а» (62:9), знаменитый хадис аль-Бухари о двух великих милостях («Здоровье и свободное время») и подготовка к экзамену модуля.',
    22, 'draft', 24
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'draft', sort = 24
  RETURNING id INTO v_les24;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les24;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les24;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les24;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les24;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les24;
  DELETE FROM public.exercises WHERE lesson_id = v_les24;

  -- Проверенный источник 1: Коран, сура «Аль-Джуму’а» (62:9, Shamela aya_id=5186)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000124',
    'quran',
    'Призыв к пятничной молитве и поминанию Аллаха',
    'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِنْ يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ ۚ ذَٰلِكُمْ خَيْرٌ لَكُمْ إِنْ كُنْتُمْ تَعْلَمُونَ',
    'О те, которые уверовали! Когда возглашают призыв к молитве в пятничный день, то устремляйтесь к поминанию Аллаха и оставьте торговлю. Так будет лучше для вас, если бы вы только знали.',
    62, 'الجمعة', 'Аль-Джуму’а (Собрание / Пятница)', 9, 9,
    'shamela', 'quran:62:9 (aya_id=5186)',
    true, 'verified', now(),
    'Аят 62:9 сверен по мусхафу Хафс в Shamela (aya_id=5186). Озвучка — живое чтение шейха Махмуда Халиля аль-Хусари. Соответствует акыде и фикху ахлю-с-Сунна валь-Джамаа.'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_jumuah;

  -- Проверенный источник 2: Сахих аль-Бухари № 6412 (Shamela book_id=1681, page=9625)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, graded_by_scholar,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000125',
    'hadith',
    'Две милости, которые не ценят многие люди: здоровье и свободное время',
    'نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ',
    'Две милости, в отношении которых многие люди оказываются в убытке (не ценя их должным образом): здоровье и свободное время.',
    'Сахих аль-Бухари',
    '№ 6412 (Книга смягчения сердец — ар-Рикак, гл. 1)',
    'sahih',
    'Имам аль-Бухари',
    'shamela',
    'shamela:book_id=1681,page=9625; book_id=10486,page=5088',
    true, 'verified', now(),
    'Достоверный хадис Ибн Аббаса (да будет доволен ими обоими Аллах) по изданию ас-Султанийя «Сахих аль-Бухари» (8/88, book_id=1681, page=9625). Служит живым примером двойственного числа (نِعْمَتَانِ) и соответствует акыде ахлю-с-Сунна валь-Джамаа.'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_nimatan;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES
    (v_src_jumuah, v_les24, 'lesson', v_les24),
    (v_src_nimatan, v_les24, 'lesson', v_les24);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les24, 'dialog', 'Итоговый текст · Неделя студента: порядок в доме, молитве и учёбе', 'نَصُّ الْوَحْدَةِ الْخِتَامِيُّ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les24, 'vocabulary', 'Словарь урока (8 новых слов)', 'الْمُفْرَدَاتُ', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les24, 'grammar', 'Полный грамматический свод Модуля 1.2', 'مُلَخَّصُ قَوَاعِدِ الْوَحْدَةِ الثَّانِيَةِ', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les24, 'exercises', 'Обобщающий практикум по всем темам Модуля 1.2', 'التَّدْرِيبَاتُ الشَّامِلَةُ', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les24, 'final_check', 'Выпускная проверка Урока 24', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les24, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'أَسْكُنُ فِي شَقَّةٍ هَادِئَةٍ قَرِيبَةٍ مِنْ مَسْجِدِ الْحَيِّ، وَتِلْكَ مِئْذَنَتُهُ الْعَالِيَةُ أَمَامَ نَافِذَتِي.', 'Я живу в тихой квартире рядом с квартальной мечетью, и вон тот её высокий минарет перед моим окном.', 'أَسْكُنُ فِي شَقَّةٍ هَادِئَةٍ قَرِيبَةٍ مِنْ مَسْجِدِ الْحَيِّ، {br:180} وَتِلْكَ مِئْذَنَتُهُ الْعَالِيَةُ أَمَامَ نَافِذَتِي.', 1),
    (v_les24, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'لِي غُرْفَةٌ مُرَتَّبَةٌ، وَفِي خِزَانَتِي عَشَرَةُ كُتُبٍ وَدَفْتَرَانِ لِلُّغَةِ الْعَرَبِيَّةِ.', 'У меня прибранная комната, а в моём шкафу десять книг и две тетради по арабскому языку.', 'لِي غُرْفَةٌ مُرَتَّبَةٌ، {br:160} وَفِي خِزَانَتِي عَشَرَةُ كُتُبٍ وَدَفْتَرَانِ لِلُّغَةِ الْعَرَبِيَّةِ.', 2),
    (v_les24, v_s_d1, v_tariq,  'b', 'طَارِقٌ',  'm', 'فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ، وَفِي كُلِّ يَوْمٍ خَمْسُ صَلَوَاتٍ: نَبْدَأُ يَوْمَنَا فَجْرًا بِالْوُضُوءِ وَالصَّلَاةِ وَذِكْرِ اللَّهِ.', 'В неделе семь дней, и в каждом дне пять молитв: мы начинаем свой день на рассвете с омовения, молитвы и поминания Аллаха.', 'فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ، وَفِي كُلِّ يَوْمٍ خَمْسُ صَلَوَاتٍ: {br:180} نَبْدَأُ يَوْمَنَا فَجْرًا بِالْوُضُوءِ وَالصَّلَاةِ وَذِكْرِ اللَّهِ.', 3),
    (v_les24, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'الصِّحَّةُ وَالْفَرَاغُ نِعْمَتَانِ عَظِيمَتَانِ، وَالطَّالِبُ النَّشِيطُ يُحَافِظُ عَلَى وَقْتِهِ فِي الدِّرَاسَةِ وَالْعَمَلِ النَّافِعِ.', 'Здоровье и свободное время — две великие милости, и деятельный студент бережёт своё время в учёбе и полезном труде.', 'الصِّحَّةُ وَالْفَرَاغُ نِعْمَتَانِ عَظِيمَتَانِ، {br:180} وَالطَّالِبُ النَّشِيطُ يُحَافِظُ عَلَى وَقْتِهِ فِي الدِّرَاسَةِ وَالْعَمَلِ النَّافِعِ.', 4),
    (v_les24, v_s_d1, v_salma,  'b', 'سَلْمَى',  'f', 'وَيَوْمَ الْجُمُعَةِ نَسْتَمِعُ إِلَى الْخُطْبَةِ وَنَقْرَأُ الْقُرْآنَ، وَنَسْأَلُ اللَّهَ مِنْ رَحْمَتِهِ وَفَضْلِهِ.', 'А в пятницу мы слушаем проповедь, читаем Коран и просим у Аллаха Его милости и щедрости.', 'وَيَوْمَ الْجُمُعَةِ نَسْتَمِعُ إِلَى الْخُطْبَةِ وَنَقْرَأُ الْقُرْآنَ، {br:180} وَنَسْأَلُ اللَّهَ مِنْ رَحْمَتِهِ وَفَضْلِهِ.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, dual_ar, plural_ar, root, grammar_notes, status) VALUES
    ('نِعْمَةٌ', 'милость, благо, дар (от Аллаха)', 'ни‘матун', 'noun', 'f', 'نِعْمَتَانِ', 'نِعَمٌ', 'ن ع م', 'В хадисе аль-Бухари открывает фразу в двойственном числе: نِعْمَتَانِ (две милости)!', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('صِحَّةٌ', 'здоровье', 'сˤих̣х̣атун', 'noun', 'f', 'ص ح ح', 'От того же корня ص-ح-ح, что и слово صَحِيحٌ (достоверный, здоровый, правильный)!', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('فَرَاغٌ', 'свободное время, досуг', 'фара̄гъун', 'noun', 'm', 'ف ر غ', 'وَقْتُ الْفَرَاغِ — свободное от обязательных забот время.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('ذِكْرٌ', 'поминание (Аллаха); напоминание', 'зикрун', 'noun', 'm', 'أَذْكَارٌ', 'ذ ك ر', 'В аяте 62:9: فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ — устремляйтесь к поминанию Аллаха.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('نِظَامٌ', 'порядок, распорядок, система', 'низˤа̄мун', 'noun', 'm', 'ن ظ م', 'نِظَامُ الْيَوْمِ — распорядок дня.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مُنَظَّمٌ', 'упорядоченный, организованный', 'муназˤзˤамун', 'adj', 'm', 'ن ظ م', 'وَقْتٌ مُنَظَّمٌ — организованное время (ж.р. مُنَظَّمَةٌ).', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('نَشِيطٌ', 'деятельный, бодрый, энергичный', 'нашӣтˤун', 'adj', 'm', 'ن ش ط', 'Женский род: نَشِيطَةٌ (طَالِبَةٌ نَشِيطَةٌ).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('عَظِيمٌ', 'великий, огромный', '‘азˤӣмун', 'adj', 'm', 'ع ظ م', 'В двойственном числе ж.р.: نِعْمَتَانِ عَظِيمَتَانِ (две великие милости).', 'published') RETURNING id INTO w8;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'الصِّحَّةُ وَالْفَرَاغُ نِعْمَتَانِ عَظِيمَتَانِ.', 'Здоровье и свободное время — две великие милости.', 'الصِّحَّةُ وَالْفَرَاغُ نِعْمَتَانِ عَظِيمَتَانِ.', 1),
    (w7, 'الطَّالِبُ النَّشِيطُ يُحَافِظُ عَلَى وَقْتِهِ.', 'Деятельный ученик бережёт своё время.', 'الطَّالِبُ النَّشِيطُ يُحَافِظُ عَلَى وَقْتِهِ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les24, w1, true, 'Дв. ч. نِعْمَتَانِ · мн. ч. نِعَمٌ', 1),
    (v_les24, w2, true, 'الصِّحَّةُ — здоровье', 2),
    (v_les24, w3, true, 'الْفَرَاغُ — свободное время', 3),
    (v_les24, w4, true, 'ذِكْرُ اللَّهِ — поминание Аллаха', 4),
    (v_les24, w5, true, 'نِظَامُ الْيَوْمِ — распорядок дня', 5),
    (v_les24, w6, true, 'Организованный, упорядоченный', 6),
    (v_les24, w7, true, 'طَالِبٌ نَشِيطٌ — бодрый студент', 7),
    (v_les24, w8, true, 'نِعْمَتَانِ عَظِيمَتَانِ', 8);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les24, v_s_gr,
    'Полный грамматический арсенал Модуля 1.2 (Уроки 13–24)',
    'حَصِيلَةُ الْوَحْدَةِ الثَّانِيَةِ',
    'Вы завершили **Модуль 1.2** — это уже **24 полноценных урока Уровня 1** и свыше **215 активных арабских слов и выражений**! Посмотрите, как хадис Ибн Аббаса из «Сахиха» аль-Бухари соединяет грамматику этого модуля в одной живой пророческой фразе:\n\n- **نِعْمَتَانِ** — *две милости* (изученное вами **двойственное число** от **نِعْمَةٌ** с переходом **ة → ت + ـَانِ**).\n- **فِيهِمَا** — *в обеих из них* (предлог **فِي** + двойственное слитное местоимение **ـهِمَا**).\n- **الصِّحَّةُ وَالْفَرَاغُ** — *здоровье и свободное время* (определённые имена с солнечной буквой **ص** и лунной буквой **ف**).\n\nПосле завершения проверки этого урока откройте раздел **«🎓 Экзамены и уровень»**, где вас ждут **Экзамен по Главе 6** и **Итоговый экзамен Модуля 1.2**!',
    '[
      {
        "caption": "Сводная таблица всех грамматических тем Модуля 1.2",
        "headers": ["Глава", "Грамматическая тема", "Ключевой образец"],
        "rows": [
          ["Глава 4", "Обладание عِنْدِي / لِي", "عِنْدِي شَقَّةٌ هَادِئَةٌ · لِي غُرْفَةٌ مُرَتَّبَةٌ"],
          ["Глава 4", "Определение الـ + الـ vs сказуемое", "الْغُرْفَةُ النَّظِيفَةُ vs الْغُرْفَةُ نَظِيفَةٌ."],
          ["Глава 4", "Дальние указательные ذٰلِكَ / تِلْكَ", "ذٰلِكَ مَسْجِدٌ، وَتِلْكَ مِئْذَنَةٌ عَالِيَةٌ."],
          ["Глава 5", "Местоимения 3 л. ـهُ (ـهِ) / ـهَا", "ثَوْبُهُ أَبْيَضُ · فِي بَيْتِهِ · غُرْفَتُهَا"],
          ["Глава 5", "Предлоги إِلَى · قَبْلَ · بَعْدَ и время", "إِلَى الْمَسْجِدِ قَبْلَ الْأَذَانِ · صَبَاحًا وَمَسَاءً"],
          ["Глава 6", "Двойственное число (ـَانِ / ـَيْنِ)", "كِتَابَانِ جَدِيدَانِ · نِعْمَتَانِ عَظِيمَتَانِ"],
          ["Глава 6", "Числа 3–10, كَمْ؟ и 7 дней недели (مَتَى؟)", "كَمْ يَوْمًا؟ — سَبْعَةُ أَيَّامٍ · يَوْمَ الْجُمُعَةِ"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "نِعْمَةٌ وَاحِدَةٌ (одна милость)", "right": "نِعْمَتَانِ عَظِيمَتَانِ (две великие милости) → نِعَمٌ كَثِيرَةٌ (многие милости)", "note": "Единственное, двойственное и ломаное множественное число одного слова." }
    ]'::jsonb,
    '[
      { "ar": "الصِّحَّةُ وَالْفَرَاغُ نِعْمَتَانِ عَظِيمَتَانِ.", "ru": "Здоровье и свободное время — две великие милости." },
      { "ar": "فِي خِزَانَتِي عَشَرَةُ كُتُبٍ وَدَفْتَرَانِ.", "ru": "В моём шкафу десять книг и две тетради." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les24, v_s_ex, 'reading', 'reading_comprehension', 'Прочитайте строку из итогового текста и ответьте, что находится в шкафу у Ясира:', 'لِي غُرْفَةٌ مُرَتَّبَةٌ، وَفِي خِزَانَتِي عَشَرَةُ كُتُبٍ وَدَفْتَرَانِ لِلُّغَةِ الْعَرَبِيَّةِ.',
      '{"passage_ru": "", "options": ["Десять книг и две тетради по арабскому языку", "Только три ручки", "Старые часы и зеркало", "Один словарь"], "correct": 0}'::jsonb,
      'عَشَرَةُ كُتُبٍ (10 книг) وَدَفْتَرَانِ (и 2 тетради).', 1, false, 'published', 1),
    (v_les24, v_s_ex, 'grammar_vocab', 'ar2ru', 'О каких двух милостях («نِعْمَتَانِ») говорится в достоверном хадисе Ибн Аббаса («Сахих аль-Бухари» № 6412)?', 'نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ',
      '{"options": ["Здоровье и свободное время (الصِّحَّةُ وَالْفَرَاغُ)", "Дом и торговля", "Пища и одежда", "Поездка и отдых"], "correct": 0}'::jsonb,
      'الصِّحَّةُ — здоровье, وَالْفَرَاغُ — и свободное время.', 1, false, 'published', 2),
    (v_les24, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Разберите фразу из текста «تِلْكَ مِئْذَنَتُهُ الْعَالِيَةُ» («то — её [мечети] высокий минарет»): почему у слова «الْعَالِيَةُ» есть артикль الـ, хотя у «مِئْذَنَتُهُ» артикля нет?', 'تِلْكَ مِئْذَنَتُهُ الْعَالِيَةُ',
      '{"options": ["Потому что слово со слитным местоимением (مِئْذَنَتُهُ) уже является грамматически определённым, и его определение получает الـ!", "Это исключение только для слова минарет", "После تِلْكَ всегда ставится два артикля", "Это сказуемое"], "correct": 0}'::jsonb,
      'Любое существительное со слитным местоимением (بَيْتِي، ثَوْبُهُ، مِئْذَنَتُهُ) является ОПРЕДЕЛЁННЫМ, поэтому его согласованное прилагательное ставится с артиклем الـ: ثَوْبُهُ الْأَبْيَضُ، مِئْذَنَتُهُ الْعَالِيَةُ!', 2, false, 'published', 3),
    (v_les24, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'الصِّحَّةُ وَالْفَرَاغُ نِعْمَتَانِ عَظِيمَتَانِ.',
      '{"tts_text": "الصِّحَّةُ وَالْفَرَاغُ نِعْمَتَانِ عَظِيمَتَانِ.", "options": ["الصِّحَّةُ وَالْفَرَاغُ نِعْمَتَانِ عَظِيمَتَانِ.", "لِي غُرْفَةٌ مُرَتَّبَةٌ.", "فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.", "الطَّالِبُ النَّشِيطُ يُحَافِظُ عَلَى وَقْتِهِ."], "correct": 0}'::jsonb,
      'Прозвучало: الصِّحَّةُ وَالْفَرَاغُ نِعْمَتَانِ عَظِيمَتَانِ.', 1, false, 'published', 4),
    (v_les24, v_s_ex, 'grammar_vocab', 'fill_blank', 'Выберите правильную форму числительного 10 перед словом «كُتُبٍ» (от ед. ч. мужского рода كِتَابٌ): «فِي خِزَانَتِي ___ كُتُبٍ.»', 'فِي خِزَانَتِي ___ كُتُبٍ.',
      '{"options": ["عَشَرَةُ", "عَشْرُ", "عَشَرَتَانِ", "عَشَرَةً"], "correct": 0}'::jsonb,
      'Поскольку كِتَابٌ мужского рода, числительное 10 принимает форму с ة: عَشَرَةُ كُتُبٍ.', 2, false, 'published', 5),
    (v_les24, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Здоровье и свободное время — две великие милости»:', NULL,
      '{"target_tokens": ["الصِّحَّةُ", "وَالْفَرَاغُ", "نِعْمَتَانِ", "عَظِيمَتَانِ."], "distractors": ["نِعْمَةٌ", "عَظِيمَانِ"]}'::jsonb,
      'نِعْمَتَانِ عَظِيمَتَانِ — двойственное число женского рода.', 2, false, 'published', 6),
    (v_les24, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте ключевые слова выпускного урока с их переводом:', NULL,
      '{"pairs": [{"left": "نِعْمَتَانِ", "right": "две милости"}, {"left": "الصِّحَّةُ", "right": "здоровье"}, {"left": "الْفَرَاغُ", "right": "свободное время"}, {"left": "ذِكْرُ اللَّهِ", "right": "поминание Аллаха"}]}'::jsonb,
      'Превосходно!', 1, false, 'published', 7),
    (v_les24, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «В неделе семь дней и в сутках пять молитв»', NULL,
      '{"accepted": ["فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ وَفِي الْيَوْمِ خَمْسُ صَلَوَاتٍ", "في الأسبوع سبعة أيام وفي اليوم خمس صلوات", "فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ، وَفِي الْيَوْمِ خَمْسُ صَلَوَاتٍ."], "hint_words": ["فِي", "الْأُسْبُوعِ", "سَبْعَةُ", "أَيَّامٍ", "وَفِي", "الْيَوْمِ", "خَمْسُ", "صَلَوَاتٍ"]}'::jsonb,
      'فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ وَفِي الْيَوْمِ خَمْسُ صَلَوَاتٍ.', 2, false, 'published', 8),
    (v_les24, v_s_ex, 'writing', 'writing_prompt', 'Итоговое эссе Модуля 1.2: напишите 3–4 предложения о своём доме/комнате, квартальной мечети и своём недельном расписании уроков (используйте числа, дни недели или время суток):', NULL,
      '{"min_words": 7, "required_any": ["بيت", "شقة", "غرفة", "مسجد", "المسجد", "أسبوع", "الأسبوع", "يوم", "الأحد", "الجمعة", "صباحا", "مساء", "كتب", "دفتران", "صلوات"], "sample_answer": "عِنْدِي غُرْفَةٌ هَادِئَةٌ وَمُرَتَّبَةٌ، وَفِيهَا مَكْتَبٌ وَدَفْتَرَانِ وَخَمْسَةُ كُتُبٍ. أَذْهَبُ إِلَى مَسْجِدِ الْحَيِّ قَبْلَ الْأَذَانِ. دَرْسُ اللُّغَةِ الْعَرَبِيَّةِ يَوْمَ الْأَحَدِ وَيَوْمَ الْخَمِيسِ صَبَاحًا.", "hint_words": ["عِنْدِي", "غُرْفَةٌ", "مُرَتَّبَةٌ،", "وَفِيهَا", "دَفْتَرَانِ", "وَخَمْسَةُ", "كُتُبٍ.", "أَذْهَبُ", "إِلَى", "الْمَسْجِدِ", "قَبْلَ", "الْأَذَانِ.", "الدَّرْسُ", "يَوْمَ", "الْأَحَدِ", "صَبَاحًا."]}'::jsonb,
      'Поздравляем! Вы полностью прошли все 12 уроков Модуля 1.2.', 3, false, 'published', 9);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les24;

  -- Экзамен после Главы 6
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000123',
    'chapter', v_l1, v_m12, v_c6,
    'Экзамен после Главы 6 · Двойственное число, счёт 1–10 и дни недели',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';

  -- Итоговый экзамен после всего Модуля 1.2 (Уроки 13–24)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000124',
    'module', v_l1, v_m12, NULL,
    'Итоговый экзамен Модуля 1.2 · Дом, мечеть, чистота, числа и расписание',
    '{"question_count": 15}'::jsonb, 20, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, module_id = EXCLUDED.module_id, status = 'published';

END $$;
