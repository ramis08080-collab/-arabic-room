-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 1 · Модуль 1.1 · Глава 2 (Уроки 5–8)
-- Тема: Страны, города, языки, относительное прилагательное (ан-нисба),
-- профессии, согласование определения и сура «Аль-Худжурат» (49:13)
-- ============================================================================

DO $$
DECLARE
  v_l1 integer;
  v_m11 integer;
  v_c2 integer;

  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  v_les5 integer;
  v_les6 integer;
  v_les7 integer;
  v_les8 integer;

  v_s_d1 integer;
  v_s_d2 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_hujurat uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer; w9 integer;
BEGIN
  SELECT id INTO v_l1 FROM public.levels WHERE number = 1;
  SELECT id INTO v_m11 FROM public.modules WHERE level_id = v_l1 AND number = 1;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m11, 2,
    'Глава 2 · Страны, города, языки и профессии',
    'الْفَصْلُ الثَّانِي: الْبُلْدَانُ وَاللُّغَاتُ وَالْمِهَنُ',
    'Происхождение, народы, языки и занятия людей',
    'published', 2
  )
  ON CONFLICT (module_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_c2;

  -- ==========================================================================
  -- УРОК 5 · Откуда ты родом? (مِنْ أَيْنَ · مِنْ · فِي — родительный падеж)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c2, 1,
    'Урок 5 · Откуда ты родом?',
    'الدَّرْسُ الْخَامِسُ: مِنْ أَيْنَ أَنْتَ؟',
    'standard',
    'На перемене студенты рассказывают, из каких стран, городов и сёл они приехали. Вопрос مِنْ أَيْنَ («откуда?»), предлоги مِنْ и فِي и первое знакомство с родительным падежом (аль-маджрур).',
    18, 'published', 5
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les5;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les5;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les5;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les5;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les5;
  DELETE FROM public.exercises WHERE lesson_id = v_les5;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les5, 'dialog', 'Сцена 1 · Тарик и Ясир говорят о родных городах', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les5, 'dialog', 'Сцена 2 · Амина и Марьям о городе и деревне', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les5, 'vocabulary', 'Словарь урока (9 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les5, 'grammar', 'Предлоги مِنْ («из») и فِي («в») и родительный падеж с кясрой', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les5, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les5, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les5, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'مِنْ أَيْنَ أَنْتَ يَا يَاسِرُ؟', 'Откуда ты родом, Ясир?', 'مِنْ أَيْنَ {ph:ˈʔan.ta|أَنْتَ} يَا يَاسِرُ؟', 1),
    (v_les5, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'أَنَا مِنْ رُوسِيَا، مِنْ مَدِينَةٍ كَبِيرَةٍ فِي الشَّرْقِ. وَمِنْ أَيْنَ أَنْتَ يَا طَارِقُ؟', 'Я из России, из большого города на востоке. А откуда ты, Тарик?', '{ph:ˈʔa.na|أَنَا} مِنْ رُوسِيَا، {br:160} مِنْ مَدِينَةٍ كَبِيرَةٍ فِي الشَّرْقِ. {br:200} وَمِنْ أَيْنَ {ph:ˈʔan.ta|أَنْتَ} يَا طَارِقُ؟', 2),
    (v_les5, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'أَنَا مِنَ الْمَدِينَةِ الْمُنَوَّرَةِ، وَهِيَ وَطَنِي.', 'Я из Лучезарной Медины, и она моя родина.', '{ph:ˈʔa.na|أَنَا} مِنَ الْمَدِينَةِ الْمُنَوَّرَةِ، وَهِيَ وَطَنِي.', 3),
    (v_les5, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'مَا شَاءَ اللَّهُ! هٰذَا بَلَدٌ طَيِّبٌ وَمُبَارَكٌ.', 'Ма шаа Аллах! Это благая и благословенная страна.', 'مَا شَاءَ اللَّهُ! {br:180} هٰذَا بَلَدٌ طَيِّبٌ وَمُبَارَكٌ.', 4),

    (v_les5, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'مِنْ أَيْنَ أَنْتِ يَا مَرْيَمُ؟ أَمِنْ مَدِينَةٍ أَنْتِ؟', 'Откуда ты, Марьям? Ты из города?', 'مِنْ أَيْنَ {ph:ˈʔan.ti|أَنْتِ} يَا مَرْيَمُ؟ {br:180} أَمِنْ مَدِينَةٍ {ph:ˈʔan.ti|أَنْتِ}؟', 5),
    (v_les5, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'لَا، أَنَا مِنْ قَرْيَةٍ فِي الْغَرْبِ، وَأَنَا الْآنَ طَالِبَةٌ فِي هٰذِهِ الْمَدِينَةِ.', 'Нет, я из деревни на западе, а сейчас я ученица в этом городе.', 'لَا، {br:150} {ph:ˈʔa.na|أَنَا} مِنْ قَرْيَةٍ فِي الْغَرْبِ، {br:180} وَ{ph:ˈʔa.na|أَنَا} الْآنَ طَالِبَةٌ فِي هٰذِهِ الْمَدِينَةِ.', 6),
    (v_les5, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'أَهْلًا بِكِ فِي مَدِينَتِنَا وَفِي مَرْكَزِنَا يَا أُخْتِي!', 'Добро пожаловать в наш город и в наш центр, сестра моя!', 'أَهْلًا بِكِ فِي مَدِينَتِنَا وَفِي مَرْكَزِنَا يَا أُخْتِي!', 7);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('أَيْنَ', 'где? куда?', 'айна', 'particle', 'С предлогом مِنْ образует вопрос مِنْ أَيْنَ؟ («откуда?»).', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('مِنْ', 'из, от', 'мин', 'preposition', 'Ставит следующее имя в родительный падеж с кясрой; перед артиклем الـ получает вспомогательную фатху: مِنَ الْمَدِينَةِ!', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('فِي', 'в, внутри', 'фӣ', 'preposition', 'Предлог места и времени; ставит следующее за ним имя в родительный падеж (فِي الْمَرْكَزِ).', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('بَلَدٌ', 'страна, край, город', 'балядун', 'noun', 'm', 'بِلَادٌ / بُلْدَانٌ', 'ب ل د', 'Широкое обозначение страны или родного края.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مَدِينَةٌ', 'город', 'мадӣнатун', 'noun', 'f', 'مُدُنٌ', 'م د ن', 'С артиклем الْـ (الْمَدِينَةُ الْمُنَوَّرَةُ) — Лучезарная Медина.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('قَرْيَةٌ', 'деревня, село, селение', 'къарйатун', 'noun', 'f', 'قُرًى', 'ق ر ي', 'مِنْ قَرْيَةٍ — из деревни (танвин кяср после مِنْ).', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('وَطَنٌ', 'родина, отечество', 'ўатˤанун', 'noun', 'm', 'أَوْطَانٌ', 'و ط ن', 'وَطَنِي — моя родина.', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('شَرْقٌ', 'восток', 'шаркъун', 'noun', 'm', 'ش ر ق', 'فِي الشَّرْقِ — на востоке (ش — солнечная буква).', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('غَرْبٌ', 'запад', 'гъарбун', 'noun', 'm', 'غ ر ب', 'فِي الْغَرْبِ — на западе (غ — лунная буква).', 'published') RETURNING id INTO w9;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'مِنْ أَيْنَ أَنْتَ؟ أَنَا مِنَ الْمَدِينَةِ.', 'Откуда ты? Я из города.', 'مِنْ أَيْنَ {ph:ˈʔan.ta|أَنْتَ}؟ {br:180} {ph:ˈʔa.na|أَنَا} مِنَ الْمَدِينَةِ.', 1),
    (w3, 'الطَّالِبُ فِي الْفَصْلِ.', 'Ученик в классе.', 'الطَّالِبُ فِي الْفَصْلِ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les5, w1, true, 'مِنْ أَيْنَ؟ — откуда?', 1),
    (v_les5, w2, true, 'Предлог «из, от»', 2),
    (v_les5, w3, true, 'Предлог «в»', 3),
    (v_les5, w4, true, 'Страна, край', 4),
    (v_les5, w5, true, 'Город (мн. مُدُنٌ)', 5),
    (v_les5, w6, true, 'Село, деревня', 6),
    (v_les5, w7, true, 'وَطَنِي — моя родина', 7),
    (v_les5, w8, true, 'فِي الشَّرْقِ — на востоке', 8),
    (v_les5, w9, true, 'فِي الْغَرْبِ — на западе', 9);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les5, v_s_gr,
    'Предлоги مِنْ («из») и فِي («в») и родительный падеж с кясрой',
    'حُرُوفُ الْجَرِّ (مِنْ · فِي) وَالِاسْمُ الْمَجْرُورُ',
    'До сих пор все имена на конце имели дамму (**ـُ / ـٌ**). Но когда перед арабским именем встаёт предлог (**مِنْ** — *из*, **فِي** — *в*, **إِلَى** — *к, в*, **بِـ** — *с, посредством*), окончание имени меняется на **кясру (ـِ или ـٍ)**! Это состояние называется **родительным падежом (аль-маджрур)**:\n\n- Без артикля: **مَدِينَةٌ → مِنْ مَدِينَةٍ** (*из города*).\n- С артиклем **الـ**: **الْمَرْكَزُ → فِي الْمَرْكَزِ** (*в центре*).\n\n**Правило благозвучия**: когда после **مِنْ** идёт слово с артиклем **الـ**, сукун над نْ заменяется вспомогательной фатхой, чтобы не столкнулись два сукуна подряд: **مِنَ الْمَدِينَةِ** *[мина ль-мадӣнати]*!',
    '[
      {
        "caption": "Изменение окончания имени после предлогов مِنْ и فِي",
        "headers": ["Исходная форма (дамма)", "С предлогом (без الـ)", "С предлогом (с артиклем الـ)"],
        "rows": [
          ["مَدِينَةٌ (город)", "مِنْ مَدِينَةٍ (из города)", "مِنَ الْمَدِينَةِ (из этого города)"],
          ["قَرْيَةٌ (деревня)", "مِنْ قَرْيَةٍ (из деревни)", "فِي الْقَرْيَةِ (в деревне)"],
          ["فَصْلٌ (класс)", "فِي فَصْلٍ (в классе)", "فِي الْفَصْلِ (в этом классе)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "مَنْ أَنْتَ؟ (КТО ты? — фатха مَـ)", "right": "مِنْ أَيْنَ أَنْتَ؟ (ИЗ какого места / откуда ты? — кясра مِـ)", "note": "Единственная огласовка различает вопрос مَنْ («кто?») и предлог مِنْ («из»)!" }
    ]'::jsonb,
    '[
      { "ar": "مِنْ أَيْنَ أَنْتَ؟ — أَنَا مِنَ الْمَدِينَةِ.", "ru": "Откуда ты? — Я из города (Медины)." },
      { "ar": "يَاسِرٌ فِي الْفَصْلِ، وَطَارِقٌ فِي الْمَسْجِدِ.", "ru": "Ясир в классе, а Тарик в мечети." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les5, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу: откуда родом однокурсник Ясира — Тарик?', NULL,
      '{"options": ["Из Лучезарной Медины (الْمَدِينَةُ الْمُنَوَّرَةُ)", "Из деревни на западе", "Из Казани", "Из Каира"], "correct": 0}'::jsonb,
      'Тарик отвечает: أَنَا مِنَ الْمَدِينَةِ الْمُنَوَّرَةِ، وَهِيَ وَطَنِي.', 1, false, 'published', 1),
    (v_les5, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Какое окончание должно быть у слова «الْمَسْجِد» после предлога «فِي»?', NULL,
      '{"options": ["فِي الْمَسْجِدِ (кясра)", "فِي الْمَسْجِدُ (дамма)", "فِي الْمَسْجِدٍ (танвин кяср)", "فِي الْمَسْجِدَ (фатха)"], "correct": 0}'::jsonb,
      'После предлога فِي слово стоит в родительном падеже с кясрой, а при артикле الـ танвина нет: فِي الْمَسْجِدِ.', 1, false, 'published', 2),
    (v_les5, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Почему в фразе «مِنَ الْمَدِينَةِ» над буквой Нун предлога «مِن» стоит фатха вместо сукуна?', 'مِنَ الْمَدِينَةِ',
      '{"options": ["Для плавного соединения со следующим сукуном артикля الْـ", "Это вопросительное слово «кто?»", "Из-за женского рода слова مَدِينَةٌ", "Это опечатка"], "correct": 0}'::jsonb,
      'Вспомогательная фатха в مِنَ устраняет встречу двух сукунов (نْ + لْ).', 2, false, 'published', 3),
    (v_les5, v_s_ex, 'listening', 'listen_pick', 'Прослушайте вопрос и выберите его запись:', 'مِنْ أَيْنَ أَنْتِ يَا مَرْيَمُ؟',
      '{"tts_text": "مِنْ أَيْنَ أَنْتِ يَا مَرْيَمُ؟", "options": ["مِنْ أَيْنَ أَنْتِ يَا مَرْيَمُ؟", "مَنْ هٰذِهِ يَا مَرْيَمُ؟", "كَيْفَ حَالُكِ يَا مَرْيَمُ؟", "مَا اسْمُكِ يَا مَرْيَمُ؟"], "correct": 0}'::jsonb,
      'Прозвучал вопрос: مِنْ أَيْنَ أَنْتِ يَا مَرْيَمُ؟ (Откуда ты, Марьям?).', 1, false, 'published', 4),
    (v_les5, v_s_ex, 'grammar_vocab', 'fill_blank', 'Дополните предложение: «مَرْيَمُ مِنْ ___ فِي الْغَرْبِ.» («Марьям из деревни на западе»)', 'مَرْيَمُ مِنْ ___ فِي الْغَرْبِ.',
      '{"options": ["قَرْيَةٍ", "قَرْيَةٌ", "الْقَرْيَةُ", "شَرْقٍ"], "correct": 0}'::jsonb,
      'После предлога مِنْ неопределённое слово получает танвин кяср: مِنْ قَرْيَةٍ.', 2, false, 'published', 5),
    (v_les5, v_s_ex, 'writing', 'build_sentence', 'Соберите вопрос «Откуда ты, мой брат?»:', NULL,
      '{"target_tokens": ["مِنْ", "أَيْنَ", "أَنْتَ", "يَا", "أَخِي؟"], "distractors": ["مَنْ", "فِي"]}'::jsonb,
      'مِنْ أَيْنَ أَنْتَ يَا أَخِي؟', 2, false, 'published', 6),
    (v_les5, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте географические понятия с их переводом:', NULL,
      '{"pairs": [{"left": "بَلَدٌ", "right": "страна"}, {"left": "مَدِينَةٌ", "right": "город"}, {"left": "قَرْيَةٌ", "right": "деревня, село"}, {"left": "وَطَنٌ", "right": "родина"}]}'::jsonb,
      'Четыре базовых слова темы «Откуда ты?».', 1, false, 'published', 7),
    (v_les5, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Ученик в классе»', NULL,
      '{"accepted": ["الطَّالِبُ فِي الْفَصْلِ", "الطالب في الفصل", "الطَّالِبُ فِي الْفَصْلِ."], "hint_words": ["الطَّالِبُ", "فِي", "الْفَصْلِ", "مِنَ", "الْمَرْكَزِ"]}'::jsonb,
      'الطَّالِبُ فِي الْفَصْلِ.', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 6 · Относительное прилагательное (ан-нисба ـِيٌّ / ـِيَّةٌ) и вопрос هَلْ
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c2, 2,
    'Урок 6 · Языки, народы и вопрос «да / нет» (هَلْ)',
    'الدَّرْسُ السَّادِسُ: النِّسْبَةُ وَالسُّؤَالُ بِـ (هَلْ)',
    'standard',
    'Беседа о родном языке и красоте арабского языка. Образование относительных прилагательных с суффиксом ـِيٌّ / ـِيَّةٌ (ан-нисба) и построение общих вопросов с частицей هَلْ и ответами نَعَمْ / لَا.',
    18, 'published', 6
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les6;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les6;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les6;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les6;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les6;
  DELETE FROM public.exercises WHERE lesson_id = v_les6;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les6, 'dialog', 'Сцена 1 · Устаз Мансур и Ясир о языках', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les6, 'dialog', 'Сцена 2 · Устаза Сальма и Марьям об изучении арабского', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les6, 'vocabulary', 'Словарь урока (9 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les6, 'grammar', 'Суффикс принадлежности ан-нисба (ـِيٌّ / ـِيَّةٌ) и частица هَلْ', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les6, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les6, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les6, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'هَلْ أَنْتَ عَرَبِيٌّ يَا يَاسِرُ؟', 'Ты араб, Ясир?', 'هَلْ {ph:ˈʔan.ta|أَنْتَ} عَرَبِيٌّ يَا يَاسِرُ؟', 1),
    (v_les6, v_s_d1, v_yasir,  'b', 'يَاسِرٌ',  'm', 'لَا يَا أُسْتَاذُ، أَنَا رُوسِيٌّ، وَلُغَتِي الرُّوسِيَّةُ. وَهَلْ طَارِقٌ عَرَبِيٌّ؟', 'Нет, устаз, я из России (русскоязычный), и мой язык русский. А Тарик — араб?', 'لَا يَا أُسْتَاذُ، {br:160} {ph:ˈʔa.na|أَنَا} رُوسِيٌّ، وَلُغَتِي الرُّوسِيَّةُ. {br:200} وَهَلْ طَارِقٌ عَرَبِيٌّ؟', 2),
    (v_les6, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'نَعَمْ، طَارِقٌ عَرَبِيٌّ، وَلُغَتُهُ الْعَرَبِيَّةُ. اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَمُفِيدَةٌ جِدًّا.', 'Да, Тарик араб, и его язык арабский. Арабский язык очень красивый и полезный.', 'نَعَمْ، {br:150} طَارِقٌ عَرَبِيٌّ، وَلُغَتُهُ الْعَرَبِيَّةُ. {br:200} اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَمُفِيدَةٌ جِدًّا.', 3),

    (v_les6, v_s_d2, v_salma,  'a', 'سَلْمَى', 'f', 'هَلِ الدَّرْسُ الْعَرَبِيُّ سَهْلٌ الْآنَ يَا مَرْيَمُ؟', 'Арабский урок сейчас лёгкий, Марьям?', 'هَلِ الدَّرْسُ الْعَرَبِيُّ سَهْلٌ الْآنَ يَا مَرْيَمُ؟', 4),
    (v_les6, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ، الْحَمْدُ لِلَّهِ! اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَسَهْلَةٌ.', 'Да, устаза, хвала Аллаху! Арабский язык красивый и лёгкий.', 'نَعَمْ يَا أُسْتَاذَةُ، الْحَمْدُ لِلَّهِ! {br:180} اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَسَهْلَةٌ.', 5),
    (v_les6, v_s_d2, v_amina,  'c', 'آمِنَةُ', 'f', 'أَنَا عَرَبِيَّةٌ، وَمَرْيَمُ صَدِيقَتِي، وَنَحْنُ فِي فَصْلٍ وَاحِدٍ!', 'Я арабка, а Марьям — моя подруга, и мы в одном классе!', '{ph:ˈʔa.na|أَنَا} عَرَبِيَّةٌ، وَمَرْيَمُ صَدِيقَتِي، {br:180} وَنَحْنُ فِي فَصْلٍ وَاحِدٍ!', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('هَلْ', 'ли? разве? (частица общего вопроса «да/нет»)', 'hаль', 'particle', 'Ставится в самом начале предложения. Перед артиклем الـ получает вспомогательную кясру: هَلِ الدَّرْسُ سَهْلٌ؟', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('نَعَمْ', 'да', 'на‘ам', 'particle', 'Утвердительный ответ на вопрос с هَلْ.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('لَا', 'нет; не', 'ля̄', 'particle', 'Отрицательный ответ на вопрос (пишется лигатурой Лям-Алиф).', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('لُغَةٌ', 'язык (речь)', 'люгъатун', 'noun', 'f', 'لُغَاتٌ', 'ل غ و', 'اللُّغَةُ الْعَرَبِيَّةُ — арабский язык (слово женского рода!).', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('عَرَبِيٌّ', 'арабский; араб', '‘арабиййун', 'adj', 'm', 'ع ر ب', 'Женский род: عَرَبِيَّةٌ (арабская; арабка). Образовано с удвоенной Йа нисбы (ـِيٌّ).', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('رُوسِيٌّ', 'российский, русский', 'рӯсиййун', 'adj', 'm', 'От названия страны رُوسِيَا + суффикс нисбы ـِيٌّ (ж.р. رُوسِيَّةٌ).', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('سَهْلٌ', 'лёгкий, простой', 'саhлюн', 'adj', 'm', 'س ه ل', 'Женский род: سَهْلَةٌ (دَرْسٌ سَهْلٌ / لُغَةٌ سَهْلَةٌ).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('جَمِيلٌ', 'красивый, прекрасный', 'джамӣлюн', 'adj', 'm', 'ج م ل', 'Женский род: جَمِيلَةٌ.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('الْآنَ', 'сейчас, теперь', 'аль-а̄на', 'particle', 'Неизменяемое наречие времени с фатхой на конце.', 'published') RETURNING id INTO w9;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w4, 'اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَسَهْلَةٌ.', 'Арабский язык красивый и лёгкий.', 'اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَسَهْلَةٌ.', 1),
    (w1, 'هَلْ هٰذَا دَرْسٌ سَهْلٌ؟ نَعَمْ!', 'Это лёгкий урок? Да!', 'هَلْ هٰذَا دَرْسٌ سَهْلٌ؟ {br:160} نَعَمْ!', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les6, w1, true, 'Вопрос «да / нет»', 1),
    (v_les6, w2, true, 'Ответ «да»', 2),
    (v_les6, w3, true, 'Ответ «нет»', 3),
    (v_les6, w4, true, 'اللُّغَةُ الْعَرَبِيَّةُ', 4),
    (v_les6, w5, true, 'عَرَبِيٌّ / عَرَبِيَّةٌ', 5),
    (v_les6, w6, true, 'رُوسِيٌّ / رُوسِيَّةٌ', 6),
    (v_les6, w7, true, 'سَهْلٌ / سَهْلَةٌ', 7),
    (v_les6, w8, true, 'جَمِيلٌ / جَمِيلَةٌ', 8),
    (v_les6, w9, true, 'Обстоятельство «сейчас»', 9);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les6, v_s_gr,
    'Относительное прилагательное ан-нисба (ـِيٌّ / ـِيَّةٌ) и общий вопрос с هَلْ',
    'يَاءُ النِّسْبَةِ وَالِاسْتِفْهَامُ بِـ (هَلْ)',
    '1. **Ан-нисба (النِّسْبَةُ)** образует прилагательные принадлежности к стране, народу, городу или науке путём прибавления ударного окончания **ـِيٌّ** (с шаддой над Йа!) для мужского рода и **ـِيَّةٌ** для женского рода (конечные буквы ـا или ـة исходного слова при этом отбрасываются):\n   - **عَرَبٌ → عَرَبِيٌّ / عَرَبِيَّةٌ**\n   - **إِسْلَامٌ → إِسْلَامِيٌّ / إِسْلَامِيَّةٌ**\n   - **مَدِينَةٌ → مَدَنِيٌّ / مَدَنِيَّةٌ**\n\n2. Чтобы превратить любое повествовательное предложение в вопрос **«да / нет»**, просто поставьте перед ним частицу **هَلْ** (порядок слов менять не нужно!): **طَارِقٌ عَرَبِيٌّ. → هَلْ طَارِقٌ عَرَبِيٌّ؟**',
    '[
      {
        "caption": "Образование форм ан-нисбы в мужском и женском роде",
        "headers": ["Основа", "Мужской род (ـِيٌّ)", "Женский род (ـِيَّةٌ)"],
        "rows": [
          ["عَرَبٌ (арабы)", "عَرَبِيٌّ (арабский / араб)", "عَرَبِيَّةٌ (арабская / арабка)"],
          ["رُوسِيَا (Россия)", "رُوسِيٌّ (российский)", "رُوسِيَّةٌ (российская)"],
          ["أُوزْبَكِسْتَانُ", "أُوزْبَكِيٌّ (узбекский)", "أُوزْبَكِيَّةٌ (узбекская)"],
          ["عِلْمٌ (наука)", "عِلْمِيٌّ (научный)", "عِلْمِيَّةٌ (научная)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "كِتَابِي (моя книга — долгий [ӣ] БЕЗ шадды)", "right": "عَرَبِيٌّ (арабский — удвоенная [иййун] С ШАДДОЙ и танвином)", "note": "Не путайте слитное местоимение «мой» (ـِي) и суффикс относительного прилагательного нисба (ـِيٌّ)!" }
    ]'::jsonb,
    '[
      { "ar": "هَلْ أَنْتَ عَرَبِيٌّ؟ — نَعَمْ، أَنَا عَرَبِيٌّ.", "ru": "Ты араб? — Да, я араб." },
      { "ar": "اللُّغَةُ الْعَرَبِيَّةُ لُغَةٌ جَمِيلَةٌ وَسَهْلَةٌ.", "ru": "Арабский язык — красивый и лёгкий язык." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les6, v_s_ex, 'reading', 'dialog_comprehension', 'Как устаз Мансур характеризует арабский язык в диалоге?', NULL,
      '{"options": ["Он очень красивый и полезный (جَمِيلَةٌ وَمُفِيدَةٌ جِدًّا)", "Он слишком трудный", "На нём говорят только в одном городе", "В нём нет правил"], "correct": 0}'::jsonb,
      'Устаз Мансур говорит: اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَمُفِيدَةٌ جِدًّا.', 1, false, 'published', 1),
    (v_les6, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Почему в сочетании «اللُّغَةُ الْعَرَبِيَّةُ سَهْلَةٌ» прилагательные стоят в женском роде на «ـَة»?', NULL,
      '{"options": ["Потому что слово اللُّغَةُ (язык) в арабском языке женского рода", "Потому что говорит женщина", "Из-за частицы هَلْ", "После артикля все слова женского рода"], "correct": 0}'::jsonb,
      'В русском языке «язык» мужского рода, а в арабском اللُّغَةُ оканчивается на ـة и относится к женскому роду!', 2, false, 'published', 2),
    (v_les6, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Какое окончание отличает относительное прилагательное ан-нисба мужского рода (напр. «арабский»)?', NULL,
      '{"options": ["ـِيٌّ (кясра + Йа с шаддой и танвином)", "ـِي (без шадды)", "ـَةٌ", "ـَانِ"], "correct": 0}'::jsonb,
      'Мужской род ан-нисбы образуется суффиксом ـِيٌّ: عَرَبِيٌّ.', 1, false, 'published', 3),
    (v_les6, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَسَهْلَةٌ.',
      '{"tts_text": "اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَسَهْلَةٌ.", "options": ["اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَسَهْلَةٌ.", "هَلْ أَنْتَ طَالِبٌ عَرَبِيٌّ؟", "طَارِقٌ عَرَبِيٌّ وَيَاسِرٌ رُوسِيٌّ.", "هٰذَا دَرْسٌ جَدِيدٌ."], "correct": 0}'::jsonb,
      'Прозвучало: اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَسَهْلَةٌ.', 1, false, 'published', 4),
    (v_les6, v_s_ex, 'grammar_vocab', 'fill_blank', 'Вставьте частицу общего вопроса: «___ طَارِقٌ عَرَبِيٌّ؟ — نَعَمْ، هُوَ عَرَبِيٌّ.»', '___ طَارِقٌ عَرَبِيٌّ؟ — نَعَمْ، هُوَ عَرَبِيٌّ.',
      '{"options": ["هَلْ", "مَنْ", "أَيْنَ", "كَيْفَ"], "correct": 0}'::jsonb,
      'На ответ с نَعَمْ / لَا указывает вопросительная частица هَلْ.', 1, false, 'published', 5),
    (v_les6, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Арабский язык красивый и полезный»:', NULL,
      '{"target_tokens": ["اللُّغَةُ", "الْعَرَبِيَّةُ", "جَمِيلَةٌ", "وَمُفِيدَةٌ."], "distractors": ["سَهْلٌ", "عَرَبِيٌّ"]}'::jsonb,
      'Все определения и сказуемые согласованы в женском роде со словом اللُّغَةُ.', 2, false, 'published', 6),
    (v_les6, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте слова урока с их переводом:', NULL,
      '{"pairs": [{"left": "لُغَةٌ", "right": "язык"}, {"left": "سَهْلٌ", "right": "лёгкий"}, {"left": "جَمِيلٌ", "right": "красивый"}, {"left": "الْآنَ", "right": "сейчас"}]}'::jsonb,
      'Отлично!', 1, false, 'published', 7),
    (v_les6, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Да, урок лёгкий»', NULL,
      '{"accepted": ["نَعَمْ، الدَّرْسُ سَهْلٌ", "نعم الدرس سهل", "نَعَمْ الدَّرْسُ سَهْلٌ", "نَعَمْ، الدَّرْسُ سَهْلٌ."], "hint_words": ["نَعَمْ،", "الدَّرْسُ", "سَهْلٌ", "لَا،", "سَهْلَةٌ"]}'::jsonb,
      'Слово الدَّرْسُ мужского рода, поэтому сказуемое — سَهْلٌ.', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 7 · Кто чем занимается? (Профессии и согласование прилагательного)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c2, 3,
    'Урок 7 · Кто чем занимается? Профессии и качества',
    'الدَّرْسُ السَّابِعُ: الْمِهَنُ وَالصِّفَاتُ',
    'standard',
    'Ясир, Тарик, Амина и Марьям рассказывают о профессиях своих близких и качествах характера. Согласование существительного и качественного прилагательного (ан-на‘т).',
    18, 'published', 7
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les7;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les7;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les7;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les7;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les7;
  DELETE FROM public.exercises WHERE lesson_id = v_les7;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les7, 'dialog', 'Сцена 1 · Ясир и Тарик о профессиях семьи', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les7, 'dialog', 'Сцена 2 · Амина и Марьям об усердии в деле', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les7, 'vocabulary', 'Словарь урока (9 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les7, 'grammar', 'Согласование существительного и прилагательного (طَبِيبٌ مَاهِرٌ)', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les7, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les7, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les7, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'هَلْ أَنْتَ طَالِبٌ فَقَطْ يَا طَارِقُ، أَمْ مُهَنْدِسٌ؟', 'Ты только студент, Тарик, или инженер?', 'هَلْ {ph:ˈʔan.ta|أَنْتَ} طَالِبٌ فَقَطْ يَا طَارِقُ، أَمْ مُهَنْدِسٌ؟', 1),
    (v_les7, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'أَنَا مُهَنْدِسٌ فِي الْمَدِينَةِ، وَأَبِي تَاجِرٌ أَمِينٌ وَصَادِقٌ.', 'Я инженер в городе, а мой отец — надёжный и правдивый торговец.', '{ph:ˈʔa.na|أَنَا} مُهَنْدِسٌ فِي الْمَدِينَةِ، {br:180} وَأَبِي تَاجِرٌ أَمِينٌ وَصَادِقٌ.', 2),
    (v_les7, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'مَا شَاءَ اللَّهُ! أَبِي طَبِيبٌ مَاهِرٌ، وَأَخِي كَاتِبٌ مُجْتَهِدٌ.', 'Ма шаа Аллах! Мой отец — искусный врач, а мой брат — старательный писатель.', 'مَا شَاءَ اللَّهُ! {br:180} أَبِي طَبِيبٌ مَاهِرٌ، {br:160} وَأَخِي كَاتِبٌ مُجْتَهِدٌ.', 3),

    (v_les7, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'مَا عَمَلُ أُخْتِكِ يَا مَرْيَمُ؟ هَلْ هِيَ مُعَلِّمَةٌ؟', 'Кем работает твоя сестра, Марьям? Она учительница?', 'مَا عَمَلُ أُخْتِكِ يَا مَرْيَمُ؟ {br:180} هَلْ هِيَ مُعَلِّمَةٌ؟', 4),
    (v_les7, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'لَا، أُخْتِي طَبِيبَةٌ مَاهِرَةٌ فِي الْمَدِينَةِ.', 'Нет, моя сестра — умелый врач в городе.', 'لَا، {br:150} أُخْتِي طَبِيبَةٌ مَاهِرَةٌ فِي الْمَدِينَةِ.', 5),
    (v_les7, v_s_d2, v_salma,  'c', 'سَلْمَى', 'f', 'وَأَنْتِ طَالِبَةٌ مُجْتَهِدَةٌ وَأَمِينَةٌ يَا مَرْيَمُ، بَارَكَ اللَّهُ فِيكِ!', 'А ты старательная и добросовестная ученица, Марьям, да благословит тебя Аллах!', 'وَ{ph:ˈʔan.ti|أَنْتِ} طَالِبَةٌ مُجْتَهِدَةٌ وَأَمِينَةٌ يَا مَرْيَمُ، {br:180} بَارَكَ اللَّهُ فِيكِ!', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('طَبِيبٌ', 'врач, доктор', 'тˤабӣбун', 'noun', 'm', 'أَطِبَّاءُ', 'ط ب ب', 'Женский род: طَبِيبَةٌ (врач-женщина).', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مُهَنْدِسٌ', 'инженер', 'муhандисун', 'noun', 'm', 'مُهَنْدِسُونَ', 'ه ن د س', 'Женский род: مُهَنْدِسَةٌ.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('تَاجِرٌ', 'торговец, купец, предприниматель', 'та̄джирун', 'noun', 'm', 'تُجَّارٌ', 'ت ج ر', 'Действительное причастие модели فَاعِلٌ (с долгим Алифом после первой буквы корня).', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('كَاتِبٌ', 'писатель, секретарь, пишущий', 'ка̄тибун', 'noun', 'm', 'كُتَّابٌ', 'ك ت ب', 'Та же модель فَاعِلٌ от глагола كَتَبَ (написал) → كَاتِبٌ (пишущий, писатель)!', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('عَامِلٌ', 'работник, труженик', '‘а̄милюн', 'noun', 'm', 'عُمَّالٌ', 'ع م ل', 'Модель فَاعِلٌ от корня ع-م-ل (труд, дело).', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مَاهِرٌ', 'умелый, искусный, квалифицированный', 'ма̄hирун', 'adj', 'm', 'م ه ر', 'Женский род: مَاهِرَةٌ.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مُجْتَهِدٌ', 'старательный, усердный', 'муджтаhидун', 'adj', 'm', 'مُجْتَهِدُونَ', 'ج ه د', 'Женский род: مُجْتَهِدَةٌ. Восходит к корню ج-ه-د (прилагать усилия).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('أَمِينٌ', 'честный, надёжный, верный доверию', 'амӣнун', 'adj', 'm', 'أُمَنَاءُ', 'أ م ن', 'Женский род: أَمِينَةٌ.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('صَادِقٌ', 'правдивый, искренний', 'са̄дикъун', 'adj', 'm', 'صَادِقُونَ', 'ص د ق', 'Модель فَاعِلٌ от уже знакомого вам корня ص-د-ق!', 'published') RETURNING id INTO w9;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'أَبِي طَبِيبٌ مَاهِرٌ، وَأُخْتِي طَبِيبَةٌ مَاهِرَةٌ.', 'Мой отец — умелый врач, и моя сестра — умелый врач.', 'أَبِي طَبِيبٌ مَاهِرٌ، {br:180} وَأُخْتِي طَبِيبَةٌ مَاهِرَةٌ.', 1),
    (w3, 'التَّاجِرُ الصَّادِقُ أَمِينٌ.', 'Правдивый торговец честен.', 'التَّاجِرُ الصَّادِقُ أَمِينٌ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les7, w1, true, 'طَبِيبٌ / طَبِيبَةٌ', 1),
    (v_les7, w2, true, 'مُهَنْدِسٌ / مُهَنْدِسَةٌ', 2),
    (v_les7, w3, true, 'Модель деятеля فَاعِلٌ', 3),
    (v_les7, w4, true, 'كَتَبَ → كَاتِبٌ', 4),
    (v_les7, w5, true, 'عَمَلٌ → عَامِلٌ', 5),
    (v_les7, w6, true, 'مَاهِرٌ / مَاهِرَةٌ', 6),
    (v_les7, w7, true, 'مُجْتَهِدٌ / مُجْتَهِدَةٌ', 7),
    (v_les7, w8, true, 'أَمِينٌ / أَمِينَةٌ', 8),
    (v_les7, w9, true, 'صَادِقٌ / صَادِقَةٌ', 9);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les7, v_s_gr,
    'Согласованное определение (النَّعْتُ) и словообразовательная модель деятеля فَاعِلٌ',
    'النَّعْتُ وَالْمَنْعُوتُ وَوَزْنُ (فَاعِلٌ)',
    '1. **Порядок и согласование прилагательного**: в арабском языке прилагательное всегда стоит **ПОСЛЕ** определяемого существительного и как зеркало повторяет его по **4 признакам** (род, число, падеж и наличие/отсутствие артикля **الـ**):\n   - **طَبِيبٌ مَاهِرٌ** (*умелый врач* — м.р., без الـ, дамма)\n   - **طَبِيبَةٌ مَاهِرَةٌ** (*умелый врач-женщина* — ж.р., без الـ, дамма)\n   - **فِي مَدِينَةٍ كَبِيرَةٍ** (*в большом городе* — ж.р., без الـ, родительный падеж с кясрой!)\n\n2. **Секрет арабских корней — модель فَاعِلٌ**: вставив долгий Алиф после 1-й буквы корня и кясру под 2-ю букву, вы сами образуете название деятеля почти от любого трёхбуквенного глагола:\n   - **كَتَبَ** (*писал*) → **كَاتِبٌ** (*пишущий, писатель*)\n   - **طَلَبَ** (*искал*) → **طَالِبٌ** (*ищущий знания, студент*)\n   - **عَمِلَ** (*работал*) → **عَامِلٌ** (*работник*)\n   - **صَدَقَ** (*говорил правду*) → **صَادِقٌ** (*правдивый*)!',
    '[
      {
        "caption": "Зеркальное согласование существительного и прилагательного",
        "headers": ["Состояние", "Мужской род", "Женский род"],
        "rows": [
          ["Неопределённое (им. п.)", "طَالِبٌ مُجْتَهِدٌ", "طَالِبَةٌ مُجْتَهِدَةٌ"],
          ["Определённое с الـ (им. п.)", "الطَّالِبُ الْمُجْتَهِدُ", "الطَّالِبَةُ الْمُجْتَهِدَةُ"],
          ["После предлога فِي (род. п.)", "فِي بَلَدٍ جَمِيلٍ", "فِي مَدِينَةٍ جَمِيلَةٍ"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "الطَّالِبُ الْمُجْتَهِدُ (старательный ученик — словосочетание)", "right": "الطَّالِبُ مُجْتَهِدٌ. (Ученик старателен. — предложение)", "note": "Два артикля الـ подряд = определение; первый с الـ, а второй с танвином = подлежащее + сказуемое!" }
    ]'::jsonb,
    '[
      { "ar": "أَبِي تَاجِرٌ صَادِقٌ وَأَمِينٌ.", "ru": "Мой отец — правдивый и честный торговец." },
      { "ar": "مَرْيَمُ طَالِبَةٌ مُجْتَهِدَةٌ.", "ru": "Марьям — старательная ученица." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les7, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу: кем работает Тарик в городе?', NULL,
      '{"options": ["Он инженер (مُهَنْدِسٌ)", "Он врач", "Он писатель", "Он школьный директор"], "correct": 0}'::jsonb,
      'Тарик отвечает Ясиру: أَنَا مُهَنْدِسٌ فِي الْمَدِينَةِ.', 1, false, 'published', 1),
    (v_les7, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Выберите правильный перевод словосочетания «в большом городе» (с учётом предлога فِي и женского рода مَدِينَةٌ):', NULL,
      '{"options": ["فِي مَدِينَةٍ كَبِيرَةٍ", "فِي مَدِينَةٌ كَبِيرَةٌ", "فِي مَدِينَةٍ كَبِيرٍ", "فِي كَبِيرَةٍ مَدِينَةٍ"], "correct": 0}'::jsonb,
      'Существительное стоит первым, после فِي получает танвин кяср (مَدِينَةٍ), а прилагательное женского рода повторяет и род, и падеж: كَبِيرَةٍ!', 2, false, 'published', 2),
    (v_les7, v_s_ex, 'grammar_vocab', 'ar2ru', 'По модели деятеля «فَاعِلٌ» кого означает слово «عَامِلٌ» (от корня ع-م-ل — труд, работа)?', 'عَامِلٌ',
      '{"options": ["работник, труженик", "врач", "учебный класс", "восток"], "correct": 0}'::jsonb,
      'عَمَلٌ — работа, а عَامِلٌ по модели فَاعِلٌ — работающий, труженик.', 1, false, 'published', 3),
    (v_les7, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'أَبِي طَبِيبٌ مَاهِرٌ.',
      '{"tts_text": "أَبِي طَبِيبٌ مَاهِرٌ.", "options": ["أَبِي طَبِيبٌ مَاهِرٌ.", "أُخْتِي طَبِيبَةٌ مَاهِرَةٌ.", "أَخِي كَاتِبٌ مُجْتَهِدٌ.", "أَنَا مُهَنْدِسٌ فِي الْمَدِينَةِ."], "correct": 0}'::jsonb,
      'Прозвучало: أَبِي طَبِيبٌ مَاهِرٌ (Мой отец — умелый врач).', 1, false, 'published', 4),
    (v_les7, v_s_ex, 'grammar_vocab', 'fill_blank', 'Подберите согласованное прилагательное: «مَرْيَمُ طَالِبَةٌ ___.»', 'مَرْيَمُ طَالِبَةٌ ___.',
      '{"options": ["مُجْتَهِدَةٌ", "مُجْتَهِدٌ", "الْمُجْتَهِدَةُ", "مُجْتَهِدٍ"], "correct": 0}'::jsonb,
      'К неопределённому имени женского рода طَالِبَةٌ нужно неопределённое прилагательное женского рода в именительном падеже: مُجْتَهِدَةٌ.', 1, false, 'published', 5),
    (v_les7, v_s_ex, 'speaking', 'compose_sentence', 'Соберите предложение «Мой отец — правдивый и честный торговец»:', NULL,
      '{"target_tokens": ["أَبِي", "تَاجِرٌ", "صَادِقٌ", "وَأَمِينٌ."], "distractors": ["صَادِقَةٌ", "طَبِيبَةٌ"]}'::jsonb,
      'أَبِي تَاجِرٌ صَادِقٌ وَأَمِينٌ.', 2, false, 'published', 6),
    (v_les7, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте профессии и качества с переводом:', NULL,
      '{"pairs": [{"left": "طَبِيبٌ", "right": "врач"}, {"left": "مُهَنْدِسٌ", "right": "инженер"}, {"left": "مَاهِرٌ", "right": "умелый, искусный"}, {"left": "أَمِينٌ", "right": "честный, надёжный"}]}'::jsonb,
      'Замечательно!', 1, false, 'published', 7),
    (v_les7, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Умелый врач» (муж. род, неопределённо)', NULL,
      '{"accepted": ["طَبِيبٌ مَاهِرٌ", "طبيب ماهر"], "hint_words": ["طَبِيبٌ", "مَاهِرٌ", "مَاهِرَةٌ", "طَبِيبَةٌ"]}'::jsonb,
      'В арабском сначала идёт существительное طَبِيبٌ, затем прилагательное مَاهِرٌ.', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 8 · Чтение и практикум Главы 2 (Коран 49:13 — «чтобы вы узнавали друг друга»)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c2, 4,
    'Урок 8 · Ученики из разных краёв за одной партой (Обобщение Главы 2)',
    'الدَّرْسُ الثَّامِنُ: طُلَّابٌ مِنْ بُلْدَانٍ شَتَّى وَآيَةُ التَّعَارُفِ',
    'standard',
    'Связный текст о братстве студентов из разных стран и городов, языковой разбор аята 49:13 суры «Аль-Худжурат» (корень ع-ر-ف — تَعَارُف) и письменный практикум Главы 2.',
    20, 'draft', 8
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'draft'
  RETURNING id INTO v_les8;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les8;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les8;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les8;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les8;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les8;
  DELETE FROM public.exercises WHERE lesson_id = v_les8;

  -- Проверенный по Shamela (aya_id=4625) аят Корана 49:13
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000108',
    'quran',
    'Мудрость разнообразия народов и критерий почёта перед Аллахом',
    'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُمْ مِنْ ذَكَرٍ وَأُنْثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِنْدَ اللَّهِ أَتْقَاكُمْ ۚ إِنَّ اللَّهَ عَلِيمٌ خَبِيرٌ',
    'О люди! Воистину, Мы создали вас из мужчины и женщины и сделали вас народами и племенами, чтобы вы узнавали друг друга. Воистину, самый почтенный перед Аллахом среди вас — наиболее богобоязненный. Воистину, Аллах — Знающий, Ведающий.',
    49, 'الْحُجُرَات', 'Аль-Худжурат (Комнаты)', 13, 13,
    'shamela', 'quran:49:13 (aya_id=4625)',
    true, 'verified', now(),
    'Текст сверен по мусхафу Хафс (Shamela aya_id=4625). Озвучка — живое чтение шейха Махмуда Халиля аль-Хусари. Аят утверждает важнейший принцип акыды и исламской этики: превосходство людей перед Аллахом определяется только богобоязненностью (ат-таква), а не национальностью.'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, verification_status = 'verified'
  RETURNING id INTO v_src_hujurat;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_hujurat, v_les8, 'lesson', v_les8);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les8, 'dialog', 'Текст для чтения · Ученики из разных краёв', 'نَصُّ الْقِرَاءَةِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les8, 'vocabulary', 'Словарь урока (7 новых слов)', 'الْمُفْرَدَاتُ', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les8, 'grammar', 'Лексика аята 49:13 и свод правил Главы 2', 'لُغَةُ الْآيَةِ وَمُرَاجَعَةُ الْفَصْلِ', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les8, 'exercises', 'Практикум чтения, аудирования и письма', 'التَّدْرِيبَاتُ', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les8, 'final_check', 'Итоговая проверка Главы 2', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les8, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'فِي مَرْكَزِنَا طُلَّابٌ مُجْتَهِدُونَ مِنَ الشَّرْقِ وَمِنَ الْغَرْبِ.', 'В нашем центре учатся старательные студенты с востока и с запада.', 'فِي مَرْكَزِنَا طُلَّابٌ مُجْتَهِدُونَ مِنَ الشَّرْقِ وَمِنَ الْغَرْبِ.', 1),
    (v_les8, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'يَاسِرٌ طَالِبٌ رُوسِيٌّ مِنْ مَدِينَةٍ كَبِيرَةٍ، وَأَبُوهُ طَبِيبٌ مَاهِرٌ.', 'Ясир — российский студент из большого города, а его отец — искусный врач.', 'يَاسِرٌ طَالِبٌ رُوسِيٌّ مِنْ مَدِينَةٍ كَبِيرَةٍ، {br:180} وَأَبُوهُ طَبِيبٌ مَاهِرٌ.', 2),
    (v_les8, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'وَطَارِقٌ مُهَنْدِسٌ عَرَبِيٌّ مِنَ الْمَدِينَةِ الْمُنَوَّرَةِ، وَهُوَ صَدِيقٌ أَمِينٌ.', 'А Тарик — арабский инженер из Лучезарной Медины, и он надёжный друг.', 'وَطَارِقٌ مُهَنْدِسٌ عَرَبِيٌّ مِنَ الْمَدِينَةِ الْمُنَوَّرَةِ، {br:180} وَهُوَ صَدِيقٌ أَمِينٌ.', 3),
    (v_les8, v_s_d1, v_salma,  'b', 'سَلْمَى',  'f', 'وَفِي فَصْلِ الطَّالِبَاتِ آمِنَةُ وَمَرْيَمُ. مَرْيَمُ مِنْ قَرْيَةٍ جَمِيلَةٍ، وَهِيَ طَالِبَةٌ مُجْتَهِدَةٌ.', 'А в женском классе — Амина и Марьям. Марьям из красивого села, и она усердная ученица.', 'وَفِي فَصْلِ الطَّالِبَاتِ آمِنَةُ وَمَرْيَمُ. {br:180} مَرْيَمُ مِنْ قَرْيَةٍ جَمِيلَةٍ، وَهِيَ طَالِبَةٌ مُجْتَهِدَةٌ.', 4),
    (v_les8, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'اللُّغَةُ الْعَرَبِيَّةُ تَجْمَعُنَا لِلتَّعَارُفِ وَالْأُخُوَّةِ، وَأَكْرَمُ النَّاسِ عِنْدَ اللَّهِ أَتْقَاهُمْ.', 'Арабский язык объединяет нас для взаимного знакомства и братства, а самый почтенный из людей перед Аллахом — наиболее богобоязненный из них.', 'اللُّغَةُ الْعَرَبِيَّةُ تَجْمَعُنَا لِلتَّعَارُفِ وَالْأُخُوَّةِ، {br:200} وَأَكْرَمُ النَّاسِ عِنْدَ اللَّهِ أَتْقَاهُمْ.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('تَعَارُفٌ', 'взаимное знакомство, узнавание друг друга', 'та‘а̄руфун', 'noun', 'm', 'ع ر ف', 'Ключевое кораническое слово из аята 49:13 (لِتَعَارَفُوا — чтобы вы узнавали друг друга).', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('النَّاسُ', 'люди, человечество', 'ан-на̄су', 'noun', 'm', 'أ ن س', 'ن — солнечная буква: артикль читается [ан-на̄су].', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('شَعْبٌ', 'народ', 'ша‘бун', 'noun', 'm', 'شُعُوبٌ', 'ش ع ب', 'В аяте 49:13 стоит во множественном числе: شُعُوبًا (народами).', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('كَرِيمٌ', 'щедрый, благородный, почтенный', 'карӣмун', 'adj', 'm', 'كِرَامٌ', 'ك ر م', 'В аяте 49:13 превосходная степень أَكْرَمُكُمْ — самый почтенный из вас.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('تَقْوَى', 'богобоязненность, благочестие', 'такъўа̄', 'noun', 'f', 'و ق ي', 'Оканчивается на алиф максуру (ى). В аяте 49:13: أَتْقَاكُمْ — самый богобоязненный из вас.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('عَلِيمٌ', 'Всезнающий, глубоко знающий', '‘алӣмун', 'adj', 'm', 'ع ل م', 'Интенсивная модель فَعِيلٌ от знакомого вам корня ع-ل-م (знание)!', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('خَبِيرٌ', 'Всеведающий, сведущий в тонкостях', 'хабӣрун', 'adj', 'm', 'خ ب ر', 'Модель فَعِيلٌ от корня خ-ب-ر (ср. слово خَبَرٌ — весть).', 'published') RETURNING id INTO w7;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'هٰذَا دَرْسُ التَّعَارُفِ بِاللُّغَةِ الْعَرَبِيَّةِ.', 'Это урок знакомства на арабском языке.', 'هٰذَا دَرْسُ التَّعَارُفِ بِاللُّغَةِ الْعَرَبِيَّةِ.', 1),
    (w4, 'طَارِقٌ صَدِيقٌ كَرِيمٌ وَصَادِقٌ.', 'Тарик — щедрый и правдивый друг.', 'طَارِقٌ صَدِيقٌ كَرِيمٌ وَصَادِقٌ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les8, w1, true, 'لِتَعَارَفُوا — чтобы узнавать друг друга', 1),
    (v_les8, w2, true, 'يَا أَيُّهَا النَّاسُ — О люди!', 2),
    (v_les8, w3, true, 'شَعْبٌ / شُعُوبٌ — народ, народы', 3),
    (v_les8, w4, true, 'أَكْرَمُكُمْ — самый почтенный из вас', 4),
    (v_les8, w5, true, 'أَتْقَاكُمْ — самый богобоязненный', 5),
    (v_les8, w6, true, 'Корень ع ل م (модель فَعِيلٌ)', 6),
    (v_les8, w7, true, 'Корень خ ب ر (модель فَعِيلٌ)', 7);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les8, v_s_gr,
    'Как работают корни в аяте 49:13 и итоги Главы 2',
    'عَائِلَاتُ الْجُذُورِ فِي الْآيَةِ الْكَرِيمَةِ',
    'Взгляните на концовку аята суры «Аль-Худжурат» (49:13): **﴿إِنَّ اللَّهَ عَلِيمٌ خَبِيرٌ﴾**.\n\nВы уже знаете оба этих корня по прошлым урокам!\n- Корень **ع - ل - م**: **عِلْمٌ** (*знание*) → **عَلَّمَ** (*обучил*) → **مُعَلِّمٌ** (*учитель*) → **عَلِيمٌ** (*Всезнающий — модель полноты качества فَعِيلٌ*).\n- Корень **خ - ب - ر**: **خَبَرٌ** (*весть*) → **خَبِيرٌ** (*Всеведающий, знающий скрытые подробности*).\n\nВ Главе 2 вы также освоили **родительный падеж с кясрой после предлогов مِنْ и فِي**, образование относительных прилагательных **ан-нисба (ـِيٌّ / ـِيَّةٌ)** и **согласование прилагательного с существительным**.',
    '[
      {
        "caption": "Однокоренные семьи слов, которые вы уже знаете",
        "headers": ["Корень", "Базовое имя", "Деятель / учитель", "Интенсивная форма (فَعِيلٌ)"],
        "rows": [
          ["ع - ل - م", "عِلْمٌ (знание)", "مُعَلِّمٌ (учитель)", "عَلِيمٌ (Всезнающий)"],
          ["خ - ب - ر", "خَبَرٌ (весть)", "—", "خَبِيرٌ (Всеведающий, эксперт)"],
          ["ص - د - ق", "صَدَقَةٌ (милостыня)", "صَادِقٌ (правдивый)", "صَدِيقٌ (верный друг)"],
          ["ك - ر - م", "كَرَمٌ (щедрость)", "أَكْرَمُ (почтеннейший)", "كَرِيمٌ (щедрый, благородный)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "مِنْ مَدِينَةٍ كَبِيرَةٍ (из большого города)", "right": "هٰذِهِ مَدِينَةٌ كَبِيرَةٌ. (Это большой город.)", "note": "Предлог مِنْ перевёл и существительное, и его прилагательное из даммы (ـٌ) в кясру (ـٍ)!" }
    ]'::jsonb,
    '[
      { "ar": "يَاسِرٌ طَالِبٌ رُوسِيٌّ مِنْ مَدِينَةٍ كَبِيرَةٍ.", "ru": "Ясир — российский студент из большого города." },
      { "ar": "طَارِقٌ مُهَنْدِسٌ عَرَبِيٌّ أَمِينٌ.", "ru": "Тарик — надёжный арабский инженер." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les8, v_s_ex, 'reading', 'reading_comprehension', 'Прочитайте предложение из текста и ответьте, кто по профессии отец Ясира:', 'يَاسِرٌ طَالِبٌ رُوسِيٌّ مِنْ مَدِينَةٍ كَبِيرَةٍ، وَأَبُوهُ طَبِيبٌ مَاهِرٌ.',
      '{"passage_ru": "", "options": ["Искусный врач (طَبِيبٌ مَاهِرٌ)", "Арабский инженер", "Торговец в деревне", "Преподаватель центра"], "correct": 0}'::jsonb,
      'В тексте сказано: وَأَبُوهُ طَبِيبٌ مَاهِرٌ.', 1, false, 'published', 1),
    (v_les8, v_s_ex, 'reading', 'reading_comprehension', 'Какова, согласно аяту 49:13, цель того, что Всевышний создал людей разными народами и племенами?', NULL,
      '{"options": ["Чтобы люди узнавали друг друга (لِتَعَارَفُوا), а почёт определяется богобоязненностью", "Чтобы народы не общались между собой", "Чтобы говорили только на одном диалекте", "Чтобы жили только в больших городах"], "correct": 0}'::jsonb,
      'В аяте сказано: وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِنْدَ اللَّهِ أَتْقَاكُمْ.', 1, false, 'published', 2),
    (v_les8, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу из текста и выберите её точную запись:', 'طَارِقٌ مُهَنْدِسٌ عَرَبِيٌّ مِنَ الْمَدِينَةِ الْمُنَوَّرَةِ.',
      '{"tts_text": "طَارِقٌ مُهَنْدِسٌ عَرَبِيٌّ مِنَ الْمَدِينَةِ الْمُنَوَّرَةِ.", "options": ["طَارِقٌ مُهَنْدِسٌ عَرَبِيٌّ مِنَ الْمَدِينَةِ الْمُنَوَّرَةِ.", "يَاسِرٌ طَالِبٌ رُوسِيٌّ مِنْ مَدِينَةٍ كَبِيرَةٍ.", "مَرْيَمُ مِنْ قَرْيَةٍ جَمِيلَةٍ.", "اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَسَهْلَةٌ."], "correct": 0}'::jsonb,
      'Прозвучало описание Тарика из Лучезарной Медины.', 1, false, 'published', 3),
    (v_les8, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Выберите грамматически безупречное предложение:', NULL,
      '{"options": ["مَرْيَمُ مِنْ قَرْيَةٍ جَمِيلَةٍ.", "مَرْيَمُ مِنْ قَرْيَةٌ جَمِيلَةٌ.", "مَرْيَمُ مِنْ قَرْيَةٍ جَمِيلٍ.", "مَرْيَمُ فِي قَرْيَةٌ جَمِيلَةٍ."], "correct": 0}'::jsonb,
      'После предлога مِنْ и существительное ж.р. قَرْيَةٍ, и прилагательное ж.р. جَمِيلَةٍ стоят в родительном падеже с танвином кяср.', 2, false, 'published', 4),
    (v_les8, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Тарик — щедрый и правдивый друг»:', NULL,
      '{"target_tokens": ["طَارِقٌ", "صَدِيقٌ", "كَرِيمٌ", "وَصَادِقٌ."], "distractors": ["كَرِيمَةٌ", "قَرْيَةٍ"]}'::jsonb,
      'طَارِقٌ صَدِيقٌ كَرِيمٌ وَصَادِقٌ.', 2, false, 'published', 5),
    (v_les8, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте кораническую лексику урока с переводом:', NULL,
      '{"pairs": [{"left": "تَعَارُفٌ", "right": "взаимное знакомство"}, {"left": "النَّاسُ", "right": "люди"}, {"left": "تَقْوَى", "right": "богобоязненность"}, {"left": "عَلِيمٌ", "right": "Всезнающий"}]}'::jsonb,
      'Отлично!', 1, false, 'published', 6),
    (v_les8, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Из красивой деревни»', NULL,
      '{"accepted": ["مِنْ قَرْيَةٍ جَمِيلَةٍ", "من قرية جميلة"], "hint_words": ["مِنْ", "قَرْيَةٍ", "جَمِيلَةٍ", "مَدِينَةٍ", "جَمِيلٍ"]}'::jsonb,
      'مِنْ قَرْيَةٍ جَمِيلَةٍ.', 2, false, 'published', 7),
    (v_les8, v_s_ex, 'writing', 'writing_prompt', 'Письменная анкета: напишите 2–3 предложения по-арабски — откуда вы (أَنَا مِنْ ...) и какой язык изучаете или какая у вас/близких профессия:', NULL,
      '{"min_words": 4, "required_any": ["من", "في", "لغة", "اللغة", "طالب", "طالبة", "مهندس", "طبيب", "تاجر"], "sample_answer": "أَنَا مِنْ مَدِينَةٍ جَمِيلَةٍ. أَنَا طَالِبٌ مُجْتَهِدٌ فِي مَرْكَزِ اللُّغَةِ الْعَرَبِيَّةِ.", "hint_words": ["أَنَا", "مِنْ", "مَدِينَةٍ", "قَرْيَةٍ", "جَمِيلَةٍ.", "طَالِبٌ", "طَالِبَةٌ", "مُجْتَهِدٌ", "فِي", "مَرْكَزِ", "اللُّغَةِ", "الْعَرَبِيَّةِ."]}'::jsonb,
      'Ма шаа Аллах! Вы уже умеете рассказать по-арабски, кто вы и откуда родом.', 2, false, 'published', 8);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les8;

  -- Экзамен после Главы 2 Уровня 1
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000112',
    'chapter', v_l1, v_m11, v_c2,
    'Экзамен после Главы 2 · Страны, языки и профессии',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, chapter_id = EXCLUDED.chapter_id, status = 'published';

END $$;
