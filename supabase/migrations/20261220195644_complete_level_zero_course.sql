-- ============================================================================
-- ARABIC ROOM — Этап 8 (Часть 1): Полный курс Уровня 0 «Арабская письменность»
-- Модули 0.1–0.4 · Уроки 1–8 · Все 28 букв алфавита + 17 обязательных тем п. 3.2 ТЗ:
-- 4 позиции букв, фатха, кясра, дамма, сукун, шадда, танвин, долгие гласные (мадд),
-- та-марбута, хамза, лигатура лям-алиф, лунные и солнечные буквы, чтение слов,
-- чтение предложений, интерактивные прописи и аудиодиктанты.
-- ============================================================================

DO $$
DECLARE
  v_l0 integer;
  v_mansur integer;
  v_yasir integer;

  -- Модули Уровня 0
  v_m01 integer;
  v_m02 integer;
  v_m03 integer;
  v_m04 integer;

  -- Главы
  v_c01_2 integer;
  v_c02_1 integer;
  v_c02_2 integer;
  v_c03_1 integer;
  v_c03_2 integer;
  v_c04_1 integer;
  v_c04_2 integer;

  -- Уроки 2..8
  v_les2 integer;
  v_les3 integer;
  v_les4 integer;
  v_les5 integer;
  v_les6 integer;
  v_les7 integer;
  v_les8 integer;

  -- Временные ID секций и слов
  v_sec_main integer;
  v_sec_voc integer;
  v_sec_gram integer;
  v_sec_ex integer;
  v_sec_chk integer;

  v_w1 integer;
  v_w2 integer;
  v_w3 integer;
  v_w4 integer;
  v_w5 integer;
