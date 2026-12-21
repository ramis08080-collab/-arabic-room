-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 1 · Модуль 1.1 · Глава 3 (Уроки 9–12)
-- Тема: Учебный класс, предлоги места, конструкция аль-идафа («книга ученика»),
-- завершение Модуля 1.1, сура «Та Ха» (20:114) и хадис аль-Бухари № 5027
-- ============================================================================

DO $$
DECLARE
  v_l1 integer;
  v_m11 integer;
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
  v_s_d2 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_taha uuid;
  v_src_hadith_quran uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer; w9 integer; w10 integer;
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
    v_m11, 3,
    'Глава 3 · Учебный класс, библиотека и путь к знаниям',
    'الْفَصْلُ الثَّالِثُ: الْفَصْلُ الدِّرَاسِيُّ وَطَرِيقُ الْعِلْمِ',
    'Предметы класса, предлоги места и изафетное сочетание (аль-идафа)',
    'published', 3
  )
  ON CONFLICT (module_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_c3;

  -- ==========================================================================
  -- УРОК 9 · Что лежит на парте? (هٰذَا كِتَابٌ vs هٰذَا الْكِتَابُ جَدِيدٌ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c3, 1,
    'Урок 9 · Что лежит на парте?',
    'الدَّرْسُ التَّاسِعُ: مَا هٰذَا؟ هٰذَا الْكِتَابُ جَدِيدٌ',
    'standard',
    'Ясир, Тарик, Марьям и устаза Сальма в учебной аудитории. Предметы класса, вопрос مَا هٰذَا / مَا هٰذِهِ и важное различие между «هٰذَا كِتَابٌ» (это книга) и «هٰذَا الْكِتَابُ جَدِيدٌ» (эта книга новая).',
    18, 'published', 9
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les9;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les9;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les9;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les9;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les9;
  DELETE FROM public.exercises WHERE lesson_id = v_les9;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les9, 'dialog', 'Сцена 1 · Ясир и Тарик готовятся к уроку', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les9, 'dialog', 'Сцена 2 · В женской аудитории', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les9, 'vocabulary', 'Словарь урока (9 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les9, 'grammar', 'Конструкция «Это книга» (هٰذَا كِتَابٌ) vs «Эта книга…» (هٰذَا الْكِتَابُ…)', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les9, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les9, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les9, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'مَا هٰذَا يَا يَاسِرُ؟ أَهٰذَا كِتَابٌ؟', 'Что это, Ясир? Это книга?', 'مَا هٰذَا يَا يَاسِرُ؟ {br:180} أَهٰذَا كِتَابٌ؟', 1),
    (v_les9, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'لَا، هٰذَا دَفْتَرٌ. هٰذَا الدَّفْتَرُ جَدِيدٌ، وَهٰذَا الْكِتَابُ مُفِيدٌ.', 'Нет, это тетрадь. Эта тетрадь новая, а эта книга полезная.', 'لَا، {br:140} هٰذَا دَفْتَرٌ. {br:180} هٰذَا الدَّفْتَرُ جَدِيدٌ، وَهٰذَا الْكِتَابُ مُفِيدٌ.', 2),
    (v_les9, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'وَمَا هٰذِهِ؟ هٰذِهِ حَقِيبَةٌ جَمِيلَةٌ، وَالْمَكْتَبُ وَالْكُرْسِيُّ جَدِيدَانِ.', 'А что это? Это красивая сумка, и парта со стулом удобные и новые.', 'وَمَا هٰذِهِ؟ {br:160} هٰذِهِ حَقِيبَةٌ جَمِيلَةٌ، {br:180} وَالْمَكْتَبُ وَالْكُرْسِيُّ جَدِيدَانِ.', 3),

    (v_les9, v_s_d2, v_salma,  'a', 'سَلْمَى', 'f', 'انْظُرِي يَا مَرْيَمُ: هٰذِهِ السَّبُّورَةُ كَبِيرَةٌ، وَهٰذِهِ الْوَرَقَةُ نَظِيفَةٌ.', 'Посмотри, Марьям: эта классная доска большая, а этот лист бумаги чистый.', 'انْظُرِي يَا مَرْيَمُ: {br:180} هٰذِهِ السَّبُّورَةُ كَبِيرَةٌ، وَهٰذِهِ الْوَرَقَةُ نَظِيفَةٌ.', 4),
    (v_les9, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ! الْبَابُ مُغْلَقٌ، وَالنَّافِذَةُ مَفْتُوحَةٌ.', 'Да, устаза! Дверь закрыта, а окно открыто.', 'نَعَمْ يَا أُسْتَاذَةُ! {br:180} الْبَابُ مُغْلَقٌ، وَالنَّافِذَةُ مَفْتُوحَةٌ.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, grammar_notes, status) VALUES
    ('دَفْتَرٌ', 'тетрадь', 'дафтарун', 'noun', 'm', 'دَفَاتِرُ', 'Предмет мужского рода (без ـة): هٰذَا دَفْتَرٌ جَدِيدٌ.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('وَرَقَةٌ', 'лист бумаги, страница', 'ўаракъатун', 'noun', 'f', 'أَوْرَاقٌ', 'و ر ق', 'Женский род на ـة: هٰذِهِ وَرَقَةٌ.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('حَقِيبَةٌ', 'сумка, портфель, рюкзак', 'х̣акъӣбатун', 'noun', 'f', 'حَقَائِبُ', 'ح ق ب', 'Женский род: هٰذِهِ الْحَقِيبَةُ كَبِيرَةٌ.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مَكْتَبٌ', 'письменный стол, парта; офис', 'мактабун', 'noun', 'm', 'مَكَاتِبُ', 'ك ت ب', 'Имя места (модель مَفْعَلٌ) от глагола كَتَبَ — «место, где пишут»!', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('كُرْسِيٌّ', 'стул, кресло', 'курсиййун', 'noun', 'm', 'كَرَاسِيُّ', 'ك ر س', 'Оканчивается на удвоенную Йа с шаддой.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, grammar_notes, status) VALUES
    ('سَبُّورَةٌ', 'классная доска', 'саббӯратун', 'noun', 'f', 'سَبُّورَاتٌ', 'Буква Ба удвоена шаддой с даммой, затем долгая Вав: [саббӯратун].', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('نَافِذَةٌ', 'окно', 'на̄физатун', 'noun', 'f', 'نَوَافِذُ', 'ن ف ذ', 'Женский род: النَّافِذَةُ مَفْتُوحَةٌ (окно открыто).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مَفْتُوحٌ', 'открытый', 'мафтӯх̣ун', 'adj', 'm', 'ف ت ح', 'Страдательное причастие модели مَفْعُولٌ от корня ف-ت-ح (открывать). Ж.р. مَفْتُوحَةٌ.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مُغْلَقٌ', 'закрытый, запертый', 'мугълякъун', 'adj', 'm', 'غ ل ق', 'Женский род: مُغْلَقَةٌ (الْبَابُ مُغْلَقٌ — дверь закрыта).', 'published') RETURNING id INTO w9;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'هٰذَا دَفْتَرٌ، وَهٰذَا الدَّفْتَرُ جَدِيدٌ.', 'Это тетрадь, и эта тетрадь новая.', 'هٰذَا دَفْتَرٌ، {br:180} وَهٰذَا الدَّفْتَرُ جَدِيدٌ.', 1),
    (w7, 'الْبَابُ مُغْلَقٌ، وَالنَّافِذَةُ مَفْتُوحَةٌ.', 'Дверь закрыта, а окно открыто.', 'الْبَابُ مُغْلَقٌ، {br:180} وَالنَّافِذَةُ مَفْتُوحَةٌ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les9, w1, true, 'Предмет м.р. (в арабском!)', 1),
    (v_les9, w2, true, 'Лист бумаги (ж.р.)', 2),
    (v_les9, w3, true, 'Сумка, портфель (ж.р.)', 3),
    (v_les9, w4, true, 'Место письма — стол, парта', 4),
    (v_les9, w5, true, 'Стул', 5),
    (v_les9, w6, true, 'Классная доска', 6),
    (v_les9, w7, true, 'Окно (ж.р.)', 7),
    (v_les9, w8, true, 'مَفْتُوحٌ / مَفْتُوحَةٌ', 8),
    (v_les9, w9, true, 'مُغْلَقٌ / مُغْلَقَةٌ', 9);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les9, v_s_gr,
    'Тончайший секрет синтаксиса: «هٰذَا كِتَابٌ» vs «هٰذَا الْكِتَابُ جَدِيدٌ»',
    'الْبَدَلُ بَعْدَ اسْمِ الْإِشَارَةِ',
    'Сравните две конструкции, в которых наличие артикля **الـ** полностью меняет роль слова в предложении:\n\n1. **هٰذَا كِتَابٌ.** (*Это — книга.*)\n   После **هٰذَا** стоит слово **БЕЗ артикля الـ** с танвином. Это уже готовое законченное предложение (*هٰذَا* — подлежащее, *كِتَابٌ* — сказуемое).\n2. **هٰذَا الْكِتَابُ جَدِيدٌ.** (*Эта книга — новая.*)\n   Если сразу после **هٰذَا / هٰذِهِ** поставить слово **С артиклем الـ** (**هٰذَا الْكِتَابُ** — *эта книга*, **هٰذِهِ الْحَقِيبَةُ** — *эта сумка*), они сливаются в единую группу подлежащего, которая ждёт сказуемое (**جَدِيدٌ**)!',
    '[
      {
        "caption": "Сравнение двух указательных моделей",
        "headers": ["Готовое предложение («Это — ...»)", "Подлежащее + сказуемое («Этот ... — какой?»)"],
        "rows": [
          ["هٰذَا دَفْتَرٌ. (Это тетрадь.)", "هٰذَا الدَّفْتَرُ جَدِيدٌ. (Эта тетрадь новая.)"],
          ["هٰذِهِ حَقِيبَةٌ. (Это сумка.)", "هٰذِهِ الْحَقِيبَةُ كَبِيرَةٌ. (Эта сумка большая.)"],
          ["هٰذِهِ نَافِذَةٌ. (Это окно.)", "هٰذِهِ النَّافِذَةُ مَفْتُوحَةٌ. (Это окно открыто.)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "هٰذَا دَفْتَرٌ (м.р. в арабском!)", "right": "هٰذِهِ سَبُّورَةٌ (ж.р. в арабском)", "note": "Не переносите род из русского языка: «тетрадь» в русском ж.р., а دَفْتَرٌ в арабском — мужского рода!" }
    ]'::jsonb,
    '[
      { "ar": "مَا هٰذَا؟ — هٰذَا مَكْتَبٌ.", "ru": "Что это? — Это письменный стол." },
      { "ar": "هٰذَا الْمَكْتَبُ كَبِيرٌ، وَهٰذِهِ السَّبُّورَةُ جَدِيدَةٌ.", "ru": "Этот стол большой, а эта доска новая." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les9, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу в женской аудитории: что закрыто, а что открыто?', NULL,
      '{"options": ["Дверь закрыта (الْبَابُ مُغْلَقٌ), а окно открыто (النَّافِذَةُ مَفْتُوحَةٌ)", "И дверь, и окно открыты", "Дверь открыта, а окно закрыто", "Окна в классе нет"], "correct": 0}'::jsonb,
      'Марьям говорит: الْبَابُ مُغْلَقٌ، وَالنَّافِذَةُ مَفْتُوحَةٌ.', 1, false, 'published', 1),
    (v_les9, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Как правильно перевести предложение «Эта тетрадь новая»?', NULL,
      '{"options": ["هٰذَا الدَّفْتَرُ جَدِيدٌ.", "هٰذِهِ الدَّفْتَرُ جَدِيدَةٌ.", "هٰذَا دَفْتَرٌ الْجَدِيدُ.", "هٰذَا الدَّفْتَرُ الْجَدِيدُ."], "correct": 0}'::jsonb,
      'Слово دَفْتَرٌ мужского рода → هٰذَا الدَّفْتَرُ («эта тетрадь»), а сказуемое стоит без артикля: جَدِيدٌ.', 2, false, 'published', 2),
    (v_les9, v_s_ex, 'grammar_vocab', 'ar2ru', 'От глагола «كَتَبَ» (писать) образовано имя места «مَكْتَبٌ». Что оно означает?', 'مَكْتَبٌ',
      '{"options": ["письменный стол, парта, офис", "стул", "окно", "сумка"], "correct": 0}'::jsonb,
      'Приставка مَـ образует имя места: مَكْتَبٌ — место письма (письменный стол, офис).', 1, false, 'published', 3),
    (v_les9, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'الْبَابُ مُغْلَقٌ، وَالنَّافِذَةُ مَفْتُوحَةٌ.',
      '{"tts_text": "الْبَابُ مُغْلَقٌ، وَالنَّافِذَةُ مَفْتُوحَةٌ.", "options": ["الْبَابُ مُغْلَقٌ، وَالنَّافِذَةُ مَفْتُوحَةٌ.", "هٰذَا الدَّفْتَرُ جَدِيدٌ.", "هٰذِهِ السَّبُّورَةُ كَبِيرَةٌ.", "هٰذِهِ حَقِيبَةٌ جَمِيلَةٌ."], "correct": 0}'::jsonb,
      'Прозвучало: الْبَابُ مُغْلَقٌ، وَالنَّافِذَةُ مَفْتُوحَةٌ.', 1, false, 'published', 4),
    (v_les9, v_s_ex, 'grammar_vocab', 'fill_blank', 'Выберите правильное указательное местоимение для слова «حَقِيبَةٌ» (сумка): «___ الْحَقِيبَةُ جَمِيلَةٌ.»', '___ الْحَقِيبَةُ جَمِيلَةٌ.',
      '{"options": ["هٰذِهِ", "هٰذَا", "هُوَ", "مَنْ"], "correct": 0}'::jsonb,
      'Слово الْحَقِيبَةُ женского рода (на ـة), поэтому перед ним ставится هٰذِهِ.', 1, false, 'published', 5),
    (v_les9, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Эта книга полезная»:', NULL,
      '{"target_tokens": ["هٰذَا", "الْكِتَابُ", "مُفِيدٌ."], "distractors": ["هٰذِهِ", "كِتَابٌ", "مُفِيدَةٌ."]}'::jsonb,
      'هٰذَا الْكِتَابُ («эта книга») + сказуемое مُفِيدٌ.', 2, false, 'published', 6),
    (v_les9, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте предметы аудитории с их переводом:', NULL,
      '{"pairs": [{"left": "دَفْتَرٌ", "right": "тетрадь"}, {"left": "حَقِيبَةٌ", "right": "сумка, портфель"}, {"left": "سَبُّورَةٌ", "right": "классная доска"}, {"left": "نَافِذَةٌ", "right": "окно"}]}'::jsonb,
      'Отлично!', 1, false, 'published', 7),
    (v_les9, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Дверь открыта»', NULL,
      '{"accepted": ["الْبَابُ مَفْتُوحٌ", "الباب مفتوح", "الْبَابُ مَفْتُوحٌ."], "hint_words": ["الْبَابُ", "مَفْتُوحٌ", "مُغْلَقٌ", "مَفْتُوحَةٌ"]}'::jsonb,
      'الْبَابُ мужского рода → مَفْتُوحٌ.', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 10 · Где моя тетрадь? (Предлоги и обстоятельства места)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c3, 2,
    'Урок 10 · Где моя тетрадь? Предлоги места',
    'الدَّرْسُ الْعَاشِرُ: أَيْنَ دَفْتَرِي؟ ظُرُوفُ الْمَكَانِ',
    'standard',
    'Поиск словаря, ручки и ключа в учебной комнате. Предлоги и обстоятельства места عَلَى (на), تَحْتَ (под), أَمَامَ (перед), خَلْفَ (за), بِجَانِبِ (рядом с), слова هُنَا / هُنَاكَ и инверсия «عَلَى الْمَكْتَبِ كِتَابٌ».',
    18, 'published', 10
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les10;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les10;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les10;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les10;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les10;
  DELETE FROM public.exercises WHERE lesson_id = v_les10;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les10, 'dialog', 'Сцена 1 · Поиск словаря и ручки', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les10, 'dialog', 'Сцена 2 · Где ключ от аудитории?', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les10, 'vocabulary', 'Словарь урока (10 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les10, 'grammar', 'Предлоги места и порядок слов «На столе — книга» (عَلَى الْمَكْتَبِ كِتَابٌ)', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les10, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les10, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les10, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'أَيْنَ مُعْجَمِي يَا طَارِقُ؟ هَلْ هُوَ فِي الْحَقِيبَةِ؟', 'Где мой словарь, Тарик? Он в сумке?', 'أَيْنَ مُعْجَمِي يَا طَارِقُ؟ {br:180} هَلْ هُوَ فِي الْحَقِيبَةِ؟', 1),
    (v_les10, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'لَا، الْمُعْجَمُ هُنَا عَلَى الْمَكْتَبِ، وَقَلَمُكَ تَحْتَ الدَّفْتَرِ.', 'Нет, словарь здесь на столе, а твоя ручка под тетрадью.', 'لَا، {br:140} الْمُعْجَمُ هُنَا عَلَى الْمَكْتَبِ، {br:180} وَقَلَمُكَ تَحْتَ الدَّفْتَرِ.', 2),
    (v_les10, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'شُكْرًا يَا أَخِي! وَعَلَى الْمَكْتَبِ وَرَقَةٌ جَدِيدَةٌ أَيْضًا.', 'Спасибо, брат мой! И на столе есть также новый лист бумаги.', 'شُكْرًا يَا أَخِي! {br:180} وَعَلَى الْمَكْتَبِ وَرَقَةٌ جَدِيدَةٌ أَيْضًا.', 3),

    (v_les10, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'يَا مَرْيَمُ، أَيْنَ الْحَقِيبَةُ وَأَيْنَ الْمِفْتَاحُ؟', 'Марьям, где сумка и где ключ?', 'يَا مَرْيَمُ، {br:160} أَيْنَ الْحَقِيبَةُ وَأَيْنَ الْمِفْتَاحُ؟', 4),
    (v_les10, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'الْحَقِيبَةُ أَمَامَ الْكُرْسِيِّ، وَالْمِفْتَاحُ هُنَاكَ بِجَانِبِ الْبَابِ.', 'Сумка перед стулом, а ключ вон там рядом с дверью.', 'الْحَقِيبَةُ أَمَامَ الْكُرْسِيِّ، {br:180} وَالْمِفْتَاحُ هُنَاكَ بِجَانِبِ الْبَابِ.', 5),
    (v_les10, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'وَأَيْنَ الْمَسْجِدُ؟ هَلْ هُوَ بَعِيدٌ؟ — لَا، هُوَ قَرِيبٌ خَلْفَ الْمَرْكَزِ.', 'А где мечеть? Она далеко? — Нет, она близко, позади центра.', 'وَأَيْنَ الْمَسْجِدُ؟ هَلْ هُوَ بَعِيدٌ؟ {br:200} لَا، هُوَ قَرِيبٌ خَلْفَ الْمَرْكَزِ.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('عَلَى', 'на, поверх', '‘аля̄', 'preposition', 'Пишется с алиф максурой (ى); ставит следующее имя в родительный падеж с кясрой: عَلَى الْمَكْتَبِ.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('تَحْتَ', 'под', 'тах̣та', 'preposition', 'Обстоятельство места; следующее за ним слово тоже стоит в родительном падеже с кясрой: تَحْتَ الدَّفْتَرِ.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('أَمَامَ', 'перед, напротив', 'ама̄ма', 'preposition', 'أَمَامَ السَّبُّورَةِ — перед доской.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('خَلْفَ', 'позади, за', 'хальфа', 'preposition', 'خَلْفَ الْمَرْكَزِ — позади центра.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('بِجَانِبِ', 'рядом с, около', 'би-джа̄ниби', 'preposition', 'ج ن ب', 'بِجَانِبِ الْبَابِ — рядом с дверью.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('هُنَا', 'здесь, тут', 'hуна̄', 'particle', 'Указывает на близкое место.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('هُنَاكَ', 'там; имеется', 'hуна̄ка', 'particle', 'Указывает на удалённое место (هُنَاكَ — там).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مُعْجَمٌ', 'словарь', 'му‘джамун', 'noun', 'm', 'مَعَاجِمُ', 'ع ج م', 'Толковый или переводной словарь языка.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مِفْتَاحٌ', 'ключ', 'мифта̄х̣ун', 'noun', 'm', 'مَفَاتِيحُ', 'ف ت ح', 'Имя орудия (модель مِفْعَالٌ) от корня ف-ت-ح (открывать, ср. مَفْتُوحٌ)!', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('قَرِيبٌ / بَعِيدٌ', 'близкий / далёкий', 'къарӣбун / ба‘ӣдун', 'adj', 'm', 'ق ر ب', 'Пара антонимов (ж.р. قَرِيبَةٌ / بَعِيدَةٌ).', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'الْكِتَابُ عَلَى الْمَكْتَبِ، وَالْحَقِيبَةُ تَحْتَ الْمَكْتَبِ.', 'Книга на столе, а сумка под столом.', 'الْكِتَابُ عَلَى الْمَكْتَبِ، {br:180} وَالْحَقِيبَةُ تَحْتَ الْمَكْتَبِ.', 1),
    (w9, 'الْمِفْتَاحُ هُنَاكَ بِجَانِبِ الْبَابِ.', 'Ключ там, рядом с дверью.', 'الْمِفْتَاحُ هُنَاكَ بِجَانِبِ الْبَابِ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les10, w1, true, 'Предлог «на»', 1),
    (v_les10, w2, true, 'Обстоятельство «под»', 2),
    (v_les10, w3, true, 'Обстоятельство «перед»', 3),
    (v_les10, w4, true, 'Обстоятельство «позади, за»', 4),
    (v_les10, w5, true, 'Выражение «рядом с»', 5),
    (v_les10, w6, true, 'Наречие «здесь»', 6),
    (v_les10, w7, true, 'Наречие «там»', 7),
    (v_les10, w8, true, 'Словарь', 8),
    (v_les10, w9, true, 'Ключ (корень ف ت ح)', 9),
    (v_les10, w10, true, 'Близкий / далёкий', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les10, v_s_gr,
    'Предлоги места и порядок слов: «الْكِتَابُ عَلَى الْمَكْتَبِ» vs «عَلَى الْمَكْتَبِ كِتَابٌ»',
    'ظُرُوفُ الْمَكَانِ وَتَقْدِيمُ الْخَبَرِ',
    '1. После всех слов места — **فِي** (*в*), **عَلَى** (*на*), **تَحْتَ** (*под*), **أَمَامَ** (*перед*), **خَلْفَ** (*за*), **بِجَانِبِ** (*рядом с*) — существительное всегда ставится в **родительный падеж с кясрой**: **عَلَى الْمَكْتَبِ**, **أَمَامَ الْكُرْسِيِّ**.\n2. **Порядок слов зависит от определённости предмета** (точно как в русском языке!):\n   - Если предмет **известный** (с артиклем **الـ**), он стоит в начале: **الْكِتَابُ عَلَى الْمَكْتَبِ.** (*Книга — на столе.*)\n   - Если предмет **новый, неопределённый** (с танвином), в арабском предложении вперёд выносится место: **عَلَى الْمَكْتَبِ كِتَابٌ.** (*На столе [лежит какая-то] книга.* Нельзя начинать предложение с неопределённого *«كِتَابٌ عَلَى الْمَكْتَبِ»*!).',
    '[
      {
        "caption": "Пять главных ориентиров пространства (+ родительный падеж с кясрой)",
        "headers": ["Слово", "Значение", "Пример с родительным падежом"],
        "rows": [
          ["عَلَى", "на", "عَلَى الْمَكْتَبِ (на столе)"],
          ["تَحْتَ", "под", "تَحْتَ الدَّفْتَرِ (под тетрадью)"],
          ["أَمَامَ", "перед", "أَمَامَ السَّبُّورَةِ (перед доской)"],
          ["خَلْفَ", "позади, за", "خَلْفَ الْمَرْكَزِ (позади центра)"],
          ["بِجَانِبِ", "рядом с", "بِجَانِبِ الْبَابِ (рядом с дверью)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "الْكِتَابُ عَلَى الْمَكْتَبِ. (Книга на столе.)", "right": "عَلَى الْمَكْتَبِ كِتَابٌ. (На столе [есть] книга.)", "note": "Неопределённое подлежащее (كِتَابٌ) пропускает обстоятельство места вперёд." }
    ]'::jsonb,
    '[
      { "ar": "أَيْنَ الْمُعْجَمُ؟ — هُوَ هُنَا عَلَى الْمَكْتَبِ.", "ru": "Где словарь? — Он здесь на столе." },
      { "ar": "أَمَامَ الْمَسْجِدِ شَجَرَةٌ، وَخَلْفَ الْمَرْكَزِ مَدْرَسَةٌ.", "ru": "Перед мечетью дерево, а за центром школа." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les10, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу: где оказалась ручка Ясира?', NULL,
      '{"options": ["Под тетрадью (تَحْتَ الدَّفْتَرِ)", "Внутри сумки", "В мечети", "У двери"], "correct": 0}'::jsonb,
      'Тарик говорит: وَقَلَمُكَ تَحْتَ الدَّفْتَرِ.', 1, false, 'published', 1),
    (v_les10, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Как грамматически правильно сказать по-арабски «На столе (есть какая-то) книга»?', NULL,
      '{"options": ["عَلَى الْمَكْتَبِ كِتَابٌ.", "كِتَابٌ عَلَى الْمَكْتَبِ.", "عَلَى الْمَكْتَبُ كِتَابٌ.", "عَلَى الْمَكْتَبِ الْكِتَابٌ."], "correct": 0}'::jsonb,
      'При неопределённом подлежащем (كِتَابٌ) вперёд выносится обстоятельство места с кясрой: عَلَى الْمَكْتَبِ كِتَابٌ.', 2, false, 'published', 2),
    (v_les10, v_s_ex, 'grammar_vocab', 'ar2ru', 'Какой общий корень объединяет слова «مَفْتُوحٌ» (открытый) и «مِفْتَاحٌ» (ключ)?', NULL,
      '{"options": ["ف - ت - ح (открывать)", "ك - ت - ب (писать)", "ع - ج - م (словарь)", "غ - ل - ق (закрывать)"], "correct": 0}'::jsonb,
      'مِفْتَاحٌ — орудие открывания («ключ») от корня ف-ت-ح.', 1, false, 'published', 3),
    (v_les10, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанный ответ:', 'الْمُعْجَمُ هُنَا عَلَى الْمَكْتَبِ.',
      '{"tts_text": "الْمُعْجَمُ هُنَا عَلَى الْمَكْتَبِ.", "options": ["الْمُعْجَمُ هُنَا عَلَى الْمَكْتَبِ.", "الْحَقِيبَةُ أَمَامَ الْكُرْسِيِّ.", "الْمِفْتَاحُ هُنَاكَ بِجَانِبِ الْبَابِ.", "الْمَسْجِدُ خَلْفَ الْمَرْكَزِ."], "correct": 0}'::jsonb,
      'Прозвучало: الْمُعْجَمُ هُنَا عَلَى الْمَكْتَبِ (Словарь здесь на столе).', 1, false, 'published', 4),
    (v_les10, v_s_ex, 'grammar_vocab', 'fill_blank', 'Выберите подходящую огласовку после слова «أَمَامَ» (перед): «الطَّالِبُ أَمَامَ ___.»', 'الطَّالِبُ أَمَامَ ___.',
      '{"options": ["السَّبُّورَةِ", "السَّبُّورَةُ", "السَّبُّورَةَ", "سَبُّورَةٌ"], "correct": 0}'::jsonb,
      'После обстоятельств места (أَمَامَ, تَحْتَ, خَلْفَ) имя стоит в родительном падеже с кясрой: أَمَامَ السَّبُّورَةِ.', 2, false, 'published', 5),
    (v_les10, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Ключ там рядом с дверью»:', NULL,
      '{"target_tokens": ["الْمِفْتَاحُ", "هُنَاكَ", "بِجَانِبِ", "الْبَابِ."], "distractors": ["هُنَا", "الْبَابُ"]}'::jsonb,
      'الْمِفْتَاحُ هُنَاكَ بِجَانِبِ الْبَابِ.', 2, false, 'published', 6),
    (v_les10, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте слова пространства с их переводом:', NULL,
      '{"pairs": [{"left": "عَلَى", "right": "на"}, {"left": "تَحْتَ", "right": "под"}, {"left": "أَمَامَ", "right": "перед"}, {"left": "خَلْفَ", "right": "позади, за"}]}'::jsonb,
      'Четыре главных ориентира места!', 1, false, 'published', 7),
    (v_les10, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Книга на столе»', NULL,
      '{"accepted": ["الْكِتَابُ عَلَى الْمَكْتَبِ", "الكتاب على المكتب", "الْكِتَابُ عَلَى الْمَكْتَبِ."], "hint_words": ["الْكِتَابُ", "عَلَى", "الْمَكْتَبِ", "تَحْتَ", "كِتَابٌ"]}'::jsonb,
      'الْكِتَابُ عَلَى الْمَكْتَبِ.', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 11 · Чья это книга? (Несогласованное определение — аль-идафа)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c3, 3,
    'Урок 11 · Чья это книга? Конструкция аль-идафа',
    'الدَّرْسُ الْحَادِي عَشَرَ: لِمَنْ هٰذَا الْكِتَابُ؟ الْإِضَافَةُ',
    'standard',
    'Экскурсия по библиотеке учебного центра. Важнейшая конструкция арабского языка — несогласованное определение аль-идафа («книга ученика» — كِتَابُ الطَّالِبِ, «дверь мечети» — بَابُ الْمَسْجِدِ) и вопрос لِمَنْ («чей?»).',
    20, 'published', 11
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les11;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les11;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les11;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les11;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les11;
  DELETE FROM public.exercises WHERE lesson_id = v_les11;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les11, 'dialog', 'Сцена 1 · В библиотеке учебного центра', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les11, 'dialog', 'Сцена 2 · Вопрос ученицы и ответ преподавательницы', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les11, 'vocabulary', 'Словарь урока (8 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les11, 'grammar', 'Два железных закона аль-идафы (كِتَابُ الطَّالِبِ)', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les11, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les11, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les11, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'تَفَضَّلَا يَا يَاسِرُ وَيَا طَارِقُ! هٰذِهِ مَكْتَبَةُ الْمَرْكَزِ.', 'Проходите, Ясир и Тарик! Это библиотека центра.', 'تَفَضَّلَا يَا يَاسِرُ وَيَا طَارِقُ! {br:180} هٰذِهِ مَكْتَبَةُ الْمَرْكَزِ.', 1),
    (v_les11, v_s_d1, v_yasir,  'b', 'يَاسِرٌ',  'm', 'مَا شَاءَ اللَّهُ! قَاعَةُ الْمَكْتَبَةِ كَبِيرَةٌ وَجَمِيلَةٌ. لِمَنْ هٰذَا الْمُعْجَمُ يَا أُسْتَاذُ؟', 'Ма шаа Аллах! Зал библиотеки большой и красивый. Чей это словарь, устаз?', 'مَا شَاءَ اللَّهُ! {br:180} قَاعَةُ الْمَكْتَبَةِ كَبِيرَةٌ وَجَمِيلَةٌ. {br:200} لِمَنْ هٰذَا الْمُعْجَمُ يَا أُسْتَاذُ؟', 2),
    (v_les11, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'هٰذَا مُعْجَمُ الْمُعَلِّمِ، وَعَلَى الْمَكْتَبِ كِتَابُ الطَّالِبِ وَدَفْتَرُ الدَّرْسِ.', 'Это словарь учителя, а на столе — книга ученика и тетрадь урока.', 'هٰذَا مُعْجَمُ الْمُعَلِّمِ، {br:180} وَعَلَى الْمَكْتَبِ كِتَابُ الطَّالِبِ وَدَفْتَرُ الدَّرْسِ.', 3),

    (v_les11, v_s_d2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'يَا أُسْتَاذَةُ سَلْمَى، لِمَنْ هٰذِهِ الْحَقِيبَةُ بِجَانِبِ بَابِ الْقَاعَةِ؟', 'Устаза Сальма, чья эта сумка рядом с дверью зала?', 'يَا أُسْتَاذَةُ سَلْمَى، {br:160} لِمَنْ هٰذِهِ الْحَقِيبَةُ بِجَانِبِ بَابِ الْقَاعَةِ؟', 4),
    (v_les11, v_s_d2, v_salma,  'b', 'سَلْمَى', 'f', 'هِيَ حَقِيبَةُ آمِنَةَ. اِفْتَحِي صَفْحَةَ الْكِتَابِ يَا مَرْيَمُ: هَلْ سُؤَالُ الدَّرْسِ وَاضِحٌ؟', 'Это сумка Амины. Открой страницу книги, Марьям: вопрос урока понятен?', 'هِيَ حَقِيبَةُ آمِنَةَ. {br:180} اِفْتَحِي صَفْحَةَ الْكِتَابِ يَا مَرْيَمُ: {br:180} هَلْ سُؤَالُ الدَّرْسِ وَاضِحٌ؟', 5),
    (v_les11, v_s_d2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'نَعَمْ! سُؤَالُ الدَّرْسِ مُهِمٌّ، وَجَوَابُ الْأُسْتَاذَةِ وَاضِحٌ جِدًّا.', 'Да! Вопрос урока важный, а ответ преподавательницы очень ясный.', 'نَعَمْ! {br:150} سُؤَالُ الدَّرْسِ مُهِمٌّ، {br:160} وَجَوَابُ الْأُسْتَاذَةِ وَاضِحٌ جِدًّا.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مَكْتَبَةٌ', 'библиотека; книжный магазин', 'мактабатун', 'noun', 'f', 'مَكْتَبَاتٌ', 'ك ت ب', 'Ср. с тем же корнем ك-ت-ب: كِتَابٌ (книга), كَاتِبٌ (писатель), مَكْتَبٌ (письменный стол), مَكْتَبَةٌ (библиотека)!', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, grammar_notes, status) VALUES
    ('قَاعَةٌ', 'зал, просторная аудитория', 'къа̄‘атун', 'noun', 'f', 'قَاعَاتٌ', 'قَاعَةُ الْمَكْتَبَةِ — читальный зал библиотеки.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('سُؤَالٌ', 'вопрос', 'су’а̄люн', 'noun', 'm', 'أَسْئِلَةٌ', 'س أ ل', 'Хамза пишется на подставке Вав из-за предыдущей даммы (سُؤَالٌ).', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('جَوَابٌ', 'ответ', 'джаўа̄бун', 'noun', 'm', 'أَجْوِبَةٌ', 'ج و ب', 'جَوَابُ الْمُعَلِّمِ — ответ учителя.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('صَفْحَةٌ', 'страница', 'сафх̣атун', 'noun', 'f', 'صَفَحَاتٌ', 'ص ف ح', 'صَفْحَةُ الْكِتَابِ — страница книги.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('وَاضِحٌ', 'ясный, понятный, чёткий', 'ўа̄дˤих̣ун', 'adj', 'm', 'و ض ح', 'Женский род: وَاضِحَةٌ.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مُهِمٌّ', 'важный', 'муhиммун', 'adj', 'm', 'ه م م', 'На конце удвоенная Мим с шаддой (ж.р. مُهِمَّةٌ).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('لِمَنْ', 'чей? кому принадлежит?', 'ли-ман', 'particle', 'Предлог принадлежности لِـ («для, у») + مَنْ («кто»): لِمَنْ هٰذَا الْكِتَابُ؟ (Чья это книга?).', 'published') RETURNING id INTO w8;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'قَاعَةُ الْمَكْتَبَةِ كَبِيرَةٌ وَجَمِيلَةٌ.', 'Зал библиотеки большой и красивый.', 'قَاعَةُ الْمَكْتَبَةِ كَبِيرَةٌ وَجَمِيلَةٌ.', 1),
    (w3, 'سُؤَالُ الطَّالِبِ مُهِمٌّ، وَجَوَابُ الْمُعَلِّمِ وَاضِحٌ.', 'Вопрос ученика важный, а ответ учителя ясный.', 'سُؤَالُ الطَّالِبِ مُهِمٌّ، {br:180} وَجَوَابُ الْمُعَلِّمِ وَاضِحٌ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les11, w1, true, 'مَكْتَبَةُ الْمَرْكَزِ — библиотека центра', 1),
    (v_les11, w2, true, 'قَاعَةُ الْمَكْتَبَةِ — зал библиотеки', 2),
    (v_les11, w3, true, 'سُؤَالُ الدَّرْسِ — вопрос урока', 3),
    (v_les11, w4, true, 'جَوَابُ الْمُعَلِّمِ — ответ учителя', 4),
    (v_les11, w5, true, 'صَفْحَةُ الْكِتَابِ — страница книги', 5),
    (v_les11, w6, true, 'Ясный, понятный', 6),
    (v_les11, w7, true, 'Важный (с шаддой на конце)', 7),
    (v_les11, w8, true, 'Вопрос принадлежности «чей?»', 8);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les11, v_s_gr,
    'Аль-идафа (الْإِضَافَةُ): как сказать «книга ученика» и «дверь мечети»',
    'الْمُضَافُ وَالْمُضَافُ إِلَيْهِ',
    'Чтобы связать два существительных по смыслу *«чей? чего?»* (*книга ученика, дверь мечети, учитель языка*), арабский язык соединяет их напрямую в конструкцию **аль-идафа** по **двум строгим законам**:\n\n1. **Первое слово (الْمُضَافُ — определяемое)** стоит **БЕЗ артикля الـ** и **БЕЗ танвина** (остаётся только одна краткая гласная: **كِتَابُ**, **بَابُ**, **مَكْتَبَةُ**).\n2. **Второе слово (الْمُضَافُ إِلَيْهِ — владелец)** всегда ставится в **родительный падеж с кясрой**: **كِتَابُ الطَّالِبِ** (*книга ученика*), **بَابُ الْمَسْجِدِ** (*дверь мечети*).\n\nИменно поэтому вы уже встречали в диалогах сочетания **مُعَلِّمُ اللُّغَةِ** (*учитель языка*) и **رَسُولُ اللَّهِ** (*Посланник Аллаха*)!',
    '[
      {
        "caption": "Построение идафы из двух отдельных слов",
        "headers": ["Два отдельных слова", "Сочетание аль-идафа", "Перевод"],
        "rows": [
          ["كِتَابٌ + الطَّالِبُ", "كِتَابُ الطَّالِبِ", "книга ученика"],
          ["بَابٌ + الْمَسْجِدُ", "بَابُ الْمَسْجِدِ", "дверь мечети"],
          ["قَاعَةٌ + الْمَكْتَبَةُ", "قَاعَةُ الْمَكْتَبَةِ", "зал библиотеки"],
          ["جَوَابٌ + الْأُسْتَاذَةُ", "جَوَابُ الْأُسْتَاذَةِ", "ответ преподавательницы"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "НЕВЕРНО: الْكِتَابُ الطَّالِبِ / كِتَابٌ الطَّالِبِ", "right": "ВЕРНО: كِتَابُ الطَّالِبِ", "note": "У первого слова идафы НИКОГДА не бывает ни артикля الـ, ни танвина!" }
    ]'::jsonb,
    '[
      { "ar": "لِمَنْ هٰذَا الْكِتَابُ؟ — هٰذَا كِتَابُ الطَّالِبِ.", "ru": "Чья это книга? — Это книга ученика." },
      { "ar": "بَابُ الْمَسْجِدِ مَفْتُوحٌ، وَقَاعَةُ الْمَكْتَبَةِ كَبِيرَةٌ.", "ru": "Дверь мечети открыта, а зал библиотеки большой." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les11, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу: чей словарь лежит в библиотеке?', NULL,
      '{"options": ["Словарь учителя (مُعْجَمُ الْمُعَلِّمِ)", "Словарь Тарика", "Словарь Марьям", "Словарь врача"], "correct": 0}'::jsonb,
      'Устаз Мансур отвечает: هٰذَا مُعْجَمُ الْمُعَلِّمِ.', 1, false, 'published', 1),
    (v_les11, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Выберите единственно правильную запись идафы «дверь мечети»:', NULL,
      '{"options": ["بَابُ الْمَسْجِدِ", "الْبَابُ الْمَسْجِدِ", "بَابٌ الْمَسْجِدِ", "بَابُ الْمَسْجِدُ"], "correct": 0}'::jsonb,
      'Первое слово без الـ и без танвина (بَابُ), второе слово в родительном падеже с кясрой (الْمَسْجِدِ)!', 1, false, 'published', 2),
    (v_les11, v_s_ex, 'grammar_vocab', 'grammar_choice', 'С каким словом согласуется сказуемое в предложении «قَاعَةُ الْمَكْتَبَةِ كَبِيرَةٌ» (Зал библиотеки большой)?', 'قَاعَةُ الْمَكْتَبَةِ كَبِيرَةٌ',
      '{"options": ["С первым словом идафы قَاعَةُ (ж.р. → كَبِيرَةٌ)", "Только со вторым словом", "Всегда стоит в мужском роде", "Стоит в родительном падеже"], "correct": 0}'::jsonb,
      'Главным словом подлежащего является первое слово идафы (قَاعَةُ — ж.р.), поэтому сказуемое — كَبِيرَةٌ.', 2, false, 'published', 3),
    (v_les11, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'سُؤَالُ الدَّرْسِ مُهِمٌّ، وَجَوَابُ الْأُسْتَاذَةِ وَاضِحٌ.',
      '{"tts_text": "سُؤَالُ الدَّرْسِ مُهِمٌّ، وَجَوَابُ الْأُسْتَاذَةِ وَاضِحٌ.", "options": ["سُؤَالُ الدَّرْسِ مُهِمٌّ، وَجَوَابُ الْأُسْتَاذَةِ وَاضِحٌ.", "هٰذِهِ مَكْتَبَةُ الْمَرْكَزِ.", "هٰذَا مُعْجَمُ الْمُعَلِّمِ.", "قَاعَةُ الْمَكْتَبَةِ كَبِيرَةٌ."], "correct": 0}'::jsonb,
      'Прозвучало: سُؤَالُ الدَّرْسِ مُهِمٌّ، وَجَوَابُ الْأُسْتَاذَةِ وَاضِحٌ.', 1, false, 'published', 4),
    (v_les11, v_s_ex, 'grammar_vocab', 'fill_blank', 'Вставьте вопросительное слово принадлежности: «___ هٰذِهِ الْحَقِيبَةُ؟ — هِيَ حَقِيبَةُ آمِنَةَ.»', '___ هٰذِهِ الْحَقِيبَةُ؟',
      '{"options": ["لِمَنْ", "أَيْنَ", "كَيْفَ", "هَلْ"], "correct": 0}'::jsonb,
      'لِمَنْ — «чей? чья? кому принадлежит?».', 1, false, 'published', 5),
    (v_les11, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Ответ учителя ясный»:', NULL,
      '{"target_tokens": ["جَوَابُ", "الْمُعَلِّمِ", "وَاضِحٌ."], "distractors": ["الْجَوَابُ", "الْمُعَلِّمُ", "وَاضِحَةٌ."]}'::jsonb,
      'Идафа جَوَابُ الْمُعَلِّمِ (м.р.) + сказуемое وَاضِحٌ.', 2, false, 'published', 6),
    (v_les11, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте четыре слова одного корня «ك - ت - ب» с их значением:', NULL,
      '{"pairs": [{"left": "كِتَابٌ", "right": "книга"}, {"left": "كَاتِبٌ", "right": "писатель"}, {"left": "مَكْتَبٌ", "right": "письменный стол, офис"}, {"left": "مَكْتَبَةٌ", "right": "библиотека"}]}'::jsonb,
      'Так работает красота арабского корневого словообразования!', 1, false, 'published', 7),
    (v_les11, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык сочетание идафы: «Книга ученика»', NULL,
      '{"accepted": ["كِتَابُ الطَّالِبِ", "كتاب الطالب"], "hint_words": ["كِتَابُ", "الطَّالِبِ", "الْكِتَابُ", "الطَّالِبُ"]}'::jsonb,
      'كِتَابُ الطَّالِبِ — первое слово без الـ и танвина, второе с кясрой.', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 12 · Итог Модуля 1.1: «День в библиотеке» (Коран 20:114 + Хадис аль-Бухари)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c3, 4,
    'Урок 12 · День в библиотеке и мольба о знании (Итог Модуля 1.1)',
    'الدَّرْسُ الثَّانِي عَشَرَ: يَوْمٌ فِي الْمَكْتَبَةِ وَمُرَاجَعَةُ الْوَحْدَةِ الْأُولَى',
    'standard',
    'Завершающий урок Модуля 1.1: связный текст «День в библиотеке», кораническая мольба «Господи, приумножь мои знания!» (сура Та Ха, 20:114), достоверный хадис аль-Бухари об изучении Корана и подготовка к экзамену модуля.',
    22, 'draft', 12
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'draft'
  RETURNING id INTO v_les12;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les12;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les12;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les12;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les12;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les12;
  DELETE FROM public.exercises WHERE lesson_id = v_les12;

  -- Проверенный источник 1: Коран 20:114 (Shamela aya_id=2462)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000112',
    'quran',
    'Кораническая мольба об умножении полезного знания',
    'فَتَعَالَى اللَّهُ الْمَلِكُ الْحَقُّ ۗ وَلَا تَعْجَلْ بِالْقُرْآنِ مِنْ قَبْلِ أَنْ يُقْضَىٰ إِلَيْكَ وَحْيُهُ ۖ وَقُلْ رَبِّ زِدْنِي عِلْمًا',
    'Превыше всего Аллах — Истинный Властелин! Не спеши с Кораном прежде, чем завершится ниспослание тебе его откровения, и говори: «Господи! Приумножь мои знания».',
    20, 'طه', 'Та Ха', 114, 114,
    'shamela', 'quran:20:114 (aya_id=2462)',
    true, 'verified', now(),
    'Полный текст аята 20:114 сверен по мусхафу Хафс (Shamela aya_id=2462). Озвучка — живое чтение шейха Махмуда Халиля аль-Хусари. Соответствует акыде ахлю-с-Сунна валь-Джамаа (утверждение возвышенности Аллаха — Истинного Властелина и достоинства шариатского знания).'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, verification_status = 'verified'
  RETURNING id INTO v_src_taha;

  -- Проверенный источник 2: Сахих аль-Бухари № 5027
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, graded_by_scholar,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000113',
    'hadith',
    'Достоинство изучения Корана и обучения ему',
    'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    'Лучший из вас тот, кто изучил Коран и обучил ему других.',
    'Сахих аль-Бухари',
    '№ 5027 (Книга достоинств Корана, гл. 21)',
    'sahih',
    'Имам аль-Бухари',
    'shamela',
    'shamela:book_id=1456,page=78; book_id=12415,page=882',
    true, 'verified', now(),
    'Хадис Усмана ибн Аффана (да будет доволен им Аллах), переданный аль-Бухари. Сверен по первоисточникам в Shamela. Соответствует акыде ахлю-с-Сунна валь-Джамаа.'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, verification_status = 'verified'
  RETURNING id INTO v_src_hadith_quran;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES
    (v_src_taha, v_les12, 'lesson', v_les12),
    (v_src_hadith_quran, v_les12, 'lesson', v_les12);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les12, 'dialog', 'Итоговый текст · День в библиотеке центра', 'نَصُّ الْوَحْدَةِ الْخِتَامِيُّ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les12, 'vocabulary', 'Словарь урока (7 новых слов)', 'الْمُفْرَدَاتُ', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les12, 'grammar', 'Полный грамматический свод Модуля 1.1', 'مُلَخَّصُ قَوَاعِدِ الْوَحْدَةِ الْأُولَى', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les12, 'exercises', 'Обобщающий практикум по всем темам модуля', 'التَّدْرِيبَاتُ الشَّامِلَةُ', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les12, 'final_check', 'Выпускная проверка Урока 12', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les12, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'أَنَا يَاسِرٌ، وَأَنَا الْآنَ مَعَ صَدِيقِي طَارِقٍ فِي مَكْتَبَةِ الْمَرْكَزِ.', 'Я Ясир, и я сейчас со своим другом Тариком в библиотеке центра.', '{ph:ˈʔa.na|أَنَا} يَاسِرٌ، {br:160} وَ{ph:ˈʔa.na|أَنَا} الْآنَ مَعَ صَدِيقِي طَارِقٍ فِي مَكْتَبَةِ الْمَرْكَزِ.', 1),
    (v_les12, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'قَاعَةُ الْمَكْتَبَةِ كَبِيرَةٌ، وَنَافِذَةُ الْقَاعَةِ مَفْتُوحَةٌ.', 'Зал библиотеки просторный, а окно зала открыто.', 'قَاعَةُ الْمَكْتَبَةِ كَبِيرَةٌ، {br:180} وَنَافِذَةُ الْقَاعَةِ مَفْتُوحَةٌ.', 2),
    (v_les12, v_s_d1, v_tariq,  'b', 'طَارِقٌ',  'm', 'أَمَامِي مَكْتَبٌ جَدِيدٌ، وَعَلَى الْمَكْتَبِ كِتَابُ اللُّغَةِ الْعَرَبِيَّةِ وَمُعْجَمٌ مُفِيدٌ.', 'Передо мной новый стол, а на столе — книга арабского языка и полезный словарь.', 'أَمَامِي مَكْتَبٌ جَدِيدٌ، {br:180} وَعَلَى الْمَكْتَبِ كِتَابُ اللُّغَةِ الْعَرَبِيَّةِ وَمُعْجَمٌ مُفِيدٌ.', 3),
    (v_les12, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'اللُّغَةُ الْعَرَبِيَّةُ مِفْتَاحُ الْعِلْمِ النَّافِعِ وَفَهْمِ الْقُرْآنِ الْكَرِيمِ.', 'Арабский язык — ключ к полезному знанию и пониманию Благородного Корана.', 'اللُّغَةُ الْعَرَبِيَّةُ مِفْتَاحُ الْعِلْمِ النَّافِعِ وَفَهْمِ الْقُرْآنِ الْكَرِيمِ.', 4),
    (v_les12, v_s_d1, v_salma,  'b', 'سَلْمَى',  'f', 'الطَّالِبُ الْمُجْتَهِدُ وَالطَّالِبَةُ الْمُجْتَهِدَةُ يَقُولَانِ دَائِمًا: رَبِّ زِدْنِي عِلْمًا!', 'Старательный ученик и старательная ученица всегда говорят: «Господи, приумножь мои знания!»', 'الطَّالِبُ الْمُجْتَهِدُ وَالطَّالِبَةُ الْمُجْتَهِدَةُ يَقُولَانِ دَائِمًا: {br:200} رَبِّ زِدْنِي عِلْمًا!', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('الْقُرْآنُ', 'Коран (Священное Писание)', 'аль-Къур’а̄ну', 'noun', 'm', 'ق ر أ', 'От того же корня ق-ر-أ, что и глагол أَقْرَأُ (я читаю).', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('رَبٌّ', 'Господь, Владыка и Воспитатель', 'раббун', 'noun', 'm', 'ر ب ب', 'В коранической мольбе رَبِّ — краткая форма обращения رَبِّي («Господь мой!»).', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('زِدْنِي', 'приумножь мне, добавь мне!', 'зиднӣ', 'verb', 'ز ي د', 'Повелительный глагол мольбы زِدْ («увеличь») + местоимение ـنِي («мне»): رَبِّ زِدْنِي عِلْمًا.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('تَعَلَّمَ', 'изучил, научился сам', 'та‘алляма', 'verb', 'ع ل م', 'Сравните пару в хадисе: تَعَلَّمَ (изучил сам) ↔ عَلَّمَ (обучил другого)!', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('خَيْرٌ', 'благо; лучший', 'хайрун', 'noun', 'm', 'خ ي ر', 'В идафе خَيْرُكُمْ — «лучший из вас» (ср. بِخَيْرٍ — во благе).', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('نَافِعٌ', 'полезный, приносящий пользу', 'на̄фи‘ун', 'adj', 'm', 'ن ف ع', 'الْعِلْمُ النَّافِعُ — полезное знание (модель فَاعِلٌ).', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('الْحَقُّ', 'Истина; Истинный', 'аль-Х̣акъкъу', 'noun', 'm', 'ح ق ق', 'В аяте 20:114: اللَّهُ الْمَلِكُ الْحَقُّ — Аллах, Истинный Властелин.', 'published') RETURNING id INTO w7;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w6, 'اللُّغَةُ الْعَرَبِيَّةُ مِفْتَاحُ الْعِلْمِ النَّافِعِ.', 'Арабский язык — ключ к полезному знанию.', 'اللُّغَةُ الْعَرَبِيَّةُ مِفْتَاحُ الْعِلْمِ النَّافِعِ.', 1),
    (w3, 'وَقُلْ رَبِّ زِدْنِي عِلْمًا.', 'И говори: «Господи, приумножь мои знания!»', 'وَقُلْ رَبِّ زِدْنِي عِلْمًا.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les12, w1, true, 'الْقُرْآنُ الْكَرِيمُ', 1),
    (v_les12, w2, true, 'رَبِّ — Господи мой!', 2),
    (v_les12, w3, true, 'زِدْنِي عِلْمًا — приумножь мне знание', 3),
    (v_les12, w4, true, 'تَعَلَّمَ (изучил) ↔ عَلَّمَ (обучил)', 4),
    (v_les12, w5, true, 'خَيْرُكُمْ — лучший из вас', 5),
    (v_les12, w6, true, 'الْعِلْمُ النَّافِعُ — полезное знание', 6),
    (v_les12, w7, true, 'الْمَلِكُ الْحَقُّ — Истинный Властелин', 7);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les12, v_s_gr,
    'Шесть опорных конструкций Модуля 1.1, которыми вы уже владеете',
    'حَصِيلَةُ الْوَحْدَةِ الْأُولَى',
    'Поздравляем с завершением **Модуля 1.1** (всех 12 уроков и ~100 высокочастотных слов)! Теперь в вашем активном арсенале:\n\n1. **Именное предложение и согласование рода**: **أَنَا طَالِبٌ جَدِيدٌ / أَنَا طَالِبَةٌ جَدِيدَةٌ**.\n2. **Личные, указательные и слитные местоимения**: **أَنَا / أَنْتَ / أَنْتِ / هُوَ / هِيَ**, **هٰذَا / هٰذِهِ**, **ـِي / ـكَ / ـكِ**.\n3. **Все базовые вопросительные слова**: **مَا، مَنْ، كَيْفَ، أَيْنَ، مِنْ أَيْنَ، هَلْ، لِمَنْ**.\n4. **Родительный падеж с кясрой** после предлогов и обстоятельств места (**مِنْ، فِي، عَلَى، تَحْتَ، أَمَامَ، خَلْفَ، بِجَانِبِ**).\n5. **Согласованное определение** (**الْعِلْمُ النَّافِعُ**, **مَدِينَةٌ كَبِيرَةٌ**) и относительные прилагательные **ан-нисба (ـِيٌّ / ـِيَّةٌ)**.\n6. **Несогласованное определение аль-идафа**: **مِفْتَاحُ الْعِلْمِ**, **مَكْتَبَةُ الْمَرْكَزِ**.\n\nПосле итоговой проверки урока откройте вкладку **«🎓 Экзамены и уровень»** и сдайте **Экзамен после Модуля 1.1**!',
    '[
      {
        "caption": "Как не спутать три главные модели словосочетаний и предложений",
        "headers": ["Модель", "Формула артиклей и падежей", "Пример и перевод"],
        "rows": [
          ["Именное предложение", "الـ (дамма) + БЕЗ الـ (танвин дамм)", "الْكِتَابُ مُفِيدٌ. (Книга полезна.)"],
          ["Согласованное определение", "الـ + الـ (один падеж и род)", "الْكِتَابُ الْمُفِيدُ (полезная книга)"],
          ["Аль-идафа («чей? чего?»)", "БЕЗ الـ и БЕЗ танвина + الـ (кясра!)", "كِتَابُ الطَّالِبِ (книга ученика)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "تَعَلَّمَ (изучил сам — с приставкой تَـ)", "right": "عَلَّمَ (обучил другого — без تَـ)", "note": "В хадисе Бухари оба глагола стоят рядом: خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ!" }
    ]'::jsonb,
    '[
      { "ar": "اللُّغَةُ الْعَرَبِيَّةُ مِفْتَاحُ الْعِلْمِ النَّافِعِ.", "ru": "Арабский язык — ключ к полезному знанию." },
      { "ar": "رَبِّ زِدْنِي عِلْمًا!", "ru": "Господи, приумножь мои знания!" }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les12, v_s_ex, 'reading', 'reading_comprehension', 'Прочитайте предложение из текста и ответьте, что лежит на новом столе перед Тариком:', 'أَمَامِي مَكْتَبٌ جَدِيدٌ، وَعَلَى الْمَكْتَبِ كِتَابُ اللُّغَةِ الْعَرَبِيَّةِ وَمُعْجَمٌ مُفِيدٌ.',
      '{"passage_ru": "", "options": ["Книга арабского языка и полезный словарь", "Только ключ и сумка", "Письмо от врача", "Ничего не лежит"], "correct": 0}'::jsonb,
      'В тексте сказано: وَعَلَى الْمَكْتَبِ كِتَابُ اللُّغَةِ الْعَرَبِيَّةِ وَمُعْجَمٌ مُفِيدٌ.', 1, false, 'published', 1),
    (v_les12, v_s_ex, 'grammar_vocab', 'ar2ru', 'Что означает кораническая мольба «رَبِّ زِدْنِي عِلْمًا» (сура Та Ха, 20:114)?', 'رَبِّ زِدْنِي عِلْمًا',
      '{"options": ["Господи! Приумножь мои знания", "Хвала Аллаху — Господу миров", "Благое слово — милостыня", "Мир вам и милость Аллаха"], "correct": 0}'::jsonb,
      'رَبِّ (Господи мой!) زِدْنِي (приумножь мне) عِلْمًا (знание).', 1, false, 'published', 2),
    (v_les12, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Разберите сочетание «مِفْتَاحُ الْعِلْمِ النَّافِعِ» (ключ к полезному знанию): почему у слова «النَّافِعِ» на конце стоит кясра?', 'مِفْتَاحُ الْعِلْمِ النَّافِعِ',
      '{"options": ["Потому что النَّافِعِ — согласованное определение к слову الْعِلْمِ, стоящему в родительном падеже идафы", "Потому что это слово женского рода", "После звательной частицы ставится кясра", "Это глагол"], "correct": 0}'::jsonb,
      'مِفْتَاحُ الْعِلْمِ — идафа (الْعِلْمِ в род. падеже с кясрой), а прилагательное النَّافِعِ согласуется с الْعِلْمِ в определённости, роде и родительном падеже!', 2, false, 'published', 3),
    (v_les12, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'اللُّغَةُ الْعَرَبِيَّةُ مِفْتَاحُ الْعِلْمِ النَّافِعِ.',
      '{"tts_text": "اللُّغَةُ الْعَرَبِيَّةُ مِفْتَاحُ الْعِلْمِ النَّافِعِ.", "options": ["اللُّغَةُ الْعَرَبِيَّةُ مِفْتَاحُ الْعِلْمِ النَّافِعِ.", "قَاعَةُ الْمَكْتَبَةِ كَبِيرَةٌ.", "الْبَابُ مُغْلَقٌ وَالنَّافِذَةُ مَفْتُوحَةٌ.", "أَنَا فِي مَكْتَبَةِ الْمَرْكَزِ."], "correct": 0}'::jsonb,
      'Прозвучало: اللُّغَةُ الْعَرَبِيَّةُ مِفْتَاحُ الْعِلْمِ النَّافِعِ.', 1, false, 'published', 4),
    (v_les12, v_s_ex, 'grammar_vocab', 'fill_blank', 'Различите два однокоренных глагола в хадисе аль-Бухари: «خَيْرُكُمْ مَنْ ___ الْقُرْآنَ وَعَلَّمَهُ» («кто изучил Коран и обучил ему»):', 'خَيْرُكُمْ مَنْ ___ الْقُرْآنَ وَعَلَّمَهُ',
      '{"options": ["تَعَلَّمَ", "عَلِمَ", "كَتَبَ", "ذَهَبَ"], "correct": 0}'::jsonb,
      'تَعَلَّمَ — изучил сам, عَلَّمَهُ — обучил ему других.', 2, false, 'published', 5),
    (v_les12, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Арабский язык — ключ к полезному знанию»:', NULL,
      '{"target_tokens": ["اللُّغَةُ", "الْعَرَبِيَّةُ", "مِفْتَاحُ", "الْعِلْمِ", "النَّافِعِ."], "distractors": ["الْمِفْتَاحُ", "نَافِعٌ"]}'::jsonb,
      'اللُّغَةُ الْعَرَبِيَّةُ (подлежащее) + مِفْتَاحُ الْعِلْمِ النَّافِعِ (сказуемое-идафа с определением).', 2, false, 'published', 6),
    (v_les12, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте ключевые слова выпускного урока с переводом:', NULL,
      '{"pairs": [{"left": "الْقُرْآنُ", "right": "Коран"}, {"left": "تَعَلَّمَ", "right": "изучил, научился"}, {"left": "نَافِعٌ", "right": "полезный"}, {"left": "زِدْنِي", "right": "приумножь мне"}]}'::jsonb,
      'Превосходно!', 1, false, 'published', 7),
    (v_les12, v_s_ex, 'writing', 'translate_sentence', 'Запишите по-арабски кораническую мольбу: «Господи, приумножь мои знания»', NULL,
      '{"accepted": ["رَبِّ زِدْنِي عِلْمًا", "رب زدني علما", "رَبِّ زِدْنِي عِلْمًا!"], "hint_words": ["رَبِّ", "زِدْنِي", "عِلْمًا", "كِتَابًا"]}'::jsonb,
      'رَبِّ زِدْنِي عِلْمًا!', 2, false, 'published', 8),
    (v_les12, v_s_ex, 'writing', 'writing_prompt', 'Итоговое эссе Модуля 1.1: напишите 3–4 предложения о себе, своём друге/подруге и вашем учебном столе или библиотеке (используйте предлоги места или идафу):', NULL,
      '{"min_words": 6, "required_any": ["على", "في", "مكتب", "مكتبة", "كتاب", "دفتر", "قلم", "معجم", "طالب", "طالبة"], "sample_answer": "اِسْمِي يَاسِرٌ، وَأَنَا طَالِبٌ فِي مَرْكَزِ اللُّغَةِ الْعَرَبِيَّةِ. عَلَى الْمَكْتَبِ كِتَابُ الطَّالِبِ وَدَفْتَرٌ جَدِيدٌ. اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَمُفِيدَةٌ.", "hint_words": ["أَنَا", "طَالِبٌ", "فِي", "مَرْكَزِ", "اللُّغَةِ", "الْعَرَبِيَّةِ.", "عَلَى", "الْمَكْتَبِ", "كِتَابُ", "الطَّالِبِ", "وَدَفْتَرٌ", "جَدِيدٌ."]}'::jsonb,
      'Блестящий результат! Вы завершили все 12 уроков Модуля 1.1.', 3, false, 'published', 9);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les12;

  -- Экзамен после Главы 3 Уровня 1 (Итоговый экзамен всего Модуля 1.1 уже существует и автоматически подхватит все 12 уроков!)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000113',
    'chapter', v_l1, v_m11, v_c3,
    'Экзамен после Главы 3 · Учебный класс, предлоги места и аль-идафа',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, chapter_id = EXCLUDED.chapter_id, status = 'published';

END $$;
