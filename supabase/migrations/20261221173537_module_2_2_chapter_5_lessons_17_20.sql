-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 2 (Начальный II) · Модуль 2.2
-- Глава 5 (Уроки 17–20): «Множественное число прошедшего времени, отрицание مَا и كَانَ»
--   • Урок 17: Мн. число прошедшего времени: نَحْنُ ـنَا / أَنْتُمْ ـتُمْ / هُمْ ـُوا
--   • Урок 18: Отрицание прошедшего времени частицей مَا (مَا ذَهَبْتُ / مَا نَسِينَا)
--   • Урок 19: Глагол-связка كَانَ / كَانَتْ / كُنْتُ + хадис аль-Бухари № 1 (إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ)
--   • Урок 20 (Книжное чтение): «Благословенная встреча в мечети» + Коран 110:1–3 (сура «Ан-Наср»)
--   • Экзамен после Главы 5 (Уровень 2)
-- ============================================================================

DO $$
DECLARE
  v_l2 integer;
  v_m22 integer;
  v_c5 integer;

  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  v_les17 integer;
  v_les18 integer;
  v_les19 integer;
  v_les20 integer;

  v_s_d1 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_niyyat uuid;
  v_src_nasr uuid;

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

  -- Глава 5 Модуля 2.2
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m22, 2,
    'Глава 5 · Множественное число, отрицание مَا и глагол كَانَ',
    'الْفَصْلُ الْخَامِسُ: الْجَمْعُ وَالنَّفْيُ بِـ «مَا» وَفِعْلُ «كَانَ»',
    'Совместные события в прошлом (نَحْنُ / أَنْتُمْ / هُمْ), отрицание прошлого с مَا и прошедшее время именного предложения с كَانَ',
    'published', 5
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 5
  RETURNING id INTO v_c5;

  -- Верифицированные исламские первоисточники (Shamela: аль-Бухари № 1, Коран 110:1–3)
  v_src_niyyat := '11111111-1111-4111-a111-000000000209'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, bibliography_ref,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_niyyat, 'hadith',
    'Сахих аль-Бухари № 1 / Сахих Муслим № 1907 · Дела оцениваются по намерениям',
    'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى.',
    'Посланник Аллаха ﷺ сказал: «Поистине, дела [оцениваются] лишь по намерениям, и поистине каждому человеку достанется лишь то, что он намеревался [обрести]».',
    'Сахих аль-Бухари / Сахих Муслим', '1 / 1907', 'sahih',
    'Shamela: صحيح البخاري — ط السلطانية (book_id=1681, page_id=10).',
    'shamela', 'book_id=1681, page_id=10',
    true, 'verified', now(), 'Достоверный хадис (муттафакун алейхи). Сверено по Shamela.'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  v_src_nasr := '11111111-1111-4111-a111-000000000210'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_nasr, 'quran',
    'Коран · Сура 110 «Ан-Наср», аяты 1–3',
    'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ ۝ وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا ۝ فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا',
    'Когда придёт помощь Аллаха и победа, и ты увидишь, как люди толпами входят в религию Аллаха, то прославляй хвалой Господа твоего и проси у Него прощения — поистине, Он принимающий покаяние.',
    110, 'النصر', 'Ан-Наср (Помощь)', 1, 3,
    'shamela', 'quran:110:1-3 (aya_ids=6214-6216)',
    true, 'verified', now(), 'Сверено по Shamela Mushaf Hafs (aya_ids=6214, 6215, 6216).'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  -- ==========================================================================
  -- УРОК 17 (L2): Мы сделали, вы сделали, они сделали (ـنَا / ـتُمْ / ـُوا)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c5, 1,
    'Урок 17 · Мн. число прошедшего времени: نَحْنُ (ـنَا), أَنْتُمْ (ـتُمْ), هُمْ (ـُوا)',
    'الدَّرْسُ السَّابِعَ عَشَرَ: ذَهَبْنَا وَذَهَبْتُمْ وَذَهَبُوا',
    'standard',
    'Спряжение глагола прошедшего времени во множественном числе: «мы» (ـنَا), «вы» (ـتُمْ) и «они» (ـُوا с немым алифом-разделителем).',
    18, 'published', 17
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les17;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les17;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les17;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les17;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les17;
  DELETE FROM public.exercises WHERE lesson_id = v_les17;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les17, 'dialog', 'Диалог · Поездка группы в мечеть и библиотеку', 'الْحِوَارُ: رِحْلَةُ الطُّلَّابِ أَمْسِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les17, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les17, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les17, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les17, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les17, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَيْنَ ذَهَبْتُمْ يَوْمَ الْعُطْلَةِ يَا طُلَّابُ؟', 'Куда вы ездили в выходной день, ученики?', 1),
    (v_les17, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'ذَهَبْنَا مَعًا إِلَى الْمَسْجِدِ الْجَامِعِ وَصَلَّيْنَا الظُّهْرَ هُنَاكَ.', 'Мы поехали вместе в соборную мечеть и совершили там молитву зухр.', 2),
    (v_les17, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'بَعْدَ الصَّلَاةِ دَخَلْنَا مَكْتَبَةَ الْمَسْجِدِ وَقَرَأْنَا قِصَصًا نَافِعَةً.', 'После молитвы мы зашли в библиотеку мечети и читали полезные рассказы.', 3),
    (v_les17, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'وَمَاذَا فَعَلَ الطُّلَّابُ الْجُدُدُ؟ هَلْ شَارَكُوا مَعَكُمْ؟', 'А что делали новые ученики? Они участвовали вместе с вами?', 4),
    (v_les17, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'نَعَمْ، حَضَرُوا مُبَكِّرِينَ، جَلَسُوا مَعَنَا وَكَتَبُوا فَوَائِدَ كَثِيرَةً.', 'Да, они пришли рано, сидели с нами и записали много полезных заметок.', 5),
    (v_les17, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'مَا شَاءَ اللَّهُ! أَحْسَنْتُمْ جَمِيعًا، بَارَكَ اللَّهُ فِي أَوْقَاتِكُمْ.', 'Ма шаа Аллах! Вы все молодцы, да благословит Аллах ваше время.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('ذَهَبْنَا', 'мы пошли / поехали', 'захабнаа', 'verb', 'ذ ه ب', '1 л. мн. ч. прошедшего времени (ـنَا)', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('ذَهَبْتُمْ', 'вы пошли / поехали', 'захабтум', 'verb', 'ذ ه ب', '2 л. мн. ч. м.р. (ـتُمْ)', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('حَضَرُوا', 'они пришли / присутствовали', 'хадаруу', 'verb', 'ح ض ر', '3 л. мн. ч. м.р. (ـُوا, алиф на конце не читается)', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('دَخَلْنَا', 'мы вошли', 'дахалнаа', 'verb', 'د خ ل', 'От основы دَخَلَ (он вошёл)', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('شَارَكُوا', 'они участвовали', 'шааракуу', 'verb', 'ش ر ك', 'Порода III: شَارَكَ — يُشَارِكُ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('عُطْلَةٌ', 'выходной день, каникулы', '‘утлятун', 'noun', 'عُطَلٌ', 'ع ط ل', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('رِحْلَةٌ', 'поездка, путешествие', 'рихлятун', 'noun', 'رِحْلَاتٌ', 'ر ح ل', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('قِصَّةٌ', 'рассказ, история', 'кыссатун', 'noun', 'قِصَصٌ', 'ق ص ص', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les17, w1, true, 1), (v_les17, w2, true, 2), (v_les17, w3, true, 3), (v_les17, w4, true, 4),
    (v_les17, w5, true, 5), (v_les17, w6, true, 6), (v_les17, w7, true, 7), (v_les17, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'ذَهَبْنَا فِي رِحْلَةٍ جَمِيلَةٍ يَوْمَ الْعُطْلَةِ.', 'В выходной мы отправились в прекрасную поездку.', 1),
    (w3, 'الطُّلَّابُ حَضَرُوا الدَّرْسَ وَكَتَبُوا الْفَوَائِدَ.', 'Ученики пришли на урок и записали полезные заметки.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les17, v_s_gr,
    'Множественное число прошедшего времени: ـنَا / ـتُمْ / ـُوا',
    'الْفِعْلُ الْمَاضِي فِي الْجَمْعِ',
    'Для множественного числа к основе прошедшего времени добавляются три чётких окончания:\n- **نَحْنُ (мы)** → **ـْنَا**: `كَتَبْنَا` (мы написали), `ذَهَبْنَا` (мы пошли).\n- **أَنْتُمْ (вы)** → **ـْتُمْ**: `كَتَبْتُمْ` (вы написали), `ذَهَبْتُمْ` (вы пошли).\n- **هُمْ (они)** → **ـُوا** (долгий «уу» + немой защитный алиф на письме): `كَتَبُوا` (они написали), `حَضَرُوا` (они пришли).',
    '[{"caption":"Полная таблица прошедшего времени (мн. число)","headers":["Местоимение","Окончание","كَتَبَ (писать)","دَخَلَ (войти)","جَلَسَ (сесть)"],"rows":[["نَحْنُ (мы)","ـْنَا","كَتَبْنَا","دَخَلْنَا","جَلَسْنَا"],["أَنْتُمْ (вы)","ـْتُمْ","كَتَبْتُمْ","دَخَلْتُمْ","جَلَسْتُمْ"],["هُمْ (они)","ـُوا","كَتَبُوا","دَخَلُوا","جَلَسُوا"]]}]'::jsonb,
    '[{"left":"ذَهَبْنَا إِلَى الْمَسْجِدِ (мы пошли)","right":"ذَهَبُوا إِلَى الْمَسْجِدِ (они пошли)","note":"В окончании ـُوا буква ا (алиф аль-фарика) пишется всегда, но никогда не произносится."}]'::jsonb,
    '[{"ar":"دَخَلْنَا الْمَكْتَبَةَ وَقَرَأْنَا قِصَصًا نَافِعَةً.","ru":"Мы вошли в библиотеку и читали полезные рассказы."},{"ar":"هَلْ شَارَكْتُمْ فِي الدَّرْسِ أَمْسِ؟","ru":"Вы участвовали вчера в уроке?"}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les17, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите форму для «мы вошли»: «نَحْنُ ___ الْمَكْتَبَةَ.»', 'نَحْنُ ___ الْمَكْتَبَةَ.',
     '{"options":["دَخَلْتُمْ","دَخَلْنَا","دَخَلُوا","دَخَلْتُ"],"correct":1}'::jsonb,
     'С местоимением نَحْنُ используется окончание ـنَا: دَخَلْنَا.', 1, 'published'),
    (v_les17, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Выберите форму для «они пришли»: «الطُّلَّابُ ___ مُبَكِّرِينَ.»', 'الطُّلَّابُ ___ مُبَكِّرِينَ.',
     '{"options":["حَضَرَ","حَضَرْنَا","حَضَرُوا","حَضَرْتُمْ"],"correct":2}'::jsonb,
     'Для هُمْ (они) добавляется окончание ـُوا: حَضَرُوا.', 2, 'published'),
    (v_les17, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Как переводится слово «قِصَصٌ» (ед. ч. قِصَّةٌ)?', 'قِصَصٌ',
     '{"options":["рассказы, истории","выходные дни","поездки","тетради"],"correct":0}'::jsonb,
     'قِصَّةٌ (рассказ) → мн. ч. قِصَصٌ.', 3, 'published'),
    (v_les17, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'ذَهَبْنَا مَعًا إِلَى الْمَسْجِدِ الْجَامِعِ وَصَلَّيْنَا الظُّهْرَ هُنَاكَ.',
     '{"tts_text":"ذَهَبْنَا مَعًا إِلَى الْمَسْجِدِ الْجَامِعِ وَصَلَّيْنَا الظُّهْرَ هُنَاكَ.","options":["Мы поехали вместе в соборную мечеть и совершили там зухр.","Они пришли рано и записали много заметок.","Вы ездили в библиотеку в выходной день.","Мы вернулись домой перед молитвой магриб."],"correct":0}'::jsonb,
     'ذَهَبْنَا — мы поехали, صَلَّيْنَا — мы совершили молитву.', 4, 'published'),
    (v_les17, v_s_ex, 'build_sentence', 'writing', '5. Соберите вопрос: «Куда вы ездили в выходной день?»', NULL,
     '{"target_tokens":["أَيْنَ","ذَهَبْتُمْ","يَوْمَ","الْعُطْلَةِ؟"],"distractors":["ذَهَبْنَا","ذَهَبُوا"]}'::jsonb,
     'أَيْنَ ذَهَبْتُمْ يَوْمَ الْعُطْلَةِ؟', 5, 'published');

  -- ==========================================================================
  -- УРОК 18 (L2): Отрицание прошедшего времени с частицей مَا
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c5, 2,
    'Урок 18 · Отрицание прошедшего времени с مَا (مَا ذَهَبْتُ / مَا نَسِينَا)',
    'الدَّرْسُ الثَّامِنَ عَشَرَ: النَّفْيُ بِـ «مَا» فِي الْمَاضِي',
    'standard',
    'Как сказать «я не ходил, мы не забыли, он не опоздал» с частицей مَا, и чёткое сравнение трёх отрицаний арабского языка: لَيْسَ (имя), لَا (настоящее), مَا (прошедшее).',
    18, 'published', 18
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les18;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les18;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les18;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les18;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les18;
  DELETE FROM public.exercises WHERE lesson_id = v_les18;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les18, 'dialog', 'Диалог · Почему ты не пришёл вчера?', 'الْحِوَارُ: لِمَاذَا مَا حَضَرْتِ أَمْسِ؟', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les18, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les18, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les18, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les18, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les18, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'لِمَاذَا مَا حَضَرْتِ الدَّرْسَ أَمْسِ يَا آمِنَةُ؟', 'Почему ты не пришла вчера на урок, Амина?', 1),
    (v_les18, v_s_d1, v_amina, 'b', 'آمِنَةُ', 'f', 'عَفْوًا يَا أُسْتَاذَةُ، شَعَرْتُ بِتَعَبٍ قَلِيلٍ فَمَا خَرَجْتُ مِنَ الْبَيْتِ.', 'Простите, устаза, я почувствовала лёгкую усталость и не вышла из дома.', 2),
    (v_les18, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'شَفَاكِ اللَّهُ وَعَافَاكِ! هَلْ فَاتَكِ الدَّرْسُ كُلُّهُ؟', 'Да исцелит тебя Аллах и дарует благополучие! Ты пропустила весь урок?', 3),
    (v_les18, v_s_d1, v_amina, 'b', 'آمِنَةُ', 'f', 'مَا نَسِيتُ الدَّرْسَ يَا أُسْتَاذَةُ، بَلْ سَمِعْتُ التَّسْجِيلَ وَكَتَبْتُ الْوَاجِبَ.', 'Я не забыла урок, устаза: наоборот, я прослушала запись и написала домашнее задание.', 4),
    (v_les18, v_s_d1, v_maryam, 'c', 'مَرْيَمُ', 'f', 'أَرْسَلْتُ لَهَا صُورَةَ الدَّفْتَرِ أَمْسِ، فَمَا تَأَخَّرَتْ عَنِ الْمَجْمُوعَةِ.', 'Вчера я отправила ей фото тетради, поэтому она не отстала от группы.', 5),
    (v_les18, v_s_d1, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'جَزَاكِ اللَّهُ خَيْرًا يَا مَرْيَمُ! التَّعَاوُنُ بَيْنَ الطَّالِبَاتِ أَمْرٌ جَمِيلٌ.', 'Да воздаст тебе Аллах благом, Марьям! Взаимопомощь между ученицами — прекрасное дело.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('مَا', 'не (перед глаголом прошедшего времени)', 'маа', 'particle', NULL, 'Не изменяет огласовку глагола: مَا ذَهَبْتُ', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('شَعَرَ بِـ', 'он почувствовал (что-то)', 'ша‘ара би', 'verb', 'ش ع ر', 'Употребляется с предлогом بِـ: شَعَرْتُ بِتَعَبٍ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('تَعَبٌ', 'усталость', 'та‘абун', 'noun', 'ت ع ب', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('أَرْسَلَ', 'он отправил / послал', 'арсаля', 'verb', 'ر س ل', 'Порода IV: أَرْسَلَ — يُرْسِلُ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('تَأَخَّرَ عَنْ', 'он опоздал / отстал от', 'тааххара ‘ан', 'verb', 'أ خ ر', 'Порода V, с предлогом عَنْ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('تَعَاوُنٌ', 'взаимопомощь, сотрудничество', 'та‘аавунун', 'noun', 'ع و ن', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('مَجْمُوعَةٌ', 'группа (учебная)', 'маджмуу‘атун', 'noun', 'مَجْمُوعَاتٌ', 'ج م ع', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('بَلْ', 'наоборот, напротив, а', 'баль', 'particle', NULL, 'Союз уточнения после отрицания', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les18, w1, true, 1), (v_les18, w2, true, 2), (v_les18, w3, true, 3), (v_les18, w4, true, 4),
    (v_les18, w5, true, 5), (v_les18, w6, true, 6), (v_les18, w7, true, 7), (v_les18, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'مَا نَسِيتُ الْوَاجِبَ، بَلْ كَتَبْتُهُ كُلَّهُ.', 'Я не забыл задание, напротив — я написал его полностью.', 1),
    (w4, 'أَرْسَلْتُ الرِّسَالَةَ إِلَى أُسْتَاذِي أَمْسِ.', 'Вчера я отправил сообщение своему устазу.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les18, v_s_gr,
    'Три главных отрицания арабского языка: لَيْسَ / لَا / مَا',
    'أَدَوَاتُ النَّفْيِ: لَيْسَ / لَا / مَا',
    'Чтобы отрицать глагол **прошедшего времени**, достаточно поставить перед ним частицу **مَا** — сам глагол при этом никак не меняется:\n- `حَضَرْتُ` (я пришёл) → `مَا حَضَرْتُ` (я не пришёл).\n- `خَرَجَتْ` (она вышла) → `مَا خَرَجَتْ` (она не вышла).\n- `نَسِينَا` (мы забыли) → `مَا نَسِينَا` (мы не забыли).',
    '[{"caption":"Сводная таблица отрицаний","headers":["Конструкция","Частица","Пример","Перевод"],"rows":[["Именное предложение","لَيْسَ / لَيْسَتْ","لَيْسَ الدَّرْسُ صَعْبًا","Урок не трудный"],["Глагол настоящего времени","لَا","لَا أَتَأَخَّرُ عَنِ الدَّرْسِ","Я не опаздываю на урок"],["Глагол прошедшего времени","مَا","مَا تَأَخَّرْتُ أَمْسِ","Вчера я не опоздал"]]}]'::jsonb,
    '[{"left":"لَا أَخْرُجُ الْآنَ (не выхожу сейчас)","right":"مَا خَرَجْتُ أَمْسِ (не выходил вчера)","note":"Для настоящего времени — لَا, для прошедшего — مَا."}]'::jsonb,
    '[{"ar":"مَا خَرَجْتُ مِنَ الْبَيْتِ أَمْسِ.","ru":"Вчера я не выходил из дома."},{"ar":"أَرْسَلَتْ مَرْيَمُ صُورَةَ الدَّفْتَرِ فَمَا تَأَخَّرَتْ آمِنَةُ.","ru":"Марьям отправила фото тетради, и Амина не отстала."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les18, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильную частицу отрицания для прошедшего времени: «___ حَضَرْتُ الدَّرْسَ أَمْسِ.»', '___ حَضَرْتُ الدَّرْسَ أَمْسِ.',
     '{"options":["مَا","لَيْسَ","لَنْ","هَلْ"],"correct":0}'::jsonb,
     'Перед глаголом прошедшего времени ставится частица مَا: مَا حَضَرْتُ.', 1, 'published'),
    (v_les18, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Как переводится слово «التَّعَاوُنُ»?', 'التَّعَاوُنُ',
     '{"options":["взаимопомощь, сотрудничество","усталость","учебная группа","сообщение"],"correct":0}'::jsonb,
     'التَّعَاوُنُ — «взаимопомощь, сотрудничество».', 2, 'published'),
    (v_les18, v_s_ex, 'grammar_choice', 'grammar_vocab', '3. Сопоставьте время и частицу: «Вчера я не забыл задание»', NULL,
     '{"options":["مَا نَسِيتُ الْوَاجِبَ أَمْسِ","لَيْسَ نَسِيتُ الْوَاجِبَ أَمْسِ","لَا نَسِيتُ الْوَاجِبَ أَمْسِ","لَا أَنْسَى الْوَاجِبَ أَمْسِ"],"correct":0}'::jsonb,
     'Прошедшее время + отрицание: مَا نَسِيتُ.', 3, 'published'),
    (v_les18, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте реплику и выберите верный перевод:', 'شَعَرْتُ بِتَعَبٍ قَلِيلٍ فَمَا خَرَجْتُ مِنَ الْبَيْتِ.',
     '{"tts_text":"شَعَرْتُ بِتَعَبٍ قَلِيلٍ فَمَا خَرَجْتُ مِنَ الْبَيْتِ.","options":["Я почувствовала лёгкую усталость и не вышла из дома.","Я отправила фото тетради и помогла подруге.","Я не забыла урок и прослушала запись.","Мы поехали в мечеть в выходной день."],"correct":0}'::jsonb,
     'شَعَرْتُ بِتَعَبٍ قَلِيلٍ — почувствовала лёгкую усталость, فَمَا خَرَجْتُ — и не вышла.', 4, 'published'),
    (v_les18, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «Я не забыл урок, напротив — написал задание»', NULL,
     '{"target_tokens":["مَا","نَسِيتُ","الدَّرْسَ","بَلْ","كَتَبْتُ","الْوَاجِبَ"],"distractors":["لَيْسَ","تَأَخَّرْتُ"]}'::jsonb,
     'مَا نَسِيتُ الدَّرْسَ بَلْ كَتَبْتُ الْوَاجِبَ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 19 (L2): Глагол كَانَ / كَانَتْ / كُنْتُ («был, была, я был») + хадис аль-Бухари № 1
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c5, 3,
    'Урок 19 · Глагол-связка كَانَ / كَانَتْ / كُنْتُ и искреннее намерение',
    'الدَّرْسُ التَّاسِعَ عَشَرَ: كَانَ الدَّرْسُ نَافِعًا',
    'standard',
    'Как перевести именное предложение в прошедшее время с كَانَ (сказуемое с фатхой: كَانَ الْيَوْمُ جَمِيلًا) и великий хадис «Поистине, дела оцениваются по намерениям» (аль-Бухари № 1).',
    20, 'published', 19
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les19;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les19;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les19;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les19;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les19;
  DELETE FROM public.exercises WHERE lesson_id = v_les19;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les19;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_niyyat, v_les19, 'lesson', v_les19);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les19, 'dialog', 'Диалог · Как прошёл вчерашний экзамен?', 'الْحِوَارُ: كَيْفَ كَانَ الِاخْتِبَارُ؟', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les19, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les19, 'grammar', 'Грамматика', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les19, 'exercises', 'Упражнения', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les19, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les19, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'كَيْفَ كَانَ الِاخْتِبَارُ الْفَصْلِيُّ أَمْسِ يَا يَاسِرُ؟', 'Каким был вчерашний экзамен по главе, Ясир?', 1),
    (v_les19, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'كَانَ الِاخْتِبَارُ وَاضِحًا وَمُفِيدًا، وَكَانَتِ الْأَسْئِلَةُ مَفْهُومَةً.', 'Экзамен был ясным и полезным, и вопросы были понятными.', 2),
    (v_les19, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'هَلْ كُنْتَ مُسْتَعِدًّا لَهُ؟', 'Ты был готов к нему?', 3),
    (v_les19, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'نَعَمْ، كُنْتُ مُسْتَعِدًّا وَكُنَّا نُرَاجِعُ الْقَوَاعِدَ كُلَّ مَسَاءٍ.', 'Да, я был готов, и мы повторяли правила каждый вечер.', 4),
    (v_les19, v_s_d1, v_mansur, 'c', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'النَّجَاحُ الْحَقِيقِيُّ يَبْدَأُ بِالنِّيَّةِ الصَّالِحَةِ: أَنْ نَتَعَلَّمَ اللُّغَةَ لِفَهْمِ دِينِنَا وَإِرْضَاءِ اللَّهِ.', 'Настоящий успех начинается с праведного намерения: изучать язык ради понимания нашей религии и довольства Аллаха.', 5),
    (v_les19, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'صَدَقْتَ يَا أُسْتَاذُ، فَالْأَعْمَالُ بِالنِّيَّاتِ.', 'Вы правы, устаз, ведь дела — по намерениям.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('كَانَ / كَانَتْ', 'был / была', 'каана / каанат', 'verb', 'ك و ن', 'Ставит сказуемое в винительный падеж (фатха)', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('كُنْتُ / كُنَّا', 'я был / мы были', 'кунту / куннаа', 'verb', 'ك و ن', 'Спряжение كَانَ в 1-м лице', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('وَاضِحٌ', 'ясный, понятный', 'ваадихун', 'adj', 'و ض ح', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('مُسْتَعِدٌّ', 'готовый (к чему-то)', 'муста‘иддун', 'adj', 'ع د د', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('نِيَّةٌ', 'намерение', 'нийятун', 'noun', 'نِيَّاتٌ', 'ن و ي', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('نَجَاحٌ', 'успех', 'наджаахун', 'noun', 'ن ج ح', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('صَدَقْتَ', 'ты сказал правду / ты прав', 'садакта', 'verb', 'ص د ق', 'От основы صَدَقَ (сказать правду)', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('مَفْهُومٌ', 'понятный', 'мафхуумун', 'adj', 'ف ه م', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les19, w1, true, 1), (v_les19, w2, true, 2), (v_les19, w3, true, 3), (v_les19, w4, true, 4),
    (v_les19, w5, true, 5), (v_les19, w6, true, 6), (v_les19, w7, true, 7), (v_les19, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'كَانَ الدَّرْسُ وَاضِحًا وَسَهْلًا.', 'Урок был ясным и лёгким.', 1),
    (w5, 'النِّيَّةُ الصَّالِحَةُ أَسَاسُ كُلِّ عَمَلٍ.', 'Праведное намерение — основа каждого дела.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les19, v_s_gr,
    'Глагол-связка كَانَ (прошедшее время именного предложения)',
    'كَانَ وَأَخَوَاتُهَا',
    'В настоящем времени в арабском нет слова «есть»: `الدَّرْسُ وَاضِحٌ` (*Урок [есть] ясный*). Чтобы сказать **«Урок был ясным»**, в начало ставится глагол **كَانَ**, который переводит сказуемое (хабар) в **винительный падеж (фатха / танвин-фатха `ـًا`)** — точно так же, как знакомый нам глагол `لَيْسَ`!\n- `الِاخْتِبَارُ وَاضِحٌ` → `كَانَ الِاخْتِبَارُ وَاضِحًا`.\n- `الْأَسْئِلَةُ مَفْهُومَةٌ` → `كَانَتِ الْأَسْئِلَةُ مَفْهُومَةً`.',
    '[{"caption":"Спряжение глагола كَانَ","headers":["Местоимение","Форма كَانَ","Пример","Перевод"],"rows":[["أَنَا","كُنْتُ","كُنْتُ مُسْتَعِدًّا","Я был готов"],["أَنْتَ","كُنْتَ","كُنْتَ فِي الْمَسْجِدِ","Ты был в мечети"],["أَنْتِ","كُنْتِ","كُنْتِ مُجْتَهِدَةً","Ты (ж.р.) была старательной"],["هُوَ","كَانَ","كَانَ الْيَوْمُ جَمِيلًا","День был прекрасным"],["هِيَ","كَانَتْ","كَانَتِ الْقِصَّةُ نَافِعَةً","Рассказ был полезным"],["نَحْنُ","كُنَّا","كُنَّا سُعَدَاءَ","Мы были счастливы"]]}]'::jsonb,
    '[{"left":"الِاخْتِبَارُ وَاضِحٌ (сейчас — дамма)","right":"كَانَ الِاخْتِبَارُ وَاضِحًا (в прошлом — фатха)","note":"После كَانَ подлежащее остаётся с даммой, а сказуемое получает фатху."}]'::jsonb,
    '[{"ar":"كَانَ الطَّقْسُ بَارِدًا أَمْسِ.","ru":"Вчера погода была прохладной."},{"ar":"كُنْتُ فِي الْمَكْتَبَةِ بَعْدَ الظُّهْرِ.","ru":"После зухра я был в библиотеке."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les19, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильную огласовку сказуемого после كَانَ: «كَانَ الدَّرْسُ ___.» (Урок был ясным)', 'كَانَ الدَّرْسُ ___.',
     '{"options":["وَاضِحٌ","وَاضِحًا","وَاضِحٍ","وَاضِحَةٌ"],"correct":1}'::jsonb,
     'Глагол كَانَ ставит сказуемое в винительный падеж (ـًا): وَاضِحًا.', 1, 'published'),
    (v_les19, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Как сказать «я был готов»?', NULL,
     '{"options":["كَانَ مُسْتَعِدًّا","كُنْتُ مُسْتَعِدًّا","كُنَّا مُسْتَعِدًّا","كَانَتْ مُسْتَعِدًّا"],"correct":1}'::jsonb,
     '1-е лицо ед. числа от كَانَ — كُنْتُ.', 2, 'published'),
    (v_les19, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает слово «نِيَّةٌ» (мн. ч. نِيَّاتٌ)?', 'نِيَّةٌ',
     '{"options":["намерение","успех","экзамен","вопрос"],"correct":0}'::jsonb,
     'نِيَّةٌ — «намерение» (إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ).', 3, 'published'),
    (v_les19, v_s_ex, 'listen_pick', 'listening', '4. Прослушайте фразу и выберите верный перевод:', 'كَانَ الِاخْتِبَارُ وَاضِحًا وَمُفِيدًا، وَكَانَتِ الْأَسْئِلَةُ مَفْهُومَةً.',
     '{"tts_text":"كَانَ الِاخْتِبَارُ وَاضِحًا وَمُفِيدًا، وَكَانَتِ الْأَسْئِلَةُ مَفْهُومَةً.","options":["Экзамен был ясным и полезным, и вопросы были понятными.","Я был готов к уроку и выучил новые слова.","Погода вчера была тёплой и солнечной.","Мы были в мечети после молитвы магриб."],"correct":0}'::jsonb,
     'وَاضِحًا — ясным, مُفِيدًا — полезным, مَفْهُومَةً — понятными.', 4, 'published'),
    (v_les19, v_s_ex, 'build_sentence', 'writing', '5. Соберите предложение: «День был прекрасным и спокойным»', NULL,
     '{"target_tokens":["كَانَ","الْيَوْمُ","جَمِيلًا","وَهَادِئًا"],"distractors":["كَانَتْ","جَمِيلٌ"]}'::jsonb,
     'كَانَ الْيَوْمُ جَمِيلًا وَهَادِئًا.', 5, 'published');

  -- ==========================================================================
  -- УРОК 20 (L2 · Книжное чтение): «Урок из истории: сура Ан-Наср» + Коран 110:1–3
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c5, 4,
    'Урок 20 · Чтение: «Смирение при победе и сура Ан-Наср»',
    'الدَّرْسُ الْعِشْرُونَ (قِرَاءَةٌ): التَّوَاضُعُ عِنْدَ النَّصْرِ',
    'reading',
    'Книжный текст на тему благодарности, покаяния и смирения при успехе с закреплением мн. числа прошедшего времени, مَا и كَانَ, и полной сурой «Ан-Наср» (110:1–3).',
    20, 'published', 20
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'published'
  RETURNING id INTO v_les20;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les20;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les20;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les20;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les20;
  DELETE FROM public.exercises WHERE lesson_id = v_les20;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les20;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id) VALUES (v_src_nasr, v_les20, 'lesson', v_les20);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les20, 'text', 'Текст для чтения · Смирение при победе', 'النَّصُّ: التَّوَاضُعُ وَالشُّكْرُ عِنْدَ النَّجَاحِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les20, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les20, 'grammar', 'Обобщение Главы 5', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les20, 'exercises', 'Понимание текста и письмо', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les20, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les20, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'فِي حَلْقَةِ أَمْسِ جَلَسْنَا فِي الْمَسْجِدِ بَعْدَ صَلَاةِ الْعَصْرِ وَتَدَارَسْنَا سُورَةَ النَّصْرِ.', 'На вчерашнем собрании мы сидели в мечети после молитвы аср и вместе разбирали суру «Ан-Наср».', 1),
    (v_les20, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'كَانَتِ الْحَلْقَةُ هَادِئَةً وَمُبَارَكَةً، وَحَضَرَ الطُّلَّابُ جَمِيعًا فَمَا غَابَ أَحَدٌ.', 'Собрание было спокойным и благословенным, и пришли все ученики — никто не отсутствовал.', 2),
    (v_les20, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'عَرَفْنَا أَنَّ النَّبِيَّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ دَخَلَ مَكَّةَ يَوْمَ الْفَتْحِ مُتَوَاضِعًا حَامِدًا لِرَبِّهِ.', 'Мы узнали, что Пророк ﷺ вошёл в Мекку в день её открытия смиренным и восхваляющим своего Господа.', 3),
    (v_les20, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'قَرَأَ الطُّلَّابُ السُّورَةَ بِتَرْتِيلٍ جَمِيلٍ، وَفَهِمُوا مَعْنَى التَّسْبِيحِ وَالِاسْتِغْفَارِ.', 'Ученики прочитали суру красивым размеренным чтением и поняли смысл прославления и просьбы о прощении.', 4),
    (v_les20, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'تَعَلَّمْنَا أَنَّ الْمُسْلِمَ إِذَا نَجَحَ لَا يَتَكَبَّرُ، بَلْ يَحْمَدُ اللَّهَ وَيَسْتَغْفِرُهُ، إِنَّهُ كَانَ تَوَّابًا.', 'Мы усвоили, что мусульманин, добившись успеха, не превозносится, а восхваляет Аллаха и просит у Него прощения — поистине, Он принимающий покаяние.', 5);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, plural_ar, root, status)
  VALUES ('حَلْقَةٌ', 'кружок, собрание для изучения знаний', 'халькатун', 'noun', 'حَلَقَاتٌ', 'ح ل ق', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('نَصْرٌ', 'помощь, победа', 'насрун', 'noun', 'ن ص ر', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('فَتْحٌ', 'открытие, победа', 'фатхун', 'noun', 'ف ت ح', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('تَوَاضُعٌ', 'смирение, скромность', 'тавааду‘ун', 'noun', 'و ض ع', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('عَرَفَ', 'он узнал / знал', '‘арафа', 'verb', 'ع ر ف', 'عَرَفْنَا — «мы узнали»', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES ('نَجَحَ', 'он преуспел / сдал экзамен', 'наджаха', 'verb', 'ن ج ح', 'Прошедшее время от يَنْجَحُ', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('تَسْبِيحٌ', 'прославление Аллаха (тасбих)', 'тасбиихун', 'noun', 'س ب ح', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, status)
  VALUES ('اسْتِغْفَارٌ', 'просьба о прощении (истигфар)', 'истигфаарун', 'noun', 'غ ف ر', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les20, w1, true, 1), (v_les20, w2, true, 2), (v_les20, w3, true, 3), (v_les20, w4, true, 4),
    (v_les20, w5, true, 5), (v_les20, w6, true, 6), (v_les20, w7, true, 7), (v_les20, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'حَضَرْنَا حَلْقَةَ الْقُرْآنِ بَعْدَ صَلَاةِ الْعَصْرِ.', 'Мы посетили кружок по изучению Корана после молитвы аср.', 1),
    (w6, 'نَجَحَ الطُّلَّابُ فِي الِاخْتِبَارِ وَحَمِدُوا اللَّهَ.', 'Ученики успешно сдали экзамен и воздали хвалу Аллаху.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les20, v_s_gr,
    'Глаголы прошедшего времени в суре «Ан-Наср» (جَاءَ / رَأَيْتَ / كَانَ)',
    'الْأَفْعَالُ الْمَاضِيَةُ فِي سُورَةِ النَّصْرِ',
    'В короткой и величественной суре **«Ан-Наср» (110:1–3)** встречаются сразу три ключевых глагола прошедшего времени, которые вы уже умеете разбирать:\n1. **جَاءَ** — *пришёл* (3-е лицо м.р., «когда придёт помощь Аллаха»).\n2. **رَأَيْتَ** — *ты увидел* (2-е лицо м.р. с окончанием `ـتَ`).\n3. **إِنَّهُ كَانَ تَوَّابًا** — глагол **كَانَ** со сказуемым `تَوَّابًا` в винительном падеже (`ـًا`) — «поистине, Он (всегда) принимающий покаяние».',
    '[{"caption":"Глаголы прошедшего времени в суре Ан-Наср","headers":["Слово в аяте","Лицо","Значение","Грамматическая особенность"],"rows":[["جَاءَ","هُوَ (он)","пришёл / наступит","После إِذَا прошедшее время передаёт неизбежное будущее"],["رَأَيْتَ","أَنْتَ (ты м.р.)","ты увидел","Окончание ـتَ"],["كَانَ تَوَّابًا","هُوَ (он)","является Принимающим покаяние","Сказуемое تَوَّابًا стоит с танвин-фатхой"]]}]'::jsonb,
    '[{"left":"كَانَتِ الْحَلْقَةُ هَادِئَةً","right":"فَمَا غَابَ أَحَدٌ","note":"Отрицание прошлого с مَا и именное прошедшее с كَانَتْ свободно сочетаются в связном рассказе."}]'::jsonb,
    '[{"ar":"إِنَّهُ كَانَ تَوَّابًا.","ru":"Поистине, Он — Принимающий покаяние."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les20, v_s_ex, 'reading_comprehension', 'reading', '1. Прочитайте фрагмент и ответьте: когда проходило собрание в мечети?', 'فِي حَلْقَةِ أَمْسِ جَلَسْنَا فِي الْمَسْجِدِ بَعْدَ صَلَاةِ الْعَصْرِ وَتَدَارَسْنَا سُورَةَ النَّصْرِ.',
     '{"passage_ru":"На вчерашнем собрании мы сидели в мечети после молитвы аср и разбирали суру Ан-Наср.","options":["После молитвы аср","До молитвы фаджр","После молитвы иша","Утром в школе"],"correct":0}'::jsonb,
     'بَعْدَ صَلَاةِ الْعَصْرِ — «после молитвы аср».', 1, 'published'),
    (v_les20, v_s_ex, 'reading_comprehension', 'reading', '2. Отсутствовал ли кто-то на собрании?', 'حَضَرَ الطُّلَّابُ جَمِيعًا فَمَا غَابَ أَحَدٌ.',
     '{"passage_ru":"Пришли все ученики, и никто не отсутствовал.","options":["Нет, пришли все ученики","Да, двое опоздали","Пришёл только один ученик","Собрание отменили"],"correct":0}'::jsonb,
     'فَمَا غَابَ أَحَدٌ — «и никто не отсутствовал».', 2, 'published'),
    (v_les20, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Как переводится слово «التَّوَاضُعُ»?', 'التَّوَاضُعُ',
     '{"options":["смирение, скромность","победа","усталость","кружок знаний"],"correct":0}'::jsonb,
     'التَّوَاضُعُ — «смирение, скромность».', 3, 'published'),
    (v_les20, v_s_ex, 'translate_sentence', 'writing', '4. Переведите на арабский: «Собрание было спокойным и благословенным»', NULL,
     '{"accepted":["كَانَتِ الْحَلْقَةُ هَادِئَةً وَمُبَارَكَةً","كانت الحلقة هادئة ومباركة"],"hint_words":["كَانَتِ","الْحَلْقَةُ","هَادِئَةً","وَمُبَارَكَةً"]}'::jsonb,
     'كَانَتِ الْحَلْقَةُ هَادِئَةً وَمُبَارَكَةً.', 4, 'published');

  -- Экзамен Главы 5 (Уровень 2)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000222',
    'chapter', v_l2, v_m22, v_c5,
    'Экзамен после Главы 5 (Уровень 2) · Мн. число прошедшего времени, مَا и كَانَ',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';
END $$;
