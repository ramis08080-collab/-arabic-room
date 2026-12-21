-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 2 (Начальный II) · Модуль 2.2
-- Глава 6 (Уроки 21–24): «Путешествие, союзы времени и уроки терпения»
--   • Урок 21: На прошлой неделе и в прошлом месяце (الْأُسْبُوعَ الْمَاضِيَ / قَبْلَ أَيَّامٍ)
--   • Урок 22: Союзы «прежде чем» (قَبْلَ أَنْ) и «после того как» (بَعْدَ أَنْ)
--   • Урок 23: Знакомство народов и поездка + Коран 49:13 (сура «Аль-Худжурат»)
--   • Урок 24 (Книжное чтение): «Поездка в Медину и удивительное положение верующего» + Сахих Муслим № 2999
--   • Экзамен после Главы 6 + Итоговый экзамен Модуля 2.2
-- ============================================================================

DO $$
DECLARE
  v_l2 integer;
  v_m22 integer;
  v_c6 integer;

  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  v_les21 integer;
  v_les22 integer;
  v_les23 integer;
  v_les24 integer;

  v_s_d1 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_hujurat uuid;
  v_src_ajaban uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer;
BEGIN
  SELECT id INTO v_l2 FROM public.levels WHERE number = 2;
  SELECT id INTO v_m22 FROM public.modules WHERE level_id = v_l2 AND number = 2;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  -- Глава 6 Модуля 2.2
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m22, 3,
    'Глава 6 · Путешествия, союзы времени и уроки терпения',
    'الْفَصْلُ السَّادِسُ: السَّفَرُ وَأَدَوَاتُ الزَّمَانِ وَالصَّبْرُ',
    'Выражения прошлого времени, сложные предложения с قَبْلَ أَنْ / بَعْدَ أَنْ, путешествия и обобщение всего Модуля 2.2',
    'published', 6
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 6
  RETURNING id INTO v_c6;

  -- Верифицированные исламские первоисточники (Shamela: Коран 49:13, Сахих Муслим № 2999)
  v_src_hujurat := '11111111-1111-4111-a111-000000000211'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_hujurat, 'quran',
    'Коран · Сура 49 «Аль-Худжурат», аят 13',
    'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُمْ مِنْ ذَكَرٍ وَأُنْثَى وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا إِنَّ أَكْرَمَكُمْ عِنْدَ اللَّهِ أَتْقَاكُمْ إِنَّ اللَّهَ عَلِيمٌ خَبِيرٌ',
    'О люди! Поистине, Мы сотворили вас из мужчины и женщины и сделали вас народами и племенами, чтобы вы узнавали друг друга. Поистине, самый почтенный из вас перед Аллахом — наиболее богобоязненный из вас. Поистине, Аллах — Знающий, Всеведущий.',
    49, 'الحجرات', 'Аль-Худжурат (Комнаты)', 13, 13,
    'shamela', 'quran:49:13 (aya_id=4625)',
    true, 'verified', now(), 'Сверено по Shamela Mushaf Hafs (aya_id=4625).'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  v_src_ajaban := '11111111-1111-4111-a111-000000000212'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, bibliography_ref,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_ajaban, 'hadith',
    'Сахих Муслим № 2999 · Удивительно положение верующего',
    'عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ، وَلَيْسَ ذَاكَ لِأَحَدٍ إِلَّا لِلْمُؤْمِنِ: إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ.',
    'Посланник Аллаха ﷺ сказал: «Удивительно положение верующего! Поистине, всё в его положении является благом, и это не дано никому, кроме верующего: если постигнет его радость, он благодарит — и это становится благом для него; а если постигнет его испытание, он проявляет терпение — и это становится благом для него».',
    'Сахих Муслим', '2999', 'sahih',
    'Shamela: صحيح مسلم — ت عبد الباقي (book_id=1727, page_id=7432).',
    'shamela', 'book_id=1727, page_id=7432',
    true, 'verified', now(), 'Достоверный хадис из «Сахиха» Муслима. Сверено по Shamela.'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  -- ==========================================================================
  -- УРОК 21 (L2): На прошлой неделе и в прошлом месяце (الْأُسْبُوعَ الْمَاضِيَ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c6, 1,
    'Урок 21 · Выражения прошлого времени: на прошлой неделе, месяц назад',
    'الدَّرْسُ الْحَادِي وَالْعِشْرُونَ: فِي الْأُسْبُوعِ الْمَاضِي',
    'standard',
    'Точные ориентиры времени в прошлом (الْأُسْبُوعَ الْمَاضِيَ، الشَّهْرَ الْمَاضِيَ، قَبْلَ يَوْمَيْنِ، السَّنَةَ الْمَاضِيَةَ) и лексика путешествий (سَافَرَ، وَصَلَ، مَطَارٌ).',
    18, 'published', 21
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les21;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les21;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les21;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les21;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les21;
  DELETE FROM public.exercises WHERE lesson_id = v_les21;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les21, 'dialog', 'Диалог · Поездка на прошлой неделе', 'الْحِوَارُ: سَفَرُ الْأُسْبُوعِ الْمَاضِي', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les21, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les21, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les21, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les21, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les21, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'الْحَمْدُ لِلَّهِ عَلَى السَّلَامَةِ يَا طَارِقُ! مَتَى وَصَلْتَ مِنَ السَّفَرِ؟', 'С благополучным возвращением, Тарик! Когда ты прибыл из поездки?', 1),
    (v_les21, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'اللَّهُ يُسَلِّمُكَ! وَصَلْتُ قَبْلَ يَوْمَيْنِ، سَافَرْتُ الْأُسْبُوعَ الْمَاضِيَ إِلَى مَدِينَةِ قَازَانَ.', 'Да сохранит тебя Аллах! Я прибыл два дня назад — на прошлой неделе я ездил в Казань.', 2),
    (v_les21, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'كَيْفَ سَافَرْتَ؟ بِالطَّائِرَةِ أَمْ بِالْقِطَارِ؟', 'Как ты добирался? На самолёте или на поезде?', 3),
    (v_les21, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'سَافَرْتُ بِالطَّائِرَةِ مِنَ الْمَطَارِ، وَكَانَتِ الرِّحْلَةُ سَرِيعَةً وَمُرِيحَةً.', 'Я летел на самолёте из аэропорта, и перелёт был быстрым и удобным.', 4),
    (v_les21, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'كَمْ يَوْمًا أَقَمْتَ هُنَاكَ؟', 'Сколько дней ты там пробыл?', 5),
    (v_les21, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'أَقَمْتُ خَمْسَةَ أَيَّامٍ، زُرْتُ فِيهَا الْمَسَاجِدَ وَالتَقَيْتُ بِأَصْدِقَائِي.', 'Я пробыл пять дней: посетил там мечети и встретился со своими друзьями.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('سَافَرَ', 'он путешествовал / поехал', 'саафара', 'verb', 'س ف ر', 'Порода III: سَافَرْتُ بِالطَّائِرَةِ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('وَصَلَ', 'он прибыл / доехал', 'васаля', 'verb', 'و ص ل', 'وَصَلْتُ قَبْلَ يَوْمَيْنِ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَقَامَ', 'он пробыл / прожил', 'акаама', 'verb', 'ق و م', 'Порода IV; أَقَمْتُ — «я пробыл»', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('طَائِرَةٌ', 'самолёт', 'тааиратун', 'noun', 'طَائِرَاتٌ', 'ط ي ر', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('مَطَارٌ', 'аэропорт', 'матаарун', 'noun', 'مَطَارَاتٌ', 'ط ي ر', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('مُرِيحٌ', 'удобный, комфортный', 'муриихун', 'adj', 'ر و ح', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('الْمَاضِي / الْمَاضِيَةُ', 'прошлый / прошлая', 'аль-маадый / аль-маадыяту', 'adj', 'م ض ي', 'الْأُسْبُوعَ الْمَاضِيَ — «на прошлой неделе»', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('الْحَمْدُ لِلَّهِ عَلَى السَّلَامَةِ', 'С благополучным возвращением!', 'аль-хамду лилляяхи ‘аля-с-саляяма', 'phrase', 'س ل م', 'Традиционное приветствие вернувшемуся из поездки', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les21, w1, true, 1), (v_les21, w2, true, 2), (v_les21, w3, true, 3), (v_les21, w4, true, 4),
    (v_les21, w5, true, 5), (v_les21, w6, true, 6), (v_les21, w7, true, 7), (v_les21, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'سَافَرْنَا الشَّهْرَ الْمَاضِيَ بِالْقِطَارِ.', 'В прошлом месяце мы ездили на поезде.', 1),
    (w2, 'وَصَلَتِ الطَّائِرَةُ إِلَى الْمَطَارِ مَسَاءً.', 'Самолёт прибыл в аэропорт вечером.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les21, v_s_gr,
    'Обстоятельства прошлого времени (ظَرْفُ الزَّمَانِ) и конструкция «... назад»',
    'التَّعْبِيرُ عَنِ الزَّمَنِ الْمَاضِي',
    '1. Слова **«на прошлой неделе / в прошлом месяце / в прошлом году»** ставятся в винительный падеж (фатха) либо с предлогом `فِي`:\n   - `الْأُسْبُوعَ الْمَاضِيَ` (на прошлой неделе)\n   - `الشَّهْرَ الْمَاضِيَ` (в прошлом месяце)\n   - `السَّنَةَ الْمَاضِيَةَ` (в прошлом году)\n2. Значение **«... назад»** передаётся словом **قَبْلَ** + срок в родительном падеже (кясра / ـيْنِ):\n   - `قَبْلَ يَوْمَيْنِ` (два дня назад), `قَبْلَ أُسْبُوعٍ` (неделю назад), `قَبْلَ سَاعَةٍ` (час назад).',
    '[{"caption":"Обозначения времени в прошлом","headers":["Арабский","Перевод","Пример"],"rows":[["أَمْسِ","вчера","رَجَعْتُ أَمْسِ"],["قَبْلَ يَوْمَيْنِ","два дня назад","وَصَلْتُ قَبْلَ يَوْمَيْنِ"],["الْأُسْبُوعَ الْمَاضِيَ","на прошлой неделе","سَافَرْتُ الْأُسْبُوعَ الْمَاضِيَ"],["الشَّهْرَ الْمَاضِيَ","в прошлом месяце","بَدَأْنَا الشَّهْرَ الْمَاضِيَ"],["السَّنَةَ الْمَاضِيَةَ","в прошлом году","زُرْنَا الْمَدِينَةَ السَّنَةَ الْمَاضِيَةَ"]]}]'::jsonb,
    '[{"left":"بِالطَّائِرَةِ (на самолёте)","right":"بِالْقِطَارِ (на поезде)","note":"Способ передвижения всегда выражается предлогом بِـ."}]'::jsonb,
    '[{"ar":"وَصَلْتُ قَبْلَ يَوْمَيْنِ بِالطَّائِرَةِ.","ru":"Я прилетел на самолёте два дня назад."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les21, v_s_ex, 'ar2ru', 'grammar_vocab', '1. Как переводится выражение «قَبْلَ يَوْمَيْنِ»?', 'قَبْلَ يَوْمَيْنِ',
     '{"options":["два дня назад","через два дня","каждые два дня","вчера утром"],"correct":0}'::jsonb,
     'قَبْلَ + срок = «... назад»: قَبْلَ يَوْمَيْنِ — два дня назад.', 1, 'published'),
    (v_les21, v_s_ex, 'ru2ar', 'grammar_vocab', '2. Как сказать по-арабски «на прошлой неделе»?', NULL,
     '{"options":["الْأُسْبُوعَ الْمَاضِيَ","الشَّهْرَ الْمَاضِيَ","السَّنَةَ الْمَاضِيَةَ","قَبْلَ سَاعَةٍ"],"correct":0}'::jsonb,
     'الْأُسْبُوعَ الْمَاضِيَ — «на прошлой неделе».', 2, 'published'),
    (v_les21, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает слово «الْمَطَارُ»?', 'الْمَطَارُ',
     '{"options":["аэропорт","самолёт","вокзал","поезд"],"correct":0}'::jsonb,
     'طَائِرَةٌ — самолёт, مَطَارٌ — аэропорт.', 3, 'published'),
    (v_les21, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'سَافَرْتُ بِالطَّائِرَةِ مِنَ الْمَطَارِ، وَكَانَتِ الرِّحْلَةُ سَرِيعَةً وَمُرِيحَةً.',
     '{"tts_text":"سَافَرْتُ بِالطَّائِرَةِ مِنَ الْمَطَارِ، وَكَانَتِ الرِّحْلَةُ سَرِيعَةً وَمُرِيحَةً.","options":["Я летел на самолёте из аэропорта, и перелёт был быстрым и удобным.","Я прибыл на поезде два дня назад и отдохнул дома.","Я пробыл в городе пять дней и посетил библиотеку.","Мы вернулись из поездки в прошлом месяце."],"correct":0}'::jsonb,
     'سَافَرْتُ بِالطَّائِرَةِ — летел на самолёте, مُرِيحَةً — удобным.', 4, 'published'),
    (v_les21, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Я прибыл из поездки два дня назад»', NULL,
     '{"target_tokens":["وَصَلْتُ","مِنَ","السَّفَرِ","قَبْلَ","يَوْمَيْنِ"],"distractors":["سَافَرْتُ","غَدًا"]}'::jsonb,
     'وَصَلْتُ مِنَ السَّفَرِ قَبْلَ يَوْمَيْنِ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 22 (L2): Союзы «прежде чем» (قَبْلَ أَنْ) и «после того как» (بَعْدَ أَنْ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c6, 2,
    'Урок 22 · Союзы последовательности: قَبْلَ أَنْ (прежде чем) и بَعْدَ أَنْ (после того как)',
    'الدَّرْسُ الثَّانِي وَالْعِشْرُونَ: قَبْلَ أَنْ وَبَعْدَ أَنْ',
    'standard',
    'Построение сложных предложений о последовательности действий: قَبْلَ أَنْ + глагол наст. вр. с фатхой (قَبْلَ أَنْ أُسَافِرَ) и بَعْدَ أَنْ + глагол прошедшего времени (بَعْدَ أَنْ وَصَلْنَا).',
    18, 'published', 22
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les22;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les22;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les22;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les22;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les22;
  DELETE FROM public.exercises WHERE lesson_id = v_les22;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les22, 'dialog', 'Диалог · Подготовка к поездке по порядку', 'الْحِوَارُ: قَبْلَ السَّفَرِ وَبَعْدَ الْوُصُولِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les22, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les22, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les22, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les22, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les22, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'مَاذَا فَعَلْتِ قَبْلَ أَنْ تُسَافِرِي مَعَ أُسْرَتِكِ يَا مَرْيَمُ؟', 'Что ты сделала прежде чем поехать с семьёй, Марьям?', 1),
    (v_les22, v_s_d1, v_maryam, 'b', 'مَرْيَمُ', 'f', 'قَبْلَ أَنْ أُسَافِرَ جَهَّزْتُ الْحَقِيبَةَ وَوَدَّعْتُ جَدَّتِي.', 'Прежде чем поехать, я собрала чемодан и попрощалась с бабушкой.', 2),
    (v_les22, v_s_d1, v_amina, 'c', 'آمِنَةُ', 'f', 'وَهَلْ قَرَأْتِ دُعَاءَ السَّفَرِ قَبْلَ أَنْ تَرْكَبِي السَّيَّارَةَ؟', 'А ты прочитала дуа путешественника прежде чем сесть в машину?', 3),
    (v_les22, v_s_d1, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ، قَرَأْنَا دُعَاءَ السَّفَرِ جَمِيعًا، وَبَعْدَ أَنْ وَصَلْنَا صَلَّيْنَا رَكْعَتَيْنِ شُكْرًا لِلَّهِ.', 'Да, мы все вместе прочитали дуа путника, а после того как прибыли, совершили два ракаата в благодарность Аллаху.', 4),
    (v_les22, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'مَا أَجْمَلَ هٰذَا الْأَدَبَ! وَبَعْدَ أَنْ رَجَعْتِ، هَلْ كَتَبْتِ ذِكْرَيَاتِكِ فِي الدَّفْتَرِ؟', 'Как прекрасен этот адаб! А после того как ты вернулась, ты записала свои впечатления в тетрадь?', 5),
    (v_les22, v_s_d1, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ، كَتَبْتُ قِصَّةَ الرِّحْلَةِ كُلَّهَا بِالْعَرَبِيَّةِ.', 'Да, устаза, я написала весь рассказ о поездке по-арабски.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('قَبْلَ أَنْ', 'прежде чем / до того как', 'кабля ан', 'phrase', 'ق ب ل', 'После أَنْ глагол наст. вр. получает фатху: قَبْلَ أَنْ أُسَافِرَ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('بَعْدَ أَنْ', 'после того как', 'ба‘да ан', 'phrase', 'ب ع د', 'Чаще всего с глаголом прошедшего времени: بَعْدَ أَنْ وَصَلْنَا', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('جَهَّزَ', 'он подготовил / собрал', 'джаххаза', 'verb', 'ج ه ز', 'Порода II: جَهَّزْتُ الْحَقِيبَةَ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('وَدَّعَ', 'он попрощался с (кем-то)', 'вадда‘а', 'verb', 'و د ع', 'Порода II: وَدَّعْتُ جَدَّتِي', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('دُعَاءُ السَّفَرِ', 'мольба путника (дуа в дорогу)', 'ду‘аау-с-сафар', 'phrase', 'أَدْعِيَةٌ', 'د ع و', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('رَكْعَتَيْنِ', 'два ракаата (молитвы)', 'рак‘атайн', 'noun', 'ر ك ع', 'Дв. ч. в вин. падеже от رَكْعَةٌ', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('ذِكْرَيَاتٌ', 'воспоминания, впечатления', 'зикраяятун', 'noun', 'ذ ك ر', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('مَا أَجْمَلَ!', 'Как прекрасно!', 'маа аджмаля', 'phrase', 'ج م ل', 'Формула восхищения (تَعَجُّبٌ)', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les22, w1, true, 1), (v_les22, w2, true, 2), (v_les22, w3, true, 3), (v_les22, w4, true, 4),
    (v_les22, w5, true, 5), (v_les22, w6, true, 6), (v_les22, w7, true, 7), (v_les22, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'قَبْلَ أَنْ أَخْرُجَ مِنَ الْبَيْتِ قَرَأْتُ الدُّعَاءَ.', 'Прежде чем выйти из дома, я прочитал дуа.', 1),
    (w2, 'بَعْدَ أَنْ رَجَعْنَا مِنَ السَّفَرِ شَكَرْنَا اللَّهَ.', 'После того как мы вернулись из поездки, мы возблагодарили Аллаха.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les22, v_s_gr,
    'Союзы قَبْلَ أَنْ (прежде чем) и بَعْدَ أَنْ (после того как)',
    'رَبْطُ الْأَحْدَاثِ بِـ «قَبْلَ أَنْ» وَ«بَعْدَ أَنْ»',
    'Чтобы красиво связывать два действия по времени в одном предложении:\n1. **قَبْلَ أَنْ + глагол настоящего времени (с фатхой на конце)** — *«прежде чем сделать...»*:\n   - `قَبْلَ أَنْ أُسَافِرَ` (прежде чем я поеду/поехал — `أُسَافِرُ` → `أُسَافِرَ`).\n   - Для 2-го лица ж.р. (`تُسَافِرِينَ`) и мн. числа (`تُسَافِرُونَ`) после `أَنْ` отпадает конечный **ن**: `قَبْلَ أَنْ تُسَافِرِي`.\n2. **بَعْدَ أَنْ + глагол прошедшего времени** — *«после того как сделал...»*:\n   - `بَعْدَ أَنْ وَصَلْنَا صَلَّيْنَا` (после того как мы прибыли, мы помолились).',
    '[{"caption":"Связка двух действий по времени","headers":["Союз","Какой глагол идёт после","Пример","Перевод"],"rows":[["قَبْلَ أَنْ","Настоящее время с фатхой","قَبْلَ أَنْ أَخْرُجَ","прежде чем выйти"],["بَعْدَ أَنْ","Прошедшее время","بَعْدَ أَنْ وَصَلْنَا","после того как мы прибыли"]]}]'::jsonb,
    '[{"left":"قَبْلَ السَّفَرِ (до поездки — с именем)","right":"قَبْلَ أَنْ أُسَافِرَ (прежде чем поехать — с глаголом)","note":"Перед существительным используется просто قَبْلَ / بَعْدَ, а перед глаголом добавляется частица أَنْ."}]'::jsonb,
    '[{"ar":"قَبْلَ أَنْ أَنَامَ قَرَأْتُ أَذْكَارَ النَّوْمِ.","ru":"Прежде чем лечь спать, я прочитал вечерние поминания."},{"ar":"بَعْدَ أَنْ انْتَهَى الدَّرْسُ سَأَلْتُ الْأُسْتَاذَ.","ru":"После того как урок закончился, я спросил устаза."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les22, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильную форму глагола после قَبْلَ أَنْ: «قَبْلَ أَنْ ___ جَهَّزْتُ الْحَقِيبَةَ.»', 'قَبْلَ أَنْ ___ جَهَّزْتُ الْحَقِيبَةَ.',
     '{"options":["أُسَافِرُ","أُسَافِرَ","أُسَافِرِ","سَافَرْتُ"],"correct":1}'::jsonb,
     'После частицы أَنْ глагол настоящего времени получает фатху: أُسَافِرَ.', 1, 'published'),
    (v_les22, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Что означает глагол «وَدَّعْتُ»?', 'وَدَّعْتُ',
     '{"options":["я попрощался","я собрал чемодан","я прибыл","я помолился"],"correct":0}'::jsonb,
     'وَدَّعَ — «прощаться с кем-то».', 2, 'published'),
    (v_les22, v_s_ex, 'grammar_choice', 'grammar_vocab', '3. Дополните предложение: «___ وَصَلْنَا صَلَّيْنَا رَكْعَتَيْنِ.» (После того как мы прибыли...)', '___ وَصَلْنَا صَلَّيْنَا رَكْعَتَيْنِ.',
     '{"options":["بَعْدَ أَنْ","قَبْلَ أَنْ","لِأَنَّ","لَيْسَ"],"correct":0}'::jsonb,
     'بَعْدَ أَنْ + прошедшее время = «после того как».', 3, 'published'),
    (v_les22, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте реплику и выберите верный перевод:', 'قَبْلَ أَنْ أُسَافِرَ جَهَّزْتُ الْحَقِيبَةَ وَوَدَّعْتُ جَدَّتِي.',
     '{"tts_text":"قَبْلَ أَنْ أُسَافِرَ جَهَّزْتُ الْحَقِيبَةَ وَوَدَّعْتُ جَدَّتِي.","options":["Прежде чем поехать, я собрала чемодан и попрощалась с бабушкой.","После того как мы прибыли, мы совершили два ракаата.","Я написала рассказ о поездке в своей тетради.","Я прилетел на самолёте два дня назад."],"correct":0}'::jsonb,
     'جَهَّزْتُ الْحَقِيبَةَ — собрала чемодан, وَدَّعْتُ جَدَّتِي — попрощалась с бабушкой.', 4, 'published'),
    (v_les22, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «После того как мы прибыли, мы поблагодарили Аллаха»', NULL,
     '{"target_tokens":["بَعْدَ","أَنْ","وَصَلْنَا","شَكَرْنَا","اللَّهَ"],"distractors":["قَبْلَ","أُسَافِرَ"]}'::jsonb,
     'بَعْدَ أَنْ وَصَلْنَا شَكَرْنَا اللَّهَ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 23 (L2): Знакомство народов и братство в Исламе + Коран 49:13
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c6, 3,
    'Урок 23 · Знакомство с братьями из разных стран и сура «Аль-Худжурат» (49:13)',
    'الدَّرْسُ الثَّالِثُ وَالْعِشْرُونَ: تَعَارَفْنَا فِي طَلَبِ الْعِلْمِ',
    'standard',
    'Глаголы взаимного действия на «мы» и «они» (تَعَارَفْنَا، تَحَدَّثْنَا، الْتَقَيْنَا), рассказ о знакомстве с учениками из разных стран и аят 49:13 о богобоязненности.',
    20, 'published', 23
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les23;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les23;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les23;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les23;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les23;
  DELETE FROM public.exercises WHERE lesson_id = v_les23;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les23;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_hujurat, v_les23, 'lesson', v_les23);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les23, 'dialog', 'Диалог · Встреча учеников из разных стран', 'الْحِوَارُ: لِقَاءُ طُلَّابٍ مِنْ بِلَادٍ مُخْتَلِفَةٍ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les23, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les23, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les23, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les23, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les23, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'فِي الْمُؤْتَمَرِ الطُّلَّابِيِّ الشَّهْرَ الْمَاضِيَ الْتَقَيْنَا بِطُلَّابٍ مِنْ بِلَادٍ مُخْتَلِفَةٍ.', 'На студенческой встрече в прошлом месяце мы встретились с учениками из разных стран.', 1),
    (v_les23, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'بِأَيِّ لُغَةٍ تَحَدَّثْتُمْ مَعَهُمْ؟', 'На каком языке вы разговаривали с ними?', 2),
    (v_les23, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'تَحَدَّثْنَا جَمِيعًا بِاللُّغَةِ الْعَرَبِيَّةِ الْفُصْحَى، وَتَعَارَفْنَا بِسُرْعَةٍ.', 'Мы все разговаривали на литературном арабском языке (фусхе) и быстро познакомились.', 3),
    (v_les23, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'سُبْحَانَ اللَّهِ! اللُّغَةُ الْعَرَبِيَّةُ تَجْمَعُ الْمُسْلِمِينَ مِنْ شُعُوبٍ كَثِيرَةٍ.', 'Субханаллах! Арабский язык объединяет мусульман из многих народов.', 4),
    (v_les23, v_s_d1, v_mansur, 'c', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'نَعَمْ، خَلَقَنَا اللَّهُ شُعُوبًا وَقَبَائِلَ لِنَتَعَارَفَ، وَالْمِيزَانُ عِنْدَ اللَّهِ هُوَ التَّقْوَى.', 'Да, Аллах сотворил нас народами и племенами, чтобы мы узнавали друг друга, а мерило перед Аллахом — богобоязненность.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('الْتَقَيْنَا بِـ', 'мы встретились с', 'ильтакайнаа би', 'verb', 'ل ق ي', 'Порода VIII: الْتَقَى — يَلْتَقِي', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تَعَارَفْنَا', 'мы познакомились друг с другом', 'та‘аарафнаа', 'verb', 'ع ر ف', 'Порода VI (взаимное действие): تَعَارَفَ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تَحَدَّثْنَا', 'мы беседовали / разговаривали', 'тахаддаснаа', 'verb', 'ح د ث', 'Порода V: تَحَدَّثَ — يَتَحَدَّثُ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('خَلَقَ', 'он сотворил / создал', 'халяка', 'verb', 'خ ل ق', 'خَلَقَنَا اللَّهُ — Аллах сотворил нас', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('شَعْبٌ', 'народ', 'ша‘бун', 'noun', 'شُعُوبٌ', 'ش ع ب', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('قَبِيلَةٌ', 'племя', 'кабиилятун', 'noun', 'قَبَائِلُ', 'ق ب ل', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('التَّقْوَى', 'богобоязненность (таква)', 'ат-такваа', 'noun', 'و ق ي', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('مُخْتَلِفٌ / مُخْتَلِفَةٌ', 'разный, различный', 'мухталифун', 'adj', 'خ ل ف', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les23, w1, true, 1), (v_les23, w2, true, 2), (v_les23, w3, true, 3), (v_les23, w4, true, 4),
    (v_les23, w5, true, 5), (v_les23, w6, true, 6), (v_les23, w7, true, 7), (v_les23, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w2, 'تَعَارَفْنَا وَتَحَدَّثْنَا بِاللُّغَةِ الْعَرَبِيَّةِ.', 'Мы познакомились друг с другом и беседовали на арабском языке.', 1),
    (w7, 'إِنَّ أَكْرَمَكُمْ عِنْدَ اللَّهِ أَتْقَاكُمْ.', 'Поистине, самый почтенный из вас перед Аллахом — наиболее богобоязненный.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les23, v_s_gr,
    'Взаимные глаголы (порода VI: تَعَارَفَ / تَعَاوَنَ) и превосходная степень (أَكْرَمُ / أَتْقَى)',
    'أَفْعَالُ الْمُشَارَكَةِ وَاسْمُ التَّفْضِيلِ',
    '1. Глаголы по модели **تَفَاعَلَ** (порода VI) выражают **взаимное действие** между людьми:\n   - `عَرَفَ` (узнал) → `تَعَارَفَ` (познакомились *друг с другом*)\n   - `عَاوَنَ` (помог) → `تَعَاوَنَ` (помогали *друг другу*)\n2. Модель **أَفْعَلُ** передаёт **сравнительную и превосходную степень**:\n   - `كَرِيمٌ` (почтенный) → `أَكْرَمُ` (самый почтенный)\n   - `تَقِيٌّ` (богобоязненный) → `أَتْقَى` (наиболее богобоязненный).',
    '[{"caption":"Модель взаимного действия (تَفَاعَلَ)","headers":["Корень","Базовое значение","Взаимный глагол","Пример"],"rows":[["ع ر ف","знать","تَعَارَفَ","تَعَارَفْنَا بِسُرْعَةٍ"],["ع و ن","помогать","تَعَاوَنَ","تَعَاوَنَ الطُّلَّابُ"],["د ر س","изучать","تَدَارَسَ","تَدَارَسْنَا السُّورَةَ"]]}]'::jsonb,
    '[{"left":"أَكْرَمُ (самый почтенный)","right":"أَتْقَى (наиболее богобоязненный)","note":"В аяте 49:13 обе превосходные формы связаны с местоимением ـكُمْ: أَكْرَمَكُمْ / أَتْقَاكُمْ."}]'::jsonb,
    '[{"ar":"تَعَاوَنَ الطُّلَّابُ وَتَعَارَفُوا فِي الْمَرْكَزِ.","ru":"Ученики помогали друг другу и познакомились в учебном центре."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les23, v_s_ex, 'ar2ru', 'grammar_vocab', '1. Что означает глагол «تَعَارَفْنَا»?', 'تَعَارَفْنَا',
     '{"options":["мы познакомились друг с другом","мы попрощались","мы вернулись","мы забыли"],"correct":0}'::jsonb,
     'تَعَارَفَ — взаимное действие: «знакомиться друг с другом».', 1, 'published'),
    (v_les23, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Как переводится слово «شُعُوبٌ» (ед. ч. شَعْبٌ)?', 'شُعُوبٌ',
     '{"options":["народы","племена","города","языки"],"correct":0}'::jsonb,
     'شَعْبٌ → мн. ч. شُعُوبٌ (народы), قَبِيلَةٌ → قَبَائِلُ (племена).', 2, 'published'),
    (v_les23, v_s_ex, 'grammar_choice', 'grammar_vocab', '3. Какое слово обозначает превосходную степень от كَرِيمٌ (почтенный)?', 'كَرِيمٌ',
     '{"options":["أَكْرَمُ","كَرَامَةٌ","كَرِيمَةٌ","أَكْرَمَ"],"correct":0}'::jsonb,
     'Модель превосходной степени أَفْعَلُ: كَرِيمٌ → أَكْرَمُ.', 3, 'published'),
    (v_les23, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'تَحَدَّثْنَا جَمِيعًا بِاللُّغَةِ الْعَرَبِيَّةِ الْفُصْحَى، وَتَعَارَفْنَا بِسُرْعَةٍ.',
     '{"tts_text":"تَحَدَّثْنَا جَمِيعًا بِاللُّغَةِ الْعَرَبِيَّةِ الْفُصْحَى، وَتَعَارَفْنَا بِسُرْعَةٍ.","options":["Мы все говорили на литературном арабском языке и быстро познакомились.","Мы приехали в прошлом месяце и посетили мечеть.","Ученики прочитали суру и поняли её смысл.","Прежде чем уехать, мы попрощались с друзьями."],"correct":0}'::jsonb,
     'تَحَدَّثْنَا — мы разговаривали, تَعَارَفْنَا بِسُرْعَةٍ — быстро познакомились.', 4, 'published'),
    (v_les23, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Мы встретились с учениками из разных стран»', NULL,
     '{"target_tokens":["الْتَقَيْنَا","بِطُلَّابٍ","مِنْ","بِلَادٍ","مُخْتَلِفَةٍ"],"distractors":["تَأَخَّرْنَا","وَدَّعْنَا"]}'::jsonb,
     'الْتَقَيْنَا بِطُلَّابٍ مِنْ بِلَادٍ مُخْتَلِفَةٍ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 24 (L2 · Книжное чтение): «Поездка в Медину и благодарность с терпением» + Сахих Муслим № 2999
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c6, 4,
    'Урок 24 · Чтение: «Памятная поездка и удивительное положение верующего»',
    'الدَّرْسُ الرَّابِعُ وَالْعِشْرُونَ (قِرَاءَةٌ): رِحْلَةٌ لَا تُنْسَى',
    'reading',
    'Итоговый книжный рассказ Модуля 2.2, объединяющий все формы прошедшего времени, مَا, كَانَ, قَبْلَ أَنْ / بَعْدَ أَنْ и достоверный хадис из «Сахиха» Муслима № 2999.',
    22, 'published', 24
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les24;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les24;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les24;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les24;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les24;
  DELETE FROM public.exercises WHERE lesson_id = v_les24;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les24;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_ajaban, v_les24, 'lesson', v_les24);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les24, 'text', 'Текст для чтения · Незабываемая поездка', 'النَّصُّ: رِحْلَةٌ مُبَارَكَةٌ فِي السَّنَةِ الْمَاضِيَةِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les24, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les24, 'grammar', 'Итоговое обобщение Модуля 2.2', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les24, 'exercises', 'Понимание текста и письмо', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les24, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les24, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'فِي السَّنَةِ الْمَاضِيَةِ سَافَرْتُ مَعَ وَالِدِي إِلَى الْمَدِينَةِ الْمُنَوَّرَةِ، وَكَانَتْ أَجْمَلَ رِحْلَةٍ فِي حَيَاتِي.', 'В прошлом году я совершил поездку с отцом в Лучезарную Медину, и это было самое прекрасное путешествие в моей жизни.', 1),
    (v_les24, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'قَبْلَ أَنْ نُغَادِرَ الْمَطَارَ تَأَخَّرَتِ الطَّائِرَةُ سَاعَتَيْنِ، فَمَا غَضِبْنَا، بَلْ صَبَرْنَا وَقَرَأْنَا الْقُرْآنَ.', 'Прежде чем мы вылетели из аэропорта, самолёт задержался на два часа, но мы не рассердились, а проявили терпение и читали Коран.', 2),
    (v_les24, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'بَعْدَ أَنْ وَصَلْنَا إِلَى الْمَدِينَةِ صَلَّيْنَا فِي الْمَسْجِدِ النَّبَوِيِّ وَشَعَرْنَا بِسَكِينَةٍ عَظِيمَةٍ فِي قُلُوبِنَا.', 'После того как мы прибыли в Медину, мы помолились в Мечети Пророка ﷺ и почувствовали великое спокойствие в наших сердцах.', 3),
    (v_les24, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'هُنَاكَ تَعَارَفْنَا مَعَ إِخْوَةٍ مِنْ بِلَادٍ كَثِيرَةٍ وَتَحَدَّثْنَا مَعَهُمْ بِالْعَرَبِيَّةِ الْفُصْحَى.', 'Там мы познакомились с братьями из многих стран и общались с ними на литературном арабском языке.', 4),
    (v_les24, v_s_d1, v_yasir, 'narrator', NULL, 'm', 'عِنْدَ الرُّجُوعِ تَذَكَّرْتُ قَوْلَ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ.', 'На обратном пути я вспомнил слова Пророка ﷺ: если постигнет его радость — он благодарит, а если постигнет испытание — он проявляет терпение.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('صَبَرَ', 'он проявил терпение', 'сабара', 'verb', 'ص ب ر', 'صَبَرْنَا — «мы проявили терпение»', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('غَضِبَ', 'он рассердился', 'гадиба', 'verb', 'غ ض ب', 'مَا غَضِبْنَا — «мы не рассердились»', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('سَكِينَةٌ', 'спокойствие, умиротворение', 'сакиинатун', 'noun', 'س ك ن', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('سَرَّاءُ', 'радость, благополучие', 'сарраау', 'noun', 'س ر ر', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('ضَرَّاءُ', 'испытание, беда', 'дарраау', 'noun', 'ض ر ر', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تَذَكَّرَ', 'он вспомнил', 'тазаккара', 'verb', 'ذ ك ر', 'Порода V: تَذَكَّرْتُ (я вспомнил)', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('غَادَرَ', 'он покинул / вылетел из', 'гаадара', 'verb', 'غ د ر', 'Порода III: قَبْلَ أَنْ نُغَادِرَ', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('الْمَسْجِدُ النَّبَوِيُّ', 'Мечеть Пророка ﷺ (в Медине)', 'аль-масджиду-н-набавийю', 'phrase', 'س ج د', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les24, w1, true, 1), (v_les24, w2, true, 2), (v_les24, w3, true, 3), (v_les24, w4, true, 4),
    (v_les24, w5, true, 5), (v_les24, w6, true, 6), (v_les24, w7, true, 7), (v_les24, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'الْمُؤْمِنُ يَشْكُرُ عِنْدَ السَّرَّاءِ وَيَصْبِرُ عِنْدَ الضَّرَّاءِ.', 'Верующий благодарит в радости и проявляет терпение в испытании.', 1),
    (w3, 'شَعَرْنَا بِسَكِينَةٍ عَظِيمَةٍ فِي الْمَسْجِدِ.', 'Мы почувствовали великое спокойствие в мечети.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les24, v_s_gr,
    'Полная сводка Модуля 2.2: прошедшее время по всем лицам',
    'الْخُلَاصَةُ الشَّامِلَةُ لِلْفِعْلِ الْمَاضِي',
    'Вы полностью освоили арабский глагол прошедшего времени (**الْفِعْلُ الْمَاضِي**)! Теперь вы можете свободно рассказывать о любых событиях в прошлом, отрицать их с **مَا**, описывать состояния с **كَانَ / كَانَتْ** и связывать события союзами **قَبْلَ أَنْ** и **بَعْدَ أَنْ**.',
    '[{"caption":"Все 8 основных лиц прошедшего времени (глагол شَكَرَ — благодарить)","headers":["Местоимение","Окончание","Форма","Перевод"],"rows":[["أَنَا","ـْتُ","شَكَرْتُ","я поблагодарил(а)"],["نَحْنُ","ـْنَا","شَكَرْنَا","мы поблагодарили"],["أَنْتَ","ـْتَ","شَكَرْتَ","ты (м.р.) поблагодарил"],["أَنْتِ","ـْتِ","شَكَرْتِ","ты (ж.р.) поблагодарила"],["أَنْتُمْ","ـْتُمْ","شَكَرْتُمْ","вы поблагодарили"],["هُوَ","ـَ","شَكَرَ","он поблагодарил"],["هِيَ","ـَتْ","شَكَرَتْ","она поблагодарила"],["هُمْ","ـُوا","شَكَرُوا","они поблагодарили"]]}]'::jsonb,
    '[{"left":"إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ","right":"إِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ","note":"В условных предложениях с إِنْ («если») в арабском классически используется глагол прошедшего времени."}]'::jsonb,
    '[{"ar":"فَمَا غَضِبْنَا، بَلْ صَبَرْنَا وَقَرَأْنَا الْقُرْآنَ.","ru":"Мы не рассердились, а проявили терпение и читали Коран."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les24, v_s_ex, 'reading_comprehension', 'reading', '1. Прочитайте фрагмент и ответьте: что сделали отец и Ясир, когда самолёт задержался на два часа?', 'تَأَخَّرَتِ الطَّائِرَةُ سَاعَتَيْنِ، فَمَا غَضِبْنَا، بَلْ صَبَرْنَا وَقَرَأْنَا الْقُرْآنَ.',
     '{"passage_ru":"Самолёт задержался на два часа, но мы не рассердились, а проявили терпение и читали Коран.","options":["Проявили терпение и читали Коран","Вернулись домой","Рассердились и ушли","Поехали на поезде"],"correct":0}'::jsonb,
     'صَبَرْنَا وَقَرَأْنَا الْقُرْآنَ — «проявили терпение и читали Коран».', 1, 'published'),
    (v_les24, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Что означает пара слов «سَرَّاءُ / ضَرَّاءُ» из хадиса?', 'سَرَّاءُ / ضَرَّاءُ',
     '{"options":["радость / испытание","утро / вечер","вопрос / ответ","вход / выход"],"correct":0}'::jsonb,
     'سَرَّاءُ — радость/благополучие, ضَرَّاءُ — испытание/трудность.', 2, 'published'),
    (v_les24, v_s_ex, 'grammar_choice', 'grammar_vocab', '3. Какое окончание у глагола прошедшего времени для أَنْتُمْ («вы»)?', 'أَنْتُمْ ___ اللَّهَ',
     '{"options":["شَكَرْتُمْ","شَكَرْنَا","شَكَرُوا","شَكَرْتُ"],"correct":0}'::jsonb,
     'Для أَنْتُمْ («вы») используется окончание ـْتُمْ: شَكَرْتُمْ.', 3, 'published'),
    (v_les24, v_s_ex, 'translate_sentence', 'writing', '4. Переведите на арабский: «Мы не рассердились, а проявили терпение»', NULL,
     '{"accepted":["مَا غَضِبْنَا بَلْ صَبَرْنَا","ما غضبنا بل صبرنا"],"hint_words":["مَا","غَضِبْنَا","بَلْ","صَبَرْنَا"]}'::jsonb,
     'مَا غَضِبْنَا بَلْ صَبَرْنَا.', 4, 'published');

  -- Экзамен Главы 6 (Уровень 2)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000223',
    'chapter', v_l2, v_m22, v_c6,
    'Экзамен после Главы 6 (Уровень 2) · Путешествия, союзы قَبْلَ أَنْ / بَعْدَ أَنْ и уроки терпения',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';

  -- Итоговый экзамен Модуля 2.2
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000220',
    'module', v_l2, v_m22, NULL,
    'Итоговый экзамен Модуля 2.2 · Глагол прошедшего времени и рассказы о прошлом',
    '{"question_count": 18}'::jsonb, 25, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, status = 'published';
END $$;
