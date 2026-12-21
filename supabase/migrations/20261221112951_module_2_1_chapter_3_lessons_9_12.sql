-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 2 · Модуль 2.1 · Глава 3 (Уроки 9–12)
-- «Время, часы, дорога, множественное число глагола и цели действий»
-- • Урок 9: Который час? (كَمِ السَّاعَةُ؟ · порядковые часы, النِّصْفُ, الرُّبْعُ, إِلَّا)
-- • Урок 10: Дорога в учебный центр и транспорт (أَرْكَبُ, أَصِلُ, أَرْجِعُ, أَمْشِي)
-- • Урок 11: Мн. число глагола (أَنْتُمْ تَـ...ُونَ / هُمْ يَـ...ُونَ) и частица цели لِـ + сура «Аль-Аср» (103:1–3)
-- • Урок 12 (книжное чтение): «Один благословенный день студента» + хадис Бухари № 6465 / Муслим № 782
-- • Экзамен Главы 3 (Уровень 2) + Итоговый экзамен Модуля 2.1
-- ============================================================================

DO $$
DECLARE
  v_l2 integer;
  v_m21 integer;
  v_c3 integer;

  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  v_les9 integer;
  v_les10 integer;
  v_les11 integer;
  v_les12 integer;

  v_s_d1 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_asr uuid;
  v_src_adwam uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer;
