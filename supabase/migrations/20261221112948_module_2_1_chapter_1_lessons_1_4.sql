-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 2 · Начальный II · Модуль 2.1 · Глава 1 (Уроки 1–4)
-- «Утро мусульманина и первые глаголы настоящего времени (الْفِعْلُ الْمُضَارِعُ)»
-- • Публикация Уровня 2 (L2) и Модуля 2.1
-- • Урок 1: 1-е лицо (أَـ / نَـ) · Утреннее пробуждение и фаджр
-- • Урок 2: 2-е лицо (تَـ / تَـ...ـينَ) · Ты читаешь, ты пишешь
-- • Урок 3: 3-е лицо (يَـ / تَـ) и прямой объект с фатхой + сура «Аль-Исра» (17:78)
-- • Урок 4 (книжное чтение): «Утро в доме Ясира и Амины» + хадис аль-Бухари № 527 / Муслим № 85
-- • Экзамен Главы 1 (Уровень 2)
-- ============================================================================

UPDATE public.levels
SET status = 'published'
WHERE number = 2;

DO $$
DECLARE
  v_l2 integer;
  v_m21 integer;
  v_c1 integer;

  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  v_les1 integer;
  v_les2 integer;
  v_les3 integer;
  v_les4 integer;

  v_s_d1 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_isra78 uuid;
  v_src_salat uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer; w9 integer;
