-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 2 (Начальный II) · Модуль 2.2
-- Глава 4 (Уроки 13–16): «Вчерашний день и глагол прошедшего времени (ед. число)»
--   • Урок 13: Глагол прошедшего времени 3-го лица: هُوَ فَعَلَ / هِيَ فَعَلَتْ
--   • Урок 14: 1-е и 2-е лицо ед. числа: أَنَا ـتُ / أَنْتَ ـتَ / أَنْتِ ـتِ
--   • Урок 15: Благодарность и вчерашние дела + Коран 14:7 (Shamela aya_id=1757)
--   • Урок 16 (Книжное чтение): «Вчерашний вечер в гостях у дедушки» + хадис аль-Бухари № 5027
--   • Экзамен после Главы 4 (Уровень 2)
-- ============================================================================

DO $$
DECLARE
  v_l2 integer;
  v_m22 integer;
  v_c4 integer;

  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  v_les13 integer;
  v_les14 integer;
  v_les15 integer;
  v_les16 integer;

  v_s_d1 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_shukr uuid;
  v_src_khairukum uuid;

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

  -- Модуль 2.2 Уровня 2
  INSERT INTO public.modules (level_id, number, title, title_ar, description, objectives, status, sort)
  VALUES (
    v_l2, 2,
    'Модуль 2.2 · Глагол прошедшего времени и рассказы о прошлом',
    'الْوَحْدَةُ الثَّانِيَةُ: الْفِعْلُ الْمَاضِي وَقِصَصُ الْمَاضِي',
    'Полное освоение глагола прошедшего времени (الْفِعْلُ الْمَاضِي): спряжение в единственном и множественном числе, отрицание прошедшего времени с مَا, глагол-связка كَانَ / كَانَتْ, выражения времени (أَمْسِ, الْأُسْبُوعَ الْمَاضِيَ), конструкции قَبْلَ أَنْ / بَعْدَ أَنْ и связные рассказы о путешествиях и истории.',
    '["Спрягать арабский глагол прошедшего времени по всем лицам (هُوَ / هِيَ / أَنَا / أَنْتَ / أَنْتِ / نَحْنُ / أَنْتُمْ / هُمْ)", "Отрицать действия в прошлом с помощью частицы مَا", "Переводить именные предложения в прошедшее время с كَانَ / كَانَتْ", "Рассказывать о вчерашнем дне, поездке и прочитанной книге", "Использовать союзы قَبْلَ أَنْ (прежде чем) и بَعْدَ أَنْ (после того как)"]'::jsonb,
    'published', 2
  )
  ON CONFLICT (level_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    description = EXCLUDED.description,
    objectives = EXCLUDED.objectives,
    status = 'published',
    sort = 2
  RETURNING id INTO v_m22;

  -- Глава 4 Модуля 2.2
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m22, 1,
    'Глава 4 · Вчерашний день и прошедшее время (ед. число)',
    'الْفَصْلُ الرَّابِعُ: يَوْمُ أَمْسِ وَالْفِعْلُ الْمَاضِي',
    'Основа глагола прошедшего времени в 3-м, 1-м и 2-м лице единственного числа и рассказ о прошедшем дне',
    'published', 4
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 4
  RETURNING id INTO v_c4;

  -- Верифицированные исламские первоисточники (Shamela: Коран 14:7, аль-Бухари № 5027)
  v_src_shukr := '11111111-1111-4111-a111-000000000207'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_shukr, 'quran',
    'Коран · Сура 14 «Ибрахим», аят 7',
    'وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ وَلَئِنْ كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ',
    'И вот возвестил ваш Господь: «Если вы будете благодарны, то Я непременно приумножу вам [милости]; а если вы будете неблагодарны, то поистине наказание Моё сурово».',
    14, 'إبراهيم', 'Ибрахим', 7, 7,
    'shamela', 'quran:14:7 (aya_id=1757)',
    true, 'verified', now(), 'Сверено по Shamela Mushaf Hafs (aya_id=1757).'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  v_src_khairukum := '11111111-1111-4111-a111-000000000208'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, bibliography_ref,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_khairukum, 'hadith',
    'Сахих аль-Бухари № 5027 · Лучший из вас тот, кто изучил Коран и обучил ему',
    'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ.',
    'Посланник Аллаха ﷺ сказал: «Лучший из вас — тот, кто изучил Коран и обучил ему других».',
    'Сахих аль-Бухари', '5027', 'sahih',
    'Shamela: صحيح البخاري — ط السلطانية (book_id=1681, page_id=7490).',
    'shamela', 'book_id=1681, page_id=7490',
    true, 'verified', now(), 'Достоверный хадис из «Сахиха» аль-Бухари. Сверено по Shamela.'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  -- ==========================================================================
  -- УРОК 13 (L2): Что произошло вчера? (3-е лицо прошедшего времени: فَعَلَ / فَعَلَتْ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c4, 1,
    'Урок 13 · Вчерашний день: 3-е лицо прошедшего времени (فَعَلَ / فَعَلَتْ)',
    'الدَّرْسُ الثَّالِثَ عَشَرَ: مَاذَا حَدَثَ أَمْسِ؟',
    'standard',
    'Знакомство с арабским глаголом прошедшего времени (الْفِعْلُ الْمَاضِي): базовая форма мужского рода «он сделал» (ذَهَبَ، قَرَأَ، كَتَبَ) и женского рода «она сделала» с окончанием ـتْ (ذَهَبَتْ، قَرَأَتْ).',
    18, 'published', 13
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les13;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les13;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les13;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les13;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les13;
  DELETE FROM public.exercises WHERE lesson_id = v_les13;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les13, 'dialog', 'Диалог · Как прошёл вчерашний день', 'الْحِوَارُ: كَيْفَ مَرَّ يَوْمُ أَمْسِ؟', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les13, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les13, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les13, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les13, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les13, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'أَيْنَ ذَهَبَ يَاسِرٌ أَمْسِ بَعْدَ الظُّهْرِ؟', 'Куда пошёл Ясир вчера после зухра?', 1),
    (v_les13, v_s_d1, v_mansur, 'b', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'ذَهَبَ يَاسِرٌ إِلَى الْمَكْتَبَةِ الْكَبِيرَةِ وَقَرَأَ كِتَابًا نَافِعًا.', 'Ясир пошёл в большую библиотеку и прочитал полезную книгу.', 2),
    (v_les13, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'وَهَلْ كَتَبَ الْوَاجِبَ قَبْلَ الْمَغْرِبِ؟', 'А он написал домашнее задание до магриба?', 3),
    (v_les13, v_s_d1, v_mansur, 'b', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'نَعَمْ، كَتَبَ الْوَاجِبَ ثُمَّ رَجَعَ إِلَى الْبَيْتِ مَسَاءً.', 'Да, он написал задание, а затем вернулся домой вечером.', 4),
    (v_les13, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'أَمَّا آمِنَةُ فَحَضَرَتِ الدَّرْسَ مُبَكِّرَةً وَفَهِمَتِ الْقَاعِدَةَ جَيِّدًا.', 'Что касается Амины, то она пришла на урок рано и хорошо поняла правило.', 5),
    (v_les13, v_s_d1, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ، وَسَاعَدَتْ أُخْتَهَا الصَّغِيرَةَ فِي قِرَاءَةِ السُّورَةِ الْجَدِيدَةِ.', 'Да, и она помогла своей младшей сестре в чтении новой суры.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('ذَهَبَ', 'он пошёл / отправился', 'захаба', 'verb', 'ذ ه ب', 'Прошедшее время 3 л. м.р.; ж.р.: ذَهَبَتْ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('قَرَأَ', 'он прочитал', 'караа', 'verb', 'ق ر أ', 'Прошедшее время 3 л. м.р.; ж.р.: قَرَأَتْ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('كَتَبَ', 'он написал', 'катаба', 'verb', 'ك ت ب', 'Прошедшее время 3 л. м.р.; ж.р.: كَتَبَتْ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('رَجَعَ', 'он вернулся', 'раджа‘а', 'verb', 'ر ج ع', 'Прошедшее время 3 л. м.р.; ж.р.: رَجَعَتْ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('حَضَرَ', 'он пришёл / присутствовал', 'хадара', 'verb', 'ح ض ر', 'Прошедшее время 3 л. м.р.; ж.р.: حَضَرَتْ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('فَهِمَ', 'он понял', 'фахима', 'verb', 'ف ه م', 'Прошедшее время 3 л. м.р.; ж.р.: فَهِمَتْ', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('سَاعَدَ', 'он помог', 'саа‘ада', 'verb', 'س ع د', 'Порода III; ж.р.: سَاعَدَتْ', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَمْسِ', 'вчера', 'амси', 'noun', 'أ م س', 'Неизменяемое наречие времени (всегда с кясрой)', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les13, w1, true, 1), (v_les13, w2, true, 2), (v_les13, w3, true, 3), (v_les13, w4, true, 4),
    (v_les13, w5, true, 5), (v_les13, w6, true, 6), (v_les13, w7, true, 7), (v_les13, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'ذَهَبَ الطَّالِبُ إِلَى الْمَسْجِدِ أَمْسِ.', 'Вчера ученик ходил в мечеть.', 1),
    (w6, 'فَهِمَتْ مَرْيَمُ الدَّرْسَ بِسُهُولَةٍ.', 'Марьям легко поняла урок.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les13, v_s_gr,
    'Глагол прошедшего времени (الْفِعْلُ الْمَاضِي): 3-е лицо (هُوَ / هِيَ)',
    'الْفِعْلُ الْمَاضِي: الْغَائِبُ وَالْغَائِبَةُ',
    'В арабском языке словарной (исходной) формой глагола является **3-е лицо мужского рода прошедшего времени** («он сделал») — без каких-либо приставок, с **фатхой на конце**:\n- `ذَهَبَ` (он пошёл), `كَتَبَ` (он написал), `فَهِمَ` (он понял).\n\nЧтобы образовать **женский род («она сделала»)**, к основе просто добавляется **تْ** с сукуном (تَاءُ التَّأْنِيثِ):\n- `ذَهَبَتْ` (она пошла), `كَتَبَتْ` (она написала), `فَهِمَتْ` (она поняла).\n\n*Важное правило чтения:* если после `ـتْ` идёт слово с артиклем `الْـ`, то для плавного соединения сукун заменяется на кясру: `حَضَرَتِ الدَّرْسَ` (она пришла на урок).',
    '[{"caption":"Прошедшее время: هُوَ → هِيَ","headers":["Значение","هُوَ (он)","هِيَ (она)","Настоящее вр. (для сравнения)"],"rows":[["пойти","ذَهَبَ","ذَهَبَتْ","يَذْهَبُ"],["прочитать","قَرَأَ","قَرَأَتْ","يَقْرَأُ"],["написать","كَتَبَ","كَتَبَتْ","يَكْتُبُ"],["вернуться","رَجَعَ","رَجَعَتْ","يَرْجِعُ"],["понять","فَهِمَ","فَهِمَتْ","يَفْهَمُ"],["помочь","سَاعَدَ","سَاعَدَتْ","يُسَاعِدُ"]]}]'::jsonb,
    '[{"left":"يَذْهَبُ يَاسِرٌ (сейчас)","right":"ذَهَبَ يَاسِرٌ أَمْسِ (вчера)","note":"В прошедшем времени нет приставки يَـ — меняется только окончание."}]'::jsonb,
    '[{"ar":"قَرَأَ يَاسِرٌ كِتَابًا نَافِعًا أَمْسِ.","ru":"Вчера Ясир прочитал полезную книгу."},{"ar":"سَاعَدَتْ آمِنَةُ أُخْتَهَا الصَّغِيرَةَ.","ru":"Амина помогла своей младшей сестре."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les13, v_s_ex, 'ar2ru', 'grammar_vocab', '1. Как переводится глагол «رَجَعَ»?', 'رَجَعَ',
     '{"options":["он вернулся","он пошёл","он понял","он написал"],"correct":0}'::jsonb,
     'رَجَعَ — «он вернулся» (прошедшее время от يَرْجِعُ).', 1, 'published'),
    (v_les13, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Выберите форму прошедшего времени для женского рода: «آمِنَةُ ___ الْقَاعِدَةَ جَيِّدًا.» (Амина поняла правило)', 'آمِنَةُ ___ الْقَاعِدَةَ جَيِّدًا.',
     '{"options":["فَهِمَ","فَهِمَتْ","تَفْهَمُ","يَفْهَمُ"],"correct":1}'::jsonb,
     'Для هِيَ (она) в прошедшем времени добавляется окончание ـتْ: فَهِمَتْ.', 2, 'published'),
    (v_les13, v_s_ex, 'ru2ar', 'grammar_vocab', '3. Как сказать по-арабски «вчера»?', NULL,
     '{"options":["أَمْسِ","غَدًا","الْيَوْمَ","دَائِمًا"],"correct":0}'::jsonb,
     'أَمْسِ — «вчера» (всегда оканчивается на кясру).', 3, 'published'),
    (v_les13, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'ذَهَبَ يَاسِرٌ إِلَى الْمَكْتَبَةِ الْكَبِيرَةِ وَقَرَأَ كِتَابًا نَافِعًا.',
     '{"tts_text":"ذَهَبَ يَاسِرٌ إِلَى الْمَكْتَبَةِ الْكَبِيرَةِ وَقَرَأَ كِتَابًا نَافِعًا.","options":["Ясир пошёл в большую библиотеку и прочитал полезную книгу.","Ясир вернулся из мечети и написал письмо.","Амина пришла на урок и помогла сестре.","Тарик пошёл на рынок и купил книгу."],"correct":0}'::jsonb,
     'ذَهَبَ — пошёл, قَرَأَ — прочитал, كِتَابًا نَافِعًا — полезную книгу.', 4, 'published'),
    (v_les13, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Вчера Ясир написал домашнее задание»', NULL,
     '{"target_tokens":["كَتَبَ","يَاسِرٌ","الْوَاجِبَ","أَمْسِ"],"distractors":["يَكْتُبُ","غَدًا"]}'::jsonb,
     'كَتَبَ يَاسِرٌ الْوَاجِبَ أَمْسِ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 14 (L2): Я написал, ты прочитал, ты прочитала (أَنَا ـتُ / أَنْتَ ـتَ / أَنْتِ ـتِ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c4, 2,
    'Урок 14 · Прошедшее время: «я» (ـتُ), «ты м.р.» (ـتَ), «ты ж.р.» (ـتِ)',
    'الدَّرْسُ الرَّابِعَ عَشَرَ: قَرَأْتُ وَقَرَأْتَ وَقَرَأْتِ',
    'standard',
    'Личные окончания глагола прошедшего времени в 1-м и 2-м лице единственного числа: сукун на последней букве корня + ـتُ (я), ـتَ (ты м.р.), ـتِ (ты ж.р.).',
    18, 'published', 14
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les14;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les14;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les14;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les14;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les14;
  DELETE FROM public.exercises WHERE lesson_id = v_les14;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les14, 'dialog', 'Диалоги · Что ты делал вчера?', 'الْحِوَارُ: مَاذَا فَعَلْتَ أَمْسِ؟', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les14, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les14, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les14, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les14, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les14, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'هَلْ حَفِظْتَ الْكَلِمَاتِ الْجَدِيدَةَ أَمْسِ يَا طَارِقُ؟', 'Ты выучил вчера новые слова, Тарик?', 1),
    (v_les14, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'نَعَمْ يَا أُسْتَاذُ، حَفِظْتُ الْكَلِمَاتِ وَسَمِعْتُ التَّسْجِيلَ الصَّوْتِيَّ مَرَّتَيْنِ.', 'Да, устаз, я выучил слова и прослушал аудиозапись дважды.', 2),
    (v_les14, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَحْسَنْتَ! وَأَيْنَ كَتَبْتَ الْأَمْثِلَةَ؟', 'Молодец! А где ты записал примеры?', 3),
    (v_les14, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'كَتَبْتُ الْأَمْثِلَةَ فِي دَفْتَرِي الْجَدِيدِ وَرَاجَعْتُ الدَّرْسَ كُلَّهُ.', 'Я записал примеры в свою новую тетрадь и повторил весь урок.', 4),
    (v_les14, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'وَأَنْتِ يَا مَرْيَمُ، مَاذَا قَرَأْتِ مَسَاءَ أَمْسِ؟', 'А ты, Марьям, что ты читала вчера вечером?', 5),
    (v_les14, v_s_d1, v_maryam, 'b', 'مَرْيَمُ', 'f', 'قَرَأْتُ سُورَةَ الْكَهْفِ وَشَرِبْتُ الشَّايَ مَعَ وَالِدَتِي.', 'Я прочитала суру «Аль-Кахф» и пила чай с мамой.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('حَفِظْتُ', 'я выучил наизусть', 'хафизту', 'verb', 'ح ف ظ', 'От основы حَفِظَ (он выучил)', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('سَمِعْتُ', 'я услышал / прослушал', 'сами‘ту', 'verb', 'س م ع', 'От основы سَمِعَ (он услышал)', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('رَاجَعْتُ', 'я повторил (урок)', 'рааджа‘ту', 'verb', 'ر ج ع', 'От основы رَاجَعَ (он повторил)', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('فَعَلْتَ / فَعَلْتِ', 'ты сделал / ты сделала', 'фа‘альта / фа‘альти', 'verb', 'ف ع ل', '2-е лицо м.р. (ـتَ) и ж.р. (ـتِ)', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('شَرِبْتُ', 'я выпил / пил', 'шарибту', 'verb', 'ش ر ب', 'От основы شَرِبَ (он выпил)', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('تَسْجِيلٌ صَوْتِيٌّ', 'аудиозапись', 'тасджиилюн саутийюн', 'noun', 'تَسْجِيلَاتٌ صَوْتِيَّةٌ', 'س ج ل', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('مَرَّتَيْنِ', 'дважды, два раза', 'марратайн', 'noun', 'م ر ر', 'Двойственное число от مَرَّةٌ (раз)', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('مِثَالٌ', 'пример', 'мисаалюн', 'noun', 'أَمْثِلَةٌ', 'م ث ل', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les14, w1, true, 1), (v_les14, w2, true, 2), (v_les14, w3, true, 3), (v_les14, w4, true, 4),
    (v_les14, w5, true, 5), (v_les14, w6, true, 6), (v_les14, w7, true, 7), (v_les14, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'حَفِظْتُ عَشْرَ كَلِمَاتٍ جَدِيدَةٍ أَمْسِ.', 'Вчера я выучил десять новых слов.', 1),
    (w2, 'سَمِعْتُ الْحِوَارَ مَرَّتَيْنِ.', 'Я прослушал диалог дважды.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les14, v_s_gr,
    'Окончания прошедшего времени: ـتُ («я»), ـتَ («ты м.р.»), ـتِ («ты ж.р.»)',
    'تَاءُ الْفَاعِلِ (ـتُ / ـتَ / ـتِ)',
    'Три самые частые формы в живой речи о прошлом отличаются **всего одной огласовкой над буквой ت** (при этом на последней букве корня ставится **сукун**):\n- **أَنَا (я)** → **ـتُ** (дамма): `كَتَبْتُ` (я написал/написала — одинаково для мужчин и женщин!)\n- **أَنْتَ (ты, м.р.)** → **ـتَ** (фатха): `كَتَبْتَ` (ты написал)\n- **أَنْتِ (ты, ж.р.)** → **ـتِ** (кясра): `كَتَبْتِ` (ты написала)',
    '[{"caption":"Спряжение глаголов в единственном числе (прошедшее время)","headers":["Местоимение","Окончание","كَتَبَ (писать)","سَمِعَ (слышать)","قَرَأَ (читать)"],"rows":[["أَنَا (я)","ـْتُ","كَتَبْتُ","سَمِعْتُ","قَرَأْتُ"],["أَنْتَ (ты, м.р.)","ـْتَ","كَتَبْتَ","سَمِعْتَ","قَرَأْتَ"],["أَنْتِ (ты, ж.р.)","ـْتِ","كَتَبْتِ","سَمِعْتِ","قَرَأْتِ"],["هُوَ (он)","ـَ","كَتَبَ","سَمِعَ","قَرَأَ"],["هِيَ (она)","ـَتْ","كَتَبَتْ","سَمِعَتْ","قَرَأَتْ"]]}]'::jsonb,
    '[{"left":"مَاذَا قَرَأْتَ يَا طَارِقُ؟","right":"مَاذَا قَرَأْتِ يَا مَرْيَمُ؟","note":"Фатха (ـتَ) — обращение к мужчине, кясра (ـتِ) — к женщине, дамма (ـتُ) — о себе."}]'::jsonb,
    '[{"ar":"حَفِظْتُ الدَّرْسَ وَكَتَبْتُ الْأَمْثِلَةَ.","ru":"Я выучил урок и записал примеры."},{"ar":"هَلْ سَمِعْتِ التَّسْجِيلَ يَا آمِنَةُ؟","ru":"Ты прослушала аудиозапись, Амина?"}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les14, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Как спросить у Амины: «Что ты прочитала вчера?»', 'مَاذَا ___ أَمْسِ يَا آمِنَةُ؟',
     '{"options":["قَرَأْتَ","قَرَأْتِ","قَرَأْتُ","قَرَأَتْ"],"correct":1}'::jsonb,
     'Обращение к женщине (أَنْتِ): окончание ـتِ → قَرَأْتِ.', 1, 'published'),
    (v_les14, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Выберите форму 1-го лица: «Я прослушал аудиозапись дважды»', '___ التَّسْجِيلَ الصَّوْتِيَّ مَرَّتَيْنِ.',
     '{"options":["سَمِعْتُ","سَمِعْتَ","سَمِعْتِ","سَمِعَ"],"correct":0}'::jsonb,
     'Для أَنَا («я») ставится дамма над ت: سَمِعْتُ.', 2, 'published'),
    (v_les14, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает слово «مَرَّتَيْنِ»?', 'مَرَّتَيْنِ',
     '{"options":["дважды, два раза","один раз","каждый день","вчера вечером"],"correct":0}'::jsonb,
     'مَرَّةٌ — «раз», مَرَّتَيْنِ — «дважды».', 3, 'published'),
    (v_les14, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите точный перевод:', 'كَتَبْتُ الْأَمْثِلَةَ فِي دَفْتَرِي الْجَدِيدِ وَرَاجَعْتُ الدَّرْسَ كُلَّهُ.',
     '{"tts_text":"كَتَبْتُ الْأَمْثِلَةَ فِي دَفْتَرِي الْجَدِيدِ وَرَاجَعْتُ الدَّرْسَ كُلَّهُ.","options":["Я записал примеры в свою новую тетрадь и повторил весь урок.","Ты прочитал книгу и пошёл в библиотеку.","Она выучила новые слова и помогла сестре.","Я выпил чай и вышел из дома."],"correct":0}'::jsonb,
     'كَتَبْتُ الْأَمْثِلَةَ — записал примеры, رَاجَعْتُ الدَّرْسَ كُلَّهُ — повторил весь урок.', 4, 'published'),
    (v_les14, v_s_ex, 'matching', 'grammar_vocab', '5. Соедините формы глагола с переводом:', NULL,
     '{"pairs":[{"left":"حَفِظْتُ","right":"я выучил"},{"left":"سَمِعْتَ","right":"ты (м.р.) услышал"},{"left":"قَرَأْتِ","right":"ты (ж.р.) прочитала"},{"left":"رَاجَعَتْ","right":"она повторила"}]}'::jsonb,
     'Огласовка над ت точно указывает на лицо и род.', 5, 'published');

  -- ==========================================================================
  -- УРОК 15 (L2): Благодарность и милости Аллаха + Коран 14:7 (Shamela)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c4, 3,
    'Урок 15 · Благодарность Аллаху и глаголы чувств (شَكَرَ، فَرِحَ، وَجَدَ)',
    'الدَّرْسُ الْخَامِسَ عَشَرَ: الشُّكْرُ لِلَّهِ عَلَى نِعَمِهِ',
    'standard',
    'Глаголы благодарности и эмоций в прошедшем времени (شَكَرَ، فَرِحَ، أَعْطَى، وَجَدَ), прямой объект со слитным местоимением (شَكَرْتُهُ) и аят суры «Ибрахим» (14:7).',
    18, 'published', 15
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les15;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les15;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les15;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les15;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les15;
  DELETE FROM public.exercises WHERE lesson_id = v_les15;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les15;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_shukr, v_les15, 'lesson', v_les15);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les15, 'dialog', 'Диалог · Потерянный и найденный учебник', 'الْحِوَارُ: وَجَدْتُ كِتَابِي وَشَكَرْتُ اللَّهَ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les15, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les15, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les15, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les15, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les15, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'أَمْسِ نَسِيتُ كِتَابِي فِي الْمَسْجِدِ بَعْدَ صَلَاةِ الْعَصْرِ.', 'Вчера я забыл свою книгу в мечети после молитвы аср.', 1),
    (v_les15, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'هَلْ بَحَثْتَ عَنْهُ؟ وَهَلْ وَجَدْتَهُ؟', 'Ты искал её? И нашёл ли ты её?', 2),
    (v_les15, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'نَعَمْ، رَجَعْتُ إِلَى الْمَسْجِدِ، فَوَجَدَهُ الْإِمَامُ وَأَعْطَانِي إِيَّاهُ.', 'Да, я вернулся в мечеть — имам нашёл её и отдал мне.', 3),
    (v_les15, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'الْحَمْدُ لِلَّهِ! لَا شَكَّ أَنَّكَ فَرِحْتَ كَثِيرًا.', 'Хвала Аллаху! Без сомнения, ты очень обрадовался.', 4),
    (v_les15, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'فَرِحْتُ كَثِيرًا وَشَكَرْتُ الْإِمَامَ وَشَكَرْتُ اللَّهَ عَلَى نِعَمِهِ.', 'Я очень обрадовался, поблагодарил имама и возблагодарил Аллаха за Его милости.', 5),
    (v_les15, v_s_d1, v_mansur, 'c', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَحْسَنْتَ يَا يَاسِرُ، فَالشُّكْرُ سَبَبٌ لِزِيَادَةِ النِّعَمِ كَمَا وَعَدَ اللَّهُ تَعَالَى فِي كِتَابِهِ.', 'Молодец, Ясир! Ведь благодарность — причина приумножения милостей, как обещал Всевышний Аллах в Своей Книге.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('نَسِيتُ', 'я забыл', 'насииту', 'verb', 'ن س ي', 'От основы نَسِيَ (он забыл)', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('بَحَثَ عَنْ', 'он искал (что-то)', 'бахаса ‘ан', 'verb', 'ب ح ث', 'Всегда употребляется с предлогом عَنْ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('وَجَدَ', 'он нашёл', 'ваджада', 'verb', 'و ج د', 'С местоимением: وَجَدْتُهُ (я нашёл его)', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('شَكَرَ', 'он поблагодарил', 'шакара', 'verb', 'ش ك ر', 'Прямой переходный глагол: شَكَرْتُ اللَّهَ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('فَرِحَ', 'он обрадовался', 'фариха', 'verb', 'ف ر ح', 'Прошедшее время: فَرِحْتُ كَثِيرًا', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَعْطَى', 'он дал / вручил', 'а‘таа', 'verb', 'ع ط و', 'Порода IV; أَعْطَانِي — «он дал мне»', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('نِعْمَةٌ', 'милость, благо', 'ни‘матун', 'noun', 'نِعَمٌ', 'ن ع م', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('زِيَادَةٌ', 'увеличение, приумножение', 'зияядатун', 'noun', 'ز ي د', 'Масдар глагола زَادَ (приумножить)', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les15, w1, true, 1), (v_les15, w2, true, 2), (v_les15, w3, true, 3), (v_les15, w4, true, 4),
    (v_les15, w5, true, 5), (v_les15, w6, true, 6), (v_les15, w7, true, 7), (v_les15, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w3, 'بَحَثْتُ عَنِ الْقَلَمِ وَوَجَدْتُهُ عَلَى الْمَكْتَبِ.', 'Я искал ручку и нашёл её на столе.', 1),
    (w4, 'شَكَرْتُ اللَّهَ عَلَى نِعْمَةِ الصِّحَّةِ وَالْعِلْمِ.', 'Я возблагодарил Аллаха за милость здоровья и знания.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les15, v_s_gr,
    'Слитные местоимения-объекты с глаголом (وَجَدْتُهُ / شَكَرْتُكَ / أَعْطَانِي)',
    'ضَمَائِرُ النَّصْبِ الْمُتَّصِلَةُ بِالْفِعْلِ',
    'Когда прямое дополнение выражено местоимением (*«его, её, тебя, меня»*), оно присоединяется **напрямую в конец глагола**:\n- **ـهُ** (его): `وَجَدْتُهُ` (я нашёл его), `شَكَرْتُهُ` (я поблагодарил его).\n- **ـهَا** (её): `قَرَأْتُهَا` (я прочитал её — например, суру).\n- **ـكَ / ـكِ** (тебя м.р. / ж.р.): `سَاعَدْتُكَ` (я помог тебе).\n- **ـنِي** (меня — с защитной буквой ن): `أَعْطَانِي` (он дал мне), `سَاعَدَنِي` (он помог мне).',
    '[{"caption":"Присоединение объектных местоимений к глаголу","headers":["Местоимение","Суффикс","Пример","Перевод"],"rows":[["его","ـهُ","وَجَدْتُهُ","я нашёл его"],["её","ـهَا","قَرَأْتُهَا","я прочитал её"],["тебя (м.р.)","ـكَ","شَكَرْتُكَ","я поблагодарил тебя"],["тебя (ж.р.)","ـكِ","سَاعَدْتُكِ","я помог тебе (ж.р.)"],["меня","ـنِي","سَاعَدَنِي","он помог мне"]]}]'::jsonb,
    '[{"left":"كِتَابِي (моя книга — с именем ـي)","right":"سَاعَدَنِي (он помог мне — с глаголом ـنِي)","note":"С существительным используется ـي, а с глаголом — обязательно ـنِي (с «нун аль-викая»)."}]'::jsonb,
    '[{"ar":"وَجَدْتُ الْكِتَابَ وَقَرَأْتُهُ كُلَّهُ.","ru":"Я нашёл книгу и прочитал её всю."},{"ar":"سَاعَدَنِي أَخِي فَشَكَرْتُهُ.","ru":"Мой брат помог мне, и я поблагодарил его."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les15, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Как сказать по-арабски «он помог мне»?', NULL,
     '{"options":["سَاعَدِي","سَاعَدَنِي","سَاعَدَهُ","سَاعَدْتُهُ"],"correct":1}'::jsonb,
     'С глаголом для «меня» всегда используется суффикс ـنِي: سَاعَدَنِي.', 1, 'published'),
    (v_les15, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Что означает фраза «بَحَثْتُ عَنْهُ وَوَجَدْتُهُ»?', 'بَحَثْتُ عَنْهُ وَوَجَدْتُهُ',
     '{"options":["Я искал его и нашёл его","Я забыл его и ушёл","Я прочитал его и закрыл","Я купил его и подарил"],"correct":0}'::jsonb,
     'بَحَثَ عَنْ — искать, وَجَدَ — найти.', 2, 'published'),
    (v_les15, v_s_ex, 'ru2ar', 'grammar_vocab', '3. Как переводится слово «милости (мн. ч.)»?', NULL,
     '{"options":["نِعَمٌ","نِعْمَةٌ","زِيَادَةٌ","أَمْثِلَةٌ"],"correct":0}'::jsonb,
     'نِعْمَةٌ (ед. ч.) → نِعَمٌ (мн. ч. «милости»).', 3, 'published'),
    (v_les15, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'فَرِحْتُ كَثِيرًا وَشَكَرْتُ اللَّهَ عَلَى نِعَمِهِ.',
     '{"tts_text":"فَرِحْتُ كَثِيرًا وَشَكَرْتُ اللَّهَ عَلَى نِعَمِهِ.","options":["Я очень обрадовался и возблагодарил Аллаха за Его милости.","Я забыл книгу в мечети после молитвы аср.","Имам нашёл учебник и отдал его ученику.","Я повторил весь урок перед экзаменом."],"correct":0}'::jsonb,
     'فَرِحْتُ كَثِيرًا — очень обрадовался, شَكَرْتُ اللَّهَ عَلَى نِعَمِهِ — возблагодарил Аллаха за Его милости.', 4, 'published'),
    (v_les15, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Вчера я забыл свою книгу в мечети»', NULL,
     '{"target_tokens":["أَمْسِ","نَسِيتُ","كِتَابِي","فِي","الْمَسْجِدِ"],"distractors":["وَجَدْتُ","غَدًا"]}'::jsonb,
     'أَمْسِ نَسِيتُ كِتَابِي فِي الْمَسْجِدِ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 16 (L2 · Книжное чтение): «Вчерашний вечер у дедушки» + хадис аль-Бухари № 5027
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c4, 4,
    'Урок 16 · Чтение: «Вечер чтения Корана у дедушки»',
    'الدَّرْسُ السَّادِسَ عَشَرَ (قِرَاءَةٌ): مَسَاءُ أَمْسِ عِنْدَ جَدِّي',
    'reading',
    'Связный книжный рассказ в прошедшем времени с обобщением всех форм ед. числа (هُوَ / هِيَ / أَنَا / أَنْتَ / أَنْتِ) и достоверным хадисом из «Сахиха» аль-Бухари № 5027.',
    20, 'published', 16
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les16;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les16;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les16;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les16;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les16;
  DELETE FROM public.exercises WHERE lesson_id = v_les16;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les16;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_khairukum, v_les16, 'lesson', v_les16);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les16, 'text', 'Текст для чтения · Вечер у дедушки', 'النَّصُّ: مَسَاءُ أَمْسِ فِي بَيْتِ جَدِّي', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les16, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les16, 'grammar', 'Обобщение Главы 4', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les16, 'exercises', 'Понимание текста и письмо', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les16, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les16, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'فِي مَسَاءِ أَمْسِ زُرْتُ بَيْتَ جَدِّي مَعَ أُخْتِي آمِنَةَ بَعْدَ صَلَاةِ الْمَغْرِبِ.', 'Вчера вечером я навестил дом моего дедушки вместе со своей сестрой Аминой после молитвы магриб.', 1),
    (v_les16, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'فَتَحَ جَدِّي الْبَابَ بِابْتِسَامَةٍ جَمِيلَةٍ وَاسْتَقْبَلَنَا بِفَرَحٍ كَبِيرٍ.', 'Дедушка открыл дверь с прекрасной улыбкой и встретил нас с большой радостью.', 2),
    (v_les16, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'أَعَدَّتْ جَدَّتِي الشَّايَ وَالتَّمْرَ، فَجَلَسَ الْجَمِيعُ فِي الْغُرْفَةِ الْهَادِئَةِ.', 'Бабушка приготовила чай и финики, и все сели в тихой комнате.', 3),
    (v_les16, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'فَتَحْتُ الْمُصْحَفَ وَقَرَأْتُ صَفْحَةً مِنْ سُورَةِ إِبْرَاهِيمَ، ثُمَّ سَمِعَ جَدِّي قِرَاءَتِي وَصَحَّحَ لِي كَلِمَةً وَاحِدَةً.', 'Я открыл мусхаф и прочитал страницу из суры «Ибрахим», затем дедушка выслушал моё чтение и поправил мне одно слово.', 4),
    (v_les16, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'قَالَ جَدِّي: يَا بُنَيَّ، قَالَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ.', 'Дедушка сказал: «Сынок, Пророк ﷺ сказал: лучший из вас — тот, кто изучил Коран и обучил ему других».', 5),
    (v_les16, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'شَكَرْتُ جَدِّي عَلَى نَصِيحَتِهِ الْغَالِيَةِ وَرَجَعْتُ إِلَى الْبَيْتِ سَعِيدًا.', 'Я поблагодарил дедушку за его ценный совет и счастливым вернулся домой.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('زُرْتُ', 'я навестил / посетил', 'зурту', 'verb', 'ز و ر', 'От основы زَارَ (он навестил)', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('اسْتَقْبَلَ', 'он встретил / принял (гостей)', 'истакбаля', 'verb', 'ق ب ل', 'Порода X: اسْتَقْبَلَنَا (встретил нас)', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('صَحَّحَ', 'он исправил / поправил', 'саххаха', 'verb', 'ص ح ح', 'Порода II: صَحَّحَ — يُصَحِّحُ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تَعَلَّمَ', 'он изучил / научился', 'та‘алляма', 'verb', 'ع ل م', 'Порода V: تَعَلَّمَ — يَتَعَلَّمُ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('عَلَّمَ', 'он обучил (кого-то)', '‘алляма', 'verb', 'ع ل م', 'Порода II: عَلَّمَ — يُعَلِّمُ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('مُصْحَفٌ', 'мусхаф (экземпляр Корана)', 'мусхафун', 'noun', 'مَصَاحِفُ', 'ص ح ف', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('نَصِيحَةٌ', 'добрый совет, наставление', 'насыыхатун', 'noun', 'نَصَائِحُ', 'ن ص ح', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('غَالٍ / غَالِيَةٌ', 'дорогой, ценный', 'гаалин / гаалиятун', 'adj', 'غ ل و', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les16, w1, true, 1), (v_les16, w2, true, 2), (v_les16, w3, true, 3), (v_les16, w4, true, 4),
    (v_les16, w5, true, 5), (v_les16, w6, true, 6), (v_les16, w7, true, 7), (v_les16, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w4, 'تَعَلَّمَ الطَّالِبُ الْقُرْآنَ ثُمَّ عَلَّمَهُ لِأَخِيهِ.', 'Ученик изучил Коран, а затем обучил ему своего брата.', 1),
    (w7, 'شَكَرْتُ أُسْتَاذِي عَلَى نَصِيحَتِهِ النَّافِعَةِ.', 'Я поблагодарил своего устаза за его полезный совет.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les16, v_s_gr,
    'Итог Главы 4: все формы прошедшего времени в ед. числе + пара تَعَلَّمَ / عَلَّمَ',
    'مُلَخَّصُ الْفَصْلِ الرَّابِعِ',
    'Обратите внимание на красивую пару однокоренных глаголов из хадиса (корень **ع ل م** — знание):\n- **عَلَّمَ** (порода II) — *обучил* другого.\n- **تَعَلَّمَ** (порода V, с приставкой `تَـ`) — *обучился сам, изучил*.\n\nВ прошедшем времени единственного числа мы уже умеем свободно рассказывать о событиях от всех 5 лиц: `ـْتُ` (я), `ـْتَ` (ты м.р.), `ـْتِ` (ты ж.р.), `ـَ` (он), `ـَتْ` (она).',
    '[{"caption":"Однокоренная пара ع ل م в хадисе","headers":["Глагол","Порода","Значение","Пример"],"rows":[["عَلِمَ","I","узнал / знал","عَلِمَ الطَّالِبُ الْحَقَّ"],["عَلَّمَ","II","обучил кого-то","عَلَّمَهُ الْقُرْآنَ"],["تَعَلَّمَ","V","изучил сам","تَعَلَّمَ الْقُرْآنَ"]]}]'::jsonb,
    '[{"left":"تَعَلَّمَ الْقُرْآنَ (изучил сам)","right":"عَلَّمَ الْقُرْآنَ (обучил другого)","note":"Приставка تَـ перед удвоенной основой переводит действие «на себя»."}]'::jsonb,
    '[{"ar":"زُرْتُ بَيْتَ جَدِّي أَمْسِ وَقَرَأْتُ الْقُرْآنَ.","ru":"Вчера я навестил дом дедушки и читал Коран."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les16, v_s_ex, 'reading_comprehension', 'reading', '1. Прочитайте фрагмент и ответьте: кого навестил Ясир вчера вечером?', 'فِي مَسَاءِ أَمْسِ زُرْتُ بَيْتَ جَدِّي مَعَ أُخْتِي آمِنَةَ بَعْدَ صَلَاةِ الْمَغْرِبِ.',
     '{"passage_ru":"Вчера вечером я навестил дом моего дедушки вместе с сестрой Аминой после молитвы магриб.","options":["Дом своего дедушки","Учебный центр","Большую библиотеку","Рынок"],"correct":0}'::jsonb,
     'زُرْتُ بَيْتَ جَدِّي — «я навестил дом моего дедушки».', 1, 'published'),
    (v_les16, v_s_ex, 'reading_comprehension', 'reading', '2. Что сделал дедушка после чтения Ясира?', 'سَمِعَ جَدِّي قِرَاءَتِي وَصَحَّحَ لِي كَلِمَةً وَاحِدَةً.',
     '{"passage_ru":"Дедушка выслушал моё чтение и поправил мне одно слово.","options":["Выслушал чтение и поправил одно слово","Закрыл книгу и вышел","Написал письмо","Ушёл в мечеть"],"correct":0}'::jsonb,
     'صَحَّحَ لِي كَلِمَةً وَاحِدَةً — «поправил мне одно слово».', 2, 'published'),
    (v_les16, v_s_ex, 'ar2ru', 'grammar_vocab', '3. В чём разница между «تَعَلَّمَ» и «عَلَّمَ»?', 'تَعَلَّمَ / عَلَّمَ',
     '{"options":["تَعَلَّمَ — изучил сам, عَلَّمَ — обучил других","تَعَلَّمَ — забыл, عَلَّمَ — вспомнил","Это одинаковые слова","تَعَلَّمَ — написал, عَلَّمَ — прочитал"],"correct":0}'::jsonb,
     'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ — «кто изучил Коран и обучил ему».', 3, 'published'),
    (v_les16, v_s_ex, 'translate_sentence', 'writing', '4. Переведите на арабский: «Я поблагодарил дедушку за его совет»', NULL,
     '{"accepted":["شَكَرْتُ جَدِّي عَلَى نَصِيحَتِهِ","شكرت جدي على نصيحته"],"hint_words":["شَكَرْتُ","جَدِّي","عَلَى","نَصِيحَتِهِ"]}'::jsonb,
     'شَكَرْتُ جَدِّي عَلَى نَصِيحَتِهِ.', 4, 'published');

  -- Экзамен Главы 4 (Уровень 2)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000221',
    'chapter', v_l2, v_m22, v_c4,
    'Экзамен после Главы 4 (Уровень 2) · Прошедшее время в единственном числе',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';
END $$;
