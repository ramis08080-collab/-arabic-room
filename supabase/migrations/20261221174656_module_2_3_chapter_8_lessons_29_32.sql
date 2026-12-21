-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 2 (Начальный II) · Модуль 2.3
-- Глава 8 (Уроки 29–32): «Будущее время (سَـ / سَوْفَ), отрицание لَنْ и планы»
--   • Урок 29: Будущее время: приставка سَـ (скоро) и частица سَوْفَ (в будущем)
--   • Урок 30: Отрицание будущего времени с لَنْ (фатха на конце: لَنْ أَنْسَى / لَنْ أَتَأَخَّرَ)
--   • Урок 31: Модальные глаголы: أُرِيدُ أَنْ / يَجِبُ أَنْ / أَسْتَطِيعُ أَنْ + Коран 93:4–5
--   • Урок 32 (Книжное чтение): «Планы на новый месяц и устремлённость верующего» + Сахих Муслим № 2664
--   • Экзамен после Главы 8 (Уровень 2)
-- ============================================================================

DO $$
DECLARE
  v_l2 integer;
  v_m23 integer;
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
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_duha uuid;
  v_src_ihris uuid;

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

  -- Глава 8 Модуля 2.3
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m23, 2,
    'Глава 8 · Будущее время, отрицание لَنْ и планы на будущее',
    'الْفَصْلُ الثَّامِنُ: الْمُسْتَقْبَلُ وَالْخُطَطُ وَالْأَهْدَافُ',
    'Будущее время (سَـ / سَوْفَ), отрицание будущего (لَنْ), модальные конструкции (أُرِيدُ / يَجِبُ / أَسْتَطِيعُ أَنْ) и цели мусульманина',
    'published', 8
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 8
  RETURNING id INTO v_c8;

  -- Верифицированные исламские первоисточники (Shamela: Коран 93:4–5, Сахих Муслим № 2664)
  v_src_duha := '11111111-1111-4111-a111-000000000215'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_duha, 'quran',
    'Коран · Сура 93 «Ад-Духа», аяты 4–5',
    'وَلَلْآخِرَةُ خَيْرٌ لَكَ مِنَ الْأُولَى ۝ وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَى',
    'И поистине, Последняя жизнь для тебя лучше первой. И непременно дарует тебе Господь твой, и ты будешь доволен.',
    93, 'الضحى', 'Ад-Духа (Утро)', 4, 5,
    'shamela', 'quran:93:4-5 (aya_ids=6083-6084)',
    true, 'verified', now(), 'Сверено по Shamela Mushaf Hafs (aya_ids=6083, 6084).'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  v_src_ihris := '11111111-1111-4111-a111-000000000216'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, bibliography_ref,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_ihris, 'hadith',
    'Сахих Муслим № 2664 · Стремись к тому, что приносит тебе пользу',
    'احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجِزْ.',
    'Посланник Аллаха ﷺ сказал: «Стремись к тому, что приносит тебе пользу, проси помощи у Аллаха и не опускай рук (не проявляй слабости)».',
    'Сахих Муслим', '2664', 'sahih',
    'Shamela: صحيح مسلم — ت عبد الباقي (book_id=1727, page_id=6709).',
    'shamela', 'book_id=1727, page_id=6709',
    true, 'verified', now(), 'Достоверный хадис из «Сахиха» Муслима. Сверено по Shamela.'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  -- ==========================================================================
  -- УРОК 29 (L2): Будущее время: سَـ (скоро) и سَوْفَ (в будущем)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c8, 1,
    'Урок 29 · Будущее время: приставка سَـ и частица سَوْفَ',
    'الدَّرْسُ التَّاسِعُ وَالْعِشْرُونَ: غَدًا سَأَبْدَأُ الْمُسْتَوَى الثَّالِثَ',
    'standard',
    'Самый лёгкий способ в арабском образовать будущее время: приставка سَـ (ближайшее будущее) и частица سَوْفَ (отдалённое будущее) перед глаголом настоящего времени + выражения غَدًا / الْأُسْبُوعَ الْقَادِمَ.',
    18, 'published', 29
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les29;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les29;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les29;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les29;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les29;
  DELETE FROM public.exercises WHERE lesson_id = v_les29;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les29, 'dialog', 'Диалог · Планы на завтра и на будущий месяц', 'الْحِوَارُ: مَاذَا سَتَفْعَلُ غَدًا؟', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les29, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les29, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les29, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les29, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les29, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'مَاذَا سَتَفْعَلُ غَدًا بَعْدَ صَلَاةِ الْجُمُعَةِ يَا طَارِقُ؟', 'Что ты будешь делать завтра после пятничной молитвы, Тарик?', 1),
    (v_les29, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'سَأَزُورُ عَمِّي، ثُمَّ سَأُرَاجِعُ دُرُوسَ الْأُسْبُوعِ إِنْ شَاءَ اللَّهُ.', 'Я навещу своего дядю, а затем повторю уроки недели, ин шаа Аллах.', 2),
    (v_les29, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'وَفِي الشَّهْرِ الْقَادِمِ؟ هَلْ سَتُسَافِرُ أُسْرَتُكَ؟', 'А в следующем месяце? Твоя семья поедет куда-нибудь?', 3),
    (v_les29, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'سَوْفَ نُسَافِرُ إِلَى مَكَّةَ لِأَدَاءِ الْعُمْرَةِ إِنْ شَاءَ اللَّهُ.', 'Мы отправимся в Мекку для совершения умры, ин шаа Аллах.', 4),
    (v_les29, v_s_d1, v_mansur, 'c', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'تَقَبَّلَ اللَّهُ مِنْكُمْ مُقَدَّمًا! وَلَا تَنْسَوْا أَنْ تَقُولُوا «إِنْ شَاءَ اللَّهُ» عِنْدَ كُلِّ خُطَّةٍ لِلْمُسْتَقْبَلِ.', 'Да примет Аллах от вас заранее! И не забывайте говорить «ин шаа Аллах» при каждом плане на будущее.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('سَـ / سَوْفَ', 'буду / скоро (показатели будущего времени)', 'са / сауфа', 'particle', NULL, 'Ставятся прямо перед глаголом наст. вр.: سَأَقْرَأُ / سَوْفَ نُسَافِرُ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('غَدًا', 'завтра', 'гадан', 'noun', 'غ د و', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('الْقَادِمُ / الْقَادِمَةُ', 'следующий / будущий', 'аль-каадиму', 'adj', 'ق د م', 'الْأُسْبُوعَ الْقَادِمَ — на следующей неделе', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('الْمُسْتَقْبَلُ', 'будущее', 'аль-мустакбалю', 'noun', 'ق ب ل', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('خُطَّةٌ', 'план', 'хуттатун', 'noun', 'خُطَطٌ', 'خ ط ط', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('الْعُمْرَةُ', 'умра (малое паломничество)', 'аль-‘умрату', 'noun', 'ع م ر', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('إِنْ شَاءَ اللَّهُ', 'если пожелает Аллах', 'ин шаа-Аллаах', 'phrase', 'ش ي أ', 'Обязательная исламская этика при планах на будущее', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('سَأَزُورُ', 'я навещу', 'саазууру', 'verb', 'ز و ر', 'Будущее время от زَارَ — يَزُورُ', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les29, w1, true, 1), (v_les29, w2, true, 2), (v_les29, w3, true, 3), (v_les29, w4, true, 4),
    (v_les29, w5, true, 5), (v_les29, w6, true, 6), (v_les29, w7, true, 7), (v_les29, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'سَأَكْتُبُ الْوَاجِبَ غَدًا إِنْ شَاءَ اللَّهُ.', 'Завтра я напишу домашнее задание, ин шаа Аллах.', 1),
    (w3, 'سَوْفَ نَبْدَأُ الْمُسْتَوَى الثَّالِثَ الشَّهْرَ الْقَادِمَ.', 'В следующем месяце мы начнём третий уровень.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les29, v_s_gr,
    'Будущее время: سَـ (слитно) и سَوْفَ (раздельно)',
    'الْمُسْتَقْبَلُ: السِّينُ وَسَوْفَ',
    'Будущее время в арабском образуется невероятно просто — **окончания глагола вообще не меняются**, просто перед глаголом настоящего времени ставится:\n- **سَـ** (пишется слитно) — для **ближайшего будущего**: `سَأَقْرَأُ` (сейчас/скоро прочитаю), `سَنَذْهَبُ` (скоро пойдём).\n- **سَوْفَ** (пишется раздельно) — для **более отдалённого будущего**: `سَوْفَ نُسَافِرُ الشَّهْرَ الْقَادِمَ` (мы поедем в следующем месяце).',
    '[{"caption":"Настоящее → Будущее время","headers":["Настоящее время","Ближайшее будущее (سَـ)","Отдалённое будущее (سَوْفَ)"],"rows":[["أَقْرَأُ (читаю)","سَأَقْرَأُ (прочитаю)","سَوْفَ أَقْرَأُ"],["نُسَافِرُ (едем)","سَنُسَافِرُ (поедем)","سَوْفَ نُسَافِرُ"],["تَفْعَلُ (делаешь)","سَتَفْعَلُ (сделаешь)","سَوْفَ تَفْعَلُ"]]}]'::jsonb,
    '[{"left":"الْأُسْبُوعَ الْمَاضِيَ (на прошлой неделе)","right":"الْأُسْبُوعَ الْقَادِمَ (на следующей неделе)","note":"الْمَاضِي — прошлый, الْقَادِمُ — следующий/будущий."}]'::jsonb,
    '[{"ar":"غَدًا سَأَزُورُ جَدِّي إِنْ شَاءَ اللَّهُ.","ru":"Завтра я навещу дедушку, ин шаа Аллах."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les29, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Как сказать «завтра я прочитаю урок»?', 'غَدًا ___ الدَّرْسَ إِنْ شَاءَ اللَّهُ.',
     '{"options":["قَرَأْتُ","سَأَقْرَأُ","اقْرَأْ","مَا قَرَأْتُ"],"correct":1}'::jsonb,
     'Приставка سَـ перед глаголом настоящего времени образует будущее время: سَأَقْرَأُ.', 1, 'published'),
    (v_les29, v_s_ex, 'ru2ar', 'grammar_vocab', '2. Как сказать «в следующем месяце»?', NULL,
     '{"options":["الشَّهْرَ الْقَادِمَ","الشَّهْرَ الْمَاضِيَ","أَمْسِ","قَبْلَ شَهْرٍ"],"correct":0}'::jsonb,
     'الْقَادِمُ — «следующий, грядущий».', 2, 'published'),
    (v_les29, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Как переводится слово «خُطَّةٌ» (мн. ч. خُطَطٌ)?', 'خُطَّةٌ',
     '{"options":["план","будущее","поездка","умра"],"correct":0}'::jsonb,
     'خُطَّةٌ — «план», мн. ч. خُطَطٌ.', 3, 'published'),
    (v_les29, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'سَوْفَ نُسَافِرُ إِلَى مَكَّةَ لِأَدَاءِ الْعُمْرَةِ إِنْ شَاءَ اللَّهُ.',
     '{"tts_text":"سَوْفَ نُسَافِرُ إِلَى مَكَّةَ لِأَدَاءِ الْعُمْرَةِ إِنْ شَاءَ اللَّهُ.","options":["Мы отправимся в Мекку для совершения умры, ин шаа Аллах.","Я навещу своего дядю завтра после пятничной молитвы.","Мы вернулись из поездки в прошлом месяце.","Не забывайте повторять уроки каждый вечер."],"correct":0}'::jsonb,
     'سَوْفَ نُسَافِرُ — мы отправимся, لِأَدَاءِ الْعُمْرَةِ — для совершения умры.', 4, 'published'),
    (v_les29, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Завтра я навещу своего дядю, ин шаа Аллах»', NULL,
     '{"target_tokens":["غَدًا","سَأَزُورُ","عَمِّي","إِنْ","شَاءَ","اللَّهُ"],"distractors":["أَمْسِ","زُرْتُ"]}'::jsonb,
     'غَدًا سَأَزُورُ عَمِّي إِنْ شَاءَ اللَّهُ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 30 (L2): Отрицание будущего времени с لَنْ (لَنْ أَتَأَخَّرَ / لَنْ نَنْسَى)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c8, 2,
    'Урок 30 · Отрицание будущего времени с частицей لَنْ (винительный падеж глагола)',
    'الدَّرْسُ الثَّلَاثُونَ: لَنْ أَتَأَخَّرَ وَلَنْ أَتْرُكَ التَّعَلُّمَ',
    'standard',
    'Уверенное отрицание в будущем с частицей لَنْ + фатха на конце глагола (لَنْ أَتَأَخَّرَ) и полная таблица всех 4 отрицаний арабского языка (لَيْسَ / لَا / مَا / لَنْ).',
    18, 'published', 30
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les30;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les30;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les30;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les30;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les30;
  DELETE FROM public.exercises WHERE lesson_id = v_les30;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les30, 'dialog', 'Диалог · Обещание не пропускать занятия', 'الْحِوَارُ: لَنْ أَتَأَخَّرَ بَعْدَ الْيَوْمِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les30, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les30, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les30, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les30, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les30, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'الْأُسْبُوعَ الْقَادِمَ سَيَكُونُ الِاخْتِبَارُ النِّهَائِيُّ لِلْمُسْتَوَى الثَّانِي.', 'На следующей неделе будет выпускной экзамен второго уровня.', 1),
    (v_les30, v_s_d1, v_amina, 'b', 'آمِنَةُ', 'f', 'لَنْ أَغِيبَ عَنِ الْمُرَاجَعَةِ، وَلَنْ أُضَيِّعَ وَقْتِي هٰذَا الْأُسْبُوعَ.', 'Я не пропущу повторение и не буду тратить время впустую на этой неделе.', 2),
    (v_les30, v_s_d1, v_maryam, 'c', 'مَرْيَمُ', 'f', 'وَنَحْنُ لَنْ نَتْرُكَ أَيَّ قَاعِدَةٍ دُونَ فَهْمٍ، سَنُرَاجِعُ الْجَمِيعَ مَعًا.', 'И мы не оставим ни одного правила без понимания — повторим всё вместе.', 3),
    (v_les30, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'بَارَكَ اللَّهُ فِيكُمَا! مَنْ اجْتَهَدَ فَلَنْ يَخِيبَ بِإِذْنِ اللَّهِ.', 'Да благословит Аллах вас обеих! Кто старался, тот не потерпит неудачи с позволения Аллаха.', 4);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('لَنْ', 'не (в будущем времени, ставит глагол в фатху)', 'лян', 'particle', NULL, 'لَنْ أَتَأَخَّرَ — я не опоздаю', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('نِهَائِيٌّ', 'итоговый, выпускной, финальный', 'нихааийюн', 'adj', 'ن ه ي', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أُضَيِّعُ', 'я теряю / трачу впустую', 'удаййи‘у', 'verb', 'ض ي ع', 'لَنْ أُضَيِّعَ وَقْتِي — не буду тратить время впустую', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('دُونَ', 'без', 'дууна', 'preposition', 'د و ن', 'دُونَ فَهْمٍ — без понимания', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَخِيبُ', 'он терпит неудачу / разочаровывается', 'яхиибу', 'verb', 'خ ي ب', 'لَنْ يَخِيبَ — не потерпит неудачи', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('سَيَكُونُ', 'будет (будущее время от كَانَ)', 'саякууну', 'verb', 'ك و ن', 'سَيَكُونُ الِاخْتِبَارُ سَهْلًا — экзамен будет лёгким', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('اجْتَهَدَ', 'он усердствовал / старался', 'иджтахада', 'verb', 'ج ه د', 'Порода VIII: اجْتَهَدَ — يَجْتَهِدُ', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('بَعْدَ الْيَوْمِ', 'отныне, впредь (после сегодняшнего дня)', 'ба‘да-ль-яум', 'phrase', 'ي و م', 'لَنْ أَتَأَخَّرَ بَعْدَ الْيَوْمِ', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les30, w1, true, 1), (v_les30, w2, true, 2), (v_les30, w3, true, 3), (v_les30, w4, true, 4),
    (v_les30, w5, true, 5), (v_les30, w6, true, 6), (v_les30, w7, true, 7), (v_les30, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'لَنْ أَتَأَخَّرَ عَنِ الصَّلَاةِ وَلَنْ أُضَيِّعَ وَقْتِي.', 'Я не опоздаю на молитву и не буду тратить время впустую.', 1),
    (w6, 'سَيَكُونُ الْغَدُ أَفْضَلَ بِإِذْنِ اللَّهِ.', 'Завтрашний день будет лучше, с позволения Аллаха.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les30, v_s_gr,
    'Отрицание будущего времени с لَنْ (полная карта всех 4 отрицаний)',
    'أَدَاةُ النَّفْيِ «لَنْ» وَنَصْبُ الْمُضَارِعِ',
    'Чтобы отрицать действие в **будущем времени**, в арабском НЕ говорят `لَا سَأَذْهَبُ`! Вместо `سَـ` ставится одна частица **لَنْ**, которая переводит окончание глагола настоящего времени из даммы в **фатху (`ـَ`)**:\n- `أَغِيبُ` → `لَنْ أَغِيبَ` (я не буду отсутствовать).\n- `نَتْرُكَ` → `لَنْ نَتْرُكَ` (мы не оставим).',
    '[{"caption":"Все 4 главных отрицания арабского языка","headers":["Время / тип","Частица","Пример","Перевод"],"rows":[["Именное предложение","لَيْسَ","لَيْسَ الْأَمْرُ صَعْبًا","Дело не трудное"],["Прошедшее время","مَا","مَا تَأَخَّرْتُ أَمْسِ","Вчера я не опоздал"],["Настоящее время","لَا","لَا أَتَأَخَّرُ عَادَةً","Обычно я не опаздываю"],["Будущее время","لَنْ (+ фатха)","لَنْ أَتَأَخَّرَ غَدًا","Завтра я не опоздаю"]]}]'::jsonb,
    '[{"left":"سَأَغِيبُ (буду отсутствовать)","right":"لَنْ أَغِيبَ (не буду отсутствовать)","note":"При отрицании будущего سَـ полностью исчезает и заменяется на لَنْ + фатха."}]'::jsonb,
    '[{"ar":"لَنْ أُضَيِّعَ وَقْتِي هٰذَا الْأُسْبُوعَ.","ru":"Я не буду тратить время впустую на этой неделе."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les30, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильную форму после لَنْ: «لَنْ ___ عَنِ الْمُرَاجَعَةِ.» (Я не пропущу повторение)', 'لَنْ ___ عَنِ الْمُرَاجَعَةِ.',
     '{"options":["أَغِيبُ","أَغِيبَ","أَغِيبْ","غِبْتُ"],"correct":1}'::jsonb,
     'Частица لَنْ ставит глагол в винительный падеж (фатха): لَنْ أَغِيبَ.', 1, 'published'),
    (v_les30, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Как правильно сказать «завтра я не опоздаю»?', NULL,
     '{"options":["لَنْ أَتَأَخَّرَ غَدًا","مَا أَتَأَخَّرُ غَدًا","لَا سَأَتَأَخَّرُ غَدًا","لَيْسَ أَتَأَخَّرُ غَدًا"],"correct":0}'::jsonb,
     'Отрицание будущего времени — только لَنْ + глагол наст. вр. с фатхой.', 2, 'published'),
    (v_les30, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает фраза «الِاخْتِبَارُ النِّهَائِيُّ»?', 'الِاخْتِبَارُ النِّهَائِيُّ',
     '{"options":["Выпускной / итоговый экзамен","Вступительный тест","Ежедневная тренировка","Домашнее задание"],"correct":0}'::jsonb,
     'نِهَائِيٌّ — «итоговый, финальный».', 3, 'published'),
    (v_les30, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте реплику и выберите верный перевод:', 'لَنْ أَغِيبَ عَنِ الْمُرَاجَعَةِ، وَلَنْ أُضَيِّعَ وَقْتِي هٰذَا الْأُسْبُوعَ.',
     '{"tts_text":"لَنْ أَغِيبَ عَنِ الْمُرَاجَعَةِ، وَلَنْ أُضَيِّعَ وَقْتِي هٰذَا الْأُسْبُوعَ.","options":["Я не пропущу повторение и не буду тратить время впустую на этой неделе.","На следующей неделе будет выпускной экзамен второго уровня.","Мы повторим все правила вместе после урока.","Кто старался, тот не потерпит неудачи."],"correct":0}'::jsonb,
     'لَنْ أَغِيبَ — не пропущу, لَنْ أُضَيِّعَ وَقْتِي — не буду тратить время впустую.', 4, 'published'),
    (v_les30, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Я не опоздаю отныне»', NULL,
     '{"target_tokens":["لَنْ","أَتَأَخَّرَ","بَعْدَ","الْيَوْمِ"],"distractors":["مَا","سَأَتَأَخَّرُ"]}'::jsonb,
     'لَنْ أَتَأَخَّرَ بَعْدَ الْيَوْمِ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 31 (L2): Модальные глаголы (أُرِيدُ أَنْ / يَجِبُ أَنْ / أَسْتَطِيعُ أَنْ) + Коран 93:4–5
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c8, 3,
    'Урок 31 · Модальные глаголы: хочу (أُرِيدُ أَنْ), должен (يَجِبُ أَنْ), могу (أَسْتَطِيعُ أَنْ)',
    'الدَّرْسُ الْحَادِي وَالثَّلَاثُونَ: أُرِيدُ أَنْ أَتَعَلَّمَ وَأَسْتَطِيعُ أَنْ أَقْرَأَ',
    'standard',
    'Три самых нужных модальных конструкции речи (أُرِيدُ أَنْ / يَجِبُ أَنْ / أَسْتَطِيعُ أَنْ + глагол с фатхой) и аяты надежды суры «Ад-Духа» (93:4–5).',
    20, 'published', 31
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les31;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les31;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les31;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les31;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les31;
  DELETE FROM public.exercises WHERE lesson_id = v_les31;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les31;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_duha, v_les31, 'lesson', v_les31);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les31, 'dialog', 'Диалог · Мои цели в изучении арабского языка', 'الْحِوَارُ: مَاذَا تُرِيدُ أَنْ تَتَعَلَّمَ؟', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les31, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les31, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les31, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les31, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les31, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'هَلْ تَسْتَطِيعُ الْآنَ أَنْ تَقْرَأَ نَصًّا عَرَبِيًّا قَصِيرًا يَا يَاسِرُ؟', 'Ты уже можешь прочитать короткий арабский текст, Ясир?', 1),
    (v_les31, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'نَعَمْ يَا أُسْتَاذُ، أَسْتَطِيعُ أَنْ أَقْرَأَ وَأَفْهَمَ الدُّرُوسَ، وَأُرِيدُ أَنْ أَفْهَمَ تَفْسِيرَ الْقُرْآنِ.', 'Да, устаз, я могу читать и понимать уроки, и я хочу понимать тафсир Корана.', 2),
    (v_les31, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'وَأَنَا أُرِيدُ أَنْ أَتَحَدَّثَ بِالْعَرَبِيَّةِ بِطَلَاقَةٍ، فَمَاذَا يَجِبُ أَنْ أَفْعَلَ؟', 'А я хочу свободно говорить по-арабски — что мне нужно делать?', 3),
    (v_les31, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'يَجِبُ أَنْ تَسْتَمِعَ كَثِيرًا وَأَنْ تُكَرِّرَ الْجُمَلَ بِصَوْتٍ مَسْمُوعٍ، وَسَوْفَ تَرَى النَّتِيجَةَ الطَّيِّبَةَ.', 'Нужно много слушать и повторять предложения вслух, и ты увидишь благой результат.', 4);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أُرِيدُ أَنْ', 'я хочу (сделать что-то)', 'урииду ан', 'phrase', 'ر و د', 'После أَنْ глагол получает фатху: أُرِيدُ أَنْ أَفْهَمَ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَجِبُ أَنْ', 'нужно / необходимо / должен', 'яджибу ан', 'phrase', 'و ج ب', 'Не изменяется по лицам; лицо меняется во 2-м глаголе: يَجِبُ أَنْ تَقْرَأَ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَسْتَطِيعُ أَنْ', 'я могу / способен', 'астатыы‘у ан', 'phrase', 'ط و ع', 'Порода X: اسْتَطَاعَ — يَسْتَطِيعُ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('نَصٌّ', 'текст', 'нассун', 'noun', 'نُصُوصٌ', 'ن ص ص', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('تَفْسِيرٌ', 'тафсир, толкование Корана', 'тафсиирун', 'noun', 'ف س ر', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('طَلَاقَةٌ', 'беглость речи, свобода владения', 'таляякатун', 'noun', 'ط ل ق', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('نَتِيجَةٌ', 'результат, итог', 'натииджатун', 'noun', 'نَتَائِجُ', 'ن ت ج', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يُكَرِّرُ', 'он повторяет (вслух)', 'юкарриру', 'verb', 'ك ر ر', 'Порода II: كَرَّرَ — يُكَرِّرُ', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les31, w1, true, 1), (v_les31, w2, true, 2), (v_les31, w3, true, 3), (v_les31, w4, true, 4),
    (v_les31, w5, true, 5), (v_les31, w6, true, 6), (v_les31, w7, true, 7), (v_les31, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'أُرِيدُ أَنْ أَقْرَأَ الْقُرْآنَ وَأَفْهَمَ مَعَانِيَهُ.', 'Я хочу читать Коран и понимать его смыслы.', 1),
    (w2, 'يَجِبُ أَنْ نُحَافِظَ عَلَى الصَّلَاةِ فِي وَقْتِهَا.', 'Мы должны оберегать молитву в её время.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les31, v_s_gr,
    'Три модальные связки с أَنْ: أُرِيدُ أَنْ / يَجِبُ أَنْ / أَسْتَطِيعُ أَنْ',
    'أُرِيدُ أَنْ / يَجِبُ أَنْ / أَسْتَطِيعُ أَنْ',
    'В арабском языке нет неопределённой формы глагола (*инфинитива* «читать, писать»). Вместо неё два глагола соединяются частицей **أَنْ**, причём **второй глагол спрягается по тому же лицу и получает фатху (`ـَ`)**:\n- *Я хочу читать* → `أُرِيدُ أَنْ أَقْرَأَ` (букв. «я хочу, чтобы я читал»).\n- *Ты можешь понять* → `تَسْتَطِيعُ أَنْ تَفْهَمَ`.\n- *Мы должны стараться* → `يَجِبُ أَنْ نَجْتَهِدَ` (глагол `يَجِبُ` всегда остаётся в форме «нужно»).',
    '[{"caption":"Модальные конструкции с أَنْ","headers":["Связка","Значение","Пример","Перевод"],"rows":[["أُرِيدُ أَنْ","я хочу","أُرِيدُ أَنْ أَتَعَلَّمَ","Я хочу учиться"],["أَسْتَطِيعُ أَنْ","я могу","أَسْتَطِيعُ أَنْ أَقْرَأَ","Я могу читать"],["يَجِبُ أَنْ","нужно / должен","يَجِبُ أَنْ نُصَلِّيَ","Мы должны молиться"]]}]'::jsonb,
    '[{"left":"أَقْرَأُ (дамма)","right":"أُرِيدُ أَنْ أَقْرَأَ (фатха после أَنْ)","note":"Частица أَنْ, как и لِـ / لَنْ, всегда переводит дамму в фатху."}]'::jsonb,
    '[{"ar":"أَسْتَطِيعُ أَنْ أَقْرَأَ نَصًّا عَرَبِيًّا.","ru":"Я могу прочитать арабский текст."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les31, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильную форму второго глагола: «أُرِيدُ أَنْ ___ تَفْسِيرَ الْقُرْآنِ.» (Я хочу понять тафсир Корана)', 'أُرِيدُ أَنْ ___ تَفْسِيرَ الْقُرْآنِ.',
     '{"options":["أَفْهَمُ","أَفْهَمَ","أَفْهَمْ","فَهِمْتُ"],"correct":1}'::jsonb,
     'После أَنْ глагол настоящего времени получает фатху: أَفْهَمَ.', 1, 'published'),
    (v_les31, v_s_ex, 'ru2ar', 'grammar_vocab', '2. Как сказать «я могу читать»?', NULL,
     '{"options":["أَسْتَطِيعُ أَنْ أَقْرَأَ","يَجِبُ أَنْ أَقْرَأَ","أُرِيدُ أَنْ أَقْرَأَ","لَنْ أَقْرَأَ"],"correct":0}'::jsonb,
     'أَسْتَطِيعُ أَنْ — «я могу».', 2, 'published'),
    (v_les31, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает слово «نَتِيجَةٌ» (мн. ч. نَتَائِجُ)?', 'نَتِيجَةٌ',
     '{"options":["результат, итог","текст","беглость речи","план"],"correct":0}'::jsonb,
     'نَتِيجَةٌ — «результат, итог».', 3, 'published'),
    (v_les31, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте реплику и выберите верный перевод:', 'أَسْتَطِيعُ أَنْ أَقْرَأَ وَأَفْهَمَ الدُّرُوسَ، وَأُرِيدُ أَنْ أَفْهَمَ تَفْسِيرَ الْقُرْآنِ.',
     '{"tts_text":"أَسْتَطِيعُ أَنْ أَقْرَأَ وَأَفْهَمَ الدُّرُوسَ، وَأُرِيدُ أَنْ أَفْهَمَ تَفْسِيرَ الْقُرْآنِ.","options":["Я могу читать и понимать уроки, и я хочу понимать тафсир Корана.","Я хочу свободно говорить по-арабски — что мне делать?","Нужно много слушать и повторять предложения вслух.","На следующей неделе будет выпускной экзамен."],"correct":0}'::jsonb,
     'أَسْتَطِيعُ أَنْ أَقْرَأَ — могу читать, أُرِيدُ أَنْ أَفْهَمَ — хочу понимать.', 4, 'published'),
    (v_les31, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Я хочу говорить по-арабски свободно»', NULL,
     '{"target_tokens":["أُرِيدُ","أَنْ","أَتَحَدَّثَ","بِالْعَرَبِيَّةِ","بِطَلَاقَةٍ"],"distractors":["تَحَدَّثْتُ","لَنْ"]}'::jsonb,
     'أُرِيدُ أَنْ أَتَحَدَّثَ بِالْعَرَبِيَّةِ بِطَلَاقَةٍ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 32 (L2 · Книжное чтение): «Устремлённость верующего и планы» + Сахих Муслим № 2664
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c8, 4,
    'Урок 32 · Чтение: «Стремись к полезному и проси помощи у Аллаха»',
    'الدَّرْسُ الثَّانِي وَالثَّلَاثُونَ (قِرَاءَةٌ): احْرِصْ عَلَى مَا يَنْفَعُكَ',
    'reading',
    'Книжный текст о постановке целей, уповании на Аллаха и борьбе с унынием с закреплением سَـ / سَوْفَ / لَنْ / أُرِيدُ أَنْ и хадисом Сахих Муслим № 2664.',
    20, 'published', 32
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les32;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les32;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les32;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les32;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les32;
  DELETE FROM public.exercises WHERE lesson_id = v_les32;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les32;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_ihris, v_les32, 'lesson', v_les32);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les32, 'text', 'Текст для чтения · Устремлённость к полезному', 'النَّصُّ: الْهِمَّةُ الْعَالِيَةُ وَالِاسْتِعَانَةُ بِاللَّهِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les32, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les32, 'grammar', 'Обобщение Главы 8', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les32, 'exercises', 'Понимание текста и письмо', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les32, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les32, v_s_d1, v_tariq, 'narrator', NULL, 'm', 'كَتَبْتُ الْيَوْمَ خُطَّةً وَاضِحَةً لِلشَّهْرِ الْقَادِمِ، وَعَزَمْتُ أَنْ أُوَاصِلَ تَعَلُّمَ الْعَرَبِيَّةِ بِجِدٍّ.', 'Сегодня я написал ясный план на следующий месяц и твёрдо решил продолжать изучение арабского с усердием.', 1),
    (v_les32, v_s_d1, v_tariq, 'narrator', NULL, 'm', 'سَأَحْفَظُ كُلَّ يَوْمٍ سَبْعَ كَلِمَاتٍ جَدِيدَةٍ، وَلَنْ أُضَيِّعَ وَقْتِي فِيمَا لَا يَنْفَعُ.', 'Я буду учить каждый день семь новых слов и не стану тратить время на то, что не приносит пользы.', 2),
    (v_les32, v_s_d1, v_tariq, 'narrator', NULL, 'm', 'قَالَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجِزْ.', 'Пророк ﷺ сказал: «Стремись к тому, что приносит тебе пользу, проси помощи у Аллаха и не опускай рук».', 3),
    (v_les32, v_s_d1, v_tariq, 'narrator', NULL, 'm', 'يَجِبُ أَنْ نَجْمَعَ بَيْنَ الْأَخْذِ بِالْأَسْبَابِ وَالتَّوَكُّلِ عَلَى اللَّهِ، وَسَوْفَ يُبَارِكُ اللَّهُ فِي جُهْدِنَا.', 'Мы должны сочетать совершение причин с упованием на Аллаха — и Аллах непременно благословит наши старания.', 4);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('احْرِصْ عَلَى', 'стремись усердно к!', 'ихрис ‘аляя', 'verb', 'ح ر ص', 'Повел. накл. от حَرَصَ — يَحْرِصُ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('اسْتَعِنْ بِاللَّهِ', 'проси помощи у Аллаха!', 'иста‘ин билляяхи', 'phrase', 'ع و ن', 'Порода X от اسْتَعَانَ — يَسْتَعِينُ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('لَا تَعْجِزْ', 'не опускай рук / не проявляй слабости!', 'ляя та‘джиз', 'phrase', 'ع ج ز', 'Запрет с сукуном от عَجَزَ — يَعْجِزُ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('هِمَّةٌ', 'устремлённость, решимость', 'химматун', 'noun', 'ه م م', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('التَّوَكُّلُ', 'упование на Аллаха (таваккуль)', 'ат-таваккулю', 'noun', 'و ك ل', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('جُهْدٌ', 'усилие, старание', 'джухдун', 'noun', 'جُهُودٌ', 'ج ه د', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أُوَاصِلُ', 'я продолжаю', 'уваасылю', 'verb', 'و ص ل', 'Порода III: وَاصَلَ — يُوَاصِلُ', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَنْفَعُ', 'он приносит пользу', 'янфа‘у', 'verb', 'ن ف ع', 'مَا يَنْفَعُكَ — то, что приносит тебе пользу', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les32, w1, true, 1), (v_les32, w2, true, 2), (v_les32, w3, true, 3), (v_les32, w4, true, 4),
    (v_les32, w5, true, 5), (v_les32, w6, true, 6), (v_les32, w7, true, 7), (v_les32, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w2, 'اسْتَعِنْ بِاللَّهِ فِي كُلِّ أَمْرٍ نَافِعٍ.', 'Проси помощи у Аллаха в каждом полезном деле.', 1),
    (w7, 'سَأُوَاصِلُ تَعَلُّمَ اللُّغَةِ الْعَرَبِيَّةِ إِنْ شَاءَ اللَّهُ.', 'Я продолжу изучение арабского языка, ин шаа Аллах.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les32, v_s_gr,
    'Итог Главы 8: три формулы из хадиса + будущее время',
    'خُلَاصَةُ الْمُسْتَقْبَلِ وَالْأَمْرِ',
    'В коротком хадисе из «Сахиха» Муслима (`احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجِزْ`) объединены сразу **три глагольные формы с сукуном**:\n1. `احْرِصْ` — повелительное наклонение (порода I).\n2. `اسْتَعِنْ` — повелительное наклонение (порода X: просьба о помощи).\n3. `لَا تَعْجِزْ` — запрет с `لَا النَّاهِيَةُ`.',
    '[{"caption":"Три ключевых глагола хадиса Муслима № 2664","headers":["Форма","Тип","Значение"],"rows":[["احْرِصْ","Повелительное наклонение","Стремись усердно!"],["اسْتَعِنْ","Повелительное (порода X)","Проси помощи!"],["لَا تَعْجِزْ","Запрет (لَا النَّاهِيَةُ)","Не опускай рук!"]]}]'::jsonb,
    '[{"left":"سَأَحْفَظُ (буду учить)","right":"لَنْ أُضَيِّعَ (не буду тратить впустую)","note":"Будущее утверждение — سَـ / سَوْفَ, будущее отрицание — لَنْ + фатха."}]'::jsonb,
    '[{"ar":"يَجِبُ أَنْ نَسْتَعِينَ بِاللَّهِ وَنَجْتَهِدَ.","ru":"Мы должны просить помощи у Аллаха и стараться."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les32, v_s_ex, 'reading_comprehension', 'reading', '1. Прочитайте фрагмент и ответьте: сколько новых слов планирует учить Тарик каждый день?', 'سَأَحْفَظُ كُلَّ يَوْمٍ سَبْعَ كَلِمَاتٍ جَدِيدَةٍ، وَلَنْ أُضَيِّعَ وَقْتِي فِيمَا لَا يَنْفَعُ.',
     '{"passage_ru":"Я буду учить каждый день семь новых слов и не буду тратить время на то, что не приносит пользы.","options":["Семь новых слов","Три новых слова","Пятнадцать слов","Одно слово"],"correct":0}'::jsonb,
     'سَبْعَ كَلِمَاتٍ جَدِيدَةٍ — «семь новых слов».', 1, 'published'),
    (v_les32, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Что означает повеление «اسْتَعِنْ بِاللَّهِ»?', 'اسْتَعِنْ بِاللَّهِ',
     '{"options":["Проси помощи у Аллаха!","Открой книгу!","Повтори урок!","Не торопись!"],"correct":0}'::jsonb,
     'اسْتَعِنْ بِاللَّهِ — «проси помощи у Аллаха!».', 2, 'published'),
    (v_les32, v_s_ex, 'translate_sentence', 'writing', '3. Переведите на арабский: «Я продолжу изучение арабского языка»', NULL,
     '{"accepted":["سَأُوَاصِلُ تَعَلُّمَ اللُّغَةِ الْعَرَبِيَّةِ","سأواصل تعلم اللغة العربية"],"hint_words":["سَأُوَاصِلُ","تَعَلُّمَ","اللُّغَةِ","الْعَرَبِيَّةِ"]}'::jsonb,
     'سَأُوَاصِلُ تَعَلُّمَ اللُّغَةِ الْعَرَبِيَّةِ.', 3, 'published');

  -- Экзамен Главы 8 (Уровень 2)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000232',
    'chapter', v_l2, v_m23, v_c8,
    'Экзамен после Главы 8 (Уровень 2) · Будущее время (سَـ / سَوْفَ / لَنْ) и модальные глаголы',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';
END $$;
