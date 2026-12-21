-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 2 (Начальный II) · Модуль 2.3
-- Глава 9 (Уроки 33–36): «Сложные предложения, условные связки и финал Уровня 2»
--   • Урок 33: Относительные местоимения «который / которая / которые» (الَّذِي / الَّتِي / الَّذِينَ)
--   • Урок 34: Условные предложения с إِذَا («если / когда») и причины с لِأَنَّ / لِذٰلِكَ
--   • Урок 35: Итоговая система трёх времён (الْمَاضِي / الْمُضَارِعُ / الْأَمْرُ) + Коран 29:69
--   • Урок 36 (Книжное чтение): «Письмо выпускника Уровня 2» + Сахих аль-Бухари № 71
--   • Экзамен Главы 9 + Итоговый экзамен Модуля 2.3 + Выпускной экзамен всего Уровня 2 (40 вопросов)
-- ============================================================================

DO $$
DECLARE
  v_l2 integer;
  v_m23 integer;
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
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_ankabut uuid;
  v_src_yurid uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer;
BEGIN
  SELECT id INTO v_l2 FROM public.levels WHERE number = 2;
  SELECT id INTO v_m23 FROM public.modules WHERE level_id = v_l2 AND number = 3;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  -- Глава 9 Модуля 2.3
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m23, 3,
    'Глава 9 · Сложные предложения и выпускное обобщение Уровня 2',
    'الْفَصْلُ التَّاسِعُ: الْجُمَلُ الْمُرَكَّبَةُ وَخِتَامُ الْمُسْتَوَى الثَّانِي',
    'Относительные местоимения (الَّذِي / الَّتِي / الَّذِينَ), условные предложения (إِذَا), полная система глаголов и выпускной итог Уровня 2',
    'published', 9
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 9
  RETURNING id INTO v_c9;

  -- Верифицированные исламские первоисточники (Shamela: Коран 29:69, Сахих аль-Бухари № 71)
  v_src_ankabut := '11111111-1111-4111-a111-000000000217'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_ankabut, 'quran',
    'Коран · Сура 29 «Аль-Анкабут», аят 69',
    'وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ',
    'А тех, которые усердствовали ради Нас, Мы непременно поведём Нашими путями. Поистине, Аллах — с творящими добро.',
    29, 'العنكبوت', 'Аль-Анкабут (Паук)', 69, 69,
    'shamela', 'quran:29:69 (aya_id=3409)',
    true, 'verified', now(), 'Сверено по Shamela Mushaf Hafs (aya_id=3409).'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  v_src_yurid := '11111111-1111-4111-a111-000000000218'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, bibliography_ref,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_yurid, 'hadith',
    'Сахих аль-Бухари № 71 / Сахих Муслим № 1037 · Понимание религии — признак блага',
    'مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ.',
    'Посланник Аллаха ﷺ сказал: «Кому Аллах желает блага, тому Он дарует понимание религии».',
    'Сахих аль-Бухари / Сахих Муслим', '71 / 1037', 'sahih',
    'Shamela: صحيح البخاري — ط السلطانية (book_id=1681, page_id=135).',
    'shamela', 'book_id=1681, page_id=135',
    true, 'verified', now(), 'Достоверный хадис (муттафакун алейхи). Сверено по Shamela.'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  -- ==========================================================================
  -- УРОК 33 (L2): Относительные местоимения «который / которая / которые» (الَّذِي / الَّتِي / الَّذِينَ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c9, 1,
    'Урок 33 · Относительные местоимения: الَّذِي (который), الَّتِي (которая), الَّذِينَ (которые)',
    'الدَّرْسُ الثَّالِثُ وَالثَّلَاثُونَ: الْأَسْمَاءُ الْمَوْصُولَةُ (الَّذِي / الَّتِي / الَّذِينَ)',
    'standard',
    'Построение развёрнутых определений с الَّذِي (м.р. ед. ч.), الَّتِي (ж.р. ед. ч. и мн. ч. неразумных) и الَّذِينَ (мн. ч. людей).',
    18, 'published', 33
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les33;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les33;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les33;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les33;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les33;
  DELETE FROM public.exercises WHERE lesson_id = v_les33;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les33, 'dialog', 'Диалог · Книги и учителя, которых мы ценим', 'الْحِوَارُ: الْكِتَابُ الَّذِي قَرَأْتُهُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les33, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les33, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les33, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les33, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les33, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'هٰذَا هُوَ الْكِتَابُ الَّذِي قَرَأْتُهُ الْأُسْبُوعَ الْمَاضِيَ، وَهُوَ نَافِعٌ جِدًّا.', 'Вот книга, которую я прочитал на прошлой неделе, и она очень полезная.', 1),
    (v_les33, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'وَأَيْنَ الْقِصَّةُ الَّتِي كَتَبْتَهَا عَنْ رِحْلَتِكَ إِلَى الْمَدِينَةِ؟', 'А где рассказ, который ты написал о своей поездке в Медину?', 2),
    (v_les33, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'هِيَ فِي الدَّفْتَرِ، وَالْكَلِمَاتُ الَّتِي حَفِظْنَاهَا سَاعَدَتْنِي كَثِيرًا فِي كِتَابَتِهَا.', 'Он в тетради, а слова, которые мы выучили, очень помогли мне в его написании.', 3),
    (v_les33, v_s_d1, v_mansur, 'c', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'الطُّلَّابُ الَّذِينَ يُرَاجِعُونَ كُلَّ يَوْمٍ يَتَقَدَّمُونَ بِسُرْعَةٍ كَبِيرَةٍ.', 'Ученики, которые повторяют каждый день, продвигаются с большой скоростью.', 4);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('الَّذِي', 'который (м.р. ед. ч.)', 'аллязии', 'pronoun', NULL, 'Согласуется с определённым именем м.р.: الْكِتَابُ الَّذِي...', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('الَّتِي', 'которая / которые (ж.р. ед. ч. и мн. ч. предметов)', 'аллятии', 'pronoun', NULL, 'الْقِصَّةُ الَّتِي... / الْكَلِمَاتُ الَّتِي...', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('الَّذِينَ', 'которые (мн. ч. людей)', 'аллязиина', 'pronoun', NULL, 'الطُّلَّابُ الَّذِينَ يَجْتَهِدُونَ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَتَقَدَّمُ', 'он продвигается вперёд / прогрессирует', 'ятакаддаму', 'verb', 'ق د م', 'Порода V: تَقَدَّمَ — يَتَقَدَّمُ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('كِتَابَةٌ', 'написание, письмо', 'китаабатун', 'noun', 'ك ت ب', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('سُرْعَةٌ', 'скорость, быстрота', 'сур‘атун', 'noun', 'س ر ع', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('مَعْلُومَةٌ', 'информация, сведение', 'ма‘лююматун', 'noun', 'مَعْلُومَاتٌ', 'ع ل م', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('مُتَقَدِّمٌ', 'продвинутый', 'мутакаддимун', 'adj', 'ق د م', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les33, w1, true, 1), (v_les33, w2, true, 2), (v_les33, w3, true, 3), (v_les33, w4, true, 4),
    (v_les33, w5, true, 5), (v_les33, w6, true, 6), (v_les33, w7, true, 7), (v_les33, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'هٰذَا هُوَ الْأُسْتَاذُ الَّذِي يُعَلِّمُنَا الْعَرَبِيَّةَ.', 'Вот устаз, который учит нас арабскому.', 1),
    (w2, 'الْكَلِمَاتُ الَّتِي حَفِظْتُهَا سَهْلَةٌ جِدًّا.', 'Слова, которые я выучил, очень лёгкие.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les33, v_s_gr,
    'Относительные местоимения: الَّذِي / الَّتِي / الَّذِينَ',
    'الْأَسْمَاءُ الْمَوْصُولَةُ',
    'Относительные местоимения вводят придаточное предложение («который...») после **определённого** существительного (с артиклем `الْـ`):\n- **الَّذِي** — м.р. ед. ч.: `الْكِتَابُ الَّذِي قَرَأْتُهُ` (*книга, которую я прочитал* — обратите внимание на возвратное местоимение `ـهُ` на конце глагола!).\n- **الَّتِي** — ж.р. ед. ч. **и множественное число неодушевлённых предметов**: `الْقِصَّةُ الَّتِي كَتَبْتُهَا`, `الْكَلِمَاتُ الَّتِي حَفِظْنَاهَا`.\n- **الَّذِينَ** — мн. ч. людей: `الطُّلَّابُ الَّذِينَ يَجْتَهِدُونَ`.',
    '[{"caption":"Согласование الَّذِي / الَّتِي / الَّذِينَ","headers":["Определяемое слово","Местоимение","Пример","Перевод"],"rows":[["м.р. ед. ч.","الَّذِي","الْكِتَابُ الَّذِي قَرَأْتُهُ","книга, которую я прочитал"],["ж.р. ед. ч.","الَّتِي","الْقِصَّةُ الَّتِي كَتَبْتُهَا","рассказ, который я написал"],["мн. ч. предметов","الَّتِي","الْكَلِمَاتُ الَّتِي حَفِظْنَاهَا","слова, которые мы выучили"],["мн. ч. людей","الَّذِينَ","الطُّلَّابُ الَّذِينَ يُرَاجِعُونَ","ученики, которые повторяют"]]}]'::jsonb,
    '[{"left":"الْكَلِمَاتُ الَّتِي (предметы — الَّتِي)","right":"الطُّلَّابُ الَّذِينَ (люди — الَّذِينَ)","note":"Множественное число неодушевлённых предметов в арабском всегда согласуется как ж.р. ед. ч. (الَّتِي)."}]'::jsonb,
    '[{"ar":"هٰذَا هُوَ الْمَسْجِدُ الَّذِي نُصَلِّي فِيهِ.","ru":"Вот мечеть, в которой мы молимся."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les33, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите нужное местоимение: «الْكَلِمَاتُ ___ حَفِظْنَاهَا نَافِعَةٌ.» (Слова, которые мы выучили)', 'الْكَلِمَاتُ ___ حَفِظْنَاهَا نَافِعَةٌ.',
     '{"options":["الَّذِي","الَّتِي","الَّذِينَ","هٰذَا"],"correct":1}'::jsonb,
     'الْكَلِمَاتُ — мн. число неодушевлённого предмета → согласуется как ж.р. ед. ч.: الَّتِي.', 1, 'published'),
    (v_les33, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Выберите местоимение для людей во мн. числе: «الطُّلَّابُ ___ يُرَاجِعُونَ كُلَّ يَوْمٍ.»', 'الطُّلَّابُ ___ يُرَاجِعُونَ كُلَّ يَوْمٍ.',
     '{"options":["الَّذِي","الَّتِي","الَّذِينَ","مَا"],"correct":2}'::jsonb,
     'Для людей во множественном числе используется الَّذِينَ.', 2, 'published'),
    (v_les33, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает глагол «يَتَقَدَّمُونَ»?', 'يَتَقَدَّمُونَ',
     '{"options":["они продвигаются вперёд","они опаздывают","они возвращаются","они забывают"],"correct":0}'::jsonb,
     'تَقَدَّمَ — يَتَقَدَّمُ — «продвигаться вперёд, делать успехи».', 3, 'published'),
    (v_les33, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'الطُّلَّابُ الَّذِينَ يُرَاجِعُونَ كُلَّ يَوْمٍ يَتَقَدَّمُونَ بِسُرْعَةٍ كَبِيرَةٍ.',
     '{"tts_text":"الطُّلَّابُ الَّذِينَ يُرَاجِعُونَ كُلَّ يَوْمٍ يَتَقَدَّمُونَ بِسُرْعَةٍ كَبِيرَةٍ.","options":["Ученики, которые повторяют каждый день, продвигаются с большой скоростью.","Вот книга, которую я прочитал на прошлой неделе.","Слова, которые мы выучили, очень помогли мне.","А где рассказ, который ты написал о своей поездке?"],"correct":0}'::jsonb,
     'الَّذِينَ يُرَاجِعُونَ — которые повторяют, يَتَقَدَّمُونَ بِسُرْعَةٍ — быстро продвигаются.', 4, 'published'),
    (v_les33, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Вот книга, которую я прочитал вчера»', NULL,
     '{"target_tokens":["هٰذَا","الْكِتَابُ","الَّذِي","قَرَأْتُهُ","أَمْسِ"],"distractors":["الَّتِي","الَّذِينَ"]}'::jsonb,
     'هٰذَا الْكِتَابُ الَّذِي قَرَأْتُهُ أَمْسِ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 34 (L2): Условные предложения с إِذَا («если / когда») и логические связки
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c9, 2,
    'Урок 34 · Условные предложения с إِذَا («если / когда») и связки لِذٰلِكَ / لٰكِنَّ',
    'الدَّرْسُ الرَّابِعُ وَالثَّلَاثُونَ: إِذَا اجْتَهَدْتَ نَجَحْتَ',
    'standard',
    'Построение условных фраз с إِذَا + прошедшее время (со значением будущего/общего правила) и логических связок речи: لٰكِنَّ (но), لِذٰلِكَ (поэтому), عِنْدَمَا (когда).',
    18, 'published', 34
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les34;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les34;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les34;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les34;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les34;
  DELETE FROM public.exercises WHERE lesson_id = v_les34;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les34, 'dialog', 'Диалог · Секрет уверенного чтения по-арабски', 'الْحِوَارُ: إِذَا صَبَرْتَ وَصَلْتَ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les34, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les34, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les34, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les34, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les34, v_s_d1, v_amina, 'a', 'آمِنَةُ', 'f', 'عِنْدَمَا بَدَأْتُ تَعَلُّمَ الْعَرَبِيَّةِ ظَنَنْتُ أَنَّ الْقَوَاعِدَ صَعْبَةٌ، لٰكِنَّهَا أَصْبَحَتْ وَاضِحَةً الْآنَ.', 'Когда я начала учить арабский, я думала, что правила трудные, но теперь они стали ясными.', 1),
    (v_les34, v_s_d1, v_salma, 'b', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'نَعَمْ يَا آمِنَةُ، إِذَا فَهِمْتِ الْأَسَاسَ سَهُلَ عَلَيْكِ كُلُّ مَا بَعْدَهُ.', 'Да, Амина: если ты поняла основу, тебе станет лёгким всё, что идёт после неё.', 2),
    (v_les34, v_s_d1, v_maryam, 'c', 'مَرْيَمُ', 'f', 'وَإِذَا قَرَأْنَا كُلَّ يَوْمٍ عَشْرَ دَقَائِقَ فَسَوْفَ نَتَقَدَّمُ كَثِيرًا، لِذٰلِكَ جَعَلْتُ الْقِرَاءَةَ عَادَةً يَوْمِيَّةً.', 'И если мы будем читать каждый день по десять минут, то сильно продвинемся — поэтому я сделала чтение ежедневной привычкой.', 3),
    (v_les34, v_s_d1, v_salma, 'b', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'أَحْسَنْتِ يَا مَرْيَمُ! إِذَا دَاوَمْتِ عَلَى الْعَمَلِ الصَّالِحِ رَأَيْتِ ثَمَرَتَهُ قَرِيبًا.', 'Молодец, Марьям! Если будешь постоянна в благом деле, скоро увидишь его плод.', 4);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('إِذَا', 'если / когда (условие)', 'изаа', 'particle', NULL, 'Обычно идёт с глаголом прошедшего времени: إِذَا اجْتَهَدْتَ نَجَحْتَ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('عِنْدَمَا', 'когда (союз времени)', '‘индамаа', 'particle', NULL, 'عِنْدَمَا بَدَأْتُ — когда я начал(а)', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('لٰكِنَّ', 'но, однако', 'ляякинна', 'particle', NULL, 'Со слитным местоимением: لٰكِنَّهَا (но она)', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('لِذٰلِكَ', 'поэтому, вследствие этого', 'лизаалика', 'phrase', NULL, 'Связка причины и следствия', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَصْبَحَ', 'он стал / сделался', 'асбаха', 'verb', 'ص ب ح', 'Из группы كَانَ: أَصْبَحَتْ وَاضِحَةً (стала ясной)', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('عَادَةٌ', 'привычка, обычай', '‘аадатун', 'noun', 'عَادَاتٌ', 'ع و د', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('ثَمَرَةٌ', 'плод, результат', 'самаратун', 'noun', 'ثَمَرَاتٌ', 'ث م ر', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَسَاسٌ', 'основа, фундамент', 'асаасун', 'noun', 'أ س س', 'Мн. ч. أُسُسٌ', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les34, w1, true, 1), (v_les34, w2, true, 2), (v_les34, w3, true, 3), (v_les34, w4, true, 4),
    (v_les34, w5, true, 5), (v_les34, w6, true, 6), (v_les34, w7, true, 7), (v_les34, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'إِذَا اجْتَهَدْتَ فِي الدِّرَاسَةِ نَجَحْتَ بِإِذْنِ اللَّهِ.', 'Если будешь стараться в учёбе — преуспеешь с позволения Аллаха.', 1),
    (w5, 'أَصْبَحَتِ الْقِرَاءَةُ الْعَرَبِيَّةُ سَهْلَةً بِالْمُمَارَسَةِ.', 'Арабское чтение стало лёгким благодаря практике.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les34, v_s_gr,
    'Условная конструкция с إِذَا и связки связной речи (لٰكِنَّ / لِذٰلِكَ / عِنْدَمَا)',
    'أُسْلُوبُ الشَّرْطِ بِـ «إِذَا» وَأَدَوَاتُ الرَّبْطِ',
    'В арабском языке после **إِذَا** («если / когда») традиционно ставится **глагол прошедшего времени**, но переводится он **настоящим или будущим**:\n- `إِذَا اجْتَهَدْتَ نَجَحْتَ` — *Если будешь стараться, то преуспеешь*.\n- Если во второй части стоит будущее `سَوْفَ` или повелительное наклонение, перед ним ставится соединительная частица **فَـ**: `إِذَا قَرَأْنَا فَسَوْفَ نَتَقَدَّمُ`.',
    '[{"caption":"Логические связки речи","headers":["Связка","Значение","Пример"],"rows":[["إِذَا","если / когда (условие)","إِذَا صَبَرْتَ وَصَلْتَ"],["عِنْدَمَا","когда (время)","عِنْدَمَا بَدَأْتُ"],["لٰكِنَّ","но, однако","لٰكِنَّهَا أَصْبَحَتْ وَاضِحَةً"],["لِذٰلِكَ","поэтому","لِذٰلِكَ جَعَلْتُهَا عَادَةً"]]}]'::jsonb,
    '[{"left":"كَانَتْ صَعْبَةً (была трудной)","right":"أَصْبَحَتْ وَاضِحَةً (стала ясной)","note":"Глагол أَصْبَحَ («стал»), как и كَانَ, ставит сказуемое в винительный падеж (фатха)."}]'::jsonb,
    '[{"ar":"إِذَا فَهِمْتَ الْأَسَاسَ سَهُلَ عَلَيْكَ كُلُّ شَيْءٍ.","ru":"Если ты понял основу, всё станет для тебя лёгким."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les34, v_s_ex, 'ar2ru', 'grammar_vocab', '1. Как переводится арабская пословица «إِذَا اجْتَهَدْتَ نَجَحْتَ»?', 'إِذَا اجْتَهَدْتَ نَجَحْتَ',
     '{"options":["Если будешь стараться — преуспеешь","Когда ты устал — отдохни","Хотя ты опоздал — успел","Если ты забыл — спроси"],"correct":0}'::jsonb,
     'إِذَا + прошедшее время передаёт общее условие: «если будешь стараться — преуспеешь».', 1, 'published'),
    (v_les34, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Выберите связку со значением «поэтому»: «الْقِرَاءَةُ مُفِيدَةٌ، ___ أَقْرَأُ كُلَّ يَوْمٍ.»', 'الْقِرَاءَةُ مُفِيدَةٌ، ___ أَقْرَأُ كُلَّ يَوْمٍ.',
     '{"options":["لِذٰلِكَ","عِنْدَمَا","إِذَا","دُونَ"],"correct":0}'::jsonb,
     'لِذٰلِكَ — «поэтому».', 2, 'published'),
    (v_les34, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает глагол «أَصْبَحَتْ»?', 'أَصْبَحَتْ',
     '{"options":["она стала / сделалась","она забыла","она спросила","она уехала"],"correct":0}'::jsonb,
     'أَصْبَحَ / أَصْبَحَتْ — «стал / стала».', 3, 'published'),
    (v_les34, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'إِذَا دَاوَمْتِ عَلَى الْعَمَلِ الصَّالِحِ رَأَيْتِ ثَمَرَتَهُ قَرِيبًا.',
     '{"tts_text":"إِذَا دَاوَمْتِ عَلَى الْعَمَلِ الصَّالِحِ رَأَيْتِ ثَمَرَتَهُ قَرِيبًا.","options":["Если будешь постоянна в благом деле, скоро увидишь его плод.","Когда я начала учить арабский, правила казались трудными.","Слова, которые мы выучили, очень помогли мне.","Я сделала чтение ежедневной привычкой."],"correct":0}'::jsonb,
     'دَاوَمْتِ — будешь постоянна, رَأَيْتِ ثَمَرَتَهُ قَرِيبًا — скоро увидишь его плод.', 4, 'published'),
    (v_les34, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Когда я начал учиться, правила стали ясными»', NULL,
     '{"target_tokens":["عِنْدَمَا","بَدَأْتُ","أَصْبَحَتِ","الْقَوَاعِدُ","وَاضِحَةً"],"distractors":["لِذٰلِكَ","وَاضِحَةٌ"]}'::jsonb,
     'عِنْدَمَا بَدَأْتُ أَصْبَحَتِ الْقَوَاعِدُ وَاضِحَةً.', 5, 'published');

  -- ==========================================================================
  -- УРОК 35 (L2): Полная система трёх времён + Коран 29:69 (сура Аль-Анкабут)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c9, 3,
    'Урок 35 · Единая система арабского глагола (الْمَاضِي · الْمُضَارِعُ · الْأَمْرُ) и аят 29:69',
    'الدَّرْسُ الْخَامِسُ وَالثَّلَاثُونَ: أَزْمِنَةُ الْفِعْلِ الثَّلَاثَةُ',
    'standard',
    'Сводная тренировка переключения между прошедшим, настоящим, будущим временем и повелительным наклонением в живом диалоге + аят суры «Аль-Анкабут» (29:69).',
    20, 'published', 35
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les35;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les35;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les35;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les35;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les35;
  DELETE FROM public.exercises WHERE lesson_id = v_les35;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les35;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_ankabut, v_les35, 'lesson', v_les35);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les35, 'dialog', 'Диалог · Вчера, сегодня и завтра в пути знания', 'الْحِوَارُ: أَمْسِ وَالْيَوْمَ وَغَدًا', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les35, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les35, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les35, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les35, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les35, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَمْسِ تَعَلَّمْنَا الْأَسَاسَ، وَالْيَوْمَ نَقْرَأُ النُّصُوصَ، وَغَدًا سَنَفْهَمُ كُتُبَ الْعِلْمِ بِإِذْنِ اللَّهِ.', 'Вчера мы изучили основу, сегодня мы читаем тексты, а завтра будем понимать книги знаний с позволения Аллаха.', 1),
    (v_les35, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'الْحَمْدُ لِلَّهِ! لَمْ نَتَوَقَّعْ أَنَّنَا سَنَصِلُ إِلَى هٰذَا الْمُسْتَوَى بِهٰذِهِ السُّرْعَةِ.', 'Хвала Аллаху! Мы не ожидали, что достигнем этого уровня так быстро.', 2),
    (v_les35, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'فَاصْبِرُوا وَثَابِرُوا يَا إِخْوَتِي، فَالَّذِينَ جَاهَدُوا فِي طَلَبِ الْحَقِّ يَهْدِيهِمُ اللَّهُ سُبُلَهُ.', 'Так проявляйте же терпение и упорство, братья мои, ведь тех, кто усердствовал в поиске истины, Аллах ведёт Своими путями.', 3),
    (v_les35, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'نَسْأَلُ اللَّهَ أَنْ يَجْعَلَنَا مِنَ الْمُحْسِنِينَ وَأَنْ يَزِيدَنَا عِلْمًا نَافِعًا.', 'Просим Аллаха сделать нас из числа творящих добро и приумножить нам полезное знание.', 4);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('ثَابِرُوا', 'проявляйте упорство и постоянство!', 'саабируу', 'verb', 'ث ب ر', 'Порода III: ثَابَرَ — يُثَابِرُ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('جَاهَدَ', 'он усердствовал / прилагал усилия', 'джаахада', 'verb', 'ج ه د', 'Порода III: جَاهَدُوا فِينَا', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَهْدِي', 'он ведёт прямым путём', 'яхдии', 'verb', 'ه د ي', 'От هَدَى — يَهْدِي', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('سَبِيلٌ', 'путь, дорога', 'сабиилюн', 'noun', 'سُبُلٌ', 'س ب ل', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('مُحْسِنٌ', 'творящий добро (мухсин)', 'мухсинун', 'noun', 'مُحْسِنُونَ / مُحْسِنِينَ', 'ح س ن', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَزِيدُ', 'он приумножает / увеличивает', 'язииду', 'verb', 'ز ي د', 'От زَادَ — يَزِيدُ', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('الْحَقُّ', 'истина, правда', 'аль-хакку', 'noun', 'ح ق ق', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تَوَقَّعَ', 'он ожидал / предполагал', 'тавакка‘а', 'verb', 'و ق ع', 'لَمْ نَتَوَقَّعْ — мы не ожидали', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les35, w1, true, 1), (v_les35, w2, true, 2), (v_les35, w3, true, 3), (v_les35, w4, true, 4),
    (v_les35, w5, true, 5), (v_les35, w6, true, 6), (v_les35, w7, true, 7), (v_les35, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w4, 'وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا.', 'А тех, кто усердствовал ради Нас, Мы непременно поведём Нашими путями.', 1),
    (w6, 'رَبِّ زِدْنِي عِلْمًا نَافِعًا.', 'Господь мой, приумножь мне полезное знание.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les35, v_s_gr,
    'Полная система арабского глагола Уровня 2 (Прошедшее · Настоящее · Будущее · Повелительное)',
    'نِظَامُ الْفِعْلِ الْعَرَبِيِّ فِي الْمُسْتَوَى الثَّانِي',
    'К концу Уровня 2 вы владеете **полной картой арабского глагола**: от одного трёхбуквенного корня (например, **ك ت ب** или **ق ر أ**) вы умеете свободно образовывать все 4 временные и наклоненческие формы и все 4 вида отрицания.',
    '[{"caption":"Сводная таблица 4 форм одного глагола","headers":["Глагол","Прошедшее (أَمْسِ)","Настоящее (الْآنَ)","Будущее (غَدًا)","Повелительное (أَمْرٌ)"],"rows":[["читать","قَرَأَ / قَرَأْتُ","يَقْرَأُ / أَقْرَأُ","سَيَقْرَأُ / سَأَقْرَأُ","اقْرَأْ / اقْرَئِي / اقْرَؤُوا"],["писать","كَتَبَ / كَتَبْتُ","يَكْتُبُ / أَكْتُبُ","سَيَكْتُبُ / سَأَكْتُبُ","اكْتُبْ / اكْتُبِي / اكْتُبُوا"],["понимать","فَهِمَ / فَهِمْتُ","يَفْهَمُ / أَفْهَمُ","سَيَفْهَمُ / سَأَفْهَمُ","افْهَمْ / افْهَمِي / افْهَمُوا"],["благодарить","شَكَرَ / شَكَرْتُ","يَشْكُرُ / أَشْكُرُ","سَيَشْكُرُ / سَأَشْكُرُ","اشْكُرْ / اشْكُرِي / اشْكُرُوا"]]}]'::jsonb,
    '[{"left":"مَا قَرَأْتُ (вчера не читал)","right":"لَا أَقْرَأُ (не читаю) · لَنْ أَقْرَأَ (не буду читать)","note":"Вы освоили все три временных отрицания глагола."}]'::jsonb,
    '[{"ar":"تَعَلَّمْنَا أَمْسِ، وَنَقْرَأُ الْيَوْمَ، وَسَنَفْهَمُ غَدًا.","ru":"Мы учились вчера, читаем сегодня и будем понимать завтра."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les35, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильный ряд «Прошедшее → Настоящее → Повелительное» для глагола «писать»:', NULL,
     '{"options":["كَتَبَ → يَكْتُبُ → اكْتُبْ","يَكْتُبُ → كَتَبَ → اكْتُبْ","اكْتُبْ → كَتَبَ → يَكْتُبُ","كَتَبَ → اكْتُبْ → يَكْتُبُ"],"correct":0}'::jsonb,
     'كَتَبَ (прош.) → يَكْتُبُ (наст.) → اكْتُبْ (повел.).', 1, 'published'),
    (v_les35, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Что означает слово «سُبُلٌ» (ед. ч. سَبِيلٌ)?', 'سُبُلٌ',
     '{"options":["пути, дороги","плоды","привычки","тексты"],"correct":0}'::jsonb,
     'سَبِيلٌ → мн. ч. سُبُلٌ (пути).', 2, 'published'),
    (v_les35, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Как переводится слово «الْمُحْسِنِينَ»?', 'الْمُحْسِنِينَ',
     '{"options":["творящие добро","опаздывающие","путешественники","новички"],"correct":0}'::jsonb,
     'مُحْسِنٌ — «творящий добро», мн. ч. مُحْسِنُونَ / مُحْسِنِينَ.', 3, 'published'),
    (v_les35, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'أَمْسِ تَعَلَّمْنَا الْأَسَاسَ، وَالْيَوْمَ نَقْرَأُ النُّصُوصَ، وَغَدًا سَنَفْهَمُ كُتُبَ الْعِلْمِ بِإِذْنِ اللَّهِ.',
     '{"tts_text":"أَمْسِ تَعَلَّمْنَا الْأَسَاسَ، وَالْيَوْمَ نَقْرَأُ النُّصُوصَ، وَغَدًا سَنَفْهَمُ كُتُبَ الْعِلْمِ بِإِذْنِ اللَّهِ.","options":["Вчера мы изучили основу, сегодня читаем тексты, а завтра будем понимать книги знаний.","Проявляйте терпение и упорство на пути знания.","Мы не ожидали, что достигнем этого уровня так быстро.","Просим Аллаха приумножить нам полезное знание."],"correct":0}'::jsonb,
     'В одной фразе соединены все 3 времени: تَعَلَّمْنَا / نَقْرَأُ / سَنَفْهَمُ.', 4, 'published'),
    (v_les35, v_s_ex, 'build_sentence', 'writing', '5. Соберите мольбу: «Просим Аллаха приумножить нам полезное знание»', NULL,
     '{"target_tokens":["نَسْأَلُ","اللَّهَ","أَنْ","يَزِيدَنَا","عِلْمًا","نَافِعًا"],"distractors":["سَأَلْنَا","لَنْ"]}'::jsonb,
     'نَسْأَلُ اللَّهَ أَنْ يَزِيدَنَا عِلْمًا نَافِعًا.', 5, 'published');

  -- ==========================================================================
  -- УРОК 36 (L2 · Книжное чтение · Финал Уровня 2): «Письмо выпускника Уровня 2» + аль-Бухари № 71
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c9, 4,
    'Урок 36 · Чтение: «Письмо выпускника Уровня 2 и путь к пониманию религии»',
    'الدَّرْسُ السَّادِسُ وَالثَّلَاثُونَ (قِرَاءَةٌ): رِسَالَةُ خِرِّيجِ الْمُسْتَوَى الثَّانِي',
    'reading',
    'Торжественный итоговый текст Уровня 2, объединяющий всю грамматику Модулей 2.1–2.3, и достоверный хадис «Кому Аллах желает блага, тому Он дарует понимание религии» (аль-Бухари № 71).',
    22, 'published', 36
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les36;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les36;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les36;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les36;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les36;
  DELETE FROM public.exercises WHERE lesson_id = v_les36;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les36;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_yurid, v_les36, 'lesson', v_les36);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les36, 'text', 'Текст для чтения · Письмо выпускника Уровня 2', 'النَّصُّ: شُكْرًا لِلَّهِ عَلَى إِتْمَامِ الْمُسْتَوَى الثَّانِي', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les36, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les36, 'grammar', 'Итог всего Уровня 2', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les36, 'exercises', 'Понимание текста и письмо', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les36, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les36, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ! الْيَوْمَ أَتْمَمْنَا الْمُسْتَوَى الثَّانِيَ مِنَ اللُّغَةِ الْعَرَبِيَّةِ.', 'Хвала Аллаху, по милости Которого завершаются благие дела! Сегодня мы завершили второй уровень арабского языка.', 1),
    (v_les36, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'تَعَلَّمْنَا الْفِعْلَ الْمُضَارِعَ وَالْمَاضِيَ وَالْأَمْرَ وَالْمُسْتَقْبَلَ، وَأَصْبَحْنَا نَقْرَأُ النُّصُوصَ وَالْأَحَادِيثَ بِفَهْمٍ وَاضِحٍ.', 'Мы изучили настоящее, прошедшее, повелительное и будущее время, и теперь читаем тексты и хадисы с ясным пониманием.', 2),
    (v_les36, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'شَكَرْنَا أَسَاتِذَتَنَا الَّذِينَ عَلَّمُونَا بِصَبْرٍ وَإِخْلَاصٍ، وَلَنْ نَتَوَقَّفَ عِنْدَ هٰذَا الْحَدِّ.', 'Мы поблагодарили наших учителей, которые обучали нас с терпением и искренностью, и не остановимся на достигнутом.', 3),
    (v_les36, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'قَالَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ.', 'Пророк ﷺ сказал: «Кому Аллах желает блага, тому Он дарует понимание религии».', 4),
    (v_les36, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'فَاحْرِصْ يَا أَخِي عَلَى الْمُوَاصَلَةِ، وَسَوْفَ نَلْتَقِي فِي الْمُسْتَوَى الثَّالِثِ إِنْ شَاءَ اللَّهُ!', 'Так стремись же, брат мой, продолжать путь — и мы встретимся на третьем уровне, ин шаа Аллах!', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَتْمَمْنَا', 'мы завершили / довели до конца', 'атмамнаа', 'verb', 'ت م م', 'Порода IV: أَتَمَّ — يُتِمُّ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('إِتْمَامٌ', 'завершение', 'итмаамун', 'noun', 'ت م م', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('خِرِّيجٌ', 'выпускник', 'хиррииджун', 'noun', 'خِرِّيجُونَ', 'خ ر ج', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('إِخْلَاصٌ', 'искренность (ихляс)', 'ихляясун', 'noun', 'خ ل ص', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('لَنْ نَتَوَقَّفَ', 'мы не остановимся', 'лян натаваккафа', 'phrase', 'و ق ف', 'От تَوَقَّفَ — يَتَوَقَّفُ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يُفَقِّهُ', 'он дарует глубокое понимание (фикх)', 'юфаккиху', 'verb', 'ف ق ه', 'Порода II: فَقَّهَ — يُفَقِّهُ', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('الْمُوَاصَلَةُ', 'продолжение (пути, учёбы)', 'аль-муваасаляту', 'noun', 'و ص ل', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تَتِمُّ الصَّالِحَاتُ', 'завершаются благие дела', 'татимму-с-саалихаат', 'phrase', 'ت م م', 'Из сунны благодарности: الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les36, w1, true, 1), (v_les36, w2, true, 2), (v_les36, w3, true, 3), (v_les36, w4, true, 4),
    (v_les36, w5, true, 5), (v_les36, w6, true, 6), (v_les36, w7, true, 7), (v_les36, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'أَتْمَمْنَا الْمُسْتَوَى الثَّانِيَ بِفَضْلِ اللَّهِ.', 'Мы завершили второй уровень по милости Аллаха.', 1),
    (w4, 'طَلَبُ الْعِلْمِ يَحْتَاجُ إِلَى إِخْلَاصٍ وَصَبْرٍ.', 'Поиск знания нуждается в искренности и терпении.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les36, v_s_gr,
    'Поздравляем! Что вы освоили за весь Уровень 2 (36 уроков)',
    'مُبَارَكٌ! إِنْجَازَاتُ الْمُسْتَوَى الثَّانِي',
    'За **3 модуля и 36 уроков Уровня 2** вы прошли путь от первых глаголов до свободного понимания связных текстов, аятов и достоверных хадисов:\n- **Модуль 2.1:** Глагол настоящего времени (все лица), винительный падеж прямого дополнения, отрицание `لَا`, часы, цель `لِـ`.\n- **Модуль 2.2:** Глагол прошедшего времени (все лица), отрицание `مَا`, связка `كَانَ`, выражения прошлого времени, `قَبْلَ أَنْ / بَعْدَ أَنْ`.\n- **Модуль 2.3:** Повелительное наклонение, запрет `لَا النَّاهِيَةُ`, будущее `سَـ / سَوْفَ / لَنْ`, модальные глаголы с `أَنْ`, относительные местоимения `الَّذِي / الَّتِي / الَّذِينَ` и условия с `إِذَا`.',
    '[{"caption":"Итоги Уровня 2 · Начальный II","headers":["Модуль","Главная грамматическая опора","Объём"],"rows":[["Модуль 2.1","Глагол настоящего времени (الْمُضَارِعُ)","12 уроков · 3 текста"],["Модуль 2.2","Глагол прошедшего времени (الْمَاضِي) и كَانَ","12 уроков · 3 текста"],["Модуль 2.3","Повелительное, будущее, модальные и الَّذِي","12 уроков · 3 текста"]]}]'::jsonb,
    '[{"left":"مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا","right":"يُفَقِّهْهُ فِي الدِّينِ","note":"Условная частица مَنْ («кто») ставит оба глагола в усечённую форму (يُرِدْ / يُفَقِّهْ)."}]'::jsonb,
    '[{"ar":"الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ.","ru":"Хвала Аллаху, по милости Которого завершаются благие дела."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les36, v_s_ex, 'reading_comprehension', 'reading', '1. Прочитайте фрагмент и ответьте: какая формула благодарности произносится при завершении благого дела?', 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ!',
     '{"passage_ru":"Хвала Аллаху, по милости Которого завершаются благие дела!","options":["الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ","الْحَمْدُ لِلَّهِ عَلَى السَّلَامَةِ","مَرْحَبًا بِكُمْ","إِلَى اللِّقَاءِ"],"correct":0}'::jsonb,
     'Эту формулу из Сунны произносят при завершении любого благого дела.', 1, 'published'),
    (v_les36, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Что означает слово «إِخْلَاصٌ»?', 'إِخْلَاصٌ',
     '{"options":["искренность","завершение","выпускник","скорость"],"correct":0}'::jsonb,
     'إِخْلَاصٌ — «искренность (ради Аллаха)».', 2, 'published'),
    (v_les36, v_s_ex, 'translate_sentence', 'writing', '3. Переведите на арабский: «Мы не остановимся на этом уровне»', NULL,
     '{"accepted":["لَنْ نَتَوَقَّفَ عِنْدَ هٰذَا الْمُسْتَوَى","لن نتوقف عند هذا المستوى"],"hint_words":["لَنْ","نَتَوَقَّفَ","عِنْدَ","هٰذَا","الْمُسْتَوَى"]}'::jsonb,
     'لَنْ نَتَوَقَّفَ عِنْدَ هٰذَا الْمُسْتَوَى.', 3, 'published');

  -- Экзамен Главы 9 (Уровень 2)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000233',
    'chapter', v_l2, v_m23, v_c9,
    'Экзамен после Главы 9 (Уровень 2) · Сложные предложения и система трёх времён',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';

  -- Итоговый экзамен Модуля 2.3
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000230',
    'module', v_l2, v_m23, NULL,
    'Итоговый экзамен Модуля 2.3 · Повелительное наклонение, будущее время и сложные предложения',
    '{"question_count": 18}'::jsonb, 25, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, status = 'published';

  -- Выпускной экзамен всего Уровня 2 (40 вопросов)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000200',
    'level', v_l2, NULL, NULL,
    'Выпускной экзамен Уровня 2 (Начальный II) · Полная система глаголов и связной речи',
    '{"question_count": 40}'::jsonb, 45, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, status = 'published';
END $$;
