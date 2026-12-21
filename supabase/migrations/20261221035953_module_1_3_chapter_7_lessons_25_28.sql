-- ============================================================================
-- ARABIC ROOM — Этап 8:
-- 1) Переключение всех обобщающих текстовых уроков Уровня 1 (Уроки 4, 8, 12, 16, 20, 24)
--    в настоящий книжный режим чтения (lesson_type = 'reading', kind = 'text')
-- 2) Уровень 1 · Модуль 1.3 · Глава 7 (Уроки 25–28): «Семья и почтение к родителям»
--    Местоимение ـنَا, личные نَحْنُ / أَنْتُمْ / هُمْ, целое мн. ч. ـُونَ / ـَاتٌ,
--    определение при идафе, сура «Аль-Исра» (17:23) и хадис аль-Бухари № 5986
-- ============================================================================

-- Переводим уже опубликованные текстовые уроки Уровня 1 в книжный режим чтения
UPDATE public.lesson_sections ls
SET kind = 'text'
FROM public.lessons l
JOIN public.chapters c ON c.id = l.chapter_id
JOIN public.modules m ON m.id = c.module_id
JOIN public.levels lv ON lv.id = m.level_id
WHERE ls.lesson_id = l.id
  AND lv.number = 1
  AND l.sort IN (4, 8, 12, 16, 20, 24)
  AND ls.kind = 'dialog';

UPDATE public.lessons l
SET
  lesson_type = 'reading',
  content_version = l.content_version + 1
FROM public.chapters c
JOIN public.modules m ON m.id = c.module_id
JOIN public.levels lv ON lv.id = m.level_id
WHERE l.chapter_id = c.id
  AND lv.number = 1
  AND l.sort IN (4, 8, 12, 16, 20, 24);

DO $$
DECLARE
  v_l1 integer;
  v_m13 integer;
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
  v_s_d2 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_isra uuid;
  v_src_rahim uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer; w9 integer; w10 integer;
