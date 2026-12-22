-- ============================================================================
-- ARABIC ROOM — Уровень 3 (Базовый I) · Модуль 3.1
-- Глава 1 (Уроки 1–4): «Идафа (الْإِضَافَةُ) и три падежа имён»
--   • Урок 1: Идафа (الْإِضَافَةُ): книга ученика и дверь мечети
--   • Урок 2: Три падежа имён (الرَّفْعُ / النَّصْبُ / الْجَرُّ) в идафе
--   • Урок 3: Цепочки идафы и определение к идафе (كِتَابُ الطَّالِبِ الْجَدِيدُ)
--   • Урок 4 (Книжное чтение): «Библиотека знания и дом Корана» + Коран 1:1–4
--   • Экзамен после Главы 1 (Уровень 3)
-- ============================================================================

DO $$
DECLARE
  v_l3 integer;
  v_m31 integer;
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
  v_s_d2 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_fatiha uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer;
BEGIN
  SELECT id INTO v_l3 FROM public.levels WHERE number = 3;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  -- Модуль 3.1 Уровня 3
  INSERT INTO public.modules (level_id, number, title, title_ar, description, objectives, status, sort)
  VALUES (
    v_l3, 1,
    'Модуль 3.1 · Идафа, множественное число и числительные',
    'الْوَحْدَةُ الْأُولَى: الْإِضَافَةُ وَالْجُمُوعُ وَالْأَعْدَادُ',
    'Фундаментальный модуль Уровня 3 (Базовый I): глубокое освоение идафы (الْإِضَافَةُ), трёх падежей имён (الرَّفْعُ، النَّصْبُ، الْجَرُّ), цепочек идафы и согласованных определений к ним, а также всех типов множественного числа (правильного и ломаного) и правил согласования числительных.',
    '["Уверенно строить несогласованные определения (الْإِضَافَةُ) без артикля и танвина у первого члена", "Различать и правильно огласовывать три падежа имён (الرَّفْعُ، النَّصْبُ، الْجَرُّ) в составе предложения и идафы", "Строить многозвенные цепочки идафы и точно ставить определения к первому или второму её члену", "Образовывать и узнавать в тексте правильное и ломаное множественное число имён", "Правильно согласовывать арабские числительные с исчисляемым в роде, числе и падеже"]'::jsonb,
    'published', 1
  )
  ON CONFLICT (level_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    description = EXCLUDED.description,
    objectives = EXCLUDED.objectives,
    status = 'published',
    sort = 1
  RETURNING id INTO v_m31;

  -- Глава 1 Модуля 3.1
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m31, 1,
    'Глава 1 · Идафа (الْإِضَافَةُ) и три падежа имён',
    'الْفَصْلُ الْأَوَّلُ: الْإِضَافَةُ وَالْإِعْرَابُ',
    'Конструкция идафы (الْمُضَافُ وَالْمُضَافُ إِلَيْهِ), падежная система арабских имён (الرَّفْعُ / النَّصْبُ / الْجَرُّ), цепочки идафы и определение к идафе',
    'published', 1
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 1
  RETURNING id INTO v_c1;

  -- Верифицированный исламский первоисточник (Shamela: Коран 1:1–4)
  v_src_fatiha := '11111111-1111-4111-a111-000000000301'::uuid;
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    v_src_fatiha, 'quran',
    'Коран · Сура 1 «Аль-Фатиха (Открывающая)», аяты 1–4',
    'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ',
    'Во имя Аллаха, Милостивого, Милосердного! Хвала Аллаху, Господу миров, Милостивому, Милосердному, Властелину Дня воздаяния!',
    1, 'الفاتحة', 'Аль-Фатиха (Открывающая)', 1, 4,
    'shamela', 'quran:1:1-4 (aya_ids=1-4)',
    true, 'verified', now(), 'Сверено по Shamela Mushaf Hafs (aya_ids=1–4).'
  )
  ON CONFLICT (id) DO UPDATE SET
    ar_text = EXCLUDED.ar_text,
    ru_translation = EXCLUDED.ru_translation,
    verification_status = 'verified';

  -- ==========================================================================
  -- УРОК 1 (L3): Идафа (الْإِضَافَةُ): книга ученика и дверь мечети
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c1, 1,
    'Урок 1 · Идафа (الْإِضَافَةُ): книга ученика и дверь мечети',
    'الدَّرْسُ الْأَوَّلُ: الْإِضَافَةُ — كِتَابُ الطَّالِبِ وَبَابُ الْمَسْجِدِ',
    'standard',
    'Знакомство с конструкцией идафы (الْمُضَافُ + الْمُضَافُ إِلَيْهِ): отсутствие артикля الـ и танвина у первого слова и обязательный родительный падеж (кясра) у второго слова.',
    20, 'published', 1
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
  VALUES (v_les1, 'dialog', 'Мужской диалог · У входа в мечеть и учебный класс', 'الْحِوَارُ الْأَوَّلُ: عِنْدَ بَابِ الْمَسْجِدِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les1, 'dialog', 'Женский диалог · В библиотеке института', 'الْحِوَارُ الثَّانِي: فِي مَكْتَبَةِ الْمَعْهَدِ', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les1, 'vocabulary', 'Словарь урока', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les1, 'grammar', 'Грамматика', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les1, 'exercises', 'Упражнения', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les1, 'final_check', 'Итоговая проверка', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    -- Мужской диалог (6 реплик)
    (v_les1, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'السَّلَامُ عَلَيْكُمْ يَا طُلَّابُ، أَيْنَ مِفْتَاحُ الْقَاعَةِ؟', 'Мир вам, ученики, где ключ от аудитории?', 1),
    (v_les1, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'وَعَلَيْكُمُ السَّلَامُ يَا أُسْتَاذُ، مِفْتَاحُ الْقَاعَةِ عِنْدَ حَارِسِ الْمَعْهَدِ.', 'И вам мир, устаз, ключ от аудитории у дежурного института.', 2),
    (v_les1, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'وَهٰذَا كِتَابُ الطَّالِبِ وَدَفْتَرُ النَّحْوِ عَلَى مَكْتَبِ الْأُسْتَاذِ.', 'А вот книга ученика и тетрадь по грамматике на столе устаза.', 3),
    (v_les1, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَحْسَنْتُمَا! وَمَتَى يُفْتَحُ بَابُ الْمَسْجِدِ لِصَلَاةِ الظُّهْرِ؟', 'Молодцы! А когда открывается дверь мечети к полуденной молитве?', 4),
    (v_les1, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'بَابُ الْمَسْجِدِ مَفْتُوحٌ قَبْلَ أَذَانِ الظُّهْرِ بِنِصْفِ سَاعَةٍ.', 'Дверь мечети открыта за полчаса до азана на зухр.', 5),
    (v_les1, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'سَأُحْضِرُ مِفْتَاحَ الْقَاعَةِ الْآنَ وَأَعُودُ سَرِيعًا.', 'Я сейчас принесу ключ от аудитории и быстро вернусь.', 6),
    -- Женский диалог (6 реплик)
    (v_les1, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'السَّلَامُ عَلَيْكُنَّ يَا بَنَاتُ، هَلْ هٰذِهِ حَقِيبَةُ الطَّالِبَةِ الْجَدِيدَةِ؟', 'Мир вам, девочки, это сумка новой ученицы?', 7),
    (v_les1, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'وَعَلَيْكُنَّ السَّلَامُ يَا أُسْتَاذَةُ، نَعَمْ، هٰذِهِ حَقِيبَةُ آمِنَةَ.', 'И вам мир, устаза, да, это сумка Амины.', 8),
    (v_les1, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'مَعْذِرَةً يَا أُسْتَاذَةُ، كُنْتُ فِي مَكْتَبَةِ الْمَعْهَدِ لِاسْتِعَارَةِ مُعْجَمِ اللُّغَةِ.', 'Прошу прощения, устаза, я была в библиотеке института, чтобы взять словарь языка.', 9),
    (v_les1, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'لَا بَأْسَ يَا آمِنَةُ، مَا عُنْوَانُ الدَّرْسِ الْيَوْمَ؟', 'Ничего страшного, Амина, каково название сегодняшнего урока?', 10),
    (v_les1, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'عُنْوَانُ الدَّرْسِ «الْإِضَافَةُ»، وَقَدْ كَتَبْنَا أَمْثِلَةَ الْكِتَابِ فِي الدَّفْتَرِ.', 'Название урока — «Идафа», и мы уже записали примеры из книги в тетрадь.', 11),
    (v_les1, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', 'مَا شَاءَ اللَّهُ! قَاعِدَةُ الْإِضَافَةِ وَاضِحَةٌ وَمُفِيدَةٌ جِدًّا.', 'Ма ша Аллах! Правило идафы очень ясное и полезное.', 12);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('إِضَافَةٌ', 'идафа, несогласованное определение (присоединение)', 'идаафатун', 'noun', 'f', 'إِضَافَاتٌ', 'ض ي ف', 'Грамматический термин: связь двух имён (الْمُضَافُ + الْمُضَافُ إِلَيْهِ)', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مِفْتَاحٌ', 'ключ', 'мифтаахун', 'noun', 'm', 'مَفَاتِيحُ', 'ف ت ح', 'В идафе: مِفْتَاحُ الْقَاعَةِ (ключ от аудитории); мн. ч. мaфатииху — двухпадежное', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مَعْهَدٌ', 'институт, учебный центр', 'ма‘хадун', 'noun', 'm', 'مَعَاهِدُ', 'ع ه د', 'Имя места (اسْمُ الْمَكَانِ); в идафе: مَكْتَبَةُ الْمَعْهَدِ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('حَارِسٌ', 'охранник, дежурный, сторож', 'хаарисун', 'noun', 'm', 'حُرَّاسٌ', 'ح ر س', 'Причастие действительного залога от حَرَسَ (охранять)', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('نَحْوٌ', 'синтаксис, арабская грамматика', 'нахвун', 'noun', 'm', NULL, 'ن ح و', 'В идафе: دَفْتَرُ النَّحْوِ (тетрадь по грамматике), كِتَابُ النَّحْوِ', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('عُنْوَانٌ', 'заголовок, название, адрес', '‘унваанун', 'noun', 'm', 'عَنَاوِينُ', 'ع ن و', 'В идафе: عُنْوَانُ الدَّرْسِ (название урока)', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('قَاعِدَةٌ', 'правило, основа', 'каа‘идатун', 'noun', 'f', 'قَوَاعِدُ', 'ق ع د', 'Часто употребляется в идафе: قَاعِدَةُ الْإِضَافَةِ (правило идафы)', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مُعْجَمٌ', 'словарь (книга)', 'му‘джамун', 'noun', 'm', 'مَعَاجِمُ', 'ع ج م', 'В идафе: مُعْجَمُ اللُّغَةِ الْعَرَبِيَّةِ (словарь арабского языка)', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les1, w1, true, 1), (v_les1, w2, true, 2), (v_les1, w3, true, 3), (v_les1, w4, true, 4),
    (v_les1, w5, true, 5), (v_les1, w6, true, 6), (v_les1, w7, true, 7), (v_les1, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w2, 'مِفْتَاحُ الْبَيْتِ عَلَى الطَّاوِلَةِ.', 'Ключ от дома на столе.', 1),
    (w6, 'عُنْوَانُ الدَّرْسِ مَكْتُوبٌ عَلَى السَّبُّورَةِ.', 'Название урока написано на доске.', 1),
    (w7, 'قَاعِدَةُ الْإِضَافَةِ أَسَاسٌ مُهِمٌّ فِي اللُّغَةِ الْعَرَبِيَّةِ.', 'Правило идафы — важная основа в арабском языке.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les1, v_s_gr,
    'Устройство идафы (الْإِضَافَةُ): два золотых правила',
    'تَرْكِيبُ الْإِضَافَةِ: الْمُضَافُ وَالْمُضَافُ إِلَيْهِ',
    '**Идафа (`الْإِضَافَةُ`)** — это тесная связка двух существительных, где второе поясняет принадлежность или отношение первого (по-русски переводится родительным падежом: *книга ученика*, *дверь мечети*, *ключ аудитории*).\n\n1. **Первое слово — `الْمُضَافُ` (присоединяемое):**\n   - **Никогда не принимает артикль `الـ`** (`كِتَابُ`, а не `الْكِتَابُ`).\n   - **Никогда не принимает танвин** (`كِتَابُ`, а не `كِتَابٌ`).\n2. **Второе слово — `الْمُضَافُ إِلَيْهِ` (то, к чему присоединяют):**\n   - **Всегда стоит в родительном падеже (`الْجَرُّ` — кясра `ـِ` или `ـٍ`)**: `الطَّالِبِ`, `الْمَسْجِدِ`, `طَالِبٍ`.\n   - Если второе слово определённое (`الطَّالِبِ`), то и вся идафа становится определённой (*книга [этого] ученика*).',
    '[{"caption":"Примеры идафы: الْمُضَافُ + الْمُضَافُ إِلَيْهِ","headers":["الْمُضَافُ (без الـ и танвина)","الْمُضَافُ إِلَيْهِ (кясра)","Готовая идафа","Перевод"],"rows":[["كِتَابُ","الطَّالِبِ","كِتَابُ الطَّالِبِ","книга ученика"],["بَابُ","الْمَسْجِدِ","بَابُ الْمَسْجِدِ","дверь мечети"],["مِفْتَاحُ","الْقَاعَةِ","مِفْتَاحُ الْقَاعَةِ","ключ аудитории"],["عُنْوَانُ","الدَّرْسِ","عُنْوَانُ الدَّرْسِ","название урока"],["مَكْتَبَةُ","الْمَعْهَدِ","مَكْتَبَةُ الْمَعْهَدِ","библиотека института"]]}]'::jsonb,
    '[{"left":"الْكِتَابُ الطَّالِبِ (НЕВЕРНО — у первого слова лишний الـ)","right":"كِتَابُ الطَّالِبِ (ВЕРНО — без الـ и без танвина)","note":"Определённость идафе придаёт второе слово (الطَّالِبِ), поэтому первое слово не нуждается в артикле الـ."},{"left":"بَابٌ الْمَسْجِدِ (НЕВЕРНО — лишний танвин)","right":"بَابُ الْمَسْجِدِ (ВЕРНО — одна дамма)","note":"Танвин и артикль الـ у первого члена идафы (الْمُضَافُ) полностью запрещены."}]'::jsonb,
    '[{"ar":"مِفْتَاحُ الْقَاعَةِ عِنْدَ حَارِسِ الْمَعْهَدِ.","ru":"Ключ от аудитории у дежурного института."},{"ar":"قَاعِدَةُ الْإِضَافَةِ وَاضِحَةٌ فِي كِتَابِ النَّحْوِ.","ru":"Правило идафы ясно изложено в книге по грамматике."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les1, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите грамматически верную идафу со значением «дверь мечети»:', NULL,
     '{"options":["بَابُ الْمَسْجِدِ","الْبَابُ الْمَسْجِدِ","بَابٌ الْمَسْجِدِ","بَابُ الْمَسْجِدُ"],"correct":0}'::jsonb,
     'Первый член идафы (بَابُ) стоит без الـ и танвина, а второй (الْمَسْجِدِ) — с кясрой.', 1, 'published'),
    (v_les1, v_s_ex, 'fill_blank', 'grammar_vocab', '2. Вставьте правильную форму второго члена идафы: «Ключ от аудитории на столе»', 'مِفْتَاحُ ___ عَلَى الْمَكْتَبِ.',
     '{"options":["الْقَاعَةِ","الْقَاعَةُ","الْقَاعَةَ","قَاعَةٌ"],"correct":0}'::jsonb,
     'Второй член идафы (الْمُضَافُ إِلَيْهِ) всегда стоит в родительном падеже с кясрой: الْقَاعَةِ.', 2, 'published'),
    (v_les1, v_s_ex, 'ar2ru', 'grammar_vocab', '3. Как переводится идафа «عُنْوَانُ الدَّرْسِ»?', 'عُنْوَانُ الدَّرْسِ',
     '{"options":["Название урока","Длинный урок","Тетрадь по грамматике","Библиотека института"],"correct":0}'::jsonb,
     'عُنْوَانٌ — название/заголовок, الدَّرْسِ — урока.', 3, 'published'),
    (v_les1, v_s_ex, 'grammar_choice', 'grammar_vocab', '4. Почему в сочетании «حَقِيبَةُ الطَّالِبَةِ» у слова «حَقِيبَةُ» нет артикля «الـ» и танвина?', 'حَقِيبَةُ الطَّالِبَةِ',
     '{"options":["Потому что это первый член идафы (الْمُضَافُ)","Потому что это глагол","Потому что слово женского рода","Потому что оно стоит в конце предложения"],"correct":0}'::jsonb,
     'Первый член идафы (الْمُضَافُ) никогда не принимает ни الـ, ни танвин.', 4, 'published'),
    (v_les1, v_s_ex, 'translate_sentence', 'writing', '5. Переведите на арабский: «Книга ученика на столе устаза»', NULL,
     '{"accepted":["كِتَابُ الطَّالِبِ عَلَى مَكْتَبِ الْأُسْتَاذِ","كتاب الطالب على مكتب الأستاذ"],"hint_words":["كِتَابُ","الطَّالِبِ","عَلَى","مَكْتَبِ","الْأُسْتَاذِ"]}'::jsonb,
     'كِتَابُ الطَّالِبِ عَلَى مَكْتَبِ الْأُسْتَاذِ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 2 (L3): Три падежа имён (الرَّفْعُ / النَّصْبُ / الْجَرُّ) в идафе
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c1, 2,
    'Урок 2 · Три падежа имён (الرَّفْعُ / النَّصْبُ / الْجَرُّ) в идафе',
    'الدَّرْسُ الثَّانِي: الْإِعْرَابُ الثُّلَاثِيُّ فِي الْإِضَافَةِ',
    'standard',
    'Как изменяется первый член идафы (الْمُضَافُ) в трёх падежах — именительном (дамма), винительном (фатха) и родительном (кясра) — при неизменности кясры у второго члена.',
    20, 'published', 2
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
  VALUES (v_les2, 'dialog', 'Мужской диалог · Разбор падежей на уроке грамматики', 'الْحِوَارُ الْأَوَّلُ: فِي حِصَّةِ النَّحْوِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les2, 'dialog', 'Женский диалог · Подготовка домашнего задания по падежам', 'الْحِوَارُ الثَّانِي: مُرَاجَعَةُ الْإِعْرَابِ', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les2, 'vocabulary', 'Словарь урока', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les2, 'grammar', 'Грамматика', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les2, 'exercises', 'Упражнения', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les2, 'final_check', 'Итоговая проверка', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    -- Мужской диалог (6 реплик)
    (v_les2, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'انْظُرُوا إِلَى السَّبُّورَةِ يَا طُلَّابُ: كِتَابُ الطَّالِبِ مُفِيدٌ.', 'Посмотрите на доску, ученики: книга ученика полезна.', 1),
    (v_les2, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'هُنَا كَلِمَةُ «كِتَابُ» مَرْفُوعَةٌ بِالضَّمَّةِ لِأَنَّهَا مُبْتَدَأٌ، أَلَيْسَ كَذٰلِكَ؟', 'Здесь слово «китаабу» в именительном падеже с даммой, потому что оно подлежащее, не так ли?', 2),
    (v_les2, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'بَلَى يَا يَاسِرُ! وَإِذَا قُلْنَا: «قَرَأَ طَارِقٌ كِتَابَ الطَّالِبِ» — مَا حَرَكَةُ «كِتَابَ»؟', 'Да, Ясир! А если мы скажем: «Тарик прочитал книгу ученика» — какая огласовка у слова «китааба»?', 3),
    (v_les2, v_s_d1, v_tariq, 'c', 'طَارِقٌ', 'm', 'الْفَتْحَةُ! لِأَنَّ «كِتَابَ» مَفْعُولٌ بِهِ مَنْصُوبٌ، أَمَّا «الطَّالِبِ» فَيَبْقَى مَجْرُورًا.', 'Фатха! Потому что «китааба» — прямое дополнение в винительном падеже, а «ат-таалиби» остаётся в родительном.', 4),
    (v_les2, v_s_d1, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'مُمْتَازٌ يَا طَارِقُ! وَفِي جُمْلَةِ «كَتَبْتُ فِي كِتَابِ الطَّالِبِ» نَجِدُ الْجَرَّ بِالْكَسْرَةِ.', 'Отлично, Тарик! А в предложении «Я написал в книге ученика» мы видим родительный падеж с кясрой.', 5),
    (v_les2, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'الْآنَ فَهِمْتُ: يَتَغَيَّرُ الْمُضَافُ حَسَبَ مَوْقِعِهِ، وَالْمُضَافُ إِلَيْهِ مَجْرُورٌ دَائِمًا.', 'Теперь я понял: первый член меняется по своей роли в предложении, а второй всегда в родительном падеже.', 6),
    -- Женский диалог (6 реплик)
    (v_les2, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'يَا مَرْيَمُ، اقْرَئِي الْجُمْلَةَ الْأُولَى وَبَيِّنِي إِعْرَابَ الْمُضَافِ فِيهَا.', 'Марьям, прочитай первое предложение и объясни падеж первого члена идафы в нём.', 7),
    (v_les2, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', '«فَتَحَتْ آمِنَةُ بَابَ الْمَكْتَبَةِ»: كَلِمَةُ «بَابَ» مَنْصُوبَةٌ بِالْفَتْحَةِ لِأَنَّهَا مَفْعُولٌ بِهِ.', '«Амина открыла дверь библиотеки»: слово «бааба» в винительном падеже с фатхой, так как это прямое дополнение.', 8),
    (v_les2, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'أَحْسَنْتِ! وَأَنْتِ يَا آمِنَةُ، هَاتِي جُمْلَةً فِيهَا الْمُضَافُ مَجْرُورٌ.', 'Молодец! А ты, Амина, приведи предложение, где первый член идафы в родительном падеже.', 9),
    (v_les2, v_s_d2, v_amina, 'c', 'آمِنَةُ', 'f', '«جَلَسَتِ الطَّالِبَةُ قُرْبَ بَابِ الْمَكْتَبَةِ» أَوْ «وَقَفْنَا عِنْدَ بَابِ الْمَسْجِدِ».', '«Ученица села возле двери библиотеки» или «Мы остановились у двери мечети».', 10),
    (v_les2, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'وَعِنْدَمَا نَقُولُ: «بَابُ الْمَكْتَبَةِ مَفْتُوحٌ» تَعُودُ الضَّمَّةُ إِلَى «بَابُ»!', 'А когда мы говорим: «Дверь библиотеки открыта», к слову «баабу» возвращается дамма!', 11),
    (v_les2, v_s_d2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'بَارَكَ اللَّهُ فِيكُمَا، هٰكَذَا يَثْبُتُ الْإِعْرَابُ بِالتَّطْبِيقِ الْعَمَلِيِّ.', 'Да благословит вас Аллах, именно так падежи закрепляются на практике.', 12);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('إِعْرَابٌ', 'падежное изменение, синтаксический разбор (и‘раб)', 'и‘раабун', 'noun', 'm', NULL, 'ع ر ب', 'Изменение конечной огласовки слова по его роли в предложении', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('رَفْعٌ', 'именительный падеж (раф‘)', 'раф‘ун', 'noun', 'm', NULL, 'ر ف ع', 'Основной признак — дамма (ـُ / ـٌ); причастие: مَرْفُوعٌ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('نَصْبٌ', 'винительный падеж (насб)', 'насбун', 'noun', 'm', NULL, 'ن ص ب', 'Основной признак — фатха (ـَ / ـًا); причастие: مَنْصُوبٌ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('جَرٌّ', 'родительный падеж (джарр)', 'джаррун', 'noun', 'm', NULL, 'ج ر ر', 'Основной признак — кясра (ـِ / ـٍ); причастие: مَجْرُورٌ', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مُبْتَدَأٌ', 'подлежащее именного предложения', 'мубтадаун', 'noun', 'm', 'مُبْتَدَآتٌ', 'ب د أ', 'Всегда в именительном падеже (مَرْفُوعٌ)', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مَفْعُولٌ بِهِ', 'прямое дополнение', 'маф‘уулюн бихи', 'phrase', 'm', 'مَفَاعِيلُ', 'ف ع ل', 'Всегда в винительном падеже (مَنْصُوبٌ)', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مَوْقِعٌ', 'позиция, синтаксическая роль, место', 'маукы‘ун', 'noun', 'm', 'مَوَاقِعُ', 'و ق ع', 'В выражении: حَسَبَ مَوْقِعِهِ فِي الْجُمْلَةِ (в зависимости от его роли в предложении)', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('تَطْبِيقٌ', 'применение, практика', 'татбыыкун', 'noun', 'm', 'تَطْبِيقَاتٌ', 'ط ب ق', 'От глагола طَبَّقَ (применять на практике)', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les2, w1, true, 1), (v_les2, w2, true, 2), (v_les2, w3, true, 3), (v_les2, w4, true, 4),
    (v_les2, w5, true, 5), (v_les2, w6, true, 6), (v_les2, w7, true, 7), (v_les2, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w2, 'فِي حَالَةِ الرَّفْعِ نَقُولُ: كِتَابُ الطَّالِبِ جَدِيدٌ.', 'В именительном падеже мы говорим: книга ученика новая.', 1),
    (w3, 'فِي حَالَةِ النَّصْبِ نَقُولُ: فَتَحْتُ كِتَابَ الطَّالِبِ.', 'В винительном падеже мы говорим: я открыл книгу ученика.', 1),
    (w4, 'فِي حَالَةِ الْجَرِّ نَقُولُ: قَرَأْتُ مِنْ كِتَابِ الطَّالِبِ.', 'В родительном падеже мы говорим: я читал из книги ученика.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les2, v_s_gr,
    'Три падежа имён (الرَّفْعُ / النَّصْبُ / الْجَرُّ) и поведение идафы',
    'حَالَاتُ الْإِعْرَابِ الثَّلَاثُ فِي الْإِضَافَةِ',
    'В арабском языке у существительных и прилагательных ровно **три падежа (`الْإِعْرَابُ`)**:\n1. **Именительный (`الرَّفْعُ`, признак — дамма `ـُ`)** — подлежащее (`الْمُبْتَدَأُ`), сказуемое (`الْخَبَرُ`), деятель (`الْفَاعِلُ`).\n2. **Винительный (`النَّصْبُ`, признак — фатха `ـَ`)** — прямое дополнение (`الْمَفْعُولُ بِهِ`), обстоятельства места/времени (`عِنْدَ`, `قُرْبَ`, `بَعْدَ`).\n3. **Родительный (`الْجَرُّ`, признак — кясра `ـِ`)** — после предлогов (`فِي`, `مِنْ`, `إِلَى`, `عَلَى`, `بِـ`, `لِـ`) и **второй член идафы (`الْمُضَافُ إِلَيْهِ`)**.\n\n**Главный принцип идафы в предложении:** падеж меняется **только у первого члена (`الْمُضَافُ`)**, а второй член (`الْمُضَافُ إِلَيْهِ`) остаётся с кясрой всегда!',
    '[{"caption":"Склонение идафы «كِتَابُ الطَّالِبِ» по трём падежам","headers":["Падеж","Огласовка الْمُضَافُ","Пример предложения","Перевод"],"rows":[["الرَّفْعُ (им.)","дамма (ـُ)","كِتَابُ الطَّالِبِ مُفِيدٌ.","Книга ученика полезна."],["النَّصْبُ (вин.)","фатха (ـَ)","قَرَأْتُ كِتَابَ الطَّالِبِ.","Я прочитал книгу ученика."],["الْجَرُّ (род.)","кясра (ـِ)","كَتَبْتُ فِي كِتَابِ الطَّالِبِ.","Я написал в книге ученика."]]}]'::jsonb,
    '[{"left":"قَرَأَ طَارِقٌ كِتَابَ الطَّالِبِ (вин. + род.)","right":"كِتَابُ الطَّالِبِ مُفِيدٌ (им. + род.)","note":"Обратите внимание: الطَّالِبِ не меняется ни в одном предложении, меняется только كِتَابُ / كِتَابَ / كِتَابِ."}]'::jsonb,
    '[{"ar":"فَتَحَتْ آمِنَةُ بَابَ الْمَكْتَبَةِ.","ru":"Амина открыла дверь библиотеки."},{"ar":"وَقَفْنَا عِنْدَ بَابِ الْمَسْجِدِ.","ru":"Мы остановились у двери мечети."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les2, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Выберите верную огласовку: «Амина открыла дверь библиотеки»', 'فَتَحَتْ آمِنَةُ ___ الْمَكْتَبَةِ.',
     '{"options":["بَابُ","بَابَ","بَابِ","بَابًا"],"correct":1}'::jsonb,
     'بَابَ — прямое дополнение (مَفْعُولٌ بِهِ), поэтому ставится фатха без танвина (первый член идафы).', 1, 'published'),
    (v_les2, v_s_ex, 'fill_blank', 'grammar_vocab', '2. Выберите форму после предлога «فِي»: «Мы нашли правило в книге ученика»', 'وَجَدْنَا الْقَاعِدَةَ فِي ___ الطَّالِبِ.',
     '{"options":["كِتَابِ","كِتَابُ","كِتَابَ","كِتَابٍ"],"correct":0}'::jsonb,
     'После предлога فِي слово ставится в родительном падеже (кясра), без танвина: كِتَابِ.', 2, 'published'),
    (v_les2, v_s_ex, 'grammar_choice', 'grammar_vocab', '3. В каком падеже стоит слово «الطَّالِبِ» в предложении «قَرَأَ طَارِقٌ كِتَابَ الطَّالِبِ»?', 'قَرَأَ طَارِقٌ كِتَابَ الطَّالِبِ',
     '{"options":["الْجَرُّ (родительный падеж — кясра)","النَّصْبُ (винительный падеж — фатха)","الرَّفْعُ (именительный падеж — дамма)","Оно не склоняется"],"correct":0}'::jsonb,
     'Второй член идафы (الْمُضَافُ إِلَيْهِ) всегда стоит в родительном падеже (الْجَرُّ).', 3, 'published'),
    (v_les2, v_s_ex, 'ar2ru', 'grammar_vocab', '4. Что означает грамматический термин «مَفْعُولٌ بِهِ»?', 'مَفْعُولٌ بِهِ',
     '{"options":["Прямое дополнение (винительный падеж)","Подлежащее (именительный падеж)","Предлог родительного падежа","Заголовок урока"],"correct":0}'::jsonb,
     'مَفْعُولٌ بِهِ — прямое дополнение, которое всегда стоит в винительном падеже (مَنْصُوبٌ).', 4, 'published'),
    (v_les2, v_s_ex, 'translate_sentence', 'writing', '5. Переведите на арабский с верными падежами: «Тарик прочитал книгу ученика»', NULL,
     '{"accepted":["قَرَأَ طَارِقٌ كِتَابَ الطَّالِبِ","قرأ طارق كتاب الطالب"],"hint_words":["قَرَأَ","طَارِقٌ","كِتَابَ","الطَّالِبِ"]}'::jsonb,
     'قَرَأَ طَارِقٌ كِتَابَ الطَّالِبِ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 3 (L3): Цепочки идафы и определение к идафе (كِتَابُ الطَّالِبِ الْجَدِيدُ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c1, 3,
    'Урок 3 · Цепочки идафы и определение к идафе (كِتَابُ الطَّالِبِ الْجَدِيدُ)',
    'الدَّرْسُ الثَّالِثُ: تَتَابُعُ الْإِضَافَاتِ وَنَعْتُ الْمُضَافِ',
    'standard',
    'Построение цепочек из трёх и более слов (مِفْتَاحُ بَابِ الْمَسْجِدِ) и правило постановки прилагательного-определения после всей идафы с различением по падежу и роду.',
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

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les3, 'dialog', 'Мужской диалог · В кабинете директора института языка', 'الْحِوَارُ الْأَوَّلُ: فِي مَكْتَبِ مُدِيرِ مَعْهَدِ اللُّغَةِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les3, 'dialog', 'Женский диалог · Новая книга ученицы или книга новой ученицы?', 'الْحِوَارُ الثَّانِي: كِتَابُ الطَّالِبَةِ الْجَدِيدُ أَمِ الْجَدِيدَةِ؟', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les3, 'vocabulary', 'Словарь урока', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les3, 'grammar', 'Грамматика', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les3, 'exercises', 'Упражнения', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les3, 'final_check', 'Итоговая проверка', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    -- Мужской диалог (6 реплик)
    (v_les3, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'أَيْنَ كُنْتَ يَا يَاسِرُ بَعْدَ الدَّرْسِ؟', 'Где ты был, Ясир, после урока?', 1),
    (v_les3, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'كُنْتُ فِي مَكْتَبِ مُدِيرِ مَعْهَدِ اللُّغَةِ.', 'Я был в кабинете директора института языка.', 2),
    (v_les3, v_s_d1, v_mansur, 'c', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'انْتَبِهْ يَا طَارِقُ إِلَى هٰذِهِ السِّلْسِلَةِ: «مَكْتَبِ مُدِيرِ مَعْهَدِ اللُّغَةِ» — أَرْبَعُ كَلِمَاتٍ مُتَتَابِعَةٍ!', 'Обрати внимание, Тарик, на эту цепочку: «кабинет директора института языка» — четыре слова подряд!', 3),
    (v_les3, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'سُبْحَانَ اللَّهِ! لَمْ يَأْخُذِ الْأَلِفَ وَاللَّامَ إِلَّا الْكَلِمَةُ الْأَخِيرَةُ «اللُّغَةِ».', 'Субханаллах! Артикль «аль-» взяло только последнее слово «аль-люгати».', 4),
    (v_les3, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'وَأَعْطَانِي الْمُدِيرُ كِتَابَ الطَّالِبِ الْجَدِيدَ وَمِفْتَاحَ بَابِ الْمَكْتَبَةِ.', 'И директор дал мне новую книгу ученика и ключ от двери библиотеки.', 5),
    (v_les3, v_s_d1, v_mansur, 'c', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَحْسَنْتَ! كَلِمَةُ «الْجَدِيدَ» مَنْصُوبَةٌ مِثْلَ «كِتَابَ»، فَهِيَ صِفَةٌ لِلْكِتَابِ وَلَيْسَتْ لِلطَّالِبِ.', 'Молодец! Слово «аль-джадиида» в винительном падеже, как «китааба», значит это определение к книге, а не к ученику.', 6),
    -- Женский диалог (6 реплик)
    (v_les3, v_s_d2, v_amina, 'a', 'آمِنَةُ', 'f', 'يَا مَرْيَمُ، مَا الْفَرْقُ بَيْنَ «كِتَابُ الطَّالِبِ الْجَدِيدُ» وَ«كِتَابُ الطَّالِبِ الْجَدِيدِ»؟', 'Марьям, какая разница между «китаабу-т-таалиби-ль-джадииду» и «китаабу-т-таалиби-ль-джадииди»?', 7),
    (v_les3, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'فَرْقٌ كَبِيرٌ يَا آمِنَةُ! الْأَوَّلُ مَعْنَاهُ «الْكِتَابُ الْجَدِيدُ لِلطَّالِبِ»، وَالثَّانِي «كِتَابُ الطَّالِبِ الَّذِي جَاءَ جَدِيدًا».', 'Большая разница, Амина! Первое значит «новая книга ученика», а второе — «книга нового ученика».', 8),
    (v_les3, v_s_d2, v_salma, 'c', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'صَحِيحٌ يَا مَرْيَمُ! النَّعْتُ لَا يَدْخُلُ أَبَدًا بَيْنَ الْمُضَافِ وَالْمُضَافِ إِلَيْهِ.', 'Верно, Марьям! Определение никогда не вставляется между первым и вторым членом идафы.', 9),
    (v_les3, v_s_d2, v_amina, 'a', 'آمِنَةُ', 'f', 'إِذَنْ نَضَعُ الصِّفَةَ بَعْدَ الْإِضَافَةِ كَامِلَةً، وَنُطَابِقُهَا فِي الْجِنْسِ وَالْإِعْرَابِ!', 'Значит, мы ставим прилагательное после всей идафы и согласуем его в роде и падеже!', 10),
    (v_les3, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ! مِثْلَ: «حَقِيبَةُ الطَّالِبِ الْجَدِيدَةُ» — التَّاءُ الْمَرْبُوطَةُ وَالضَّمَّةُ تَدُلَّانِ عَلَى الْحَقِيبَةِ.', 'Да! Например: «новая сумка ученика» — та марбута и дамма указывают на сумку.', 11),
    (v_les3, v_s_d2, v_salma, 'c', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'مَا شَاءَ اللَّهُ! وَمِثَالُ السِّلْسِلَةِ: «صَفْحَةُ كِتَابِ الْفِقْهِ الْأُولَى».', 'Ма ша Аллах! А пример цепочки: «первая страница книги по фикху».', 12);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('سِلْسِلَةٌ', 'цепочка, серия', 'сильсилятун', 'noun', 'f', 'سَلَاسِلُ', 'س ل س ل', 'В грамматике: سِلْسِلَةُ إِضَافَاتٍ (цепочка идаф)', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('نَعْتٌ', 'согласованное определение (прилагательное)', 'на‘тун', 'noun', 'm', 'نُعُوتٌ', 'ن ع ت', 'Синоним صِفَةٌ; согласуется с определяемым в роде, числе, падеже и определённости', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('صِفَةٌ', 'качество, признак, определение', 'сыфатун', 'noun', 'f', 'صِفَاتٌ', 'و ص ف', 'Грамматический синоним термина نَعْتٌ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('فَرْقٌ', 'разница, отличие', 'фаркун', 'noun', 'm', 'فُرُوقٌ', 'ف ر ق', 'В вопросе: مَا الْفَرْقُ بَيْنَ...؟ (какая разница между...?)', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('صَفْحَةٌ', 'страница', 'сафхатун', 'noun', 'f', 'صَفَحَاتٌ', 'ص ف ح', 'В цепочке идафы: صَفْحَةُ كِتَابِ الْفِقْهِ (страница книги по фикху)', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('فِقْهٌ', 'фикх (исламское право), глубокое понимание', 'фикхун', 'noun', 'm', NULL, 'ف ق ه', 'كِتَابُ الْفِقْهِ — книга по фикху', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('جِنْسٌ', 'род (мужской/женский), вид', 'джинсун', 'noun', 'm', 'أَجْنَاسٌ', 'ج ن س', 'В грамматике: الْمُطَابَقَةُ فِي الْجِنْسِ (согласование в роде)', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مُتَتَابِعٌ', 'последовательный, идущий подряд', 'мутатааби‘ун', 'adj', 'm', 'مُتَتَابِعُونَ', 'ت ب ع', 'Ж.р.: مُتَتَابِعَةٌ (كَلِمَاتٌ مُتَتَابِعَةٌ — слова, идущие подряд)', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les3, w1, true, 1), (v_les3, w2, true, 2), (v_les3, w3, true, 3), (v_les3, w4, true, 4),
    (v_les3, w5, true, 5), (v_les3, w6, true, 6), (v_les3, w7, true, 7), (v_les3, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, '«مِفْتَاحُ بَابِ الْمَسْجِدِ» سِلْسِلَةُ إِضَافَاتٍ وَاضِحَةٌ.', '«Ключ от двери мечети» — ясная цепочка идаф.', 1),
    (w4, 'مَا الْفَرْقُ بَيْنَ الضَّمَّةِ وَالْكَسْرَةِ فِي هٰذَا النَّعْتِ؟', 'Какая разница между даммой и кясрой в этом определении?', 1),
    (w5, 'اقْرَأْ صَفْحَةَ كِتَابِ الْفِقْهِ الْأُولَى.', 'Прочитай первую страницу книги по фикху.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les3, v_s_gr,
    'Цепочки идафы и место определения (النَّعْتُ) после идафы',
    'تَتَابُعُ الْإِضَافَاتِ وَالنَّعْتُ بَعْدَ الْإِضَافَةِ',
    '**1. Цепочка идаф (`تَتَابُعُ الْإِضَافَاتِ`):**\nВ арабском языке можно соединить 3–4 существительных подряд: `مِفْتَاحُ بَابِ الْمَسْجِدِ` (*ключ от двери мечети*), `مُدِيرُ مَعْهَدِ اللُّغَةِ` (*директор института языка*).\n- Все слова, **кроме последнего**, не имеют `الـ` и танвина.\n- Все слова, **кроме первого**, стоят в родительном падеже (кясра).\n\n**2. Определение (`النَّعْتُ`) к идафе:**\nМежду `الْمُضَافُ` и `الْمُضَافُ إِلَيْهِ` **ничего нельзя вставить**! Поэтому прилагательное всегда ставится **после всей идафы** и показывает, к какому слову оно относится, с помощью **падежа и рода**:\n- `كِتَابُ الطَّالِبِ الْجَدِيدُ` — *новая книга ученика* (`الْجَدِيدُ` с даммой → относится к `كِتَابُ`).\n- `كِتَابُ الطَّالِبِ الْجَدِيدِ` — *книга нового ученика* (`الْجَدِيدِ` с кясрой → относится к `الطَّالِبِ`).',
    '[{"caption":"Как отличить определение к 1-му и ко 2-му слову идафы","headers":["Арабская фраза","Огласовка и род определения","К чему относится?","Перевод"],"rows":[["كِتَابُ الطَّالِبِ الْجَدِيدُ","дамма, м.р. (الْجَدِيدُ)","كِتَابُ (1-е слово)","новая книга ученика"],["كِتَابُ الطَّالِبِ الْجَدِيدِ","кясра, м.р. (الْجَدِيدِ)","الطَّالِبِ (2-е слово)","книга нового ученика"],["حَقِيبَةُ الطَّالِبِ الْجَدِيدَةُ","дамма, ж.р. (الْجَدِيدَةُ)","حَقِيبَةُ (1-е слово)","новая сумка ученика"],["مِفْتَاحُ بَابِ الْمَسْجِدِ الْكَبِيرِ","кясра, м.р. (الْكَبِيرِ)","الْمَسْجِدِ (последнее слово)","ключ от двери большой мечети"]]}]'::jsonb,
    '[{"left":"كِتَابُ الْجَدِيدُ الطَّالِبِ (НЕВЕРНО — разрыв идафы)","right":"كِتَابُ الطَّالِبِ الْجَدِيدُ (ВЕРНО — определение после идафы)","note":"Определение (النَّعْتُ) всегда выносится в конец всей идафы и получает артикль الـ, если идафа определена."}]'::jsonb,
    '[{"ar":"كُنْتُ فِي مَكْتَبِ مُدِيرِ مَعْهَدِ اللُّغَةِ.","ru":"Я был в кабинете директора института языка."},{"ar":"حَقِيبَةُ الطَّالِبِ الْجَدِيدَةُ عَلَى الْكُرْسِيِّ.","ru":"Новая сумка ученика на стуле."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les3, v_s_ex, 'grammar_choice', 'grammar_vocab', '1. Как правильно сказать «ключ от двери мечети» (цепочка идафы)?', NULL,
     '{"options":["مِفْتَاحُ بَابِ الْمَسْجِدِ","الْمِفْتَاحُ الْبَابِ الْمَسْجِدِ","مِفْتَاحُ الْبَابِ الْمَسْجِدِ","مِفْتَاحُ بَابُ الْمَسْجِدِ"],"correct":0}'::jsonb,
     'В цепочке идафы артикль الـ ставится только у последнего слова (الْمَسْجِدِ), а среднее слово (بَابِ) стоит с кясрой без الـ.', 1, 'published'),
    (v_les3, v_s_ex, 'ar2ru', 'grammar_vocab', '2. Что означает фраза «كِتَابُ الطَّالِبِ الْجَدِيدُ» (с даммой на الْجَدِيدُ)?', 'كِتَابُ الطَّالِبِ الْجَدِيدُ',
     '{"options":["Новая книга ученика","Книга нового ученика","Новый ученик книги","Книга в новом классе"],"correct":0}'::jsonb,
     'Дамма в الْجَدِيدُ согласуется с даммой в كِتَابُ → «новая книга ученика».', 2, 'published'),
    (v_les3, v_s_ex, 'fill_blank', 'grammar_vocab', '3. Дополните фразу «Новая сумка ученика на парте»:', 'حَقِيبَةُ الطَّالِبِ ___ عَلَى الطَّاوِلَةِ.',
     '{"options":["الْجَدِيدَةُ","الْجَدِيدُ","الْجَدِيدِ","جَدِيدَةٌ"],"correct":0}'::jsonb,
     'حَقِيبَةُ — женского рода, в именительном падеже и определена через идафу, поэтому определение — الْجَدِيدَةُ.', 3, 'published'),
    (v_les3, v_s_ex, 'grammar_choice', 'grammar_vocab', '4. Почему в предложении «أَعْطَانِي الْمُدِيرُ كِتَابَ الطَّالِبِ الْجَدِيدَ» слово «الْجَدِيدَ» имеет фатху?', 'أَعْطَانِي الْمُدِيرُ كِتَابَ الطَّالِبِ الْجَدِيدَ',
     '{"options":["Оно относится к прямому дополнению كِتَابَ (новая книга)","Оно относится к слову الطَّالِبِ","Оно относится к слову الْمُدِيرُ","Все определения всегда имеют фатху"],"correct":0}'::jsonb,
     'الْجَدِيدَ стоит в винительном падеже (фатха), согласуясь с كِتَابَ → «новую книгу ученика».', 4, 'published'),
    (v_les3, v_s_ex, 'translate_sentence', 'writing', '5. Переведите на арабский: «Ключ от двери библиотеки»', NULL,
     '{"accepted":["مِفْتَاحُ بَابِ الْمَكْتَبَةِ","مفتاح باب المكتبة"],"hint_words":["مِفْتَاحُ","بَابِ","الْمَكْتَبَةِ"]}'::jsonb,
     'مِفْتَاحُ بَابِ الْمَكْتَبَةِ.', 5, 'published');

  -- ==========================================================================
  -- УРОК 4 (L3 · Книжное чтение): «Библиотека знания и дом Корана» + Коран 1:1–4
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c1, 4,
    'Урок 4 · Чтение: «Библиотека знания и дом Корана»',
    'الدَّرْسُ الرَّابِعُ (قِرَاءَةٌ): مَكْتَبَةُ الْعِلْمِ وَدَارُ الْقُرْآنِ',
    'reading',
    'Связный книжный текст о доме Корана и библиотеке знания с закреплением всех правил идафы, трёх падежей и разбором возвышенных идаф в аятах 1–4 суры «Аль-Фатиха».',
    22, 'published', 4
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

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_fatiha, v_les4, 'lesson', v_les4);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les4, 'dialog', 'Текст для чтения · Библиотека знания и дом Корана', 'النَّصُّ: مَكْتَبَةُ الْعِلْمِ وَدَارُ الْقُرْآنِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les4, 'vocabulary', 'Словарь урока', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les4, 'grammar', 'Обобщение Главы 1 и идафы суры «Аль-Фатиха»', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les4, 'exercises', 'Понимание текста и письмо', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, sort) VALUES (v_les4, 'final_check', 'Итоговая проверка', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les4, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'فِي وَسَطِ الْمَدِينَةِ دَارُ الْقُرْآنِ الْكَرِيمِ وَمَكْتَبَةُ الْعِلْمِ النَّافِعِ، وَيَقْصِدُهَا طُلَّابُ الْمَعْرِفَةِ كُلَّ صَبَاحٍ.', 'В центре города находятся дом Священного Корана и библиотека полезного знания, куда каждое утро направляются ищущие познание.', 1),
    (v_les4, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'يَفْتَحُ أَمِينُ الْمَكْتَبَةِ بَابَ الْقَاعَةِ الْكَبِيرَةِ بَعْدَ صَلَاةِ الْفَجْرِ، فَيَدْخُلُ الطُّلَّابُ بِهُدُوءٍ وَأَدَبٍ.', 'Хранитель библиотеки открывает дверь большого зала после утренней молитвы, и ученики входят тихо и с благонравием.', 2),
    (v_les4, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'عَلَى رُفُوفِ الْمَكْتَبَةِ كُتُبُ التَّفْسِيرِ وَالْحَدِيثِ وَقَوَاعِدِ اللُّغَةِ الْعَرَبِيَّةِ، وَمَصَاحِفُ بِخَطٍّ وَاضِحٍ جَمِيلٍ.', 'На полках библиотеки стоят книги по тафсиру, хадису и правилам арабского языка, а также мусхафы с ясным красивым почерком.', 3),
    (v_les4, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'يَبْدَأُ كُلُّ طَالِبٍ قِرَاءَتَهُ بِسُورَةِ الْفَاتِحَةِ، وَيَتَأَمَّلُ جَمَالَ إِضَافَاتِهَا: «بِسْمِ اللَّهِ»، «رَبِّ الْعَالَمِينَ»، «مَالِكِ يَوْمِ الدِّينِ».', 'Каждый ученик начинает своё чтение с суры «Аль-Фатиха» и размышляет над красотой её идаф: «Во имя Аллаха», «Господа миров», «Властелина Дня воздаяния».', 4),
    (v_les4, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'يَجْلِسُ الْأُسْتَاذُ فِي صَدْرِ الْقَاعَةِ، وَيَشْرَحُ مَعَانِيَ الْآيَاتِ وَإِعْرَابَ كَلِمَاتِهَا لِطُلَّابِ الدَّارِ.', 'Устаз садится во главе зала и объясняет смыслы аятов и падежи их слов ученикам дома Корана.', 5),
    (v_les4, v_s_d1, v_mansur, 'narrator', NULL, 'm', 'إِنَّ مَحَبَّةَ كِتَابِ اللَّهِ وَطَلَبَ الْعِلْمِ الشَّرْعِيِّ نُورُ الْقَلْبِ وَسَعَادَةُ الدُّنْيَا وَالْآخِرَةِ.', 'Поистине, любовь к Книге Аллаха и стремление к шариатскому знанию — свет сердца и счастье в этом мире и в Последней жизни.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('دَارٌ', 'дом, обитель, центр', 'даарун', 'noun', 'f', 'دُورٌ', 'د و ر', 'Существительное женского рода без ة: دَارُ الْقُرْآنِ (дом Корана)', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('أَمِينُ الْمَكْتَبَةِ', 'библиотекарь, хранитель библиотеки', 'амиину-ль-мактабати', 'phrase', 'm', 'أُمَنَاءُ الْمَكْتَبَةِ', 'أ م ن', 'Устойчивая идафа: أَمِينٌ (доверенный, хранитель) + الْمَكْتَبَةِ', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('رَفٌّ', 'полка', 'раффун', 'noun', 'm', 'رُفُوفٌ', 'ر ف ف', 'В тексте во мн. ч. в идафе: عَلَى رُفُوفِ الْمَكْتَبَةِ', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('تَفْسِيرٌ', 'тафсир (толкование Корана)', 'тафсиирун', 'noun', 'm', 'تَفَاسِيرُ', 'ف س ر', 'Масдар II породы от فَسَّرَ (разъяснять)', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مَعْرِفَةٌ', 'познание, знание', 'ма‘рифатун', 'noun', 'f', 'مَعَارِفُ', 'ع ر ف', 'В идафе: طُلَّابُ الْمَعْرِفَةِ (ищущие познание)', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('تَأَمَّلَ', 'он размышлял, вдумывался', 'тааммаля', 'verb', NULL, NULL, 'أ م ل', 'Наст. время: يَتَأَمَّلُ (V порода); в тексте: يَتَأَمَّلُ جَمَالَ إِضَافَاتِهَا', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('يَوْمُ الدِّينِ', 'День воздаяния (Судный день)', 'яуму-д-диини', 'phrase', 'm', NULL, 'د ي ن', 'Кораническая идафа из суры «Аль-Фатиха» (1:4)', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status)
  VALUES ('مَحَبَّةٌ', 'любовь, привязанность', 'махаббатун', 'noun', 'f', NULL, 'ح ب ب', 'В цепочке идафы: مَحَبَّةُ كِتَابِ اللَّهِ (любовь к Книге Аллаха)', 'published') RETURNING id INTO w8;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les4, w1, true, 1), (v_les4, w2, true, 2), (v_les4, w3, true, 3), (v_les4, w4, true, 4),
    (v_les4, w5, true, 5), (v_les4, w6, true, 6), (v_les4, w7, true, 7), (v_les4, w8, true, 8);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w1, 'دَارُ الْقُرْآنِ مَفْتُوحَةٌ لِجَمِيعِ الطُّلَّابِ.', 'Дом Корана открыт для всех учеников.', 1),
    (w6, 'يَتَأَمَّلُ الْمُسْلِمُ مَعَانِيَ الْقُرْآنِ الْكَرِيمِ.', 'Мусульманин размышляет над смыслами Священного Корана.', 1),
    (w8, 'مَحَبَّةُ الْعِلْمِ النَّافِعِ تَقُودُ إِلَى الْخَيْرِ.', 'Любовь к полезному знанию ведёт к благу.', 1);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les4, v_s_gr,
    'Итог Главы 1: коранические идафы в суре «Аль-Фатиха» (1:1–4)',
    'خُلَاصَةُ الْإِضَافَةِ فِي سُورَةِ الْفَاتِحَةِ',
    'Первые четыре аята суры **«Аль-Фатиха»** — совершенный образец всех правил Главы 1:\n1. **`بِسْمِ اللَّهِ`** (*Во имя Аллаха*): предлог `بِـ` ставит `اسْمِ` в родительный падеж (`الْجَرُّ`), а `اللَّهِ` — второй член идафы (`الْمُضَافُ إِلَيْهِ`) с кясрой.\n2. **`رَبِّ الْعَالَمِينَ`** (*Господа миров*): `رَبِّ` — определение к `لِلَّهِ` (кясра), без `الـ` и танвина; `الْعَالَمِينَ` — родительный падеж целого мужского множественного числа (признак — `ـِينَ`).\n3. **`مَالِكِ يَوْمِ الدِّينِ`** (*Властелина Дня воздаяния*): **трёхчленная цепочка идафы**! Слова `مَالِكِ` и `يَوْمِ` лишены `الـ` и танвина, и только последнее слово `الدِّينِ` имеет артикль `الـ` и кясру.',
    '[{"caption":"Разбор идаф в аятах 1:1–4 суры Аль-Фатиха","headers":["Фрагмент","Тип конструкции","Падежи","Перевод"],"rows":[["بِسْمِ اللَّهِ","Простая идафа после بِـ","الْجَرُّ + الْجَرُّ","Во имя Аллаха"],["رَبِّ الْعَالَمِينَ","Идафа (ед. ч. + мн. ч.)","الْجَرُّ + الْجَرُّ (ـِينَ)","Господа миров"],["مَالِكِ يَوْمِ الدِّينِ","Цепочка из 3 слов","الْجَرُّ + الْجَرُّ + الْجَرُّ","Властелина Дня воздаяния"]]}]'::jsonb,
    '[{"left":"بَابُ الْقَاعَةِ الْكَبِيرَةِ (кясра + ж.р. → большая аудитория)","right":"مَحَبَّةُ كِتَابِ اللَّهِ (цепочка из 3 слов)","note":"В живом книжном тексте простая идафа, цепочка идаф и определение после идафы постоянно работают вместе."}]'::jsonb,
    '[{"ar":"يَفْتَحُ أَمِينُ الْمَكْتَبَةِ بَابَ الْقَاعَةِ الْكَبِيرَةِ.","ru":"Хранитель библиотеки открывает дверь большого зала."},{"ar":"مَالِكِ يَوْمِ الدِّينِ — سِلْسِلَةُ إِضَافَاتٍ مِنْ ثَلَاثِ كَلِمَاتٍ.","ru":"«Властелина Дня воздаяния» — цепочка идаф из трёх слов."}]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, type, skill, prompt_ru, prompt_ar, payload, explanation, sort, status) VALUES
    (v_les4, v_s_ex, 'reading_comprehension', 'reading', '1. Прочитайте фрагмент и ответьте: когда хранитель библиотеки открывает дверь большого зала?', 'يَفْتَحُ أَمِينُ الْمَكْتَبَةِ بَابَ الْقَاعَةِ الْكَبِيرَةِ بَعْدَ صَلَاةِ الْفَجْرِ.',
     '{"passage_ru":"Хранитель библиотеки открывает дверь большого зала после утренней молитвы.","options":["После утренней молитвы (фаджр)","После полуденной молитвы (зухр)","Вечером после магриба","Только по пятницам"],"correct":0}'::jsonb,
     'В тексте сказано: بَعْدَ صَلَاةِ الْفَجْرِ («после утренней молитвы»).', 1, 'published'),
    (v_les4, v_s_ex, 'grammar_choice', 'grammar_vocab', '2. Сколько слов образуют цепочку идафы в аяте «مَالِكِ يَوْمِ الدِّينِ»?', 'مَالِكِ يَوْمِ الدِّينِ',
     '{"options":["Три слова (مَالِكِ + يَوْمِ + الدِّينِ)","Два слова","Четыре слова","Одно слово"],"correct":0}'::jsonb,
     'مَالِكِ (Властелин) + يَوْمِ (Дня) + الدِّينِ (воздаяния) — цепочка из трёх слов.', 2, 'published'),
    (v_les4, v_s_ex, 'fill_blank', 'grammar_vocab', '3. Вставьте правильную форму слова «дверь» в предложении: «Хранитель библиотеки открывает дверь зала»', 'يَفْتَحُ أَمِينُ الْمَكْتَبَةِ ___ الْقَاعَةِ.',
     '{"options":["بَابَ","بَابُ","بَابِ","الْبَابَ"],"correct":0}'::jsonb,
     'بَابَ — прямое дополнение (фатха) и одновременно первый член идафы (без الـ и танвина).', 3, 'published'),
    (v_les4, v_s_ex, 'ar2ru', 'grammar_vocab', '4. Как переводится выражение «أَمِينُ الْمَكْتَبَةِ»?', 'أَمِينُ الْمَكْتَبَةِ',
     '{"options":["Хранитель библиотеки (библиотекарь)","Полка библиотеки","Дверь библиотеки","Читатель библиотеки"],"correct":0}'::jsonb,
     'أَمِينُ الْمَكْتَبَةِ — хранитель библиотеки, библиотекарь.', 4, 'published'),
    (v_les4, v_s_ex, 'translate_sentence', 'writing', '5. Переведите на арабский: «Любовь к Книге Аллаха — свет сердца»', NULL,
     '{"accepted":["مَحَبَّةُ كِتَابِ اللَّهِ نُورُ الْقَلْبِ","محبة كتاب الله نور القلب"],"hint_words":["مَحَبَّةُ","كِتَابِ","اللَّهِ","نُورُ","الْقَلْبِ"]}'::jsonb,
     'مَحَبَّةُ كِتَابِ اللَّهِ نُورُ الْقَلْبِ.', 5, 'published');

  -- Экзамен Главы 1 (Уровень 3)
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000311',
    'chapter', v_l3, v_m31, v_c1,
    'Экзамен после Главы 1 (Уровень 3) · Идафа и три падежа имён',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title, level_id = EXCLUDED.level_id, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';
END $$;
