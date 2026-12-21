-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 2 (Начальный II) · Модуль 2.3
-- Глава 7 (Уроки 25–28): «Повелительное наклонение (فِعْلُ الْأَمْرِ) и запрет (لَا النَّاهِيَةُ)»
--   • Урок 25: Повелительное наклонение ед. числа: اكْتُبْ / اكْتُبِي، اقْرَأْ / اقْرَئِي
--   • Урок 26: Обращение к группе (мн. число: افْتَحُوا / اجْلِسُوا) и вежливые просьбы
--   • Урок 27: Запрет с لَا النَّاهِيَةُ (لَا تَغْضَبْ / لَا تَتَأَخَّرْ) + хадис аль-Бухари № 6116
--   • Урок 28 (Книжное чтение): «Первое откровение: Читай во имя Господа твоего» + Коран 96:1–5
--   • Экзамен после Главы 7 (Уровень 2)
-- ============================================================================

DO $$
DECLARE
  v_l2 integer;
  v_m23 integer;
  v_c7 integer;

  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  v_les25 integer;
  v_les26 integer;
  v_les27 integer;
  v_les28 integer;

  v_s_d1 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_taghdab uuid;
  v_src_alaq uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer;
BEGIN
  SELECT id INTO v_l2 FROM public.levels WHERE number = 2;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  -- Модуль 2.3 Уровня 2
  INSERT INTO public.modules (level_id, number, title, title_ar, description, objectives, status, sort)
  VALUES (
    v_l2, 3,
    'Модуль 2.3 · Повелительное наклонение, будущее время и завершение Уровня 2',
    'الْوَحْدَةُ الثَّالِثَةُ: فِعْلُ الْأَمْرِ وَالْمُسْتَقْبَلُ وَخِتَامُ الْمُسْتَوَى الثَّانِي',
    'Освоение повелительного наклонения (فِعْلُ الْأَمْرِ) и запрета (لَا النَّاهِيَةُ), будущего времени (سَـ / سَوْفَ / لَنْ), модальных глаголов (أُرِيدُ أَنْ / يَجِبُ أَنْ / أَسْتَطِيعُ أَنْ), относительных местоимений (الَّذِي / الَّتِي / الَّذِينَ) и выпускного обобщения всех трёх времён Уровня 2.',
    '["Образовывать повелительное наклонение (فِعْلُ الْأَمْرِ) для мужчины, женщины и группы", "Выражать запрет с частицей لَا النَّاهِيَةُ (сукун на конце: لَا تَغْضَبْ)", "Строить фразы в будущем времени с سَـ / سَوْفَ и отрицать будущее с لَنْ", "Выражать желание, необходимость и возможность (أُرِيدُ أَنْ / يَجِبُ أَنْ / أَسْتَطِيعُ أَنْ)", "Свободно связывать сложные предложения с الَّذِي / الَّتِي / الَّذِينَ и إِذَا и сдать выпускной экзамен Уровня 2"]'::jsonb,
    'published', 3
  )
  ON CONFLICT (level_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    description = EXCLUDED.description,
    objectives = EXCLUDED.objectives,
    status = 'published',
    sort = 3
  RETURNING id INTO v_m23;

  -- Глава 7 Модуля 2.3
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m23, 1,
    'Глава 7 · Повелительное наклонение и запрет',
    'الْفَصْلُ السَّابِعُ: فِعْلُ الْأَمْرِ وَالنَّهْيُ',
    'Просьбы, советы и наставления в повелительном наклонении (ед. и мн. число) и форма запрета с لَا النَّاهِيَةُ',
    'published', 7
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 7
  RETURNING id INTO v_c7;

  -- Верифицированные исламские первоисточники (Shamela: аль-Бухари № 6116, Коран 96:1–5)
  v_src_taghdab := '11111111-1111-4111-a111-000000000213'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, bibliography_ref,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_taghdab, 'hadith',
    'Сахих аль-Бухари № 6116 · Не гневайся!',
    'أَنَّ رَجُلًا قَالَ لِلنَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: أَوْصِنِي، قَالَ: لَا تَغْضَبْ، فَرَدَّدَ مِرَارًا قَالَ: لَا تَغْضَبْ.',
    'Передаётся от Абу Хурайры (да будет доволен им Аллах), что один человек сказал Пророку ﷺ: «Дай мне наставление!» Он ответил: «Не гневайся!» Тот повторил свою просьбу несколько раз, и каждый раз Пророк ﷺ отвечал: «Не гневайся!»',
    'Сахих аль-Бухари', '6116', 'sahih',
    'Shamela: صحيح البخاري — ط السلطانية (book_id=1681, page_id=9158).',
    'shamela', 'book_id=1681, page_id=9158',
    true, 'verified', now(), 'Достоверный хадис из «Сахиха» аль-Бухари. Сверено по Shamela.'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  v_src_alaq := '11111111-1111-4111-a111-000000000214'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_alaq, 'quran',
    'Коран · Сура 96 «Аль-Аляк», аяты 1–5',
    'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ۝ خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ ۝ اقْرَأْ وَرَبُّكَ الْأَكْرَمُ ۝ الَّذِي عَلَّمَ بِالْقَلَمِ ۝ عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ',
    'Читай во имя Господа твоего, Который сотворил — сотворил человека из сгустка. Читай, ведь Господь твой — Щедрейший, Который научил посредством пера, научил человека тому, чего он не знал.',
    96, 'العلق', 'Аль-Аляк (Сгусток)', 1, 5,
    'shamela', 'quran:96:1-5 (aya_ids=6107-6111)',
    true, 'verified', now(), 'Сверено по Shamela Mushaf Hafs (aya_ids=6107–6111).'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  -- ==========================================================================
  -- УРОК 25 (L2): Повелительное наклонение ед. числа (اكْتُبْ / اكْتُبِي، اقْرَأْ / اقْرَئِي)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c7, 1,
    'Урок 25 · Повелительное наклонение (ед. число): читай, пиши, слушай',
    'الدَّرْسُ الْخَامِسُ وَالْعِشْرُونَ: فِعْلُ الْأَمْرِ (اقْرَأْ / اقْرَئِي)',
    'standard',
    'Образование повелительного наклонения (فِعْلُ الْأَمْرِ) от глагола настоящего времени для мужчины (сукун: اكْتُبْ) и женщины (ـِي: اكْتُبِي).',
    18, 'published', 25
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les25;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les25;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les25;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les25;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les25;
  DELETE FROM public.exercises WHERE lesson_id = v_les25;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les25, 'dialog', 'Диалоги · На уроке у устаза Мансура и устазы Сальмы', 'الْحِوَارُ: فِي قَاعَةِ الدَّرْسِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les25, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les25, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les25, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les25, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les25, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'افْتَحْ كِتَابَكَ يَا يَاسِرُ وَاقْرَأِ الْجُمْلَةَ الْأُولَى بِصَوْتٍ وَاضِحٍ.', 'Открой свою книгу, Ясир, и прочитай первое предложение ясным голосом.', 1),
    (v_les25, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'حَاضِرٌ يَا أُسْتَاذُ، سَأَقْرَأُ الْآنَ.', 'Слушаюсь, устаз, сейчас прочитаю.', 2),
    (v_les25, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَحْسَنْتَ! اكْتُبِ الْكَلِمَةَ الْجَدِيدَةَ عَلَى السَّبُّورَةِ وَاجْلِسْ فِي مَكَانِكَ.', 'Молодец! Напиши новое слово на доске и садись на своё место.', 3),
    (v_les25, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'وَأَنْتِ يَا مَرْيَمُ، اسْمَعِي الْحِوَارَ جَيِّدًا ثُمَّ اكْتُبِي الْإِجَابَةَ فِي الدَّفْتَرِ.', 'А ты, Марьям, внимательно послушай диалог, а затем напиши ответ в тетради.', 4),
    (v_les25, v_s_d1, v_maryam, 'b', 'مَرْيَمُ', 'f', 'حَاضِرَةٌ يَا أُسْتَاذَةُ، شُكْرًا لَكِ.', 'Слушаюсь, устаза, спасибо вам.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('اقْرَأْ / اقْرَئِي', 'читай! (м.р. / ж.р.)', 'икра / икраии', 'verb', 'ق ر أ', 'Повелительное наклонение от قَرَأَ — يَقْرَأُ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('اكْتُبْ / اكْتُبِي', 'пиши! (м.р. / ж.р.)', 'уктуб / уктубии', 'verb', 'ك ت ب', 'Начинается с у- (уктуб), т.к. средняя буква с даммой (يَكْتُبُ)', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('افْتَحْ / افْتَحِي', 'открой! (м.р. / ж.р.)', 'ифтах / ифтахии', 'verb', 'ف ت ح', 'От يَفْتَحُ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('اجْلِسْ / اجْلِسِي', 'садись! (м.р. / ж.р.)', 'иджлис / иджлисии', 'verb', 'ج ل س', 'От يَجْلِسُ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('اسْمَعْ / اسْمَعِي', 'слушай! (м.р. / ж.р.)', 'исма‘ / исма‘ии', 'verb', 'س م ع', 'От يَسْمَعُ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('حَاضِرٌ / حَاضِرَةٌ', 'хорошо, слушаюсь! (м.р. / ж.р.)', 'хаадирун / хаадиратун', 'phrase', 'ح ض ر', 'Вежливое согласие в ответе старшему/учителю', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('جُمْلَةٌ', 'предложение (фраза)', 'джумлятун', 'noun', 'جُمَلٌ', 'ج م ل', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('إِجَابَةٌ', 'ответ', 'иджаабатун', 'noun', 'إِجَابَاتٌ', 'ج و ب', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les25, w1, true, 1), (v_les25, w2, true, 2), (v_les25, w3, true, 3), (v_les25, w4, true, 4),
    (v_les25, w5, true, 5), (v_les25, w6, true, 6), (v_les25, w7, true, 7), (v_les25, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'اقْرَأْ بِاسْمِ رَبِّكَ وَتَعَلَّمْ كُلَّ يَوْمٍ.', 'Читай во имя Господа твоего и учись каждый день.', 1),
    (w2, 'اكْتُبِي الدَّرْسَ بِخَطٍّ جَمِيلٍ يَا آمِنَةُ.', 'Напиши урок красивым почерком, Амина.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les25, v_s_gr,
    'Как образуется повелительное наклонение (فِعْلُ الْأَمْرِ) в 3 простых шага',
    'صِيَاغَةُ فِعْلِ الْأَمْرِ',
    'Повелительное наклонение образуется прямо из 2-го лица настоящего времени (`تَكْتُبُ`, `تَقْرَأُ`, `تَجْلِسُ`):\n1. **Убираем приставку `تَـ`** в начале (`كْتُبُ`, `قْرَأُ`).\n2. **Ставим сукун** в конце для мужчины (`كْتُبْ`), а для женщины убираем конечный `ن` из `ـِينَ` (`كْتُبِي`).\n3. Поскольку арабское слово не может начинаться с сукуна, добавляем в начало **соединительный алиф `ا`**:\n   - Если средняя коренная буква имеет **дамму** (`يَكْتُبُ`), алиф читается с **даммой (`у`)**: `اُكْتُبْ` (*уктуб*).\n   - Если средняя коренная имеет **фатху или кясру** (`يَقْرَأُ`, `يَجْلِسُ`), алиф читается с **кясрой (`и`)**: `اِقْرَأْ` (*икра*), `اِجْلِسْ` (*иджлис*).',
    '[{"caption":"Образование повелительного наклонения (ед. число)","headers":["Наст. время","أَنْتَ (м.р.)","أَنْتِ (ж.р.)","Перевод"],"rows":[["تَقْرَأُ","اقْرَأْ","اقْرَئِي","читай!"],["تَكْتُبُ","اكْتُبْ","اكْتُبِي","пиши!"],["تَفْتَحُ","افْتَحْ","افْتَحِي","открой!"],["تَجْلِسُ","اجْلِسْ","اجْلِسِي","садись!"],["تَسْمَعُ","اسْمَعْ","اسْمَعِي","слушай!"]]}]'::jsonb,
    '[{"left":"اكْتُبْ يَا يَاسِرُ (сукун — м.р.)","right":"اكْتُبِي يَا مَرْيَمُ (долгая ـِي — ж.р.)","note":"В обращении к женщине на конце всегда звучит долгий гласный ـِي."}]'::jsonb,
    '[{"ar":"افْتَحْ كِتَابَكَ وَاقْرَأِ الدَّرْسَ.","ru":"Открой свою книгу и прочитай урок."},{"ar":"اسْمَعِي الْحِوَارَ ثُمَّ اكْتُبِي الْإِجَابَةَ.","ru":"Послушай диалог, а затем напиши ответ."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les25, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Как вежливо сказать Марьям: «Напиши ответ в тетради!»?', '___ الْإِجَابَةَ فِي الدَّفْتَرِ يَا مَرْيَمُ.',
     '{"options":["اكْتُبْ","اكْتُبِي","تَكْتُبِينَ","كَتَبْتِ"],"correct":1}'::jsonb,
     'Повелительное наклонение к женщине (أَنْتِ): اكْتُبِي.', 1, 'published'),
    (v_les25, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Выберите форму повелительного наклонения для Ясира: «Открой свою книгу!»', '___ كِتَابَكَ يَا يَاسِرُ.',
     '{"options":["افْتَحْ","افْتَحِي","تَفْتَحُ","فَتَحَ"],"correct":0}'::jsonb,
     'Для мужчины (أَنْتَ) — сукун на конце: افْتَحْ.', 2, 'published'),
    (v_les25, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает ответ ученика «حَاضِرٌ يَا أُسْتَاذُ»?', 'حَاضِرٌ يَا أُسْتَاذُ',
     '{"options":["Хорошо, слушаюсь, устаз!","Извините, я опоздал","Я не знаю ответа","До встречи завтра"],"correct":0}'::jsonb,
     'حَاضِرٌ / حَاضِرَةٌ — вежливое «слушаюсь, сейчас сделаю!».', 3, 'published'),
    (v_les25, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'اسْمَعِي الْحِوَارَ جَيِّدًا ثُمَّ اكْتُبِي الْإِجَابَةَ فِي الدَّفْتَرِ.',
     '{"tts_text":"اسْمَعِي الْحِوَارَ جَيِّدًا ثُمَّ اكْتُبِي الْإِجَابَةَ فِي الدَّفْتَرِ.","options":["Внимательно послушай (ж.р.) диалог, а затем напиши ответ в тетради.","Открой книгу и прочитай первое предложение.","Напиши новое слово на доске и садись на место.","Выучи слова и повтори весь урок."],"correct":0}'::jsonb,
     'اسْمَعِي — послушай (ж.р.), اكْتُبِي الْإِجَابَةَ — напиши ответ.', 4, 'published'),
    (v_les25, v_s_ex, 'build_sentence', 'writing', '5. Соберите фразу: «Открой книгу и прочитай предложение»', NULL,
     '{"target_tokens":["افْتَحِ","الْكِتَابَ","وَاقْرَأِ","الْجُمْلَةَ"],"distractors":["فَتَحَ","قَرَأْتُ"]}'::jsonb,
     'افْتَحِ الْكِتَابَ وَاقْرَأِ الْجُمْلَةَ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 26 (L2): Обращение к группе (мн. число: اقْرَؤُوا / اكْتُبُوا) и вежливые просьбы
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c7, 2,
    'Урок 26 · Повелительное наклонение во мн. числе (ـُوا) и вежливые просьбы',
    'الدَّرْسُ السَّادِسُ وَالْعِشْرُونَ: تَعَاوَنُوا وَاجْتَهِدُوا يَا طُلَّابُ',
    'standard',
    'Обращение к группе (أَنْتُمْ → окончание ـُوا: اجْلِسُوا، اكْتُبُوا، تَعَاوَنُوا) и мягкие формулы просьбы (مِنْ فَضْلِكَ / تَفَضَّلُوا).',
    18, 'published', 26
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les26;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les26;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les26;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les26;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les26;
  DELETE FROM public.exercises WHERE lesson_id = v_les26;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les26, 'dialog', 'Диалог · Наставления группе перед занятием', 'الْحِوَارُ: تَوْجِيهَاتُ الْأُسْتَاذِ لِلْمَجْمُوعَةِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les26, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les26, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les26, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les26, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les26, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'تَفَضَّلُوا يَا طُلَّابُ، ادْخُلُوا الْقَاعَةَ وَاجْلِسُوا بِهُدُوءٍ.', 'Пожалуйста, ученики, входите в аудиторию и садитесь тихо.', 1),
    (v_les26, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'افْتَحُوا الدَّفَاتِرَ، انْتَبِهُوا إِلَى الشَّرْحِ، وَاكْتُبُوا الْمُلَاحَظَاتِ الْمُهِمَّةَ.', 'Откройте тетради, будьте внимательны к объяснению и запишите важные заметки.', 2),
    (v_les26, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'مِنْ فَضْلِكَ يَا أُسْتَاذُ، أَعِدْ هٰذِهِ الْجُمْلَةَ مَرَّةً أُخْرَى.', 'Пожалуйста, устаз, повторите это предложение ещё раз.', 3),
    (v_les26, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'بِكُلِّ سُرُورٍ! وَتَعَاوَنُوا فِيمَا بَيْنَكُمْ، وَسَاعِدُوا زُمَلَاءَكُمُ الْجُدُدَ.', 'С удовольствием! Помогайте друг другу и поддерживайте ваших новых одногруппников.', 4),
    (v_les26, v_s_d1, v_yasir, 'c', 'يَاسِرٌ', 'm', 'جَزَاكَ اللَّهُ خَيْرًا يَا أُسْتَاذُ، سَنَجْتَهِدُ بِإِذْنِ اللَّهِ.', 'Да воздаст вам Аллах благом, устаз, мы будем стараться с позволения Аллаха.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تَفَضَّلُوا', 'пожалуйста, проходите! (мн. ч.)', 'тафаддалуу', 'verb', 'ف ض ل', 'Вежливое приглашение к группе', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('انْتَبِهُوا', 'будьте внимательны! (мн. ч.)', 'интабихуу', 'verb', 'ن ب ه', 'Ед. ч.: انْتَبِهْ (будь внимателен)', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَعِدْ', 'повтори! (просьба сказать ещё раз)', 'а‘ид', 'verb', 'ع و د', 'Порода IV от أَعَادَ — يُعِيدُ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تَعَاوَنُوا', 'помогайте друг другу! (мн. ч.)', 'та‘аавануу', 'verb', 'ع و ن', 'От взаимного глагола تَعَاوَنَ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('مُلَاحَظَةٌ', 'заметка, примечание', 'муляяхазатун', 'noun', 'مُلَاحَظَاتٌ', 'ل ح ظ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('هُدُوءٌ', 'тишина, спокойствие', 'худууун', 'noun', 'ه د أ', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('بِكُلِّ سُرُورٍ', 'с большим удовольствием!', 'би-кулли суруурин', 'phrase', 'س ر ر', 'Вежливый ответ на просьбу', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('شَرْحٌ', 'объяснение, разъяснение', 'шархун', 'noun', 'ش ر ح', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les26, w1, true, 1), (v_les26, w2, true, 2), (v_les26, w3, true, 3), (v_les26, w4, true, 4),
    (v_les26, w5, true, 5), (v_les26, w6, true, 6), (v_les26, w7, true, 7), (v_les26, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w2, 'انْتَبِهُوا إِلَى الشَّرْحِ وَاكْتُبُوا الْمُلَاحَظَاتِ.', 'Будьте внимательны к объяснению и записывайте заметки.', 1),
    (w3, 'مِنْ فَضْلِكَ أَعِدِ السُّؤَالَ مَرَّةً أُخْرَى.', 'Пожалуйста, повторите вопрос ещё раз.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les26, v_s_gr,
    'Повелительное наклонение для группы (أَنْتُمْ → ـُوا)',
    'فِعْلُ الْأَمْرِ لِلْجَمْعِ (أَنْتُمْ)',
    'Чтобы обратиться с просьбой или советом к **нескольким людям (`أَنْتُمْ`)**, к форме единственного числа мужского рода добавляется окончание **ـُوا** (как и в прошедшем времени, конечный алиф не читается):\n- `ادْخُلْ` → `ادْخُلُوا` (входите!)\n- `اجْلِسْ` → `اجْلِسُوا` (садитесь!)\n- `افْتَحْ` → `افْتَحُوا` (откройте!)\n- `تَعَاوَنْ` → `تَعَاوَنُوا` (помогайте друг другу!).',
    '[{"caption":"Единственное и множественное число повелительного наклонения","headers":["Значение","أَنْتَ (ты м.р.)","أَنْتِ (ты ж.р.)","أَنْتُمْ (вы мн. ч.)"],"rows":[["войти","ادْخُلْ","ادْخُلِي","ادْخُلُوا"],["сесть","اجْلِسْ","اجْلِسِي","اجْلِسُوا"],["открыть","افْتَحْ","افْتَحِي","افْتَحُوا"],["написать","اكْتُبْ","اكْتُبِي","اكْتُبُوا"],["быть внимательным","انْتَبِهْ","انْتَبِهِي","انْتَبِهُوا"]]}]'::jsonb,
    '[{"left":"مِنْ فَضْلِكَ أَعِدْ هٰذِهِ الْجُمْلَةَ","right":"بِكُلِّ سُرُورٍ!","note":"Слова مِنْ فَضْلِكَ (пожалуйста) делают повелительную форму мягкой и вежливой просьбой."}]'::jsonb,
    '[{"ar":"تَفَضَّلُوا وَاجْلِسُوا بِهُدُوءٍ.","ru":"Пожалуйста, проходите и садитесь тихо."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les26, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Как обратиться ко всей группе: «Откройте тетради!»?', '___ الدَّفَاتِرَ يَا طُلَّابُ!',
     '{"options":["افْتَحْ","افْتَحِي","افْتَحُوا","فَتَحُوا"],"correct":2}'::jsonb,
     'Обращение к группе (أَنْتُمْ): окончание ـُوا → افْتَحُوا.', 1, 'published'),
    (v_les26, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Что означает вежливая просьба «مِنْ فَضْلِكَ أَعِدْ هٰذِهِ الْجُمْلَةَ»?', 'مِنْ فَضْلِكَ أَعِدْ هٰذِهِ الْجُمْلَةَ',
     '{"options":["Пожалуйста, повторите это предложение","Пожалуйста, откройте окно","Пожалуйста, закройте тетрадь","Пожалуйста, войдите в класс"],"correct":0}'::jsonb,
     'أَعِدْ — «повтори!».', 2, 'published'),
    (v_les26, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Как переводится выражение «بِكُلِّ سُرُورٍ»?', 'بِكُلِّ سُرُورٍ',
     '{"options":["С большим удовольствием!","С большим трудом","До скорой встречи","Очень тихо"],"correct":0}'::jsonb,
     'سُرُورٌ — радость, удовольствие; بِكُلِّ سُرُورٍ — «с удовольствием!».', 3, 'published'),
    (v_les26, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте реплику и выберите верный перевод:', 'تَفَضَّلُوا يَا طُلَّابُ، ادْخُلُوا الْقَاعَةَ وَاجْلِسُوا بِهُدُوءٍ.',
     '{"tts_text":"تَفَضَّلُوا يَا طُلَّابُ، ادْخُلُوا الْقَاعَةَ وَاجْلِسُوا بِهُدُوءٍ.","options":["Пожалуйста, ученики, входите в аудиторию и садитесь тихо.","Повторите это предложение ещё раз, пожалуйста.","Откройте книги и запишите заметки.","Помогайте друг другу и поддерживайте новых учеников."],"correct":0}'::jsonb,
     'ادْخُلُوا الْقَاعَةَ — входите в аудиторию, اجْلِسُوا بِهُدُوءٍ — садитесь тихо.', 4, 'published'),
    (v_les26, v_s_ex, 'build_sentence', 'writing', '5. Соберите фразу: «Будьте внимательны к объяснению и записывайте заметки»', NULL,
     '{"target_tokens":["انْتَبِهُوا","إِلَى","الشَّرْحِ","وَاكْتُبُوا","الْمُلَاحَظَاتِ"],"distractors":["انْتَبِهْ","كَتَبُوا"]}'::jsonb,
     'انْتَبِهُوا إِلَى الشَّرْحِ وَاكْتُبُوا الْمُلَاحَظَاتِ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 27 (L2): Запрет с لَا النَّاهِيَةُ (لَا تَغْضَبْ / لَا تَتَأَخَّرْ) + хадис аль-Бухари № 6116
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c7, 3,
    'Урок 27 · Запрет (لَا النَّاهِيَةُ): «Не гневайся, не опаздывай, не забывай»',
    'الدَّرْسُ السَّابِعُ وَالْعِشْرُونَ: لَا تَغْضَبْ وَلَا تَتَأَخَّرْ',
    'standard',
    'Усечённая форма глагола после запретительной частицы لَا (сукун: لَا تَغْضَبْ، отпадение ن: لَا تَغْضَبِي / لَا تَغْضَبُوا) и знаменитый хадис аль-Бухари № 6116.',
    18, 'published', 27
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les27;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les27;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les27;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les27;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les27;
  DELETE FROM public.exercises WHERE lesson_id = v_les27;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les27;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_taghdab, v_les27, 'lesson', v_les27);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les27, 'dialog', 'Диалог · Добрые советы перед трудным днём', 'الْحِوَارُ: وَصِيَّةُ الْأُسْتَاذِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les27, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les27, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les27, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les27, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les27, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'أَوْصِنِي بِنَصِيحَةٍ نَافِعَةٍ يَا أُسْتَاذُ، فَأَحْيَانًا أَغْضَبُ بِسُرْعَةٍ.', 'Дайте мне полезное наставление, устаз, иногда я быстро гневаюсь.', 1),
    (v_les27, v_s_d1, v_mansur, 'b', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'لَا تَغْضَبْ يَا طَارِقُ! وَاذْكُرِ اللَّهَ وَاسْتَعِذْ بِاللَّهِ مِنَ الشَّيْطَانِ.', 'Не гневайся, Тарик! Поминай Аллаха и проси у Него защиты от шайтана.', 2),
    (v_les27, v_s_d1, v_mansur, 'b', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'وَلَا تَتَكَلَّمْ عِنْدَ الْغَضَبِ، وَلَا تَتَسَرَّعْ فِي الْحُكْمِ عَلَى النَّاسِ.', 'И не говори в гневе, и не торопись с суждением о людях.', 3),
    (v_les27, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'وَأَنْتِ يَا آمِنَةُ، لَا تَقْلَقِي قَبْلَ الِاخْتِبَارِ، وَلَا تَتْرُكِي الْمُرَاجَعَةَ الْيَوْمِيَّةَ.', 'А ты, Амина, не волнуйся перед экзаменом и не оставляй ежедневное повторение.', 4),
    (v_les27, v_s_d1, v_amina, 'b', 'آمِنَةُ', 'f', 'شُكْرًا يَا أُسْتَاذَةُ، سَأَعْمَلُ بِوَصِيَّتِكِ بِإِذْنِ اللَّهِ.', 'Спасибо, устаза, я буду следовать вашему наставлению с позволения Аллаха.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('لَا تَغْضَبْ', 'не гневайся! (м.р.)', 'ляя тагдаб', 'phrase', 'غ ض ب', 'Запрет (النَّهْيُ) с сукуном на конце; ж.р.: لَا تَغْضَبِي', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَوْصِنِي', 'дай мне наставление!', 'аусынии', 'verb', 'و ص ي', 'Повел. накл. от أَوْصَى (наставлять)', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('وَصِيَّةٌ', 'наставление, завет', 'васыйятун', 'noun', 'وَصَايَا', 'و ص ي', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('لَا تَتَسَرَّعْ', 'не торопись! (м.р.)', 'ляя татасарра‘', 'phrase', 'س ر ع', 'От تَسَرَّعَ — يَتَسَرَّعُ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('لَا تَقْلَقِي', 'не волнуйся! (ж.р.)', 'ляя таклякыы', 'phrase', 'ق ل ق', 'М.р.: لَا تَقْلَقْ (не волнуйся)', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('اذْكُرْ', 'поминай / вспомни!', 'узкур', 'verb', 'ذ ك ر', 'От ذَكَرَ — يَذْكُرُ', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('مُرَاجَعَةٌ', 'повторение (материала)', 'мурааджа‘атун', 'noun', 'ر ج ع', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('غَضَبٌ', 'гнев', 'гадабун', 'noun', 'غ ض ب', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les27, w1, true, 1), (v_les27, w2, true, 2), (v_les27, w3, true, 3), (v_les27, w4, true, 4),
    (v_les27, w5, true, 5), (v_les27, w6, true, 6), (v_les27, w7, true, 7), (v_les27, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'لَا تَغْضَبْ وَاذْكُرِ اللَّهَ فِي كُلِّ حَالٍ.', 'Не гневайся и поминай Аллаха в любом положении.', 1),
    (w5, 'لَا تَقْلَقْ يَا أَخِي، الْأَمْرُ سَهْلٌ بِإِذْنِ اللَّهِ.', 'Не волнуйся, брат, дело лёгкое с позволения Аллаха.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les27, v_s_gr,
    'Запрет (لَا النَّاهِيَةُ) и его отличие от обычного отрицания (لَا النَّافِيَةُ)',
    'لَا النَّاهِيَةُ (الْجَزْمُ)',
    'Частица **لَا** в значении **запрета («не делай!»)** ставит глагол 2-го лица в **усечённую форму (الْجَزْمُ)**:\n- **أَنْتَ (м.р.)** — дамма меняется на **сукун**: `تَغْضَبُ` → `لَا تَغْضَبْ` (*не гневайся!*).\n- **أَنْتِ (ж.р.)** — отпадает конечный **ن**: `تَقْلَقِينَ` → `لَا تَقْلَقِي` (*не волнуйся!*).\n- **أَنْتُمْ (мн. ч.)** — отпадает конечный **ن** и пишется алиф: `تَتَأَخَّرُونَ` → `لَا تَتَأَخَّرُوا` (*не опаздывайте!*).',
    '[{"caption":"Отрицание (факт) vs Запрет (просьба не делать)","headers":["Лицо","Обычное отрицание (факт)","Запрет («не делай!»)","Перевод запрета"],"rows":[["أَنْتَ","لَا تَغْضَبُ (ты не гневаешься)","لَا تَغْضَبْ","Не гневайся!"],["أَنْتِ","لَا تَقْلَقِينَ (ты не волнуешься)","لَا تَقْلَقِي","Не волнуйся!"],["أَنْتُمْ","لَا تَتَأَخَّرُونَ (вы не опаздываете)","لَا تَتَأَخَّرُوا","Не опаздывайте!"]]}]'::jsonb,
    '[{"left":"لَا تَتَأَخَّرُ (ты не опаздываешь — дамма)","right":"لَا تَتَأَخَّرْ (не опаздывай! — сукун)","note":"Одна огласовка в конце отличает спокойное утверждение от запрета."}]'::jsonb,
    '[{"ar":"لَا تَغْضَبْ وَلَا تَتَسَرَّعْ فِي الْكَلَامِ.","ru":"Не гневайся и не торопись в речах."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les27, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильную форму запрета к мужчине: «Не опаздывай на урок!»', 'لَا ___ عَنِ الدَّرْسِ يَا طَارِقُ!',
     '{"options":["تَتَأَخَّرُ","تَتَأَخَّرْ","تَتَأَخَّرَ","تَأَخَّرْتَ"],"correct":1}'::jsonb,
     'После запретительной لَا у глагола на конце ставится сукун: لَا تَتَأَخَّرْ.', 1, 'published'),
    (v_les27, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Как сказать женщине: «Не волнуйся перед экзаменом!»?', 'لَا ___ قَبْلَ الِاخْتِبَارِ يَا آمِنَةُ!',
     '{"options":["تَقْلَقِينَ","تَقْلَقِي","تَقْلَقْ","تَقْلَقُوا"],"correct":1}'::jsonb,
     'В запрете для أَنْتِ отпадает конечный ن: لَا تَقْلَقِي.', 2, 'published'),
    (v_les27, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает просьба «أَوْصِنِي» из хадиса?', 'أَوْصِنِي',
     '{"options":["Дай мне наставление!","Подожди меня!","Прости меня!","Позови меня!"],"correct":0}'::jsonb,
     'أَوْصِنِي — «дай мне наставление!» (корень و ص ي).', 3, 'published'),
    (v_les27, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'لَا تَقْلَقِي قَبْلَ الِاخْتِبَارِ، وَلَا تَتْرُكِي الْمُرَاجَعَةَ الْيَوْمِيَّةَ.',
     '{"tts_text":"لَا تَقْلَقِي قَبْلَ الِاخْتِبَارِ، وَلَا تَتْرُكِي الْمُرَاجَعَةَ الْيَوْمِيَّةَ.","options":["Не волнуйся перед экзаменом и не оставляй ежедневное повторение.","Не гневайся и не торопись в суждении о людях.","Пожалуйста, повторите это предложение ещё раз.","Открой книгу и прочитай первое предложение."],"correct":0}'::jsonb,
     'لَا تَقْلَقِي — не волнуйся, لَا تَتْرُكِي الْمُرَاجَعَةَ — не оставляй повторение.', 4, 'published'),
    (v_les27, v_s_ex, 'build_sentence', 'writing', '5. Соберите наставление: «Не гневайся и поминай Аллаха»', NULL,
     '{"target_tokens":["لَا","تَغْضَبْ","وَاذْكُرِ","اللَّهَ"],"distractors":["تَغْضَبُ","غَضِبَ"]}'::jsonb,
     'لَا تَغْضَبْ وَاذْكُرِ اللَّهَ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 28 (L2 · Книжное чтение): «Первое откровение: Читай!» + Коран 96:1–5
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c7, 4,
    'Урок 28 · Чтение: «Первое слово Откровения — Читай!»',
    'الدَّرْسُ الثَّامِنُ وَالْعِشْرُونَ (قِرَاءَةٌ): أَوَّلُ كَلِمَةٍ نَزَلَتْ: اقْرَأْ',
    'reading',
    'Книжный текст о достоинстве чтения, пера и знания с закреплением повелительного наклонения и первыми пятью аятами суры «Аль-Аляк» (96:1–5).',
    20, 'published', 28
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les28;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les28;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les28;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les28;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les28;
  DELETE FROM public.exercises WHERE lesson_id = v_les28;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les28;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_alaq, v_les28, 'lesson', v_les28);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les28, 'text', 'Текст для чтения · Первое слово Откровения', 'النَّصُّ: اقْرَأْ بِاسْمِ رَبِّكَ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les28, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les28, 'grammar', 'Обобщение Главы 7', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les28, 'exercises', 'Понимание текста и письмо', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les28, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les28, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'أَوَّلُ كَلِمَةٍ نَزَلَتْ مِنَ الْقُرْآنِ الْكَرِيمِ هِيَ فِعْلُ أَمْرٍ عَظِيمٌ: اقْرَأْ!', 'Первое слово, ниспосланное из Священного Корана, — это великий глагол повелительного наклонения: «Читай!»', 1),
    (v_les28, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'بَدَأَتِ الرِّسَالَةُ بِطَلَبِ الْقِرَاءَةِ وَالْكِتَابَةِ، فَقَالَ اللَّهُ تَعَالَى: الَّذِي عَلَّمَ بِالْقَلَمِ.', 'Послание началось с призыва к чтению и письму, и Всевышний Аллах сказал: «Который научил посредством пера».', 2),
    (v_les28, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'لِذٰلِكَ يَا طَالِبَ الْعِلْمِ: اقْرَأْ كُلَّ يَوْمٍ، وَاكْتُبْ مَا تَتَعَلَّمُهُ، وَلَا تَتَكَاسَلْ عَنِ الْمُرَاجَعَةِ.', 'Поэтому, о ищущий знание: читай каждый день, записывай то, что изучаешь, и не ленись повторять.', 3),
    (v_les28, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'ابْدَأْ كُلَّ عَمَلٍ نَافِعٍ بِاسْمِ اللَّهِ، وَاسْأَلِ اللَّهَ الْعِلْمَ النَّافِعَ وَالْفَهْمَ الصَّحِيحَ.', 'Начинай каждое полезное дело с именем Аллаха и проси у Аллаха полезного знания и правильного понимания.', 4);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('نَزَلَ', 'он ниспослался / спустился', 'назаля', 'verb', 'ن ز ل', 'نَزَلَتْ — «ниспослалась (о слове/суре)»', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('رِسَالَةٌ', 'послание, миссия, письмо', 'рисаалятун', 'noun', 'رِسَالَاتٌ', 'ر س ل', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('الْإِنْسَانُ', 'человек (человечество)', 'аль-инсаану', 'noun', 'أ ن س', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('لَا تَتَكَاسَلْ', 'не ленись!', 'ляя татакаасаль', 'phrase', 'ك س ل', 'От تَكَاسَلَ — يَتَكَاسَلُ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('ابْدَأْ', 'начинай!', 'ибда', 'verb', 'ب د أ', 'От بَدَأَ — يَبْدَأُ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('اسْأَلْ', 'спроси / попроси!', 'исаль', 'verb', 'س أ ل', 'От سَأَلَ — يَسْأَلُ', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('فَهْمٌ', 'понимание', 'фахмун', 'noun', 'ف ه م', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('الْأَكْرَمُ', 'Щедрейший (Имя Аллаха)', 'аль-акраму', 'adj', 'ك ر م', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les28, w1, true, 1), (v_les28, w2, true, 2), (v_les28, w3, true, 3), (v_les28, w4, true, 4),
    (v_les28, w5, true, 5), (v_les28, w6, true, 6), (v_les28, w7, true, 7), (v_les28, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w5, 'ابْدَأْ يَوْمَكَ بِاسْمِ اللَّهِ وَقِرَاءَةِ الْقُرْآنِ.', 'Начинай свой день с именем Аллаха и чтения Корана.', 1),
    (w6, 'اسْأَلِ اللَّهَ الْعِلْمَ النَّافِعَ.', 'Проси у Аллаха полезного знания.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les28, v_s_gr,
    'Итог Главы 7: глагол повелительного наклонения и усечение после لَمْ / لَا',
    'خُلَاصَةُ الْأَمْرِ وَالنَّهْيِ',
    'В аяте 96:5 мы видим ещё одну важную частицу усечения — **لَمْ** (*«не»* с прошедшим смыслом): `مَا لَمْ يَعْلَمْ` (*«тому, чего он не знал»*). Как и запретительная `لَا`, частица `لَمْ` ставит глагол настоящего времени в усечённую форму с **сукуном** (`يَعْلَمُ` → `لَمْ يَعْلَمْ`).',
    '[{"caption":"Три глагола из первых пяти аятов суры Аль-Аляк","headers":["Глагол","Время / наклонение","Значение"],"rows":[["اقْرَأْ","Повелительное (أَمْرٌ)","Читай!"],["خَلَقَ / عَلَّمَ","Прошедшее (مَاضٍ)","Сотворил / Научил"],["لَمْ يَعْلَمْ","Усечённое (مَجْزُومٌ)","Не знал"]]}]'::jsonb,
    '[{"left":"اقْرَأْ وَاكْتُبْ (делай!)","right":"لَا تَتَكَاسَلْ (не ленись!)","note":"И повелительное наклонение, и запрет с لَا оканчиваются на сукун в ед. ч. мужского рода."}]'::jsonb,
    '[{"ar":"ابْدَأْ بِاسْمِ اللَّهِ وَلَا تَتَكَاسَلْ.","ru":"Начинай с именем Аллаха и не ленись."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les28, v_s_ex, 'reading_comprehension', 'reading', '1. Прочитайте фрагмент и ответьте: каким было первое слово, ниспосланное в Коране?', 'أَوَّلُ كَلِمَةٍ نَزَلَتْ مِنَ الْقُرْآنِ الْكَرِيمِ هِيَ فِعْلُ أَمْرٍ عَظِيمٌ: اقْرَأْ!',
     '{"passage_ru":"Первое слово, ниспосланное из Священного Корана, — это великий глагол повелительного наклонения: Читай!","options":["اقْرَأْ (Читай!)","اجْلِسْ (Садись!)","ادْخُلْ (Войди!)","انْظُرْ (Посмотри!)"],"correct":0}'::jsonb,
     'Первое слово Откровения — اقْرَأْ («Читай!»).', 1, 'published'),
    (v_les28, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Что означает наставление «لَا تَتَكَاسَلْ عَنِ الْمُرَاجَعَةِ»?', 'لَا تَتَكَاسَلْ عَنِ الْمُرَاجَعَةِ',
     '{"options":["Не ленись повторять","Не приходи на урок","Не открывай книгу","Не задавай вопросов"],"correct":0}'::jsonb,
     'لَا تَتَكَاسَلْ — «не ленись!».', 2, 'published'),
    (v_les28, v_s_ex, 'translate_sentence', 'writing', '3. Переведите на арабский: «Начинай каждый день с именем Аллаха»', NULL,
     '{"accepted":["ابْدَأْ كُلَّ يَوْمٍ بِاسْمِ اللَّهِ","ابدأ كل يوم باسم الله"],"hint_words":["ابْدَأْ","كُلَّ","يَوْمٍ","بِاسْمِ","اللَّهِ"]}'::jsonb,
     'ابْدَأْ كُلَّ يَوْمٍ بِاسْمِ اللَّهِ.', 3, 'published');

  -- Экзамен Главы 7 (Уровень 2)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000231',
    'chapter', v_l2, v_m23, v_c7,
    'Экзамен после Главы 7 (Уровень 2) · Повелительное наклонение и запрет',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';
END $$;