BEGIN
  SELECT id INTO v_l1 FROM public.levels WHERE number = 1;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  -- Создаём / обновляем Модуль 1.3 Уровня 1
  INSERT INTO public.modules (level_id, number, title, title_ar, description, objectives, status, sort)
  VALUES (
    v_l1, 3,
    'Модуль 1.3 · Семья, благие нравы и повседневное общение',
    'الْوَحْدَةُ الثَّالِثَةُ: الْأُسْرَةُ وَالْأَخْلَاقُ وَالْحَيَاةُ الْيَوْمِيَّةُ',
    'Семья, родственники и благочестивое почтение к родителям, гостеприимство, дозволенная трапеза и покупки на рынке, времена года, посещение больного и итоговое обобщение всего Уровня 1.',
    '["Рассказывать о своей семье и родственниках со слитным местоимением ـنَا и личными نَحْنُ / أَنْتُمْ / هُمْ", "Образовывать целое множественное число мужского (ـُونَ) и женского (ـَاتٌ) рода", "Строить отрицательное именное предложение с глаголом-связкой لَيْسَ / لَيْسَتْ", "Вести диалог за трапезой, на рынке и при посещении больного в соответствии с исламским адабом", "Свободно читать связные книжные тексты Уровня 1 и успешно сдать выпускной экзамен из 40 вопросов"]'::jsonb,
    'published', 3
  )
  ON CONFLICT (level_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    description = EXCLUDED.description,
    objectives = EXCLUDED.objectives,
    status = 'published',
    sort = 3
  RETURNING id INTO v_m13;

  -- Глава 7 · Семья и почтение к родителям
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m13, 1,
    'Глава 7 · Семья и почтение к родителям',
    'الْفَصْلُ السَّابِعُ: الْأُسْرَةُ وَبِرُّ الْوَالِدَيْنِ',
    'Родители, братья, сёстры, старшее поколение, родственные узы и доброе слово старшим',
    'published', 7
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 7
  RETURNING id INTO v_c7;

  -- ==========================================================================
  -- УРОК 25 · Родители, братья и сёстры (ـنَا — «наш»)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c7, 1,
    'Урок 25 · Родители, братья и сёстры',
    'الدَّرْسُ الْخَامِسُ وَالْعِشْرُونَ: أُسْرَتُنَا — الْوَالِدَانِ وَالْإِخْوَةُ',
    'standard',
    'Ясир звонит домой родителям и рассказывает Тарику о своей семье, а Амина знакомит Марьям с рассказом о своих дедушке, бабушке, брате и сестре. Слитное местоимение 1-го лица мн. числа ـنَا («наш, наша»).',
    18, 'published', 25
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 25
  RETURNING id INTO v_les25;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les25;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les25;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les25;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les25;
  DELETE FROM public.exercises WHERE lesson_id = v_les25;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les25, 'dialog', 'Сцена 1 · Ясир рассказывает Тарику о своей семье', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les25, 'dialog', 'Сцена 2 · Амина и Марьям говорят о родных и старшем поколении', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les25, 'vocabulary', 'Словарь урока (10 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les25, 'grammar', 'Слитное местоимение ـنَا («наш, наша») и возраст (كَبِيرٌ / صَغِيرٌ)', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les25, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les25, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les25, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'هَلْ أُسْرَتُكَ كَبِيرَةٌ يَا يَاسِرُ؟', 'Большая ли у тебя семья, Ясир?', 'هَلْ أُسْرَتُكَ كَبِيرَةٌ يَا يَاسِرُ؟', 1),
    (v_les25, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'نَعَمْ، وَالْحَمْدُ لِلَّهِ! أُسْرَتُنَا كَبِيرَةٌ: وَالِدُنَا مُهَنْدِسٌ، وَوَالِدَتُنَا مُعَلِّمَةٌ.', 'Да, хвала Аллаху! Наша семья большая: наш отец инженер, а наша мама учительница.', 'نَعَمْ، وَالْحَمْدُ لِلَّهِ! {br:180} أُسْرَتُنَا كَبِيرَةٌ: وَالِدُنَا مُهَنْدِسٌ، وَوَالِدَتُنَا مُعَلِّمَةٌ.', 2),
    (v_les25, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'مَا شَاءَ اللَّهُ! وَهَلْ لَكَ أَخٌ أَوْ أُخْتٌ؟', 'МашаАллах! А есть ли у тебя брат или сестра?', 'مَا شَاءَ اللَّهُ! {br:160} وَهَلْ لَكَ أَخٌ أَوْ أُخْتٌ؟', 3),
    (v_les25, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'نَعَمْ، لِي أَخٌ كَبِيرٌ وَأُخْتَانِ صَغِيرَتَانِ. أَخِي الْكَبِيرُ طَبِيبٌ، وَأَنَا الِابْنُ الثَّانِي فِي الْأُسْرَةِ.', 'Да, у меня старший брат и две младшие сестры. Мой старший брат врач, а я второй сын в семье.', 'نَعَمْ، لِي أَخٌ كَبِيرٌ وَأُخْتَانِ صَغِيرَتَانِ. {br:180} أَخِي الْكَبِيرُ طَبِيبٌ، وَ{ph:ˈʔa.na|أَنَا} الِابْنُ الثَّانِي فِي الْأُسْرَةِ.', 4),

    (v_les25, v_s_d2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'مَنْ يَسْكُنُ مَعَكُمْ فِي بَيْتِكُمْ يَا آمِنَةُ؟', 'Кто живёт вместе с вами в вашем доме, Амина?', 'مَنْ يَسْكُنُ مَعَكُمْ فِي بَيْتِكُمْ يَا آمِنَةُ؟', 5),
    (v_les25, v_s_d2, v_amina,  'b', 'آمِنَةُ', 'f', 'فِي بَيْتِنَا يَسْكُنُ جَدُّنَا وَجَدَّتُنَا مَعَ وَالِدِي وَأُمِّي. وَأَنَا الْبِنْتُ الْكَبِيرَةُ فِي أُسْرَتِنَا.', 'В нашем доме живут наши дедушка и бабушка вместе с моим отцом и мамой. А я старшая дочь в нашей семье.', 'فِي بَيْتِنَا يَسْكُنُ جَدُّنَا وَجَدَّتُنَا مَعَ وَالِدِي وَأُمِّي. {br:180} وَ{ph:ˈʔa.na|أَنَا} الْبِنْتُ الْكَبِيرَةُ فِي أُسْرَتِنَا.', 6),
    (v_les25, v_s_d2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'بَارَكَ اللَّهُ فِي أُسْرَتِكُمْ وَحَفِظَ جَدَّكِ وَجَدَّتَكِ!', 'Да благословит Аллах вашу семью и хранит твоих дедушку и бабушку!', 'بَارَكَ اللَّهُ فِي أُسْرَتِكُمْ وَحَفِظَ جَدَّكِ وَجَدَّتَكِ!', 7);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('أُسْرَةٌ', 'семья', 'усратун', 'noun', 'f', 'أُسَرٌ', 'أ س ر', 'أُسْرَتُنَا — наша семья (ة → ت перед местоимением ـنَا).', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, dual_ar, plural_ar, root, grammar_notes, status) VALUES
    ('وَالِدٌ', 'отец, родитель', 'ўа̄лидун', 'noun', 'm', 'وَالِدَانِ', 'آبَاءٌ', 'و ل د', 'В двойственном числе الْوَالِدَانِ означает «оба родителя (отец и мать)»! Синоним: أَبٌ.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('وَالِدَةٌ', 'мать, родительница (также أُمٌّ)', 'ўа̄лидатун', 'noun', 'f', 'وَالِدَاتٌ / أُمَّهَاتٌ', 'و ل د', 'Тёплое слово أُمٌّ («мама») со слитными местоимениями: أُمِّي (моя мама), أُمُّنَا (наша мама).', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, dual_ar, plural_ar, root, grammar_notes, status) VALUES
    ('أَخٌ', 'брат', 'ахун', 'noun', 'm', 'أَخَوَانِ', 'إِخْوَةٌ / إِخْوَانٌ', 'أ خ و', 'أَخِي — мой брат; со всеми остальными местоимениями в им. п. раскрывается долгий Вав: أَخُوكَ، أَخُوهُ، أَخُونَا!', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, dual_ar, plural_ar, root, grammar_notes, status) VALUES
    ('أُخْتٌ', 'сестра', 'ухтун', 'noun', 'f', 'أُخْتَانِ', 'أَخَوَاتٌ', 'أ خ و', 'أُخْتِي — моя сестра; أُخْتَانِ صَغِيرَتَانِ — две младшие сестры.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, dual_ar, plural_ar, root, grammar_notes, status) VALUES
    ('اِبْنٌ', 'сын', 'ибнун', 'noun', 'm', 'اِبْنَانِ', 'أَبْنَاءٌ', 'ب ن ي', 'Начинается с соединительного Алифа (хамзатуль-васль): الِابْنُ [аль-ибну].', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, dual_ar, plural_ar, root, grammar_notes, status) VALUES
    ('بِنْتٌ', 'дочь; девочка', 'бинтун', 'noun', 'f', 'بِنْتَانِ', 'بَنَاتٌ', 'ب ن ي', 'الْبِنْتُ الْكَبِيرَةُ — старшая дочь.', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('جَدٌّ', 'дедушка', 'джаддун', 'noun', 'm', 'أَجْدَادٌ', 'ج د د', 'С шаддой над د: جَدِّي (мой дедушка), جَدُّنَا (наш дедушка). Не путайте с جِدًّا (очень)!', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('جَدَّةٌ', 'бабушка', 'джаддатун', 'noun', 'f', 'جَدَّاتٌ', 'ج د د', 'جَدَّتِي — моя бабушка; جَدَّتُنَا — наша бабушка.', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('صَغِيرٌ', 'маленький; младший (по возрасту)', 'сˤагъӣрун', 'adj', 'm', 'صِغَارٌ', 'ص غ ر', 'О людях в семье: كَبِيرٌ — старший, صَغِيرٌ — младший (أُخْتٌ صَغِيرَةٌ — младшая сестра).', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'أُسْرَتُنَا كَبِيرَةٌ، وَبَيْتُنَا هَادِئٌ.', 'Наша семья большая, а наш дом тихий.', 'أُسْرَتُنَا كَبِيرَةٌ، {br:180} وَبَيْتُنَا هَادِئٌ.', 1),
    (w4, 'لِي أَخٌ كَبِيرٌ وَأُخْتَانِ صَغِيرَتَانِ.', 'У меня есть старший брат и две младшие сестры.', 'لِي أَخٌ كَبِيرٌ وَأُخْتَانِ صَغِيرَتَانِ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les25, w1, true, 'أُسْرَتُنَا — наша семья', 1),
    (v_les25, w2, true, 'Дв. ч. الْوَالِدَانِ — родители', 2),
    (v_les25, w3, true, 'Синоним: أُمٌّ (мама)', 3),
    (v_les25, w4, true, 'Мн. ч. إِخْوَةٌ (братья)', 4),
    (v_les25, w5, true, 'Мн. ч. أَخَوَاتٌ (сёстры)', 5),
    (v_les25, w6, true, 'Мн. ч. أَبْنَاءٌ (сыновья, дети)', 6),
    (v_les25, w7, true, 'Мн. ч. بَنَاتٌ (дочери)', 7),
    (v_les25, w8, true, 'جَدُّنَا — наш дедушка', 8),
    (v_les25, w9, true, 'جَدَّتُنَا — наша бабушка', 9),
    (v_les25, w10, true, 'Маленький; младший (антоним كَبِيرٌ)', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les25, v_s_gr,
    'Слитное местоимение ـنَا («наш / наша») и слова о возрасте в семье',
    'ضَمِيرُ الْمُتَكَلِّمِينَ الْمُتَّصِلُ (ـنَا)',
    'Слитное местоимение **ـنَا** (*наш, наша, наши, у нас*) присоединяется к любому существительному или предлогу без изменения своей формы:\n\n- **بَيْتٌ → بَيْتُنَا** (*наш дом*), **فِي بَيْتِنَا** (*в нашем доме*).\n- **أُسْرَةٌ → أُسْرَتُنَا** (*наша семья*, буква **ة** раскрывается в **ت**!).\n- **عِنْدَ + ـنَا → عِنْدَنَا** (*у нас есть*), **لِـ + ـنَا → لَنَا** (*у нас / нам*).\n\n**Лексическая тонкость**: применительно к членам семьи прилагательные **كَبِيرٌ** и **صَغِيرٌ** переводятся не «большой/маленький», а **«старший»** и **«младший»**: **أَخِي الْكَبِيرُ** (*мой старший брат*), **أُخْتِي الصَّغِيرَةُ** (*моя младшая сестра*).',
    '[
      {
        "caption": "Присоединение местоимения ـنَا («наш») в разных падежах",
        "headers": ["Исходное слово", "Именительный падеж", "После предлога فِي", "Перевод"],
        "rows": [
          ["بَيْتٌ", "بَيْتُنَا", "فِي بَيْتِنَا", "наш дом / в нашем доме"],
          ["أُسْرَةٌ", "أُسْرَتُنَا", "فِي أُسْرَتِنَا", "наша семья / в нашей семье"],
          ["جَدٌّ / جَدَّةٌ", "جَدُّنَا / جَدَّتُنَا", "عِنْدَ جَدِّنَا", "наш дедушка / у нашего дедушки"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "بَيْتٌ كَبِيرٌ (большой дом — о размере)", "right": "أَخٌ كَبِيرٌ / أُخْتٌ صَغِيرَةٌ (старший брат / младшая сестра — о возрасте)", "note": "Контекст сразу подсказывает, речь о размере предмета или о старшинстве человека." }
    ]'::jsonb,
    '[
      { "ar": "فِي بَيْتِنَا يَسْكُنُ جَدُّنَا وَجَدَّتُنَا.", "ru": "В нашем доме живут наши дедушка и бабушка." },
      { "ar": "وَالِدُنَا مُهَنْدِسٌ، وَوَالِدَتُنَا مُعَلِّمَةٌ.", "ru": "Наш отец инженер, а наша мама учительница." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les25, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу Ясира и Тарика: кем работает старший брат Ясира?', NULL,
      '{"options": ["Врачом (أَخِي الْكَبِيرُ طَبِيبٌ)", "Продавцом", "Шофёром", "Поваром"], "correct": 0}'::jsonb,
      'Ясир говорит: أَخِي الْكَبِيرُ طَبِيبٌ.', 1, false, 'published', 1),
    (v_les25, v_s_ex, 'grammar_vocab', 'ar2ru', 'Как переводится словосочетание «أُخْتَانِ صَغِيرَتَانِ»?', 'أُخْتَانِ صَغِيرَتَانِ',
      '{"options": ["Две младшие сестры", "Одна старшая сестра", "Два младших брата", "Маленькая комната"], "correct": 0}'::jsonb,
      'أُخْتَانِ — две сестры (двойств. ч.), صَغِيرَتَانِ — младшие.', 1, false, 'published', 2),
    (v_les25, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Выберите правильную форму «в нашей семье»:', NULL,
      '{"options": ["فِي أُسْرَتِنَا", "فِي أُسْرَةُنَا", "فِي أُسْرَتُنَا", "فِي الْأُسْرَتِنَا"], "correct": 0}'::jsonb,
      'Буква ة переходит в ت, после предлога فِي ставится кясра, а артикль الـ при слитном местоимении не употребляется: فِي أُسْرَتِنَا!', 2, false, 'published', 3),
    (v_les25, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'وَالِدُنَا مُهَنْدِسٌ، وَوَالِدَتُنَا مُعَلِّمَةٌ.',
      '{"tts_text": "وَالِدُنَا مُهَنْدِسٌ، وَوَالِدَتُنَا مُعَلِّمَةٌ.", "options": ["وَالِدُنَا مُهَنْدِسٌ، وَوَالِدَتُنَا مُعَلِّمَةٌ.", "فِي بَيْتِنَا يَسْكُنُ جَدُّنَا وَجَدَّتُنَا.", "أُسْرَتُنَا كَبِيرَةٌ.", "لِي أَخٌ كَبِيرٌ وَأُخْتَانِ صَغِيرَتَانِ."], "correct": 0}'::jsonb,
      'Прозвучало: وَالِدُنَا مُهَنْدِسٌ، وَوَالِدَتُنَا مُعَلِّمَةٌ.', 1, false, 'published', 4),
    (v_les25, v_s_ex, 'grammar_vocab', 'fill_blank', 'Дополните рассказ Амины: «أَنَا الْبِنْتُ ___ فِي أُسْرَتِنَا.» («старшая дочь»):', 'أَنَا الْبِنْتُ ___ فِي أُسْرَتِنَا.',
      '{"options": ["الْكَبِيرَةُ", "كَبِيرَةٌ", "الْكَبِيرُ", "صَغِيرٌ"], "correct": 0}'::jsonb,
      'Определение к слову الْبِنْتُ — الْكَبِيرَةُ (старшая дочь).', 1, false, 'published', 5),
    (v_les25, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «В нашем доме живут наши дедушка и бабушка»:', NULL,
      '{"target_tokens": ["فِي", "بَيْتِنَا", "يَسْكُنُ", "جَدُّنَا", "وَجَدَّتُنَا."], "distractors": ["بَيْتُنَا", "جَدِّنَا"]}'::jsonb,
      'После فِي — بَيْتِنَا (с кясрой), а подлежащие جَدُّنَا وَجَدَّتُنَا стоят с даммой.', 2, false, 'published', 6),
    (v_les25, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте членов семьи с переводом:', NULL,
      '{"pairs": [{"left": "الْوَالِدَانِ", "right": "родители (отец и мать)"}, {"left": "أَخٌ · أُخْتٌ", "right": "брат · сестра"}, {"left": "اِبْنٌ · بِنْتٌ", "right": "сын · дочь"}, {"left": "جَدٌّ · جَدَّةٌ", "right": "дедушка · бабушка"}]}'::jsonb,
      'Отлично!', 1, false, 'published', 7),
    (v_les25, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Наша семья большая»', NULL,
      '{"accepted": ["أُسْرَتُنَا كَبِيرَةٌ", "أسرتنا كبيرة", "اسرتنا كبيرة", "أُسْرَتُنَا كَبِيرَةٌ."], "hint_words": ["أُسْرَتُنَا", "كَبِيرَةٌ", "أُسْرَتِي", "كَبِيرٌ"]}'::jsonb,
      'أُسْرَتُنَا كَبِيرَةٌ.', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 26 · Родственники и семейные узы (نَحْنُ / أَنْتُمْ / هُمْ · ـُونَ / ـَاتٌ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c7, 2,
    'Урок 26 · Родственники и множественное число людей',
    'الدَّرْسُ السَّادِسُ وَالْعِشْرُونَ: الْأَقَارِبُ وَجَمْعُ الْمُذَكَّرِ وَالْمُؤَنَّثِ',
    'standard',
    'Приезд дяди по отцу и дяди по матери в дом Тарика и беседа устазы Сальмы с ученицами. Личные местоимения мн. числа نَحْنُ (мы), أَنْتُمْ (вы), هُمْ (они) и целое множественное число на ـُونَ и ـَاتٌ.',
    19, 'published', 26
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 26
  RETURNING id INTO v_les26;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les26;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les26;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les26;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les26;
  DELETE FROM public.exercises WHERE lesson_id = v_les26;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les26, 'dialog', 'Сцена 1 · В гостях у семьи Тарика: дядя по отцу и дядя по матери', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les26, 'dialog', 'Сцена 2 · Устаза Сальма, преподавательницы и ученицы', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les26, 'vocabulary', 'Словарь урока (10 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les26, 'grammar', 'Местоимения نَحْنُ / أَنْتُمْ / هُمْ и целое мн. число (ـُونَ / ـَاتٌ)', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les26, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les26, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les26, v_s_d1, v_tariq,  'a', 'طَارِقٌ',  'm', 'الْيَوْمَ نَحْنُ مَسْرُورُونَ جِدًّا يَا أُسْتَاذُ! عَمِّي وَزَوْجَتُهُ وَطِفْلُهُمَا ضُيُوفٌ فِي بَيْتِنَا.', 'Сегодня мы очень рады, устаз! Мой дядя по отцу, его супруга и их малыш — гости в нашем доме.', 'الْيَوْمَ نَحْنُ مَسْرُورُونَ جِدًّا يَا أُسْتَاذُ! {br:180} عَمِّي وَزَوْجَتُهُ وَطِفْلُهُمَا ضُيُوفٌ فِي بَيْتِنَا.', 1),
    (v_les26, v_s_d1, v_mansur, 'b', 'مَنْصُورٌ', 'm', 'مَا شَاءَ اللَّهُ! وَمَنْ مَعَهُمْ أَيْضًا يَا طَارِقُ؟', 'МашаАллах! А кто ещё вместе с ними, Тарик?', 'مَا شَاءَ اللَّهُ! {br:160} وَمَنْ مَعَهُمْ أَيْضًا يَا طَارِقُ؟', 2),
    (v_les26, v_s_d1, v_tariq,  'a', 'طَارِقٌ',  'm', 'مَعَهُمْ خَالِي وَأَبْنَاؤُهُ. هُمْ مُعَلِّمُونَ وَمُهَنْدِسُونَ كِرَامٌ، وَكُلُّهُمْ رَحِيمٌ بِالصِّغَارِ.', 'Вместе с ними мой дядя по матери и его сыновья. Они благородные учителя и инженеры, и каждый из них милосерден к младшим.', 'مَعَهُمْ خَالِي وَأَبْنَاؤُهُ. {br:180} هُمْ مُعَلِّمُونَ وَمُهَنْدِسُونَ كِرَامٌ، وَكُلُّهُمْ رَحِيمٌ بِالصِّغَارِ.', 3),
    (v_les26, v_s_d1, v_mansur, 'b', 'مَنْصُورٌ', 'm', 'أَنْتُمْ أُسْرَةٌ كَرِيمَةٌ وَمُبَارَكَةٌ، بَارَكَ اللَّهُ فِيكُمْ!', 'Вы щедрая и благословенная семья, да благословит вас Аллах!', 'أَنْتُمْ أُسْرَةٌ كَرِيمَةٌ وَمُبَارَكَةٌ، {br:160} بَارَكَ اللَّهُ فِيكُمْ!', 4),

    (v_les26, v_s_d2, v_salma,  'a', 'سَلْمَى', 'f', 'نَحْنُ مُسْلِمَاتٌ وَمُعَلِّمَاتٌ وَطَالِبَاتٌ فِي مَرْكَزٍ وَاحِدٍ.', 'Мы мусульманки, преподавательницы и ученицы в одном учебном центре.', 'نَحْنُ مُسْلِمَاتٌ وَمُعَلِّمَاتٌ وَطَالِبَاتٌ فِي مَرْكَزٍ وَاحِدٍ.', 5),
    (v_les26, v_s_d2, v_amina,  'b', 'آمِنَةُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ! وَالْمُعَلِّمَاتُ هُنَا كَرِيمَاتٌ وَرَحِيمَاتٌ بِالطَّالِبَاتِ.', 'Да, устаза! И преподавательницы здесь щедры и добры к ученицам.', 'نَعَمْ يَا أُسْتَاذَةُ! {br:180} وَالْمُعَلِّمَاتُ هُنَا كَرِيمَاتٌ وَرَحِيمَاتٌ بِالطَّالِبَاتِ.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('نَحْنُ', 'мы', 'нах̣ну', 'pronoun', 'Личное местоимение 1-го лица мн. (и двойств.) числа для мужчин и женщин; слитная форма: ـنَا.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('أَنْتُمْ', 'вы (группа мужчин или смешанная группа)', 'антум', 'pronoun', 'm', 'Слитная форма: ـكُمْ (بَيْتُكُمْ — ваш дом, فِيكُمْ — в вас). Для группы только женщин: أَنْتُنَّ / ـكُنَّ.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('هُمْ', 'они (мужчины или смешанная группа)', 'hум', 'pronoun', 'm', 'Слитная форма: ـهُمْ (مَعَهُمْ — с ними, بَيْتُهُمْ — их дом). Для группы только женщин: هُنَّ / ـهُنَّ.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('عَمٌّ', 'дядя по отцу (брат отца)', '‘аммун', 'noun', 'm', 'أَعْمَامٌ', 'ع م م', 'В арабском языке строго различают брата отца (عَمٌّ) и брата матери (خَالٌ)! Тётя по отцу: عَمَّةٌ.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('خَالٌ', 'дядя по матери (брат матери)', 'ха̄люн', 'noun', 'm', 'أَخْوَالٌ', 'خ و ل', 'Тётя по матери (сестра матери): خَالَةٌ.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('زَوْجٌ', 'муж, супруг', 'заўджун', 'noun', 'm', 'أَزْوَاجٌ', 'ز و ج', 'В классическом языке может означать каждого из супругов («пара»).', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('زَوْجَةٌ', 'жена, супруга', 'заўджатун', 'noun', 'f', 'زَوْجَاتٌ', 'ز و ج', 'زَوْجَتُهُ — его супруга.', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('طِفْلٌ', 'ребёнок, малыш', 'тˤифлюн', 'noun', 'm', 'أَطْفَالٌ', 'ط ف ل', 'Девочка-малышка: طِفْلَةٌ.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('كَرِيمٌ', 'щедрый, благородный, великодушный', 'карӣмун', 'adj', 'm', 'كِرَامٌ', 'ك ر م', 'الْقُرْآنُ الْكَرِيمُ — Благородный Коран; ضُيُوفٌ كِرَامٌ — дорогие/благородные гости.', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('رَحِيمٌ', 'милосердный, добрый, сострадательный', 'рах̣ӣмун', 'adj', 'm', 'رُحَمَاءُ', 'ر ح م', 'От того же корня ر-ح-م, что и رَحْمَةٌ (милость) и رَحِمٌ (родственные узы)!', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'نَحْنُ مُسْلِمُونَ، وَهُمْ مُعَلِّمُونَ كِرَامٌ.', 'Мы мусульмане, а они благородные учителя.', 'نَحْنُ مُسْلِمُونَ، {br:180} وَهُمْ مُعَلِّمُونَ كِرَامٌ.', 1),
    (w4, 'عَمِّي مُهَنْدِسٌ، وَخَالِي طَبِيبٌ.', 'Мой дядя по отцу инженер, а мой дядя по матери врач.', 'عَمِّي مُهَنْدِسٌ، {br:180} وَخَالِي طَبِيبٌ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les26, w1, true, 'Мы (слитная форма: ـنَا)', 1),
    (v_les26, w2, true, 'Вы (слитная форма: ـكُمْ)', 2),
    (v_les26, w3, true, 'Они (слитная форма: ـهُمْ)', 3),
    (v_les26, w4, true, 'Брат отца (тётя: عَمَّةٌ)', 4),
    (v_les26, w5, true, 'Брат матери (тётя: خَالَةٌ)', 5),
    (v_les26, w6, true, 'Супруг, муж', 6),
    (v_les26, w7, true, 'Супруга, жена', 7),
    (v_les26, w8, true, 'Мн. ч. أَطْفَالٌ (дети)', 8),
    (v_les26, w9, true, 'Мн. ч. كِرَامٌ · ж.р. مн. كَرِيمَاتٌ', 9),
    (v_les26, w10, true, 'Корень ر - ح - م', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les26, v_s_gr,
    'Целое множественное число: окончания ـُونَ (м.р.) и ـَاتٌ (ж.р.)',
    'جَمْعُ الْمُذَكَّرِ السَّالِمُ وَجَمْعُ الْمُؤَنَّثِ السَّالِمُ',
    'В арабском языке множественное число (от 3 и более) образуется двумя путями:\n\n1. **Целое множественное число (الْجَمْعُ السَّالِمُ)** — основа слова остаётся «целой и невредимой», а к концу просто добавляется стандартное окончание:\n   - **Мужской род (для разумных лиц)**: окончание **ـُونَ** в именительном падеже (и **ـِينَ** в род./вин. падеже): **مُسْلِمٌ → مُسْلِمُونَ** (*мусульмане*), **مُعَلِّمٌ → مُعَلِّمُونَ** (*учителя*), **مُهَنْدِسٌ → مُهَنْدِسُونَ** (*инженеры*).\n   - **Женский род**: буква **ة** отбрасывается и заменяется на **ـَاتٌ** (в род./вин. падеже **ـَاتٍ**): **مُسْلِمَةٌ → مُسْلِمَاتٌ**, **مُعَلِّمَةٌ → مُعَلِّمَاتٌ**, **طَالِبَةٌ → طَالِبَاتٌ**, **صَلَاةٌ → صَلَوَاتٌ**.\n2. **Ломаное множественное число (جَمْعُ التَّكْسِيرِ)** — внутренняя огласовка слова перестраивается (вы уже знаете многие из них из карточек словаря: **كِتَابٌ → كُتُبٌ**, **طَالِبٌ → طُلَّابٌ**, **ضَيْفٌ → ضُيُوفٌ**, **كَرِيمٌ → كِرَامٌ**).',
    '[
      {
        "caption": "Целое множественное число мужского и женского рода",
        "headers": ["Ед. число", "Мн. число (им. п.)", "Мн. число (род./вин. п.)", "Пример предложения"],
        "rows": [
          ["مُسْلِمٌ", "مُسْلِمُونَ", "مُسْلِمِينَ", "نَحْنُ مُسْلِمُونَ. (Мы мусульмане.)"],
          ["مُعَلِّمٌ", "مُعَلِّمُونَ", "مُعَلِّمِينَ", "هُمْ مُعَلِّمُونَ. (Они учителя.)"],
          ["مُسْلِمَةٌ", "مُسْلِمَاتٌ", "مُسْلِمَاتٍ", "نَحْنُ مُسْلِمَاتٌ. (Мы мусульманки.)"],
          ["طَالِبَةٌ", "طَالِبَاتٌ", "طَالِبَاتٍ", "فِي الْفَصْلِ تِسْعُ طَالِبَاتٍ."]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "عَمٌّ (дядя по отцу — брат отца)", "right": "خَالٌ (дядя по матери — брат матери)", "note": "В отличие от русского слова «дядя», арабский язык одним корнем сразу указывает линию родства — отцовскую или материнскую!" }
    ]'::jsonb,
    '[
      { "ar": "هُمْ مُعَلِّمُونَ وَمُهَنْدِسُونَ كِرَامٌ.", "ru": "Они благородные учителя и инженеры." },
      { "ar": "الْمُعَلِّمَاتُ كَرِيمَاتٌ وَرَحِيمَاتٌ بِالطَّالِبَاتِ.", "ru": "Преподавательницы щедры и добры к ученицам." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les26, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу Тарика и устаза Мансура: кто приехал в гости в дом Тарика?', NULL,
      '{"options": ["Его дядя по отцу с супругой и ребёнком, а также дядя по матери с сыновьями", "Только однокурсники из библиотеки", "Продавец с рынка", "Никто не приехал"], "correct": 0}'::jsonb,
      'Тарик говорит: عَمِّي وَزَوْجَتُهُ وَطِفْلُهُمَا ... وَمَعَهُمْ خَالِي وَأَبْنَاؤُهُ.', 1, false, 'published', 1),
    (v_les26, v_s_ex, 'grammar_vocab', 'ru2ar', 'Как по-арабски называется «дядя по матери» (брат мамы)?', NULL,
      '{"options": ["خَالٌ", "عَمٌّ", "جَدٌّ", "اِبْنٌ"], "correct": 0}'::jsonb,
      'خَالٌ — брат матери; عَمٌّ — брат отца.', 1, false, 'published', 2),
    (v_les26, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Образуйте целое множественное число мужского рода (в им. падеже) от слова «مُهَنْدِسٌ» (инженер):', 'مُهَنْدِسٌ',
      '{"options": ["مُهَنْدِسُونَ", "مُهَنْدِسَانِ", "مُهَنْدِسَاتٌ", "مُهَنْدِسَةٌ"], "correct": 0}'::jsonb,
      'Целое мн. число м.р. в именительном падеже образуется окончанием ـُونَ: مُهَنْدِسُونَ!', 1, false, 'published', 3),
    (v_les26, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'هُمْ مُعَلِّمُونَ وَمُهَنْدِسُونَ كِرَامٌ.',
      '{"tts_text": "هُمْ مُعَلِّمُونَ وَمُهَنْدِسُونَ كِرَامٌ.", "options": ["هُمْ مُعَلِّمُونَ وَمُهَنْدِسُونَ كِرَامٌ.", "أَنْتُمْ أُسْرَةٌ كَرِيمَةٌ وَمُبَارَكَةٌ.", "نَحْنُ مُسْلِمَاتٌ وَمُعَلِّمَاتٌ.", "عَمِّي مُهَنْدِسٌ وَخَالِي طَبِيبٌ."], "correct": 0}'::jsonb,
      'Прозвучало: هُمْ مُعَلِّمُونَ وَمُهَنْدِسُونَ كِرَامٌ.', 1, false, 'published', 4),
    (v_les26, v_s_ex, 'grammar_vocab', 'fill_blank', 'Подставьте личное местоимение «Они»: «___ مُعَلِّمُونَ فِي هٰذَا الْمَرْكَزِ.»', '___ مُعَلِّمُونَ فِي هٰذَا الْمَرْكَزِ.',
      '{"options": ["هُمْ", "أَنْتَ", "أَنَا", "هِيَ"], "correct": 0}'::jsonb,
      'هُمْ — «они» (для мужчин или смешанной группы).', 1, false, 'published', 5),
    (v_les26, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Мы мусульмане, а они благородные учителя»:', NULL,
      '{"target_tokens": ["نَحْنُ", "مُسْلِمُونَ،", "وَهُمْ", "مُعَلِّمُونَ", "كِرَامٌ."], "distractors": ["مُسْلِمَانِ", "كَرِيمَةٌ"]}'::jsonb,
      'نَحْنُ مُسْلِمُونَ، وَهُمْ مُعَلِّمُونَ كِرَامٌ.', 2, false, 'published', 6),
    (v_les26, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте личные и слитные местоимения множественного числа:', NULL,
      '{"pairs": [{"left": "نَحْنُ → بَيْتُنَا", "right": "мы → наш дом"}, {"left": "أَنْتُمْ → بَيْتُكُمْ", "right": "вы → ваш дом"}, {"left": "هُمْ → بَيْتُهُمْ", "right": "они → их дом"}, {"left": "عَمٌّ ↔ خَالٌ", "right": "дядя по отцу ↔ дядя по матери"}]}'::jsonb,
      'Безупречно!', 1, false, 'published', 7),
    (v_les26, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Они учителя»', NULL,
      '{"accepted": ["هُمْ مُعَلِّمُونَ", "هم معلمون", "هُمْ مُعَلِّمُونَ."], "hint_words": ["هُمْ", "مُعَلِّمُونَ", "نَحْنُ", "مُعَلِّمَانِ"]}'::jsonb,
      'هُمْ مُعَلِّمُونَ.', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 27 · Доброе слово родителям и старшим (Коран 17:23 · Определение при идафе)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c7, 3,
    'Урок 27 · Благодеяние и доброе слово родителям',
    'الدَّرْسُ السَّابِعُ وَالْعِشْرُونَ: بِرُّ الْوَالِدَيْنِ وَالْقَوْلُ الْكَرِيمُ',
    'standard',
    'Наставление устаза Мансура о великом положении родителей в Исламе и аят суры «Аль-Исра» (17:23): связь единобожия с благодеянием к родителям. Правило постановки прилагательного после идафы.',
    19, 'draft', 27
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'draft', sort = 27
  RETURNING id INTO v_les27;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les27;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les27;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les27;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les27;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les27;
  DELETE FROM public.exercises WHERE lesson_id = v_les27;

  -- Проверенный источник: Коран, сура «Аль-Исра» (17:23, Shamela aya_id=2052)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000127',
    'quran',
    'Поклонение одному Аллаху и благодеяние к родителям',
    'وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا ۚ إِمَّا يَبْلُغَنَّ عِنْدَكَ الْكِبَرَ أَحَدُهُمَا أَوْ كِلَاهُمَا فَلَا تَقُلْ لَهُمَا أُفٍّ وَلَا تَنْهَرْهُمَا وَقُلْ لَهُمَا قَوْلًا كَرِيمًا',
    'Твой Господь предписал вам не поклоняться никому, кроме Него, и делать добро родителям. Если один из них двоих или оба достигнут старости рядом с тобой, то не говори им: «Тьфу!», не кричи на них и обращайся к ним почтительно (благородным словом).',
    17, 'الإسراء', 'Аль-Исра (Ночной перенос)', 23, 23,
    'shamela', 'quran:17:23 (aya_id=2052)',
    true, 'verified', now(),
    'Аят 17:23 сверен по мусхафу Хафс в Shamela (aya_id=2052). Озвучка — живое чтение шейха Махмуда Халиля аль-Хусари. Утверждает таухид аль-улюхийя (поклонение исключительно Аллаху) и великую обязанность благочестия к родителям в акыде ахлю-с-Сунна валь-Джамаа.'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_isra;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_isra, v_les27, 'lesson', v_les27);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les27, 'dialog', 'Сцена 1 · Наставление устаза Мансура о родителях и соседях', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les27, 'dialog', 'Сцена 2 · Амина и устаза Сальма о благородном слове в семье', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les27, 'vocabulary', 'Словарь урока (8 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les27, 'grammar', 'Куда ставить прилагательное при идафе: بَيْتُ جَدِّي الْكَبِيرُ', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les27, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les27, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les27, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'بَعْدَ عِبَادَةِ اللَّهِ وَحْدَهُ يَأْتِي بِرُّ الْوَالِدَيْنِ وَالْإِحْسَانُ إِلَيْهِمَا.', 'Сразу после поклонения одному лишь Аллаху следует благочестивое почтение к родителям и доброе отношение к ним обоим.', 'بَعْدَ عِبَادَةِ اللَّهِ وَحْدَهُ {br:180} يَأْتِي بِرُّ الْوَالِدَيْنِ وَالْإِحْسَانُ إِلَيْهِمَا.', 1),
    (v_les27, v_s_d1, v_yasir,  'b', 'يَاسِرٌ',  'm', 'صَدَقْتَ يَا أُسْتَاذُ! الْقَوْلُ الْكَرِيمُ لِلْوَالِدَيْنِ يُدْخِلُ السُّرُورَ عَلَى قَلْبِ الْأَبِ وَقَلْبِ الْأُمِّ.', 'Вы сказали истину, устаз! Благородное слово к родителям приносит радость сердцу отца и сердцу матери.', 'صَدَقْتَ يَا أُسْتَاذُ! {br:180} الْقَوْلُ الْكَرِيمُ لِلْوَالِدَيْنِ يُدْخِلُ السُّرُورَ عَلَى قَلْبِ الْأَبِ وَقَلْبِ الْأُمِّ.', 2),
    (v_les27, v_s_d1, v_tariq,  'c', 'طَارِقٌ',  'm', 'وَبَيْتُ جَدِّي الْكَبِيرُ قَرِيبٌ مِنْ بَيْتِنَا: نَزُورُهُ دَائِمًا بِأَدَبٍ وَاحْتِرَامٍ.', 'А большой дом моего дедушки рядом с нашим домом: мы всегда навещаем его с благовоспитанностью и уважением.', 'وَبَيْتُ جَدِّي الْكَبِيرُ قَرِيبٌ مِنْ بَيْتِنَا: {br:180} نَزُورُهُ دَائِمًا بِأَدَبٍ وَاحْتِرَامٍ.', 3),

    (v_les27, v_s_d2, v_salma,  'a', 'سَلْمَى', 'f', 'الْإِنسَانُ الصَّادِقُ مُحْسِنٌ إِلَى وَالِدَيْهِ، وَمُحْتَرِمٌ لِجِيرَانِهِ وَكِبَارِ السِّنِّ.', 'Правдивый человек творит добро своим родителям и уважает своих соседей и старших по возрасту.', 'الْإِنسَانُ الصَّادِقُ مُحْسِنٌ إِلَى وَالِدَيْهِ، {br:180} وَمُحْتَرِمٌ لِجِيرَانِهِ وَكِبَارِ السِّنِّ.', 4),
    (v_les27, v_s_d2, v_amina,  'b', 'آمِنَةُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ! وَأُسْرَتُنَا سَعِيدَةٌ بِبَرَكَةِ بِرِّ الْوَالِدَيْنِ وَصِلَةِ الرَّحِمِ.', 'Да, устаза! И наша семья счастлива благодаря благодати почтения к родителям и поддержания родственных уз.', 'نَعَمْ يَا أُسْتَاذَةُ! {br:180} وَأُسْرَتُنَا سَعِيدَةٌ بِبَرَكَةِ بِرِّ الْوَالِدَيْنِ وَصِلَةِ الرَّحِمِ.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('بِرٌّ', 'благочестие, сыновнее почтение и доброта', 'биррун', 'noun', 'm', 'ب ر ر', 'بِرُّ الْوَالِدَيْنِ — почтительное служение и доброта к родителям.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('إِحْسَانٌ', 'благодеяние, совершение добра наилучшим образом', 'их̣са̄нун', 'noun', 'm', 'ح س ن', 'В аяте 17:23: وَبِالْوَالِدَيْنِ إِحْسَانًا — и к обоим родителям — благодеяние.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('اِحْتِرَامٌ', 'уважение, почтение', 'их̣тира̄мун', 'noun', 'm', 'ح ر م', 'بِأَدَبٍ وَاحْتِرَامٍ — с благовоспитанностью и уважением.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('قَوْلٌ', 'слово, речь, высказывание', 'къаўлюн', 'noun', 'm', 'أَقْوَالٌ', 'ق و ل', 'В аяте 17:23: وَقُلْ لَهُمَا قَوْلًا كَرِيمًا — и говори им обоим благородное слово.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('قَلْبٌ', 'сердце', 'къальбун', 'noun', 'm', 'قُلُوبٌ', 'ق ل ب', 'قَلْبٌ طَيِّبٌ — доброе сердце.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('رَحِمٌ', 'родство, кровные родственные узы', 'рах̣имун', 'noun', 'f', 'أَرْحَامٌ', 'ر ح م', 'صِلَةُ الرَّحِمِ — поддержание родственных связей (от корня ر-ح-م — «милосердие»!).', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('صَادِقٌ', 'правдивый, искренний', 'сˤа̄дикъун', 'adj', 'm', 'صَادِقُونَ', 'ص د ق', 'Женский род: صَادِقَةٌ (мн. ч. صَادِقَاتٌ).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('سَعِيدٌ', 'счастливый, радостный', 'са‘ӣдун', 'adj', 'm', 'سُعَدَاءُ', 'س ع د', 'Женский род: سَعِيدَةٌ (أُسْرَةٌ سَعِيدَةٌ — счастливая семья).', 'published') RETURNING id INTO w8;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w4, 'وَقُلْ لَهُمَا قَوْلًا كَرِيمًا.', 'И говори им обоим почтительное, благородное слово.', 'وَقُلْ لَهُمَا قَوْلًا كَرِيمًا.', 1),
    (w8, 'أُسْرَتُنَا سَعِيدَةٌ بِبَرَكَةِ بِرِّ الْوَالِدَيْنِ.', 'Наша семья счастлива благодаря благодати почтения к родителям.', 'أُسْرَتُنَا سَعِيدَةٌ بِبَرَكَةِ بِرِّ الْوَالِدَيْنِ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les27, w1, true, 'بِرُّ الْوَالِدَيْنِ — почтение к родителям', 1),
    (v_les27, w2, true, 'الْإِحْسَانُ — благодеяние', 2),
    (v_les27, w3, true, 'Уважение к старшим', 3),
    (v_les27, w4, true, 'قَوْلٌ كَرِيمٌ — благородное слово', 4),
    (v_les27, w5, true, 'Мн. ч. قُلُوبٌ (сердца)', 5),
    (v_les27, w6, true, 'صِلَةُ الرَّحِمِ — связь с родными', 6),
    (v_les27, w7, true, 'Правдивый, искренний', 7),
    (v_les27, w8, true, 'أُسْرَةٌ سَعِيدَةٌ — счастливая семья', 8);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les27, v_s_gr,
    'Неразрывность идафы: куда ставить прилагательное к словосочетанию «дом дедушки»?',
    'النَّعْتُ بَعْدَ الْمُضَافِ وَالْمُضَافِ إِلَيْهِ',
    'Два слова идафы (**بَيْتُ جَدِّي** — *дом моего дедушки*, **كِتَابُ الطَّالِبِ** — *книга ученика*) спаяны так крепко, что **между ними нельзя вставить ни одного прилагательного**!\n\nПоэтому, чтобы сказать *«большой дом моего дедушки»* или *«новая книга ученика»*, прилагательное выносится **ПОСЛЕ всей идафы** и обязательно получает артикль **الـ** (так как первое слово идафы уже стало определённым!):\n\n- **كِتَابُ الطَّالِبِ الْجَدِيدُ** — *новая книга ученика* (дамма на **الْجَدِيدُ** показывает, что новая — именно **книга كِتَابُ**!).\n- **كِتَابُ الطَّالِبِ الْجَدِيدِ** — *книга нового ученика* (кясра на **الْجَدِيدِ** показывает, что новый — сам **ученик الطَّالِبِ**!).\n\nВот зачем в арабском языке так важны падежные окончания: одна гласная на конце мгновенно снимает любую двусмысленность!',
    '[
      {
        "caption": "Как падеж прилагательного после идафы меняет смысл",
        "headers": ["Арабская фраза", "С каким словом согласуется определение", "Точный перевод"],
        "rows": [
          ["كِتَابُ الطَّالِبِ الْجَدِيدُ", "С 1-м словом كِتَابُ (дамма!)", "новая книга ученика"],
          ["كِتَابُ الطَّالِبِ الْجَدِيدِ", "Со 2-м словом الطَّالِبِ (кясра!)", "книга нового ученика"],
          ["حَقِيبَةُ الطَّالِبِ الْجَدِيدَةُ", "С 1-м словом حَقِيبَةُ (ж.р., дамма)", "новая сумка ученика"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "НЕВЕРНО: بَيْتُ الْكَبِيرُ جَدِّي", "right": "ВЕРНО: بَيْتُ جَدِّي الْكَبِيرُ", "note": "Никогда не разрывайте два слова идафы прилагательным — определение всегда идёт следом за всей идафой с артиклем الـ!" }
    ]'::jsonb,
    '[
      { "ar": "بَيْتُ جَدِّي الْكَبِيرُ قَرِيبٌ مِنْ بَيْتِنَا.", "ru": "Большой дом моего дедушки близок к нашему дому." },
      { "ar": "الْقَوْلُ الْكَرِيمُ لِلْوَالِدَيْنِ يُدْخِلُ السُّرُورَ عَلَى الْقَلْبِ.", "ru": "Благородное слово родителям приносит радость сердцу." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les27, v_s_ex, 'reading', 'dialog_comprehension', 'По наставлению устаза Мансура (и аяту 17:23): какая обязанность названа сразу после поклонения одному лишь Аллаху?', NULL,
      '{"options": ["Почтение и благодеяние к родителям (بِرُّ الْوَالِدَيْنِ وَالْإِحْسَانُ إِلَيْهِمَا)", "Торговля на рынке", "Поездка в другой город", "Спорт"], "correct": 0}'::jsonb,
      'В аяте 17:23 Всевышний соединил повеление поклоняться только Ему с повелением делать добро родителям: وَبِالْوَالِدَيْنِ إِحْسَانًا.', 1, false, 'published', 1),
    (v_les27, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Сравните две фразы: чем «كِتَابُ الطَّالِبِ الْجَدِيدُ» отличается от «كِتَابُ الطَّالِبِ الْجَدِيدِ»?', NULL,
      '{"options": ["Первая (с даммой الْجَدِيدُ) значит «новая книга ученика», а вторая (с кясрой الْجَدِيدِ) — «книга нового ученика»", "Они означают одно и то же", "Первая во множественном числе", "Вторая — вопрос"], "correct": 0}'::jsonb,
      'Падежное окончание прилагательного показывает, к первому (им. п.) или ко второму (род. п.) члену идафы оно относится!', 2, false, 'published', 2),
    (v_les27, v_s_ex, 'grammar_vocab', 'ar2ru', 'Что означает кораническое выражение «قَوْلًا كَرِيمًا» в суре «Аль-Исра» (17:23)?', 'قَوْلًا كَرِيمًا',
      '{"options": ["почтительное, благородное слово", "громкий голос", "длинное письмо", "трудный вопрос"], "correct": 0}'::jsonb,
      'قَوْلٌ — слово, речь; كَرِيمٌ — благородный, почтительный.', 1, false, 'published', 3),
    (v_les27, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'بَيْتُ جَدِّي الْكَبِيرُ قَرِيبٌ مِنْ بَيْتِنَا.',
      '{"tts_text": "بَيْتُ جَدِّي الْكَبِيرُ قَرِيبٌ مِنْ بَيْتِنَا.", "options": ["بَيْتُ جَدِّي الْكَبِيرُ قَرِيبٌ مِنْ بَيْتِنَا.", "أُسْرَتُنَا سَعِيدَةٌ.", "الْإِنسَانُ الصَّادِقُ مُحْسِنٌ إِلَى وَالِدَيْهِ.", "وَقُلْ لَهُمَا قَوْلًا كَرِيمًا."], "correct": 0}'::jsonb,
      'Прозвучало: بَيْتُ جَدِّي الْكَبِيرُ قَرِيبٌ مِنْ بَيْتِنَا.', 1, false, 'published', 4),
    (v_les27, v_s_ex, 'grammar_vocab', 'fill_blank', 'Как правильно сказать «новая сумка ученика» (сумка — حَقِيبَةٌ, ж.р.)? «حَقِيبَةُ الطَّالِبِ ___.»', 'حَقِيبَةُ الطَّالِبِ ___.',
      '{"options": ["الْجَدِيدَةُ", "جَدِيدَةٌ", "الْجَدِيدُ", "الْجَدِيدِ"], "correct": 0}'::jsonb,
      'Определение относится к حَقِيبَةُ (ж.р., им. п., определённая через идафу), поэтому ставим الْجَدِيدَةُ.', 2, false, 'published', 5),
    (v_les27, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Большой дом моего дедушки близок к нашему дому»:', NULL,
      '{"target_tokens": ["بَيْتُ", "جَدِّي", "الْكَبِيرُ", "قَرِيبٌ", "مِنْ", "بَيْتِنَا."], "distractors": ["كَبِيرٌ", "الْبَيْتُ"]}'::jsonb,
      'بَيْتُ جَدِّي الْكَبِيرُ — идафа с последующим определением.', 2, false, 'published', 6),
    (v_les27, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте ключевые нравственные понятия урока:', NULL,
      '{"pairs": [{"left": "بِرُّ الْوَالِدَيْنِ", "right": "почтение к родителям"}, {"left": "صِلَةُ الرَّحِمِ", "right": "поддержание родственных уз"}, {"left": "اِحْتِرَامٌ", "right": "уважение"}, {"left": "قَلْبٌ صَادِقٌ", "right": "искреннее сердце"}]}'::jsonb,
      'Замечательно!', 1, false, 'published', 7),
    (v_les27, v_s_ex, 'writing', 'translate_sentence', 'Переведите словосочетание: «Благородное слово»', NULL,
      '{"accepted": ["قَوْلٌ كَرِيمٌ", "قول كريم", "الْقَوْلُ الْكَرِيمُ", "القول الكريم"], "hint_words": ["قَوْلٌ", "كَرِيمٌ", "قَلْبٌ", "كَرِيمَةٌ"]}'::jsonb,
      'قَوْلٌ كَرِيمٌ (или с артиклем الْقَوْلُ الْكَرِيمُ).', 2, false, 'published', 8);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les27;

  -- ==========================================================================
  -- УРОК 28 · 📜 Книжный текст: «Вечер в кругу семьи и родственные узы»
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c7, 4,
    'Урок 28 · Вечер в кругу семьи и родственные узы (Чтение Главы 7)',
    'الدَّرْسُ الثَّامِنُ وَالْعِشْرُونَ: مَسَاءُ الْجُمُعَةِ فِي بَيْتِ الْعَائِلَةِ',
    'reading',
    'Книжный рассказ о пятничном семейном вечере в доме дедушки, достоверный хадис аль-Бухари и Муслима о благодати поддержания родственных уз и письменная работа «Моя семья».',
    20, 'draft', 28
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'draft', sort = 28
  RETURNING id INTO v_les28;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les28;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les28;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les28;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les28;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les28;
  DELETE FROM public.exercises WHERE lesson_id = v_les28;

  -- Проверенный источник: Сахих аль-Бухари № 5986 / Сахих Муслим № 2557 (Shamela book_id=1681, page=8965)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, graded_by_scholar,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000128',
    'hadith',
    'Поддержание родственных уз — причина благодати в уделе и долголетия',
    'مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَيُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ',
    'Кто желает, чтобы его удел был расширен, а срок его жизни продлён (в благодати), пусть поддерживает свои родственные узы.',
    'Сахих аль-Бухари · Сахих Муслим',
    'Бухари № 5986, Муслим № 2557',
    'sahih',
    'Муттафакун алейхи (согласован аль-Бухари и Муслимом)',
    'shamela',
    'shamela:book_id=1681,page=8965; page=3291',
    true, 'verified', now(),
    'Достоверный хадис Анаса ибн Малика (да будет доволен им Аллах) по изданию ас-Султанийя «Сахих аль-Бухари» (8/5, book_id=1681, page=8965). Соответствует акыде ахлю-с-Сунна валь-Джамаа.'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_rahim;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_rahim, v_les28, 'lesson', v_les28);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les28, 'text', 'Вечер пятницы в доме нашего дедушки', 'مَسَاءُ الْجُمُعَةِ عِنْدَ جَدِّنَا', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les28, 'vocabulary', 'Словарь текста (8 новых слов)', 'الْمُفْرَدَاتُ', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les28, 'grammar', 'Обобщение Главы 7 и корень милосердия «ر - ح - م»', 'مُرَاجَعَةُ الْفَصْلِ السَّابِعِ', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les28, 'exercises', 'Практикум чтения и письма', 'التَّدْرِيبَاتُ', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les28, 'final_check', 'Итоговая проверка Главы 7', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les28, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'فِي مَسَاءِ يَوْمِ الْجُمُعَةِ تَجْتَمِعُ أُسْرَتُنَا الْكَبِيرَةُ فِي بَيْتِ جَدِّنَا الْوَاسِعِ.', 'Вечером в пятницу наша большая семья собирается в просторном доме нашего дедушки.', 'فِي مَسَاءِ يَوْمِ الْجُمُعَةِ تَجْتَمِعُ أُسْرَتُنَا الْكَبِيرَةُ فِي بَيْتِ جَدِّنَا الْوَاسِعِ.', 1),
    (v_les28, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'يَحْضُرُ إِلَى هٰذِهِ الزِّيَارَةِ الْمُبَارَكَةِ وَالِدِي وَأُمِّي، وَعَمِّي وَخَالِي مَعَ الْأَطْفَالِ الصِّغَارِ.', 'На эту благословенную встречу приходят мой отец и моя мама, а также мой дядя по отцу и дядя по матери вместе с маленькими детьми.', 'يَحْضُرُ إِلَى هٰذِهِ الزِّيَارَةِ الْمُبَارَكَةِ وَالِدِي وَأُمِّي، {br:180} وَعَمِّي وَخَالِي مَعَ الْأَطْفَالِ الصِّغَارِ.', 2),
    (v_les28, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'جَدِّي شَيْخٌ كَرِيمٌ وَحَنُونٌ، وَجَدَّتِي امْرَأَةٌ طَيِّبَةٌ وَرَحِيمَةٌ تُحِبُّ جَمِيعَ الْأَبْنَاءِ وَالْبَنَاتِ.', 'Мой дедушка — щедрый и любящий старец, а моя бабушка — добрая и милосердная женщина, которая любит всех сыновей и дочерей.', 'جَدِّي شَيْخٌ كَرِيمٌ وَحَنُونٌ، {br:180} وَجَدَّتِي امْرَأَةٌ طَيِّبَةٌ وَرَحِيمَةٌ تُحِبُّ جَمِيعَ الْأَبْنَاءِ وَالْبَنَاتِ.', 3),
    (v_les28, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'نَحْنُ نَجْلِسُ مَعًا فِي الْغُرْفَةِ الْمُرَتَّبَةِ، وَنَتَحَدَّثُ بِمَحَبَّةٍ وَأَدَبٍ وَقَوْلٍ كَرِيمٍ.', 'Мы сидим вместе в прибранной комнате и беседуем с любовью, благовоспитанностью и почтительным словом.', 'نَحْنُ نَجْلِسُ مَعًا فِي الْغُرْفَةِ الْمُرَتَّبَةِ، {br:180} وَنَتَحَدَّثُ بِمَحَبَّةٍ وَأَدَبٍ وَقَوْلٍ كَرِيمٍ.', 4),
    (v_les28, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'بَعْدَ صَلَاةِ الْعِشَاءِ يَقْرَأُ أَخِي الْكَبِيرُ آيَاتٍ مِنَ الْقُرْآنِ الْكَرِيمِ، وَيَدْعُو جَدِّي لِلْأُسْرَةِ بِالْبَرَكَةِ فِي الرِّزْقِ وَالصِّحَّةِ.', 'После ночной молитвы аль-Иша мой старший брат читает аяты из Благородного Корана, а дедушка возносит за семью мольбу о благодати в уделе и здоровье.', 'بَعْدَ صَلَاةِ الْعِشَاءِ يَقْرَأُ أَخِي الْكَبِيرُ آيَاتٍ مِنَ الْقُرْآنِ الْكَرِيمِ، {br:180} وَيَدْعُو جَدِّي لِلْأُسْرَةِ بِالْبَرَكَةِ فِي الرِّزْقِ وَالصِّحَّةِ.', 5),
    (v_les28, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'صِلَةُ الرَّحِمِ سَبَبٌ لِلْمَحَبَّةِ بَيْنَ الْأَقَارِبِ وَسَعَادَةِ الْقُلُوبِ فِي الدُّنْيَا وَالْآخِرَةِ.', 'Поддержание родственных уз — причина взаимной любви между родственниками и счастья сердец в этом мире и в Вечной жизни.', 'صِلَةُ الرَّحِمِ سَبَبٌ لِلْمَحَبَّةِ بَيْنَ الْأَقَارِبِ {br:180} وَسَعَادَةِ الْقُلُوبِ فِي الدُّنْيَا وَالْآخِرَةِ.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('قَرِيبٌ', 'родственник (мн. ч. أَقَارِبُ — родственники)', 'къарӣбун', 'noun', 'm', 'أَقَارِبُ', 'ق ر ب', 'Как прилагательное — «близкий», а как существительное во мн. ч. الْأَقَارِبُ — «близкие родственники»!', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('زِيَارَةٌ', 'посещение, визит, навещание', 'зийа̄ратун', 'noun', 'f', 'زِيَارَاتٌ', 'ز و ر', 'زِيَارَةُ الْأَقَارِبِ — навещание родственников.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('رِزْقٌ', 'удел, пропитание, дар от Аллаха', 'ризкъун', 'noun', 'm', 'أَرْزَاقٌ', 'ر ز ق', 'В хадисе: أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ — чтобы был расширен его удел.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('بَرَكَةٌ', 'благодать, баракат (приумноженное благо)', 'баракатун', 'noun', 'f', 'بَرَكَاتٌ', 'ب ر ك', 'От корня ب-ر-ك (ср. مُبَارَكٌ, وَبَرَكَاتُهُ).', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مَحَبَّةٌ', 'любовь, сердечная привязанность', 'мах̣аббатун', 'noun', 'f', 'ح ب ب', 'الْمَحَبَّةُ بَيْنَ الْأَقَارِبِ — любовь между родными.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('حَنُونٌ', 'ласковый, нежный, любящий', 'х̣анӯнун', 'adj', 'm', 'ح ن ن', 'جَدٌّ حَنُونٌ — любящий, заботливый дедушка.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('شَيْخٌ', 'почтенный старец; шейх, учёный наставник', 'шайхун', 'noun', 'm', 'شُيُوخٌ', 'ش ي خ', 'Уважительное слово о человеке преклонных лет или обладателе знаний.', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('مَعًا', 'вместе, сообща', 'ма‘ан', 'particle', 'Обстоятельство с танвином фатх от знакомого слова مَعَ («с»): نَجْلِسُ مَعًا — мы сидим вместе!', 'published') RETURNING id INTO w8;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w2, 'زِيَارَةُ الْأَقَارِبِ سَبَبٌ لِلْمَحَبَّةِ وَالْبَرَكَةِ.', 'Посещение родственников — причина любви и благодати.', 'زِيَارَةُ الْأَقَارِبِ سَبَبٌ لِلْمَحَبَّةِ وَالْبَرَكَةِ.', 1),
    (w8, 'نَحْنُ نَجْلِسُ مَعًا فِي بَيْتِ جَدِّنَا.', 'Мы сидим вместе в доме нашего дедушки.', 'نَحْنُ نَجْلِسُ مَعًا فِي بَيْتِ جَدِّنَا.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les28, w1, true, 'Мн. ч. الْأَقَارِبُ — родственники', 1),
    (v_les28, w2, true, 'Посещение родных', 2),
    (v_les28, w3, true, 'Удел от Всевышнего', 3),
    (v_les28, w4, true, 'Благодать (корень ب-ر-ك)', 4),
    (v_les28, w5, true, 'Любовь, сердечное тепло', 5),
    (v_les28, w6, true, 'Любящий, заботливый', 6),
    (v_les28, w7, true, 'Почтенный старец; учёный', 7),
    (v_les28, w8, true, 'Вместе (от مَعَ)', 8);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les28, v_s_gr,
    'Семья корня «ر - ح - م» и сводная система Главы 7',
    'أُسْرَةُ الْجَذْرِ «ر - ح - م» وَمُلَخَّصُ الْفَصْلِ السَّابِعِ',
    'Попробуйте прочитать книжный текст этого урока трижды: сначала **со всеми огласовками**, затем в режиме **«Окончания»**, а затем **«Без огласовок»**!\n\nОбратите внимание на удивительное единство арабского корня **«ر - ح - م»**:\n- **رَحْمَةٌ** — *милость, милосердие*\n- **رَحِيمٌ** — *милосердный, сострадательный*\n- **رَحِمٌ (أَرْحَامٌ)** — *утроба матери и кровное родство* (**صِلَةُ الرَّحِمِ** — *соединение/поддержание родственных уз*).\n\nСамо арабское слово для родства напоминает человеку, что связь между родными должна строиться на милосердии!',
    '[
      {
        "caption": "Главные конструкции Главы 7",
        "headers": ["Тема", "Образец", "Перевод"],
        "rows": [
          ["Местоимения мн. ч.", "نَحْنُ (ـنَا) · أَنْتُمْ (ـكُمْ) · هُمْ (ـهُمْ)", "أُسْرَتُنَا · بَيْتُكُمْ · مَعَهُمْ"],
          ["Целое мн. число", "مُعَلِّمُونَ (м.р.) · مُعَلِّمَاتٌ (ж.р.)", "учителя · учительницы"],
          ["Определение после идафы", "بَيْتُ جَدِّنَا الْوَاسِعُ / فِي بَيْتِ جَدِّنَا الْوَاسِعِ", "просторный дом нашего дедушки / в просторном доме нашего дедушки"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "مَعَ جَدِّنَا (предлог مَعَ — «с нашим дедушкой»)", "right": "نَجْلِسُ مَعًا (обстоятельство مَعًا с танвином фатх — «сидим вместе»)", "note": "При добавлении танвина фатх предлог مَعَ превращается в самостоятельное наречие مَعًا («вместе, сообща»)." }
    ]'::jsonb,
    '[
      { "ar": "تَجْتَمِعُ أُسْرَتُنَا الْكَبِيرَةُ فِي بَيْتِ جَدِّنَا الْوَاسِعِ.", "ru": "Наша большая семья собирается в просторном доме нашего дедушки." },
      { "ar": "صِلَةُ الرَّحِمِ سَبَبٌ لِلْمَحَبَّةِ وَالْبَرَكَةِ.", "ru": "Поддержание родственных уз — причина любви и благодати." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les28, v_s_ex, 'reading', 'reading_comprehension', 'По книжному тексту: что делает старший брат после ночной молитвы аль-Иша?', 'بَعْدَ صَلَاةِ الْعِشَاءِ يَقْرَأُ أَخِي الْكَبِيرُ آيَاتٍ مِنَ الْقُرْآنِ الْكَرِيمِ، وَيَدْعُو جَدِّي لِلْأُسْرَةِ بِالْبَرَكَةِ فِي الرِّزْقِ وَالصِّحَّةِ.',
      '{"passage_ru": "", "options": ["Читает аяты из Благородного Корана", "Уходит на рынок", "Проверяет тетради", "Смотрит в окно"], "correct": 0}'::jsonb,
      'В тексте сказано: يَقْرَأُ أَخِي الْكَبِيرُ آيَاتٍ مِنَ الْقُرْآنِ الْكَرِيمِ.', 1, false, 'published', 1),
    (v_les28, v_s_ex, 'grammar_vocab', 'ar2ru', 'К чему призывает Пророк ﷺ в хадисе «مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ... فَلْيَصِلْ رَحِمَهُ»?', 'فَلْيَصِلْ رَحِمَهُ',
      '{"options": ["Поддерживать родственные узы (صِلَةُ الرَّحِمِ)", "Копить имущество", "Путешествовать одному", "Отказываться от гостей"], "correct": 0}'::jsonb,
      'فَلْيَصِلْ رَحِمَهُ — «пусть поддерживает свои родственные узы» (аль-Бухари № 5986, Муслим № 2557).', 1, false, 'published', 2),
    (v_les28, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Разберите сочетание из текста «فِي بَيْتِ جَدِّنَا الْوَاسِعِ»: почему у слова «الْوَاسِعِ» стоит кясра?', 'فِي بَيْتِ جَدِّنَا الْوَاسِعِ',
      '{"options": ["Потому что الْوَاسِعِ описывает слово بَيْتِ, стоящее после предлога فِي в родительном падеже!", "Потому что بَيْتٌ женского рода", "После ـنَا всегда ставится кясра", "Это множественное число"], "correct": 0}'::jsonb,
      'بَيْتِ стоит в род. падеже после فِي, а определение الْوَاسِعِ вынесено за идафу بَيْتِ جَدِّنَا и согласуется с بَيْتِ в определённости, мужском роде и родительном падеже!', 2, false, 'published', 3),
    (v_les28, v_s_ex, 'listening', 'listen_pick', 'Прослушайте предложение из текста и выберите его:', 'نَحْنُ نَجْلِسُ مَعًا فِي الْغُرْفَةِ الْمُرَتَّبَةِ.',
      '{"tts_text": "نَحْنُ نَجْلِسُ مَعًا فِي الْغُرْفَةِ الْمُرَتَّبَةِ.", "options": ["نَحْنُ نَجْلِسُ مَعًا فِي الْغُرْفَةِ الْمُرَتَّبَةِ.", "جَدِّي شَيْخٌ كَرِيمٌ وَحَنُونٌ.", "صِلَةُ الرَّحِمِ سَبَبٌ لِلْمَحَبَّةِ.", "فِي مَسَاءِ يَوْمِ الْجُمُعَةِ تَجْتَمِعُ أُسْرَتُنَا."], "correct": 0}'::jsonb,
      'Прозвучало: نَحْنُ نَجْلِسُ مَعًا فِي الْغُرْفَةِ الْمُرَتَّبَةِ.', 1, false, 'published', 4),
    (v_les28, v_s_ex, 'grammar_vocab', 'fill_blank', 'Вставьте наречие «вместе»: «نَحْنُ نَجْلِسُ ___ فِي بَيْتِ جَدِّنَا.»', 'نَحْنُ نَجْلِسُ ___ فِي بَيْتِ جَدِّنَا.',
      '{"options": ["مَعًا", "مِنْ", "كَمْ", "مَتَى"], "correct": 0}'::jsonb,
      'مَعًا — «вместе, сообща».', 1, false, 'published', 5),
    (v_les28, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Поддержание родственных уз — причина любви и благодати»:', NULL,
      '{"target_tokens": ["صِلَةُ", "الرَّحِمِ", "سَبَبٌ", "لِلْمَحَبَّةِ", "وَالْبَرَكَةِ."], "distractors": ["الصِّلَةُ", "سَبَبُ"]}'::jsonb,
      'صِلَةُ الرَّحِمِ (идафа) + سَبَبٌ لِلْمَحَبَّةِ وَالْبَرَكَةِ.', 2, false, 'published', 6),
    (v_les28, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте слова текста с переводом:', NULL,
      '{"pairs": [{"left": "الْأَقَارِبُ", "right": "родственники"}, {"left": "زِيَارَةٌ", "right": "посещение, визит"}, {"left": "رِزْقٌ", "right": "удел, пропитание"}, {"left": "مَعًا", "right": "вместе"}]}'::jsonb,
      'Прекрасно!', 1, false, 'published', 7),
    (v_les28, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Мы сидим вместе»', NULL,
      '{"accepted": ["نَحْنُ نَجْلِسُ مَعًا", "نحن نجلس معا", "نَجْلِسُ مَعًا", "نجلس معا"], "hint_words": ["نَحْنُ", "نَجْلِسُ", "مَعًا", "مَعَ"]}'::jsonb,
      'نَحْنُ نَجْلِسُ مَعًا.', 2, false, 'published', 8),
    (v_les28, v_s_ex, 'writing', 'writing_prompt', 'Письменная работа Главы 7 «Моя семья»: напишите 3–4 предложения о своей семье или родных (используйте أُسْرَتُنَا / وَالِدِي / أُمِّي / أَخِي / أُخْتِي / جَدِّي):', NULL,
      '{"min_words": 6, "required_any": ["أسرة", "أسرتي", "أسرتنا", "والد", "والدي", "أبي", "أمي", "والدتي", "أخ", "أخي", "أخت", "أختي", "جد", "جدي", "جدتي"], "sample_answer": "أُسْرَتُنَا كَبِيرَةٌ وَسَعِيدَةٌ، وَالْحَمْدُ لِلَّهِ. وَالِدِي كَرِيمٌ، وَأُمِّي طَيِّبَةٌ وَرَحِيمَةٌ. نَحْنُ نَزُورُ بَيْتَ جَدِّنَا يَوْمَ الْجُمُعَةِ وَنَجْلِسُ مَعًا بِمَحَبَّةٍ.", "hint_words": ["أُسْرَتُنَا", "سَعِيدَةٌ،", "وَالْحَمْدُ", "لِلَّهِ.", "وَالِدِي", "كَرِيمٌ،", "وَأُمِّي", "رَحِيمَةٌ.", "لِي", "أَخٌ", "وَأُخْتٌ."]}'::jsonb,
      'Душевный рассказ! Вы завершили Главу 7.', 3, false, 'published', 9);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les28;

  -- Экзамен после Главы 7
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000131',
    'chapter', v_l1, v_m13, v_c7,
    'Экзамен после Главы 7 · Семья, родственники, мн. число и почтение к родителям',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';

END $$;
