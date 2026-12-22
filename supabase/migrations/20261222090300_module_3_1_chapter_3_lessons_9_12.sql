-- ============================================================================
-- ARABIC ROOM — Уровень 3 (Базовый I) · Модуль 3.1
-- Глава 3 (Уроки 9–12): «Числительные (1–100), даты, расписание и покупки»
--   • Урок 9: Числительные 1–10 и правило противоположного рода (ثَلَاثَةُ طُلَّابٍ / ثَلَاثُ طَالِبَاتٍ)
--   • Урок 10: Числительные 11–20 и десятки 20–100 (أَحَدَ عَشَرَ، عِشْرُونَ، مِائَةٌ)
--   • Урок 11: Порядковые числительные (الْأَوَّلُ، الثَّانِي، الثَّالِثُ), даты и месяцы хиджры
--   • Урок 12 (Книжное чтение): «Двенадцать месяцев года и ценность времени» + Коран 9:36
--   • Экзамен Главы 3 (Уровень 3) + Итоговый экзамен Модуля 3.1
-- ============================================================================

DO $$
DECLARE
  v_l3 integer;
  v_m31 integer;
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

  v_src_tawba uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer;
BEGIN
  SELECT id INTO v_l3 FROM public.levels WHERE number = 3;
  SELECT id INTO v_m31 FROM public.modules WHERE level_id = v_l3 AND number = 1;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  -- Глава 3 Модуля 3.1
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m31, 3,
    'Глава 3 · Числительные (1–100), даты, расписание и покупки',
    'الْفَصْلُ الثَّالِثُ: الْأَعْدَادُ وَالتَّارِيخُ وَالْوَقْتُ',
    'Числительные 1–10 и правило противоположного рода, числительные 11–20 и десятки 20–100, порядковые числительные, даты, расписание и месяцы хиджры',
    'published', 3
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 3
  RETURNING id INTO v_c3;

  -- Верифицированный исламский первоисточник (Shamela: Коран 9:36)
  v_src_tawba := '11111111-1111-4111-a111-000000000303'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_tawba, 'quran',
    'Коран · Сура 9 «Ат-Тауба (Покаяние)», аят 36',
    'إِنَّ عِدَّةَ الشُّهُورِ عِنْدَ اللَّهِ اثْنَا عَشَرَ شَهْرًا فِي كِتَابِ اللَّهِ يَوْمَ خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ مِنْهَا أَرْبَعَةٌ حُرُمٌ',
    'Поистине, число месяцев у Аллаха — двенадцать месяцев по Писанию Аллаха с того дня, как Он сотворил небеса и землю. Из них четыре — запретных.',
    9, 'التوبة', 'Ат-Тауба (Покаяние)', 36, 36,
    'shamela', 'quran:9:36 (aya_id=1271)',
    true, 'verified', now(), 'Сверено по Shamela Mushaf Hafs (aya_id=1271).'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  -- ==========================================================================
  -- УРОК 9 (L3): Числительные 1–10 и правило противоположного рода
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c3, 9,
    'Урок 9 · Числительные 1–10 и правило противоположного рода (ثَلَاثَةُ طُلَّابٍ / ثَلَاثُ طَالِبَاتٍ)',
    'الدَّرْسُ التَّاسِعُ: الْأَعْدَادُ مِن وَاحِدٍ إِلَى عَشَرَةٍ وَقَاعِدَةُ الْمُخَالَفَةِ',
    'standard',
    'Согласование числительных 1–2 и правило противоположного рода для 3–10: род числительного противоположен роду исчисляемого слова в единственном числе, а само исчисляемое ставится во множественное число родительного падежа.',
    20, 'published', 9
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 9
  RETURNING id INTO v_les9;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les9;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les9;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les9;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les9;
  DELETE FROM public.exercises WHERE lesson_id = v_les9;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les9, 'dialog', 'Мужской диалог · В книжном магазине перед новым семестром', 'الْحِوَارُ الْأَوَّلُ (لِلرِّجَالِ): فِي الْمَكْتَبَةِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les9, 'dialog', 'Женский диалог · Подготовка учебных пособий для класса', 'الْحِوَارُ الثَّانِي (لِلنِّسَاءِ): تَجْهِيزُ الصَّفِّ', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les9, 'vocabulary', 'Словарь урока', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les9, 'grammar', 'Грамматика', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les9, 'exercises', 'Упражнения', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les9, 'final_check', 'Итоговая проверка', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    -- Мужской диалог (6 реплик: mansur, yasir, tariq)
    (v_les9, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَهْلًا يَا شَبَابُ! كَمْ كِتَابًا نَحْتَاجُ لِهٰذَا الْفَصْلِ الدِّرَاسِيِّ؟', 'Добро пожаловать, ребята! Сколько книг нам нужно на этот учебный семестр?', 1),
    (v_les9, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'نَحْتَاجُ إِلَى ثَلَاثَةِ كُتُبٍ فِي النَّحْوِ وَالصَّرْفِ، وَأَرْبَعَةِ أَقْلَامٍ جَدِيدَةٍ.', 'Нам нужны три книги по грамматике и морфологии и четыре новые ручки.', 2),
    (v_les9, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'وَأَنَا اشْتَرَيْتُ خَمْسَ كُرَّاسَاتٍ وَمُعْجَمًا وَاحِدًا لِلْمُرَاجَعَةِ.', 'А я купил пять тетрадей и один словарь для повторения.', 3),
    (v_les9, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'مُمْتَازٌ! وَكَمْ طَالِبًا فِي مَجْمُوعَتِكُمُ الْجَدِيدَةِ؟', 'Отлично! А сколько студентов в вашей новой группе?', 4),
    (v_les9, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'فِي مَجْمُوعَتِنَا سَبْعَةُ طُلَّابٍ، وَنَدْرُسُ سِتَّ سَاعَاتٍ فِي الْأُسْبُوعِ.', 'В нашей группе семь студентов, и мы учимся шесть часов в неделю.', 5),
    (v_les9, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'بَارَكَ اللَّهُ فِيكَ يَا أُسْتَاذُ، وَقَدْ حَفِظْنَا تِسْعَ آيَاتٍ وَعَشَرَةَ أَحَادِيثَ هٰذَا الشَّهْرَ.', 'Да благословит вас Аллах, устаз! А в этом месяце мы выучили девять аятов и десять хадисов.', 6),
    -- Женский диалог (6 реплик: salma, maryam, amina)
    (v_les9, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'السَّلَامُ عَلَيْكُنَّ يَا بَنَاتُ! هَلْ جَهَّزْتُنَّ الْأَدَوَاتِ لِلدَّرْسِ؟', 'Мир вам, девочки! Вы подготовили принадлежности к уроку?', 1),
    (v_les9, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'وَعَلَيْكُمُ السَّلَامُ يَا أُسْتَاذَةُ! نَعَمْ، أَحْضَرْتُ ثَلَاثَ مَجَلَّاتٍ عَرَبِيَّةٍ وَقَلَمَيْنِ اثْنَيْنِ.', 'И вам мир, устаза! Да, я принесла три арабских журнала и две ручки.', 2),
    (v_les9, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'وَفِي حَقِيبَتِي أَرْبَعُ قِصَصٍ قَصِيرَةٍ وَخَمْسَةُ دَفَاتِرَ لِلْكِتَابَةِ.', 'А в моей сумке четыре коротких рассказа и пять тетрадей для письма.', 3),
    (v_les9, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'مَا شَاءَ اللَّهُ! كَمْ طَالِبَةً حَضَرَتْ فِي الْقَاعَةِ الْيَوْمَ؟', 'Ма шаа Аллах! Сколько студенток пришло сегодня в аудиторию?', 4),
    (v_les9, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'حَضَرَتْ ثَمَانِي طَالِبَاتٍ، وَقَرَأْنَا سَبْعَ صَفَحَاتٍ مِنَ الْكِتَابِ.', 'Пришло восемь студенток, и мы прочитали семь страниц из книги.', 5),
    (v_les9, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'وَعِنْدَنَا عَشْرُ دَقَائِقَ لِتَصْحِيحِ التَّدْرِيبَاتِ قَبْلَ نِهَايَةِ الْحِصَّةِ.', 'И у нас есть десять минут на проверку упражнений до конца занятия.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('عَدَدٌ', 'число, числительное', '‘ададун', 'noun', 'm', 'أَعْدَادٌ', 'ع د د', 'В грамматике: الْعَدَدُ (числительное) и الْمَعْدُودُ (исчисляемое)', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مَعْدُودٌ', 'исчисляемое (слово после числа)', 'ма‘дуудун', 'noun', 'm', 'مَعْدُودَاتٌ', 'ع د د', 'После 3–10 ставится во мн. ч. родительного падежа', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('ثَلَاثَةٌ / ثَلَاثٌ', 'три (м.р. исчисл. / ж.р. исчисл.)', 'саляясатун / саляясун', 'numeral', NULL, NULL, 'ث ل ث', 'ثَلَاثَةُ طُلَّابٍ (с ة перед м.р.) / ثَلَاثُ طَالِبَاتٍ (без ة перед ж.р.)', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('أَرْبَعَةٌ / أَرْبَعٌ', 'четыре', 'арба‘атун / арба‘ун', 'numeral', NULL, NULL, 'ر ب ع', 'أَرْبَعَةُ أَقْلَامٍ / أَرْبَعُ قِصَصٍ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('خَمْسَةٌ / خَمْسٌ', 'пять', 'хамсатун / хамсун', 'numeral', NULL, NULL, 'خ م س', 'خَمْسَةُ كُتُبٍ / خَمْسُ كُرَّاسَاتٍ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('ثَمَانِيَةٌ / ثَمَانِي', 'восемь', 'самааниятун / самаании', 'numeral', NULL, NULL, 'ث م ن', 'Перед м.р.: ثَمَانِيَةُ طُلَّابٍ; перед ж.р.: ثَمَانِي طَالِبَاتٍ', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('عَشَرَةٌ / عَشْرٌ', 'десять', '‘ашаратун / ‘ашрун', 'numeral', NULL, NULL, 'ع ش ر', 'Перед м.р.: عَشَرَةُ أَحَادِيثَ; перед ж.р.: عَشْرُ صَفَحَاتٍ (буква ش с сукуном)', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('كُرَّاسَةٌ', 'тетрадь', 'курраасатун', 'noun', 'f', 'كُرَّاسَاتٌ', 'ك ر س', 'Слово ж.р. → خَمْسُ كُرَّاسَاتٍ', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les9, w1, true, 1), (v_les9, w2, true, 2), (v_les9, w3, true, 3), (v_les9, w4, true, 4),
    (v_les9, w5, true, 5), (v_les9, w6, true, 6), (v_les9, w7, true, 7), (v_les9, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w3, 'فِي الصَّفِّ ثَلَاثَةُ طُلَّابٍ وَثَلَاثُ طَالِبَاتٍ.', 'В классе три студента и три студентки.', 1),
    (w6, 'قَرَأْتُ ثَمَانِيَ صَفَحَاتٍ مِنَ الْكِتَابِ الْيَوْمَ.', 'Сегодня я прочитал(а) восемь страниц из книги.', 1),
    (w7, 'فِي الْمَكْتَبَةِ عَشَرَةُ كُتُبٍ وَعَشْرُ مَجَلَّاتٍ.', 'В библиотеке десять книг и десять журналов.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les9, v_s_gr,
    'Числительные 1–10: согласование (1–2) и правило противоположного рода (3–10)',
    'الْأَعْدَادُ مِن ١ إِلَى ١٠ وَقَاعِدَةُ الْمُخَالَفَةِ',
    'В арабском языке числительные от 1 до 10 делятся на две чёткие группы:\n\n1. **Числа 1 и 2 (`وَاحِدٌ / وَاحِدَةٌ`, `اثْنَانِ / اثْنَتَانِ`)** — ведут себя как обычное определение: ставятся **после** существительного и **полностью согласуются** с ним в роде и падеже: `كِتَابٌ وَاحِدٌ`, `مَجَلَّةٌ وَاحِدَةٌ`, `قَلَمَانِ اثْنَانِ`.\n2. **Числа 3–10 (`ثَلَاثَةٌ` … `عَشَرَةٌ`)** — подчиняются **правилу противоположного рода (الْمُخَالَفَةُ)**:\n   - Род определяется строго по **единственному числу** исчисляемого слова!\n   - Если исчисляемое в ед. ч. **мужского рода** (`طَالِبٌ`, `كِتَابٌ`, `يَوْمٌ`), числительное берётся **с та-марбутой (`ة`)**: `ثَلَاثَةُ طُلَّابٍ`, `أَرْبَعَةُ كُتُبٍ`, `سَبْعَةُ أَيَّامٍ`.\n   - Если исчисляемое в ед. ч. **женского рода** (`طَالِبَةٌ`, `مَجَلَّةٌ`, `سَاعَةٌ`), числительное берётся **без та-марбуты**: `ثَلَاثُ طَالِبَاتٍ`, `أَرْبَعُ مَجَلَّاتٍ`, `سِتُّ سَاعَاتٍ`.\n   - Само исчисляемое стоит во **множественном числе родительного падежа** (как второй член идафы).',
    '[{"caption":"Согласование числительных 1–10 с м.р. и ж.р.","headers":["Число","Перед м.р. (ед. ч. كِتَابٌ / طَالِبٌ)","Перед ж.р. (ед. ч. مَجَلَّةٌ / طَالِبَةٌ)","Правило"],"rows":[["1","كِتَابٌ وَاحِدٌ","مَجَلَّةٌ وَاحِدَةٌ","Совпадает в роде"],["2","كِتَابَانِ اثْنَانِ","مَجَلَّتَانِ اثْنَتَانِ","Совпадает в роде"],["3","ثَلَاثَةُ طُلَّابٍ","ثَلَاثُ طَالِبَاتٍ","Противоположный род + мн. ч. род. п."],["5","خَمْسَةُ كُتُبٍ","خَمْسُ مَجَلَّاتٍ","Противоположный род + мн. ч. род. п."],["8","ثَمَانِيَةُ أَيَّامٍ","ثَمَانِي سَاعَاتٍ","ثَمَانِي без ة перед ж.р."],["10","عَشَرَةُ طُلَّابٍ","عَشْرُ طَالِبَاتٍ","عَشَرَةُ (с фатхой на ش) / عَشْرُ (с сукуном на ش)"]]}]'::jsonb,
    '[{"left":"ثَلَاثَةُ كُتُبٍ (ед. ч. كِتَابٌ — м.р.)","right":"ثَلَاثُ كُرَّاسَاتٍ (ед. ч. كُرَّاسَةٌ — ж.р.)","note":"Не смотрите на форму множественного числа: род всегда проверяется по единственному числу! Например, أَيَّامٌ (от يَوْمٌ м.р.) → سَبْعَةُ أَيَّامٍ."}]'::jsonb,
    '[{"ar":"فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ وَفِي الْفَصْلِ خَمْسُ طَالِبَاتٍ.","ru":"В неделе семь дней, а в классе пять студенток."},{"ar":"اشْتَرَيْتُ أَرْبَعَةَ كُتُبٍ وَثَلَاثَ مَجَلَّاتٍ مِنَ الْمَكْتَبَةِ.","ru":"Я купил(а) четыре книги и три журнала в книжном магазине."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les9, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильную форму для «семь дней» (ед. ч. يَوْمٌ — м.р.):', 'فِي الْأُسْبُوعِ ___ أَيَّامٍ.',
     '{"options":["سَبْعَةُ","سَبْعُ","سَبْعًا","سَبْعَتَانِ"],"correct":0}'::jsonb,
     'Единственное число слова أَيَّامٌ — يَوْمٌ (мужской род), поэтому число 7 берётся с та-марбутой: سَبْعَةُ أَيَّامٍ.', 1, 'published'),
    (v_les9, v_s_ex, 'fill_blank', 'grammar_vocab', '2. Вставьте правильную форму числа «три» перед словом женского рода «طَالِبَاتٍ»:', 'حَضَرَتْ ___ طَالِبَاتٍ إِلَى الدَّرْسِ.',
     '{"options":["ثَلَاثُ","ثَلَاثَةُ","ثَلَاثَةً","ثَلَاثَانِ"],"correct":0}'::jsonb,
     'Слово طَالِبَةٌ — женского рода, поэтому по правилу противоположного рода берётся форма без ة: ثَلَاثُ طَالِبَاتٍ.', 2, 'published'),
    (v_les9, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Как переводится словосочетание «ثَمَانِي سَاعَاتٍ»?', 'ثَمَانِي سَاعَاتٍ',
     '{"options":["восемь часов","восемь дней","восемь книг","восемь минут"],"correct":0}'::jsonb,
     'ثَمَانِي (без ة перед ж.р. سَاعَةٌ) + سَاعَاتٍ = «восемь часов».', 3, 'published'),
    (v_les9, v_s_ex, 'grammar_choice', 'grammar_vocab', '4. Выберите верное сочетание с числом 10 (ед. ч. كِتَابٌ — м.р.):', 'عِنْدِي ___ .',
     '{"options":["عَشَرَةُ كُتُبٍ","عَشْرُ كُتُبٍ","عَشَرَةُ كِتَابٍ","عَشْرُ كِتَابًا"],"correct":0}'::jsonb,
     'كِتَابٌ — м.р. → числительное с ة (عَشَرَةُ) + исчисляемое во мн. ч. родительного падежа (كُتُبٍ).', 4, 'published'),
    (v_les9, v_s_ex, 'translate_sentence', 'writing', '5. Переведите на арабский: «В классе четыре студента и пять студенток»', NULL,
     '{"accepted":["فِي الصَّفِّ أَرْبَعَةُ طُلَّابٍ وَخَمْسُ طَالِبَاتٍ","في الصف أربعة طلاب وخمس طالبات"],"hint_words":["فِي","الصَّفِّ","أَرْبَعَةُ","طُلَّابٍ","وَخَمْسُ","طَالِبَاتٍ"]}'::jsonb,
     'أَرْبَعَةُ طُلَّابٍ (м.р. → с ة) и خَمْسُ طَالِبَاتٍ (ж.р. → без ة).', 5, 'published');

  -- ==========================================================================
  -- УРОК 10 (L3): Числительные 11–20 и десятки 20–100
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c3, 10,
    'Урок 10 · Числительные 11–20 и десятки 20–100 (أَحَدَ عَشَرَ، عِشْرُونَ، مِائَةٌ)',
    'الدَّرْسُ الْعَاشِرُ: الْأَعْدَادُ مِن أَحَدَ عَشَرَ إِلَى مِائَةٍ',
    'standard',
    'Составные числительные 11–19 (согласование 11–12 и смешанное согласование 13–19), круглые десятки 20–90 (عِشْرُونَ… تِسْعُونَ) с исчисляемым в ед. ч. винительного падежа (تَمْيِيزٌ) и число 100 (مِائَةٌ).',
    20, 'published', 10
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 10
  RETURNING id INTO v_les10;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les10;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les10;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les10;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les10;
  DELETE FROM public.exercises WHERE lesson_id = v_les10;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les10, 'dialog', 'Мужской диалог · Покупка учебников и подсчёт бюджета', 'الْحِوَارُ الْأَوَّلُ (لِلرِّجَالِ): فِي السُّوقِ وَالْمَكْتَبَةِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les10, 'dialog', 'Женский диалог · План чтения на месяц и цены на книги', 'الْحِوَارُ الثَّانِي (لِلنِّسَاءِ): خُطَّةُ الْقِرَاءَةِ', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les10, 'vocabulary', 'Словарь урока', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les10, 'grammar', 'Грамматика', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les10, 'exercises', 'Упражнения', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les10, 'final_check', 'Итоговая проверка', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    -- Мужской диалог (6 реплик: mansur, yasir, tariq)
    (v_les10, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'يَا طَارِقُ، كَمْ ثَمَنُ هٰذَا الْمُعْجَمِ الْعَرَبِيِّ الْكَبِيرِ؟', 'Тарик, сколько стоит этот большой арабский словарь?', 1),
    (v_les10, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'ثَمَنُهُ خَمْسَةَ عَشَرَ دِينَارًا، وَثَمَنُ كِتَابِ النَّحْوِ عِشْرُونَ دِينَارًا.', 'Он стоит пятнадцать динаров, а книга по грамматике стоит двадцать динаров.', 2),
    (v_les10, v_s_d1, v_mansur, 'c', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَحْسَنْتُمَا! وَكَمْ دَرْسًا فِي هٰذَا الْكِتَابِ الْجَدِيدِ؟', 'Молодцы! А сколько уроков в этой новой книге?', 3),
    (v_les10, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'فِيهِ اثْنَا عَشَرَ دَرْسًا وَسِتُّونَ تَدْرِيبًا مُفِيدًا.', 'В ней двенадцать уроков и шестьдесят полезных упражнений.', 4),
    (v_les10, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'وَفِي الْمَكْتَبَةِ أَحَدَ عَشَرَ طَالِبًا يَقْرَؤُونَ الْآنَ فِي صَمْتٍ.', 'А в библиотеке сейчас одиннадцать студентов читают в тишине.', 5),
    (v_les10, v_s_d1, v_mansur, 'c', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'إِذَا قَرَأَ كُلُّ طَالِبٍ خَمْسًا وَعِشْرِينَ دَقِيقَةً يَوْمِيًّا، فَسَيُكْمِلُ مِائَةَ صَفْحَةٍ فِي أُسْبُوعٍ.', 'Если каждый студент будет читать по двадцать пять минут в день, он прочтёт сто страниц за неделю.', 6),
    -- Женский диалог (6 реплик: salma, maryam, amina)
    (v_les10, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'كَمْ صَفْحَةً قَرَأْتُنَّ مِنَ الْكِتَابِ هٰذَا الْأُسْبُوعَ يَا طَالِبَاتُ؟', 'Сколько страниц из книги вы прочитали на этой неделе, студентки?', 1),
    (v_les10, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'قَرَأْتُ إِحْدَى عَشْرَةَ صَفْحَةً يَوْمَ السَّبْتِ، وَأَرْبَعَ عَشْرَةَ صَفْحَةً يَوْمَ الْأَحَدِ.', 'Я прочитала одиннадцать страниц в субботу и четырнадцать страниц в воскресенье.', 2),
    (v_les10, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'أَمَّا أَنَا فَحَفِظْتُ ثَلَاثِينَ كَلِمَةً جَدِيدَةً وَكَتَبْتُ عِشْرِينَ جُمْلَةً.', 'А я выучила тридцать новых слов и написала двадцать предложений.', 3),
    (v_les10, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'مُمْتَازٌ! وَكَمْ طَالِبَةً سَجَّلَتْ فِي دَوْرَةِ الْقِرَاءَةِ الصَّيْفِيَّةِ؟', 'Отлично! А сколько студенток записалось на летний курс чтения?', 4),
    (v_les10, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'سَجَّلَتْ اثْنَتَا عَشْرَةَ طَالِبَةً مِنَ الْمُسْتَوَى الثَّانِي وَأَرْبَعُونَ طَالِبَةً مِنَ الْمُسْتَوَى الثَّالِثِ.', 'Записалось двенадцать студенток со второго уровня и сорок студенток с третьего уровня.', 5),
    (v_les10, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'وَسَيَكُونُ مَعَنَا مِائَةُ كِتَابٍ وَثَمَانُونَ قِصَّةً فِي مَكْتَبَةِ الْمَرْكَزِ.', 'И у нас будет сто книг и восемьдесят рассказов в библиотеке центра.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('أَحَدَ عَشَرَ / إِحْدَى عَشْرَةَ', 'одиннадцать (м.р. / ж.р.)', 'ахада ‘ашара / ихдаа ‘ашрата', 'numeral', NULL, NULL, 'أ ح د', 'Обе части согласуются с родом исчисляемого + ед. ч. вин. п.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('اثْنَا عَشَرَ / اثْنَتَا عَشْرَةَ', 'двенадцать (м.р. / ж.р.)', 'иснаа ‘ашара / иснатаа ‘ашрата', 'numeral', NULL, NULL, 'ث ن ي', 'В вин./род. п.: اثْنَيْ عَشَرَ / اثْنَتَيْ عَشْرَةَ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('خَمْسَةَ عَشَرَ / خَمْسَ عَشْرَةَ', 'пятнадцать (м.р. / ж.р.)', 'хамсата ‘ашара / хамса ‘ашрата', 'numeral', NULL, NULL, 'خ م س', 'Первая часть противоположного рода, вторая совпадает: خَمْسَةَ عَشَرَ دِينَارًا', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('عِشْرُونَ', 'двадцать', '‘ишрууна', 'numeral', NULL, NULL, 'ع ش ر', 'В вин./род. п.: عِشْرِينَ; не меняется по родам + ед. ч. вин. п.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('ثَلَاثُونَ', 'тридцать', 'саляясууна', 'numeral', NULL, NULL, 'ث ل ث', 'В вин./род. п.: ثَلَاثِينَ; ثَلَاثُونَ يَوْمًا', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('خَمْسُونَ', 'пятьдесят', 'хамсууна', 'numeral', NULL, NULL, 'خ م س', 'В вин./род. п.: خَمْسِينَ; также أَرْبَعُونَ (40), سِتُّونَ (60), سَبْعُونَ (70), ثَمَانُونَ (80), تِسْعُونَ (90)', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مِائَةٌ', 'сто', 'ми’атун', 'numeral', 'f', 'مِئَاتٌ', 'م أ ي', 'Не меняется по родам; исчисляемое — в ед. ч. род. п.: مِائَةُ كِتَابٍ / مِائَةُ صَفْحَةٍ', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('ثَمَنٌ', 'цена, стоимость', 'саманун', 'noun', 'm', 'أَثْمَانٌ', 'ث م ن', 'كَمْ ثَمَنُ هٰذَا الْكِتَابِ؟ — Сколько стоит эта книга?', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les10, w1, true, 1), (v_les10, w2, true, 2), (v_les10, w3, true, 3), (v_les10, w4, true, 4),
    (v_les10, w5, true, 5), (v_les10, w6, true, 6), (v_les10, w7, true, 7), (v_les10, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w2, 'فِي السَّنَةِ اثْنَا عَشَرَ شَهْرًا.', 'В году двенадцать месяцев.', 1),
    (w4, 'ثَمَنُ هٰذَا الْكِتَابِ عِشْرُونَ دِينَارًا.', 'Цена этой книги — двадцать динаров.', 1),
    (w7, 'فِي هٰذَا الْجُزْءِ مِائَةُ صَفْحَةٍ.', 'В этой части сто страниц.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les10, v_s_gr,
    'Числительные 11–19, круглые десятки 20–90 и число 100 (مِائَةٌ)',
    'الْأَعْدَادُ الْمُرَكَّبَةُ وَأَلْفَاظُ الْعُقُودِ وَالْمِائَةُ',
    'Для чисел от 11 до 99 исчисляемое слово (تَمْيِيزُ الْعَدَدِ) **всегда** ставится в **единственном числе винительного падежа без артикля** (`ـًا`): `أَحَدَ عَشَرَ كِتَابًا`, `عِشْرُونَ دِينَارًا`, `ثَلَاثُونَ صَفْحَةً`.\n\n1. **Числа 11 и 12:** **обе части** согласуются с исчисляемым в роде: `أَحَدَ عَشَرَ طَالِبًا` / `إِحْدَى عَشْرَةَ طَالِبَةً`, `اثْنَا عَشَرَ شَهْرًا` / `اثْنَتَا عَشْرَةَ سَاعَةً`.\n2. **Числа 13–19:** **первая часть** противоположного рода (как 3–9), а **вторая часть (`عَشَرَ / عَشْرَةَ`)** совпадает с родом исчисляемого: `خَمْسَةَ عَشَرَ دِينَارًا` (м.р.), `أَرْبَعَ عَشْرَةَ صَفْحَةً` (ж.р.).\n3. **Десятки 20–90 (`عِشْرُونَ، ثَلَاثُونَ، أَرْبَعُونَ، خَمْسُونَ، سِتُّونَ، سَبْعُونَ، ثَمَانُونَ، تِسْعُونَ`):** одна форма для обоих родов (`ـُونَ` в им. п., `ـِينَ` в вин./род. п.) + исчисляемое в ед. ч. вин. п.\n4. **Число 100 (`مِائَةٌ`):** одна форма для обоих родов, но исчисляемое после него ставится в **единственном числе родительного падежа** (`ـٍ`): `مِائَةُ كِتَابٍ`, `مِائَةُ صَفْحَةٍ`.',
    '[{"caption":"Система числительных 11–100","headers":["Диапазон","С м.р. (دِينَارٌ / طَالِبٌ)","С ж.р. (صَفْحَةٌ / طَالِبَةٌ)","Форма исчисляемого"],"rows":[["11","أَحَدَ عَشَرَ طَالِبًا","إِحْدَى عَشْرَةَ طَالِبَةً","Ед. ч. вин. п. (ـًا)"],["12","اثْنَا عَشَرَ شَهْرًا","اثْنَتَا عَشْرَةَ صَفْحَةً","Ед. ч. вин. п. (ـًا)"],["13–19","خَمْسَةَ عَشَرَ دِينَارًا","خَمْسَ عَشْرَةَ صَفْحَةً","Ед. ч. вин. п. (ـًا)"],["20–90","عِشْرُونَ دِينَارًا","ثَلَاثُونَ صَفْحَةً","Ед. ч. вин. п. (ـًا)"],["21–99","خَمْسَةٌ وَعِشْرُونَ طَالِبًا","خَمْسٌ وَعِشْرُونَ دَقِيقَةً","Ед. ч. вин. п. (ـًا)"],["100","مِائَةُ كِتَابٍ","مِائَةُ صَفْحَةٍ","Ед. ч. род. п. (ـٍ)"]]}]'::jsonb,
    '[{"left":"عِشْرُونَ صَفْحَةً (ед. ч. вин. п.)","right":"مِائَةُ صَفْحَةٍ (ед. ч. род. п.)","note":"После 11–99 исчисляемое стоит в винительном падеже (صَفْحَةً), а после 100 (مِائَةٌ) — в родительном (صَفْحَةٍ)!"}]'::jsonb,
    '[{"ar":"اشْتَرَيْتُ كِتَابًا بِخَمْسَةَ عَشَرَ دِينَارًا وَقَرَأْتُ مِنْهُ ثَلَاثِينَ صَفْحَةً.","ru":"Я купил(а) книгу за пятнадцать динаров и прочитал(а) из неё тридцать страниц."},{"ar":"فِي الْمَكْتَبَةِ مِائَةُ كِتَابٍ وَاثْنَتَا عَشْرَةَ طَالِبَةً.","ru":"В библиотеке сто книг и двенадцать студенток."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les10, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильную форму для «двенадцать месяцев» (شَهْرٌ — м.р.):', 'فِي السَّنَةِ ___ شَهْرًا.',
     '{"options":["اثْنَا عَشَرَ","اثْنَتَا عَشْرَةَ","اثْنَا عَشْرَةَ","اثْنَتَا عَشَرَ"],"correct":0}'::jsonb,
     'У числа 12 обе части согласуются с родом исчисляемого: شَهْرٌ м.р. → اثْنَا عَشَرَ شَهْرًا.', 1, 'published'),
    (v_les10, v_s_ex, 'fill_blank', 'grammar_vocab', '2. Вставьте правильную форму слова «страница» после числа 20: «قَرَأْتُ عِشْرِينَ ___ .»', 'قَرَأْتُ عِشْرِينَ ___ .',
     '{"options":["صَفْحَةً","صَفَحَاتٍ","صَفْحَةٍ","صَفْحَةٌ"],"correct":0}'::jsonb,
     'После чисел 11–99 исчисляемое всегда стоит в единственном числе винительного падежа: صَفْحَةً.', 2, 'published'),
    (v_les10, v_s_ex, 'grammar_choice', 'grammar_vocab', '3. Выберите верную форму для «пятнадцать страниц» (صَفْحَةٌ — ж.р.):', 'قَرَأَتْ مَرْيَمُ ___ صَفْحَةً.',
     '{"options":["خَمْسَ عَشْرَةَ","خَمْسَةَ عَشَرَ","خَمْسَةَ عَشْرَةَ","خَمْسَ عَشَرَ"],"correct":0}'::jsonb,
     'Для 13–19 первая часть противоположного рода (خَمْسَ без ة), а вторая совпадает (عَشْرَةَ с ة): خَمْسَ عَشْرَةَ صَفْحَةً.', 3, 'published'),
    (v_les10, v_s_ex, 'ar2ru', 'grammar_vocab', '4. Как переводится фраза «ثَمَنُهُ سِتُّونَ دِينَارًا»?', 'ثَمَنُهُ سِتُّونَ دِينَارًا',
     '{"options":["его цена — шестьдесят динаров","его цена — семьдесят динаров","его цена — шестнадцать динаров","его цена — сто динаров"],"correct":0}'::jsonb,
     'ثَمَنُهُ — «его цена», سِتُّونَ — «шестьдесят».', 4, 'published'),
    (v_les10, v_s_ex, 'translate_sentence', 'writing', '5. Переведите на арабский: «В библиотеке сто книг»', NULL,
     '{"accepted":["فِي الْمَكْتَبَةِ مِائَةُ كِتَابٍ","في المكتبة مائة كتاب","فِي الْمَكْتَبَةِ مِئَةُ كِتَابٍ"],"hint_words":["فِي","الْمَكْتَبَةِ","مِائَةُ","كِتَابٍ"]}'::jsonb,
     'После مِائَةٌ исчисляемое ставится в ед. ч. родительного падежа: مِائَةُ كِتَابٍ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 11 (L3): Порядковые числительные, даты и месяцы хиджры
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c3, 11,
    'Урок 11 · Порядковые числительные (الْأَوَّلُ، الثَّانِي، الثَّالِثُ), даты и месяцы хиджры',
    'الدَّرْسُ الْحَادِيَ عَشَرَ: الْأَعْدَادُ التَّرْتِيبِيَّةُ وَالتَّارِيخُ وَالشُّهُورُ الْهِجْرِيَّةُ',
    'standard',
    'Образование и согласование порядковых числительных от 1-го до 10-го (الْأَوَّلُ / الْأُولَى … الْعَاشِرُ / الْعَاشِرَةُ), указание дат, расписания уроков и двенадцати месяцев исламского календаря хиджры.',
    20, 'published', 11
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 11
  RETURNING id INTO v_les11;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les11;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les11;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les11;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les11;
  DELETE FROM public.exercises WHERE lesson_id = v_les11;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les11, 'dialog', 'Мужской диалог · Расписание экзаменов и даты по хиджре', 'الْحِوَارُ الْأَوَّلُ (لِلرِّجَالِ): جَدْوَلُ الِاخْتِبَارَاتِ وَالتَّارِيخُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les11, 'dialog', 'Женский диалог · Порядок уроков и месяцы исламского года', 'الْحِوَارُ الثَّانِي (لِلنِّسَاءِ): الْحِصَصُ وَالشُّهُورُ الْهِجْرِيَّةُ', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les11, 'vocabulary', 'Словарь урока', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les11, 'grammar', 'Грамматика', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les11, 'exercises', 'Упражнения', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les11, 'final_check', 'Итоговая проверка', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    -- Мужской диалог (6 реплик: mansur, yasir, tariq)
    (v_les11, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'يَا أُسْتَاذُ، مَا التَّارِيخُ الْيَوْمَ بِالتَّقْوِيمِ الْهِجْرِيِّ؟', 'Устаз, какое сегодня число по календарю хиджры?', 1),
    (v_les11, v_s_d1, v_mansur, 'b', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'الْيَوْمُ هُوَ الْيَوْمُ الْخَامِسُ مِنْ شَهْرِ رَجَبَ، وَهُوَ الشَّهْرُ السَّابِعُ فِي السَّنَةِ الْهِجْرِيَّةِ.', 'Сегодня пятый день месяца раджаб, а это седьмой месяц в году хиджры.', 2),
    (v_les11, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'وَمَتَى يَبْدَأُ الِاخْتِبَارُ الْأَوَّلُ لِلْفَصْلِ الثَّالِثِ؟', 'А когда начинается первый экзамен по третьей главе?', 3),
    (v_les11, v_s_d1, v_mansur, 'b', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'الِاخْتِبَارُ الْأَوَّلُ فِي الْيَوْمِ الْعَاشِرِ مِنْ رَجَبَ، وَالِاخْتِبَارُ الثَّانِي فِي الْأَوَّلِ مِنْ شَعْبَانَ.', 'Первый экзамен десятого раджаба, а второй экзамен — первого шаабана.', 4),
    (v_les11, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'وَشَهْرُ رَمَضَانَ هُوَ الشَّهْرُ التَّاسِعُ، فَنَحْنُ نَسْتَعِدُّ لَهُ مُنْذُ الْآنَ.', 'А месяц рамадан — девятый месяц, и мы готовимся к нему уже сейчас.', 5),
    (v_les11, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'أَحْسَنْتَ يَا يَاسِرُ! سَأَكْتُبُ جَمِيعَ الْمَوَاعِيدِ فِي الصَّفْحَةِ الْأُولَى مِنْ دَفْتَرِي.', 'Молодец, Ясир! Я запишу все даты на первой странице своей тетради.', 6),
    -- Женский диалог (6 реплик: salma, maryam, amina)
    (v_les11, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'مَا تَرْتِيبُ الْحِصَصِ فِي جَدْوَلِنَا الْيَوْمَ يَا مَرْيَمُ؟', 'Какой порядок занятий в нашем расписании сегодня, Марьям?', 1),
    (v_les11, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'الْحِصَّةُ الْأُولَى لِلْقِرَاءَةِ، وَالْحِصَّةُ الثَّانِيَةُ لِلنَّحْوِ، وَالْحِصَّةُ الثَّالِثَةُ لِلْمُحَادَثَةِ.', 'Первое занятие — чтение, второе занятие — грамматика, а третье занятие — разговорная речь.', 2),
    (v_les11, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'وَفِي السَّاعَةِ الرَّابِعَةِ عَصْرًا تَبْدَأُ حَلْقَةُ تَحْفِيظِ الْقُرْآنِ الْكَرِيمِ.', 'А в четвёртом часу после полудня начинается кружок заучивания Благородного Корана.', 3),
    (v_les11, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'مُمْتَازٌ! وَمَا الشَّهْرُ الْأَوَّلُ وَالشَّهْرُ الثَّانِي عَشَرَ فِي التَّقْوِيمِ الْهِجْرِيِّ؟', 'Отлично! А какой первый и какой двенадцатый месяц в календаре хиджры?', 4),
    (v_les11, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'الشَّهْرُ الْأَوَّلُ هُوَ الْمُحَرَّمُ، وَالشَّهْرُ الثَّانِي هُوَ صَفَرُ، وَالشَّهْرُ الثَّانِي عَشَرَ هُوَ ذُو الْحِجَّةِ.', 'Первый месяц — мухаррам, второй месяц — сафар, а двенадцатый месяц — зуль-хиджжа.', 5),
    (v_les11, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'وَشَهْرُ شَوَّالٍ هُوَ الشَّهْرُ الْعَاشِرُ، وَفِيهِ عِيدُ الْفِطْرِ الْمُبَارَكُ.', 'А месяц шавваль — десятый месяц, и в нём благословенный праздник Ид аль-Фитр.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('الْأَوَّلُ / الْأُولَى', 'первый / первая', 'аль-аввалю / аль-ууляя', 'adj', NULL, NULL, 'أ و ل', 'Особая форма порядкового числа 1: الْيَوْمُ الْأَوَّلُ / الْحِصَّةُ الْأُولَى', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('الثَّانِي / الثَّانِيَةُ', 'второй / вторая', 'ас-саании / ас-саанияту', 'adj', NULL, NULL, 'ث ن ي', 'Согласуется с существительным: الْفَصْلُ الثَّانِي / السَّاعَةُ الثَّانِيَةُ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('الثَّالِثُ / الثَّالِثَةُ', 'третий / третья', 'ас-саалису / ас-саалисату', 'adj', NULL, NULL, 'ث ل ث', 'По модели فَاعِلٌ (от 2-го до 10-го): الرَّابِعُ، الْخَامِسُ، السَّادِسُ، السَّابِعُ، الثَّامِنُ، التَّاسِعُ، الْعَاشِرُ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('تَارِيخٌ', 'дата; история', 'таариихун', 'noun', 'm', 'تَوَارِيخُ', 'أ ر خ', 'مَا التَّارِيخُ الْيَوْمَ؟ — Какое сегодня число?', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('تَقْوِيمٌ', 'календарь', 'таквиимун', 'noun', 'm', 'تَقَاوِيمُ', 'ق و م', 'التَّقْوِيمُ الْهِجْرِيُّ — календарь хиджры', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('جَدْوَلٌ', 'расписание, таблица', 'джадвалюн', 'noun', 'm', 'جَدَاوِلُ', 'ج د و ل', 'جَدْوَلُ الدُّرُوسِ — расписание уроков', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مَوْعِدٌ', 'назначенное время, срок, дата', 'мав‘идун', 'noun', 'm', 'مَوَاعِيدُ', 'و ع د', 'مَوْعِدُ الِاخْتِبَارِ — дата экзамена', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('تَرْتِيبٌ', 'порядок, очерёдность', 'тартиибун', 'noun', 'm', 'تَرْتِيبَاتٌ', 'ر ت ب', 'الْأَعْدَادُ التَّرْتِيبِيَّةُ — порядковые числительные', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les11, w1, true, 1), (v_les11, w2, true, 2), (v_les11, w3, true, 3), (v_les11, w4, true, 4),
    (v_les11, w5, true, 5), (v_les11, w6, true, 6), (v_les11, w7, true, 7), (v_les11, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'الْمُحَرَّمُ هُوَ الشَّهْرُ الْأَوَّلُ، وَالْحِصَّةُ الْأُولَى تَبْدَأُ صَبَاحًا.', 'Мухаррам — первый месяц, а первое занятие начинается утром.', 1),
    (w4, 'مَا التَّارِيخُ الْيَوْمَ؟ — الْيَوْمُ السَّابِعُ مِنْ شَعْبَانَ.', 'Какое сегодня число? — Седьмое шаабана.', 1),
    (w6, 'نَظَّمْتُ جَدْوَلَ الدِّرَاسَةِ لِلْفَصْلِ الثَّالِثِ.', 'Я составил(а) расписание учёбы для третьей главы.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les11, v_s_gr,
    'Порядковые числительные (الْأَعْدَادُ التَّرْتِيبِيَّةُ), даты и 12 месяцев хиджры',
    'الْأَعْدَادُ التَّرْتِيبِيَّةُ وَالشُّهُورُ الْهِجْرِيَّةُ',
    'В отличие от количественных числительных 3–10, **порядковые числительные** («первый, второй, третий…») ведут себя как **прилагательные (نَعْتٌ)**:\n- Ставятся **после** определяемого слова.\n- **Полностью согласуются** с ним в роде, определённости и падеже!\n- От 2-го до 10-го образуются по единой модели **`فَاعِلٌ`** (м.р.) / **`فَاعِلَةٌ`** (ж.р.). Особую форму имеет только «первый / первая»: **`الْأَوَّلُ / الْأُولَى`**.\n- В датах используется конструкция: `الْيَوْمُ الْخَامِسُ مِنْ شَهْرِ رَجَبَ` (*пятый день месяца раджаб*). В часах: `السَّاعَةُ الرَّابِعَةُ` (*четвёртый час*, т.к. `السَّاعَةُ` ж.р.).',
    '[{"caption":"Порядковые числительные 1–10 и 12 месяцев хиджры","headers":["№","М.р. (الْيَوْمُ / الشَّهْرُ)","Ж.р. (الْحِصَّةُ / السَّاعَةُ)","Месяц хиджры"],"rows":[["1-й","الْأَوَّلُ","الْأُولَى","١. الْمُحَرَّمُ"],["2-й","الثَّانِي","الثَّانِيَةُ","٢. صَفَرُ"],["3-й","الثَّالِثُ","الثَّالِثَةُ","٣. رَبِيعٌ الْأَوَّلُ"],["4-й","الرَّابِعُ","الرَّابِعَةُ","٤. رَبِيعٌ الْآخِرُ"],["5-й","الْخَامِسُ","الْخَامِسَةُ","٥. جُمَادَى الْأُولَى"],["6-й","السَّادِسُ","السَّادِسَةُ","٦. جُمَادَى الْآخِرَةُ"],["7-й","السَّابِعُ","السَّابِعَةُ","٧. رَجَبُ"],["8-й","الثَّامِنُ","الثَّامِنَةُ","٨. شَعْبَانُ"],["9-й","التَّاسِعُ","التَّاسِعَةُ","٩. رَمَضَانُ"],["10-й","الْعَاشِرُ","الْعَاشِرَةُ","١٠. شَوَّالُ (١١ ذُو الْقَعْدَةِ، ١٢ ذُو الْحِجَّةِ)"]]}]'::jsonb,
    '[{"left":"ثَلَاثُ حِصَصٍ (количественное — противоположный род)","right":"الْحِصَّةُ الثَّالِثَةُ (порядковое — совпадает в роде!)","note":"Не путайте: количественные 3–10 имеют противоположный род, а порядковые всегда совпадают с определяемым словом!"}]'::jsonb,
    '[{"ar":"الْيَوْمُ الْأَوَّلُ مِنْ رَمَضَانَ يَوْمٌ مُبَارَكٌ.","ru":"Первый день рамадана — благословенный день."},{"ar":"الصَّفْحَةُ الْأُولَى مِنَ الْكِتَابِ سَهْلَةٌ، وَالْحِصَّةُ السَّادِسَةُ لِلْمُرَاجَعَةِ.","ru":"Первая страница книги лёгкая, а шестое занятие — для повторения."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les11, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите правильную форму для «первая страница» (الصَّفْحَةُ — ж.р.):', 'قَرَأْتُ الصَّفْحَةَ ___ مِنَ الدَّرْسِ.',
     '{"options":["الْأُولَى","الْأَوَّلَ","الْوَاحِدَ","أَوَّلٌ"],"correct":0}'::jsonb,
     'Женский род порядкового числительного «первая» — الْأُولَى.', 1, 'published'),
    (v_les11, v_s_ex, 'fill_blank', 'grammar_vocab', '2. Вставьте порядковое числительное «девятый» в фразу о месяце рамадан:', 'شَهْرُ رَمَضَانَ هُوَ الشَّهْرُ ___ فِي السَّنَةِ الْهِجْرِيَّةِ.',
     '{"options":["التَّاسِعُ","التَّاسِعَةُ","تِسْعَةُ","تِسْعُ"],"correct":0}'::jsonb,
     'الشَّهْرُ — м.р. определённое, поэтому порядковое числительное полностью согласуется: التَّاسِعُ.', 2, 'published'),
    (v_les11, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Что означает фраза «الْحِصَّةُ الثَّالِثَةُ»?', 'الْحِصَّةُ الثَّالِثَةُ',
     '{"options":["третье занятие (урок)","три занятия","второе занятие","тринадцатое занятие"],"correct":0}'::jsonb,
     'الْحِصَّةُ — «занятие/урок» (ж.р.), الثَّالِثَةُ — «третье».', 3, 'published'),
    (v_les11, v_s_ex, 'grammar_choice', 'grammar_vocab', '4. Какой месяц является первым в календаре хиджры?', 'الشَّهْرُ الْأَوَّلُ فِي التَّقْوِيمِ الْهِجْرِيِّ هُوَ:',
     '{"options":["الْمُحَرَّمُ","رَمَضَانُ","رَجَبُ","ذُو الْحِجَّةِ"],"correct":0}'::jsonb,
     'Год по хиджре начинается с месяца الْمُحَرَّمُ (мухаррам) и завершается месяцем ذُو الْحِجَّةِ.', 4, 'published'),
    (v_les11, v_s_ex, 'translate_sentence', 'writing', '5. Переведите на арабский: «Сегодня пятый день месяца раджаб»', NULL,
     '{"accepted":["الْيَوْمُ الْخَامِسُ مِنْ شَهْرِ رَجَبَ","اليوم الخامس من شهر رجب","الْيَوْمُ هُوَ الْيَوْمُ الْخَامِسُ مِنْ شَهْرِ رَجَبَ"],"hint_words":["الْيَوْمُ","الْخَامِسُ","مِنْ","شَهْرِ","رَجَبَ"]}'::jsonb,
     'الْيَوْمُ الْخَامِسُ مِنْ شَهْرِ رَجَبَ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 12 (L3 · Книжное чтение): «Двенадцать месяцев года и ценность времени» + Коран 9:36
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c3, 12,
    'Урок 12 · Чтение: «Двенадцать месяцев года и ценность времени»',
    'الدَّرْسُ الثَّانِيَ عَشَرَ (قِرَاءَةٌ): اثْنَا عَشَرَ شَهْرًا وَقِيمَةُ الْوَقْتِ',
    'reading',
    'Связный текст о двенадцати месяцах исламского года, четырёх запретных месяцах и ценности времени, опирающийся на аят 36 суры «Ат-Тауба» (9:36) и закрепляющий всю систему числительных и дат Модуля 3.1.',
    22, 'published', 12
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET
    title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, lesson_type = 'reading', summary = EXCLUDED.summary, status = 'published', sort = 12
  RETURNING id INTO v_les12;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les12;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les12;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les12;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les12;
  DELETE FROM public.exercises WHERE lesson_id = v_les12;
  DELETE FROM public.content_source_links WHERE lesson_id = v_les12;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_tawba, v_les12, 'lesson', v_les12);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les12, 'text', 'Текст для чтения · Двенадцать месяцев года и ценность времени', 'النَّصُّ: اثْنَا عَشَرَ شَهْرًا وَقِيمَةُ الْوَقْتِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les12, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les12, 'grammar', 'Грамматический итог Главы 3 и Модуля 3.1', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les12, 'exercises', 'Понимание текста и закрепление', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les12, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les12, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'الْوَقْتُ نِعْمَةٌ عَظِيمَةٌ مِنْ نِعَمِ اللَّهِ عَلَى الْإِنْسَانِ، وَبِهِ تَتِمُّ الْأَعْمَالُ الصَّالِحَةُ.', 'Время — великая милость из милостей Аллаха к человеку, и благодаря ему совершаются благие дела.', 1),
    (v_les12, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'قَالَ اللَّهُ تَعَالَى فِي سُورَةِ التَّوْبَةِ: ﴿إِنَّ عِدَّةَ الشُّهُورِ عِنْدَ اللَّهِ اثْنَا عَشَرَ شَهْرًا فِي كِتَابِ اللَّهِ يَوْمَ خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ مِنْهَا أَرْبَعَةٌ حُرُمٌ﴾.', 'Всевышний Аллах сказал в суре «Ат-Тауба»: «Поистине, число месяцев у Аллаха — двенадцать месяцев по Писанию Аллаха с того дня, как Он сотворил небеса и землю. Из них четыре — запретных».', 2),
    (v_les12, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'وَالْأَشْهُرُ الْحُرُمُ الْأَرْبَعَةُ هِيَ: ذُو الْقَعْدَةِ، وَذُو الْحِجَّةِ، وَالْمُحَرَّمُ، وَرَجَبُ.', 'А четыре запретных месяца — это зуль-каада, зуль-хиджжа, мухаррам и раджаб.', 3),
    (v_les12, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'فِي كُلِّ شَهْرٍ تِسْعَةٌ وَعِشْرُونَ أَوْ ثَلَاثُونَ يَوْمًا، وَفِي كُلِّ يَوْمٍ أَرْبَعٌ وَعِشْرُونَ سَاعَةً.', 'В каждом месяце двадцать девять или тридцать дней, а в каждом дне двадцать четыре часа.', 4),
    (v_les12, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'فَالطَّالِبُ الْعَاقِلُ يُنَظِّمُ وَقْتَهُ بَيْنَ الْعِبَادَةِ وَطَلَبِ الْعِلْمِ، وَيَقْرَأُ كُلَّ يَوْمٍ ثَلَاثِينَ دَقِيقَةً عَلَى الْأَقَلِّ.', 'Поэтому разумный студент упорядочивает своё время между поклонением и поиском знания и читает каждый день как минимум тридцать минут.', 5),
    (v_les12, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'هٰكَذَا نُتِمُّ الْمُودُولَ الْأَوَّلَ مِنَ الْمُسْتَوَى الثَّالِثِ بِفَضْلِ اللَّهِ، وَنَسْتَعِدُّ لِلْخُطْوَةِ التَّالِيَةِ بِهِمَّةٍ عَالِيَةٍ.', 'Так мы завершаем первый модуль третьего уровня по милости Аллаха и готовимся к следующему шагу с высоким устремлением.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('عِدَّةٌ', 'число, количество, счёт', '‘иддатун', 'noun', 'f', 'عِدَدٌ', 'ع د د', 'В аяте 9:36: إِنَّ عِدَّةَ الشُّهُورِ — «Поистине, число месяцев»', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('شَهْرٌ', 'месяц', 'шахрун', 'noun', 'm', 'شُهُورٌ / أَشْهُرٌ', 'ش ه ر', 'اثْنَا عَشَرَ شَهْرًا — двенадцать месяцев', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('حُرُمٌ', 'запретные, священные (мн. ч. от حَرَامٌ)', 'хурумун', 'adj', NULL, NULL, 'ح ر م', 'الْأَشْهُرُ الْحُرُمُ — четыре запретных месяца (зуль-каада, зуль-хиджжа, мухаррам, раджаб)', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('قِيمَةٌ', 'ценность, значение, стоимость', 'кииматун', 'noun', 'f', 'قِيَمٌ', 'ق و م', 'قِيمَةُ الْوَقْتِ — ценность времени (идафа)', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('نِعْمَةٌ', 'милость, благо', 'ни‘матун', 'noun', 'f', 'نِعَمٌ', 'ن ع م', 'نِعْمَةٌ عَظِيمَةٌ — великая милость', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('يُنَظِّمُ', 'он упорядочивает, организует', 'юназзиму', 'verb', NULL, NULL, 'ن ظ م', 'Порода II: نَظَّمَ — يُنَظِّمُ (يُنَظِّمُ وَقْتَهُ — организует своё время)', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('هِمَّةٌ', 'устремление, рвение, целеустремлённость', 'химматун', 'noun', 'f', 'هِمَمٌ', 'ه م م', 'بِهِمَّةٍ عَالِيَةٍ — с высоким устремлением', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('عَلَى الْأَقَلِّ', 'как минимум, по меньшей мере', '‘аля-ль-акалли', 'phrase', NULL, NULL, 'ق ل ل', 'Устойчивое выражение: ثَلَاثِينَ دَقِيقَةً عَلَى الْأَقَلِّ', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les12, w1, true, 1), (v_les12, w2, true, 2), (v_les12, w3, true, 3), (v_les12, w4, true, 4),
    (v_les12, w5, true, 5), (v_les12, w6, true, 6), (v_les12, w7, true, 7), (v_les12, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w4, 'الْمُسْلِمُ يَعْرِفُ قِيمَةَ الْوَقْتِ فِي حَيَاتِهِ.', 'Мусульманин знает ценность времени в своей жизни.', 1),
    (w6, 'يُنَظِّمُ الطَّالِبُ وَقْتَهُ بَيْنَ الدِّرَاسَةِ وَالرَّاحَةِ.', 'Студент организует своё время между учёбой и отдыхом.', 1),
    (w7, 'طَلَبُ الْعِلْمِ يَحْتَاجُ إِلَى هِمَّةٍ عَالِيَةٍ وَصَبْرٍ.', 'Поиск знания требует высокого устремления и терпения.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les12, v_s_gr,
    'Разбор аята 9:36 и сводный итог Модуля 3.1',
    'تَحْلِيلُ الْآيَةِ وَخُلَاصَةُ الْمُودُولِ ٣.١',
    'Аят 36 суры «Ат-Тауба» — классический коранический пример, объединяющий сразу **три** темы нашего Модуля 3.1:\n- **Идафа (الْإِضَافَةُ):** `عِدَّةَ الشُّهُورِ` (*число месяцев*), `كِتَابِ اللَّهِ` (*Писание Аллаха*).\n- **Множественное число:** `الشُّهُورِ` (ломаное мн. ч. от `شَهْرٌ`), `السَّمَاوَاتِ` (целое ж.р. мн. ч. от `سَمَاءٌ`).\n- **Числительные:** `اثْنَا عَشَرَ شَهْرًا` (*двенадцать месяцев* — обе части в м.р., исчисляемое `شَهْرًا` в ед. ч. вин. п.) и `أَرْبَعَةٌ حُرُمٌ` (*четыре запретных* — с `ة`, потому что подразумевается `أَشْهُرٍ`, от м.р. `شَهْرٌ`).',
    '[{"caption":"Итоги Модуля 3.1 · Три столпа именной грамматики","headers":["Глава","Ключевая тема","Эталонный пример"],"rows":[["Глава 1","Идафа (الْإِضَافَةُ) и падежи имён","كِتَابُ الطَّالِبِ / قِيمَةُ الْوَقْتِ"],["Глава 2","Целое и ломаное множественное число","الْمُعَلِّمُونَ / الطَّالِبَاتُ / الشُّهُورُ"],["Глава 3","Числительные 1–100, порядковые и даты","ثَلَاثَةُ طُلَّابٍ / اثْنَا عَشَرَ شَهْرًا / الشَّهْرُ الْأَوَّلُ"]]}]'::jsonb,
    '[{"left":"اثْنَا عَشَرَ شَهْرًا (число 12 — совпадение рода)","right":"مِنْهَا أَرْبَعَةٌ حُرُمٌ (число 4 — противоположный род к شَهْرٌ)","note":"В одном аяте Корана наглядно показаны оба главных правила арабских числительных!"}]'::jsonb,
    '[{"ar":"فِي السَّنَةِ اثْنَا عَشَرَ شَهْرًا، مِنْهَا أَرْبَعَةٌ حُرُمٌ.","ru":"В году двенадцать месяцев, из них четыре запретных."},{"ar":"فِي الْيَوْمِ أَرْبَعٌ وَعِشْرُونَ سَاعَةً، فَنَظِّمْ وَقْتَكَ جَيِّدًا.","ru":"В дне двадцать четыре часа, так организуй же своё время хорошо."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les12, v_s_ex, 'reading_comprehension', 'reading', '1. Прочитайте аят 9:36 и ответьте: сколько запретных месяцев (أَشْهُرٌ حُرُمٌ) среди двенадцати месяцев года?', 'إِنَّ عِدَّةَ الشُّهُورِ عِنْدَ اللَّهِ اثْنَا عَشَرَ شَهْرًا ... مِنْهَا أَرْبَعَةٌ حُرُمٌ',
     '{"passage_ru":"Поистине, число месяцев у Аллаха — двенадцать месяцев... Из них четыре — запретных.","options":["четыре (ذُو الْقَعْدَةِ، ذُو الْحِجَّةِ، الْمُحَرَّمُ، رَجَبُ)","три (رَمَضَانُ، شَوَّالُ، صَفَرُ)","два (رَجَبُ وَشَعْبَانُ)","пять месяцев"],"correct":0}'::jsonb,
     'Из двенадцати месяцев года четыре являются запретными: зуль-каада, зуль-хиджжа, мухаррам и раджаб.', 1, 'published'),
    (v_les12, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Что означает выражение «قِيمَةُ الْوَقْتِ»?', 'قِيمَةُ الْوَقْتِ',
     '{"options":["ценность времени","расписание уроков","начало месяца","продолжительность года"],"correct":0}'::jsonb,
     'قِيمَةٌ — «ценность», الْوَقْتُ — «время». Вместе образуют идафу: قِيمَةُ الْوَقْتِ.', 2, 'published'),
    (v_les12, v_s_ex, 'fill_blank', 'grammar_vocab', '3. Дополните предложение из текста: «فِي كُلِّ يَوْمٍ ___ وَعِشْرُونَ سَاعَةً.» (24 часа, سَاعَةٌ — ж.р.):', 'فِي كُلِّ يَوْمٍ ___ وَعِشْرُونَ سَاعَةً.',
     '{"options":["أَرْبَعٌ","أَرْبَعَةٌ","رَابِعٌ","أَرْبَعَةَ"],"correct":0}'::jsonb,
     'В составном числе 24 единица «четыре» подчиняется правилу противоположного рода: سَاعَةٌ ж.р. → أَرْبَعٌ без ة.', 3, 'published'),
    (v_les12, v_s_ex, 'grammar_choice', 'grammar_vocab', '4. Почему в аяте 9:36 слово «شَهْرًا» стоит в единственном числе винительного падежа?', 'اثْنَا عَشَرَ شَهْرًا',
     '{"options":["После числительных 11–99 исчисляемое всегда стоит в ед. ч. вин. п. (تَمْيِيزٌ)","Потому что это подлежащее предложения","Потому что перед ним стоит предлог родительного падежа","Потому что слово شَهْرٌ не имеет множественного числа"],"correct":0}'::jsonb,
     'После чисел от 11 до 99 исчисляемое (تَمْيِيزُ الْعَدَدِ) всегда ставится в единственном числе винительного падежа.', 4, 'published'),
    (v_les12, v_s_ex, 'translate_sentence', 'writing', '5. Переведите на арабский: «Разумный студент организует своё время»', NULL,
     '{"accepted":["الطَّالِبُ الْعَاقِلُ يُنَظِّمُ وَقْتَهُ","الطالب العاقل ينظم وقته","يُنَظِّمُ الطَّالِبُ الْعَاقِلُ وَقْتَهُ","ينظم الطالب العاقل وقته"],"hint_words":["الطَّالِبُ","الْعَاقِلُ","يُنَظِّمُ","وَقْتَهُ"]}'::jsonb,
     'الطَّالِبُ الْعَاقِلُ يُنَظِّمُ وَقْتَهُ.', 5, 'published');

  -- Экзамен Главы 3 (Уровень 3)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000313',
    'chapter', v_l3, v_m31, v_c3,
    'Экзамен после Главы 3 (Уровень 3) · Числительные, даты и время',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';

  -- Итоговый экзамен Модуля 3.1
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000310',
    'module', v_l3, v_m31, NULL,
    'Итоговый экзамен Модуля 3.1 · Идафа, множественное число и числительные',
    '{"question_count": 18}'::jsonb, 25, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, status = 'published';
END $$;