BEGIN
  SELECT id INTO v_l2 FROM public.levels WHERE number = 2;
  SELECT id INTO v_m21 FROM public.modules WHERE level_id = v_l2 AND number = 1;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m21, 3,
    'Глава 3 · Часы, дорога, мн. число глагола и цели',
    'الْفَصْلُ الثَّالِثُ: السَّاعَةُ وَالطَّرِيقُ وَالْأَهْدَافُ',
    'Обозначение времени по часам, транспорт и глаголы движения, множественное число мудари и частица цели لِـ',
    'published', 3
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, theme = EXCLUDED.theme, status = 'published', sort = 3
  RETURNING id INTO v_c3;

  -- Верифицированные источники (Shamela: сура «Аль-Аср» 103:1–3, Бухари № 6465 / Муслим № 782)
  v_src_asr := '11111111-1111-4111-a111-000000000205'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ru, ayah_from, ayah_to,
    aqeedah_checked, verification_status, reviewer_notes
  ) VALUES (
    v_src_asr, 'quran',
    'Коран · Сура 103 «Аль-Аср», аяты 1–3',
    'وَالْعَصْرِ ۝ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
    'Клянусь временем! Поистине, человек в убытке, кроме тех, которые уверовали, совершали праведные деяния, заповедали друг другу истину и заповедали друг другу терпение!',
    103, 'Аль-Аср', 1, 3,
    true, 'verified', 'Сверено по Shamela Mushaf Hafs (aya_ids=6177..6179).'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified';

  v_src_adwam := '11111111-1111-4111-a111-000000000206'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, bibliography_ref,
    aqeedah_checked, verification_status, reviewer_notes
  ) VALUES (
    v_src_adwam, 'hadith',
    'Сахих аль-Бухари № 6465 / Сахих Муслим № 782 · Постоянство в благих делах',
    'أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ تَعَالَى أَدْوَمُهَا وَإِنْ قَلَّ.',
    'Посланник Аллаха ﷺ сказал: «Самые любимые дела перед Всевышним Аллахом — постоянные, даже если они невелики».',
    'Сахих аль-Бухари / Сахих Муслим', '6465 / 782', 'sahih',
    'Shamela: صحيح البخاري (book_id=1681, page_id=9695), صحيح مسلم (book_id=1727, page_id=1759).',
    true, 'verified', 'Достоверный хадис (муттафакун алейхи). Сверено по Shamela.'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified';

  -- ==========================================================================
  -- УРОК 9 (L2): Который час? (كَمِ السَّاعَةُ؟)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c3, 9,
    'Урок 9 · Который час? (كَمِ السَّاعَةُ؟)',
    'الدَّرْسُ التَّاسِعُ: كَمِ السَّاعَةُ الْآنَ؟',
    'standard',
    'Как спрашивать и называть точное время по-арабски: порядковые часы (الْوَاحِدَةُ ... الثَّانِيَةَ عَشْرَةَ), половина (النِّصْفُ), четверть (الرُّبْعُ), «без» (إِلَّا).',
    18, 'published', 9
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les9;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les9;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les9;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les9;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les9;
  DELETE FROM public.exercises WHERE lesson_id = v_les9;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les9, 'dialog', 'Диалог · В котором часу начинается урок?', 'الْحِوَارُ: فِي أَيِّ سَاعَةٍ يَبْدَأُ الدَّرْسُ؟', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les9, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les9, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les9, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les9, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les9, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'كَمِ السَّاعَةُ الْآنَ يَا طَارِقُ؟', 'Который сейчас час, Тарик?', 1),
    (v_les9, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'السَّاعَةُ الْآنَ السَّابِعَةُ وَالنِّصْفُ صَبَاحًا.', 'Сейчас половина восьмого (7:30) утра.', 2),
    (v_les9, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'فِي أَيِّ سَاعَةٍ يَبْدَأُ دَرْسُ الْعَرَبِيَّةِ؟', 'В котором часу начинается урок арабского?', 3),
    (v_les9, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'يَبْدَأُ فِي السَّاعَةِ الثَّامِنَةِ وَالرُّبْعِ، وَيَنْتَهِي فِي السَّاعَةِ الْعَاشِرَةِ إِلَّا رُبْعًا.', 'Он начинается в 8:15 (восемь с четвертью) и заканчивается в 9:45 (без четверти десять).', 4),
    (v_les9, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'مَعَنَا وَقْتٌ كَافٍ، هَيَّا نَخْرُجُ الْآنَ!', 'У нас достаточно времени, давай выходить сейчас!', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('كَمِ السَّاعَةُ؟', 'который час?', 'ками-с-саа‘ату', 'phrase', 'س و ع', 'Основной вопрос о времени', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('الْآنَ', 'сейчас', 'аль-аана', 'particle', 'أ و ن', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('نِصْفٌ', 'половина (30 мин.)', 'нисфун', 'noun', 'أَنْصَافٌ', 'ن ص ف', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('رُبْعٌ', 'четверть (15 мин.)', 'руб‘ун', 'noun', 'أَرْبَاعٌ', 'ر ب ع', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَنْتَهِي', 'он заканчивается', 'янтахии', 'verb', 'ن ه ي', 'Порода VIII: اِنْتَهَى — يَنْتَهِي', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('السَّابِعَةُ', 'седьмой (час)', 'ас-сааби‘ату', 'numeral', 'س ب ع', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('الثَّامِنَةُ', 'восьмой (час)', 'ас-сааминату', 'numeral', 'ث م ن', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('الْعَاشِرَةُ', 'десятый (час)', 'аль-‘ааширату', 'numeral', 'ع ش ر', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les9, w1, true, 1), (v_les9, w2, true, 2), (v_les9, w3, true, 3), (v_les9, w4, true, 4),
    (v_les9, w5, true, 5), (v_les9, w6, true, 6), (v_les9, w7, true, 7), (v_les9, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w3, 'السَّاعَةُ السَّابِعَةُ وَالنِّصْفُ.', 'Семь часов тридцать минут (7:30).', 1),
    (w5, 'يَنْتَهِي الدَّرْسُ فِي السَّاعَةِ الْعَاشِرَةِ.', 'Урок заканчивается в десять часов.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les9, v_s_gr,
    'Как называть время по часам в арабском языке',
    'التَّعْبِيرُ عَنِ السَّاعَةِ',
    'Для обозначения часов используются **порядковые числительные женского рода** (так как слово `السَّاعَةُ` женского рода):
- **Ровно:** `السَّاعَةُ الثَّامِنَةُ` (8:00).
- **С минутами (`وَ` = плюс):** `وَالنِّصْفُ` (+30 мин.), `وَالرُّبْعُ` (+15 мин.), `وَالثُّلُثُ` (+20 мин.).
- **Без минут (`إِلَّا` = минус):** `إِلَّا رُبْعًا` (без 15 минут).',
    '[{"caption":"Примеры обозначения времени","headers":["Время","По-арабски","Буквально"],"rows":[["7:30","السَّابِعَةُ وَالنِّصْفُ","седьмой и половина"],["8:15","الثَّامِنَةُ وَالرُّبْعُ","восьмой и четверть"],["9:45","الْعَاشِرَةُ إِلَّا رُبْعًا","десятый без четверти"]]}]'::jsonb,
    '[{"left":"السَّاعَةُ الثَّامِنَةُ وَالرُّبْعُ (8:15)","right":"السَّاعَةُ الثَّامِنَةُ إِلَّا رُبْعًا (7:45)","note":"Союз وَ прибавляет минуты, а частица إِلَّا вычитает их."}]'::jsonb,
    '[{"ar":"يَبْدَأُ الدَّرْسُ فِي السَّاعَةِ الثَّامِنَةِ وَالرُّبْعِ.","ru":"Урок начинается в 8:15."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les9, v_s_ex, 'ar2ru', 'grammar_vocab', '1. Который это час: «السَّاعَةُ السَّابِعَةُ وَالنِّصْفُ»?', 'السَّاعَةُ السَّابِعَةُ وَالنِّصْفُ',
     '{"options":["7:30","7:15","6:30","8:30"],"correct":0}'::jsonb,
     'السَّابِعَةُ — 7, وَالنِّصْفُ — 30 минут → 7:30.', 1, 'published'),
    (v_les9, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Который это час: «السَّاعَةُ الْعَاشِرَةُ إِلَّا رُبْعًا»?', 'السَّاعَةُ الْعَاشِرَةُ إِلَّا رُبْعًا',
     '{"options":["9:45 (без четверти десять)","10:15","10:30","9:15"],"correct":0}'::jsonb,
     'إِلَّا رُبْعًا — «без четверти» → 9:45.', 2, 'published'),
    (v_les9, v_s_ex, 'ru2ar', 'grammar_vocab', '3. Как спросить: «Который сейчас час?»', NULL,
     '{"options":["كَمِ السَّاعَةُ الْآنَ؟","مَتَى الْعُطْلَةُ؟","بِكَمْ هٰذَا؟","لِمَاذَا الْآنَ؟"],"correct":0}'::jsonb,
     'كَمِ السَّاعَةُ الْآنَ؟ — «Который сейчас час?»', 3, 'published'),
    (v_les9, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'يَبْدَأُ الدَّرْسُ فِي السَّاعَةِ الثَّامِنَةِ وَالرُّبْعِ.',
     '{"tts_text":"يَبْدَأُ الدَّرْسُ فِي السَّاعَةِ الثَّامِنَةِ وَالرُّبْعِ.","options":["Урок начинается в 8:15.","Урок заканчивается в 7:30.","Сейчас без четверти десять.","Урок начинается в 6:00."],"correct":0}'::jsonb,
     'الثَّامِنَةِ وَالرُّبْعِ — 8:15.', 4, 'published'),
    (v_les9, v_s_ex, 'build_sentence', 'writing', '5. Соберите вопрос: «В котором часу начинается урок?»', NULL,
     '{"target_tokens":["فِي","أَيِّ","سَاعَةٍ","يَبْدَأُ","الدَّرْسُ؟"],"distractors":["يَنْتَهِي","إِلَّا"]}'::jsonb,
     'فِي أَيِّ سَاعَةٍ يَبْدَأُ الدَّرْسُ؟', 5, 'published');

  -- ==========================================================================
  -- УРОК 10 (L2): Дорога в учебный центр и транспорт
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c3, 10,
    'Урок 10 · Дорога в центр и транспорт',
    'الدَّرْسُ الْعَاشِرُ: فِي الطَّرِيقِ إِلَى الْمَرْكَزِ',
    'standard',
    'Глаголы движения (ехать/садиться на транспорт أَرْكَبُ, идти пешком أَمْشِي, прибывать أَصِلُ, возвращаться أَرْجِعُ, ждать أَنْتَظِرُ) и лексика дороги.',
    18, 'published', 10
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les10;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les10;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les10;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les10;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les10;
  DELETE FROM public.exercises WHERE lesson_id = v_les10;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les10, 'dialog', 'Диалог · Как ты добираешься до занятий?', 'الْحِوَارُ: كَيْفَ تَصِلِينَ إِلَى الْمَرْكَزِ؟', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les10, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les10, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les10, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les10, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les10, v_s_d1, v_maryam, 'a', 'مَرْيَمُ', 'f', 'كَيْفَ تَذْهَبِينَ إِلَى الْمَرْكَزِ يَا آمِنَةُ؟', 'Как ты добираешься до учебного центра, Амина?', 1),
    (v_les10, v_s_d1, v_amina, 'b', 'آمِنَةُ', 'f', 'بَيْتُنَا قَرِيبٌ، فَأَنَا أَمْشِي إِلَى الْمَرْكَزِ عَشْرَ دَقَائِقَ.', 'Наш дом близко, поэтому я иду пешком до центра десять минут.', 2),
    (v_les10, v_s_d1, v_maryam, 'a', 'مَرْيَمُ', 'f', 'أَمَّا بَيْتُنَا فَبَعِيدٌ قَلِيلًا، لِذٰلِكَ أَنْتَظِرُ الْحَافِلَةَ عِنْدَ الْمَحَطَّةِ وَأَرْكَبُهَا.', 'А наш дом немного далеко, поэтому я жду автобус на остановке и еду на нём.', 3),
    (v_les10, v_s_d1, v_amina, 'b', 'آمِنَةُ', 'f', 'مَتَى تَصِلِينَ إِلَى الْبَيْتِ بَعْدَ الدُّرُوسِ؟', 'Когда ты возвращаешься (прибываешь) домой после уроков?', 4),
    (v_les10, v_s_d1, v_maryam, 'a', 'مَرْيَمُ', 'f', 'أَرْجِعُ إِلَى الْبَيْتِ بِالسَّيَّارَةِ مَعَ وَالِدِي قَبْلَ صَلَاةِ الظُّهْرِ.', 'Я возвращаюсь домой на машине с отцом до молитвы зухр.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَمْشِي', 'я иду пешком', 'амшии', 'verb', 'م ش ي', 'مَشَى — يَمْشِي', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَرْكَبُ', 'я сажусь / еду (на транспорте)', 'аркабу', 'verb', 'ر ك ب', 'رَكِبَ — يَرْكَبُ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَصِلُ', 'я прибываю / добираюсь', 'асылю', 'verb', 'و ص ل', 'Глагол с начальной و (وَصَلَ — يَصِلُ)', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَرْجِعُ', 'я возвращаюсь', 'арджи‘у', 'verb', 'ر ج ع', 'رَجَعَ — يَرْجِعُ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَنْتَظِرُ', 'я жду', 'антазиру', 'verb', 'ن ظ ر', 'Порода VIII: اِنْتَظَرَ — يَنْتَظِرُ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('حَافِلَةٌ', 'автобус', 'хаафилятун', 'noun', 'حَافِلَاتٌ', 'ح ف ل', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('سَيَّارَةٌ', 'автомобиль, машина', 'сайяаратун', 'noun', 'سَيَّارَاتٌ', 'س ي ر', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('مَحَطَّةٌ', 'остановка, станция', 'махаттатун', 'noun', 'مَحَطَّاتٌ', 'ح ط ط', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les10, w1, true, 1), (v_les10, w2, true, 2), (v_les10, w3, true, 3), (v_les10, w4, true, 4),
    (v_les10, w5, true, 5), (v_les10, w6, true, 6), (v_les10, w7, true, 7), (v_les10, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w2, 'أَرْكَبُ الْحَافِلَةَ إِلَى الْمَرْكَزِ.', 'Я еду на автобусе в учебный центр.', 1),
    (w4, 'أَرْجِعُ إِلَى الْبَيْتِ قَبْلَ الظُّهْرِ.', 'Я возвращаюсь домой до зухра.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les10, v_s_gr,
    'Предлог средства передвижения «بِـ» и глаголы движения',
    'حَرْفُ «بِـ» لِلْمُوَاصَلَاتِ وَأَفْعَالُ الْحَرَكَةِ',
    'Чтобы сказать «на автобусе / на машине / на поезде», используется слитный предлог **بِـ** (ставит слово в родительный падеж с кясрой):
- `أَذْهَبُ بِالْحَافِلَةِ` (еду на автобусе)
- `أَرْجِعُ بِالسَّيَّارَةِ` (возвращаюсь на машине).
А после глагола **رَكِبَ — يَرْكَبُ** («садиться на транспорт») транспорт ставится прямо в винительном падеже **без предлога**: `أَرْكَبُ الْحَافِلَةَ`.',
    '[{"caption":"Два способа сказать о транспорте","headers":["Конструкция","Пример","Перевод"],"rows":[["ذَهَبَ / رَجَعَ + بِـ","أَرْجِعُ بِالسَّيَّارَةِ","Я возвращаюсь на машине"],["رَكِبَ + прямое дополнение","أَرْكَبُ الْحَافِلَةَ","Я сажусь в автобус / еду на автобусе"]]}]'::jsonb,
    '[{"left":"أَرْكَبُ الْحَافِلَةَ","right":"أَذْهَبُ بِالْحَافِلَةِ","note":"Обе фразы верны: после أَرْكَبُ предлог не нужен, а после أَذْهَبُ ставится предлог بِـ."}]'::jsonb,
    '[{"ar":"أَنْتَظِرُ الْحَافِلَةَ عِنْدَ الْمَحَطَّةِ.","ru":"Я жду автобус на остановке."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les10, v_s_ex, 'ar2ru', 'grammar_vocab', '1. Как переводится глагол «أَرْجِعُ»?', 'أَرْجِعُ',
     '{"options":["я возвращаюсь","я жду","я иду пешком","я сажусь"],"correct":0}'::jsonb,
     'رَجَعَ — يَرْجِعُ — «возвращаться».', 1, 'published'),
    (v_les10, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Выберите правильную форму: «أَرْجِعُ إِلَى الْبَيْتِ ___ مَعَ أَبِي.» (на машине)', 'أَرْجِعُ إِلَى الْبَيْتِ ___ مَعَ أَبِي.',
     '{"options":["بِالسَّيَّارَةِ","السَّيَّارَةَ","فِي سَيَّارَةٌ","عَلَى السَّيَّارَةِ"],"correct":0}'::jsonb,
     'После глагола движения для средства передвижения используется предлог بِـ + кясра: بِالسَّيَّارَةِ.', 2, 'published'),
    (v_les10, v_s_ex, 'ru2ar', 'grammar_vocab', '3. Как сказать «автобусная остановка / станция»?', NULL,
     '{"options":["مَحَطَّةٌ","مَكْتَبَةٌ","حَدِيقَةٌ","سُوقٌ"],"correct":0}'::jsonb,
     'مَحَطَّةٌ — «остановка, станция».', 3, 'published'),
    (v_les10, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'أَنْتَظِرُ الْحَافِلَةَ عِنْدَ الْمَحَطَّةِ وَأَرْكَبُهَا.',
     '{"tts_text":"أَنْتَظِرُ الْحَافِلَةَ عِنْدَ الْمَحَطَّةِ وَأَرْكَبُهَا.","options":["Я жду автобус на остановке и сажусь в него.","Я иду пешком до мечети десять минут.","Я возвращаюсь домой на машине с отцом.","Мы начинаем урок в восемь часов."],"correct":0}'::jsonb,
     'أَنْتَظِرُ الْحَافِلَةَ — «я жду автобус», أَرْكَبُهَا — «сажусь в него».', 4, 'published'),
    (v_les10, v_s_ex, 'matching', 'grammar_vocab', '5. Соедините слова дороги с переводом:', NULL,
     '{"pairs":[{"left":"أَمْشِي","right":"я иду пешком"},{"left":"أَصِلُ","right":"я прибываю"},{"left":"حَافِلَةٌ","right":"автобус"},{"left":"سَيَّارَةٌ","right":"машина"}]}'::jsonb,
     'Отлично! Эти 4 слова пригодятся в любом рассказе о дороге.', 5, 'published');

  -- ==========================================================================
  -- УРОК 11 (L2): Мн. число глагола (أَنْتُمْ / هُمْ) и частица цели «لِـ» + сура «Аль-Аср» (103:1–3)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c3, 11,
    'Урок 11 · Мн. число глагола (يَـ...ُونَ / تَـ...ُونَ) и цель «لِـ»',
    'الدَّرْسُ الْحَادِيَ عَشَرَ: الْجَمْعُ فِي الْمُضَارِعِ وَلَامُ التَّعْلِيلِ',
    'standard',
    'Спряжение глагола во множественном числе (أَنْتُمْ تَدْرُسُونَ, هُمْ يَعْمَلُونَ), частица цели لِـ с фатхой (لِأُصَلِّيَ, لِنَفْهَمَ) и сура «Аль-Аср» (103:1–3).',
    20, 'published', 11
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les11;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les11;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les11;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les11;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les11;
  DELETE FROM public.exercises WHERE lesson_id = v_les11;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les11;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_asr, v_les11, 'lesson', v_les11);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les11, 'dialog', 'Диалог · Зачем мы учимся и ценим время', 'الْحِوَارُ: لِمَاذَا نَتَعَلَّمُ وَنَحْفَظُ أَوْقَاتَنَا؟', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les11, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les11, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les11, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les11, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les11, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'يَا طُلَّابُ، أَنْتُمْ تَدْرُسُونَ الْعَرَبِيَّةَ وَتَكْتُبُونَ الْوَاجِبَاتِ بِجِدٍّ، مَا هَدَفُكُمْ؟', 'Студенты, вы изучаете арабский язык и усердно пишете задания — какова ваша цель?', 1),
    (v_les11, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'نَحْنُ نَدْرُسُ الْعَرَبِيَّةَ لِنَفْهَمَ الْقُرْآنَ وَنَقْرَأَ كُتُبَ الْعِلْمِ.', 'Мы изучаем арабский язык, чтобы понимать Коран и читать книги знаний.', 2),
    (v_les11, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'وَالطُّلَّابُ فِي مَرْكَزِنَا يَحْفَظُونَ أَوْقَاتَهُمْ وَيَعْمَلُونَ الصَّالِحَاتِ.', 'А студенты в нашем центре берегут своё время и совершают благие дела.', 3),
    (v_les11, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'نَعَمْ، هُمْ يَذْهَبُونَ إِلَى الْمَسْجِدِ لِيُصَلُّوا وَيَتَعَلَّمُونَ لِيَنْفَعُوا أُمَّتَهُمْ.', 'Да, они идут в мечеть, чтобы совершить молитву, и учатся, чтобы приносить пользу своей умме.', 4);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تَدْرُسُونَ', 'вы (мн. ч.) учитесь / изучаете', 'тадрусууна', 'verb', 'د ر س', '2 л. мн. ч. м.р. (أَنْتُمْ تَـ...ُونَ)', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَعْمَلُونَ', 'они работают / совершают дела', 'я‘малюуна', 'verb', 'ع م ل', '3 л. мн. ч. м.р. (هُمْ يَـ...ُونَ)', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('لِـ', 'чтобы, для того чтобы (лям цели)', 'ли-', 'particle', NULL, 'Ставит следующий глагол наст. вр. в наклонение насб (фатха на конце: لِنَفْهَمَ)', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('هَدَفٌ', 'цель', 'хадафун', 'noun', 'أَهْدَافٌ', 'ه د ف', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَنْفَعُ', 'он приносит пользу', 'янфа‘у', 'verb', 'ن ف ع', 'نَفَعَ — يَنْفَعُ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('صَالِحَةٌ', 'благое дело', 'саалихатун', 'noun', 'صَالِحَاتٌ', 'ص ل ح', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('أُمَّةٌ', 'умма, община', 'умматун', 'noun', 'أُمَمٌ', 'أ م م', 'published') RETURNING id INTO w7;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les11, w1, true, 1), (v_les11, w2, true, 2), (v_les11, w3, true, 3),
    (v_les11, w4, true, 4), (v_les11, w5, true, 5), (v_les11, w6, true, 6), (v_les11, w7, true, 7);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w3, 'أَدْرُسُ الْعَرَبِيَّةَ لِأَفْهَمَ الْقُرْآنَ.', 'Я изучаю арабский язык, чтобы понимать Коран.', 1),
    (w4, 'هَدَفُنَا طَلَبُ الْعِلْمِ النَّافِعِ.', 'Наша цель — приобретение полезного знания.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les11, v_s_gr,
    'Множественное число глагола (أَنْتُمْ / هُمْ) и частица цели «لِـ»',
    'الْجَمْعُ فِي الْمُضَارِعِ وَلَامُ التَّعْلِيلِ',
    '1. **Множественное число мужского рода в настоящем времени:**
   - **أَنْتُمْ (вы)** → `تَـ ... ـُونَ`: `تَدْرُسُونَ`, `تَكْتُبُونَ`, `تَذْهَبُونَ`.
   - **هُمْ (они)** → `يَـ ... ـُونَ`: `يَدْرُسُونَ`, `يَكْتُبُونَ`, `يَعْمَلُونَ`.

2. **Частица цели «لِـ» (لَامُ التَّعْلِيلِ — «чтобы»):**
   Когда перед глаголом настоящего времени стоит частица цели **لِـ**, конечная дамма (`ـُ`) меняется на **фатху (`ـَ`)**, а во множественном числе (`ـُونَ`) отпадает буква `ن` (`لِيُصَلُّوا`):
   - `أَفْهَمُ` → `لِأَفْهَمَ` (чтобы я понял)
   - `نَفْهَمُ` → `لِنَفْهَمَ` (чтобы мы поняли)
   - `يُصَلُّونَ` → `لِيُصَلُّوا` (чтобы они помолились).',
    '[{"caption":"Множественное число и частица цели لِـ","headers":["Форма","Обычный глагол","С частицей цели لِـ («чтобы»)"],"rows":[["أَنَا (я)","أَفْهَمُ","لِأَفْهَمَ"],["نَحْنُ (мы)","نَفْهَمُ","لِنَفْهَمَ"],["أَنْتُمْ (вы)","تَدْرُسُونَ","لِتَدْرُسُوا"],["هُمْ (они)","يُصَلُّونَ","لِيُصَلُّوا"]]}]'::jsonb,
    '[{"left":"نَحْنُ نَفْهَمُ الْقُرْآنَ","right":"نَدْرُسُ لِنَفْهَمَ الْقُرْآنَ","note":"После لِـ конечная огласовка глагола меняется с даммы (نَفْهَمُ) на фатху (لِنَفْهَمَ)."}]'::jsonb,
    '[{"ar":"نَحْنُ نَدْرُسُ الْعَرَبِيَّةَ لِنَفْهَمَ الْقُرْآنَ.","ru":"Мы изучаем арабский язык, чтобы понимать Коран."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les11, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильную форму после частицы цели «لِـ»: «أَدْرُسُ الْعَرَبِيَّةَ ___ الْقُرْآنَ.»', 'أَدْرُسُ الْعَرَبِيَّةَ ___ الْقُرْآنَ.',
     '{"options":["لِأَفْهَمَ","لِأَفْهَمُ","لِأَفْهَمِ","أَفْهَمُ"],"correct":0}'::jsonb,
     'Частица цели لِـ ставит глагол настоящего времени в насб (фатха на конце): لِأَفْهَمَ.', 1, 'published'),
    (v_les11, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Выберите 3-е лицо мн. числа: «الطُّلَّابُ ___ الصَّالِحَاتِ.» (Студенты совершают благие дела)', 'الطُّلَّابُ ___ الصَّالِحَاتِ.',
     '{"options":["يَعْمَلُونَ","تَعْمَلُونَ","يَعْمَلُ","أَعْمَلُ"],"correct":0}'::jsonb,
     'الطُّلَّابُ («они», هُمْ) → يَعْمَلُونَ.', 2, 'published'),
    (v_les11, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Как переводится слово «هَدَفٌ» (мн. ч. أَهْدَافٌ)?', 'هَدَفٌ',
     '{"options":["цель","время","дорога","урок"],"correct":0}'::jsonb,
     'هَدَفٌ — «цель».', 3, 'published'),
    (v_les11, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'نَحْنُ نَدْرُسُ الْعَرَبِيَّةَ لِنَفْهَمَ الْقُرْآنَ.',
     '{"tts_text":"نَحْنُ نَدْرُسُ الْعَرَبِيَّةَ لِنَفْهَمَ الْقُرْآنَ.","options":["Мы изучаем арабский язык, чтобы понимать Коран.","Они едут на автобусе в мечеть.","Вы повторяете слова каждый вечер.","Он ищет словарь в библиотеке."],"correct":0}'::jsonb,
     'لِنَفْهَمَ الْقُرْآنَ — «чтобы понимать Коран».', 4, 'published'),
    (v_les11, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Студенты берегут своё время»', NULL,
     '{"target_tokens":["الطُّلَّابُ","يَحْفَظُونَ","أَوْقَاتَهُمْ"],"distractors":["تَحْفَظِينَ","يَحْفَظُ"]}'::jsonb,
     'الطُّلَّابُ يَحْفَظُونَ أَوْقَاتَهُمْ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 12 (L2, READING + Итог Модуля 2.1): «Один благословенный день студента» + хадис Бухари № 6465
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c3, 12,
    'Урок 12 · Итог Модуля 2.1: Один благословенный день студента',
    'الدَّرْسُ الثَّانِيَ عَشَرَ: يَوْمٌ مُبَارَكٌ فِي حَيَاةِ طَالِبٍ',
    'reading',
    'Итоговый связный книжный текст на весь Модуль 2.1 (все формы глагола настоящего времени, часы, транспорт, отрицание لَا, предлоги и цели) + хадис о постоянстве в благих делах.',
    22, 'published', 12
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les12;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les12;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les12;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les12;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les12;
  DELETE FROM public.exercises WHERE lesson_id = v_les12;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les12;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_adwam, v_les12, 'lesson', v_les12);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les12, 'text', 'Итоговый текст Модуля 2.1 · Один благословенный день', 'قِرَاءَةٌ شَامِلَةٌ: يَوْمٌ مُبَارَكٌ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les12, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les12, 'grammar', 'Полная карта глагола Модуля 2.1', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les12, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les12, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les12, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'يَسْتَيْقِظُ يَاسِرٌ كُلَّ يَوْمٍ قَبْلَ الْفَجْرِ، يَتَوَضَّأُ وَيَذْهَبُ إِلَى الْمَسْجِدِ لِيُصَلِّيَ مَعَ الْجَمَاعَةِ.', 'Каждый день Ясир просыпается до фаджра, совершает омовение и идёт в мечеть, чтобы помолиться вместе с джамаатом.', 1),
    (v_les12, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'بَعْدَ الصَّلَاةِ يَقْرَأُ صَفْحَةً مِنَ الْقُرْآنِ وَيَتَنَاوَلُ الْفُطُورَ مَعَ أُسْرَتِهِ.', 'После молитвы он читает страницу Корана и завтракает вместе со своей семьёй.', 2),
    (v_les12, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'فِي السَّاعَةِ السَّابِعَةِ وَالنِّصْفِ يَخْرُجُ مِنَ الْبَيْتِ وَيَمْشِي إِلَى الْمَرْكَزِ مَعَ أُخْتِهِ آمِنَةَ.', 'В 7:30 он выходит из дома и идёт пешком в учебный центр со своей сестрой Аминой.', 3),
    (v_les12, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'يَبْدَأُ الدَّرْسُ فِي الثَّامِنَةِ وَالرُّبْعِ؛ يَسْتَمِعُ الطُّلَّابُ إِلَى الشَّرْحِ وَلَا يَتَكَلَّمُونَ أَثْنَاءَهُ.', 'Урок начинается в 8:15; студенты внимательно слушают объяснение и не разговаривают во время него.', 4),
    (v_les12, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'بَعْدَ الظُّهْرِ يَرْجِعُ يَاسِرٌ إِلَى الْبَيْتِ، يَسْتَرِيحُ قَلِيلًا، ثُمَّ يَكْتُبُ الْوَاجِبَ وَيُرَاجِعُ الْكَلِمَاتِ.', 'После зухра Ясир возвращается домой, немного отдыхает, затем пишет домашнее задание и повторяет слова.', 5),
    (v_les12, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'فِي الْمَسَاءِ يَجْلِسُ مَعَ وَالِدَيْهِ وَيَشْكُرُ اللَّهَ عَلَى نِعْمَةِ الْعِلْمِ وَالصِّحَّةِ، ثُمَّ يَنَامُ مُبَكِّرًا.', 'Вечером он сидит со своими родителями и благодарит Аллаха за милость знания и здоровья, а затем рано ложится спать.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَسْتَرِيحُ', 'он отдыхает', 'ястарииху', 'verb', 'ر و ح', 'Порода X: اِسْتَرَاحَ — يَسْتَرِيحُ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَشْكُرُ', 'он благодарит', 'яшкуру', 'verb', 'ش ك ر', 'شَكَرَ — يَشْكُرُ (с предлогом عَلَى — за что-то)', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَنَامُ', 'он спит / ложится спать', 'янааму', 'verb', 'ن و م', 'نَامَ — يَنَامُ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('جَمَاعَةٌ', 'джамаат, коллектив', 'джамаа‘атун', 'noun', 'جَمَاعَاتٌ', 'ج م ع', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('نِعْمَةٌ', 'милость, благо', 'ни‘матун', 'noun', 'نِعَمٌ', 'ن ع م', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('حَيَاةٌ', 'жизнь', 'хаяатун', 'noun', 'ح ي ي', 'published') RETURNING id INTO w6;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les12, w1, true, 1), (v_les12, w2, true, 2), (v_les12, w3, true, 3),
    (v_les12, w4, true, 4), (v_les12, w5, true, 5), (v_les12, w6, true, 6);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w2, 'أَشْكُرُ اللَّهَ عَلَى نِعْمَةِ الْعِلْمِ.', 'Я благодарю Аллаха за милость знания.', 1),
    (w3, 'أَنَامُ مُبَكِّرًا لِأَسْتَيْقِظَ قَبْلَ الْفَجْرِ.', 'Я ложусь спать рано, чтобы проснуться до фаджра.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les12, v_s_gr,
    'Полная карта глагола настоящего времени Модуля 2.1',
    'خَرِيطَةُ الْفِعْلِ الْمُضَارِعِ (الْوَحْدَةُ 2.1)',
    'Поздравляем с завершением **Модуля 2.1**! Вы научились свободно строить арабские глагольные предложения настоящего времени, называть время, объяснять причину (`لِأَنَّ`), цель (`لِـ`) и отрицание (`لَا`).',
    '[{"caption":"8 главных форм настоящего времени (دَرَسَ — учиться)","headers":["Лицо","Форма","Отрицание (لَا)","С целью (لِـ)"],"rows":[["أَنَا (я)","أَدْرُسُ","لَا أَدْرُسُ","لِأَدْرُسَ"],["نَحْنُ (мы)","نَدْرُسُ","لَا نَدْرُسُ","لِنَدْرُسَ"],["أَنْتَ (ты, м.р.)","تَدْرُسُ","لَا تَدْرُسُ","لِتَدْرُسَ"],["أَنْتِ (ты, ж.р.)","تَدْرُسِينَ","لَا تَدْرُسِينَ","لِتَدْرُسِي"],["هُوَ (он)","يَدْرُسُ","لَا يَدْرُسُ","لِيَدْرُسَ"],["هِيَ (она)","تَدْرُسُ","لَا تَدْرُسُ","لِتَدْرُسَ"],["أَنْتُمْ (вы)","تَدْرُسُونَ","لَا تَدْرُسُونَ","لِتَدْرُسُوا"],["هُمْ (они)","يَدْرُسُونَ","لَا يَدْرُسُونَ","لِيَدْرُسُوا"]]}]'::jsonb,
    '[]'::jsonb,
    '[{"ar":"أَنَامُ مُبَكِّرًا لِأَسْتَيْقِظَ قَبْلَ صَلَاةِ الْفَجْرِ.","ru":"Я ложусь спать рано, чтобы проснуться до молитвы фаджр."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les12, v_s_ex, 'reading_comprehension', 'reading', '1. Во сколько Ясир и Амина выходят из дома?', 'فِي السَّاعَةِ السَّابِعَةِ وَالنِّصْفِ يَخْرُجُ مِنَ الْبَيْتِ وَيَمْشِي إِلَى الْمَرْكَزِ مَعَ أُخْتِهِ آمِنَةَ.',
     '{"passage_ru":"В 7:30 он выходит из дома и идёт пешком в центр со своей сестрой Аминой.","options":["В 7:30","В 8:15","В 9:45","После зухра"],"correct":0}'::jsonb,
     'السَّابِعَةِ وَالنِّصْفِ — 7:30.', 1, 'published'),
    (v_les12, v_s_ex, 'reading_comprehension', 'reading', '2. Что Ясир делает после зухра, когда возвращается домой?', 'بَعْدَ الظُّهْرِ يَرْجِعُ يَاسِرٌ إِلَى الْبَيْتِ، يَسْتَرِيحُ قَلِيلًا، ثُمَّ يَكْتُبُ الْوَاجِبَ وَيُرَاجِعُ الْكَلِمَاتِ.',
     '{"passage_ru":"После зухра Ясир возвращается домой, немного отдыхает, затем пишет задание и повторяет слова.","options":["Немного отдыхает, затем пишет задание и повторяет слова","Сразу ложится спать","Едет на рынок","Идёт на автобусную остановку"],"correct":0}'::jsonb,
     'يَسْتَرِيحُ قَلِيلًا، ثُمَّ يَكْتُبُ الْوَاجِبَ وَيُرَاجِعُ الْكَلِمَاتِ.', 2, 'published'),
    (v_les12, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Как переводится глагол «يَسْتَرِيحُ»?', 'يَسْتَرِيحُ',
     '{"options":["он отдыхает","он спит","он благодарит","он выходит"],"correct":0}'::jsonb,
     'اِسْتَرَاحَ — يَسْتَرِيحُ («отдыхать»).', 3, 'published'),
    (v_les12, v_s_ex, 'translate_sentence', 'writing', '4. Переведите на арабский: «Я благодарю Аллаха за милость знания»', NULL,
     '{"accepted":["أَشْكُرُ اللَّهَ عَلَى نِعْمَةِ الْعِلْمِ","اشكر الله على نعمة العلم","أنا أشكر الله على نعمة العلم"],"hint_words":["أَشْكُرُ","اللَّهَ","عَلَى","نِعْمَةِ","الْعِلْمِ"]}'::jsonb,
     'أَشْكُرُ اللَّهَ عَلَى نِعْمَةِ الْعِلْمِ.', 4, 'published');

  -- Экзамен Главы 3 (Уровень 2)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000213',
    'chapter', v_l2, v_m21, v_c3,
    'Экзамен после Главы 3 (Уровень 2) · Часы, дорога, мн. число глагола и цель لِـ',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';

  -- Итоговый экзамен Модуля 2.1
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000219',
    'module', v_l2, v_m21, NULL,
    'Итоговый экзамен Модуля 2.1 · Глагол настоящего времени и распорядок дня',
    '{"question_count": 15}'::jsonb, 20, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, status = 'published';
END $$;
