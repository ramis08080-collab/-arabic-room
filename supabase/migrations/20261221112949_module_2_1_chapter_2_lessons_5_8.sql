-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 2 · Модуль 2.1 · Глава 2 (Уроки 5–8)
-- «Учёба, знания и отрицание глагола с لَا»
-- • Урок 5: На уроке арабского языка (слитные местоимения при глаголе: أَفْهَمُهُ / أَسْمَعُهَا)
-- • Урок 6: Отрицание глагола частицей لَا и отличие от لَيْسَ
-- • Урок 7: Глаголы с предлогами, «لِمَاذَا؟ / لِأَنَّ» + хадис Сахих Муслим № 2699
-- • Урок 8 (книжное чтение): «Путь к полезному знанию» + сура «Аз-Зумар» (39:9)
-- • Экзамен Главы 2 (Уровень 2)
-- ============================================================================

DO $$
DECLARE
  v_l2 integer;
  v_m21 integer;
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
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_ilm uuid;
  v_src_zumar uuid;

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
    v_m21, 2,
    'Глава 2 · Учёба, знания и отрицание глагола',
    'الْفَصْلُ الثَّانِي: طَلَبُ الْعِلْمِ وَنَفْيُ الْمُضَارِعِ',
    'Глаголы обучения, слитные местоимения-объекты, отрицание لَا, предложное управление и союз لِأَنَّ',
    'published', 2
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, theme = EXCLUDED.theme, status = 'published', sort = 2
  RETURNING id INTO v_c2;

  -- Верифицированные источники (Shamela: Сахих Муслим № 2699, Коран 39:9)
  v_src_ilm := '11111111-1111-4111-a111-000000000203'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, bibliography_ref,
    aqeedah_checked, verification_status, reviewer_notes
  ) VALUES (
    v_src_ilm, 'hadith',
    'Сахих Муслим № 2699 · Путь поиска знания',
    'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ.',
    'Посланник Аллаха ﷺ сказал: «Тому, кто вступит на путь поиска знания, Аллах облегчит за это путь в Рай».',
    'Сахих Муслим', '2699', 'sahih',
    'Shamela: صحيح مسلم - ت عبد الباقي (book_id=1727, page_id=6787).',
    true, 'verified', 'Достоверный хадис из Сахиха Муслима. Сверено по Shamela.'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified';

  v_src_zumar := '11111111-1111-4111-a111-000000000204'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ru, ayah_from, ayah_to,
    aqeedah_checked, verification_status, reviewer_notes
  ) VALUES (
    v_src_zumar, 'quran',
    'Коран · Сура 39 «Аз-Зумар», аят 9',
    'قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ إِنَّمَا يَتَذَكَّرُ أُولُو الْأَلْبَابِ',
    'Скажи: «Разве равны те, которые знают, и те, которые не знают?» Поистине, поминают назидание только обладатели разума.',
    39, 'Аз-Зумар', 9, 9,
    true, 'verified', 'Сверено по Shamela Mushaf Hafs (aya_id=4067).'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified';

  -- ==========================================================================
  -- УРОК 5 (L2): На уроке арабского языка (слитные местоимения при глаголе)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c2, 5,
    'Урок 5 · На уроке арабского языка (أَفْهَمُهُ / أَسْمَعُهَا)',
    'الدَّرْسُ الْخَامِسُ: فِي دَرْسِ اللُّغَةِ الْعَرَبِيَّةِ',
    'standard',
    'Глаголы обучения (понимать, слушать, спрашивать, учить наизусть, говорить) и присоединение местоимений ـهُ / ـهَا к глаголу.',
    18, 'published', 5
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les5;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les5;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les5;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les5;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les5;
  DELETE FROM public.exercises WHERE lesson_id = v_les5;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les5, 'dialog', 'Диалог · Мы понимаем и запоминаем урок', 'الْحِوَارُ: نَفْهَمُ الدَّرْسَ وَنَحْفَظُهُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les5, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les5, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les5, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les5, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les5, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'هَلْ تَفْهَمُ الدَّرْسَ الْجَدِيدَ يَا طَارِقُ؟', 'Ты понимаешь новый урок, Тарик?', 1),
    (v_les5, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'نَعَمْ يَا أُسْتَاذُ، أَفْهَمُهُ جَيِّدًا وَأَسْمَعُ الشَّرْحَ بِانْتِبَاهٍ.', 'Да, устаз, я понимаю его хорошо и слушаю объяснение внимательно.', 2),
    (v_les5, v_s_d1, v_yasir, 'c', 'يَاسِرٌ', 'm', 'أَنَا أَحْفَظُ الْكَلِمَاتِ الْجَدِيدَةَ وَأُكَرِّرُهَا كُلَّ يَوْمٍ.', 'Я учу наизусть новые слова и повторяю их каждый день.', 3),
    (v_les5, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَحْسَنْتُمَا! هَلْ تَتَكَلَّمُ الْعَرَبِيَّةَ مَعَ أُسْرَتِكَ يَا يَاسِرُ؟', 'Молодцы! Ты говоришь по-арабски со своей семьёй, Ясир?', 4),
    (v_les5, v_s_d1, v_yasir, 'c', 'يَاسِرٌ', 'm', 'نَعَمْ، أَتَكَلَّمُ الْعَرَبِيَّةَ مَعَ أُخْتِي آمِنَةَ وَأَسْأَلُهَا عَنِ الْكَلِمَاتِ.', 'Да, я говорю по-арабски со своей сестрой Аминой и спрашиваю её о словах.', 5),
    (v_les5, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'وَعِنْدَمَا أَجِدُ كَلِمَةً صَعْبَةً، أَسْأَلُ الْمُعَلِّمَ وَأَكْتُبُهَا فِي الدَّفْتَرِ.', 'А когда я встречаю трудное слово, я спрашиваю учителя и записываю его в тетрадь.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَفْهَمُ', 'я понимаю', 'афхаму', 'verb', 'ف ه م', 'فَهِمَ — يَفْهَمُ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَسْمَعُ', 'я слышу / слушаю', 'асма‘у', 'verb', 'س م ع', 'سَمِعَ — يَسْمَعُ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَحْفَظُ', 'я учу наизусть / храню', 'ахфазу', 'verb', 'ح ف ظ', 'حَفِظَ — يَحْفَظُ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَتَكَلَّمُ', 'я говорю / разговариваю', 'атакалляму', 'verb', 'ك ل م', 'Порода V: تَكَلَّمَ — يَتَكَلَّمُ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَسْأَلُ', 'я спрашиваю', 'ас’алю', 'verb', 'س أ ل', 'سَأَلَ — يَسْأَلُ (с предлогом عَنْ — о чём-то)', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أُكَرِّرُ', 'я повторяю вслух', 'укарриру', 'verb', 'ك ر ر', 'Порода II: كَرَّرَ — يُكَرِّرُ', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('شَرْحٌ', 'объяснение, разъяснение', 'шархун', 'noun', 'شُرُوحٌ', 'ش ر ح', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('جَيِّدًا', 'хорошо', 'джаййидан', 'adj', 'ج و د', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les5, w1, true, 1), (v_les5, w2, true, 2), (v_les5, w3, true, 3), (v_les5, w4, true, 4),
    (v_les5, w5, true, 5), (v_les5, w6, true, 6), (v_les5, w7, true, 7), (v_les5, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'أَفْهَمُ الدَّرْسَ جَيِّدًا.', 'Я хорошо понимаю урок.', 1),
    (w3, 'أَحْفَظُ سُورَةً جَدِيدَةً مِنَ الْقُرْآنِ.', 'Я учу наизусть новую суру Корана.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les5, v_s_gr,
    'Слитные местоимения-дополнения при глаголе (ـهُ / ـهَا)',
    'الضَّمَائِرُ الْمُتَّصِلَةُ بِالْفِعْلِ',
    'В арабском языке слова «его», «её», «их (неодуш.)» присоединяются **прямо к концу глагола**:
- **ـهُ** («его», м.р. ед.ч.): `أَفْهَمُ الدَّرْسَ` → `أَفْهَمُهُ` (я понимаю его).
- **ـهَا** («её» ж.р. ед.ч., а также **«их» для неодушевлённых предметов во мн.ч.**!): `أَكْتُبُ الْكَلِمَاتِ` → `أَكْتُبُهَا` (я записываю их).',
    '[{"caption":"Присоединение местоимений к глаголу","headers":["Полная фраза","С местоимением","Перевод"],"rows":[["أَفْهَمُ الدَّرْسَ","أَفْهَمُهُ","я понимаю его"],["أَسْأَلُ آمِنَةَ","أَسْأَلُهَا","я спрашиваю её"],["أُكَرِّرُ الْكَلِمَاتِ","أُكَرِّرُهَا","я повторяю их (слова)"]]}]'::jsonb,
    '[{"left":"أَحْفَظُ الْكَلِمَةَ ← أَحْفَظُهَا","right":"أَحْفَظُ الْكَلِمَاتِ ← أَحْفَظُهَا","note":"Неодушевлённое множественное число в арабском грамматически приравнивается к ж.р. ед. числа (ـهَا)."}]'::jsonb,
    '[{"ar":"أَسْمَعُ الشَّرْحَ وَأَفْهَمُهُ جَيِّدًا.","ru":"Я слушаю объяснение и хорошо его понимаю."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les5, v_s_ex, 'ar2ru', 'grammar_vocab', '1. Как переводится глагол «أَحْفَظُ»?', 'أَحْفَظُ',
     '{"options":["я учу наизусть","я спрашиваю","я ем","я иду"],"correct":0}'::jsonb,
     'أَحْفَظُ — «я учу наизусть / храню».', 1, 'published'),
    (v_les5, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Замените «الدَّرْسَ» слитным местоимением: «أَفْهَمُ ___ جَيِّدًا.»', 'أَفْهَمُ الدَّرْسَ جَيِّدًا ← ___ جَيِّدًا',
     '{"options":["أَفْهَمُهُ","أَفْهَمُهَا","أَفْهَمُنَا","أَفْهَمُكَ"],"correct":0}'::jsonb,
     'الدَّرْسُ — м.р. ед.ч., поэтому к глаголу присоединяется ـهُ: أَفْهَمُهُ.', 2, 'published'),
    (v_les5, v_s_ex, 'grammar_choice', 'grammar_vocab', '3. Замените «الْكَلِمَاتِ» (слова, неодуш. мн.ч.): «أُكَرِّرُ ___ كُلَّ يَوْمٍ.»', 'أُكَرِّرُ الْكَلِمَاتِ ← ___ كُلَّ يَوْمٍ',
     '{"options":["أُكَرِّرُهُ","أُكَرِّرُهَا","أُكَرِّرُهُمْ","أُكَرِّرُكُمْ"],"correct":1}'::jsonb,
     'Неодушевлённое мн.ч. согласуется как ж.р. ед.ч.: أُكَرِّرُهَا.', 3, 'published'),
    (v_les5, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите перевод:', 'أَتَكَلَّمُ الْعَرَبِيَّةَ مَعَ أُخْتِي آمِنَةَ.',
     '{"tts_text":"أَتَكَلَّمُ الْعَرَبِيَّةَ مَعَ أُخْتِي آمِنَةَ.","options":["Я говорю по-арабски со своей сестрой Аминой.","Я спрашиваю учителя о словаре.","Я открываю книгу утром.","Мы завтракаем вместе."],"correct":0}'::jsonb,
     'أَتَكَلَّمُ الْعَرَبِيَّةَ — «я говорю по-арабски».', 4, 'published'),
    (v_les5, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Я слушаю объяснение и понимаю его хорошо»', NULL,
     '{"target_tokens":["أَسْمَعُ","الشَّرْحَ","وَأَفْهَمُهُ","جَيِّدًا"],"distractors":["أَفْهَمُهَا","قَصِيرًا"]}'::jsonb,
     'أَسْمَعُ الشَّرْحَ وَأَفْهَمُهُ جَيِّدًا.', 5, 'published');

  -- ==========================================================================
  -- УРОК 6 (L2): Что мы делаем и чего не делаем (отрицание لَا + мудари')
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c2, 6,
    'Урок 6 · Отрицание глагола с «لَا» и отличие от «لَيْسَ»',
    'الدَّرْسُ السَّادِسُ: نَفْيُ الْفِعْلِ بِـ«لَا»',
    'standard',
    'Отрицание глагола настоящего времени частицей لَا (لَا أَتَأَخَّرُ, لَا يَغِيبُ, لَا أَنْسَى) и чёткое различие между لَا и لَيْسَ.',
    18, 'published', 6
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les6;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les6;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les6;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les6;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les6;
  DELETE FROM public.exercises WHERE lesson_id = v_les6;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les6, 'dialog', 'Диалог · Правила прилежного ученика', 'الْحِوَارُ: آدَابُ الطَّالِبِ الْمُجْتَهِدِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les6, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les6, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les6, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les6, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les6, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'الطَّالِبَةُ الْمُجْتَهِدَةُ لَا تَتَأَخَّرُ عَنِ الدَّرْسِ وَلَا تَغِيبُ بِدُونِ عُذْرٍ.', 'Прилежная ученица не опаздывает на урок и не пропускает занятия без уважительной причины.', 1),
    (v_les6, v_s_d1, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ، أَنَا لَا أَتَأَخَّرُ وَلَا أَنْسَى وَاجِبِي.', 'Да, устаза, я не опаздываю и не забываю своё домашнее задание.', 2),
    (v_les6, v_s_d1, v_amina, 'c', 'آمِنَةُ', 'f', 'وَنَحْنُ لَا نَتَكَلَّمُ أَثْنَاءَ الشَّرْحِ، بَلْ نَسْتَمِعُ جَيِّدًا.', 'И мы не разговариваем во время объяснения, а внимательно слушаем.', 3),
    (v_les6, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'مُمْتَازٌ! الدَّرْسُ لَيْسَ صَعْبًا عِنْدَمَا نُرَاجِعُهُ كُلَّ يَوْمٍ.', 'Отлично! Урок не трудный, когда мы повторяем его каждый день.', 4),
    (v_les6, v_s_d1, v_maryam, 'b', 'مَرْيَمُ', 'f', 'وَالْمُؤْمِنُ لَا يَكْذِبُ أَبَدًا وَيَقُولُ الصِّدْقَ دَائِمًا.', 'И верующий никогда не лжёт и всегда говорит правду.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('لَا', 'не (отрицание глагола наст. вр.)', 'ляя', 'particle', NULL, 'Ставится прямо перед глаголом наст. вр., не меняя его окончания', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَتَأَخَّرُ', 'я опаздываю', 'ата’аххару', 'verb', 'أ خ ر', 'С предлогом عَنْ: لَا أَتَأَخَّرُ عَنِ الدَّرْسِ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَغِيبُ', 'он отсутствует / пропускает', 'ягыыбу', 'verb', 'غ ي ب', 'غَابَ — يَغِيبُ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَنْسَى', 'я забываю', 'ансаа', 'verb', 'ن س ي', 'نَسِيَ — يَنْسَى', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَكْذِبُ', 'он лжёт', 'якзибу', 'verb', 'ك ذ ب', 'كَذَبَ — يَكْذِبُ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('مُجْتَهِدٌ', 'прилежный, старательный', 'муджтахидун', 'adj', 'ج ه د', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('عُذْرٌ', 'уважительная причина, оправдание', '‘узрун', 'noun', 'أَعْذَارٌ', 'ع ذ ر', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('دَائِمًا', 'всегда', 'даа’иман', 'adj', 'د و م', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les6, w1, true, 1), (v_les6, w2, true, 2), (v_les6, w3, true, 3), (v_les6, w4, true, 4),
    (v_les6, w5, true, 5), (v_les6, w6, true, 6), (v_les6, w7, true, 7), (v_les6, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w2, 'لَا أَتَأَخَّرُ عَنِ الصَّلَاةِ وَلَا عَنِ الدَّرْسِ.', 'Я не опаздываю ни на молитву, ни на урок.', 1),
    (w5, 'الْمُسْلِمُ لَا يَكْذِبُ أَبَدًا.', 'Мусульманин никогда не лжёт.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les6, v_s_gr,
    'Отрицание глагола с «لَا» и разница с «لَيْسَ»',
    'نَفْيُ الْمُضَارِعِ بِـ«لَا» وَالْفَرْقُ بَيْنَهَا وَبَيْنَ «لَيْسَ»',
    '- Чтобы сказать «не делаю / не читает / не опаздываю» (отрицание **глагола настоящего времени**), ставьте перед глаголом частицу **لَا** (окончание глагола при этом **не меняется**): `لَا أَتَأَخَّرُ`, `لَا يَغِيبُ`, `لَا نَنْسَى`.
- Чтобы отрицать **именное предложение** (существительное или прилагательное), используется изученный в Уровне 1 глагол **لَيْسَ / لَيْسَتْ**: `الدَّرْسُ لَيْسَ صَعْبًا` («Урок не трудный»).',
    '[{"caption":"Выбор правильной частицы отрицания","headers":["Что отрицаем?","Частица","Пример","Перевод"],"rows":[["Глагол наст. вр.","لَا","لَا أَنْسَى وَاجِبِي","Я не забываю своё задание"],["Именное сказуемое","لَيْسَ / لَيْسَتْ","الدَّرْسُ لَيْسَ صَعْبًا","Урок не трудный"]]}]'::jsonb,
    '[{"left":"أَنَا لَا أَتَأَخَّرُ","right":"الْوَقْتُ لَيْسَ مُتَأَخِّرًا","note":"Перед глаголом — لَا, перед именем/прилагательным — لَيْسَ."}]'::jsonb,
    '[{"ar":"نَحْنُ لَا نَتَكَلَّمُ أَثْنَاءَ الشَّرْحِ.","ru":"Мы не разговариваем во время объяснения."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les6, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильное отрицание: «أَنَا ___ أَنْسَى وَاجِبِي.»', 'أَنَا ___ أَنْسَى وَاجِبِي.',
     '{"options":["لَا","لَيْسَ","لَيْسَتْ","هَلْ"],"correct":0}'::jsonb,
     'Перед глаголом настоящего времени أَنْسَى ставится частица لَا.', 1, 'published'),
    (v_les6, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Выберите правильное отрицание: «الدَّرْسُ ___ صَعْبًا.»', 'الدَّرْسُ ___ صَعْبًا.',
     '{"options":["لَا","لَيْسَ","لَيْسَتْ","مَاذَا"],"correct":1}'::jsonb,
     'صَعْبًا — прилагательное (м.р.), поэтому используется именное отрицание لَيْسَ.', 2, 'published'),
    (v_les6, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает глагол «لَا يَغِيبُ»?', 'لَا يَغِيبُ',
     '{"options":["он не отсутствует / не пропускает","он не читает","он не сидит","он не работает"],"correct":0}'::jsonb,
     'غَابَ — يَغِيبُ («отсутствовать, пропускать»).', 3, 'published'),
    (v_les6, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите перевод:', 'الْمُؤْمِنُ لَا يَكْذِبُ أَبَدًا وَيَقُولُ الصِّدْقَ دَائِمًا.',
     '{"tts_text":"الْمُؤْمِنُ لَا يَكْذِبُ أَبَدًا وَيَقُولُ الصِّدْقَ دَائِمًا.","options":["Верующий никогда не лжёт и всегда говорит правду.","Ученик опаздывает на урок без причины.","Учитель объясняет правило в библиотеке.","Семья завтракает рано утром."],"correct":0}'::jsonb,
     'لَا يَكْذِبُ — «не лжёт», الصِّدْقَ — «правду», دَائِمًا — «всегда».', 4, 'published'),
    (v_les6, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Я не опаздываю на урок»', NULL,
     '{"target_tokens":["أَنَا","لَا","أَتَأَخَّرُ","عَنِ","الدَّرْسِ"],"distractors":["لَيْسَ","تَتَأَخَّرُ"]}'::jsonb,
     'أَنَا لَا أَتَأَخَّرُ عَنِ الدَّرْسِ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 7 (L2): В библиотеке — предложные глаголы и «لِمَاذَا؟ / لِأَنَّ» + хадис Муслим № 2699
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c2, 7,
    'Урок 7 · В библиотеке: «لِمَاذَا؟ / لِأَنَّ» и глаголы с предлогами',
    'الدَّرْسُ السَّابِعُ: فِي الْمَكْتَبَةِ — لِمَاذَا تَدْرُسُ الْعَرَبِيَّةَ؟',
    'standard',
    'Глаголы с предложным управлением (أَبْحَثُ عَنْ, أَسْتَمِعُ إِلَى, أُفَكِّرُ فِي), вопрос لِمَاذَا؟ и ответ لِأَنَّ («потому что») + хадис Сахих Муслим № 2699.',
    20, 'published', 7
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les7;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les7;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les7;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les7;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les7;
  DELETE FROM public.exercises WHERE lesson_id = v_les7;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les7;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_ilm, v_les7, 'lesson', v_les7);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les7, 'dialog', 'Диалог · Почему мы изучаем арабский язык?', 'الْحِوَارُ: لِمَاذَا نَدْرُسُ الْعَرَبِيَّةَ؟', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les7, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les7, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les7, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les7, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les7, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'عَمَّ تَبْحَثُ فِي الْمَكْتَبَةِ يَا يَاسِرُ؟', 'Что ты ищешь в библиотеке, Ясир?', 1),
    (v_les7, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'أَبْحَثُ عَنْ مُعْجَمٍ عَرَبِيٍّ وَعَنْ كِتَابٍ فِي النَّحْوِ.', 'Я ищу арабский словарь и книгу по грамматике.', 2),
    (v_les7, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'لِمَاذَا تَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ بِهٰذَا الاِجْتِهَادِ؟', 'Почему ты изучаешь арабский язык с таким усердием?', 3),
    (v_les7, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'أَدْرُسُهَا لِأَنَّهَا لُغَةُ الْقُرْآنِ الْكَرِيمِ وَالسُّنَّةِ النَّبَوِيَّةِ.', 'Я изучаю его, потому что это язык Священного Корана и Пророческой Сунны.', 4),
    (v_les7, v_s_d1, v_mansur, 'c', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَحْسَنْتَ يَا يَاسِرُ! نَحْنُ نَسْتَمِعُ إِلَى الْقُرْآنِ وَنُفَكِّرُ فِي مَعَانِيهِ.', 'Молодец, Ясир! Мы слушаем Коран и размышляем над его смыслами.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَبْحَثُ عَنْ', 'я ищу (что-то)', 'абхасу ‘ан', 'verb', 'ب ح ث', 'Всегда требует предлога عَنْ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَسْتَمِعُ إِلَى', 'я внимательно слушаю', 'астами‘у иляя', 'verb', 'س م ع', 'Порода VIII с предлогом إِلَى', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أُفَكِّرُ فِي', 'я думаю / размышляю о', 'уфаккиру фии', 'verb', 'ف ك ر', 'Порода II с предлогом فِي', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('لِمَاذَا', 'почему? зачем?', 'лимаазаа', 'particle', NULL, 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('لِأَنَّ', 'потому что', 'ли’анна', 'particle', NULL, 'Ставит следующее существительное в винительный падеж (фатха) или принимает слитное местоимение (لِأَنَّهُ / لِأَنَّهَا)', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('مَعْنًى', 'смысл, значение', 'ма‘нан', 'noun', 'مَعَانٍ', 'ع ن ي', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('النَّحْوُ', 'грамматика (синтаксис)', 'ан-нахву', 'noun', 'ن ح و', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('اِجْتِهَادٌ', 'усердие, старание', 'иджтихаадун', 'noun', 'ج ه د', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les7, w1, true, 1), (v_les7, w2, true, 2), (v_les7, w3, true, 3), (v_les7, w4, true, 4),
    (v_les7, w5, true, 5), (v_les7, w6, true, 6), (v_les7, w7, true, 7), (v_les7, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'أَبْحَثُ عَنْ كِتَابٍ مُفِيدٍ فِي الْمَكْتَبَةِ.', 'Я ищу полезную книгу в библиотеке.', 1),
    (w5, 'أُحِبُّ الْعَرَبِيَّةَ لِأَنَّهَا لُغَةُ الْقُرْآنِ.', 'Я люблю арабский язык, потому что это язык Корана.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les7, v_s_gr,
    'Вопрос «لِمَاذَا؟», ответ «لِأَنَّ» и глаголы с предлогами',
    'لِمَاذَا؟ / لِأَنَّ وَالْأَفْعَالُ الْمُتَعَدِّيَةُ بِحَرْفٍ',
    '1. **Причина (`لِمَاذَا؟ → لِأَنَّ`):**
   После `لِأَنَّ` («потому что») обязательно идёт имя в **винительном падеже (фатха)** или слитное местоимение:
   - `لِأَنَّ الْعِلْمَ نُورٌ` (потому что знание — свет)
   - `لِأَنَّهَا لُغَةُ الْقُرْآنِ` (потому что он [язык, ж.р.] — язык Корана).

2. **Глаголы с обязательным предлогом:** в арабском многие глаголы запоминаются сразу в паре со своим предлогом:
   - `بَحَثَ عَنْ` — искать что-то (`أَبْحَثُ عَنْ مُعْجَمٍ`)
   - `اِسْتَمَعَ إِلَى` — внимательно слушать (`أَسْتَمِعُ إِلَى الْقُرْآنِ`)
   - `فَكَّرَ فِي` — размышлять о (`أُفَكِّرُ فِي مَعَانِيهِ`).',
    '[{"caption":"Пары «глагол + предлог»","headers":["Глагол + предлог","Пример","Перевод"],"rows":[["يَبْحَثُ عَنْ","أَبْحَثُ عَنْ مُعْجَمٍ","Я ищу словарь"],["يَسْتَمِعُ إِلَى","نَسْتَمِعُ إِلَى الشَّرْحِ","Мы внимательно слушаем объяснение"],["يُفَكِّرُ فِي","أُفَكِّرُ فِي السُّؤَالِ","Я думаю над вопросом"]]}]'::jsonb,
    '[{"left":"لِمَاذَا تَدْرُسُ الْعَرَبِيَّةَ؟","right":"لِأَنَّهَا لُغَةُ الْقُرْآنِ.","note":"После لِأَنَّ всегда следует подлежащее с фатхой или слитное местоимение (لِأَنَّهُ / لِأَنَّهَا / لِأَنَّنِي)."}]'::jsonb,
    '[{"ar":"نَسْتَمِعُ إِلَى الْقُرْآنِ وَنُفَكِّرُ فِي مَعَانِيهِ.","ru":"Мы слушаем Коран и размышляем над его смыслами."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les7, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Какой предлог требуется после глагола «أَبْحَثُ» (я ищу)?', 'أَبْحَثُ ___ مُعْجَمٍ عَرَبِيٍّ.',
     '{"options":["عَنْ","فِي","عَلَى","مَعَ"],"correct":0}'::jsonb,
     'Глагол بَحَثَ всегда употребляется с предлогом عَنْ: أَبْحَثُ عَنْ مُعْجَمٍ.', 1, 'published'),
    (v_les7, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Какой предлог нужен с «أَسْتَمِعُ» (я внимательно слушаю)?', 'أَسْتَمِعُ ___ الْقُرْآنِ الْكَرِيمِ.',
     '{"options":["إِلَى","عَنْ","تَحْتَ","مِنْ"],"correct":0}'::jsonb,
     'اِسْتَمَعَ إِلَى — «внимательно слушать».', 2, 'published'),
    (v_les7, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Как переводится слово «لِمَاذَا»?', 'لِمَاذَا',
     '{"options":["почему? зачем?","когда?","где?","сколько?"],"correct":0}'::jsonb,
     'لِمَاذَا — «почему? зачем?».', 3, 'published'),
    (v_les7, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'أَدْرُسُهَا لِأَنَّهَا لُغَةُ الْقُرْآنِ الْكَرِيمِ.',
     '{"tts_text":"أَدْرُسُهَا لِأَنَّهَا لُغَةُ الْقُرْآنِ الْكَرِيمِ.","options":["Я изучаю его, потому что это язык Священного Корана.","Я ищу книгу по истории в библиотеке.","Мы выходим из дома рано утром.","Он не опаздывает на занятия."],"correct":0}'::jsonb,
     'لِأَنَّهَا لُغَةُ الْقُرْآنِ — «потому что это язык Корана».', 4, 'published'),
    (v_les7, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Я ищу арабский словарь»', NULL,
     '{"target_tokens":["أَبْحَثُ","عَنْ","مُعْجَمٍ","عَرَبِيٍّ"],"distractors":["إِلَى","فِي"]}'::jsonb,
     'أَبْحَثُ عَنْ مُعْجَمٍ عَرَبِيٍّ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 8 (L2, READING): Книжный текст «Путь к полезному знанию» + сура 39:9
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c2, 8,
    'Урок 8 · Чтение: Путь к полезному знанию',
    'الدَّرْسُ الثَّامِنُ: طَرِيقُ الْعِلْمِ النَّافِعِ',
    'reading',
    'Связный книжный рассказ об усердии Тарика и Марьям в изучении языка, закрепление отрицания لَا и аят суры «Аз-Зумар» (39:9).',
    20, 'published', 8
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les8;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les8;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les8;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les8;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les8;
  DELETE FROM public.exercises WHERE lesson_id = v_les8;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les8;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_zumar, v_les8, 'lesson', v_les8);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les8, 'text', 'Текст для чтения · Путь к полезному знанию', 'قِرَاءَةٌ: طَرِيقُ الْعِلْمِ النَّافِعِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les8, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les8, 'grammar', 'Обобщение Главы 2', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les8, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les8, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les8, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'يُحِبُّ طَارِقٌ وَمَرْيَمُ طَلَبَ الْعِلْمِ النَّافِعِ.', 'Тарик и Марьям любят стремление к полезному знанию.', 1),
    (v_les8, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'فِي الصَّبَاحِ يَدْخُلُ طَارِقٌ الْقَاعَةَ مُبَكِّرًا وَلَا يَتَأَخَّرُ عَنِ الدَّرْسِ.', 'Утром Тарик рано входит в аудиторию и не опаздывает на урок.', 2),
    (v_les8, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'يَسْتَمِعُ إِلَى شَرْحِ الْأُسْتَاذِ مَنْصُورٍ، وَيَكْتُبُ الْفَوَائِدَ فِي دَفْتَرِهِ.', 'Он внимательно слушает объяснение устаза Мансура и записывает полезные заметки в свою тетрадь.', 3),
    (v_les8, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'وَمَرْيَمُ تَذْهَبُ إِلَى الْمَكْتَبَةِ بَعْدَ الدَّرْسِ، وَتَبْحَثُ عَنْ كُتُبٍ مُفِيدَةٍ.', 'А Марьям после урока идёт в библиотеку и ищет полезные книги.', 4),
    (v_les8, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'هِيَ تَحْفَظُ الْكَلِمَاتِ الْجَدِيدَةَ وَلَا تَنْسَاهَا لِأَنَّهَا تُرَاجِعُهَا كُلَّ مَسَاءٍ.', 'Она учит наизусть новые слова и не забывает их, потому что повторяет их каждый вечер.', 5),
    (v_les8, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'يَعْلَمُ الطُّلَّابُ أَنَّ طَرِيقَ الْعِلْمِ يَحْتَاجُ إِلَى الصَّبْرِ وَالِاجْتِهَادِ.', 'Студенты знают, что путь знания нуждается в терпении и усердии.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَدْخُلُ', 'он входит', 'ядхулю', 'verb', 'د خ ل', 'دَخَلَ — يَدْخُلُ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَعْلَمُ', 'он знает', 'я‘ляму', 'verb', 'ع ل م', 'عَلِمَ — يَعْلَمُ (мн. ч. يَعْلَمُونَ как в аяте 39:9)', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَحْتَاجُ إِلَى', 'он нуждается в', 'яхтааджу иляя', 'verb', 'ح و ج', 'Порода VIII с предлогом إِلَى', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('فَائِدَةٌ', 'польза, полезная заметка', 'фаа’идатун', 'noun', 'فَوَائِدُ', 'ف ي د', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('نَافِعٌ', 'полезный', 'наафи‘ун', 'adj', 'ن ف ع', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('صَبْرٌ', 'терпение', 'сабрун', 'noun', 'ص ب ر', 'published') RETURNING id INTO w6;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les8, w1, true, 1), (v_les8, w2, true, 2), (v_les8, w3, true, 3),
    (v_les8, w4, true, 4), (v_les8, w5, true, 5), (v_les8, w6, true, 6);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w3, 'طَرِيقُ الْعِلْمِ يَحْتَاجُ إِلَى الصَّبْرِ.', 'Путь знания нуждается в терпении.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les8, v_s_gr,
    'Как в аяте 39:9 соединены глагол и отрицание «لَا»',
    'تَطْبِيقُ قَوَاعِدِ الْفَصْلِ الثَّانِي',
    'В аяте суры «Аз-Зумар» (39:9) `هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ` вы уже легко узнаёте:
- Вопросительную частицу **هَلْ** («разве?»);
- Глагол настоящего времени **يَعْلَمُونَ** («они знают»);
- Отрицание глагола частицей **لَا**: **لَا يَعْلَمُونَ** («они не знают»).',
    '[{"caption":"Ключевые конструкции Главы 2","headers":["Конструкция","Пример","Перевод"],"rows":[["Глагол + ـهُ / ـهَا","تُرَاجِعُهَا كُلَّ مَسَاءٍ","она повторяет их каждый вечер"],["لَا + глагол","لَا تَنْسَاهَا","она не забывает их"],["لِأَنَّ + местоимение","لِأَنَّهَا تُرَاجِعُهَا","потому что она повторяет их"],["يَحْتَاجُ إِلَى","يَحْتَاجُ إِلَى الصَّبْرِ","нуждается в терпении"]]}]'::jsonb,
    '[]'::jsonb,
    '[{"ar":"الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ.","ru":"Те, которые знают, и те, которые не знают."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les8, v_s_ex, 'reading_comprehension', 'reading', '1. Почему Марьям не забывает новые слова?', 'هِيَ تَحْفَظُ الْكَلِمَاتِ الْجَدِيدَةَ وَلَا تَنْسَاهَا لِأَنَّهَا تُرَاجِعُهَا كُلَّ مَسَاءٍ.',
     '{"passage_ru":"Она учит новые слова и не забывает их, потому что повторяет их каждый вечер.","options":["Потому что она повторяет их каждый вечер","Потому что урок очень короткий","Потому что она не ходит в библиотеку","Потому что она пишет их утром"],"correct":0}'::jsonb,
     'لِأَنَّهَا تُرَاجِعُهَا كُلَّ مَسَاءٍ — «потому что она повторяет их каждый вечер».', 1, 'published'),
    (v_les8, v_s_ex, 'reading_comprehension', 'reading', '2. В чём нуждается путь знания согласно тексту?', 'طَرِيقُ الْعِلْمِ يَحْتَاجُ إِلَى الصَّبْرِ وَالِاجْتِهَادِ.',
     '{"passage_ru":"Путь знания нуждается в терпении и усердии.","options":["В терпении и усердии","В отдыхе и сне","В прогулке по саду","В долгом путешествии"],"correct":0}'::jsonb,
     'الصَّبْرِ وَالِاجْتِهَادِ — «в терпении и усердии».', 2, 'published'),
    (v_les8, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает слово «فَوَائِدُ»?', 'فَوَائِدُ',
     '{"options":["полезные заметки, пользы","тетради","учителя","часы"],"correct":0}'::jsonb,
     'فَائِدَةٌ (ед. ч.) → فَوَائِدُ (мн. ч.) — «полезные заметки / пользы».', 3, 'published'),
    (v_les8, v_s_ex, 'translate_sentence', 'writing', '4. Переведите на арабский: «Он знает и не забывает»', NULL,
     '{"accepted":["هُوَ يَعْلَمُ وَلَا يَنْسَى","يَعْلَمُ وَلَا يَنْسَى","هو يعلم ولا ينسى","يعلم ولا ينسى"],"hint_words":["هُوَ","يَعْلَمُ","وَلَا","يَنْسَى"]}'::jsonb,
     'هُوَ يَعْلَمُ وَلَا يَنْسَى.', 4, 'published');

  -- Экзамен Главы 2 (Уровень 2)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000212',
    'chapter', v_l2, v_m21, v_c2,
    'Экзамен после Главы 2 (Уровень 2) · Учёба, отрицание لَا и предложные глаголы',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';
END $$;
