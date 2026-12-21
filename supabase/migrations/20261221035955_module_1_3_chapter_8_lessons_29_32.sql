-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 1 · Модуль 1.3 · Глава 8 (Уроки 29–32)
-- Тема: «Гостеприимство и дозволенная трапеза» — отрицание с لَيْسَ / لَيْسَتْ,
-- адаб еды правой рукой (Бухари № 5376, Муслим № 2022), покупки на рынке
-- (بِكَمْ؟ · مِنْ فَضْلِكَ · جَزَاكَ اللَّهُ خَيْرًا), сура «Аль-Бакара» (2:172)
-- и хадис о почёте гостю (Бухари № 6018, Муслим № 47)
-- ============================================================================

DO $$
DECLARE
  v_l1 integer;
  v_m13 integer;
  v_c8 integer;

  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  v_les29 integer;
  v_les30 integer;
  v_les31 integer;
  v_les32 integer;

  v_s_d1 integer;
  v_s_d2 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_yamin uuid;
  v_src_baqara172 uuid;
  v_src_dayf uuid;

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
    v_m13, 2,
    'Глава 8 · Гостеприимство и дозволенная трапеза',
    'الْفَصْلُ الثَّامِنُ: إِكْرَامُ الضَّيْفِ وَآدَابُ الطَّعَامِ',
    'Угощение гостя, отрицание لَيْسَ, пророческий этикет трапезы и вежливый диалог на рынке',
    'published', 8
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 8
  RETURNING id INTO v_c8;

  -- ==========================================================================
  -- УРОК 29 · Угощение для гостя (لَيْسَ / لَيْسَتْ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c8, 1,
    'Урок 29 · Угощение для дорогого гостя',
    'الدَّرْسُ التَّاسِعُ وَالْعِشْرُونَ: طَعَامُ الضَّيْفِ وَالنَّفْيُ بِـ «لَيْسَ»',
    'standard',
    'Тарик угощает Ясира финиками, мёдом, свежим хлебом и горячим чаем, а Амина накрывает стол для Марьям и устазы Сальмы. Отрицание именного предложения глаголом-связкой لَيْسَ (м.р.) и لَيْسَتْ (ж.р.).',
    18, 'published', 29
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 29
  RETURNING id INTO v_les29;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les29;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les29;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les29;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les29;
  DELETE FROM public.exercises WHERE lesson_id = v_les29;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les29, 'dialog', 'Сцена 1 · Тарик принимает Ясира за домашним столом', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les29, 'dialog', 'Сцена 2 · Амина угощает Марьям свежими фруктами и молоком', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les29, 'vocabulary', 'Словарь урока (11 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les29, 'grammar', 'Отрицание именного предложения: لَيْسَ (м.р.) и لَيْسَتْ (ж.р.)', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les29, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les29, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les29, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'تَفَضَّلْ إِلَى الْمَائِدَةِ يَا يَاسِرُ! عِنْدَنَا خُبْزٌ طَازَجٌ، وَلَحْمٌ طَيِّبٌ، وَتَمْرٌ وَعَسَلٌ.', 'Проходи к столу, Ясир! У нас свежий хлеб, вкусное мясо, финики и мёд.', 'تَفَضَّلْ إِلَى الْمَائِدَةِ يَا يَاسِرُ! {br:180} عِنْدَنَا خُبْزٌ طَازَجٌ، وَلَحْمٌ طَيِّبٌ، وَتَمْرٌ وَعَسَلٌ.', 1),
    (v_les29, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'مَا شَاءَ اللَّهُ، الطَّعَامُ طَيِّبٌ جِدًّا! هَلِ الشَّايُ بَارِدٌ؟', 'МашаАллах, еда очень вкусная! Чай холодный?', 'مَا شَاءَ اللَّهُ، الطَّعَامُ طَيِّبٌ جِدًّا! {br:180} هَلِ الشَّايُ بَارِدٌ؟', 2),
    (v_les29, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'لَا، الشَّايُ لَيْسَ بَارِدًا، بَلْ هُوَ حَارٌّ، وَاللَّبَنُ بَارِدٌ وَطَازَجٌ.', 'Нет, чай не холодный, напротив — он горячий, а молоко прохладное и свежее.', 'لَا، الشَّايُ لَيْسَ بَارِدًا، {br:160} بَلْ هُوَ حَارٌّ، وَاللَّبَنُ بَارِدٌ وَطَازَجٌ.', 3),

    (v_les29, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'تَفَضَّلِي يَا مَرْيَمُ! هٰذِهِ فَاكِهَةٌ طَازَجَةٌ، وَهٰذَا شَرَابٌ طَبِيعِيٌّ مَعَ الْعَسَلِ.', 'Угощайся, Марьям! Вот свежие фрукты, а это натуральный напиток с мёдом.', 'تَفَضَّلِي يَا مَرْيَمُ! {br:180} هٰذِهِ فَاكِهَةٌ طَازَجَةٌ، وَهٰذَا شَرَابٌ طَبِيعِيٌّ مَعَ الْعَسَلِ.', 4),
    (v_les29, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'سَلِمَتْ يَدَاكِ يَا آمِنَةُ! الْفَاكِهَةُ لَيْسَتْ قَدِيمَةً، بَلْ هِيَ طَازَجَةٌ وَحُلْوَةٌ.', 'Да будут благополучны твои руки, Амина! Фрукты не старые, напротив — они свежие и сладкие.', 'سَلِمَتْ يَدَاكِ يَا آمِنَةُ! {br:180} الْفَاكِهَةُ لَيْسَتْ قَدِيمَةً، بَلْ هِيَ طَازَجَةٌ وَحُلْوَةٌ.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('طَعَامٌ', 'еда, пища, кушанье', 'тˤа‘а̄мун', 'noun', 'm', 'أَطْعِمَةٌ', 'ط ع م', 'طَعَامٌ طَيِّبٌ — благая, вкусная пища.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('شَرَابٌ', 'напиток, питьё', 'шара̄бун', 'noun', 'm', 'أَشْرِبَةٌ', 'ش ر ب', 'От корня ش-ر-ب («пить»).', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('خُبْزٌ', 'хлеб', 'хубзун', 'noun', 'm', 'خ ب ز', 'خُبْزٌ طَازَجٌ — свежий хлеб.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('تَمْرٌ', 'финики (собирательное)', 'тамрун', 'noun', 'm', 'تُمُورٌ', 'ت م ر', 'Один финик: تَمْرَةٌ (ж.р.).', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('لَبَنٌ', 'молоко; простокваша, кефир', 'лябанун', 'noun', 'm', 'أَلْبَانٌ', 'ل ب ن', 'В классическом арабском и Коране لَبَنٌ — чистое молоко.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('شَايٌ', 'чай', 'ша̄йун', 'noun', 'm', 'شَايٌ حَارٌّ — горячий чай.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('عَسَلٌ', 'мёд', '‘асалюн', 'noun', 'm', 'ع س ل', 'Мужской род в классической Фусхе (в Коране упомянут как исцеление для людей).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('فَاكِهَةٌ', 'фрукты, плоды', 'фа̄киhатун', 'noun', 'f', 'فَوَاكِهُ', 'ف ك ه', 'Женский род: فَاكِهَةٌ طَازَجَةٌ.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('لَحْمٌ', 'мясо', 'лях̣мун', 'noun', 'm', 'لُحُومٌ', 'ل ح م', 'لَحْمٌ حَلَالٌ — дозволенное мясо.', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('طَازَجٌ', 'свежий (о продуктах, хлебе, фруктах)', 'тˤа̄заджун', 'adj', 'm', 'Женский род: طَازَجَةٌ.', 'published') RETURNING id INTO w10;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('لَيْسَ', 'не является (отрицание именного предложения)', 'ляйса', 'verb', 'ل ي س', 'Для м.р. (هُوَ) — لَيْسَ, для ж.р. (هِيَ) — لَيْسَتْ. Переводит именное сказуемое в винительный падеж (танвин фатх): لَيْسَ بَارِدًا!', 'published') RETURNING id INTO w11;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w11, 'الشَّايُ لَيْسَ بَارِدًا، وَالْفَاكِهَةُ لَيْسَتْ قَدِيمَةً.', 'Чай не холодный, а фрукты не старые.', 'الشَّايُ لَيْسَ بَارِدًا، {br:180} وَالْفَاكِهَةُ لَيْسَتْ قَدِيمَةً.', 1),
    (w3, 'عَلَى الْمَائِدَةِ خُبْزٌ طَازَجٌ وَتَمْرٌ وَعَسَلٌ.', 'На столе свежий хлеб, финики и мёд.', 'عَلَى الْمَائِدَةِ خُبْزٌ طَازَجٌ وَتَمْرٌ وَعَسَلٌ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les29, w1, true, 'Мн. ч. أَطْعِمَةٌ', 1),
    (v_les29, w2, true, 'Мн. ч. أَشْرِبَةٌ', 2),
    (v_les29, w3, true, 'خُبْزٌ طَازَجٌ — свежий хлеб', 3),
    (v_les29, w4, true, '1 финик: تَمْرَةٌ', 4),
    (v_les29, w5, true, 'Молоко / кисломолочный напиток', 5),
    (v_les29, w6, true, 'شَايٌ حَارٌّ — горячий чай', 6),
    (v_les29, w7, true, 'Натуральный мёд', 7),
    (v_les29, w8, true, 'Мн. ч. فَوَاكِهُ', 8),
    (v_les29, w9, true, 'Мн. ч. لُحُومٌ', 9),
    (v_les29, w10, true, 'Свежий (о пище)', 10),
    (v_les29, w11, true, 'لَيْسَ (м.р.) / لَيْسَتْ (ж.р.) + вин. п.', 11);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les29, v_s_gr,
    'Отрицание именного предложения со словом لَيْسَ / لَيْسَتْ («не является»)',
    'نَفْيُ الْجُمْلَةِ الِاسْمِيَّةِ بِـ «لَيْسَ»',
    'Чтобы сказать по-арабски *«Чай НЕ холодный»* или *«Комната НЕ тесная»*, нельзя просто поставить частицу `لَا`! Для отрицания именного предложения используется особое слово-связка **لَيْسَ**:\n\n1. **Согласование по роду**:\n   - с подлежащим **мужского рода** — **لَيْسَ**: **الشَّايُ لَيْسَ بَارِدًا.** (*Чай не холодный.*)\n   - с подлежащим **женского рода** — **لَيْسَتْ**: **الْغُرْفَةُ لَيْسَتْ ضَيِّقَةً.** (*Комната не тесная.*)\n2. **Главный грамматический секрет لَيْسَ**: слово-сказуемое после **لَيْسَ / لَيْسَتْ** переходит из именительного падежа (`بَارِدٌ`, `ضَيِّقَةٌ`) в **винительный падеж с танвином фатх** (`بَارِدًا`, `ضَيِّقَةً`)!\n3. Если же сказуемое состоит из **предлога с именем** (`فِي الْبَيْتِ`, `عَلَى الْمَائِدَةِ`), то предлог продолжает управлять своим родительным падежом: **طَارِقٌ لَيْسَ فِي الْفَصْلِ.** (*Тарик не в классе.*)',
    '[
      {
        "caption": "Превращение утвердительного предложения в отрицательное с لَيْسَ",
        "headers": ["Утверждение (+)", "Отрицание с لَيْسَ (−)", "Что изменилось"],
        "rows": [
          ["الشَّايُ بَارِدٌ.", "الشَّايُ لَيْسَ بَارِدًا.", "м.р. لَيْسَ + танвин фатх بَارِدًا"],
          ["الْفَاكِهَةُ قَدِيمَةٌ.", "الْفَاكِهَةُ لَيْسَتْ قَدِيمَةً.", "ж.р. لَيْسَتْ + танвин фатх قَدِيمَةً"],
          ["الْمَسْجِدُ بَعِيدٌ.", "الْمَسْجِدُ لَيْسَ بَعِيدًا.", "м.р. لَيْسَ + танвин фатх بَعِيدًا"],
          ["الْكِتَابُ عَلَى الْمَكْتَبِ.", "الْكِتَابُ لَيْسَ عَلَى الْمَكْتَبِ.", "предложная группа не меняется"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "الشَّايُ بَارِدٌ. (танвин дамм — ٌ)", "right": "الشَّايُ لَيْسَ بَارِدًا. (танвин фатх с Алифом — ًا!)", "note": "После لَيْسَ одиночное имя-сказуемое всегда ставится в винительный падеж (خَبَرُ لَيْسَ مَنْصُوبٌ)." }
    ]'::jsonb,
    '[
      { "ar": "الشَّايُ لَيْسَ بَارِدًا، بَلْ هُوَ حَارٌّ.", "ru": "Чай не холодный, напротив — он горячий." },
      { "ar": "الْمَدْرَسَةُ لَيْسَتْ بَعِيدَةً عَنْ بَيْتِنَا.", "ru": "Школа не далеко от нашего дома." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les29, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу Тарика и Ясира: какой напиток на столе горячий, а какой прохладный?', NULL,
      '{"options": ["Чай горячий, а молоко прохладное и свежее", "Молоко горячее, а чай холодный", "Оба напитка холодные", "На столе только вода"], "correct": 0}'::jsonb,
      'Тарик говорит: الشَّايُ لَيْسَ بَارِدًا، بَلْ هُوَ حَارٌّ، وَاللَّبَنُ بَارِدٌ وَطَازَجٌ.', 1, false, 'published', 1),
    (v_les29, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Выберите грамматически безупречный перевод фразы «Чай не холодный.»:', NULL,
      '{"options": ["الشَّايُ لَيْسَ بَارِدًا.", "الشَّايُ لَيْسَ بَارِدٌ.", "الشَّايُ لَيْسَتْ بَارِدًا.", "الشَّايُ لَا بَارِدٌ."], "correct": 0}'::jsonb,
      'الشَّايُ — м.р. (لَيْسَ), а сказуемое после لَيْسَ ставится в винительный падеж с танвином фатх: بَارِدًا!', 1, false, 'published', 2),
    (v_les29, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Какую форму связки нужно выбрать для подлежащего женского рода «الْغُرْفَةُ ___ ضَيِّقَةً» («Комната не тесная»)?', 'الْغُرْفَةُ ___ ضَيِّقَةً.',
      '{"options": ["لَيْسَتْ", "لَيْسَ", "لَا", "مَاذَا"], "correct": 0}'::jsonb,
      'С подлежащим женского рода используется форма لَيْسَتْ.', 1, false, 'published', 3),
    (v_les29, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'الشَّايُ لَيْسَ بَارِدًا، بَلْ هُوَ حَارٌّ.',
      '{"tts_text": "الشَّايُ لَيْسَ بَارِدًا، بَلْ هُوَ حَارٌّ.", "options": ["الشَّايُ لَيْسَ بَارِدًا، بَلْ هُوَ حَارٌّ.", "عِنْدَنَا خُبْزٌ طَازَجٌ وَتَمْرٌ وَعَسَلٌ.", "الْفَاكِهَةُ لَيْسَتْ قَدِيمَةً.", "هٰذِهِ فَاكِهَةٌ طَازَجَةٌ."], "correct": 0}'::jsonb,
      'Прозвучало: الشَّايُ لَيْسَ بَارِدًا، بَلْ هُوَ حَارٌّ.', 1, false, 'published', 4),
    (v_les29, v_s_ex, 'grammar_vocab', 'fill_blank', 'Поставьте сказуемое в правильный падеж после لَيْسَ: «الْمَسْجِدُ لَيْسَ ___ عَنْ بَيْتِنَا.» («Мечеть не далека от нашего дома»):', 'الْمَسْجِدُ لَيْسَ ___ عَنْ بَيْتِنَا.',
      '{"options": ["بَعِيدًا", "بَعِيدٌ", "بَعِيدٍ", "بَعِيدَةً"], "correct": 0}'::jsonb,
      'После لَيْسَ сказуемое мужского рода принимает танвин фатх с Алифом: بَعِيدًا.', 2, false, 'published', 5),
    (v_les29, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Фрукты не старые, напротив — они свежие»:', NULL,
      '{"target_tokens": ["الْفَاكِهَةُ", "لَيْسَتْ", "قَدِيمَةً،", "بَلْ", "هِيَ", "طَازَجَةٌ."], "distractors": ["لَيْسَ", "قَدِيمَةٌ"]}'::jsonb,
      'После لَيْسَتْ — винительный падеж قَدِيمَةً, а в новом предложении بَلْ هِيَ طَازَجَةٌ — обычный именительный падеж!', 2, false, 'published', 6),
    (v_les29, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте названия продуктов и блюд с переводом:', NULL,
      '{"pairs": [{"left": "خُبْزٌ · لَحْمٌ", "right": "хлеб · мясо"}, {"left": "تَمْرٌ · عَسَلٌ", "right": "финики · мёд"}, {"left": "لَبَنٌ · شَايٌ", "right": "молоко · чай"}, {"left": "فَاكِهَةٌ طَازَجَةٌ", "right": "свежие фрукты"}]}'::jsonb,
      'Прекрасно!', 1, false, 'published', 7),
    (v_les29, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Чай не холодный»', NULL,
      '{"accepted": ["الشَّايُ لَيْسَ بَارِدًا", "الشاي ليس باردا", "الشَّايُ لَيْسَ بَارِدًا."], "hint_words": ["الشَّايُ", "لَيْسَ", "بَارِدًا", "بَارِدٌ", "لَيْسَتْ"]}'::jsonb,
      'الشَّايُ لَيْسَ بَارِدًا.', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 30 · Адаб еды и питья (Бухари № 5376, Муслим № 2022 · Парные части тела)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c8, 2,
    'Урок 30 · Пророческий адаб еды и питья',
    'الدَّرْسُ الثَّلَاثُونَ: آدَابُ الطَّعَامِ وَالشَّرَابِ',
    'standard',
    'Устаз Мансур обедает со студентами и напоминает хадис аль-Бухари и Муслима о поминании имени Аллаха и еде правой рукой, а Амина и Марьям готовят завтрак. Женский род парных частей тела (الْيَدُ الْيُمْنَى) и три приёма пищи.',
    19, 'draft', 30
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'draft', sort = 30
  RETURNING id INTO v_les30;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les30;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les30;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les30;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les30;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les30;
  DELETE FROM public.exercises WHERE lesson_id = v_les30;

  -- Проверенный источник: Сахих аль-Бухари № 5376 и Сахих Муслим № 2022 (Shamela book_id=1681, page=8031; book_id=1727, page=5205)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, graded_by_scholar,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000130',
    'hadith',
    'Три золотых правила пророческого этикета за едой',
    'يَا غُلَامُ، سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ',
    'О мальчик! Помяни имя Аллаха (скажи «Бисмиллях»), ешь правой рукой и бери еду с того края блюда, который ближе к тебе.',
    'Сахих аль-Бухари · Сахих Муслим',
    'Бухари № 5376, Муслим № 2022',
    'sahih',
    'Муттафакун алейхи (согласован аль-Бухари и Муслимом)',
    'shamela',
    'shamela:book_id=1681,page=8031; book_id=1727,page=5205',
    true, 'verified', now(),
    'Достоверный хадис Умара ибн Аби Салямы (да будет доволен им Аллах), сверенный по «Сахих аль-Бухари» (7/68, book_id=1681, page=8031) и «Сахих Муслим» (3/1599, book_id=1727, page=5205). Соответствует акыде и Сунне ахлю-с-Сунна валь-Джамаа.'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_yamin;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_yamin, v_les30, 'lesson', v_les30);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les30, 'dialog', 'Сцена 1 · Обед со студентами и три правила Сунны', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les30, 'dialog', 'Сцена 2 · Амина и Марьям сервируют утренний завтрак', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les30, 'vocabulary', 'Словарь урока (10 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les30, 'grammar', 'Женский род парных частей тела (يَدٌ نَظِيفَةٌ) и вопрос مَاذَا؟', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les30, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les30, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les30, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'حَانَ وَقْتُ الْغَدَاءِ يَا طَارِقُ، وَأَنَا جَائِعٌ بَعْدَ الدُّرُوسِ!', 'Настало время обеда, Тарик, и я проголодался после уроков!', 'حَانَ وَقْتُ الْغَدَاءِ يَا طَارِقُ، {br:180} وَ{ph:ˈʔa.na|أَنَا} جَائِعٌ بَعْدَ الدُّرُوسِ!', 1),
    (v_les30, v_s_d1, v_mansur, 'b', 'مَنْصُورٌ', 'm', 'غَسَلْنَا أَيْدِيَنَا، وَالْيَدُ نَظِيفَةٌ الْآنَ. قَبْلَ الطَّعَامِ نَقُولُ: بِسْمِ اللَّهِ، وَنَأْكُلُ بِالْيَمِينِ.', 'Мы вымыли руки, и рука сейчас чистая. Перед едой мы говорим «Бисмиллях» и едим правой рукой.', 'غَسَلْنَا أَيْدِيَنَا، وَالْيَدُ نَظِيفَةٌ الْآنَ. {br:180} قَبْلَ الطَّعَامِ نَقُولُ: بِسْمِ اللَّهِ، وَنَأْكُلُ بِالْيَمِينِ.', 2),
    (v_les30, v_s_d1, v_tariq,  'c', 'طَارِقٌ',  'm', 'وَبَعْدَ الطَّعَامِ وَالشَّرَابِ، إِذَا صَارَ الْإِنسَانُ شَبْعَانَ، يَقُولُ: الْحَمْدُ لِلَّهِ!', 'А после еды и питья, когда человек насытился, он говорит: «Аль-хамду лиллях (Хвала Аллаху)!»', 'وَبَعْدَ الطَّعَامِ وَالشَّرَابِ، {br:160} إِذَا صَارَ الْإِنسَانُ شَبْعَانَ، يَقُولُ: الْحَمْدُ لِلَّهِ!', 3),

    (v_les30, v_s_d2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'مَاذَا عَلَى الْمَائِدَةِ فِي الْفُطُورِ صَبَاحًا يَا آمِنَةُ؟', 'Что на столе на завтрак утром, Амина?', 'مَاذَا عَلَى الْمَائِدَةِ فِي الْفُطُورِ صَبَاحًا يَا آمِنَةُ؟', 4),
    (v_les30, v_s_d2, v_amina,  'b', 'آمِنَةُ', 'f', 'عَلَى الْمَائِدَةِ طَبَقٌ كَبِيرٌ فِيهِ خُبْزٌ وَتَمْرٌ، وَبِجَانِبِ الطَّبَقِ كُوبُ لَبَنٍ وَمِلْعَقَةٌ نَظِيفَةٌ لِلْعَسَلِ.', 'На столе большое блюдо с хлебом и финиками, а рядом с блюдом — стакан молока и чистая ложка для мёда.', 'عَلَى الْمَائِدَةِ طَبَقٌ كَبِيرٌ فِيهِ خُبْزٌ وَتَمْرٌ، {br:180} وَبِجَانِبِ الطَّبَقِ كُوبُ لَبَنٍ وَمِلْعَقَةٌ نَظِيفَةٌ لِلْعَسَلِ.', 5),
    (v_les30, v_s_d2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'وَفِي الْمَسَاءِ عِنْدَنَا عَشَاءٌ خَفِيفٌ مَعَ الْأُسْرَةِ قَبْلَ صَلَاةِ الْعِشَاءِ.', 'А вечером у нас лёгкий ужин вместе с семьёй перед ночной молитвой аль-Иша.', 'وَفِي الْمَسَاءِ عِنْدَنَا عَشَاءٌ خَفِيفٌ مَعَ الْأُسْرَةِ قَبْلَ صَلَاةِ الْعِشَاءِ.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('فُطُورٌ', 'завтрак (также разговение постящегося)', 'футˤӯрун', 'noun', 'm', 'ف ط ر', 'وَقْتُ الْفُطُورِ صَبَاحًا — время завтрака утром.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('غَدَاءٌ', 'обед', 'гъада̄’ун', 'noun', 'm', 'غ د و', 'Дневной приём пищи после полудня.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('عَشَاءٌ', 'ужин (с фатхой на ع!)', '‘аша̄’ун', 'noun', 'm', 'ع ش و', 'Запомните минимальную пару в одной строке диалога: عَشَاءٌ (с фатхой — ужин) vs صَلَاةُ الْعِشَاءِ (с кясрой — ночная молитва)!', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, dual_ar, plural_ar, root, grammar_notes, status) VALUES
    ('يَدٌ', 'рука, кисть руки', 'йадун', 'noun', 'f', 'يَدَانِ', 'أَيْدٍ', 'ي د ي', 'ЖЕНСКИЙ РОД без буквы ة (как парная часть тела!): يَدٌ نَظِيفَةٌ (чистая рука).', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('يَمِينٌ', 'правая сторона; правая рука', 'йамӣнун', 'noun', 'f', 'ي م ن', 'В хадисе: وَكُلْ بِيَمِينِكَ — и ешь своей правой рукой!', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('كُوبٌ', 'стакан, чашка', 'кӯбун', 'noun', 'm', 'أَكْوَابٌ', 'ك و ب', 'كُوبُ لَبَنٍ — стакан молока; كُوبُ مَاءٍ — стакан воды.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('طَبَقٌ', 'тарелка, блюдо', 'тˤабакъун', 'noun', 'm', 'أَطْبَاقٌ', 'ط ب ق', 'طَبَقٌ كَبِيرٌ — большое блюдо / тарелка.', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مِلْعَقَةٌ', 'ложка', 'миль‘акъатун', 'noun', 'f', 'مَلَاعِقُ', 'ل ع ق', 'Имя орудия с приставкой مِـ (ж.р.): مِلْعَقَةٌ نَظِيفَةٌ.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('جَائِعٌ', 'голодный', 'джа̄’и‘ун', 'adj', 'm', 'جِيَاعٌ', 'ج و ع', 'Женский род: جَائِعَةٌ.', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('شَبْعَانُ', 'сытый', 'шаб‘а̄ну', 'adj', 'm', 'ش ب ع', 'Прилагательные модели فَعْلَانُ не принимают танвин (شَبْعَانُ — с одной даммой!); ж.р.: شَبْعَى.', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w4, 'الْيَدُ نَظِيفَةٌ، وَنَأْكُلُ بِالْيَمِينِ.', 'Рука чистая, и мы едим правой рукой.', 'الْيَدُ نَظِيفَةٌ، {br:180} وَنَأْكُلُ بِالْيَمِينِ.', 1),
    (w6, 'بِجَانِبِ الطَّبَقِ كُوبُ لَبَنٍ وَمِلْعَقَةٌ نَظِيفَةٌ.', 'Рядом с тарелкой стакан молока и чистая ложка.', 'بِجَانِبِ الطَّبَقِ كُوبُ لَبَنٍ وَمِلْعَقَةٌ نَظِيفَةٌ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les30, w1, true, 'Утренний завтрак', 1),
    (v_les30, w2, true, 'Дневной обед', 2),
    (v_les30, w3, true, 'Ужин (с фатхой عَـ!)', 3),
    (v_les30, w4, true, 'Ж.р. без ة! Дв. ч. يَدَانِ', 4),
    (v_les30, w5, true, 'بِيَمِينِكَ — правой рукой', 5),
    (v_les30, w6, true, 'Мн. ч. أَكْوَابٌ', 6),
    (v_les30, w7, true, 'Мн. ч. أَطْبَاقٌ', 7),
    (v_les30, w8, true, 'Мн. ч. مَلَاعِقُ', 8),
    (v_les30, w9, true, 'Антоним: شَبْعَانُ', 9),
    (v_les30, w10, true, 'Без танвина: شَبْعَانُ', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les30, v_s_gr,
    'Женский род без буквы ة (парные части тела) и вопрос مَاذَا؟',
    'الْمُؤَنَّثُ السَّمَاعِيُّ (أَعْضَاءُ الْجِسْمِ الْمُزْدَوِجَةُ)',
    'До этого урока вы узнавали женский род по окончанию **تاء مربوطة (ة)**. Но в арабском языке есть небольшая, легко запоминаемая группа слов **женского рода БЕЗ буквы ة** — к ней относятся все **парные части тела человека**:\n\n- **يَدٌ** (*рука*) → **الْيَدُ نَظِيفَةٌ** (*рука чистая*), **الْيَدُ الْيُمْنَى** (*правая рука*).\n- **عَيْنٌ** (*глаз*), **أُذُنٌ** (*ухо*), **رِجْلٌ** (*нога*) — тоже женского рода!\n- А непарные части тела (**قَلْبٌ** — *сердце*, **رَأْسٌ** — *голова*) — обычного мужского рода (**قَلْبٌ طَيِّبٌ**).\n\n**Вопросительное слово مَاذَا («Что? Что именно?»)**: используется перед глаголами и предложными оборотами: **مَاذَا عَلَى الْمَائِدَةِ؟** (*Что на столе?*), **مَاذَا نَقُولُ قَبْلَ الطَّعَامِ؟** (*Что мы говорим перед едой?*).',
    '[
      {
        "caption": "Три приёма пищи в течение суток",
        "headers": ["Приём пищи", "Арабское название", "Время суток", "Важное отличие"],
        "rows": [
          ["Завтрак", "الْفُطُورُ", "صَبَاحًا (утром)", "также ифтар (разговение)"],
          ["Обед", "الْغَدَاءُ", "ظُهْرًا (днём)", "основная дневная трапеза"],
          ["Ужин", "الْعَشَاءُ (с фатхой عَـ)", "مَسَاءً (вечером)", "НЕ путать с صَلَاةُ الْعِشَاءِ (с кясрой عِـ)!"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "عَشَاءٌ [‘аша̄’ун] — ужин (первая буква ع с ФАТХОЙ)", "right": "عِشَاءٌ [‘иша̄’ун] — ночная молитва аль-Иша (первая буква ع с КЯСРОЙ)", "note": "Прекрасный пример того, как одна краткая гласная различает два частых слова одного корня!" }
    ]'::jsonb,
    '[
      { "ar": "قَبْلَ الطَّعَامِ نَقُولُ: بِسْمِ اللَّهِ، وَنَأْكُلُ بِالْيَمِينِ.", "ru": "Перед едой мы говорим «Бисмиллях» и едим правой рукой." },
      { "ar": "مَاذَا عَلَى الْمَائِدَةِ؟ — عَلَى الْمَائِدَةِ طَبَقٌ وَكُوبٌ وَمِلْعَقَةٌ.", "ru": "Что на столе? — На столе тарелка, стакан и ложка." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les30, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу Амины и Марьям: что стоит рядом с большим блюдом на утреннем столе?', NULL,
      '{"options": ["Стакан молока и чистая ложка для мёда (كُوبُ لَبَنٍ وَمِلْعَقَةٌ نَظِيفَةٌ)", "Горячее мясо", "Учебная тетрадь", "Зеркало и часы"], "correct": 0}'::jsonb,
      'Амина говорит: وَبِجَانِبِ الطَّبَقِ كُوبُ لَبَنٍ وَمِلْعَقَةٌ نَظِيفَةٌ لِلْعَسَلِ.', 1, false, 'published', 1),
    (v_les30, v_s_ex, 'grammar_vocab', 'ar2ru', 'Какие три наставления дал Пророк ﷺ мальчику за трапезой в хадисе аль-Бухари и Муслима («يَا غُلَامُ، سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ»)?', 'سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ',
      '{"options": ["Помяни имя Аллаха, ешь правой рукой и бери еду с ближнего к тебе края", "Ешь стоя, спеши и пей холодную воду", "Ешь молча один в комнате", "Не пей молоко утром"], "correct": 0}'::jsonb,
      'Три основы пророческого адаба трапезы: «Бисмиллях», правая рука и скромность за общим блюдом.', 1, false, 'published', 2),
    (v_les30, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Почему в предложении «الْيَدُ نَظِيفَةٌ» сказуемое стоит в ЖЕНСКОМ роде (نَظِيفَةٌ), хотя у слова «الْيَدُ» (рука) нет буквы ة?', 'الْيَدُ نَظِيفَةٌ',
      '{"options": ["Потому что парные части тела (يَدٌ — рука) в арабском языке относятся к женскому роду", "Это опечатка", "После артикля الـ все слова женского рода", "Потому что это множественное число"], "correct": 0}'::jsonb,
      'Парные органы тела (يَدٌ، عَيْنٌ، أُذُنٌ، رِجْلٌ) — слова женского рода по смыслу (مُؤَنَّثٌ سَمَاعِيٌّ).', 2, false, 'published', 3),
    (v_les30, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'قَبْلَ الطَّعَامِ نَقُولُ: بِسْمِ اللَّهِ، وَنَأْكُلُ بِالْيَمِينِ.',
      '{"tts_text": "قَبْلَ الطَّعَامِ نَقُولُ: بِسْمِ اللَّهِ، وَنَأْكُلُ بِالْيَمِينِ.", "options": ["قَبْلَ الطَّعَامِ نَقُولُ: بِسْمِ اللَّهِ، وَنَأْكُلُ بِالْيَمِينِ.", "مَاذَا عَلَى الْمَائِدَةِ فِي الْفُطُورِ؟", "الْيَدُ نَظِيفَةٌ الْآنَ.", "أَنَا جَائِعٌ بَعْدَ الدُّرُوسِ."], "correct": 0}'::jsonb,
      'Прозвучало: قَبْلَ الطَّعَامِ نَقُولُ: بِسْمِ اللَّهِ، وَنَأْكُلُ بِالْيَمِينِ.', 1, false, 'published', 4),
    (v_les30, v_s_ex, 'grammar_vocab', 'fill_blank', 'Различите по первой огласовке слово «ужин» (с фатхой!) и «ночную молитву» (с кясрой!): «فِي الْمَسَاءِ عِنْدَنَا ___ خَفِيفٌ قَبْلَ صَلَاةِ الْعِشَاءِ.»', 'فِي الْمَسَاءِ عِنْدَنَا ___ خَفِيفٌ قَبْلَ صَلَاةِ الْعِشَاءِ.',
      '{"options": ["عَشَاءٌ", "عِشَاءٌ", "فُطُورٌ", "فَجْرٌ"], "correct": 0}'::jsonb,
      'عَشَاءٌ (с фатхой) — ужин; الْعِشَاءُ (с кясрой) — ночная молитва.', 2, false, 'published', 5),
    (v_les30, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Рядом с тарелкой стакан молока и чистая ложка»:', NULL,
      '{"target_tokens": ["بِجَانِبِ", "الطَّبَقِ", "كُوبُ", "لَبَنٍ", "وَمِلْعَقَةٌ", "نَظِيفَةٌ."], "distractors": ["الطَّبَقُ", "نَظِيفٌ"]}'::jsonb,
      'بِجَانِبِ الطَّبَقِ كُوبُ لَبَنٍ وَمِلْعَقَةٌ نَظِيفَةٌ.', 2, false, 'published', 6),
    (v_les30, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте слова по теме «Трапеза» с переводом:', NULL,
      '{"pairs": [{"left": "فُطُورٌ · غَدَاءٌ · عَشَاءٌ", "right": "завтрак · обед · ужин"}, {"left": "كُوبٌ · طَبَقٌ · مِلْعَقَةٌ", "right": "стакан · тарелка · ложка"}, {"left": "جَائِعٌ ↔ شَبْعَانُ", "right": "голодный ↔ сытый"}, {"left": "يَدٌ · يَمِينٌ", "right": "рука · правая рука"}]}'::jsonb,
      'Отлично!', 1, false, 'published', 7),
    (v_les30, v_s_ex, 'writing', 'translate_sentence', 'Переведите вопрос на арабский язык: «Что на столе?»', NULL,
      '{"accepted": ["مَاذَا عَلَى الْمَائِدَةِ", "ماذا على المائدة", "مَاذَا عَلَى الْمَائِدَةِ؟", "ماذا على المائدة؟"], "hint_words": ["مَاذَا", "عَلَى", "الْمَائِدَةِ", "مَتَى", "الْمَائِدَةُ"]}'::jsonb,
      'مَاذَا عَلَى الْمَائِدَةِ؟', 2, false, 'published', 8);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les30;

  -- ==========================================================================
  -- УРОК 31 · На рынке за продуктами (بِكَمْ؟ · مِنْ فَضْلِكَ · جَزَاكَ اللَّهُ خَيْرًا)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c8, 3,
    'Урок 31 · На рынке за продуктами: вежливость и честная цена',
    'الدَّرْسُ الْحَادِي وَالثَّلَاثُونَ: فِي السُّوقِ — بِكَمْ هٰذَا؟',
    'standard',
    'Ясир покупает у честного продавца на рынке яблоки, оливковое масло и рис, а Марьям выбирает мёд и финики для семьи. Вопрос о цене بِكَمْ؟, вежливая просьба مِنْ فَضْلِكَ / مِنْ فَضْلِكِ и благодарность جَزَاكَ اللَّهُ خَيْرًا.',
    18, 'published', 31
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 31
  RETURNING id INTO v_les31;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les31;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les31;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les31;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les31;
  DELETE FROM public.exercises WHERE lesson_id = v_les31;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les31, 'dialog', 'Сцена 1 · Ясир беседует с продавцом на рынке', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les31, 'dialog', 'Сцена 2 · Марьям и Амина выбирают продукты для дома', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les31, 'vocabulary', 'Словарь урока (10 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les31, 'grammar', 'Вопрос о цене بِكَمْ؟ и формулы исламской вежливости', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les31, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les31, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les31, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'السَّلَامُ عَلَيْكُمْ! مِنْ فَضْلِكَ يَا أَخِي، بِكَمْ هٰذَا التُّفَّاحُ الطَّازَجُ؟', 'Мир вам! Будь добр, брат мой, почём эти свежие яблоки?', 'السَّلَامُ عَلَيْكُمْ! {br:180} مِنْ فَضْلِكَ يَا أَخِي، بِكَمْ هٰذَا التُّفَّاحُ الطَّازَجُ؟', 1),
    (v_les31, v_s_d1, v_mansur, 'b', 'الْبَائِعُ', 'm', 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ! السِّعْرُ رَخِيصٌ الْيَوْمَ: التُّفَّاحُ بِخَمْسَةِ دَرَاهِمَ، وَالْأَرُزُّ بِسِتَّةِ دَرَاهِمَ.', 'И вам мир и милость Аллаха! Цена сегодня недорогая: яблоки по пять дирхамов, а рис по шесть дирхамов.', 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ! {br:180} السِّعْرُ رَخِيصٌ الْيَوْمَ: التُّفَّاحُ بِخَمْسَةِ دَرَاهِمَ، وَالْأَرُزُّ بِسِتَّةِ دَرَاهِمَ.', 2),
    (v_les31, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'وَهَلْ زَيْتُ الزَّيْتُونِ غَالٍ؟', 'А оливковое масло дорогое?', 'وَهَلْ زَيْتُ الزَّيْتُونِ غَالٍ؟', 3),
    (v_les31, v_s_d1, v_mansur, 'b', 'الْبَائِعُ', 'm', 'لَا، لَيْسَ غَالِيًا: هٰذِهِ الزُّجَاجَةُ بِعَشَرَةِ دَرَاهِمَ فَقَطْ. تَفَضَّلْ يَا أَخِي!', 'Нет, не дорогое: эта бутылка всего за десять дирхамов. Пожалуйста, брат мой!', 'لَا، لَيْسَ غَالِيًا: {br:160} هٰذِهِ الزُّجَاجَةُ بِعَشَرَةِ دَرَاهِمَ فَقَطْ. تَفَضَّلْ يَا أَخِي!', 4),
    (v_les31, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'شُكْرًا، جَزَاكَ اللَّهُ خَيْرًا وَبَارَكَ لَكَ فِي سُوقِكَ!', 'Спасибо, да воздаст тебе Аллах благом и дарует баракат в твоей торговле на рынке!', 'شُكْرًا، {br:160} جَزَاكَ اللَّهُ خَيْرًا وَبَارَكَ لَكَ فِي سُوقِكَ!', 5),

    (v_les31, v_s_d2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'مِنْ فَضْلِكِ يَا آمِنَةُ، هَلْ هٰذَا السُّوقُ قَرِيبٌ مِنْ بَيْتِكُمْ؟', 'Скажи, пожалуйста, Амина, этот рынок близко от вашего дома?', 'مِنْ فَضْلِكِ يَا آمِنَةُ، {br:160} هَلْ هٰذَا السُّوقُ قَرِيبٌ مِنْ بَيْتِكُمْ؟', 6),
    (v_les31, v_s_d2, v_amina,  'b', 'آمِنَةُ', 'f', 'نَعَمْ، السُّوقُ قَرِيبٌ، وَالْبَائِعُ هُنَا صَادِقٌ وَأَمِينٌ، وَالْأَسْعَارُ لَيْسَتْ غَالِيَةً.', 'Да, рынок близко, продавец здесь правдивый и честный, а цены не дорогие.', 'نَعَمْ، السُّوقُ قَرِيبٌ، {br:160} وَالْبَائِعُ هُنَا صَادِقٌ وَأَمِينٌ، وَالْأَسْعَارُ لَيْسَتْ غَالِيَةً.', 7),
    (v_les31, v_s_d2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'جَزَاكِ اللَّهُ خَيْرًا يَا أُخْتِي!', 'Да воздаст тебе Аллах благом, сестра моя!', 'جَزَاكِ اللَّهُ خَيْرًا يَا أُخْتِي!', 8);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('سُوقٌ', 'рынок, базар', 'сӯкъун', 'noun', 'm', 'أَسْوَاقٌ', 'س و ق', 'فِي السُّوقِ — на рынке.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('بَائِعٌ', 'продавец, торговец', 'ба̄’и‘ун', 'noun', 'm', 'بَاعَةٌ', 'ب ي ع', 'Причастие модели فَاعِلٌ от корня ب-ي-ع («продавать»).', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('سِعْرٌ', 'цена, стоимость', 'си‘рун', 'noun', 'm', 'أَسْعَارٌ', 'س ع ر', 'السِّعْرُ رَخِيصٌ — цена недорогая.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('رَخِيصٌ', 'дешёвый, недорогой', 'рахӣсˤун', 'adj', 'm', 'ر خ ص', 'Женский род: رَخِيصَةٌ.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('غَالٍ', 'дорогой, ценный', 'гъа̄лин', 'adj', 'm', 'غ ل و', 'Устроено точно так же, как изученное слово عَالٍ (высокий)! С артиклем — الْغَالِي, в вин. п. после لَيْسَ — لَيْسَ غَالِيًا, в ж.р. — غَالِيَةٌ!', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('تُفَّاحٌ', 'яблоки (собирательное)', 'туффа̄х̣ун', 'noun', 'm', 'Одно яблоко: تُفَّاحَةٌ (ж.р.).', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('زَيْتٌ', 'масло (растительное)', 'зайтун', 'noun', 'm', 'زُيُوتٌ', 'ز ي ت', 'زَيْتُ الزَّيْتُونِ — оливковое масло.', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('أَرُزٌّ', 'рис', 'аруззун', 'noun', 'm', 'С шаддой над буквой ز на конце: أَرُزٌّ.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('مِنْ فَضْلِكَ', 'пожалуйста, будь добр (букв. «из твоей любезности»)', 'мин фадˤлика', 'phrase', 'ف ض ل', 'К мужчине: مِنْ فَضْلِكَ; к женщине: مِنْ فَضْلِكِ!', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('جَزَاكَ اللَّهُ خَيْرًا', 'да воздаст тебе Аллах благом! (лучшая благодарность по Сунне)', 'джаза̄ка Лла̄hу хайран', 'phrase', 'ج ز ي', 'К мужчине: جَزَاكَ اللَّهُ خَيْرًا; к женщине: جَزَاكِ اللَّهُ خَيْرًا; группе людей: جَزَاكُمُ اللَّهُ خَيْرًا.', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w3, 'السِّعْرُ رَخِيصٌ، وَلَيْسَ غَالِيًا.', 'Цена недорогая, а не высокая.', 'السِّعْرُ رَخِيصٌ، {br:160} وَلَيْسَ غَالِيًا.', 1),
    (w10, 'مِنْ فَضْلِكَ، بِكَمْ هٰذَا التُّفَّاحُ؟ — جَزَاكَ اللَّهُ خَيْرًا!', 'Пожалуйста, почём эти яблоки? — Да воздаст тебе Аллах благом!', 'مِنْ فَضْلِكَ، بِكَمْ هٰذَا التُّفَّاحُ؟ {br:200} جَزَاكَ اللَّهُ خَيْرًا!', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les31, w1, true, 'Мн. ч. أَسْوَاقٌ (рынки)', 1),
    (v_les31, w2, true, 'Продавец (корень ب-ي-ع)', 2),
    (v_les31, w3, true, 'Мн. ч. أَسْعَارٌ (цены)', 3),
    (v_les31, w4, true, 'Антоним: غَالٍ', 4),
    (v_les31, w5, true, 'غَالٍ (м.р.) / لَيْسَ غَالِيًا / غَالِيَةٌ (ж.р.)', 5),
    (v_les31, w6, true, '1 яблоко: تُفَّاحَةٌ', 6),
    (v_les31, w7, true, 'زَيْتُ الزَّيْتُونِ — оливковое масло', 7),
    (v_les31, w8, true, 'Рис (с шаддой на конце)', 8),
    (v_les31, w9, true, 'К женщине: مِنْ فَضْلِكِ', 9),
    (v_les31, w10, true, 'К женщине: جَزَاكِ اللَّهُ خَيْرًا', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les31, v_s_gr,
    'Вопрос о цене «بِكَمْ هٰذَا؟» и формулы вежливой просьбы и благодарности',
    'السُّؤَالُ عَنِ السِّعْرِ بِـ «بِكَمْ» وَعِبَارَاتُ التَّأَدُّبِ',
    'Посмотрите, как предлог цены **بِـ** (*«за, по цене»*) соединяется со знакомым вам словом **كَمْ** (*«сколько»*):\n\n1. **Вопрос о цене**: **بِـ + كَمْ → بِكَمْ هٰذَا؟** (*Почём это? Сколько это стоит?*), **بِكَمِ التُّفَّاحُ؟** (*Почём яблоки?*).\n2. **Ответ о цене** строится с тем же предлогом **بِـ** (+ родительный падеж числительного!): **بِخَمْسَةِ دَرَاهِمَ** (*по пять дирхамов*), **بِعَشَرَةِ دَرَاهِمَ** (*за десять дирхамов*).\n3. **Прилагательные на ـٍ типа عَالٍ (высокий) и غَالٍ (дорогой)**: в именительном падеже без артикля звук **[й]** на конце выпадает (**هَلِ السِّعْرُ غَالٍ؟**), но сразу возвращается в винительном падеже после **لَيْسَ** (**لَيْسَ غَالِيًا!**) и в женском роде (**غَالِيَةٌ**).',
    '[
      {
        "caption": "Формулы вежливого общения с мужчиной и женщиной",
        "headers": ["Значение", "К мужчине (أَنْتَ)", "К женщине (أَنْتِ)"],
        "rows": [
          ["Пожалуйста (при просьбе)", "مِنْ فَضْلِكَ", "مِنْ فَضْلِكِ"],
          ["Пожалуйста (при подаче / входе)", "تَفَضَّلْ!", "تَفَضَّلِي!"],
          ["Да воздаст тебе Аллах благом!", "جَزَاكَ اللَّهُ خَيْرًا!", "جَزَاكِ اللَّهُ خَيْرًا!"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "كَمْ كِتَابًا؟ (Сколько книг? — количество штук)", "right": "بِكَمْ هٰذَا الْكِتَابُ؟ (Сколько стоит эта книга? — цена с предлогом بِـ)", "note": "Предлог بِـ перед كَمْ сразу переводит вопрос из подсчёта количества в вопрос о стоимости." }
    ]'::jsonb,
    '[
      { "ar": "مِنْ فَضْلِكَ، بِكَمْ هٰذَا التُّفَّاحُ؟", "ru": "Пожалуйста, сколько стоят эти яблоки?" },
      { "ar": "زَيْتُ الزَّيْتُونِ لَيْسَ غَالِيًا، السِّعْرُ رَخِيصٌ.", "ru": "Оливковое масло не дорогое, цена доступная." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les31, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу Ясира и продавца: сколько стоит бутылка оливкового масла?', NULL,
      '{"options": ["Всего десять дирхамов (بِعَشَرَةِ دَرَاهِمَ فَقَطْ)", "Сто дирхамов", "Два дирхама", "Она не продаётся"], "correct": 0}'::jsonb,
      'Продавец отвечает: هٰذِهِ الزُّجَاجَةُ بِعَشَرَةِ دَرَاهِمَ فَقَطْ.', 1, false, 'published', 1),
    (v_les31, v_s_ex, 'grammar_vocab', 'ru2ar', 'Как вежливо спросить по-арабски о цене: «Почём это? (Сколько это стоит?)»?', NULL,
      '{"options": ["بِكَمْ هٰذَا؟", "مَتَى هٰذَا؟", "أَيْنَ هٰذَا؟", "مَنْ هٰذَا؟"], "correct": 0}'::jsonb,
      'بِكَمْ هٰذَا؟ — вопрос о цене.', 1, false, 'published', 2),
    (v_les31, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Как изменяется прилагательное «غَالٍ» (дорогой) после глагола отрицания «لَيْسَ» («не дорогой»)?', 'لَيْسَ ___',
      '{"options": ["لَيْسَ غَالِيًا (возвращается коренная буква ي с танвином фатх!)", "لَيْسَ غَالٍ", "لَيْسَ غَالٌ", "لَيْسَتْ غَالٍ"], "correct": 0}'::jsonb,
      'В винительном падеже у недостаточных имён типа غَالٍ / عَالٍ раскрывается буква ي: لَيْسَ غَالِيًا!', 2, false, 'published', 3),
    (v_les31, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'مِنْ فَضْلِكَ يَا أَخِي، بِكَمْ هٰذَا التُّفَّاحُ الطَّازَجُ؟',
      '{"tts_text": "مِنْ فَضْلِكَ يَا أَخِي، بِكَمْ هٰذَا التُّفَّاحُ الطَّازَجُ؟", "options": ["مِنْ فَضْلِكَ يَا أَخِي، بِكَمْ هٰذَا التُّفَّاحُ الطَّازَجُ؟", "السِّعْرُ رَخِيصٌ الْيَوْمَ.", "جَزَاكَ اللَّهُ خَيْرًا!", "السُّوقُ قَرِيبٌ مِنْ بَيْتِنَا."], "correct": 0}'::jsonb,
      'Прозвучало: مِنْ فَضْلِكَ يَا أَخِي، بِكَمْ هٰذَا التُّفَّاحُ الطَّازَجُ؟', 1, false, 'published', 4),
    (v_les31, v_s_ex, 'grammar_vocab', 'fill_blank', 'Поблагодарите СЕСТРУ по Сунне («Да воздаст тебе Аллах благом!»): «___ اللَّهُ خَيْرًا يَا أُخْتِي!»', '___ اللَّهُ خَيْرًا يَا أُخْتِي!',
      '{"options": ["جَزَاكِ", "جَزَاكَ", "مَتَى", "بِكَمْ"], "correct": 0}'::jsonb,
      'При обращении к женщине ставится кясра: جَزَاكِ اللَّهُ خَيْرًا!', 1, false, 'published', 5),
    (v_les31, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Цена недорогая, и продавец правдивый»:', NULL,
      '{"target_tokens": ["السِّعْرُ", "رَخِيصٌ،", "وَالْبَائِعُ", "صَادِقٌ."], "distractors": ["رَخِيصَةٌ", "صَادِقَةٌ"]}'::jsonb,
      'السِّعْرُ رَخِيصٌ، وَالْبَائِعُ صَادِقٌ.', 2, false, 'published', 6),
    (v_les31, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте рыночную лексику с переводом:', NULL,
      '{"pairs": [{"left": "سُوقٌ · بَائِعٌ", "right": "рынок · продавец"}, {"left": "رَخِيصٌ ↔ غَالٍ", "right": "недорогой ↔ дорогой"}, {"left": "تُفَّاحٌ · أَرُزٌّ · زَيْتٌ", "right": "яблоки · рис · масло"}, {"left": "مِنْ فَضْلِكَ", "right": "пожалуйста (будь добр)"}]}'::jsonb,
      'Отлично!', 1, false, 'published', 7),
    (v_les31, v_s_ex, 'writing', 'translate_sentence', 'Запишите по-арабски благодарность (к мужчине): «Да воздаст тебе Аллах благом»', NULL,
      '{"accepted": ["جَزَاكَ اللَّهُ خَيْرًا", "جزاك الله خيرا", "جَزَاكَ اللَّهُ خَيْرًا!"], "hint_words": ["جَزَاكَ", "اللَّهُ", "خَيْرًا", "شُكْرًا"]}'::jsonb,
      'جَزَاكَ اللَّهُ خَيْرًا!', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 32 · 📜 Книжный текст: «Щедрый хозяин и благодарный гость» (Коран 2:172 + Бухари/Муслим)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c8, 4,
    'Урок 32 · Щедрый хозяин и благодарный гость (Чтение Главы 8)',
    'الدَّرْسُ الثَّانِي وَالثَّلَاثُونَ: الْمُضِيفُ الْكَرِيمُ وَالضَّيْفُ الشَّاكِرُ',
    'reading',
    'Книжный рассказ о дозволенном уделе, честной покупке на рынке и исламском гостеприимстве. Аят суры «Аль-Бакара» (2:172) и достоверный хадис аль-Бухари и Муслима о почёте гостю, соседу и благом слове.',
    21, 'draft', 32
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'draft', sort = 32
  RETURNING id INTO v_les32;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les32;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les32;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les32;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les32;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les32;
  DELETE FROM public.exercises WHERE lesson_id = v_les32;

  -- Проверенный источник 1: Коран, сура «Аль-Бакара» (2:172, Shamela aya_id=179)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000131',
    'quran',
    'Вкушение из благих дозволенных уделов и благодарность Аллаху',
    'يَا أَيُّهَا الَّذِينَ آمَنُوا كُلُوا مِنْ طَيِّبَاتِ مَا رَزَقْنَاكُمْ وَاشْكُرُوا لِلَّهِ إِنْ كُنْتُمْ إِيَّاهُ تَعْبُدُونَ',
    'О те, которые уверовали! Вкушайте из благих уделов, которыми Мы наделили вас, и благодарите Аллаха, если только Ему вы поклоняетесь.',
    2, 'البقرة', 'Аль-Бакара (Корова)', 172, 172,
    'shamela', 'quran:2:172 (aya_id=179)',
    true, 'verified', now(),
    'Аят 2:172 сверен по мусхафу Хафс в Shamela (aya_id=179). Озвучка — живое чтение шейха Махмуда Халиля аль-Хусари. Соответствует акыде ахлю-с-Сунна валь-Джамаа (связь благодарности за дозволенный удел с исключительным поклонением одному Аллаху).'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_baqara172;

  -- Проверенный источник 2: Сахих аль-Бухари № 6018 и Сахих Муслим № 47 (Shamela book_id=1681, page=9017)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, graded_by_scholar,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000132',
    'hadith',
    'Доброе отношение к соседу, почёт гостю и охрана языка — плоды веры',
    'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلَا يُؤْذِ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
    'Кто верует в Аллаха и в Последний день, пусть не причиняет вреда своему соседу; кто верует в Аллаха и в Последний день, пусть оказывает почёт своему гостю; и кто верует в Аллаха и в Последний день, пусть говорит благое или молчит.',
    'Сахих аль-Бухари · Сахих Муслим',
    'Бухари № 6018, Муслим № 47',
    'sahih',
    'Муттафакун алейхи (согласован аль-Бухари и Муслимом)',
    'shamela',
    'shamela:book_id=1681,page=9017',
    true, 'verified', now(),
    'Достоверный хадис Абу Хурайры (да будет доволен им Аллах) по изданию ас-Султанийя «Сахих аль-Бухари» (8/11, book_id=1681, page=9017). Соответствует акыде ахлю-с-Сунна валь-Джамаа (благие дела и нравы входят в полноту веры).'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_dayf;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES
    (v_src_baqara172, v_les32, 'lesson', v_les32),
    (v_src_dayf, v_les32, 'lesson', v_les32);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les32, 'text', 'Щедрый хозяин и благодарный гость', 'الْمُضِيفُ الْكَرِيمُ وَالضَّيْفُ الشَّاكِرُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les32, 'vocabulary', 'Словарь текста (8 новых слов)', 'الْمُفْرَدَاتُ', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les32, 'grammar', 'Обобщение Главы 8 и разбор хадиса о трёх плодах веры', 'مُرَاجَعَةُ الْفَصْلِ الثَّامِنِ', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les32, 'exercises', 'Практикум чтения, аудирования и письма', 'التَّدْرِيبَاتُ', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les32, 'final_check', 'Итоговая проверка Главы 8', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les32, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'فِي صَبَاحِ يَوْمِ الْخَمِيسِ ذَهَبَ وَالِدُ طَارِقٍ إِلَى سُوقِ الْحَيِّ الْقَرِيبِ.', 'В четверг утром отец Тарика отправился на близкий квартальный рынок.', 'فِي صَبَاحِ يَوْمِ الْخَمِيسِ ذَهَبَ وَالِدُ طَارِقٍ إِلَى سُوقِ الْحَيِّ الْقَرِيبِ.', 1),
    (v_les32, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'الْبَائِعُ فِي ذٰلِكَ السُّوقِ رَجُلٌ صَادِقٌ وَأَمِينٌ فِي تِجَارَتِهِ، وَطَعَامُهُ حَلَالٌ وَطَازَجٌ، وَأَسْعَارُهُ لَيْسَتْ غَالِيَةً.', 'Продавец на том рынке — человек правдивый и честный в своей торговле, его продукты дозволенные и свежие, а его цены не высокие.', 'الْبَائِعُ فِي ذٰلِكَ السُّوقِ رَجُلٌ صَادِقٌ وَأَمِينٌ فِي تِجَارَتِهِ، {br:180} وَطَعَامُهُ حَلَالٌ وَطَازَجٌ، وَأَسْعَارُهُ لَيْسَتْ غَالِيَةً.', 2),
    (v_les32, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'اشْتَرَى الْوَالِدُ أَرُزًّا وَلَحْمًا حَلَالًا وَزَيْتَ زَيْتُونٍ وَتُفَّاحًا وَتَمْرًا لِلضِّيَافَةِ، وَقَالَ لِلْبَائِعِ: جَزَاكَ اللَّهُ خَيْرًا!', 'Отец купил рис, дозволенное мясо, оливковое масло, яблоки и финики для угощения гостей и сказал продавцу: «Да воздаст тебе Аллах благом!»', 'اشْتَرَى الْوَالِدُ أَرُزًّا وَلَحْمًا حَلَالًا وَزَيْتَ زَيْتُونٍ وَتُفَّاحًا وَتَمْرًا لِلضِّيَافَةِ، {br:180} وَقَالَ لِلْبَائِعِ: جَزَاكَ اللَّهُ خَيْرًا!', 3),
    (v_les32, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'فِي الْمَسَاءِ حَضَرَ الْأُسْتَاذُ مَنْصُورٌ وَيَاسِرٌ وَالْجِيرَانُ إِلَى بَيْتِ طَارِقٍ بَعْدَ صَلَاةِ الْمَغْرِبِ.', 'Вечером после молитвы аль-Магриб в дом Тарика пришли устаз Мансур, Ясир и соседи.', 'فِي الْمَسَاءِ حَضَرَ الْأُسْتَاذُ مَنْصُورٌ وَيَاسِرٌ وَالْجِيرَانُ إِلَى بَيْتِ طَارِقٍ بَعْدَ صَلَاةِ الْمَغْرِبِ.', 4),
    (v_les32, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'الْمُضِيفُ الْكَرِيمُ يُكْرِمُ ضُيُوفَهُ بِبَشَاشَةٍ، وَالضُّيُوفُ يَقُولُونَ قَبْلَ الْعَشَاءِ: بِسْمِ اللَّهِ، وَيَأْكُلُونَ بِالْيَمِينِ.', 'Щедрый хозяин радушно оказывает почёт своим гостям, а гости перед ужином произносят «Бисмиллях» и едят правой рукой.', 'الْمُضِيفُ الْكَرِيمُ يُكْرِمُ ضُيُوفَهُ بِبَشَاشَةٍ، {br:180} وَالضُّيُوفُ يَقُولُونَ قَبْلَ الْعَشَاءِ: بِسْمِ اللَّهِ، وَيَأْكُلُونَ بِالْيَمِينِ.', 5),
    (v_les32, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'بَعْدَ الطَّعَامِ شَكَرَ الضُّيُوفُ اللَّهَ عَلَى نِعَمِهِ، ثُمَّ دَعَوْا لِأَهْلِ الْبَيْتِ بِالْخَيْرِ وَالْبَرَكَةِ.', 'После трапезы гости возблагодарили Аллаха за Его милости, а затем вознесли мольбу за обитателей дома о благе и благодати.', 'بَعْدَ الطَّعَامِ شَكَرَ الضُّيُوفُ اللَّهَ عَلَى نِعَمِهِ، {br:180} ثُمَّ دَعَوْا لِأَهْلِ الْبَيْتِ بِالْخَيْرِ وَالْبَرَكَةِ.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('حَلَالٌ', 'дозволенный (по Шариату)', 'х̣аля̄люн', 'adj', 'm', 'ح ل ل', 'طَعَامٌ حَلَالٌ وَطَيِّبٌ — дозволенная и благая пища.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('ضِيَافَةٌ', 'гостеприимство, угощение гостей', 'дˤийа̄фатун', 'noun', 'f', 'ض ي ف', 'Однокоренное со словами ضَيْفٌ (гость) и مُضِيفٌ (принимающий хозяин).', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مُضِيفٌ', 'хозяин, принимающий гостей', 'мудˤӣфун', 'noun', 'm', 'ض ي ف', 'الْمُضِيفُ الْكَرِيمُ — щедрый хозяин.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('شَاكِرٌ', 'благодарный, признательный', 'ша̄кирун', 'adj', 'm', 'ش ك ر', 'От корня ش-ك-ر (ср. شُكْرًا, وَاشْكُرُوا لِلَّهِ в аяте 2:172).', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('زَيْتُونٌ', 'оливки, маслины', 'зайтӯнун', 'noun', 'm', 'زَيْتُ الزَّيْتُونِ — оливковое масло (идафа).', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('تِجَارَةٌ', 'торговля', 'тиджа̄ратун', 'noun', 'f', 'ت ج ر', 'От него же تَاجِرٌ (торговец, купец).', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('أَمِينٌ', 'честный, надёжный, верный доверию', 'амӣнун', 'adj', 'm', 'أُمَنَاءُ', 'أ م ن', 'От корня أ-م-ن (того же корня, что и الْإِيمَانُ — вера!).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('رَجُلٌ', 'мужчина, человек', 'раджулюн', 'noun', 'm', 'رِجَالٌ', 'ر ج ل', 'رَجُلٌ صَادِقٌ وَأَمِينٌ — правдивый и честный человек.', 'published') RETURNING id INTO w8;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w3, 'الْمُضِيفُ الْكَرِيمُ يُكْرِمُ ضُيُوفَهُ، وَالضَّيْفُ شَاكِرٌ.', 'Щедрый хозяин оказывает почёт своим гостям, а гость благодарен.', 'الْمُضِيفُ الْكَرِيمُ يُكْرِمُ ضُيُوفَهُ، {br:180} وَالضَّيْفُ شَاكِرٌ.', 1),
    (w7, 'الْبَائِعُ رَجُلٌ صَادِقٌ وَأَمِينٌ فِي تِجَارَتِهِ.', 'Продавец — человек правдивый и честный в своей торговле.', 'الْبَائِعُ رَجُلٌ صَادِقٌ وَأَمِينٌ فِي تِجَارَتِهِ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les32, w1, true, 'طَعَامٌ حَلَالٌ — дозволенная пища', 1),
    (v_les32, w2, true, 'Гостеприимство (корень ض-ي-ف)', 2),
    (v_les32, w3, true, 'Принимающий гостей хозяин', 3),
    (v_les32, w4, true, 'Благодарный (корень ش-ك-ر)', 4),
    (v_les32, w5, true, 'زَيْتُ الزَّيْتُونِ — оливковое масло', 5),
    (v_les32, w6, true, 'Честная торговля', 6),
    (v_les32, w7, true, 'Честный, надёжный', 7),
    (v_les32, w8, true, 'Мн. ч. رِجَالٌ (мужчины)', 8);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les32, v_s_gr,
    'Три слова одного корня «ض - ي - ف» и сводка Главы 8',
    'مُشْتَقَّاتُ «ض - ي - ف» وَمُلَخَّصُ الْفَصْلِ الثَّامِنِ',
    'Посмотрите, как один трёхбуквенный корень **«ض - ي - ف»** рождает целое гнездо понятий вокруг гостеприимства:\n\n- **ضَيْفٌ (ضُيُوفٌ)** — *гость (гости)*\n- **مُضِيفٌ** — *принимающий хозяин*\n- **ضِيَافَةٌ** — *гостеприимство, угощение*.\n\nА в достоверном хадисе аль-Бухари и Муслима вы узнаёте сразу все ключевые слова наших уроков: **جَارَهُ** (*своего соседа*), **ضَيْفَهُ** (*своего гостя*), **خَيْرًا** (*благое слово*) и **الْيَوْمِ الْآخِرِ** (*Последний/Судный день*)!',
    '[
      {
        "caption": "Итоговая памятка конструкций Главы 8",
        "headers": ["Конструкция", "Правило", "Пример"],
        "rows": [
          ["Отрицание لَيْسَ / لَيْسَتْ", "Сказуемое в вин. п. (танвин фатх)", "الْأَسْعَارُ لَيْسَتْ غَالِيَةً."],
          ["Парные части тела", "Женский род без ة", "الْيَدُ نَظِيفَةٌ · بِالْيَمِينِ"],
          ["Вопрос и ответ о цене", "Предлог بِـ перед كَمْ и ценой", "بِكَمْ هٰذَا؟ — بِعَشَرَةِ دَرَاهِمَ."]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "ضَيْفٌ (гость)", "right": "مُضِيفٌ (хозяин, принимающий гостя)", "note": "Приставка مُـ с кясрой перед последней буквой корня указывает на того, кто оказывает приём и угощение." }
    ]'::jsonb,
    '[
      { "ar": "أَسْعَارُهُ لَيْسَتْ غَالِيَةً، وَطَعَامُهُ حَلَالٌ وَطَازَجٌ.", "ru": "Его цены не высокие, а его продукты дозволенные и свежие." },
      { "ar": "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ.", "ru": "Кто верует в Аллаха и в Последний день, пусть оказывает почёт своему гостю." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les32, v_s_ex, 'reading', 'reading_comprehension', 'По книжному тексту: когда гости пришли в дом Тарика?', 'فِي الْمَسَاءِ حَضَرَ الْأُسْتَاذُ مَنْصُورٌ وَيَاسِرٌ وَالْجِيرَانُ إِلَى بَيْتِ طَارِقٍ بَعْدَ صَلَاةِ الْمَغْرِبِ.',
      '{"passage_ru": "", "options": ["Вечером после молитвы аль-Магриб (بَعْدَ صَلَاةِ الْمَغْرِبِ)", "На рассвете до аль-Фаджра", "В полдень на рынке", "В субботу утром"], "correct": 0}'::jsonb,
      'В тексте сказано: فِي الْمَسَاءِ ... بَعْدَ صَلَاةِ الْمَغْرِبِ.', 1, false, 'published', 1),
    (v_les32, v_s_ex, 'grammar_vocab', 'ar2ru', 'Какие три качества веры перечислил Пророк ﷺ в хадисе аль-Бухари и Муслима?', 'فَلَا يُؤْذِ جَارَهُ ... فَلْيُكْرِمْ ضَيْفَهُ ... فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
      '{"options": ["Не вредить соседу, оказывать почёт гостю и говорить благое либо молчать", "Покупать дорогие вещи", "Никого не приглашать домой", "Разговаривать громко"], "correct": 0}'::jsonb,
      'Три великих проявления веры в повседневных взаимоотношениях с людьми (аль-Бухари № 6018, Муслим № 47).', 1, false, 'published', 2),
    (v_les32, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Почему в предложении из текста «أَسْعَارُهُ لَيْسَتْ غَالِيَةً» («его цены не высокие») глагол لَيْسَتْ и сказуемое غَالِيَةً стоят в ЖЕНСКОМ роде единственного числа?', 'أَسْعَارُهُ لَيْسَتْ غَالِيَةً',
      '{"options": ["Потому что множественное число неразумных предметов (أَسْعَارٌ — цены) грамматически согласуется как ЖЕНСКИЙ РОД единственного числа!", "Это ошибка", "Потому что слово سِعْرٌ женского рода", "Из-за местоимения ـهُ"], "correct": 0}'::jsonb,
      'Золотой закон арабского синтаксиса (пригодится на всех следующих уровнях!): множественное число НЕРАЗУМНЫХ предметов (أَسْعَارٌ، كُتُبٌ، بُيُوتٌ) согласуется с глаголами и прилагательными как ЕДИНСТВЕННОЕ число ЖЕНСКОГО рода (لَيْسَتْ غَالِيَةً)!', 2, false, 'published', 3),
    (v_les32, v_s_ex, 'listening', 'listen_pick', 'Прослушайте предложение из текста и выберите его:', 'الْبَائِعُ رَجُلٌ صَادِقٌ وَأَمِينٌ فِي تِجَارَتِهِ.',
      '{"tts_text": "الْبَائِعُ رَجُلٌ صَادِقٌ وَأَمِينٌ فِي تِجَارَتِهِ.", "options": ["الْبَائِعُ رَجُلٌ صَادِقٌ وَأَمِينٌ فِي تِجَارَتِهِ.", "ذَهَبَ وَالِدُ طَارِقٍ إِلَى سُوقِ الْحَيِّ.", "الْمُضِيفُ الْكَرِيمُ يُكْرِمُ ضُيُوفَهُ.", "شَكَرَ الضُّيُوفُ اللَّهَ عَلَى نِعَمِهِ."], "correct": 0}'::jsonb,
      'Прозвучало: الْبَائِعُ رَجُلٌ صَادِقٌ وَأَمِينٌ فِي تِجَارَتِهِ.', 1, false, 'published', 4),
    (v_les32, v_s_ex, 'grammar_vocab', 'fill_blank', 'Подставьте слово «принимающий хозяин»: «___ الْكَرِيمُ يُكْرِمُ ضُيُوفَهُ.»', '___ الْكَرِيمُ يُكْرِمُ ضُيُوفَهُ.',
      '{"options": ["الْمُضِيفُ", "الطَّبَقُ", "السِّعْرُ", "الْأَرُزُّ"], "correct": 0}'::jsonb,
      'الْمُضِيفُ الْكَرِيمُ — щедрый хозяин.', 1, false, 'published', 5),
    (v_les32, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Его продукты дозволенные и свежие, а его цены не высокие»:', NULL,
      '{"target_tokens": ["طَعَامُهُ", "حَلَالٌ", "وَطَازَجٌ،", "وَأَسْعَارُهُ", "لَيْسَتْ", "غَالِيَةً."], "distractors": ["لَيْسَ", "غَالِيَةٌ"]}'::jsonb,
      'طَعَامُهُ حَلَالٌ وَطَازَجٌ، وَأَسْعَارُهُ لَيْسَتْ غَالِيَةً.', 2, false, 'published', 6),
    (v_les32, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте однокоренные и тематические слова урока:', NULL,
      '{"pairs": [{"left": "ضَيْفٌ · مُضِيفٌ · ضِيَافَةٌ", "right": "гость · хозяин · гостеприимство"}, {"left": "حَلَالٌ وَطَيِّبٌ", "right": "дозволенный и благой"}, {"left": "أَمِينٌ فِي تِجَارَتِهِ", "right": "честный в своей торговле"}, {"left": "ضَيْفٌ شَاكِرٌ", "right": "благодарный гость"}]}'::jsonb,
      'Замечательно!', 1, false, 'published', 7),
    (v_les32, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Еда дозволенная и свежая»', NULL,
      '{"accepted": ["الطَّعَامُ حَلَالٌ وَطَازَجٌ", "الطعام حلال وطازج", "الطَّعَامُ حَلَالٌ وَطَازَجٌ."], "hint_words": ["الطَّعَامُ", "حَلَالٌ", "وَطَازَجٌ", "حَلَالًا"]}'::jsonb,
      'الطَّعَامُ حَلَالٌ وَطَازَجٌ.', 2, false, 'published', 8),
    (v_les32, v_s_ex, 'writing', 'writing_prompt', 'Письменная практика Главы 8: опишите в 3 предложениях угощение для гостей или покупку продуктов на рынке (используйте لَيْسَ / لَيْسَتْ или названия блюд):', NULL,
      '{"min_words": 6, "required_any": ["طعام", "الطعام", "خبز", "تمر", "عسل", "شاي", "فاكهة", "سوق", "السوق", "ليس", "ليست", "حلال"], "sample_answer": "عَلَى الْمَائِدَةِ طَعَامٌ حَلَالٌ وَخُبْزٌ طَازَجٌ وَتَمْرٌ وَعَسَلٌ. الشَّايُ حَارٌّ وَلَيْسَ بَارِدًا. نَقُولُ قَبْلَ الطَّعَامِ: بِسْمِ اللَّهِ، وَبَعْدَهُ: الْحَمْدُ لِلَّهِ.", "hint_words": ["عَلَى", "الْمَائِدَةِ", "خُبْزٌ", "طَازَجٌ", "وَتَمْرٌ", "وَعَسَلٌ.", "الشَّايُ", "لَيْسَ", "بَارِدًا.", "الطَّعَامُ", "حَلَالٌ", "وَطَيِّبٌ."]}'::jsonb,
      'Отлично! Вы завершили Главу 8.', 3, false, 'published', 9);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les32;

  -- Экзамен после Главы 8
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000132',
    'chapter', v_l1, v_m13, v_c8,
    'Экзамен после Главы 8 · Гостеприимство, отрицание لَيْسَ, адаб еды и рынок',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';

END $$;