BEGIN
  SELECT id INTO v_l0 FROM public.levels WHERE number = 0;
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';

  -- Обновляем описание Уровня 0 и Модуля 0.1
  SELECT id INTO v_m01 FROM public.modules WHERE level_id = v_l0 AND number = 1;

  -- ==========================================================================
  -- МОДУЛЬ 0.1 · ГЛАВА 2 · УРОК 2: Буквы د ذ ر ز ن م и знак сукун (ـْ)
  -- ==========================================================================
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m01, 2,
    'Глава 2 · Буквы-остановки د ذ ر ز, сонорные ن م и сукун',
    'الْفَصْلُ الثَّانِي: حُرُوفُ (د ذ ر ز ن م) وَالسُّكُونُ',
    'Несоединяющиеся слева буквы и закрытый слог с сукуном',
    'published', 2
  )
  ON CONFLICT (module_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_c01_2;

  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c01_2, 1,
    'Урок 2 · Буквы Даль, Заль, Ра, Зай, Нун, Мим и сукун',
    'الدَّرْسُ الثَّانِي: د · ذ · ر · ز · ن · م وَالسُّكُونُ',
    'alphabet',
    'Буквы, не подающие руку влево (د ذ ر ز), связующие сонорные буквы ن и م, знак отсутствия гласной сукун (ـْ) и чтение закрытых слогов.',
    15, 'published', 2
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les2;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les2;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les2;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les2;
  DELETE FROM public.exercises WHERE lesson_id = v_les2;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, config, sort)
  VALUES (
    v_les2, 'alphabet', 'Буквы урока, формы и пропись', 'الْحُرُوفُ وَأَشْكَالُهَا',
    '{
      "letters": [
        {
          "char": "د",
          "name_ru": "Даль",
          "name_ar": "دَالٌ",
          "sound": "Звонкий зубной [д]",
          "connects_left": false,
          "forms": { "isolated": "د", "initial": "د", "medial": "ـد", "final": "ـد" },
          "syllables": ["دَ", "دِ", "دُ"],
          "tip": "Уголок сидит строго на строке. Справа соединяется (ـد), слева руку не подаёт."
        },
        {
          "char": "ذ",
          "name_ru": "Заль",
          "name_ar": "ذَالٌ",
          "sound": "Межзубный звонкий [з] (кончик языка между зубами)",
          "connects_left": false,
          "forms": { "isolated": "ذ", "initial": "ذ", "medial": "ـذ", "final": "ـذ" },
          "syllables": ["ذَ", "ذِ", "ذُ"],
          "tip": "Близнец буквы Даль с одной точкой сверху. Слева не соединяется."
        },
        {
          "char": "ر",
          "name_ru": "Ра",
          "name_ar": "رَاءٌ",
          "sound": "Чёткий раскатистый [р]",
          "connects_left": false,
          "forms": { "isolated": "ر", "initial": "ر", "medial": "ـر", "final": "ـر" },
          "syllables": ["رَ", "رِ", "رُ"],
          "tip": "Плавный серп уходит под строку. Слева со следующей буквой не соединяется."
        },
        {
          "char": "ز",
          "name_ru": "Зай",
          "name_ar": "زَايٌ",
          "sound": "Обычный звонкий свистящий [з]",
          "connects_left": false,
          "forms": { "isolated": "ز", "initial": "ز", "medial": "ـز", "final": "ـز" },
          "syllables": ["زَ", "زِ", "زُ"],
          "tip": "Форма буквы Ра с одной точкой сверху. В отличие от ذ кончик языка за зубами."
        },
        {
          "char": "ن",
          "name_ru": "Нун",
          "name_ar": "نُونٌ",
          "sound": "Носовой [н]",
          "connects_left": true,
          "forms": { "isolated": "ن", "initial": "نـ", "medial": "ـنـ", "final": "ـن" },
          "syllables": ["نَ", "نِ", "نُ"],
          "tip": "В начале и середине похожа на Ба, но точка ОДНА СВЕРХУ (نـ); на конце — глубокая чаша под строкой."
        },
        {
          "char": "م",
          "name_ru": "Мим",
          "name_ar": "مِيمٌ",
          "sound": "Губной [м]",
          "connects_left": true,
          "forms": { "isolated": "م", "initial": "مـ", "medial": "ـمـ", "final": "ـم" },
          "syllables": ["مَ", "مِ", "مُ"],
          "tip": "Аккуратное колечко на строке (مـ / ـمـ); на конце слова хвостик опускается вниз (ـم)."
        }
      ],
      "harakat": [
        { "mark": "ـْ", "sample": "بِنْ", "name": "Сукун", "desc": "Маленький кружок НАД буквой — отсутствие гласной. Буква читается слитно с предыдущим слогом: بِ + نْ = بِنْ [бин]." }
      ]
    }'::jsonb,
    1
  ) RETURNING id INTO v_sec_main;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les2, 'vocabulary', 'Слова для чтения', 'كَلِمَاتٌ لِلْقِرَاءَةِ', 2) RETURNING id INTO v_sec_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les2, 'grammar', 'Буквы-остановки и сукун', 'قَوَاعِدُ الْقِرَاءَةِ', 3) RETURNING id INTO v_sec_gram;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les2, 'exercises', 'Тренажёр и диктант', 'تَدْرِيبَاتٌ', 4) RETURNING id INTO v_sec_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les2, 'final_check', 'Итоговая проверка', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_sec_chk;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('دَرَسَ', 'учился, изучал', 'дараса', 'verb', 'د ر س', 'Буквы د и ر не соединяются слева, поэтому все три буквы стоят раздельно.', 'published') RETURNING id INTO v_w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status)
  VALUES ('بَدْرٌ', 'полная луна', 'бадрун', 'noun', 'm', 'ب د ر', 'Буква د с сукуном (دْ) закрывает первый слог: بَدْ-رٌ.', 'published') RETURNING id INTO v_w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status)
  VALUES ('زَمَنٌ', 'время, эпоха', 'заманун', 'noun', 'm', 'ز م ن', 'После ز разрыв, а مـ и ـن соединяются в связку مَنٌ.', 'published') RETURNING id INTO v_w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status)
  VALUES ('بِنْتٌ', 'дочь, девочка', 'бинтун', 'noun', 'f', 'ب ن ت', 'Три зубца подряд: بـ (1 точка снизу) + ـنْـ (1 сверху с сукуном) + ـتٌ (2 сверху).', 'published') RETURNING id INTO v_w4;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les2, v_w1, true, 'Разрыв соединения после د и ر', 1),
    (v_les2, v_w2, true, 'Закрытый слог с сукуном بَدْ', 2),
    (v_les2, v_w3, true, 'Связка букв م и ن', 3),
    (v_les2, v_w4, true, 'Различение зубцов بـ / ـنـ / ـت', 4);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les2, v_sec_gram,
    'Буквы-остановки и чтение закрытого слога с сукуном (ـْ)',
    'الْحُرُوفُ غَيْرُ الْمُتَّصِلَةِ بَعْدَهَا وَالسُّكُونُ',
    'В арабском алфавите всего **6 букв**, которые принимают соединение справа, но **никогда не подают руку влево**: **ا · د · ذ · ر · ز · و**. Следующая за ними буква внутри того же слова пишется в начальной форме.\n\nЗнак **сукун (ـْ)** показывает, что после согласной нет гласного звука: мы примыкаем её к предыдущему гласному в один закрытый слог (**بَدْ**, **بِنْ**). Слово в арабском языке никогда не начинается с сукуна.',
    '[
      {
        "caption": "Сравнение зубцов с точками в начале и середине слова",
        "headers": ["Буква", "Точки", "В начале", "В середине", "В конце"],
        "rows": [
          ["Ба (ب)", "1 точка СНИЗУ", "بـ", "ـبـ", "ـب"],
          ["Нун (ن)", "1 точка СВЕРХУ", "نـ", "ـنـ", "ـن"],
          ["Та (ت)", "2 точки СВЕРХУ", "تـ", "ـتـ", "ـت"],
          ["Са (ث)", "3 точки СВЕРХУ", "ثـ", "ـثـ", "ـث"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "ذَ [за межзубный]", "right": "زَ [за свистящий]", "note": "В букве Заль (ذ) кончик языка касается края верхних зубов, а в Зай (ز) звучит обычный русский [з]." }
    ]'::jsonb,
    '[
      { "ar": "بِ + نْ + تٌ = بِنْتٌ", "ru": "бин + тун = бинтун (дочь, девочка)" },
      { "ar": "بَ + دْ + رٌ = بَدْرٌ", "ru": "бад + рун = бадрун (полная луна)" }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les2, v_sec_ex, 'reading', 'letter_forms', 'Какая из этих букв соединяется со следующей буквой СЛЕВА?', NULL,
      '{"options": ["ن (Нун)", "د (Даль)", "ر (Ра)", "ز (Зай)"], "correct": 0}'::jsonb,
      'Буквы د, ر, ز входят в шестёрку букв-остановок, а Нун (نـ) свободно соединяется с обеих сторон.', 1, false, 'published', 1),
    (v_les2, v_sec_ex, 'reading', 'harakat_drill', 'Что обозначает кружок сукун (ـْ) над буквой, например в слоге «بَدْ»?', 'بَدْ',
      '{"options": ["Отсутствие гласного звука после согласной", "Удвоение согласной", "Долгий звук [у]", "Краткий звук [и]"], "correct": 0}'::jsonb,
      'Сукун (ـْ) означает, что согласная произносится без гласной, закрывая слог: [бад].', 1, false, 'published', 2),
    (v_les2, v_sec_ex, 'listening', 'listen_pick', 'Прослушайте слово и выберите верную запись:', 'بِنْتٌ',
      '{"tts_text": "بِنْتٌ", "options": ["بِنْتٌ", "بَيْتٌ", "بَدْرٌ", "تِينٌ"], "correct": 0}'::jsonb,
      'Звучит слово بِنْتٌ (бинтун — девочка, дочь): кясра под Ба, сукун над Нун и танвин над Та.', 1, false, 'published', 3),
    (v_les2, v_sec_ex, 'grammar_vocab', 'matching', 'Соедините арабские слова с их переводом:', NULL,
      '{"pairs": [{"left": "بَدْرٌ", "right": "полная луна"}, {"left": "زَمَنٌ", "right": "время"}, {"left": "بِنْتٌ", "right": "дочь, девочка"}, {"left": "بابٌ", "right": "дверь"}]}'::jsonb,
      'Обратите внимание на сукун в словах بَدْرٌ и بِنْتٌ.', 1, false, 'published', 4),
    (v_les2, v_sec_ex, 'grammar_vocab', 'ar2ru', 'Что означает слово «زَمَنٌ»?', 'زَمَنٌ',
      '{"options": ["время, эпоха", "полная луна", "отец", "дверь"], "correct": 0}'::jsonb,
      'زَمَنٌ (заманун) — время.', 1, false, 'published', 5),
    (v_les2, v_sec_ex, 'writing', 'dictation', 'Прослушайте слово «заманун» (время) и соберите его из слогов:', 'زَمَنٌ',
      '{"tts_text": "زَمَنٌ", "accepted": ["زَمَنٌ", "زمن"], "tiles": ["زَ", "مَ", "نٌ", "بَ", "رٌ"]}'::jsonb,
      'زَ + مَ + نٌ = زَمَنٌ (после ز соединение прерывается, а مـ и ـن соединяются).', 2, false, 'published', 6),
    (v_les2, v_sec_ex, 'speaking', 'pronunciation_repeat', 'Прослушайте и чётко прочитайте вслух слова с сукуном:', 'بَدْرٌ · بِنْتٌ',
      '{"target_ru": "бадрун · бинтун"}'::jsonb,
      'Не добавляйте лишний гласный призвук после согласной с сукуном.', 1, false, 'published', 7);

  -- ==========================================================================
  -- МОДУЛЬ 0.2 · Гортанные, зубчатые и эмфатические буквы (Уроки 3–4)
  -- ==========================================================================
  INSERT INTO public.modules (level_id, number, title, title_ar, description, objectives, status, sort)
  VALUES (
    v_l0, 2,
    'Модуль 0.2 · Зубчатые, гортанные и твёрдые буквы',
    'الْوَحْدَةُ الثَّانِيَةُ: حُرُوفُ الْحَلْقِ وَالْإِطْبَاقِ',
    'Буквы س ش ف ق, семейство ج ح خ, глубокие гортанные ع غ и четыре эмфатические (твёрдые) согласные ص ض ط ظ.',
    '["Различать гортанные звуки ح خ ع غ", "Соединять семейство ج ح خ ступенькой", "Чётко разделять мягкие и твёрдые пары س/ص, ت/ط, د/ض, ذ/ظ"]'::jsonb,
    'published', 2
  )
  ON CONFLICT (level_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_m02;

  -- Глава 1 Модуля 0.2 · Урок 3: س ش ف ق ج ح خ
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m02, 1,
    'Глава 1 · Зубчатые س ش, губные ف ق и семейство ج ح خ',
    'الْفَصْلُ الأَوَّلُ: حُرُوفُ (س ش ف ق ج ح خ)',
    'Зубчатые и первые гортанные буквы',
    'published', 1
  )
  ON CONFLICT (module_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_c02_1;

  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c02_1, 1,
    'Урок 3 · Буквы Син, Шин, Фа, Каф и Джим, Ха, Ха',
    'الدَّرْسُ الثَّالِثُ: س · ش · ف · ق · ج · ح · خ',
    'alphabet',
    'Три зубчика у букв Син и Шин, петли Фа и глубокой Каф, а также семейство Джим, чистой гортанной Ха (ح) и хриплой Ха (خ).',
    16, 'published', 3
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les3;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les3;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les3;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les3;
  DELETE FROM public.exercises WHERE lesson_id = v_les3;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, config, sort)
  VALUES (
    v_les3, 'alphabet', 'Буквы урока, формы и пропись', 'الْحُرُوفُ وَأَشْكَالُهَا',
    '{
      "letters": [
        {
          "char": "س",
          "name_ru": "Син",
          "name_ar": "سِينٌ",
          "sound": "Мягкий свистящий [с]",
          "connects_left": true,
          "forms": { "isolated": "س", "initial": "سـ", "medial": "ـسـ", "final": "ـس" },
          "syllables": ["سَ", "سِ", "سُ"],
          "tip": "Три мелких зубчика на строке; в начале и середине большая чаша отбрасывается (سـ / ـسـ)."
        },
        {
          "char": "ش",
          "name_ru": "Шин",
          "name_ar": "شِينٌ",
          "sound": "Мягкий шипящий [ш]",
          "connects_left": true,
          "forms": { "isolated": "ش", "initial": "شـ", "medial": "ـشـ", "final": "ـش" },
          "syllables": ["شَ", "شِ", "شُ"],
          "tip": "Та же форма, что у Син, но с ТРЕМЯ точками треугольником над зубчиками."
        },
        {
          "char": "ف",
          "name_ru": "Фа",
          "name_ar": "فَاءٌ",
          "sound": "Губно-зубной [ф]",
          "connects_left": true,
          "forms": { "isolated": "ف", "initial": "فـ", "medial": "ـفـ", "final": "ـف" },
          "syllables": ["فَ", "فِ", "فُ"],
          "tip": "Петелька с ОДНОЙ точкой сверху и плоской лодочкой на строке."
        },
        {
          "char": "ق",
          "name_ru": "Каф (глубокая)",
          "name_ar": "قَافٌ",
          "sound": "Глубокий язычковый [къ]",
          "connects_left": true,
          "forms": { "isolated": "ق", "initial": "قـ", "medial": "ـقـ", "final": "ـق" },
          "syllables": ["قَ", "قِ", "قُ"],
          "tip": "ДВЕ точки сверху и более глубокая округлая чаша на конце (ـق). Произносится задней частью языка у язычка."
        },
        {
          "char": "ج",
          "name_ru": "Джим",
          "name_ar": "جِيمٌ",
          "sound": "Звонкий слитный [дж]",
          "connects_left": true,
          "forms": { "isolated": "ج", "initial": "جـ", "medial": "ـجـ", "final": "ـج" },
          "syllables": ["جَ", "جِ", "جُ"],
          "tip": "Волна над строкой и ОДНА точка снизу (внутри чаши). В начале и середине хвост убирается (جـ / ـجـ)."
        },
        {
          "char": "ح",
          "name_ru": "Ха (чистая)",
          "name_ar": "حَاءٌ",
          "sound": "Чистый гортанный выдох [х̣] без хрипа",
          "connects_left": true,
          "forms": { "isolated": "ح", "initial": "حـ", "medial": "ـحـ", "final": "ـح" },
          "syllables": ["حَ", "حِ", "حُ"],
          "tip": "БЕЗ ТОЧЕК! Похож на тёплый выдох из середины горла, когда греют ладони на морозе."
        },
        {
          "char": "خ",
          "name_ru": "Ха (хриплая)",
          "name_ar": "خَاءٌ",
          "sound": "Шумный велярный [х] (близок к русскому «х»)",
          "connects_left": true,
          "forms": { "isolated": "خ", "initial": "خـ", "medial": "ـخـ", "final": "ـخ" },
          "syllables": ["خَ", "خِ", "خُ"],
          "tip": "Та же «волна», но ОДНА точка СВЕРХУ."
        }
      ],
      "harakat": []
    }'::jsonb,
    1
  ) RETURNING id INTO v_sec_main;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les3, 'vocabulary', 'Слова урока', 'مُفْرَدَاتُ الدَّرْسِ', 2) RETURNING id INTO v_sec_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les3, 'grammar', 'Точки и махрадж ج ح خ и ف ق', 'مَخَارِجُ الْحُرُوفِ', 3) RETURNING id INTO v_sec_gram;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les3, 'exercises', 'Тренажёр и диктант', 'تَدْرِيبَاتٌ', 4) RETURNING id INTO v_sec_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les3, 'final_check', 'Итоговая проверка', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_sec_chk;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مَسْجِدٌ', 'мечеть', 'масджидун', 'noun', 'm', 'مَسَاجِدُ', 'س ج د', 'Слово образовано от корня س-ج-د (земной поклон): مَ + سْ + جِ + دٌ.', 'published') RETURNING id INTO v_w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status)
  VALUES ('فَجْرٌ', 'рассвет, утренняя заря', 'фаджрун', 'noun', 'm', 'ف ج ر', 'Соединение فـ с волной ـجْـ ступенькой сверху и буква رٌ на конце.', 'published') RETURNING id INTO v_w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status)
  VALUES ('حَمْدٌ', 'хвала, благодарность', 'хамдун', 'noun', 'm', 'ح م د', 'Начинается с чистой гортанной ح без точек: حَ + مْ + دٌ.', 'published') RETURNING id INTO v_w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('خَبَرٌ', 'весть, известие; сказуемое', 'хабарун', 'noun', 'm', 'أَخْبَارٌ', 'خ ب ر', 'Начинается с хриплой خـ (точка сверху) + ـبَـ (точка снизу) + ـرٌ.', 'published') RETURNING id INTO v_w4;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les3, v_w1, true, 'Связка مـ + ـسْـ + ـجِـ + ـدٌ', 1),
    (v_les3, v_w2, true, 'Сукун над буквой Джим', 2),
    (v_les3, v_w3, true, 'Чистый гортанный звук ح', 3),
    (v_les3, v_w4, true, 'Хриплый звук خ с точкой сверху', 4);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les3, v_sec_gram,
    'Тройка «волн» (ج · ح · خ) и пара петель (ف · ق)',
    'التَّفْرِيقُ بَيْنَ (ج ح خ) وَ (ف ق)',
    'Буквы **ج (Джим)**, **ح (Ха чистая)** и **خ (Ха хриплая)** имеют одинаковый корпус и различаются **только точкой**: у ج точка снизу, у ح точек нет вовсе, у خ точка сверху. В начале и середине слова их нижний полукруг отбрасывается: **جـ · حـ · خـ**.\n\nБуквы **ف (Фа)** и **ق (Каф)** в начале и середине слова похожи по петельке, но у **فـ** одна точка сверху, а у **قـ** — две точки сверху и глубокое гортанно-язычковое звучание.',
    '[
      {
        "caption": "Расположение точек в семействе ج ح خ и паре ف ق",
        "headers": ["Буква", "Точки", "В начале", "В середине", "В конце"],
        "rows": [
          ["Джим (ج)", "1 точка СНИЗУ", "جـ", "ـجـ", "ـج"],
          ["Ха чистая (ح)", "БЕЗ точек", "حـ", "ـحـ", "ـح"],
          ["Ха хриплая (خ)", "1 точка СВЕРХУ", "خـ", "ـخـ", "ـخ"],
          ["Фа (ف)", "1 точка СВЕРХУ", "فـ", "ـفـ", "ـف"],
          ["Каф глубокая (ق)", "2 точки СВЕРХУ", "قـ", "ـقـ", "ـق"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "حَمْدٌ (чистая ح — хвала)", "right": "خَبَرٌ (хриплая خ — весть)", "note": "Следите, чтобы в слове حَمْدٌ не появлялся русский хрип [х]." }
    ]'::jsonb,
    '[
      { "ar": "مَ + سْ + جِ + دٌ = مَسْجِدٌ", "ru": "мас + джи + дун = масджидун (мечеть)" },
      { "ar": "فَ + جْ + رٌ = فَجْرٌ", "ru": "фадж + рун = фаджрун (рассвет)" }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les3, v_sec_ex, 'reading', 'letter_forms', 'Какая из трёх букв-волн пишется БЕЗ единой точки?', NULL,
      '{"options": ["ح (Ха чистая)", "ج (Джим)", "خ (Ха хриплая)", "ف (Фа)"], "correct": 0}'::jsonb,
      'Чистая гортанная ح всегда пишется без точек.', 1, false, 'published', 1),
    (v_les3, v_sec_ex, 'reading', 'letter_forms', 'Чем в середине слова различаются буквы «ـفـ» (Фа) и «ـقـ» (Каф)?', NULL,
      '{"options": ["У Фа 1 точка сверху, у Каф — 2 точки сверху", "У Фа точка снизу, у Каф сверху", "Они не соединяются слева", "Ничем не различаются"], "correct": 0}'::jsonb,
      'В середине слова ـفـ имеет 1 точку сверху, а ـقـ — 2 точки сверху.', 1, false, 'published', 2),
    (v_les3, v_sec_ex, 'listening', 'listen_pick', 'Прослушайте слово и выберите его арабскую запись:', 'مَسْجِدٌ',
      '{"tts_text": "مَسْجِدٌ", "options": ["مَسْجِدٌ", "فَجْرٌ", "حَمْدٌ", "خَبَرٌ"], "correct": 0}'::jsonb,
      'Звучит слово مَسْجِدٌ (мечеть).', 1, false, 'published', 3),
    (v_les3, v_sec_ex, 'grammar_vocab', 'matching', 'Сопоставьте арабские слова и их значения:', NULL,
      '{"pairs": [{"left": "مَسْجِدٌ", "right": "мечеть"}, {"left": "فَجْرٌ", "right": "рассвет"}, {"left": "حَمْدٌ", "right": "хвала"}, {"left": "خَبَرٌ", "right": "весть, известие"}]}'::jsonb,
      'Все четыре слова широко употребляются с первых уроков арабского языка.', 1, false, 'published', 4),
    (v_les3, v_sec_ex, 'grammar_vocab', 'ru2ar', 'Как по-арабски пишется слово «хвала»?', NULL,
      '{"options": ["حَمْدٌ", "خَبَرٌ", "فَجْرٌ", "بَدْرٌ"], "correct": 0}'::jsonb,
      'حَمْدٌ пишется через чистую гортанную ح без точек.', 1, false, 'published', 5),
    (v_les3, v_sec_ex, 'writing', 'dictation', 'Прослушайте слово «масджидун» (мечеть) и соберите его по слогам:', 'مَسْجِدٌ',
      '{"tts_text": "مَسْجِدٌ", "accepted": ["مَسْجِدٌ", "مسجد"], "tiles": ["مَ", "سْ", "جِ", "دٌ", "شْ", "خِ"]}'::jsonb,
      'مَ + سْ + جِ + دٌ = مَسْجِدٌ.', 2, false, 'published', 6),
    (v_les3, v_sec_ex, 'speaking', 'pronunciation_repeat', 'Повторите за диктором, различая чистую ح и хриплую خ:', 'حَمْدٌ · خَبَرٌ · مَسْجِدٌ',
      '{"target_ru": "х̣амдун · хабарун · масджидун"}'::jsonb,
      'В حَمْدٌ звук идёт мягко из середины горла, а в خَبَرٌ слышен лёгкий хрип.', 2, false, 'published', 7);

  -- Глава 2 Модуля 0.2 · Урок 4: ع غ ص ض ط ظ
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m02, 2,
    'Глава 2 · Глубокие ع غ и твёрдые (эмфатические) ص ض ط ظ',
    'الْفَصْلُ الثَّانِي: حُرُوفُ (ع غ) وَحُرُوفُ التَّفْخِيمِ (ص ض ط ظ)',
    'Контраст мягких и твёрдых согласных арабского языка',
    'published', 2
  )
  ON CONFLICT (module_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_c02_2;

  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c02_2, 1,
    'Урок 4 · Буквы Айн, Гайн и твёрдые Сад, Дад, Та, За',
    'الدَّرْسُ الرَّابِعُ: ع · غ · ص · ض · ط · ظ',
    'alphabet',
    'Знаменитые глубокие гортанные Айн и Гайн, а также четыре эмфатические («твёрдые») согласные, придающие гласной фатхе глубокий оттенок.',
    18, 'published', 4
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les4;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les4;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les4;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les4;
  DELETE FROM public.exercises WHERE lesson_id = v_les4;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, config, sort)
  VALUES (
    v_les4, 'alphabet', 'Буквы урока, формы и пропись', 'الْحُرُوفُ وَأَشْكَالُهَا',
    '{
      "letters": [
        {
          "char": "ع",
          "name_ru": "Айн",
          "name_ar": "عَيْنٌ",
          "sound": "Звонкий глубокий гортанный согласный [‘]",
          "connects_left": true,
          "forms": { "isolated": "ع", "initial": "عـ", "medial": "ـعـ", "final": "ـع" },
          "syllables": ["عَ", "عِ", "عُ"],
          "tip": "В начале открыта вправо (عـ), а в середине и конце превращается в маленький закрытый треугольник (ـعـ / ـع)."
        },
        {
          "char": "غ",
          "name_ru": "Гайн",
          "name_ar": "غَيْنٌ",
          "sound": "Звонкий увулярный [гъ] (похож на мягкое грассирующее «г/р»)",
          "connects_left": true,
          "forms": { "isolated": "غ", "initial": "غـ", "medial": "ـغـ", "final": "ـغ" },
          "syllables": ["غَ", "غِ", "غُ"],
          "tip": "Точная копия буквы Айн с ОДНОЙ точкой сверху."
        },
        {
          "char": "ص",
          "name_ru": "Сад (твёрдая)",
          "name_ar": "صَادٌ",
          "sound": "Твёрдый эмфатический [сˤ]",
          "connects_left": true,
          "forms": { "isolated": "ص", "initial": "صـ", "medial": "ـصـ", "final": "ـص" },
          "syllables": ["صَ", "صِ", "صُ"],
          "tip": "Широкая овальная петля + обязательный маленький зубчик после петли (صـ)!"
        },
        {
          "char": "ض",
          "name_ru": "Дад (твёрдая)",
          "name_ar": "ضَادٌ",
          "sound": "Твёрдый эмфатический [дˤ] — символ арабского языка",
          "connects_left": true,
          "forms": { "isolated": "ض", "initial": "ضـ", "medial": "ـضـ", "final": "ـض" },
          "syllables": ["ضَ", "ضِ", "ضُ"],
          "tip": "Форма буквы Сад с ОДНОЙ точкой над овальной петлёй (ضـ)."
        },
        {
          "char": "ط",
          "name_ru": "Та (твёрдая)",
          "name_ar": "طَاءٌ",
          "sound": "Твёрдый эмфатический [тˤ]",
          "connects_left": true,
          "forms": { "isolated": "ط", "initial": "طـ", "medial": "ـطـ", "final": "ـط" },
          "syllables": ["طَ", "طِ", "طُ"],
          "tip": "Каплевидная петля с вертикальной мачтой сверху; выглядит почти одинаково во всех 4 позициях."
        },
        {
          "char": "ظ",
          "name_ru": "За (твёрдая)",
          "name_ar": "ظَاءٌ",
          "sound": "Твёрдый межзубный эмфатический [зˤ]",
          "connects_left": true,
          "forms": { "isolated": "ظ", "initial": "ظـ", "medial": "ـظـ", "final": "ـظ" },
          "syllables": ["ظَ", "ظِ", "ظُ"],
          "tip": "Форма твёрдой Та с ОДНОЙ точкой сверху справа от мачты."
        }
      ],
      "harakat": []
    }'::jsonb,
    1
  ) RETURNING id INTO v_sec_main;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les4, 'vocabulary', 'Слова урока', 'مُفْرَدَاتُ الدَّرْسِ', 2) RETURNING id INTO v_sec_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les4, 'grammar', 'Четыре твёрдые пары согласных', 'التَّفْخِيمُ وَالتَّرْقِيقُ', 3) RETURNING id INTO v_sec_gram;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les4, 'exercises', 'Тренажёр и диктант', 'تَدْرِيبَاتٌ', 4) RETURNING id INTO v_sec_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les4, 'final_check', 'Итоговая проверка', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_sec_chk;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status)
  VALUES ('صَبْرٌ', 'терпение, стойкость', 'сабрун', 'noun', 'm', 'ص ب ر', 'Твёрдая صَ делает фатху глубокой (с оттенком «о/а»), затем بْ с сукуном и رٌ.', 'published') RETURNING id INTO v_w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('طَلَبَ', 'искал, просил, стремился', 'таляба', 'verb', 'ط ل ب', 'Корень слова طَالِبٌ (ученик — ищущий знания). Начинается с твёрдой طَ.', 'published') RETURNING id INTO v_w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('عَمَلٌ', 'дело, поступок, работа', '‘амалюн', 'noun', 'm', 'أَعْمَالٌ', 'ع م ل', 'Начинается с глубокой гортанной согласной عَ.', 'published') RETURNING id INTO v_w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('حَفِظَ', 'выучил наизусть, оберегал', 'х̣афиза', 'verb', 'ح ف ظ', 'Сочетает чистую حَ, губно-зубную فِ и твёрдую межзубную ظَ.', 'published') RETURNING id INTO v_w4;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les4, v_w1, true, 'Твёрдая ص + закрытый слог بْ', 1),
    (v_les4, v_w2, true, 'Твёрдая ط в глаголе طَلَبَ', 2),
    (v_les4, v_w3, true, 'Гортанная ع в начале слова', 3),
    (v_les4, v_w4, true, 'Твёрдая межзубная ظ на конце', 4);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les4, v_sec_gram,
    'Мягкие и твёрдые (эмфатические) согласные: меняет смысл слова!',
    'الْفَرْقُ بَيْنَ الْحُرُوفِ الْمُسْتَفِلَةِ وَالْمُطْبَقَةِ',
    'В арабском языке твёрдость (**тафхим**) и мягкость (**таркик**) согласной **различают смысл слов**! При произнесении четырёх букв **ص · ض · ط · ظ** задняя спинка языка приподнимается к мягкому нёбу, из-за чего фатха после них звучит глубоко (между «а» и «о»).\n\nНе путайте также в середине слова закрытую треугольную петлю **ـعـ / ـغـ** с открытым кружком **ـفـ / ـمـ**.',
    '[
      {
        "caption": "Четыре пары мягких и твёрдых согласных",
        "headers": ["Мягкая буква", "Твёрдая пара", "На что влияет при чтении"],
        "rows": [
          ["سَ [са]", "صَ [сˤа]", "Твёрдый свистящий звук, глубокая фатха"],
          ["دَ [да]", "ضَ [дˤа]", "Полнозвучный твёрдый зубной звук"],
          ["تَ [та]", "طَ [тˤа]", "Без придыхания, глубокий твёрдый звук"],
          ["ذَ [за]", "ظَ [зˤа]", "Межзубный твёрдый звук"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "سَبَرَ (измерял глубину)", "right": "صَبَرَ (проявил терпение)", "note": "Замена мягкой س на твёрдую ص полностью меняет корень и смысл слова!" }
    ]'::jsonb,
    '[
      { "ar": "صَ + بْ + رٌ = صَبْرٌ", "ru": "саб + рун = сабрун (терпение)" },
      { "ar": "حَ + فِ + ظَ = حَفِظَ", "ru": "ха + фи + за = хафиза (выучил наизусть)" }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les4, v_sec_ex, 'reading', 'letter_forms', 'Какая твёрдая буква является парой к мягкой букве «Та» (ت)?', 'ت',
      '{"options": ["ط (Та твёрдая)", "ص (Сад)", "ظ (За твёрдая)", "ض (Дад)"], "correct": 0}'::jsonb,
      'Мягкой ت соответствует твёрдая эмфатическая ط.', 1, false, 'published', 1),
    (v_les4, v_sec_ex, 'reading', 'letter_forms', 'Как выглядит буква «Айн» (ع) в середине слова?', 'ع',
      '{"options": ["ـعـ", "ـغـ", "ـمـ", "ـفـ"], "correct": 0}'::jsonb,
      'В середине слова Айн пишется закрытым треугольником без точек: ـعـ (с точкой сверху — это Гайн ـغـ).', 1, false, 'published', 2),
    (v_les4, v_sec_ex, 'listening', 'listen_pick', 'Прослушайте слово с твёрдой начальной согласной и выберите его:', 'صَبْرٌ',
      '{"tts_text": "صَبْرٌ", "options": ["صَبْرٌ", "بَدْرٌ", "فَجْرٌ", "خَبَرٌ"], "correct": 0}'::jsonb,
      'Звучит слово صَبْرٌ (терпение) с твёрдой начальной буквой Сад.', 1, false, 'published', 3),
    (v_les4, v_sec_ex, 'grammar_vocab', 'matching', 'Соедините слова с их переводом:', NULL,
      '{"pairs": [{"left": "صَبْرٌ", "right": "терпение"}, {"left": "عَمَلٌ", "right": "дело, работа"}, {"left": "حَفِظَ", "right": "выучил наизусть"}, {"left": "طَلَبَ", "right": "искал, стремился"}]}'::jsonb,
      'Запомните эти четыре важнейших арабских корня.', 1, false, 'published', 4),
    (v_les4, v_sec_ex, 'grammar_vocab', 'ar2ru', 'Что означает глагол «حَفِظَ»?', 'حَفِظَ',
      '{"options": ["выучил наизусть, сохранил", "учился", "раскаялся", "укрепился"], "correct": 0}'::jsonb,
      'От корня ح-ف-ظ происходит и слово «хафиз» (знающий Коран наизусть).', 1, false, 'published', 5),
    (v_les4, v_sec_ex, 'writing', 'dictation', 'Прослушайте слово «сабрун» (терпение) и соберите его:', 'صَبْرٌ',
      '{"tts_text": "صَبْرٌ", "accepted": ["صَبْرٌ", "صبر"], "tiles": ["صَ", "بْ", "رٌ", "سَ", "دْ"]}'::jsonb,
      'В начале пишется именно твёрдая صَ: صَ + بْ + رٌ = صَبْرٌ.', 2, false, 'published', 6),
    (v_les4, v_sec_ex, 'speaking', 'pronunciation_repeat', 'Прочитайте вслух, выделяя твёрдые буквы и гортанную Айн:', 'صَبْرٌ · عَمَلٌ · حَفِظَ',
      '{"target_ru": "сˤабрун · ‘амалюн · х̣афизˤа"}'::jsonb,
      'Следите за глубиной звука в ص и ظ.', 2, false, 'published', 7);

  -- ==========================================================================
  -- МОДУЛЬ 0.3 · Завершение алфавита, шадда, танвин и долгие гласные (Уроки 5–6)
  -- ==========================================================================
  INSERT INTO public.modules (level_id, number, title, title_ar, description, objectives, status, sort)
  VALUES (
    v_l0, 3,
    'Модуль 0.3 · Все 28 букв, шадда, танвин и долгие гласные',
    'الْوَحْدَةُ الثَّالِثَةُ: تَمَامُ الْحُرُوفِ وَالْمَدُّ وَالشَّدَّةُ وَالتَّنْوِينُ',
    'Завершающие буквы алфавита ك ل ه و ي и лигатура لا, удвоение шадда (ـّ), три вида танвина и долгие гласные мадд (ـَا ـُو ـِي).',
    '["Знать все 28 букв арабского алфавита во всех формах", "Читать удвоение с шаддой и три танвина", "Выдерживать длину 2 огласовок в долгих слогах мадд"]'::jsonb,
    'published', 3
  )
  ON CONFLICT (level_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_m03;

  -- Глава 1 Модуля 0.3 · Урок 5: ك ل ه و ي لا (ВСЕ 28 БУКВ ПРОЙДЕНЫ!)
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m03, 1,
    'Глава 1 · Буквы ك ل ه و ي, лигатура لا и полный свод алфавита',
    'الْفَصْلُ الأَوَّلُ: حُرُوفُ (ك ل ه و ي) وَلَامْ أَلِفْ (لا)',
    'Завершение изучения всех 28 букв арабского алфавита',
    'published', 1
  )
  ON CONFLICT (module_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_c03_1;

  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c03_1, 1,
    'Урок 5 · Буквы Кяф, Лям, Ха, Вав, Йа и лигатура Лям-Алиф',
    'الدَّرْسُ الْخَامِسُ: ك · ل · ه · و · ي · لا',
    'alphabet',
    'Пять завершающих букв алфавита, четыре начертания лёгкой Ха (ه), обязательное слияние Лям с Алифом (لا) и полный порядок всех 28 букв.',
    18, 'published', 5
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les5;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les5;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les5;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les5;
  DELETE FROM public.exercises WHERE lesson_id = v_les5;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, config, sort)
  VALUES (
    v_les5, 'alphabet', 'Буквы урока, формы и пропись', 'الْحُرُوفُ وَأَشْكَالُهَا',
    '{
      "letters": [
        {
          "char": "ك",
          "name_ru": "Кяф (мягкая)",
          "name_ar": "كَافٌ",
          "sound": "Мягкий нёбный [к] (как в русском языке)",
          "connects_left": true,
          "forms": { "isolated": "ك", "initial": "كـ", "medial": "ـكـ", "final": "ـك" },
          "syllables": ["كَ", "كِ", "كُ"],
          "tip": "Меняет начертание! В начале и середине пишется наклонной «молнией» (كـ / ـكـ), а на конце — с маленьким знаком ك внутри чаши (ـك)."
        },
        {
          "char": "ل",
          "name_ru": "Лям",
          "name_ar": "لَامٌ",
          "sound": "Мягкий [ль]",
          "connects_left": true,
          "forms": { "isolated": "ل", "initial": "لـ", "medial": "ـلـ", "final": "ـل" },
          "syllables": ["لَ", "لِ", "لُ"],
          "tip": "Высокая мачта сверху вниз, которая в отличие от Алифа СОЕДИНЯЕТСЯ СЛЕВА (لـ / ـلـ)!"
        },
        {
          "char": "ه",
          "name_ru": "Ха (лёгкая)",
          "name_ar": "هَاءٌ",
          "sound": "Лёгкий грудной выдох [h] (как английское h в слове home)",
          "connects_left": true,
          "forms": { "isolated": "ه", "initial": "هـ", "medial": "ـهـ", "final": "ـه" },
          "syllables": ["هَ", "هِ", "هُ"],
          "tip": "Все 4 формы разные: кружок ه, двойная петля в начале هـ, «бантик-восьмёрка» в середине ـهـ и флажок на конце ـه."
        },
        {
          "char": "و",
          "name_ru": "Вав",
          "name_ar": "وَاوٌ",
          "sound": "Губной [ў / w] или долгая гласная [ӯ]",
          "connects_left": false,
          "forms": { "isolated": "و", "initial": "و", "medial": "ـو", "final": "ـو" },
          "syllables": ["وَ", "وِ", "وُ"],
          "tip": "Шестая и последняя «буква-остановка»: петелька на строке с серпом под строкой, слева руку не подаёт!"
        },
        {
          "char": "ي",
          "name_ru": "Йа",
          "name_ar": "يَاءٌ",
          "sound": "Среднеязычный [й] или долгая гласная [ӣ]",
          "connects_left": true,
          "forms": { "isolated": "ي", "initial": "يـ", "medial": "ـيـ", "final": "ـي" },
          "syllables": ["يَ", "يِ", "يُ"],
          "tip": "В начале и середине слова — обычный зубец с ДВУМЯ точками СНИЗУ (يـ / ـيـ); отдельно и в конце — изгиб с двумя точками снизу."
        },
        {
          "char": "لا",
          "name_ru": "Лям-Алиф (лигатура)",
          "name_ar": "لَامْ أَلِفْ",
          "sound": "Долгий слог [ля̄] (также слово «нет» — لَا)",
          "connects_left": false,
          "forms": { "isolated": "لا", "initial": "لا", "medial": "ـلا", "final": "ـلا" },
          "syllables": ["لَا", "لَأَ", "لِإِ"],
          "tip": "Когда за буквой Лям (لـ) идёт Алиф (ا), они ВСЕГДА сливаются в единый знак لا (слева не соединяется из-за Алифа)."
        }
      ],
      "harakat": []
    }'::jsonb,
    1
  ) RETURNING id INTO v_sec_main;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les5, 'vocabulary', 'Слова урока', 'مُفْرَدَاتُ الدَّرْسِ', 2) RETURNING id INTO v_sec_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les5, 'grammar', 'Полный свод 28 букв алфавита', 'الْأَبْجَدِيَّةُ الْعَرَبِيَّةُ الْكَامِلَةُ', 3) RETURNING id INTO v_sec_gram;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les5, 'exercises', 'Тренажёр и диктант', 'تَدْرِيبَاتٌ', 4) RETURNING id INTO v_sec_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les5, 'final_check', 'Итоговая проверка', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_sec_chk;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('كَتَبَ', 'написал', 'катаба', 'verb', 'ك ت ب', 'Классический трёхбуквенный глагол-образец арабской грамматики: كَ + تَ + بَ.', 'published') RETURNING id INTO v_w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مَلِكٌ', 'царь, властелин', 'маликун', 'noun', 'm', 'مُلُوكٌ', 'م ل ك', 'Показывает конечную форму Кяф (ـك) после высокой мачты Лям (ـلِـ).', 'published') RETURNING id INTO v_w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('ذَهَبَ', 'пошёл, отправился', 'заhаба', 'verb', 'ذ ه ب', 'После ذ разрыв, поэтому هـ стоит в начальной форме и соединяется с ـبَ.', 'published') RETURNING id INTO v_w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('وَلَدٌ', 'мальчик, ребёнок', 'ўалядун', 'noun', 'm', 'أَوْلَادٌ', 'و ل د', 'Буква Вав (وَ) в начале слова не подаёт руку влево, далее связка لَدٌ.', 'published') RETURNING id INTO v_w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('يَدٌ', 'рука', 'йадун', 'noun', 'f', 'أَيْدٍ', 'ي د ي', 'Начальная Йа (يَـ — две точки снизу) соединяется с конечной ـدٌ.', 'published') RETURNING id INTO v_w5;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les5, v_w1, true, 'Начальная форма كـ', 1),
    (v_les5, v_w2, true, 'Срединная ـلـ и конечная ـك', 2),
    (v_les5, v_w3, true, 'Лёгкая гортанная هـ', 3),
    (v_les5, v_w4, true, 'Буква-остановка و в начале слова', 4),
    (v_les5, v_w5, true, 'Начальная يـ с 2 точками снизу', 5);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les5, v_sec_gram,
    'Поздравляем: вы изучили все 28 букв арабского алфавита!',
    'جَدْوَلُ الْحُرُوفِ الْهِجَائِيَّةِ الثَّمَانِيَةِ وَالْعِشْرِينَ',
    'Теперь вам знакомы **все 28 букв** арабского письма! Запомните две важные графические тонкости этого урока:\n\n1. **Алиф (ا)** и **Лям (ل)** оба высокие, но **Алиф никогда не соединяется слева**, а **Лям соединяется влево** (**لـ / ـلـ**). Вместе они всегда образуют лигатуру **لا**.\n2. Три разных «х» в арабском языке: **ه** (лёгкий выдох из груди), **ح** (чистый тёплый выдох из середины горла), **خ** (хриплый звук у мягкого нёба).',
    '[
      {
        "caption": "Канонический порядок всех 28 букв арабского алфавита (читайте по строкам справа налево)",
        "headers": ["№ 1–7", "№ 8–14", "№ 15–21", "№ 22–28"],
        "rows": [
          ["1. ا (Алиф)", "8. د (Даль)", "15. ض (Дад)", "22. ك (Кяф)"],
          ["2. ب (Ба)", "9. ذ (Заль)", "16. ط (Та тв.)", "23. ل (Лям)"],
          ["3. ت (Та)", "10. ر (Ра)", "17. ظ (За тв.)", "24. م (Мим)"],
          ["4. ث (Са)", "11. ز (Зай)", "18. ع (Айн)", "25. ن (Нун)"],
          ["5. ج (Джим)", "12. س (Син)", "19. غ (Гайн)", "26. ه (Ха лёгк.)"],
          ["6. ح (Ха чист.)", "13. ش (Шин)", "20. ف (Фа)", "27. و (Вав)"],
          ["7. خ (Ха хрипл.)", "14. ص (Сад)", "21. ق (Каф гл.)", "28. ي (Йа)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "قَ (глубокая ق — 2 точки)", "right": "كَ (мягкая ك — обычное «к»)", "note": "Не заменяйте глубокую ق на русскую «к»: قَلْبٌ (сердце) vs كَلْبٌ (собака)!" }
    ]'::jsonb,
    '[
      { "ar": "كَ + تَ + بَ = كَتَبَ", "ru": "ка + та + ба = катаба (он написал)" },
      { "ar": "وَ + لَ + دٌ = وَلَدٌ", "ru": "ўа + ля + дун = ўалядун (мальчик)" }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les5, v_sec_ex, 'reading', 'letter_forms', 'Как узнать букву «Лям» (لـ), а не «Алиф» (ا) внутри слова, например в «مَلِكٌ»?', 'مَلِكٌ',
      '{"options": ["Лям соединяется со следующей буквой слева, а Алиф — никогда", "У Лям всегда есть точка сверху", "Лям пишется под строкой", "Они пишутся одинаково"], "correct": 0}'::jsonb,
      'В слове مَلِكٌ высокая мачта протягивает руку влево к конечной ـك — значит это точно Лям (ـلِـ)!', 1, false, 'published', 1),
    (v_les5, v_sec_ex, 'reading', 'letter_forms', 'Какая буква в начале слова пишется зубцом с ДВУМЯ точками СНИЗУ (يـ)?', NULL,
      '{"options": ["ي (Йа)", "ت (Та)", "ب (Ба)", "ن (Нун)"], "correct": 0}'::jsonb,
      'Две точки снизу принадлежат букве Йа (يـ); две точки сверху — букве Та (تـ).', 1, false, 'published', 2),
    (v_les5, v_sec_ex, 'listening', 'listen_pick', 'Прослушайте слово и выберите правильную запись:', 'كَتَبَ',
      '{"tts_text": "كَتَبَ", "options": ["كَتَبَ", "طَلَبَ", "ذَهَبَ", "ثَبَتَ"], "correct": 0}'::jsonb,
      'Звучит глагол كَتَبَ (написал) с мягкой начальной Кяф.', 1, false, 'published', 3),
    (v_les5, v_sec_ex, 'grammar_vocab', 'matching', 'Соедините изученные слова с переводом:', NULL,
      '{"pairs": [{"left": "كَتَبَ", "right": "написал"}, {"left": "ذَهَبَ", "right": "пошёл"}, {"left": "وَلَدٌ", "right": "мальчик"}, {"left": "يَدٌ", "right": "рука"}]}'::jsonb,
      'Отлично! Эти слова используют все пять новых букв урока.', 1, false, 'published', 4),
    (v_les5, v_sec_ex, 'grammar_vocab', 'ar2ru', 'Что означает слово «مَلِكٌ»?', 'مَلِكٌ',
      '{"options": ["царь, властелин", "мальчик", "мечеть", "рука"], "correct": 0}'::jsonb,
      'مَلِكٌ (маликун) — царь, властелин.', 1, false, 'published', 5),
    (v_les5, v_sec_ex, 'writing', 'dictation', 'Прослушайте слово «катаба» (написал) и соберите его по слогам:', 'كَتَبَ',
      '{"tts_text": "كَتَبَ", "accepted": ["كَتَبَ", "كتب"], "tiles": ["كَ", "تَ", "بَ", "قَ", "طَ"]}'::jsonb,
      'كَ + تَ + بَ = كَتَبَ (все три буквы мягкие и соединяются друг с другом).', 2, false, 'published', 6),
    (v_les5, v_sec_ex, 'speaking', 'pronunciation_repeat', 'Повторите за диктором все пять слов урока:', 'كَتَبَ · مَلِكٌ · ذَهَبَ · وَلَدٌ · يَدٌ',
      '{"target_ru": "катаба · маликун · заhаба · ўалядун · йадун"}'::jsonb,
      'В слове ذَهَبَ произнесите межзубный ذ и лёгкий выдох ه.', 1, false, 'published', 7);

  -- Глава 2 Модуля 0.3 · Урок 6: Шадда (ـّ), танвин (ـٌ ـٍ ـً) и долгие гласные Мадд (ـَا ـُو ـِي)
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m03, 2,
    'Глава 2 · Удвоение (шадда), танвин и долгие гласные (мадд)',
    'الْفَصْلُ الثَّانِي: الشَّدَّةُ وَالتَّنْوِينُ وَحُرُوفُ الْمَدِّ',
    'Ритм и долгота в арабском чтении',
    'published', 2
  )
  ON CONFLICT (module_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_c03_2;

  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c03_2, 1,
    'Урок 6 · Шадда (ـّ), три вида танвина и долгие гласные мадд',
    'الدَّرْسُ السَّادِسُ: الشَّدَّةُ وَالتَّنْوِينُ وَالْمَدُّ (ا · و · ي)',
    'alphabet',
    'Удвоение согласной знаком шадда, именные окончания танвин (-ун, -ин, -ан), а также три долгих гласных звука (а̄, ӯ, ӣ), кинжальный алиф и алиф максура.',
    18, 'published', 6
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les6;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les6;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les6;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les6;
  DELETE FROM public.exercises WHERE lesson_id = v_les6;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, config, sort)
  VALUES (
    v_les6, 'alphabet', 'Тренажёр мадда, танвина и шадды', 'تَدْرِيبُ الْمَدِّ وَالتَّنْوِينِ وَالشَّدَّةِ',
    '{
      "letters": [
        {
          "char": "بَا",
          "name_ru": "Мадд с Алифом (а̄)",
          "name_ar": "مَدٌّ بِالْأَلِفِ",
          "sound": "Долгий звук [а̄] в 2 огласовки (фатха + пустой Алиф)",
          "connects_left": false,
          "forms": { "isolated": "بَا", "initial": "تَا", "medial": "كَاتِبٌ", "final": "هٰذَا" },
          "syllables": ["بَا", "تَا", "كَا"],
          "tip": "Тяните гласный ровно в два раза дольше краткой фатхи! В словах هٰذَا и الرَّحْمٰنُ долгий [а̄] обозначается маленьким вертикальным («кинжальным») алифом ـٰ."
        },
        {
          "char": "بُو",
          "name_ru": "Мадд с Вав (ӯ)",
          "name_ar": "مَدٌّ بِالْوَاوِ",
          "sound": "Долгий звук [ӯ] в 2 огласовки (дамма + пустая Вав)",
          "connects_left": false,
          "forms": { "isolated": "بُو", "initial": "نُو", "medial": "نُورٌ", "final": "يَقُولُ" },
          "syllables": ["بُو", "نُو", "تُو"],
          "tip": "Если перед пустой буквой و стоит дамма (ـُ), буква و не читается как [ў], а удлиняет звук [ӯ]: نُورٌ [нӯрун]."
        },
        {
          "char": "بِي",
          "name_ru": "Мадд с Йа (ӣ)",
          "name_ar": "مَدٌّ بِالْيَاءِ",
          "sound": "Долгий звук [ӣ] в 2 огласовки (кясра + пустая Йа)",
          "connects_left": true,
          "forms": { "isolated": "بِي", "initial": "فِي", "medial": "كَبِيرٌ", "final": "دِينِي" },
          "syllables": ["بِي", "تِي", "فِي"],
          "tip": "Если перед пустой буквой ي стоит кясра (ـِ), она тянет долгий звук [ӣ]: كَبِيرٌ [кабӣрун]."
        },
        {
          "char": "ى",
          "name_ru": "Алиф максура",
          "name_ar": "أَلِفٌ مَقْصُورَةٌ",
          "sound": "Долгий звук [а̄] только на самом конце слова",
          "connects_left": false,
          "forms": { "isolated": "ى", "initial": "عَلَى", "medial": "إِلَى", "final": "مُوسَى" },
          "syllables": ["عَلَى", "إِلَى", "فَتًى"],
          "tip": "Пишется как конечная Йа БЕЗ ТОЧЕК (ى), но после фатхи читается как долгий Алиф [а̄]: عَلَى [‘аля̄], إِلَى [иля̄]."
        }
      ],
      "harakat": [
        { "mark": "ـّ", "sample": "رَبٌّ", "name": "Шадда (удвоение)", "desc": "Значок «w» над буквой означает удвоенную согласную (первая с сукуном, вторая с гласной): عَلَّمَ [‘алляма]. Кясра при шадде пишется под самой шаддой (ـِّ)!" },
        { "mark": "ـٌ", "sample": "كِتَابٌ", "name": "Танвин дамм (-ун)", "desc": "Двойная дамма на конце неопределённого имени звучит как [-ун]: كِتَابٌ [кита̄бун]." },
        { "mark": "ـٍ", "sample": "كِتَابٍ", "name": "Танвин кяср (-ин)", "desc": "Двойная кясра под последней буквой звучит как [-ин]: كِتَابٍ [кита̄бин]." },
        { "mark": "ـً", "sample": "قَلَمًا", "name": "Танвин фатх (-ан)", "desc": "Двойная фатха на конце слова звучит как [-ан] и почти всегда опирается на немой Алиф: قَلَمًا [къаляман]." }
      ]
    }'::jsonb,
    1
  ) RETURNING id INTO v_sec_main;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les6, 'vocabulary', 'Слова урока', 'مُفْرَدَاتُ الدَّرْسِ', 2) RETURNING id INTO v_sec_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les6, 'grammar', 'Правила шадды, танвина и мадда', 'أَحْكَامُ الْمَدِّ وَالتَّنْوِينِ وَالشَّدَّةِ', 3) RETURNING id INTO v_sec_gram;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les6, 'exercises', 'Тренажёр и диктант', 'تَدْرِيبَاتٌ', 4) RETURNING id INTO v_sec_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les6, 'final_check', 'Итоговая проверка', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_sec_chk;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('كِتَابٌ', 'книга', 'кита̄бун', 'noun', 'm', 'كُتُبٌ', 'ك ت ب', 'Долгий слог تَا [та̄] (мадд с алифом) и танвин дамм ـٌ [-ун] на конце.', 'published') RETURNING id INTO v_w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('قَلَمٌ', 'ручка, письменное перо', 'къалямун', 'noun', 'm', 'أَقْلَامٌ', 'ق ل م', 'Все три слога краткие, на конце танвин дамм مٌ [-мун].', 'published') RETURNING id INTO v_w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('نُورٌ', 'свет', 'нӯрун', 'noun', 'm', 'أَنْوَارٌ', 'ن و ر', 'Дамма перед пустой Вав образует долгий звук نُو [нӯ].', 'published') RETURNING id INTO v_w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status)
  VALUES ('كَبِيرٌ', 'большой, великий', 'кабӣрун', 'adj', 'm', 'ك ب ر', 'Кясра перед пустой Йа образует долгий звук بِي [бӣ].', 'published') RETURNING id INTO v_w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('عَلَّمَ', 'научил, обучил', '‘алляма', 'verb', 'ع ل م', 'Шадда над Лям удваивает согласную (كَتَبَ — написал, عَلِمَ — знал, عَلَّمَ — обучил другого!).', 'published') RETURNING id INTO v_w5;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les6, v_w1, true, 'Мадд с Алифом (تَا) + танвин (-ун)', 1),
    (v_les6, v_w2, true, 'Краткие гласные + танвин (-ун)', 2),
    (v_les6, v_w3, true, 'Мадд с Вав (نُو)', 3),
    (v_les6, v_w4, true, 'Мадд с Йа (بِي)', 4),
    (v_les6, v_w5, true, 'Шадда с фатхой (لَّ)', 5);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les6, v_sec_gram,
    'Почему в арабском языке так важно тянуть мадд и удерживать шадду',
    'أَهَمِّيَّةُ الْمَدِّ وَالشَّدَّةِ فِي الْمَعْنَى',
    'Долгота гласной и удвоение согласной в арабском языке **меняют грамматическую форму и смысл слова**:\n\n- **عَلِمَ** (*‘алима* — он знал) → **عَلَّمَ** (*‘алляма* с шаддой — он **научил** другого) → **عَالِمٌ** (*‘а̄лимун* с долгим маддом — **учёный**).\n- Три буквы мадда (**ا · و · ي**) не имеют собственной огласовки и удлиняют однородную краткую гласную перед собой ровно вдвое (**ـَا = а̄**, **ـُو = ӯ**, **ـِي = ӣ**).',
    '[
      {
        "caption": "Три вида танвина (неопределённого окончания имени)",
        "headers": ["Знак", "Название", "Звучание", "Пример"],
        "rows": [
          ["ـٌ", "Танвин дамм (им. падеж)", "-ун", "كِتَابٌ [кита̄бун]"],
          ["ـٍ", "Танвин кяср (род. падеж)", "-ин", "كِتَابٍ [кита̄бин]"],
          ["ـً + ا", "Танвин фатх (вин. падеж)", "-ан", "كِتَابًا [кита̄бан]"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "نُورٌ [нӯрун] (мадд: дамма + пустая و)", "right": "يَوْمٌ [йаўмун] (дифтонг: фатха + وْ с сукуном)", "note": "Если над و или ي стоит сукун после фатхи, они звучат как согласные [ў] и [й]: يَوْمٌ (день), بَيْتٌ (дом)." }
    ]'::jsonb,
    '[
      { "ar": "كِتَابٌ كَبِيرٌ", "ru": "большая книга (два долгих слога: та̄ и бӣ)" },
      { "ar": "عَلِمَ ← عَلَّمَ", "ru": "знал ← обучил (шадда изменила породу глагола)" }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les6, v_sec_ex, 'reading', 'harakat_drill', 'Как читается окончание танвин фатх с алифом в слове «قَلَمًا»?', 'قَلَمًا',
      '{"options": ["[къаляман] (краткое «-ан», алиф не тянется)", "[къаляма̄]", "[къалямун]", "[къалямин]"], "correct": 0}'::jsonb,
      'Танвин фатх (ـً) всегда звучит кратко [-ан]; алиф на конце служит лишь графической подставкой.', 1, false, 'published', 1),
    (v_les6, v_sec_ex, 'reading', 'harakat_drill', 'Какая гласная стоит у удвоенной буквы, если чёрточка нарисована ПОД самой шаддой (например, в слове «مُعَلِّمٌ»)?', 'مُعَلِّمٌ',
      '{"options": ["Кясра [и]: му‘аллимун", "Фатха [а]: му‘аллямун", "Дамма [у]", "Сукун"], "correct": 0}'::jsonb,
      'При шадде фатха пишется НАД шаддой (ـَّ), а кясра — ПОД шаддой (ـِّ): مُعَلِّمٌ [му‘аллимун — учитель].', 2, false, 'published', 2),
    (v_les6, v_sec_ex, 'listening', 'listen_pick', 'Внимательно послушайте долготу слога и выберите прозвучавшее слово:', 'كِتَابٌ',
      '{"tts_text": "كِتَابٌ", "options": ["كِتَابٌ", "كَتَبَ", "كَبِيرٌ", "قَلَمٌ"], "correct": 0}'::jsonb,
      'Звучит слово كِتَابٌ (книга) с долгим слогом تَا [та̄] и танвином [-ун].', 1, false, 'published', 3),
    (v_les6, v_sec_ex, 'grammar_vocab', 'matching', 'Сопоставьте слова с их переводом:', NULL,
      '{"pairs": [{"left": "كِتَابٌ", "right": "книга"}, {"left": "قَلَمٌ", "right": "ручка"}, {"left": "نُورٌ", "right": "свет"}, {"left": "كَبِيرٌ", "right": "большой"}]}'::jsonb,
      'Обратите внимание на три разных мадда в словах كِتَابٌ (а̄), نُورٌ (ӯ), كَبِيرٌ (ӣ).', 1, false, 'published', 4),
    (v_les6, v_sec_ex, 'grammar_vocab', 'ar2ru', 'Как меняется смысл в глаголе «عَلَّمَ» благодаря шадде?', 'عَلَّمَ',
      '{"options": ["научил, обучил", "учился", "написал", "пошёл"], "correct": 0}'::jsonb,
      'عَلِمَ — знал, а عَلَّمَ (с шаддой) — научил, обучил.', 1, false, 'published', 5),
    (v_les6, v_sec_ex, 'writing', 'dictation', 'Прослушайте слово «кита̄бун» (книга) и соберите его:', 'كِتَابٌ',
      '{"tts_text": "كِتَابٌ", "accepted": ["كِتَابٌ", "كتاب"], "tiles": ["كِ", "تَا", "بٌ", "تَ", "قِ"]}'::jsonb,
      'كِ + تَا + بٌ = كِتَابٌ (второй слог обязательно с долгим Алифом!).', 2, false, 'published', 6),
    (v_les6, v_sec_ex, 'speaking', 'pronunciation_repeat', 'Прочитайте вслух, выдерживая долгие гласные и шадду:', 'كِتَابٌ · نُورٌ · كَبِيرٌ · عَلَّمَ',
      '{"target_ru": "кита̄бун · нӯрун · кабӣрун · ‘алляма"}'::jsonb,
      'Тяните долгие а̄, ӯ, ӣ плавно в два счёта.', 2, false, 'published', 7);

  -- ==========================================================================
  -- МОДУЛЬ 0.4 · Особые знаки, чтение предложений и итоговый диктант (Уроки 7–8)
  -- ==========================================================================
  INSERT INTO public.modules (level_id, number, title, title_ar, description, objectives, status, sort)
  VALUES (
    v_l0, 4,
    'Модуль 0.4 · Артикль الـ, особые знаки и чтение предложений',
    'الْوَحْدَةُ الرَّابِعَةُ: التَّاءُ الْمَرْبُوطَةُ وَ(الـ) وَقِرَاءَةُ الْجُمَلِ',
    'Та-марбута (ة), подставки хамзы (ء أ إ ؤ ئ), определённый артикль الـ (лунные и солнечные буквы), связывание слов в потоке речи и чтение предложений.',
    '["Правильно читать Та-марбуту и хамзу на всех подставках", "Различать лунные и солнечные буквы после артикля الـ", "Свободно читать вслух и писать под диктовку целые предложения"]'::jsonb,
    'published', 4
  )
  ON CONFLICT (level_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_m04;

  -- Глава 1 Модуля 0.4 · Урок 7: Та-марбута (ة), Хамза (ء) и артикль الـ
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m04, 1,
    'Глава 1 · Та-марбута, Хамза и артикль الـ (лунные и солнечные буквы)',
    'الْفَصْلُ الأَوَّلُ: التَّاءُ الْمَرْبُوطَةُ وَالْهَمْزَةُ وَ(الـ)',
    'Особые знаки арабской орфографии',
    'published', 1
  )
  ON CONFLICT (module_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_c04_1;

  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c04_1, 1,
    'Урок 7 · Та-марбута (ة), Хамза (ء) и лунные / солнечные буквы',
    'الدَّرْسُ السَّابِعُ: (ة) وَ(ء) وَالْحُرُوفُ الْقَمَرِيَّةُ وَالشَّمْسِيَّةُ',
    'alphabet',
    'Показатель женского рода Та-марбута, правила чтения хамзы на подставках (أ إ ؤ ئ ء) и ассимиляция артикля الـ перед солнечными буквами.',
    18, 'published', 7
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les7;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les7;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les7;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les7;
  DELETE FROM public.exercises WHERE lesson_id = v_les7;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, config, sort)
  VALUES (
    v_les7, 'alphabet', 'Особые знаки письма и артикль الـ', 'عَلَامَاتُ الرَّسْمِ الْعَرَبِيِّ',
    '{
      "letters": [
        {
          "char": "ة",
          "name_ru": "Та-марбута («связанная Та»)",
          "name_ar": "تَاءٌ مَرْبُوطَةٌ",
          "sound": "Звучит как [т] с огласовкой и как лёгкий выдох [-аh] при паузе",
          "connects_left": false,
          "forms": { "isolated": "ة", "initial": "ة", "medial": "ـة", "final": "ـة" },
          "syllables": ["مَدْرَسَةٌ", "صَلَاةٌ", "طَالِبَةٌ"],
          "tip": "Стоит ТОЛЬКО на конце имён (главный признак женского рода). Корпус от буквы ه + две точки сверху от буквы ت."
        },
        {
          "char": "ء",
          "name_ru": "Хамза и её подставки",
          "name_ar": "هَمْزَةٌ",
          "sound": "Чёткий гортанный приступ перед гласной или пауза-смычка",
          "connects_left": false,
          "forms": { "isolated": "ء", "initial": "أ / إ", "medial": "ـؤـ / ـئـ", "final": "ـأ / ـء" },
          "syllables": ["أَ", "إِ", "سُؤَالٌ"],
          "tip": "Читается всегда САМА ХАМЗА (ء) со своей огласовкой, а буква под ней (ا, و или зубец ئ без точек) служит лишь «креслом-подставкой»!"
        },
        {
          "char": "الْـ",
          "name_ru": "Артикль الـ (лунные буквы)",
          "name_ar": "الْقَمَرِيَّةُ",
          "sound": "Лям читается чётко с сукуном: [аль-]",
          "connects_left": true,
          "forms": { "isolated": "الْقَمَرُ", "initial": "الْكِتَابُ", "medial": "الْمَسْجِدُ", "final": "الْعِلْمُ" },
          "syllables": ["الْقَمَرُ", "الْكِتَابُ", "الْمَسْجِدُ"],
          "tip": "Перед 14 лунными буквами (ا ب ج ح خ ع غ ف ق ك م ه و ي) над Лям стоит сукун (الْـ), и звук [ль] слышен отчётливо."
        },
        {
          "char": "الشَّـ",
          "name_ru": "Артикль الـ (солнечные буквы)",
          "name_ar": "الشَّمْسِيَّةُ",
          "sound": "Лям НЕ читается, а солнечная буква удваивается (шадда)",
          "connects_left": true,
          "forms": { "isolated": "الشَّمْسُ", "initial": "السَّلَامُ", "medial": "الدَّرْسُ", "final": "النُّورُ" },
          "syllables": ["الشَّمْسُ", "السَّلَامُ", "النُّورُ"],
          "tip": "Перед 14 переднеязычными («солнечными») буквами (ت ث د ذ ر ز س ش ص ض ط ظ ل ن) буква ل пишется, но при чтении сливается со следующей буквой: [аш-шамсу], [ас-саля̄му]!"
        }
      ],
      "harakat": []
    }'::jsonb,
    1
  ) RETURNING id INTO v_sec_main;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les7, 'vocabulary', 'Слова урока', 'مُفْرَدَاتُ الدَّرْسِ', 2) RETURNING id INTO v_sec_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les7, 'grammar', 'Правила артикля الـ и Та-марбуты', 'أَحْكَامُ (الـ) وَالتَّاءِ الْمَرْبُوطَةِ', 3) RETURNING id INTO v_sec_gram;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les7, 'exercises', 'Тренажёр и диктант', 'تَدْرِيبَاتٌ', 4) RETURNING id INTO v_sec_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les7, 'final_check', 'Итоговая проверка', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_sec_chk;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مَدْرَسَةٌ', 'школа, медресе', 'мадрасатун', 'noun', 'f', 'مَدَارِسُ', 'د ر س', 'Имя женского рода на ـةٌ (при остановке в конце фразы читается «мадрасаh»).', 'published') RETURNING id INTO v_w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('صَلَاةٌ', 'молитва, намаз', 'саля̄тун', 'noun', 'f', 'صَلَوَاتٌ', 'ص ل و', 'Оканчивается на отдельную Та-марбуту ةٌ после долгого Алифа.', 'published') RETURNING id INTO v_w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status)
  VALUES ('الْقَمَرُ', 'луна (определённая)', 'аль-къамару', 'noun', 'm', 'ق م ر', 'ق — лунная буква: артикль الْـ читается с чётким [ль], а танвин на конце слова исчезает!', 'published') RETURNING id INTO v_w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status)
  VALUES ('الشَّمْسُ', 'солнце (определённое)', 'аш-шамсу', 'noun', 'f', 'ش م س', 'ش — солнечная буква: Лям не произносится, а ش удваивается шаддой [аш-шамсу].', 'published') RETURNING id INTO v_w4;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les7, v_w1, true, 'Та-марбута ـةٌ в женском роде', 1),
    (v_les7, v_w2, true, 'Отдельная Та-марбута ةٌ после Алифа', 2),
    (v_les7, v_w3, true, 'Образец всех 14 лунных букв', 3),
    (v_les7, v_w4, true, 'Образец всех 14 солнечных букв', 4);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les7, v_sec_gram,
    'Лунные и солнечные буквы + закон: артикль الـ и танвин несовместимы!',
    'الْحُرُوفُ الْقَمَرِيَّةُ وَالشَّمْسِيَّةُ',
    'В огласованном тексте определить чтение артикля **الـ** очень легко:\n\n1. Если над **ل** стоит сукун (**الْـ**), буква лунная — читайте **[аль-]** (**الْقَمَرُ**, **الْكِتَابُ**).\n2. Если над **ل** ничего нет, а над следующей буквой стоит **шадда (ـّ)**, буква солнечная — **пропускайте ل** и удваивайте солнечную букву (**الشَّمْسُ** *[аш-шамсу]*, **السَّلَامُ** *[ас-саля̄му]*).\n\n**Золотое правило**: когда к слову прибавляется определённый артикль **الـ**, танвин на конце заменяется одной краткой гласной: **كِتَابٌ → الْكِتَابُ** (нельзя сказать *«аль-кита̄бун»*!).',
    '[
      {
        "caption": "14 лунных и 14 солнечных букв",
        "headers": ["Группа", "Буквы (14)", "Как читается الـ", "Пример"],
        "rows": [
          ["Лунные (الْقَمَرِيَّةُ)", "ا ب ج ح خ ع غ ف ق ك م ه و ي", "Чётко звучит [аль-]", "الْمَسْجِدُ [аль-масджиду]"],
          ["Солнечные (الشَّمْسِيَّةُ)", "ت ث د ذ ر ز س ش ص ض ط ظ ل ن", "Лям сливается в шадду", "الدَّرْسُ [ад-дарсу]"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "مَدْرَسَةٌ [мадрасатун]", "right": "الْمَدْرَسَةُ [аль-мадрасату]", "note": "С артиклем الْـ двойная дамма (ـٌ) превратилась в одинарную дамму (ـُ)." }
    ]'::jsonb,
    '[
      { "ar": "الشَّمْسُ وَالْقَمَرُ", "ru": "солнце и луна ([аш-шамсу ўаль-къамару])" },
      { "ar": "السَّلَامُ عَلَيْكُمْ", "ru": "мир вам ([ас-саля̄му ‘аляйкум] — س солнечная!)" }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les7, v_sec_ex, 'grammar_vocab', 'grammar_choice', 'Как правильно читается слово «الشَّمْسُ»?', 'الشَّمْسُ',
      '{"options": ["аш-шамсу (Лям сливается с солнечной буквой Шин)", "аль-шамсу", "аль-шамсун", "аш-шамсун"], "correct": 0}'::jsonb,
      'Буква ش — солнечная: Лям артикля не произносится, а ش удваивается шаддой; танвина при الـ быть не может.', 1, false, 'published', 1),
    (v_les7, v_sec_ex, 'grammar_vocab', 'grammar_choice', 'Какая форма записи верна при добавлении артикля «الـ» к слову «كِتَابٌ»?', 'كِتَابٌ',
      '{"options": ["الْكِتَابُ", "الْكِتَابٌ", "اكِتَابُ", "الْكَّتَابُ"], "correct": 0}'::jsonb,
      'Буква ك — лунная (над Лям ставится сукун الْـ), а танвин ـٌ заменяется одной даммой ـُ: الْكِتَابُ.', 1, false, 'published', 2),
    (v_les7, v_sec_ex, 'listening', 'listen_pick', 'Прослушайте слово и выберите его верное написание:', 'مَدْرَسَةٌ',
      '{"tts_text": "مَدْرَسَةٌ", "options": ["مَدْرَسَةٌ", "صَلَاةٌ", "الْقَمَرُ", "الشَّمْسُ"], "correct": 0}'::jsonb,
      'Звучит слово مَدْرَسَةٌ (школа) с Та-марбутой на конце.', 1, false, 'published', 3),
    (v_les7, v_sec_ex, 'grammar_vocab', 'matching', 'Сопоставьте слова с их переводом:', NULL,
      '{"pairs": [{"left": "مَدْرَسَةٌ", "right": "школа"}, {"left": "صَلَاةٌ", "right": "молитва, намаз"}, {"left": "الْقَمَرُ", "right": "луна"}, {"left": "الشَّمْسُ", "right": "солнце"}]}'::jsonb,
      'Обратите внимание на солнечный артикль в الشَّمْسُ и лунный в الْقَمَرُ.', 1, false, 'published', 4),
    (v_les7, v_sec_ex, 'reading', 'letter_forms', 'На каком месте в слове может стоять буква Та-марбута (ة / ـة)?', NULL,
      '{"options": ["Строго на конце слова", "Только в начале слова", "В середине слова", "В любой позиции"], "correct": 0}'::jsonb,
      'Та-марбута встречается исключительно на самом конце именных слов.', 1, false, 'published', 5),
    (v_les7, v_sec_ex, 'writing', 'dictation', 'Прослушайте слово «аш-шамсу» (солнце) и запишите или соберите его:', 'الشَّمْسُ',
      '{"tts_text": "الشَّمْسُ", "accepted": ["الشَّمْسُ", "الشمس"], "tiles": ["ال", "شَّ", "مْ", "سُ", "قَ"]}'::jsonb,
      'Даже когда Лям не произносится перед солнечной буквой, на письме артикль ال пишется полностью: الشَّمْسُ!', 2, false, 'published', 6),
    (v_les7, v_sec_ex, 'speaking', 'pronunciation_repeat', 'Прочитайте вслух пары с лунным и солнечным артиклем:', 'الْقَمَرُ · الشَّمْسُ · السَّلَامُ · الْمَدْرَسَةُ',
      '{"target_ru": "аль-къамару · аш-шамсу · ас-саля̄му · аль-мадрасату"}'::jsonb,
      'Чётко выделяйте [ль] в лунных словах и удвоение в солнечных.', 2, false, 'published', 7);

  -- Глава 2 Модуля 0.4 · Урок 8: Связное чтение предложений и выпускной диктант Уровня 0
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m04, 2,
    'Глава 2 · Связное чтение предложений, хамзатуль-васль и выпускной диктант',
    'الْفَصْلُ الثَّانِي: هَمْزَةُ الْوَصْلِ وَقِرَاءَةُ الْجُمَلِ',
    'Переход от чтения отдельных слов к беглому чтению предложений',
    'published', 2
  )
  ON CONFLICT (module_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_c04_2;

  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c04_2, 1,
    'Урок 8 · Чтение первых предложений, связывание слов и диктант',
    'الدَّرْسُ الثَّامِنُ: قِرَاءَةُ الْجُمَلِ وَالْإِمْلَاءُ',
    'standard',
    'Выпускной урок Уровня 0: связывание слов через соединительную хамзу (хамзатуль-васль), твёрдое и мягкое чтение имени Аллаха, пауза в конце фразы (вакф) и чтение первого связного текста.',
    20, 'published', 8
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les8;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les8;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les8;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les8;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les8;
  DELETE FROM public.exercises WHERE lesson_id = v_les8;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les8, 'dialog', 'Практикум чтения первых предложений', 'نَصُّ الْقِرَاءَةِ الْأَوَّلُ', 1)
  RETURNING id INTO v_sec_main;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les8, 'vocabulary', 'Слова урока', 'مُفْرَدَاتُ الدَّرْسِ', 2) RETURNING id INTO v_sec_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les8, 'grammar', 'Связывание слов в потоке речи и пауза (вакф)', 'وَصْلُ الْكَلِمَاتِ وَالْوَقْفُ', 3) RETURNING id INTO v_sec_gram;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les8, 'exercises', 'Итоговые упражнения и диктант', 'تَدْرِيبَاتٌ خِتَامِيَّةٌ', 4) RETURNING id INTO v_sec_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les8, 'final_check', 'Выпускная проверка Уровня 0', 'اخْتِبَارُ الْمُسْتَوَى التَّمْهِيدِيِّ', 5) RETURNING id INTO v_sec_chk;

  -- Строки для чтения вслух (Устаз Мансур и Ясир читают первые связные предложения)
  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les8, v_sec_main, v_mansur, 'a', 'مَنْصُورٌ', 'm',
      'بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيمِ.',
      'С именем Аллаха, Милостивого, Милующего.',
      'بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيمِ.', 1),
    (v_les8, v_sec_main, v_yasir, 'b', 'يَاسِرٌ', 'm',
      'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ.',
      'Хвала Аллаху — Господу миров.',
      'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ.', 2),
    (v_les8, v_sec_main, v_mansur, 'a', 'مَنْصُورٌ', 'm',
      'الْعِلْمُ نُورٌ، وَالْكِتَابُ مُفِيدٌ.',
      'Знание — свет, а книга полезна.',
      'الْعِلْمُ نُورٌ، {br:220} وَالْكِتَابُ مُفِيدٌ.', 3),
    (v_les8, v_sec_main, v_yasir, 'b', 'يَاسِرٌ', 'm',
      'أَنَا أَقْرَأُ الدَّرْسَ وَأَكْتُبُ بِالْقَلَمِ.',
      'Я читаю урок и пишу ручкой.',
      '{ph:ˈʔa.na|أَنَا} أَقْرَأُ الدَّرْسَ وَأَكْتُبُ بِالْقَلَمِ.', 4),
    (v_les8, v_sec_main, v_mansur, 'a', 'مَنْصُورٌ', 'm',
      'أَحْسَنْتَ يَا يَاسِرُ! قِرَاءَتُكَ صَحِيحَةٌ وَوَاضِحَةٌ.',
      'Молодец, Ясир! Твоё чтение правильное и ясное.',
      'أَحْسَنْتَ يَا يَاسِرُ! {br:200} قِرَاءَتُكَ صَحِيحَةٌ وَوَاضِحَةٌ.', 5),
    (v_les8, v_sec_main, v_yasir, 'b', 'يَاسِرٌ', 'm',
      'شُكْرًا يَا أُسْتَاذُ، بَارَكَ اللَّهُ فِيكَ!',
      'Спасибо, устаз, да благословит вас Аллах!',
      'شُكْرًا يَا أُسْتَاذُ، {br:180} بَارَكَ اللَّهُ فِيكَ!', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('عِلْمٌ', 'знание, наука', '‘ильмун', 'noun', 'm', 'عُلُومٌ', 'ع ل م', 'От того же корня ع-ل-م, что и مُعَلِّمٌ (учитель) и عَلَّمَ (обучил).', 'published') RETURNING id INTO v_w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status)
  VALUES ('مُفِيدٌ', 'полезный', 'муфӣдун', 'adj', 'm', 'ف ي د', 'Прилагательное с долгим слогом فِي [фӣ].', 'published') RETURNING id INTO v_w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَقْرَأُ', 'я читаю', 'акъра’у', 'verb', 'ق ر أ', 'Глагол настоящего времени 1-го лица с двумя хамзами (в начале и на конце).', 'published') RETURNING id INTO v_w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَكْتُبُ', 'я пишу', 'актубу', 'verb', 'ك ت ب', 'Образован от уже знакомого глагола كَتَبَ (написал).', 'published') RETURNING id INTO v_w4;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les8, v_w1, true, 'الْعِلْمُ نُورٌ — Знание — свет', 1),
    (v_les8, v_w2, true, 'الْكِتَابُ مُفِيدٌ — Книга полезна', 2),
    (v_les8, v_w3, true, 'أَنَا أَقْرَأُ — Я читаю', 3),
    (v_les8, v_w4, true, 'أَنَا أَكْتُبُ — Я пишу', 4);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les8, v_sec_gram,
    'Три секрета плавного чтения арабских предложений',
    'هَمْزَةُ الْوَصْلِ وَلَفْظُ الْجَلَالَةِ وَالْوَقْفُ',
    '1. **Соединительная хамза (хамзатуль-васль)** в артикле **الـ**: когда перед словом с артиклем стоит другое слово или союз **وَ** («и»), начальный звук *[а]* у артикля **пропадает**, и мы сразу переходим к сукуну или шадде: **وَالْكِتَابُ** читается **[ўаль-кита̄бу]**, а не *«ўа аль-кита̄бу»*!\n2. **Имя Всевышнего (اللَّه)**: после **фатхи** и **даммы** удвоенная Лям читается **твёрдо** (*[ба̄рака-Лла̄hу]*, *[расӯлю-Лла̄hи]*), а после **кясры** — **мягко** (*[бисми-лля̄hи]*, *[ли-лля̄hи]*).\n3. **Пауза в конце фразы (вакф)**: при полной остановке на точке последняя краткая огласовка может опускаться, а Та-марбута (**ـةٌ**) звучит как лёгкое **[-аh]**.',
    '[
      {
        "caption": "Примеры связывания слов в потоке речи",
        "headers": ["Запись", "Отдельно было бы", "Связное чтение (васль)"],
        "rows": [
          ["وَالْكِتَابُ", "وَ + الْكِتَابُ", "ўаль-кита̄бу"],
          ["بِالْقَلَمِ", "بِ + الْقَلَمِ", "биль-къалями (ручкой)"],
          ["بِسْمِ اللَّهِ", "кясра перед اللَّه", "бисми-лля̄hи (мягкая Лям)"],
          ["بَارَكَ اللَّهُ", "фатха перед اللَّه", "ба̄рака-Лла̄hу (твёрдая Лям)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "بِسْمِ اللَّهِ (мягко после кясры ـِ)", "right": "وَرَحْمَةُ اللَّهِ (твёрдо после даммы ـُ)", "note": "Предыдущая гласная определяет твёрдость или мягкость чтения имени اللَّه." }
    ]'::jsonb,
    '[
      { "ar": "الْعِلْمُ نُورٌ، وَالْكِتَابُ مُفِيدٌ.", "ru": "Знание — свет, а книга полезна." },
      { "ar": "أَنَا أَقْرَأُ الدَّرْسَ وَأَكْتُبُ بِالْقَلَمِ.", "ru": "Я читаю урок и пишу ручкой." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les8, v_sec_ex, 'reading', 'reading_comprehension', 'Прочитайте предложение и выберите его точный перевод:', 'الْعِلْمُ نُورٌ، وَالْكِتَابُ مُفِيدٌ.',
      '{"passage_ru": "", "options": ["Знание — свет, а книга полезна.", "Учитель в мечети, а ученик в школе.", "Солнце большое, а луна полная.", "Я пишу письмо ручкой."], "correct": 0}'::jsonb,
      'الْعِلْمُ (знание) نُورٌ (свет), وَالْكِتَابُ (а книга) مُفِيدٌ (полезна).', 1, false, 'published', 1),
    (v_les8, v_sec_ex, 'grammar_vocab', 'grammar_choice', 'Как правильно связываются слова при чтении в сочетании «وَالْكِتَابُ»?', 'وَالْكِتَابُ',
      '{"options": ["ўаль-кита̄бу (гласный [а] артикля выпадает в потоке речи)", "ўа-аль-кита̄бу", "ўа-кита̄бун", "ўаль-кита̄бун"], "correct": 0}'::jsonb,
      'Соединительная хамза артикля الـ в середине фразы не читается: звук وَ сразу переходит к لْ [ўаль-кита̄бу].', 2, false, 'published', 2),
    (v_les8, v_sec_ex, 'grammar_vocab', 'grammar_choice', 'В каком из двух сочетаний удвоенная Лям в имени «اللَّه» читается ТВЁРДО?', NULL,
      '{"options": ["بَارَكَ اللَّهُ (после фатхи)", "بِسْمِ اللَّهِ (после кясры)", "لِلَّهِ (после кясры)", "Во всех случаях одинаково мягко"], "correct": 0}'::jsonb,
      'После фатхи и даммы имя اللَّه читается твёрдо (тафхим), а после кясры — мягко (таркик).', 2, false, 'published', 3),
    (v_les8, v_sec_ex, 'listening', 'listen_pick', 'Прослушайте предложение и выберите услышанную фразу:', 'الْعِلْمُ نُورٌ.',
      '{"tts_text": "الْعِلْمُ نُورٌ.", "options": ["الْعِلْمُ نُورٌ.", "الْكِتَابُ كَبِيرٌ.", "الْمَسْجِدُ قَرِيبٌ.", "الشَّمْسُ وَالْقَمَرُ."], "correct": 0}'::jsonb,
      'Прозвучало предложение: الْعِلْمُ نُورٌ (Знание — свет).', 1, false, 'published', 4),
    (v_les8, v_sec_ex, 'writing', 'build_sentence', 'Соберите из слов предложение «Знание — свет, а книга полезна»:', NULL,
      '{"target_tokens": ["الْعِلْمُ", "نُورٌ،", "وَالْكِتَابُ", "مُفِيدٌ."], "distractors": ["قَلَمٌ", "بِنْتٌ"]}'::jsonb,
      'Два простых именных предложения, соединённых союзом وَ: الْعِلْمُ نُورٌ، وَالْكِتَابُ مُفِيدٌ.', 2, false, 'published', 5),
    (v_les8, v_sec_ex, 'grammar_vocab', 'matching', 'Соедините слова выпускного урока с переводом:', NULL,
      '{"pairs": [{"left": "عِلْمٌ", "right": "знание"}, {"left": "مُفِيدٌ", "right": "полезный"}, {"left": "أَقْرَأُ", "right": "я читаю"}, {"left": "أَكْتُبُ", "right": "я пишу"}]}'::jsonb,
      'Эти слова пригодятся вам с первых же уроков Уровня 1!', 1, false, 'published', 6),
    (v_les8, v_sec_ex, 'writing', 'translate_sentence', 'Запишите по-арабски фразу «Знание — свет» (можно с помощью опорных слов или клавиатуры):', NULL,
      '{"accepted": ["الْعِلْمُ نُورٌ", "العلم نور", "الْعِلْمُ نُورٌ."], "hint_words": ["الْعِلْمُ", "نُورٌ", "الْكِتَابُ", "مُفِيدٌ"]}'::jsonb,
      'Подлежащее определено артиклем الْعِلْمُ, а сказуемое стоит с танвином: نُورٌ.', 2, false, 'published', 7),
    (v_les8, v_sec_ex, 'speaking', 'pronunciation_repeat', 'Прочитайте вслух связно и чётко два предложения целиком:', 'الْعِلْمُ نُورٌ، وَالْكِتَابُ مُفِيدٌ. أَنَا أَقْرَأُ الدَّرْسَ وَأَكْتُبُ بِالْقَلَمِ.',
      '{"target_ru": "аль-‘ильму нӯрун, ўаль-кита̄бу муфӣдун. ана акъра’у д-дарса ўа актубу биль-къалями"}'::jsonb,
      'Обратите внимание на связывание أَقْرَأُ الدَّرْسَ [акъра’у д-дарса] и بِالْقَلَمِ [биль-къалями].', 2, false, 'published', 8);

  -- Экзамены по новым модулям Уровня 0 (0.2, 0.3, 0.4)
  INSERT INTO public.exams (id, scope, level_id, module_id, title, config, time_limit_min, pass_pct, status)
  VALUES
    ('00000000-0000-4000-a000-000000000022', 'module', v_l0, v_m02, 'Экзамен после Модуля 0.2 · Гортанные и твёрдые буквы', '{"question_count": 10}'::jsonb, 12, 80, 'published'),
    ('00000000-0000-4000-a000-000000000023', 'module', v_l0, v_m03, 'Экзамен после Модуля 0.3 · Все 28 букв, шадда, танвин и мадд', '{"question_count": 10}'::jsonb, 12, 80, 'published'),
    ('00000000-0000-4000-a000-000000000024', 'module', v_l0, v_m04, 'Экзамен после Модуля 0.4 · Артикль الـ и чтение предложений', '{"question_count": 10}'::jsonb, 15, 85, 'published')
  ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, status = 'published';

END $$;