BEGIN
  SELECT id INTO v_l2 FROM public.levels WHERE number = 2;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  -- Модуль 2.1 Уровня 2
  INSERT INTO public.modules (level_id, number, title, title_ar, description, objectives, status, sort)
  VALUES (
    v_l2, 1,
    'Модуль 2.1 · Глагол настоящего времени и распорядок дня',
    'الْوَحْدَةُ الْأُولَى: الْفِعْلُ الْمُضَارِعُ وَنِظَامُ الْيَوْمِ',
    'Полное освоение глагола настоящего времени (الْفِعْلُ الْمُضَارِعُ): спряжение в единственном и множественном числе, прямое дополнение с фатхой, отрицание глагола с لَا, обозначение часов, дорога, цели действий с لِـ и связные книжные тексты.',
    '["Спрягать арабский глагол настоящего времени по всем лицам (أَنَا / نَحْنُ / أَنْتَ / أَنْتِ / هُوَ / هِيَ / أَنْتُمْ / هُمْ)", "Ставить прямое дополнение (الْمَفْعُولُ بِهِ) в винительный падеж с фатхой", "Отрицать действия глагола частицей لَا и отличать её от именного отрицания لَيْسَ", "Называть время по часам, описывать свой распорядок дня и дорогу на учёбу", "Выражать причину (لِأَنَّ) и цель действия (لِـ + мудари с фатхой)"]'::jsonb,
    'published', 1
  )
  ON CONFLICT (level_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    description = EXCLUDED.description,
    objectives = EXCLUDED.objectives,
    status = 'published',
    sort = 1
  RETURNING id INTO v_m21;

  -- Глава 1 Модуля 2.1
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m21, 1,
    'Глава 1 · Утро мусульманина и первые глаголы',
    'الْفَصْلُ الْأَوَّلُ: صَبَاحُ الْمُسْلِمِ وَالْفِعْلُ الْمُضَارِعُ',
    'Знакомство с глаголом настоящего времени: 1-е, 2-е и 3-е лицо ед. числа, прямой объект и распорядок утра',
    'published', 1
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 1
  RETURNING id INTO v_c1;

  -- Верифицированные исламские первоисточники (Shamela: Коран 17:78, Бухари № 527 / Муслим № 85)
  v_src_isra78 := '11111111-1111-4111-a111-000000000201'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ru, ayah_from, ayah_to,
    aqeedah_checked, verification_status, reviewer_notes
  ) VALUES (
    v_src_isra78, 'quran',
    'Коран · Сура 17 «Аль-Исра», аят 78',
    'أَقِمِ الصَّلَاةَ لِدُلُوكِ الشَّمْسِ إِلَى غَسَقِ اللَّيْلِ وَقُرْآنَ الْفَجْرِ إِنَّ قُرْآنَ الْفَجْرِ كَانَ مَشْهُودًا',
    'Совершай молитву с полудня до наступления ночного мрака и читай Коран на рассвете — поистине, рассветное чтение Корана засвидетельствовано [ангелами].',
    17, 'Аль-Исра', 78, 78,
    true, 'verified', 'Сверено по Shamela Mushaf Hafs (aya_id=2107).'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  v_src_salat := '11111111-1111-4111-a111-000000000202'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, bibliography_ref,
    aqeedah_checked, verification_status, reviewer_notes
  ) VALUES (
    v_src_salat, 'hadith',
    'Сахих аль-Бухари № 527 / Сахих Муслим № 85 · Молитва в своё время',
    'سَأَلْتُ النَّبِيَّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: أَيُّ الْعَمَلِ أَحَبُّ إِلَى اللَّهِ؟ قَالَ: الصَّلَاةُ عَلَى وَقْتِهَا.',
    'Ибн Мас‘уд (да будет доволен им Аллах) сказал: «Я спросил Пророка ﷺ: какое деяние наиболее любимо Аллахом? Он ответил: молитва, совершённая в установленное для неё время».',
    'Сахих аль-Бухари / Сахих Муслим', '527 / 85', 'sahih',
    'Shamela: صحيح البخاري (book_id=1681, page_id=884), صحيح مسلم (book_id=1727, page_id=215).',
    true, 'verified', 'Достоверный хадис (муттафакун алейхи). Сверено по Shamela.'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  -- ==========================================================================
  -- УРОК 1 (L2): Утреннее пробуждение и молитва фаджр (أَـ / نَـ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c1, 1,
    'Урок 1 · Утреннее пробуждение и фаджр (أَـ / نَـ)',
    'الدَّرْسُ الْأَوَّلُ: صَبَاحُ الْمُسْلِمِ',
    'standard',
    'Первые глаголы настоящего времени в 1-м лице: «я просыпаюсь, совершаю омовение, молюсь, читаю» (приставка أَـ) и «мы» (приставка نَـ).',
    18, 'published', 1
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les1;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les1;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les1;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les1;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les1;
  DELETE FROM public.exercises WHERE lesson_id = v_les1;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les1, 'dialog', 'Диалог · Моё утро до восхода солнца', 'الْحِوَارُ: صَبَاحِي قَبْلَ الشُّرُوقِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les1, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les1, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les1, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les1, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les1, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'أَنَا أَسْتَيْقِظُ مُبَكِّرًا قَبْلَ صَلَاةِ الْفَجْرِ.', 'Я просыпаюсь рано, до утренней молитвы фаджр.', 1),
    (v_les1, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'وَأَنَا أَسْتَيْقِظُ مُبَكِّرًا، أَتَوَضَّأُ بِمَاءٍ بَارِدٍ وَأُصَلِّي الْفَجْرَ فِي الْمَسْجِدِ.', 'И я просыпаюсь рано: совершаю омовение прохладной водой и совершаю фаджр в мечети.', 2),
    (v_les1, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'وَبَعْدَ الصَّلَاةِ أَقْرَأُ صَفْحَةً مِنَ الْقُرْآنِ الْكَرِيمِ.', 'А после молитвы я читаю страницу из Священного Корана.', 3),
    (v_les1, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'نَحْنُ نَتَنَاوَلُ الْفُطُورَ فِي الْبَيْتِ، ثُمَّ نَذْهَبُ إِلَى الْمَرْكَزِ.', 'Мы завтракаем дома, а затем идём в учебный центр.', 4),
    (v_les1, v_s_d1, v_mansur, 'c', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'مَا شَاءَ اللَّهُ! نَحْنُ نَبْدَأُ يَوْمَنَا بِذِكْرِ اللَّهِ وَطَلَبِ الْعِلْمِ.', 'Ма шаа Аллах! Мы начинаем наш день с поминания Аллаха и стремления к знанию.', 5),
    (v_les1, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'الْحَمْدُ لِلَّهِ، نَحْنُ نُحِبُّ هٰذَا النِّظَامَ الْجَمِيلَ.', 'Хвала Аллаху, нам нравится этот прекрасный распорядок.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَسْتَيْقِظُ', 'я просыпаюсь', 'астайкызу', 'verb', 'ي ق ظ', 'Глагол наст. вр. (1 л. ед. ч.), مَاضِي: اِسْتَيْقَظَ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَتَوَضَّأُ', 'я совершаю омовение (вуду)', 'атаваддау', 'verb', 'و ض أ', 'Глагол наст. вр. (1 л. ед. ч.), مَاضِي: تَوَضَّأَ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أُصَلِّي', 'я совершаю молитву (намаз)', 'усаллии', 'verb', 'ص ل و', 'Глагол наст. вр. (1 л. ед. ч.), مَاضِي: صَلَّى', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَقْرَأُ', 'я читаю', 'акрау', 'verb', 'ق ر أ', 'Глагол наст. вр. (1 л. ед. ч.), مَاضِي: قَرَأَ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَذْهَبُ', 'я иду / отправляюсь', 'азхабу', 'verb', 'ذ ه ب', 'Глагол наст. вр. с предлогом إِلَى, مَاضِي: ذَهَبَ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('نَبْدَأُ', 'мы начинаем', 'набдау', 'verb', 'ب د أ', 'Глагол наст. вр. (1 л. мн. ч. с приставкой نَـ)', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('مُبَكِّرًا', 'рано', 'мубаккиран', 'adj', 'ب ك ر', 'Обстоятельство времени в винительном падеже', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('نِظَامٌ', 'порядок, распорядок', 'низаамун', 'noun', 'أَنْظِمَةٌ', 'ن ظ م', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les1, w1, true, 1), (v_les1, w2, true, 2), (v_les1, w3, true, 3), (v_les1, w4, true, 4),
    (v_les1, w5, true, 5), (v_les1, w6, true, 6), (v_les1, w7, true, 7), (v_les1, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'أَسْتَيْقِظُ مُبَكِّرًا كُلَّ يَوْمٍ.', 'Я просыпаюсь рано каждый день.', 1),
    (w4, 'أَقْرَأُ صَفْحَةً مِنَ الْقُرْآنِ بَعْدَ الْفَجْرِ.', 'Я читаю страницу Корана после фаджра.', 1),
    (w5, 'نَذْهَبُ إِلَى الْمَسْجِدِ قَبْلَ الْأَذَانِ.', 'Мы идём в мечеть до азана.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les1, v_s_gr,
    'Глагол настоящего времени: 1-е лицо («я» أَـ и «мы» نَـ)',
    'الْفِعْلُ الْمُضَارِعُ: الْمُتَكَلِّمُ (أَنَا / نَحْنُ)',
    'Арабский глагол настоящего времени (**الْفِعْلُ الْمُضَارِعُ**) образуется с помощью специальной приставки лица в начале слова и окончания **дамма (`ـُ`)** в конце.

Для **1-го лица**:
- **أَنَا (я)** — глагол всегда начинается с хамзы **أَـ** (или **أُـ**): `أَقْرَأُ` (я читаю), `أَذْهَبُ` (я иду), `أُصَلِّي` (я молюсь).
- **نَحْنُ (мы)** — приставка **أَـ** просто меняется на **نَـ** (или **نُـ**): `نَقْرَأُ` (мы читаем), `نَذْهَبُ` (мы идём), `نُصَلِّي` (мы молимся).',
    '[{"caption":"Образование 1-го лица (أَنَا → نَحْنُ)","headers":["Значение","أَنَا (я)","نَحْنُ (мы)"],"rows":[["просыпаться","أَسْتَيْقِظُ","نَسْتَيْقِظُ"],["совершать омовение","أَتَوَضَّأُ","نَتَوَضَّأُ"],["молиться","أُصَلِّي","نُصَلِّي"],["читать","أَقْرَأُ","نَقْرَأُ"],["идти","أَذْهَبُ","نَذْهَبُ"],["начинать","أَبْدَأُ","نَبْدَأُ"]]}]'::jsonb,
    '[{"left":"أَنَا أَقْرَأُ الْقُرْآنَ","right":"نَحْنُ نَقْرَأُ الْقُرْآنَ","note":"Для перехода от «я» к «мы» достаточно заменить первую букву أَ на نَ."}]'::jsonb,
    '[{"ar":"أَسْتَيْقِظُ مُبَكِّرًا وَأُصَلِّي الْفَجْرَ.","ru":"Я просыпаюсь рано и совершаю фаджр."},{"ar":"نَحْنُ نَبْدَأُ يَوْمَنَا بِذِكْرِ اللَّهِ.","ru":"Мы начинаем наш день с поминания Аллаха."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les1, v_s_ex, 'ar2ru', 'grammar_vocab', '1. Как переводится глагол «أَسْتَيْقِظُ»?', 'أَسْتَيْقِظُ',
     '{"options":["я просыпаюсь","я сплю","я завтракаю","я учусь"],"correct":0}'::jsonb,
     'أَسْتَيْقِظُ — «я просыпаюсь» (корень ي ق ظ).', 1, 'published'),
    (v_les1, v_s_ex, 'ru2ar', 'grammar_vocab', '2. Выберите правильный перевод: «мы идём»', NULL,
     '{"options":["أَذْهَبُ","نَذْهَبُ","أَقْرَأُ","نَبْدَأُ"],"correct":1}'::jsonb,
     'Приставка نَـ указывает на 1-е лицо мн. числа («мы»): نَذْهَبُ.', 2, 'published'),
    (v_les1, v_s_ex, 'grammar_choice', 'grammar_vocab', '3. Дополните предложение: «نَحْنُ ___ الْفَجْرَ فِي الْمَسْجِدِ.» (мы совершаем фаджр)', 'نَحْنُ ___ الْفَجْرَ فِي الْمَسْجِدِ.',
     '{"options":["أُصَلِّي","نُصَلِّي","أَقْرَأُ","أَتَوَضَّأُ"],"correct":1}'::jsonb,
     'С местоимением نَحْنُ используется приставка نُـ: نُصَلِّي.', 3, 'published'),
    (v_les1, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'أَسْتَيْقِظُ مُبَكِّرًا قَبْلَ صَلَاةِ الْفَجْرِ.',
     '{"tts_text":"أَسْتَيْقِظُ مُبَكِّرًا قَبْلَ صَلَاةِ الْفَجْرِ.","options":["Я просыпаюсь рано до молитвы фаджр.","Мы идём в библиотеку вечером.","Я начинаю урок после обеда.","Мы завтракаем в мечети."],"correct":0}'::jsonb,
     'مُبَكِّرًا — «рано», قَبْلَ صَلَاةِ الْفَجْرِ — «до молитвы фаджр».', 4, 'published'),
    (v_les1, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Мы начинаем наш день с поминания Аллаха»', NULL,
     '{"target_tokens":["نَحْنُ","نَبْدَأُ","يَوْمَنَا","بِذِكْرِ","اللَّهِ"],"distractors":["أَقْرَأُ","مَسَاءً"]}'::jsonb,
     'نَحْنُ نَبْدَأُ يَوْمَنَا بِذِكْرِ اللَّهِ.', 5, 'published'),
    (v_les1, v_s_ex, 'matching', 'grammar_vocab', '6. Соедините глаголы с переводом:', NULL,
     '{"pairs":[{"left":"أَتَوَضَّأُ","right":"я совершаю омовение"},{"left":"أَقْرَأُ","right":"я читаю"},{"left":"نَذْهَبُ","right":"мы идём"},{"left":"نِظَامٌ","right":"распорядок"}]}'::jsonb,
     'Закрепите приставки أَـ («я») и نَـ («мы»).', 6, 'published');

  -- ==========================================================================
  -- УРОК 2 (L2): Ты читаешь, ты пишешь (2-е лицо: تَـ / تَـ...ـينَ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c1, 2,
    'Урок 2 · Ты читаешь, ты пишешь (تَـ / تَـ...ـينَ)',
    'الدَّرْسُ الثَّانِي: مَاذَا تَفْعَلُ؟ مَاذَا تَفْعَلِينَ؟',
    'standard',
    'Спряжение глагола настоящего времени во 2-м лице: обращение к мужчине (أَنْتَ تَكْتُبُ) и к женщине (أَنْتِ تَكْتُبِينَ).',
    18, 'published', 2
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les2;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les2;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les2;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les2;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les2;
  DELETE FROM public.exercises WHERE lesson_id = v_les2;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les2, 'dialog', 'Диалоги · Что ты делаешь утром?', 'الْحِوَارُ: مَاذَا تَفْعَلُ فِي الصَّبَاحِ؟', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les2, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les2, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les2, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les2, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les2, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'مَاذَا تَفْعَلُ بَعْدَ الْفَجْرِ يَا يَاسِرُ؟', 'Что ты делаешь после фаджра, Ясир?', 1),
    (v_les2, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'أَجْلِسُ فِي غُرْفَتِي، أَقْرَأُ الدَّرْسَ وَأَكْتُبُ الْوَاجِبَ.', 'Я сижу в своей комнате, читаю урок и пишу домашнее задание.', 2),
    (v_les2, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'هَلْ تَشْرَبُ الشَّايَ قَبْلَ الْخُرُوجِ؟', 'Ты пьёшь чай перед выходом?', 3),
    (v_les2, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'نَعَمْ، آكُلُ التَّمْرَ وَأَشْرَبُ الشَّايَ، ثُمَّ أَخْرُجُ إِلَى الْمَرْكَزِ.', 'Да, я ем финики и пью чай, а потом выхожу в центр.', 4),
    (v_les2, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'وَأَنْتِ يَا مَرْيَمُ، مَاذَا تَفْعَلِينَ فِي الصَّبَاحِ؟ هَلْ تَكْتُبِينَ الْكَلِمَاتِ الْجَدِيدَةَ؟', 'А ты, Марьям, что ты делаешь утром? Ты записываешь новые слова?', 5),
    (v_les2, v_s_d1, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ، أَكْتُبُ الْكَلِمَاتِ فِي الدَّفْتَرِ وَأُرَاجِعُ الدَّرْسَ.', 'Да, устаза, я записываю слова в тетрадь и повторяю урок.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تَفْعَلُ / تَفْعَلِينَ', 'ты делаешь (м.р. / ж.р.)', 'таф‘алю / таф‘алиина', 'verb', 'ف ع ل', '2-е лицо наст. вр., مَاضِي: فَعَلَ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تَكْتُبُ / تَكْتُبِينَ', 'ты пишешь (м.р. / ж.р.)', 'тактубу / тактубиина', 'verb', 'ك ت ب', '2-е лицо наст. вр., مَاضِي: كَتَبَ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَجْلِسُ', 'я сижу', 'аджлису', 'verb', 'ج ل س', '1-е лицо наст. вр., مَاضِي: جَلَسَ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('آكُلُ', 'я ем', 'аакулю', 'verb', 'أ ك ل', 'Долгий алиф-мадда (أَأْ ← آ), مَاضِي: أَكَلَ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَشْرَبُ', 'я пью', 'ашрабу', 'verb', 'ش ر ب', '1-е лицо наст. вр., مَاضِي: شَرِبَ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَخْرُجُ', 'я выхожу', 'ахруджу', 'verb', 'خ ر ج', 'С предлогом مِنْ (из) или إِلَى (куда)', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أُرَاجِعُ', 'я повторяю (урок)', 'урааджи‘у', 'verb', 'ر ج ع', 'Порода III: رَاجَعَ — يُرَاجِعُ', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('وَاجِبٌ', 'домашнее задание, обязанность', 'вааджибун', 'noun', 'وَاجِبَاتٌ', 'و ج ب', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les2, w1, true, 1), (v_les2, w2, true, 2), (v_les2, w3, true, 3), (v_les2, w4, true, 4),
    (v_les2, w5, true, 5), (v_les2, w6, true, 6), (v_les2, w7, true, 7), (v_les2, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w2, 'هَلْ تَكْتُبِينَ الْوَاجِبَ فِي الدَّفْتَرِ؟', 'Ты (ж.р.) пишешь домашнее задание в тетради?', 1),
    (w4, 'آكُلُ التَّمْرَ وَأَشْرَبُ اللَّبَنَ صَبَاحًا.', 'Утром я ем финики и пью молоко.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les2, v_s_gr,
    '2-е лицо глагола настоящего времени: أَنْتَ (تَـ...ُ) и أَنْتِ (تَـ...ِينَ)',
    'الْمُخَاطَبُ وَالْمُخَاطَبَةُ (أَنْتَ / أَنْتِ)',
    'Когда мы обращаемся к собеседнику на «ты», глагол начинается с приставки **تَـ**:
- К **мужчине (`أَنْتَ`)**: просто приставка **تَـ** и дамма в конце: `تَكْتُبُ` (ты пишешь), `تَقْرَأُ` (ты читаешь), `تَشْرَبُ` (ты пьёшь).
- К **женщине (`أَنْتِ`)**: приставка **تَـ** + окончание **ـِينَ**: `تَكْتُبِينَ` (ты пишешь), `تَقْرَئِينَ` (ты читаешь), `تَشْرَبِينَ` (ты пьёшь).',
    '[{"caption":"Спряжение глаголов во 2-м лице","headers":["Значение","أَنَا (я)","أَنْتَ (ты, м.р.)","أَنْتِ (ты, ж.р.)"],"rows":[["делать","أَفْعَلُ","تَفْعَلُ","تَفْعَلِينَ"],["писать","أَكْتُبُ","تَكْتُبُ","تَكْتُبِينَ"],["читать","أَقْرَأُ","تَقْرَأُ","تَقْرَئِينَ"],["пить","أَشْرَبُ","تَشْرَبُ","تَشْرَبِينَ"],["сидеть","أَجْلِسُ","تَجْلِسُ","تَجْلِسِينَ"]]}]'::jsonb,
    '[{"left":"مَاذَا تَفْعَلُ يَا يَاسِرُ؟","right":"مَاذَا تَفْعَلِينَ يَا مَرْيَمُ؟","note":"При обращении к женщине к глаголу всегда добавляется окончание ـِينَ."}]'::jsonb,
    '[{"ar":"هَلْ تَكْتُبُ الْوَاجِبَ يَا طَارِقُ؟","ru":"Ты пишешь домашнее задание, Тарик?"},{"ar":"هَلْ تَكْتُبِينَ الْكَلِمَاتِ يَا آمِنَةُ؟","ru":"Ты записываешь слова, Амина?"}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les2, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Как спросить у Марьям: «Что ты делаешь утром?»', 'مَاذَا ___ فِي الصَّبَاحِ يَا مَرْيَمُ؟',
     '{"options":["تَفْعَلُ","تَفْعَلِينَ","أَفْعَلُ","نَفْعَلُ"],"correct":1}'::jsonb,
     'Обращение к женщине (أَنْتِ): окончание ـِينَ → تَفْعَلِينَ.', 1, 'published'),
    (v_les2, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Что означает глагол «أُرَاجِعُ»?', 'أُرَاجِعُ',
     '{"options":["я повторяю (урок)","я выхожу","я ем","я сижу"],"correct":0}'::jsonb,
     'أُرَاجِعُ — «я повторяю (пройденный материал)».', 2, 'published'),
    (v_les2, v_s_ex, 'ru2ar', 'grammar_vocab', '3. Выберите верную форму: «ты (м.р.) пьёшь чай»', NULL,
     '{"options":["تَشْرَبُ الشَّايَ","تَشْرَبِينَ الشَّايَ","أَشْرَبُ الشَّايَ","نَشْرَبُ الشَّايَ"],"correct":0}'::jsonb,
     'أَنْتَ تَشْرَبُ الشَّايَ.', 3, 'published'),
    (v_les2, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте реплику и выберите точный перевод:', 'أَكْتُبُ الْكَلِمَاتِ فِي الدَّفْتَرِ وَأُرَاجِعُ الدَّرْسَ.',
     '{"tts_text":"أَكْتُبُ الْكَلِمَاتِ فِي الدَّفْتَرِ وَأُرَاجِعُ الدَّرْسَ.","options":["Я записываю слова в тетрадь и повторяю урок.","Я пью чай и выхожу на улицу.","Ты читаешь Коран в мечети.","Мы сидим в саду после обеда."],"correct":0}'::jsonb,
     'أَكْتُبُ الْكَلِمَاتِ — «записываю слова», أُرَاجِعُ الدَّرْسَ — «повторяю урок».', 4, 'published'),
    (v_les2, v_s_ex, 'build_sentence', 'writing', '5. Соберите вопрос: «Ты (ж.р.) пишешь домашнее задание?»', NULL,
     '{"target_tokens":["هَلْ","تَكْتُبِينَ","الْوَاجِبَ؟"],"distractors":["تَكْتُبُ","أَجْلِسُ"]}'::jsonb,
     'هَلْ تَكْتُبِينَ الْوَاجِبَ؟', 5, 'published'),
    (v_les2, v_s_ex, 'matching', 'grammar_vocab', '6. Соедините слова с переводом:', NULL,
     '{"pairs":[{"left":"آكُلُ","right":"я ем"},{"left":"أَشْرَبُ","right":"я пью"},{"left":"أَخْرُجُ","right":"я выхожу"},{"left":"وَاجِبٌ","right":"домашнее задание"}]}'::jsonb,
     'Обратите внимание на мадду в слове آكُلُ (я ем).', 6, 'published');

  -- ==========================================================================
  -- УРОК 3 (L2): Он работает, она учится (يَـ / تَـ) и прямой объект с фатхой + аят 17:78
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c1, 3,
    'Урок 3 · Он работает, она учится (يَـ / تَـ) и винительный падеж',
    'الدَّرْسُ الثَّالِثُ: هُوَ يَعْمَلُ وَهِيَ تَدْرُسُ',
    'standard',
    '3-е лицо глагола настоящего времени (هُوَ يَـ / هِيَ تَـ), прямой объект (الْمَفْعُولُ بِهِ) с фатхой и аят о рассветном чтении Корана (17:78).',
    20, 'published', 3
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les3;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les3;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les3;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les3;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les3;
  DELETE FROM public.exercises WHERE lesson_id = v_les3;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les3;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_isra78, v_les3, 'lesson', v_les3);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les3, 'dialog', 'Диалог · Кто чем занят в нашей семье', 'الْحِوَارُ: كُلُّ وَاحِدٍ فِي عَمَلِهِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les3, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les3, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les3, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les3, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les3, v_s_d1, v_amina, 'a', 'آمِنَةُ', 'f', 'أَبِي يَعْمَلُ فِي الْمُسْتَشْفَى، وَهُوَ يَخْرُجُ مِنَ الْبَيْتِ صَبَاحًا.', 'Мой отец работает в больнице, и он выходит из дома утром.', 1),
    (v_les3, v_s_d1, v_maryam, 'b', 'مَرْيَمُ', 'f', 'وَمَاذَا تَفْعَلُ وَالِدَتُكِ يَا آمِنَةُ؟', 'А что делает твоя мама, Амина?', 2),
    (v_les3, v_s_d1, v_amina, 'a', 'آمِنَةُ', 'f', 'أُمِّي تُعِدُّ الْفُطُورَ وَتُرَتِّبُ الْبَيْتَ، ثُمَّ تَقْرَأُ الْقُرْآنَ.', 'Моя мама готовит завтрак и прибирает дом, а затем читает Коран.', 3),
    (v_les3, v_s_d1, v_maryam, 'b', 'مَرْيَمُ', 'f', 'وَأَخُوكِ يَاسِرٌ؟ هَلْ يَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ كُلَّ يَوْمٍ؟', 'А твой брат Ясир? Он изучает арабский язык каждый день?', 4),
    (v_les3, v_s_d1, v_amina, 'a', 'آمِنَةُ', 'f', 'نَعَمْ، يَاسِرٌ يَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ وَيَفْتَحُ كِتَابَهُ بَعْدَ الْفَجْرِ.', 'Да, Ясир изучает арабский язык и открывает свою книгу после фаджра.', 5),
    (v_les3, v_s_d1, v_salma, 'c', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'بَارَكَ اللَّهُ فِي أُسْرَتِكِ! قِرَاءَةُ الْقُرْآنِ فِي الْفَجْرِ فِيهَا بَرَكَةٌ عَظِيمَةٌ.', 'Да благословит Аллах твою семью! В чтении Корана на рассвете — великая благодать.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَعْمَلُ', 'он работает / трудится', 'я‘малю', 'verb', 'ع م ل', '3 л. м.р., ж.р.: تَعْمَلُ, مَاضِي: عَمِلَ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَدْرُسُ', 'он учится / изучает', 'ядрусу', 'verb', 'د ر س', '3 л. м.р., ж.р.: تَدْرُسُ, مَاضِي: دَرَسَ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تُعِدُّ', 'она готовит (еду, урок)', 'ту‘идду', 'verb', 'ع د د', 'Порода IV: أَعَدَّ — يُعِدُّ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تُرَتِّبُ', 'она прибирает / приводит в порядок', 'тураттибу', 'verb', 'ر ت ب', 'Порода II: رَتَّبَ — يُرَتِّبُ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَفْتَحُ', 'он открывает', 'яфтаху', 'verb', 'ف ت ح', '3 л. м.р., ж.р.: تَفْتَحُ, مَاضِي: فَتَحَ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('مُسْتَشْفًى', 'больница', 'мусташфан', 'noun', 'مُسْتَشْفَيَاتٌ', 'ش ف ي', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('بَرَكَةٌ', 'благодать (баракат)', 'баракатун', 'noun', 'بَرَكَاتٌ', 'ب ر ك', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('عَظِيمٌ', 'великий', '‘азыймун', 'adj', 'ع ظ م', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les3, w1, true, 1), (v_les3, w2, true, 2), (v_les3, w3, true, 3), (v_les3, w4, true, 4),
    (v_les3, w5, true, 5), (v_les3, w6, true, 6), (v_les3, w7, true, 7), (v_les3, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'الْوَالِدُ يَعْمَلُ فِي الْمُسْتَشْفَى.', 'Отец работает в больнице.', 1),
    (w5, 'يَفْتَحُ الطَّالِبُ الْكِتَابَ وَيَقْرَأُ الدَّرْسَ.', 'Ученик открывает книгу и читает урок.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les3, v_s_gr,
    '3-е лицо глагола (هُوَ يَـ / هِيَ تَـ) и прямое дополнение (الْمَفْعُولُ بِهِ)',
    'الْغَائِبُ وَالْغَائِبَةُ وَالْمَفْعُولُ بِهِ',
    '1. **3-е лицо глагола настоящего времени:**
   - **هُوَ (он)** → приставка **يَـ** (или **يُـ**): `يَعْمَلُ`, `يَدْرُسُ`, `يَقْرَأُ`.
   - **هِيَ (она)** → приставка **تَـ** (или **تُـ**): `تَعْمَلُ`, `تَدْرُسُ`, `تَقْرَأُ`.

2. **Прямое дополнение (`الْمَفْعُولُ بِهِ`):**
   Предмет, на который переходит действие (отвечает на вопрос *«кого? что?»*), всегда стоит в **винительном падеже (النَّصْبُ)** с окончанием **фатха (`ـَ`)** (или **танвин-фатха `ـًا`** без артикля):
   - `يَقْرَأُ الطَّالِبُ` (**кто?** — дамма) `الْكِتَابَ` (**что?** — фатха).
   - `تُعِدُّ أُمِّي الْفُطُورَ` (Моя мама готовит завтрак).',
    '[{"caption":"Порядок падежей в глагольном предложении","headers":["Член предложения","Вопрос","Окончание","Пример"],"rows":[["Подлежащее (الْفَاعِلُ)","Кто делает?","Дамма (ـُ / ـٌ)","يَقْرَأُ الطَّالِبُ"],["Прямое дополнение (الْمَفْعُولُ بِهِ)","Что / Кого?","Фатха (ـَ / ـًا)","الْقُرْآنَ / كِتَابًا"]]}]'::jsonb,
    '[{"left":"يَاسِرٌ يَقْرَأُ الدَّرْسَ","right":"مَرْيَمُ تَقْرَأُ الدَّرْسَ","note":"Для «он» приставка يَـ, для «она» — تَـ; прямое дополнение الدَّرْسَ в обоих случаях оканчивается на фатху."}]'::jsonb,
    '[{"ar":"يَاسِرٌ يَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ.","ru":"Ясир изучает арабский язык."},{"ar":"أُمِّي تُعِدُّ الْفُطُورَ وَتُرَتِّبُ الْبَيْتَ.","ru":"Моя мама готовит завтрак и прибирает дом."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les3, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильное окончание прямого дополнения: «يَفْتَحُ يَاسِرٌ ___» (Ясир открывает книгу)', 'يَفْتَحُ يَاسِرٌ ___',
     '{"options":["الْكِتَابُ","الْكِتَابَ","الْكِتَابِ","كِتَابٍ"],"correct":1}'::jsonb,
     'Прямое дополнение (الْمَفْعُولُ بِهِ) ставится в винительный падеж с фатхой: الْكِتَابَ.', 1, 'published'),
    (v_les3, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Выберите форму 3-го лица ж.р.: «أُمِّي ___ الْبَيْتَ.» (Моя мама прибирает дом)', 'أُمِّي ___ الْبَيْتَ.',
     '{"options":["يُرَتِّبُ","تُرَتِّبُ","أُرَتِّبُ","نُرَتِّبُ"],"correct":1}'::jsonb,
     'Для «она» (هِيَ) используется приставка تَـ / تُـ: تُرَتِّبُ.', 2, 'published'),
    (v_les3, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Как переводится слово «الْمُسْتَشْفَى»?', 'الْمُسْتَشْفَى',
     '{"options":["больница","библиотека","рынок","мечеть"],"correct":0}'::jsonb,
     'الْمُسْتَشْفَى — «больница» (корень ش ف ي — исцеление).', 3, 'published'),
    (v_les3, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'أَبِي يَعْمَلُ فِي الْمُسْتَشْفَى وَيَخْرُجُ صَبَاحًا.',
     '{"tts_text":"أَبِي يَعْمَلُ فِي الْمُسْتَشْفَى وَيَخْرُجُ صَبَاحًا.","options":["Мой отец работает в больнице и выходит утром.","Моя мама учится в центре вечером.","Ясир открывает окно и пьёт чай.","Тарик завтракает дома с братом."],"correct":0}'::jsonb,
     'يَعْمَلُ فِي الْمُسْتَشْفَى — «работает в больнице».', 4, 'published'),
    (v_les3, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Моя мама готовит завтрак и читает Коран»', NULL,
     '{"target_tokens":["أُمِّي","تُعِدُّ","الْفُطُورَ","وَتَقْرَأُ","الْقُرْآنَ"],"distractors":["يُعِدُّ","يَقْرَأُ"]}'::jsonb,
     'أُمِّي تُعِدُّ الْفُطُورَ وَتَقْرَأُ الْقُرْآنَ.', 5, 'published'),
    (v_les3, v_s_ex, 'matching', 'grammar_vocab', '6. Соедините глаголы с переводом:', NULL,
     '{"pairs":[{"left":"يَعْمَلُ","right":"он работает"},{"left":"يَدْرُسُ","right":"он изучает"},{"left":"تُعِدُّ","right":"она готовит"},{"left":"يَفْتَحُ","right":"он открывает"}]}'::jsonb,
     'Запомните 3-е лицо мужского (يَـ) и женского (تَـ) рода.', 6, 'published');

  -- ==========================================================================
  -- УРОК 4 (L2, READING): Книжный текст «Утро в доме Ясира и Амины» + хадис Бухари № 527
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c1, 4,
    'Урок 4 · Чтение: Утро в доме Ясира и Амины',
    'الدَّرْسُ الرَّابِعُ: صَبَاحٌ فِي بَيْتِ يَاسِرٍ وَآمِنَةَ',
    'reading',
    'Связный книжный текст на все 6 форм настоящего времени ед. и мн. ч. (أَنَا / نَحْنُ / أَنْتَ / أَنْتِ / هُوَ / هِيَ) + достоверный хадис о молитве в своё время.',
    20, 'published', 4
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les4;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les4;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les4;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les4;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les4;
  DELETE FROM public.exercises WHERE lesson_id = v_les4;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les4;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_salat, v_les4, 'lesson', v_les4);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les4, 'text', 'Текст для чтения · Утро в благословенном доме', 'قِرَاءَةٌ: صَبَاحٌ فِي بَيْتٍ مُبَارَكٍ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les4, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les4, 'grammar', 'Сводная таблица Главы 1', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les4, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les4, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les4, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'فِي كُلِّ صَبَاحٍ تَسْتَيْقِظُ أُسْرَةُ يَاسِرٍ قَبْلَ صَلَاةِ الْفَجْرِ.', 'Каждое утро семья Ясира просыпается до утренней молитвы фаджр.', 1),
    (v_les4, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'يَتَوَضَّأُ الْأَبُ وَيَاسِرٌ وَيَذْهَبَانِ إِلَى الْمَسْجِدِ الْقَرِيبِ.', 'Отец и Ясир совершают омовение и идут в ближайшую мечеть.', 2),
    (v_les4, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'وَتُصَلِّي الْأُمُّ وَآمِنَةُ فِي الْبَيْتِ، ثُمَّ تَقْرَأُ آمِنَةُ صَفْحَةً مِنَ الْقُرْآنِ.', 'А мама и Амина молятся дома, затем Амина читает страницу Корана.', 3),
    (v_les4, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'بَعْدَ ذٰلِكَ تُعِدُّ الْأُمُّ الْفُطُورَ الطَّيِّبَ: التَّمْرَ وَالْخُبْزَ وَالْعَسَلَ وَالشَّايَ.', 'После этого мама готовит вкусный завтрак: финики, хлеб, мёд и чай.', 4),
    (v_les4, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'تَجْلِسُ الْأُسْرَةُ حَوْلَ الْمَائِدَةِ وَتَقُولُ: بِسْمِ اللَّهِ.', 'Семья садится за стол и произносит: «С именем Аллаха».', 5),
    (v_les4, v_s_d1, v_mansur, 'narrator', 'الرَّاوِي', 'm', 'يَخْرُجُ الْأَبُ إِلَى عَمَلِهِ فِي الْمُسْتَشْفَى، وَيَذْهَبُ يَاسِرٌ وَآمِنَةُ إِلَى الدَّرْسِ بِنَشَاطٍ.', 'Отец выходит на работу в больницу, а Ясир и Амина бодро отправляются на учёбу.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('يَقُولُ / تَقُولُ', 'он говорит / она говорит', 'якуулю / такуулю', 'verb', 'ق و ل', 'Пустой глагол: قَالَ — يَقُولُ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('حَوْلَ', 'вокруг', 'хавля', 'preposition', 'ح و ل', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('نَشَاطٌ', 'бодрость, активность', 'нашаатун', 'noun', 'ن ش ط', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('مُبَارَكٌ', 'благословенный', 'мубааракун', 'adj', 'ب ر ك', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('عَمَلٌ', 'работа, дело, деяние', '‘амалюн', 'noun', 'أَعْمَالٌ', 'ع م ل', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('كُلَّ يَوْمٍ', 'каждый день', 'кулля явмин', 'phrase', 'ك ل ل', 'published') RETURNING id INTO w6;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les4, w1, true, 1), (v_les4, w2, true, 2), (v_les4, w3, true, 3),
    (v_les4, w4, true, 4), (v_les4, w5, true, 5), (v_les4, w6, true, 6);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'نَقُولُ «بِسْمِ اللَّهِ» قَبْلَ الطَّعَامِ.', 'Мы говорим «Бисмиллях» перед едой.', 1),
    (w5, 'أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ الصَّلَاةُ عَلَى وَقْتِهَا.', 'Самое любимое дело перед Аллахом — молитва в своё время.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les4, v_s_gr,
    'Сводная таблица 6 базовых форм глагола настоящего времени (Глава 1)',
    'خُلَاصَةُ تَصْرِيفِ الْمُضَارِعِ',
    'В Главе 1 вы освоили **6 главных форм настоящего времени**, с помощью которых уже можно рассказывать о своём дне и о делах семьи. Запомните 4 приставки настоящего времени — они складываются в слово **أَنَيْتُ** (`أَ / نَ / يَ / تَ`).',
    '[{"caption":"6 базовых форм глагола كَتَبَ (писать) и قَرَأَ (читать)","headers":["Местоимение","Приставка / окончание","كَتَبَ (писать)","قَرَأَ (читать)"],"rows":[["أَنَا (я)","أَـ ... ـُ","أَكْتُبُ","أَقْرَأُ"],["نَحْنُ (мы)","نَـ ... ـُ","نَكْتُبُ","نَقْرَأُ"],["أَنْتَ (ты, м.р.)","تَـ ... ـُ","تَكْتُبُ","تَقْرَأُ"],["أَنْتِ (ты, ж.р.)","تَـ ... ـِينَ","تَكْتُبِينَ","تَقْرَئِينَ"],["هُوَ (он)","يَـ ... ـُ","يَكْتُبُ","يَقْرَأُ"],["هِيَ (она)","تَـ ... ـُ","تَكْتُبُ","تَقْرَأُ"]]}]'::jsonb,
    '[{"left":"تَجْلِسُ الْأُسْرَةُ حَوْلَ الْمَائِدَةِ","right":"الْأُسْرَةُ تَجْلِسُ حَوْلَ الْمَائِدَةِ","note":"В арабском языке глагол часто ставится на первое место перед подлежащим (глагольное предложение)."}]'::jsonb,
    '[{"ar":"تَسْتَيْقِظُ أُسْرَةُ يَاسِرٍ قَبْلَ الْفَجْرِ.","ru":"Семья Ясира просыпается до фаджра."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les4, v_s_ex, 'reading_comprehension', 'reading', '1. Прочитайте фрагмент и ответьте: куда идут отец и Ясир после омовения?', 'يَتَوَضَّأُ الْأَبُ وَيَاسِرٌ وَيَذْهَبَانِ إِلَى الْمَسْجِدِ الْقَرِيبِ.',
     '{"passage_ru":"Отец и Ясир совершают омовение и идут в ближайшую мечеть.","options":["В ближайшую мечеть","На рынок","В больницу","В сад"],"correct":0}'::jsonb,
     'إِلَى الْمَسْجِدِ الْقَرِيبِ — «в ближайшую мечеть».', 1, 'published'),
    (v_les4, v_s_ex, 'reading_comprehension', 'reading', '2. Что произносит семья, садясь за стол?', 'تَجْلِسُ الْأُسْرَةُ حَوْلَ الْمَائِدَةِ وَتَقُولُ: بِسْمِ اللَّهِ.',
     '{"passage_ru":"Семья садится за стол и произносит: Бисмиллях.","options":["بِسْمِ اللَّهِ","مَرْحَبًا","إِلَى اللِّقَاءِ","عَفْوًا"],"correct":0}'::jsonb,
     'Перед трапезой мусульманин произносит بِسْمِ اللَّهِ.', 2, 'published'),
    (v_les4, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает слово «بِنَشَاطٍ»?', 'بِنَشَاطٍ',
     '{"options":["бодро, активно","медленно","поздно","тихо"],"correct":0}'::jsonb,
     'نَشَاطٌ — «бодрость, активность», بِنَشَاطٍ — «бодро».', 3, 'published'),
    (v_les4, v_s_ex, 'grammar_choice', 'grammar_vocab', '4. Какое множественное число у слова «عَمَلٌ» (дело, деяние)?', 'عَمَلٌ',
     '{"options":["أَعْمَالٌ","عُلُومٌ","أَقْلَامٌ","أَيَّامٌ"],"correct":0}'::jsonb,
     'عَمَلٌ → мн. ч. أَعْمَالٌ (как в хадисе أَحَبُّ الْأَعْمَالِ).', 4, 'published'),
    (v_les4, v_s_ex, 'translate_sentence', 'writing', '5. Переведите на арабский: «Я читаю Коран каждый день»', NULL,
     '{"accepted":["أَقْرَأُ الْقُرْآنَ كُلَّ يَوْمٍ","أنا أقرأ القرآن كل يوم","اقرأ القران كل يوم"],"hint_words":["أَقْرَأُ","الْقُرْآنَ","كُلَّ","يَوْمٍ"]}'::jsonb,
     'أَقْرَأُ الْقُرْآنَ كُلَّ يَوْمٍ.', 5, 'published');

  -- Экзамен Главы 1 (Уровень 2)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000211',
    'chapter', v_l2, v_m21, v_c1,
    'Экзамен после Главы 1 (Уровень 2) · Утро мусульманина и глагол настоящего времени',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';
END $$;
