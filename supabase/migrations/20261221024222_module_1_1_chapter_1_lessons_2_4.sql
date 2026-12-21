-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 1 · Модуль 1.1 · Глава 1 (Уроки 2–4)
-- Спиральная рециркуляция лексики Урока 1, симметричные мужские и женские диалоги,
-- 100% классический ташкиль для естественного мадда, проверенный хадис Бухари и Муслима
-- ============================================================================

DO $$
DECLARE
  v_l1 integer;
  v_m11 integer;
  v_c1 integer;

  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  v_les2 integer;
  v_les3 integer;
  v_les4 integer;

  v_s_d1 integer;
  v_s_d2 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_hadith1 uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer; w9 integer; w10 integer;
BEGIN
  SELECT id INTO v_l1 FROM public.levels WHERE number = 1;
  SELECT id INTO v_m11 FROM public.modules WHERE level_id = v_l1 AND number = 1;
  SELECT id INTO v_c1 FROM public.chapters WHERE module_id = v_m11 AND number = 1;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  -- ==========================================================================
  -- УРОК 2 · Как тебя зовут и как твои дела?
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c1, 2,
    'Урок 2 · Как тебя зовут и как твои дела?',
    'الدَّرْسُ الثَّانِي: مَا اسْمُكَ وَكَيْفَ حَالُكَ؟',
    'standard',
    'Знакомство Ясира с соседом по парте Тариком и беседа Амины с Марьям перед началом урока. Вопросы مَا и كَيْفَ, слитные местоимения ـِي / ـكَ / ـكِ при имени и ответ الْحَمْدُ لِلَّهِ.',
    18, 'published', 2
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les2;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les2;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les2;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les2;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les2;
  DELETE FROM public.exercises WHERE lesson_id = v_les2;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les2, 'dialog', 'Сцена 1 · Ясир и Тарик за одной партой', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les2, 'dialog', 'Сцена 2 · Амина и Марьям перед уроком', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les2, 'vocabulary', 'Словарь урока (9 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les2, 'grammar', 'Слитные местоимения (ـِي / ـكَ / ـكِ) и вопросы مَا / كَيْفَ', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les2, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les2, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les2, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'السَّلَامُ عَلَيْكُمْ! أَنَا طَالِبٌ فِي هٰذَا الدَّرْسِ. مَا اسْمُكَ؟', 'Мир вам! Я ученик на этом уроке. Как тебя зовут?', 'السَّلَامُ عَلَيْكُمْ! {br:200} {ph:ˈʔa.na|أَنَا} طَالِبٌ فِي هٰذَا الدَّرْسِ. {br:200} مَا اسْمُكَ؟', 1),
    (v_les2, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ. اِسْمِي يَاسِرٌ، وَأَنَا طَالِبٌ جَدِيدٌ. وَمَا اسْمُكَ أَنْتَ؟', 'И вам мир и милость Аллаха. Меня зовут Ясир, и я новый ученик. А как зовут тебя?', 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ. {br:200} اِسْمِي يَاسِرٌ، وَ{ph:ˈʔa.na|أَنَا} طَالِبٌ جَدِيدٌ. {br:200} وَمَا اسْمُكَ {ph:ˈʔan.ta|أَنْتَ}؟', 2),
    (v_les2, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'اِسْمِي طَارِقٌ. تَشَرَّفْتُ بِكَ يَا يَاسِرُ! كَيْفَ حَالُكَ؟', 'Меня зовут Тарик. Приятно познакомиться с тобой, Ясир! Как твои дела?', 'اِسْمِي طَارِقٌ. {br:180} تَشَرَّفْتُ {ph:ˈbi.ka|بِكَ} يَا يَاسِرُ! {br:200} كَيْفَ حَالُكَ؟', 3),
    (v_les2, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. وَكَيْفَ حَالُكَ أَنْتَ يَا طَارِقُ؟', 'У меня всё хорошо, хвала Аллаху. А как твои дела, Тарик?', '{ph:ˈʔa.na|أَنَا} بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. {br:200} وَكَيْفَ حَالُكَ {ph:ˈʔan.ta|أَنْتَ} يَا طَارِقُ؟', 4),
    (v_les2, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. شُكْرًا يَا يَاسِرُ، بَارَكَ اللَّهُ فِيكَ!', 'Хорошо, хвала Аллаху. Спасибо, Ясир, да благословит тебя Аллах!', 'بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. {br:200} شُكْرًا يَا يَاسِرُ، بَارَكَ اللَّهُ فِيكَ!', 5),

    (v_les2, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'السَّلَامُ عَلَيْكُمْ! مَرْحَبًا بِكِ، مَا اسْمُكِ؟', 'Мир вам! Рада приветствовать тебя, как тебя зовут?', 'السَّلَامُ عَلَيْكُمْ! {br:180} مَرْحَبًا بِكِ، مَا اسْمُكِ؟', 6),
    (v_les2, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ. اِسْمِي مَرْيَمُ، وَأَنَا طَالِبَةٌ جَدِيدَةٌ. وَمَا اسْمُكِ أَنْتِ؟', 'И вам мир и милость Аллаха. Меня зовут Марьям, и я новая ученица. А как зовут тебя?', 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ. {br:200} اِسْمِي مَرْيَمُ، وَ{ph:ˈʔa.na|أَنَا} طَالِبَةٌ جَدِيدَةٌ. {br:200} وَمَا اسْمُكِ {ph:ˈʔan.ti|أَنْتِ}؟', 7),
    (v_les2, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'اِسْمِي آمِنَةُ. تَشَرَّفْتُ بِكِ يَا مَرْيَمُ! كَيْفَ حَالُكِ؟', 'Меня зовут Амина. Приятно познакомиться, Марьям! Как твои дела?', 'اِسْمِي آمِنَةُ. {br:180} تَشَرَّفْتُ بِكِ يَا مَرْيَمُ! {br:200} كَيْفَ حَالُكِ؟', 8),
    (v_les2, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ! شُكْرًا يَا آمِنَةُ، بَارَكَ اللَّهُ فِيكِ.', 'Хорошо, хвала Аллаху! Спасибо, Амина, да благословит тебя Аллах.', 'بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ! {br:200} شُكْرًا يَا آمِنَةُ، بَارَكَ اللَّهُ فِيكِ.', 9);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('اِسْمٌ', 'имя, название; существительное', 'исмун', 'noun', 'm', 'أَسْمَاءٌ', 'س م و', 'Начинается с соединительной хамзы: в начале фразы читается [исмун], а после مَا связывается в [масмука] (مَا اسْمُكَ؟).', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('حَالٌ', 'состояние, дела, положение', 'х̣а̄люн', 'noun', 'm', 'أَحْوَالٌ', 'ح و ل', 'С притяжательным окончанием: حَالُكَ (твои дела — м.р.), حَالُكِ (твои дела — ж.р.).', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('كَيْفَ', 'как? каким образом?', 'кайфа', 'particle', 'Вопросительное слово, всегда имеет неизменную фатху на конце.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('مَا', 'что? какой? (в вопросе об имени и предмете)', 'ма̄', 'particle', 'Используется для неодушевлённых предметов и качеств: مَا اسْمُكَ؟ (досл. «каково твоё имя?»).', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('بِخَيْرٍ', 'хорошо, во благе, благополучно', 'би-хайрин', 'phrase', 'خ ي ر', 'Предлог بِـ («в, с») + слово خَيْرٌ («благо, добро») в родительном падеже с танвином кяср.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('الْحَمْدُ لِلَّهِ', 'хвала Аллаху', 'аль-х̣амду ли-лля̄hи', 'phrase', 'ح م د', 'Ежедневное исламское выражение благодарности Всевышнему при любом положении дел.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('تَشَرَّفْتُ', 'приятно познакомиться (досл. «я удостоился чести»)', 'ташаррафту', 'phrase', 'ش ر ف', 'Употребляется с предлогом بِكَ (мужчине) или بِكِ (женщине).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('شُكْرًا', 'спасибо, благодарю', 'шукран', 'phrase', 'ش ك ر', 'Отглагольное имя в винительном падеже с танвином фатх.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('يَا', 'о! (звательная частица обращения)', 'йа̄', 'particle', 'После частицы يَا имя собеседника теряет танвин и оканчивается на одну дамму: يَاسِرٌ → يَا يَاسِرُ!', 'published') RETURNING id INTO w9;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'مَا اسْمُكَ؟ اِسْمِي يَاسِرٌ.', 'Как тебя зовут? Меня зовут Ясир.', 'مَا اسْمُكَ؟ {br:180} اِسْمِي يَاسِرٌ.', 1),
    (w2, 'كَيْفَ حَالُكَ يَا طَارِقُ؟', 'Как твои дела, Тарик?', 'كَيْفَ حَالُكَ يَا طَارِقُ؟', 1),
    (w5, 'أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ.', 'У меня всё хорошо, хвала Аллаху.', '{ph:ˈʔa.na|أَنَا} بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les2, w1, true, 'مَا اسْمُكَ / اسْمُكِ؟', 1),
    (v_les2, w2, true, 'كَيْفَ حَالُكَ / حَالُكِ؟', 2),
    (v_les2, w3, true, 'Вопросительное слово «как?»', 3),
    (v_les2, w4, true, 'Вопросительное слово «что? каково?»', 4),
    (v_les2, w5, true, 'Ответ о благополучии', 5),
    (v_les2, w6, true, 'Слова благодарности Всевышнему', 6),
    (v_les2, w7, true, 'تَشَرَّفْتُ بِكَ / بِكِ', 7),
    (v_les2, w8, true, 'Вежливая благодарность', 8),
    (v_les2, w9, true, 'Звательное обращение без танвина', 9);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les2, v_s_gr,
    'Слитные местоимения «мой / твой» (ـِي · ـكَ · ـكِ) и вопросы مَا и كَيْفَ',
    'الضَّمَائِرُ الْمُتَّصِلَةُ وَأَدَوَاتُ الِاسْتِفْهَامِ',
    'В арабском языке слова *«мой, твой, его»* — это не отдельные слова перед существительным, а **короткие окончания (слитные местоимения)**, которые присоединяются прямо к концу слова (при этом танвин у слова исчезает!):\n\n- **ـِي** — мой / моя: **اِسْمٌ → اِسْمِي** (*моё имя*).\n- **ـكَ** (с фатхой!) — твой / твоя *(к мужчине)*: **اسْمُكَ**, **حَالُكَ**.\n- **ـكِ** (с кясрой!) — твой / твоя *(к женщине)*: **اسْمُكِ**, **حَالُكِ**.\n\n**Тонкость связного чтения**: в вопросе **مَا اسْمُكَ؟** соединительный Алиф слова **اسْمٌ** не читается — мы плавно произносим **[масмука]** (мужчине) и **[масмуки]** (женщине).',
    '[
      {
        "caption": "Присоединение слитных местоимений к имени и предлогу",
        "headers": ["Лицо", "Слово اِسْمٌ (имя)", "Слово حَالٌ (дела)", "С предлогом بِـ / فِيكَ"],
        "rows": [
          ["1 л. (я — أَنَا)", "اِسْمِي (моё имя)", "حَالِي (мои дела)", "بِي / فِيَّ"],
          ["2 л. м.р. (ты — أَنْتَ)", "اسْمُكَ (твоё имя)", "حَالُكَ (твои дела)", "بِكَ / فِيكَ"],
          ["2 л. ж.р. (ты — أَنْتِ)", "اسْمُكِ (твоё имя)", "حَالُكِ (твои дела)", "بِكِ / فِيكِ"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "يَاسِرٌ (Ясир — с танвином)", "right": "يَا يَاسِرُ! (О Ясир! — без танвина)", "note": "После звательной частицы يَا одиночное собственное имя теряет танвин и оканчивается на одну дамму." }
    ]'::jsonb,
    '[
      { "ar": "مَا اسْمُكَ؟ — اِسْمِي طَارِقٌ.", "ru": "Как тебя зовут (муж.)? — Меня зовут Тарик." },
      { "ar": "مَا اسْمُكِ؟ — اِسْمِي آمِنَةُ.", "ru": "Как тебя зовут (жен.)? — Меня зовут Амина." },
      { "ar": "كَيْفَ حَالُكَ؟ — أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ.", "ru": "Как твои дела? — У меня всё хорошо, хвала Аллаху." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les2, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу: кто сидит за одной партой с новым учеником Ясиром?', NULL,
      '{"options": ["Тарик (طَارِقٌ)", "Устаз Мансур", "Марьям", "Устаза Сальма"], "correct": 0}'::jsonb,
      'В первой сцене сосед по парте представляется: اِسْمِي طَارِقٌ.', 1, false, 'published', 1),
    (v_les2, v_s_ex, 'grammar_vocab', 'ar2ru', 'Что означает выражение «أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ»?', 'أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ',
      '{"options": ["У меня всё хорошо, хвала Аллаху", "Добро пожаловать на урок", "Как тебя зовут?", "Я новый преподаватель"], "correct": 0}'::jsonb,
      'بِخَيْرٍ — во благе / хорошо, وَالْحَمْدُ لِلَّهِ — и хвала Аллаху.', 1, false, 'published', 2),
    (v_les2, v_s_ex, 'grammar_vocab', 'ru2ar', 'Как спросить ЖЕНЩИНУ: «Как тебя зовут?»', NULL,
      '{"options": ["مَا اسْمُكِ؟", "مَا اسْمُكَ؟", "مَا اسْمِي؟", "كَيْفَ حَالُكِ؟"], "correct": 0}'::jsonb,
      'При обращении к женщине слитное местоимение имеет кясру: اسْمُكِ.', 1, false, 'published', 3),
    (v_les2, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанный вопрос:', 'كَيْفَ حَالُكَ يَا طَارِقُ؟',
      '{"tts_text": "كَيْفَ حَالُكَ يَا طَارِقُ؟", "options": ["كَيْفَ حَالُكَ يَا طَارِقُ؟", "مَا اسْمُكَ يَا طَارِقُ؟", "كَيْفَ حَالُكِ يَا مَرْيَمُ؟", "تَفَضَّلْ إِلَى الدَّرْسِ!"], "correct": 0}'::jsonb,
      'Прозвучал вопрос: كَيْفَ حَالُكَ يَا طَارِقُ؟ (Как твои дела, Тарик?).', 1, false, 'published', 4),
    (v_les2, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Какую огласовку получает имя «يَاسِرٌ» после звательной частицы «يَا»?', NULL,
      '{"options": ["Одну дамму без танвина: يَا يَاسِرُ", "Танвин дамм: يَا يَاسِرٌ", "Кясру: يَا يَاسِرِ", "Сукун"], "correct": 0}'::jsonb,
      'После частицы обращения يَا танвин отпадает: يَا يَاسِرُ!', 1, false, 'published', 5),
    (v_les2, v_s_ex, 'grammar_vocab', 'fill_blank', 'Дополните ответ ученицы Марьям: «___ مَرْيَمُ، وَأَنَا طَالِبَةٌ جَدِيدَةٌ.»', '___ مَرْيَمُ، وَأَنَا طَالِبَةٌ جَدِيدَةٌ.',
      '{"options": ["اِسْمِي", "اسْمُكَ", "اسْمُكِ", "كَيْفَ"], "correct": 0}'::jsonb,
      '«Моё имя» по-арабски — اِسْمِي (одинаково для мужского и женского лица).', 1, false, 'published', 6),
    (v_les2, v_s_ex, 'writing', 'build_sentence', 'Соберите из слов фразу «У меня всё хорошо, хвала Аллаху»:', NULL,
      '{"target_tokens": ["أَنَا", "بِخَيْرٍ،", "وَالْحَمْدُ", "لِلَّهِ."], "distractors": ["كَيْفَ", "اسْمُكَ"]}'::jsonb,
      'أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ.', 2, false, 'published', 7),
    (v_les2, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте арабские формы с их точным значением:', NULL,
      '{"pairs": [{"left": "اِسْمِي", "right": "моё имя"}, {"left": "اسْمُكَ", "right": "твоё имя (муж.)"}, {"left": "اسْمُكِ", "right": "твоё имя (жен.)"}, {"left": "تَشَرَّفْتُ", "right": "приятно познакомиться"}]}'::jsonb,
      'Обратите внимание на окончания ـِي / ـكَ / ـكِ.', 1, false, 'published', 8),
    (v_les2, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык вопрос (к мужчине): «Как твои дела?»', NULL,
      '{"accepted": ["كَيْفَ حَالُكَ", "كيف حالك", "كَيْفَ حَالُكَ؟", "كيف حالك؟"], "hint_words": ["كَيْفَ", "حَالُكَ", "مَا", "اسْمُكَ", "حَالُكِ"]}'::jsonb,
      'كَيْفَ حَالُكَ؟ — вопрос к мужчине (с фатхой на конце ـكَ).', 2, false, 'published', 9);

  -- ==========================================================================
  -- УРОК 3 · Это мой товарищ (هٰذَا / هٰذِهِ · هُوَ / هِيَ · مَنْ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c1, 3,
    'Урок 3 · Это мой товарищ',
    'الدَّرْسُ الثَّالِثُ: هٰذَا زَمِيلِي وَهٰذِهِ زَمِيلَتِي',
    'standard',
    'Тарик представляет нового студента Ясира устазу Мансуру, а Амина знакомит Марьям с устазой Сальмой. Указательные местоимения هٰذَا / هٰذِهِ, местоимения 3-го лица هُوَ / هِيَ и вопрос مَنْ (кто?).',
    18, 'published', 3
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'published'
  RETURNING id INTO v_les3;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les3;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les3;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les3;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les3;
  DELETE FROM public.exercises WHERE lesson_id = v_les3;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les3, 'dialog', 'Сцена 1 · Тарик представляет Ясира устазу Мансуру', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les3, 'dialog', 'Сцена 2 · Амина представляет Марьям устазе Сальме', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les3, 'vocabulary', 'Словарь урока (10 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les3, 'grammar', 'Указательные هٰذَا / هٰذِهِ и личные هُوَ / هِيَ', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les3, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les3, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les3, v_s_d1, v_tariq,  'a', 'طَارِقٌ',  'm', 'السَّلَامُ عَلَيْكُمْ يَا أُسْتَاذُ مَنْصُورُ! كَيْفَ حَالُكَ؟', 'Мир вам, устаз Мансур! Как ваши дела?', 'السَّلَامُ عَلَيْكُمْ يَا أُسْتَاذُ مَنْصُورُ! {br:180} كَيْفَ حَالُكَ؟', 1),
    (v_les3, v_s_d1, v_mansur, 'b', 'مَنْصُورٌ', 'm', 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ يَا طَارِقُ. أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. مَنْ هٰذَا؟', 'И вам мир и милость Аллаха, Тарик. Я в порядке, хвала Аллаху. Кто это?', 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ يَا طَارِقُ. {br:180} {ph:ˈʔa.na|أَنَا} بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. {br:200} مَنْ هٰذَا؟', 2),
    (v_les3, v_s_d1, v_tariq,  'a', 'طَارِقٌ',  'm', 'هٰذَا يَاسِرٌ. هُوَ زَمِيلِي فِي الدَّرْسِ، وَهُوَ صَدِيقٌ طَيِّبٌ.', 'Это Ясир. Он мой однокурсник по уроку, и он добрый друг.', 'هٰذَا يَاسِرٌ. {br:180} هُوَ زَمِيلِي فِي الدَّرْسِ، وَهُوَ صَدِيقٌ طَيِّبٌ.', 3),
    (v_les3, v_s_d1, v_mansur, 'b', 'مَنْصُورٌ', 'm', 'أَهْلًا بِكَ يَا يَاسِرُ! تَشَرَّفْتُ بِكَ وَبِصَدِيقِكَ طَارِقٍ.', 'Добро пожаловать, Ясир! Рад знакомству с тобой и твоим другом Тариком.', 'أَهْلًا {ph:ˈbi.ka|بِكَ} يَا يَاسِرُ! {br:180} تَشَرَّفْتُ {ph:ˈbi.ka|بِكَ} وَبِصَدِيقِكَ طَارِقٍ.', 4),
    (v_les3, v_s_d1, v_yasir,  'c', 'يَاسِرٌ',  'm', 'شُكْرًا يَا أُسْتَاذُ، بَارَكَ اللَّهُ فِيكَ!', 'Спасибо, устаз, да благословит вас Аллах!', 'شُكْرًا يَا أُسْتَاذُ، {br:160} بَارَكَ اللَّهُ فِيكَ!', 5),

    (v_les3, v_s_d2, v_salma,  'a', 'سَلْمَى', 'f', 'مَرْحَبًا يَا آمِنَةُ! مَنْ هٰذِهِ الطَّالِبَةُ؟', 'Приветствую, Амина! Кто эта ученица?', 'مَرْحَبًا يَا آمِنَةُ! {br:180} مَنْ هٰذِهِ الطَّالِبَةُ؟', 6),
    (v_les3, v_s_d2, v_amina,  'b', 'آمِنَةُ', 'f', 'هٰذِهِ مَرْيَمُ يَا أُسْتَاذَةُ. هِيَ زَمِيلَتِي الْجَدِيدَةُ، وَهِيَ صَدِيقَتِي.', 'Это Марьям, устаза. Она моя новая однокурсница, и она моя подруга.', 'هٰذِهِ مَرْيَمُ يَا أُسْتَاذَةُ. {br:180} هِيَ زَمِيلَتِي الْجَدِيدَةُ، وَهِيَ صَدِيقَتِي.', 7),
    (v_les3, v_s_d2, v_salma,  'a', 'سَلْمَى', 'f', 'أَهْلًا بِكِ يَا مَرْيَمُ! تَفَضَّلِي مَعَ صَدِيقَتِكِ آمِنَةَ.', 'Добро пожаловать, Марьям! Проходи вместе со своей подругой Аминой.', 'أَهْلًا بِكِ يَا مَرْيَمُ! {br:180} تَفَضَّلِي مَعَ صَدِيقَتِكِ آمِنَةَ.', 8);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('هٰذَا', 'это, этот (мужской род)', 'hа̄за̄', 'pronoun', 'm', 'После буквы ه пишется невидимый (или кинжальный) долгий Алиф: читается протяжно [hа̄за̄]!', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('هٰذِهِ', 'это, эта (женский род)', 'hа̄зиhи', 'pronoun', 'f', 'Употребляется для лиц и предметов женского рода. На конце стоит лёгкая هِ БЕЗ точек (не Та-марбута!).', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('هُوَ', 'он', 'hуўа', 'pronoun', 'm', 'Личное местоимение 3-го лица мужского рода (для людей и предметов м.р.).', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('هِيَ', 'она', 'hийа', 'pronoun', 'f', 'Личное местоимение 3-го лица женского рода (для людей и предметов ж.р.).', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('مَنْ', 'кто? (для людей)', 'ман', 'particle', 'Не путайте مَنْ (с фатхой — «кто?») и предлог مِنْ (с кясрой — «из»)!', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('صَدِيقٌ', 'друг', 'садӣкъун', 'noun', 'm', 'أَصْدِقَاءُ', 'ص د ق', 'От корня ص-د-ق (правдивость, искренность): истинный друг правдив.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('صَدِيقَةٌ', 'подруга', 'садӣкъатун', 'noun', 'f', 'صَدِيقَاتٌ', 'ص د ق', 'Перед слитным местоимением Та-марбута раскрывается в обычную ـتـ: صَدِيقَتِي (моя подруга).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('زَمِيلٌ', 'однокурсник, коллега, товарищ', 'замӣлюн', 'noun', 'm', 'زُمَلَاءُ', 'ز م ل', 'Товарищ по учёбе или работе: زَمِيلِي (мой однокурсник).', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('زَمِيلَةٌ', 'однокурсница, коллега (ж.р.)', 'замӣлятун', 'noun', 'f', 'زَمِيلَاتٌ', 'ز م ل', 'С притяжательным местоимением: زَمِيلَتِي (моя однокурсница).', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, grammar_notes, status) VALUES
    ('أُسْتَاذٌ', 'преподаватель, профессор, устаз', 'уста̄зун', 'noun', 'm', 'أَسَاتِذَةٌ', 'Уважительное обращение к наставнику (ж.р. أُسْتَاذَةٌ).', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'مَنْ هٰذَا؟ هٰذَا صَدِيقِي طَارِقٌ.', 'Кто это? Это мой друг Тарик.', 'مَنْ هٰذَا؟ {br:180} هٰذَا صَدِيقِي طَارِقٌ.', 1),
    (w2, 'مَنْ هٰذِهِ؟ هٰذِهِ زَمِيلَتِي مَرْيَمُ.', 'Кто это? Это моя однокурсница Марьям.', 'مَنْ هٰذِهِ؟ {br:180} هٰذِهِ زَمِيلَتِي مَرْيَمُ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les3, w1, true, 'Указание на мужской род', 1),
    (v_les3, w2, true, 'Указание на женский род', 2),
    (v_les3, w3, true, 'Местоимение «он»', 3),
    (v_les3, w4, true, 'Местоимение «она»', 4),
    (v_les3, w5, true, 'Вопрос о человеке «кто?»', 5),
    (v_les3, w6, true, 'صَدِيقِي — мой друг', 6),
    (v_les3, w7, true, 'صَدِيقَتِي — моя подруга', 7),
    (v_les3, w8, true, 'زَمِيلِي — мой однокурсник', 8),
    (v_les3, w9, true, 'زَمِيلَتِي — моя однокурсница', 9),
    (v_les3, w10, true, 'Уважительное обращение к учителю', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les3, v_s_gr,
    'Указательные местоимения هٰذَا / هٰذِهِ и превращение Та-марбуты (ـة → ـتـ)',
    'أَسْمَاءُ الْإِشَارَةِ وَضَمَائِرُ الْغَائِبِ',
    'В русском языке мы говорим одно слово *«это»* и про мужчину, и про женщину (*«это брат», «это сестра»*). В арабском языке указательное местоимение **обязательно согласуется по роду**:\n\n- **هٰذَا** (*это, этот*) — для мужского рода: **هٰذَا طَالِبٌ**, **هٰذَا يَاسِرٌ**.\n- **هٰذِهِ** (*это, эта*) — для женского рода: **هٰذِهِ طَالِبَةٌ**, **هٰذِهِ مَرْيَمُ**.\n\n**Правило Та-марбуты перед суффиксом**: так как буква **ة** может стоять только на самом конце слова, при добавлении слитного местоимения (**ـِي / ـكَ / ـكِ**) она раскрывается в обычную букву **ت**: **صَدِيقَةٌ → صَدِيقَتِي** (*моя подруга*), **زَمِيلَةٌ → زَمِيلَتُكِ** (*твоя однокурсница*).',
    '[
      {
        "caption": "Согласование рода в вопросе и представлении человека",
        "headers": ["Значение", "Мужской род", "Женский род"],
        "rows": [
          ["Кто это?", "مَنْ هٰذَا؟", "مَنْ هٰذِهِ؟"],
          ["Это ученик / ученица", "هٰذَا طَالِبٌ.", "هٰذِهِ طَالِبَةٌ."],
          ["Он / она", "هُوَ زَمِيلِي.", "هِيَ زَمِيلَتِي."],
          ["Мой друг / моя подруга", "صَدِيقِي", "صَدِيقَتِي (ـة → ـتـ)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "مَا اسْمُكَ؟ (ЧТО / каково твоё имя?)", "right": "مَنْ هٰذَا؟ (КТО это?)", "note": "О людях спрашиваем مَنْ («кто?»), а об имени и неодушевлённых предметах — مَا («что?»)." }
    ]'::jsonb,
    '[
      { "ar": "مَنْ هٰذَا؟ — هٰذَا طَارِقٌ. هُوَ صَدِيقِي.", "ru": "Кто это? — Это Тарик. Он мой друг." },
      { "ar": "مَنْ هٰذِهِ؟ — هٰذِهِ مَرْيَمُ. هِيَ زَمِيلَتِي.", "ru": "Кто это? — Это Марьям. Она моя однокурсница." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les3, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу: как Амина представляет Марьям устазе Сальме?', NULL,
      '{"options": ["Она её новая однокурсница и подруга", "Она новый преподаватель центра", "Она сестра устаза Мансура", "Она гостья из другого города"], "correct": 0}'::jsonb,
      'Амина говорит: هِيَ زَمِيلَتِي الْجَدِيدَةُ، وَهِيَ صَدِيقَتِي.', 1, false, 'published', 1),
    (v_les3, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Выберите грамматически правильное предложение женского рода:', NULL,
      '{"options": ["هٰذِهِ طَالِبَةٌ جَدِيدَةٌ.", "هٰذَا طَالِبَةٌ جَدِيدَةٌ.", "هٰذِهِ طَالِبٌ جَدِيدٌ.", "هُوَ طَالِبَةٌ جَدِيدَةٌ."], "correct": 0}'::jsonb,
      'С именем женского рода طَالِبَةٌ используется указательное местоимение женского рода هٰذِهِ.', 1, false, 'published', 2),
    (v_les3, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Как правильно сказать по-арабски «моя подруга» (от слова صَدِيقَةٌ)?', 'صَدِيقَةٌ',
      '{"options": ["صَدِيقَتِي", "صَدِيقَةِي", "صَدِيقِي", "صَدِيقَتُكَ"], "correct": 0}'::jsonb,
      'Перед суффиксом ـِي Та-марбута превращается в обычную ت: صَدِيقَتِي.', 2, false, 'published', 3),
    (v_les3, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите верный вариант:', 'هٰذَا يَاسِرٌ. هُوَ صَدِيقِي.',
      '{"tts_text": "هٰذَا يَاسِرٌ. هُوَ صَدِيقِي.", "options": ["هٰذَا يَاسِرٌ. هُوَ صَدِيقِي.", "هٰذِهِ مَرْيَمُ. هِيَ صَدِيقَتِي.", "مَنْ هٰذَا الطَّالِبُ؟", "أَنَا طَالِبٌ جَدِيدٌ."], "correct": 0}'::jsonb,
      'Прозвучало: هٰذَا يَاسِرٌ. هُوَ صَدِيقِي (Это Ясир. Он мой друг).', 1, false, 'published', 4),
    (v_les3, v_s_ex, 'grammar_vocab', 'fill_blank', 'Вставьте вопросительное слово о человеке: «___ هٰذَا؟ — هٰذَا أُسْتَاذٌ.»', '___ هٰذَا؟ — هٰذَا أُسْتَاذٌ.',
      '{"options": ["مَنْ", "مَا", "كَيْفَ", "هَلْ"], "correct": 0}'::jsonb,
      'Вопрос о человеке («Кто это?») задаётся словом مَنْ.', 1, false, 'published', 5),
    (v_les3, v_s_ex, 'speaking', 'compose_sentence', 'Представьте свою однокурсницу, собрав фразу «Это Амина, она моя однокурсница»:', NULL,
      '{"target_tokens": ["هٰذِهِ", "آمِنَةُ،", "هِيَ", "زَمِيلَتِي."], "distractors": ["هٰذَا", "هُوَ", "زَمِيلِي."]}'::jsonb,
      'Для женского рода выбираем هٰذِهِ, هِيَ и زَمِيلَتِي.', 2, false, 'published', 6),
    (v_les3, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте местоимения с их переводом:', NULL,
      '{"pairs": [{"left": "هٰذَا", "right": "это (м.р.)"}, {"left": "هٰذِهِ", "right": "это (ж.р.)"}, {"left": "هُوَ", "right": "он"}, {"left": "هِيَ", "right": "она"}]}'::jsonb,
      'Четыре ключевых местоимения 3-го лица.', 1, false, 'published', 7),
    (v_les3, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Это мой друг»', NULL,
      '{"accepted": ["هٰذَا صَدِيقِي", "هذا صديقي", "هٰذَا صَدِيقِي."], "hint_words": ["هٰذَا", "صَدِيقِي", "هٰذِهِ", "صَدِيقَتِي", "هُوَ"]}'::jsonb,
      'هٰذَا صَدِيقِي — «Это мой друг».', 2, false, 'published', 8),
    (v_les3, v_s_ex, 'speaking', 'pronunciation_repeat', 'Повторите вслух, выдерживая долгий звук [а̄] в начале هٰذَا и هٰذِهِ:', 'مَنْ هٰذَا؟ هٰذَا صَدِيقِي. مَنْ هٰذِهِ؟ هٰذِهِ زَمِيلَتِي.',
      '{"target_ru": "ман hа̄за̄? hа̄за̄ садӣкъӣ. ман hа̄зиhи? hа̄зиhи замӣлятӣ"}'::jsonb,
      'В словах هٰذَا и هٰذِهِ первый слог всегда долгий: [hа̄]!', 1, false, 'published', 9);

  -- ==========================================================================
  -- УРОК 4 · Чтение, письмо и обобщение Главы 1 (с проверенным хадисом Бухари и Муслима)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c1, 4,
    'Урок 4 · Первое утро в учебном центре (Обобщение Главы 1)',
    'الدَّرْسُ الرَّابِعُ: الصَّبَاحُ الْأَوَّلُ فِي الْمَرْكَزِ',
    'standard',
    'Связный рассказ о первом учебном утре Ясира, Тарика, Марьям и Амины, разбор достоверного хадиса о благом слове и самостоятельная письменная практика.',
    20, 'draft', 4
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'draft'
  RETURNING id INTO v_les4;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les4;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les4;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les4;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les4;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les4;
  DELETE FROM public.exercises WHERE lesson_id = v_les4;

  -- Проверенный по Shamela хадис аль-Бухари и Муслима
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, graded_by_scholar,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000104',
    'hadith',
    'Достоинство благого слова и приветствия в Сунне',
    'وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ',
    'И благое слово — это милостыня (садака).',
    'Сахих аль-Бухари · Сахих Муслим',
    'Бухари № 2989, Муслим № 1009',
    'sahih',
    'Муттафакун алейхи (согласован аль-Бухари и Муслимом)',
    'shamela',
    'shamela:book_id=7776,page=72; book_id=10486,page=2256',
    true, 'verified', now(),
    'Фрагмент достоверного хадиса Абу Хурайры (да будет доволен им Аллах). Сверен по Сахиху аль-Бухари, Сахиху Муслима и Сахифе Хаммама ибн Мунаббиха. Полностью соответствует акыде ахлю-с-Сунна валь-Джамаа.'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, verification_status = 'verified'
  RETURNING id INTO v_src_hadith1;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_hadith1, v_les4, 'lesson', v_les4);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les4, 'dialog', 'Текст для чтения · Первое утро в учебном центре', 'نَصُّ الْقِرَاءَةِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les4, 'vocabulary', 'Словарь урока (8 новых слов)', 'الْمُفْرَدَاتُ', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les4, 'grammar', 'Обобщение Главы 1 и грамматический разбор хадиса', 'مُرَاجَعَةُ الْفَصْلِ الْأَوَّلِ', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les4, 'exercises', 'Практикум чтения и письма', 'التَّدْرِيبَاتُ', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les4, 'final_check', 'Итоговая проверка Главы 1', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les4, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'هٰذَا صَبَاحٌ طَيِّبٌ فِي مَرْكَزِ اللُّغَةِ الْعَرَبِيَّةِ.', 'Это доброе утро в центре арабского языка.', 'هٰذَا صَبَاحٌ طَيِّبٌ فِي مَرْكَزِ اللُّغَةِ الْعَرَبِيَّةِ.', 1),
    (v_les4, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'اِسْمِي يَاسِرٌ، أَنَا طَالِبٌ جَدِيدٌ فِي هٰذَا الْفَصْلِ.', 'Меня зовут Ясир, я новый ученик в этом классе.', 'اِسْمِي يَاسِرٌ، {br:180} {ph:ˈʔa.na|أَنَا} طَالِبٌ جَدِيدٌ فِي هٰذَا الْفَصْلِ.', 2),
    (v_les4, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'هٰذَا طَارِقٌ. هُوَ زَمِيلِي وَأَخِي فِي الْإِسْلَامِ، وَهُوَ صَدِيقٌ طَيِّبٌ.', 'Это Тарик. Он мой однокурсник и мой брат в Исламе, и он добрый друг.', 'هٰذَا طَارِقٌ. {br:180} هُوَ زَمِيلِي وَأَخِي فِي الْإِسْلَامِ، وَهُوَ صَدِيقٌ طَيِّبٌ.', 3),
    (v_les4, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'وَهٰذَا الْأُسْتَاذُ مَنْصُورٌ. هُوَ مُعَلِّمُ اللُّغَةِ الْعَرَبِيَّةِ.', 'А это устаз Мансур. Он преподаватель арабского языка.', 'وَهٰذَا الْأُسْتَاذُ مَنْصُورٌ. {br:180} هُوَ مُعَلِّمُ اللُّغَةِ الْعَرَبِيَّةِ.', 4),
    (v_les4, v_s_d1, v_amina,  'b', 'آمِنَةُ',  'f', 'اِسْمِي آمِنَةُ، وَطَارِقٌ أَخِي. أَنَا طَالِبَةٌ فِي الْمَرْكَزِ.', 'Меня зовут Амина, а Тарик — мой брат. Я ученица в центре.', 'اِسْمِي آمِنَةُ، وَطَارِقٌ أَخِي. {br:180} {ph:ˈʔa.na|أَنَا} طَالِبَةٌ فِي الْمَرْكَزِ.', 5),
    (v_les4, v_s_d1, v_amina,  'b', 'آمِنَةُ',  'f', 'هٰذِهِ مَرْيَمُ. هِيَ أُخْتِي وَصَدِيقَتِي الْجَدِيدَةُ، وَالْأُسْتَاذَةُ سَلْمَى مُعَلِّمَتِي.', 'Это Марьям. Она моя сестра и новая подруга, а устаза Сальма — моя преподавательница.', 'هٰذِهِ مَرْيَمُ. {br:180} هِيَ أُخْتِي وَصَدِيقَتِي الْجَدِيدَةُ، {br:180} وَالْأُسْتَاذَةُ سَلْمَى مُعَلِّمَتِي.', 6),
    (v_les4, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'السَّلَامُ كَلِمَةٌ طَيِّبَةٌ، وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ!', 'Приветствие мира (салям) — благое слово, а благое слово — милостыня!', 'السَّلَامُ كَلِمَةٌ طَيِّبَةٌ، {br:200} وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ!', 7);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('كَلِمَةٌ', 'слово, речь', 'калиматун', 'noun', 'f', 'كَلِمَاتٌ', 'ك ل م', 'Имя женского рода на ـةٌ: الْكَلِمَةُ الطَّيِّبَةُ (благое слово).', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('طَيِّبٌ', 'благой, добрый, хороший', 'тˤаййибун', 'adj', 'm', 'ط ي ب', 'Женский род: طَيِّبَةٌ. Обратите внимание на шадду с кясрой над Йа (يِّ).', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('صَدَقَةٌ', 'милостыня, доброе пожертвование (садака)', 'садакъатун', 'noun', 'f', 'صَدَقَاتٌ', 'ص د ق', 'Тот же корень искренности ص-د-ق, что и в слове صَدِيقٌ (друг)!', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('صَبَاحٌ', 'утро', 'саба̄х̣ун', 'noun', 'm', 'ص ب ح', 'صَبَاحُ الْخَيْرِ — доброе утро; صَبَاحٌ طَيِّبٌ — благое утро.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مَرْكَزٌ', 'центр (учебный, научный)', 'марказун', 'noun', 'm', 'مَرَاكِزُ', 'ر ك ز', 'مَرْكَزُ اللُّغَةِ الْعَرَبِيَّةِ — центр арабского языка.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('فَصْلٌ', 'учебный класс, аудитория; глава, сезон', 'фаслюн', 'noun', 'm', 'فُصُولٌ', 'ف ص ل', 'فِي هٰذَا الْفَصْلِ — в этом учебном классе.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('أَخٌ', 'брат', 'ахун', 'noun', 'm', 'إِخْوَةٌ', 'أ خ و', 'أَخِي — мой брат (по крови или по вере).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('أُخْتٌ', 'сестра', 'ухтун', 'noun', 'f', 'أَخَوَاتٌ', 'أ خ و', 'أُخْتِي — моя сестра.', 'published') RETURNING id INTO w8;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ.', 'Благое слово — милостыня.', 'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ.', 1),
    (w7, 'طَارِقٌ أَخِي وَصَدِيقِي.', 'Тарик — мой брат и мой друг.', 'طَارِقٌ أَخِي وَصَدِيقِي.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les4, w1, true, 'Ключевое слово хадиса урока', 1),
    (v_les4, w2, true, 'طَيِّبٌ / طَيِّبَةٌ — благой, добрый', 2),
    (v_les4, w3, true, 'Милостыня (корень ص د ق)', 3),
    (v_les4, w4, true, 'Утреннее время', 4),
    (v_les4, w5, true, 'Учебный центр', 5),
    (v_les4, w6, true, 'Класс, аудитория', 6),
    (v_les4, w7, true, 'أَخِي — мой брат', 7),
    (v_les4, w8, true, 'أُخْتِي — моя сестра', 8);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les4, v_s_gr,
    'Разбор пророческого хадиса «الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ» и свод Главы 1',
    'تَحْلِيلُ الْجُمْلَةِ الِاسْمِيَّةِ فِي الْحَدِيثِ النَّبَوِيِّ',
    'Посмотрите, как вы уже в конце **Главы 1** можете самостоятельно разобрать каждое слово подлинного пророческого хадиса:\n\n- **الْكَلِمَةُ** (*слово*) — **подлежащее (аль-мубтада)**, определено артиклем **الـ**, стоит с одной даммой.\n- **الطَّيِّبَةُ** (*благое*) — **определение** к слову الْكَلِمَةُ: копирует его женский род (**ـَة**), артикль **الـ** и дамму (**ـُ**). Буква **ط** — солнечная, поэтому читаем **[атˤ-тˤаййибату]**.\n- **صَدَقَةٌ** (*милостыня*) — **сказуемое (аль-хабар)**: стоит **без артикля الـ** с танвином **ـٌ**, завершая мысль («есть милостыня»)!',
    '[
      {
        "caption": "Все личные и слитные местоимения Главы 1",
        "headers": ["Значение", "Отдельное местоимение", "Слитный суффикс («мой / твой»)", "Указание («это»)"],
        "rows": [
          ["Я (м. и ж.)", "أَنَا", "ـِي (صَدِيقِي)", "—"],
          ["Ты (муж.)", "أَنْتَ", "ـكَ (صَدِيقُكَ)", "—"],
          ["Ты (жен.)", "أَنْتِ", "ـكِ (صَدِيقُكِ)", "—"],
          ["Он / это (муж.)", "هُوَ", "ـهُ (изучим далее)", "هٰذَا"],
          ["Она / это (жен.)", "هِيَ", "ـهَا (изучим далее)", "هٰذِهِ"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "الْكَلِمَةُ الطَّيِّبَةُ (благое слово — словосочетание)", "right": "الْكَلِمَةُ طَيِّبَةٌ. (Слово — благое. — законченное предложение)", "note": "Когда у обоих слов есть الـ, это определение («какое слово?»); когда второе слово без الـ с танвином — это уже сказуемое!" }
    ]'::jsonb,
    '[
      { "ar": "الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ.", "ru": "Благое слово — милостыня." },
      { "ar": "طَارِقٌ أَخِي، وَمَرْيَمُ أُخْتِي.", "ru": "Тарик — мой брат, а Марьям — моя сестра." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les4, v_s_ex, 'reading', 'reading_comprehension', 'Прочитайте отрывок и ответьте, кем приходится Тарик ученице Амине:', 'اِسْمِي آمِنَةُ، وَطَارِقٌ أَخِي. أَنَا طَالِبَةٌ فِي الْمَرْكَزِ.',
      '{"passage_ru": "", "options": ["Тарик — её брат (أَخِي)", "Тарик — её преподаватель", "Тарик — новый директор центра", "Они не знакомы"], "correct": 0}'::jsonb,
      'Амина прямо говорит: وَطَارِقٌ أَخِي (а Тарик — мой брат).', 1, false, 'published', 1),
    (v_les4, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Почему в хадисе «الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ» слово «صَدَقَةٌ» стоит без артикля «الـ» и с танвином?', 'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ',
      '{"options": ["Потому что это сказуемое (хабар), сообщающее новую мысль", "Потому что оно мужского рода", "После солнечных букв артикль не пишется", "Потому что перед ним звательная частица"], "correct": 0}'::jsonb,
      'В именном предложении подлежащее الْكَلِمَةُ الطَّيِّبَةُ определено, а сказуемое صَدَقَةٌ стоит в неопределённом состоянии с танвином.', 2, false, 'published', 2),
    (v_les4, v_s_ex, 'listening', 'listen_pick', 'Прослушайте высказывание устаза Мансура и выберите его запись:', 'وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ.',
      '{"tts_text": "وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ.", "options": ["وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ.", "هٰذَا صَبَاحٌ طَيِّبٌ.", "طَارِقٌ أَخِي وَصَدِيقِي.", "أَنَا طَالِبٌ فِي الْمَرْكَزِ."], "correct": 0}'::jsonb,
      'Прозвучал хадис: وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ.', 1, false, 'published', 3),
    (v_les4, v_s_ex, 'grammar_vocab', 'ar2ru', 'Какой общий трёхбуквенный корень объединяет слова «صَدِيقٌ» (друг) и «صَدَقَةٌ» (милостыня)?', NULL,
      '{"options": ["ص - د - ق (правдивость, искренность)", "ك - ل - م (речь)", "ط - ي - ب (благость)", "ع - ل - م (знание)"], "correct": 0}'::jsonb,
      'Оба слова восходят к корню ص-د-ق: друг искренен в дружбе, а садака подтверждает искренность веры.', 2, false, 'published', 4),
    (v_les4, v_s_ex, 'writing', 'build_sentence', 'Соберите пророческое изречение «Благое слово — милостыня»:', NULL,
      '{"target_tokens": ["الْكَلِمَةُ", "الطَّيِّبَةُ", "صَدَقَةٌ."], "distractors": ["صَبَاحٌ", "طَيِّبٌ"]}'::jsonb,
      'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ.', 2, false, 'published', 5),
    (v_les4, v_s_ex, 'grammar_vocab', 'matching', 'Соедините слова с их переводом:', NULL,
      '{"pairs": [{"left": "كَلِمَةٌ", "right": "слово"}, {"left": "صَدَقَةٌ", "right": "милостыня"}, {"left": "أَخٌ", "right": "брат"}, {"left": "أُخْتٌ", "right": "сестра"}]}'::jsonb,
      'Отлично! Все слова первой главы усвоены.', 1, false, 'published', 6),
    (v_les4, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Тарик — мой брат»', NULL,
      '{"accepted": ["طَارِقٌ أَخِي", "طارق أخي", "طارق اخي", "طَارِقٌ أَخِي."], "hint_words": ["طَارِقٌ", "أَخِي", "أُخْتِي", "صَدِيقِي"]}'::jsonb,
      'طَارِقٌ أَخِي — именное предложение из подлежащего и сказуемого со слитным местоимением ـِي.', 2, false, 'published', 7),
    (v_les4, v_s_ex, 'writing', 'writing_prompt', 'Письменная практика: напишите о себе 2–3 коротких предложения по-арабски (поздоровайтесь, назовите своё имя и кто вы — напр. السَّلَامُ عَلَيْكُمْ. اِسْمِي ... أَنَا طَالِبٌ ...):', NULL,
      '{"min_words": 4, "required_any": ["اسمي", "أنا", "انا", "طالب", "طالبة", "السلام"], "sample_answer": "السَّلَامُ عَلَيْكُمْ. اِسْمِي يَاسِرٌ. أَنَا طَالِبٌ جَدِيدٌ.", "hint_words": ["السَّلَامُ", "عَلَيْكُمْ.", "اِسْمِي", "أَنَا", "طَالِبٌ", "طَالِبَةٌ", "جَدِيدٌ.", "جَدِيدَةٌ."]}'::jsonb,
      'Прекрасно! Вы уже самостоятельно составляете связный рассказ о себе на арабском языке.', 2, false, 'published', 8);

  -- Публикуем Урок 4 после привязки проверенного хадиса
  UPDATE public.lessons SET status = 'published' WHERE id = v_les4;

END $$;
