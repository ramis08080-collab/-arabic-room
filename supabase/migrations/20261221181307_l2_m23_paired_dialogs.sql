-- ============================================================================
-- ARABIC ROOM — Уровень 2 · Модуль 2.3 (Уроки 25, 26, 27, 29, 30, 31, 33, 34, 35):
-- Единый стандарт «2 раздельных диалога в каждом уроке» (Мужской + Женский)
-- по теме, грамматике и словарю урока. Существующие аудио и прогресс не затронуты.
-- ============================================================================

DO $$
DECLARE
  v_yasir integer; v_mansur integer; v_tariq integer;
  v_amina integer; v_salma integer; v_maryam integer;
  v_les integer; v_s1 integer; v_s2 integer;
BEGIN
  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  -- УРОК 25 (был смешанный 3м + 2ж → разделяем и дополняем до 4м + 4ж)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 25;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Повелительное наклонение (اقْرَأْ / اكْتُبْ)', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1 RETURNING id INTO v_s1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Повелительное наклонение (اقْرَئِي / اكْتُبِي)', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    UPDATE public.dialog_lines SET section_id = v_s2, sort = sort - 3 WHERE lesson_id = v_les AND voice = 'f';
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'شُكْرًا يَا أُسْتَاذُ، كَتَبْتُ الْكَلِمَةَ وَجَلَسْتُ فِي مَكَانِي.', 'Спасибо, устаз, я написал слово и сел на своё место.', 4),
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'وَأَنْتِ يَا آمِنَةُ، افْتَحِي كِتَابَكِ وَاقْرَئِي الْجُمْلَةَ الثَّانِيَةَ بِصَوْتٍ وَاضِحٍ.', 'А ты, Амина, открой свою книгу и прочитай второе предложение ясным голосом.', 3),
      (v_les, v_s2, v_amina, 'c', 'آمِنَةُ', 'f', 'حَاضِرَةٌ يَا أُسْتَاذَةُ، سَأَقْرَأُ الْآنَ بِإِذْنِ اللَّهِ.', 'Слушаюсь, устаза, сейчас прочитаю с позволения Аллаха.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 26 (был мужской → добавляем Диалог 2 женский: повелительное наклонение в группе и вежливые просьбы)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 26;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Наставления группе братьев', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · На занятии у устазы Сальмы', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'تَفَضَّلْنَ يَا طَالِبَاتُ، اجْلِسُوا بِهُدُوءٍ وَانْتَبِهُوا إِلَى الشَّرْحِ.', 'Пожалуйста, ученицы, садитесь тихо и будьте внимательны к объяснению.', 1),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'مِنْ فَضْلِكِ يَا أُسْتَاذَةُ، أَعِيدِي هٰذِهِ الْجُمْلَةَ مَرَّةً أُخْرَى.', 'Пожалуйста, устаза, повторите это предложение ещё раз.', 2),
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'بِكُلِّ سُرُورٍ! اُكْتُبِي الْمُلَاحَظَاتِ الْمُهِمَّةَ، وَتَعَاوَنُوا فِيمَا بَيْنَكُمْ.', 'С большим удовольствием! Записывай важные заметки и помогайте друг другу.', 3),
      (v_les, v_s2, v_amina, 'c', 'آمِنَةُ', 'f', 'جَزَاكِ اللَّهُ خَيْرًا يَا أُسْتَاذَةُ، شَرْحُكِ وَاضِحٌ جِدًّا.', 'Да воздаст вам Аллах благом, устаза, ваше объяснение очень ясное.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 27 (был смешанный 3м + 2ж → разделяем и дополняем до 4м + 4ж)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 27;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Наставление «Не гневайся!» (لَا تَغْضَبْ)', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1 RETURNING id INTO v_s1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Добрый совет перед экзаменом (لَا تَقْلَقِي)', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    UPDATE public.dialog_lines SET section_id = v_s2, sort = sort - 3 WHERE lesson_id = v_les AND voice = 'f';
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s1, v_tariq, 'a', 'طَارِقٌ', 'm', 'جَزَاكَ اللَّهُ خَيْرًا يَا أُسْتَاذُ، وَصِيَّتُكَ غَالِيَةٌ جِدًّا.', 'Да воздаст вам Аллах благом, устаз, ваше наставление очень ценно.', 4),
      (v_les, v_s2, v_maryam, 'c', 'مَرْيَمُ', 'f', 'وَأَوْصِينِي أَيْضًا يَا أُسْتَاذَةُ! مَاذَا أَفْعَلُ عِنْدَ الْغَضَبِ؟', 'И мне дайте наставление, устаза! Что мне делать при гневе?', 3),
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'لَا تَغْضَبِي يَا مَرْيَمُ، وَاذْكُرِي اللَّهَ، وَلَا تَتَسَرَّعِي فِي الْكَلَامِ.', 'Не гневайся, Марьям, поминай Аллаха и не торопись в словах.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 29 (был мужской → добавляем Диалог 2 женский: будущее время سَـ / سَوْفَ)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 29;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Планы Тарика и Ясира на завтра', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Планы сестёр на будущее (سَـ / سَوْفَ)', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_amina, 'a', 'آمِنَةُ', 'f', 'مَاذَا سَتَفْعَلِينَ غَدًا يَا مَرْيَمُ؟', 'Что ты будешь делать завтра, Марьям?', 1),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'سَأَزُورُ جَدَّتِي صَبَاحًا، ثُمَّ سَأُرَاجِعُ الدَّرْسَ مَسَاءً إِنْ شَاءَ اللَّهُ.', 'Утром я навещу бабушку, а вечером повторю урок, ин шаа Аллах.', 2),
      (v_les, v_s2, v_amina, 'a', 'آمِنَةُ', 'f', 'وَمَا خُطَّتُكِ لِلشَّهْرِ الْقَادِمِ؟', 'А какой у тебя план на следующий месяц?', 3),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'سَوْفَ نَبْدَأُ الْمُسْتَوَى الثَّالِثَ وَسَأَحْفَظُ سُورَةً جَدِيدَةً بِإِذْنِ اللَّهِ.', 'Мы начнём третий уровень, и я выучу новую суру с позволения Аллаха.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 30 (был женский → добавляем Диалог 2 мужской: отрицание будущего времени с لَنْ)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 30;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (женский) · Обещание не пропускать повторение (لَنْ)', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (мужской) · Подготовка братьев к выпускному экзамену', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'الِاخْتِبَارُ النِّهَائِيُّ سَيَكُونُ الْأُسْبُوعَ الْقَادِمَ يَا شَبَابُ.', 'Выпускной экзамен будет на следующей неделе, ребята.', 1),
      (v_les, v_s2, v_yasir, 'b', 'يَاسِرٌ', 'm', 'لَنْ أَتَأَخَّرَ بَعْدَ الْيَوْمِ، وَلَنْ أُضَيِّعَ وَقْتِي هٰذَا الْأُسْبُوعَ.', 'Отныне я не буду опаздывать и не стану тратить время впустую на этой неделе.', 2),
      (v_les, v_s2, v_tariq, 'c', 'طَارِقٌ', 'm', 'وَنَحْنُ لَنْ نَتْرُكَ أَيَّ دَرْسٍ دُونَ مُرَاجَعَةٍ، سَنَجْتَهِدُ بِإِذْنِ اللَّهِ.', 'И мы не оставим ни одного урока без повторения — будем стараться с позволения Аллаха.', 3),
      (v_les, v_s2, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'أَحْسَنْتُمَا! مَنْ اجْتَهَدَ فَلَنْ يَخِيبَ بِإِذْنِ اللَّهِ.', 'Молодцы! Кто старался, тот не потерпит неудачи с позволения Аллаха.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 31 (был мужской → добавляем Диалог 2 женский: أُرِيدُ أَنْ / يَجِبُ أَنْ / أَسْتَطِيعُ أَنْ)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 31;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Цели братьев в арабском языке', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Хочу, могу, должна (أُرِيدُ / أَسْتَطِيعُ / يَجِبُ أَنْ)', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'هَلْ تَسْتَطِيعِينَ الْآنَ أَنْ تَقْرَئِي نَصًّا عَرَبِيًّا يَا آمِنَةُ؟', 'Ты уже можешь прочитать арабский текст, Амина?', 1),
      (v_les, v_s2, v_amina, 'b', 'آمِنَةُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ، أَسْتَطِيعُ أَنْ أَقْرَأَ وَأَفْهَمَ النُّصُوصَ الْقَصِيرَةَ.', 'Да, устаза, я могу читать и понимать короткие тексты.', 2),
      (v_les, v_s2, v_maryam, 'c', 'مَرْيَمُ', 'f', 'وَأَنَا أُرِيدُ أَنْ أَفْهَمَ تَفْسِيرَ الْقُرْآنِ وَأَتَحَدَّثَ بِطَلَاقَةٍ.', 'А я хочу понимать тафсир Корана и свободно говорить.', 3),
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'يَجِبُ أَنْ تُكَرِّرِي الْجُمَلَ كُلَّ يَوْمٍ، وَسَوْفَ تَرَيْنَ نَتِيجَةً طَيِّبَةً.', 'Нужно повторять предложения каждый день — и ты увидишь благой результат.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 33 (был мужской → добавляем Диалог 2 женский: الَّذِي / الَّتِي / الَّذِينَ)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 33;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Книги, которые мы прочитали', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Слова и рассказы, которые мы выучили', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'هٰذِهِ هِيَ الْقِصَّةُ الَّتِي كَتَبْتُهَا عَنْ رِحْلَةِ أُسْرَتِنَا.', 'Вот рассказ, который я написала о поездке нашей семьи.', 1),
      (v_les, v_s2, v_amina, 'b', 'آمِنَةُ', 'f', 'مَا أَجْمَلَهَا! وَهٰذَا هُوَ الْكِتَابُ الَّذِي قَرَأْتُهُ مَعَ وَالِدَتِي أَمْسِ.', 'Как он прекрасен! А вот книга, которую я читала вчера с мамой.', 2),
      (v_les, v_s2, v_salma, 'c', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'الْمَعْلُومَاتُ الَّتِي تَكْتُبْنَهَا فِي الدَّفْتَرِ تَبْقَى فِي الذَّاكِرَةِ طَوِيلًا.', 'Сведения, которые вы записываете в тетрадь, надолго остаются в памяти.', 3),
      (v_les, v_s2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'نَعَمْ، وَالطُّلَّابُ الَّذِينَ يُرَاجِعُونَ كُلَّ يَوْمٍ يَتَقَدَّمُونَ بِسُرْعَةٍ.', 'Да, и ученики, которые повторяют каждый день, быстро продвигаются вперёд.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 34 (был женский → добавляем Диалог 2 мужской: условие إِذَا и связки لٰكِنَّ / لِذٰلِكَ)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 34;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (женский) · Секрет уверенного чтения (إِذَا)', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (мужской) · Если будешь стараться — преуспеешь', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_tariq, 'a', 'طَارِقٌ', 'm', 'عِنْدَمَا بَدَأْتُ الْمُسْتَوَى الثَّانِيَ ظَنَنْتُ أَنَّ الْأَفْعَالَ صَعْبَةٌ، لٰكِنَّهَا أَصْبَحَتْ سَهْلَةً.', 'Когда я начал второй уровень, я думал, что глаголы трудные, но они стали лёгкими.', 1),
      (v_les, v_s2, v_yasir, 'b', 'يَاسِرٌ', 'm', 'نَعَمْ، إِذَا فَهِمْتَ الْأَسَاسَ سَهُلَ عَلَيْكَ كُلُّ شَيْءٍ، لِذٰلِكَ أُرَاجِعُ كُلَّ يَوْمٍ.', 'Да, если понял основу — всё становится лёгким, поэтому я повторяю каждый день.', 2),
      (v_les, v_s2, v_mansur, 'c', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'إِذَا جَعَلْتَ الْقِرَاءَةَ عَادَةً يَوْمِيَّةً رَأَيْتَ ثَمَرَتَهَا قَرِيبًا.', 'Если сделаешь чтение ежедневной привычкой, скоро увидишь её плод.', 3),
      (v_les, v_s2, v_tariq, 'a', 'طَارِقٌ', 'm', 'إِذَا اجْتَهَدْنَا وَصَبَرْنَا فَسَوْفَ نَنْجَحُ بِإِذْنِ اللَّهِ.', 'Если мы будем стараться и проявлять терпение, то преуспеем с позволения Аллаха.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 35 (был мужской → добавляем Диалог 2 женский: единство трёх времён и аят 29:69)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 35;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Вчера, сегодня и завтра в пути знания', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Три времени арабского глагола', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'أَمْسِ تَعَلَّمْنَا الْأَسَاسَ، وَالْيَوْمَ نَقْرَأُ النُّصُوصَ، وَغَدًا سَنَفْهَمُ كُتُبَ الْعِلْمِ بِإِذْنِ اللَّهِ.', 'Вчера мы изучили основу, сегодня читаем тексты, а завтра будем понимать книги знаний с позволения Аллаха.', 1),
      (v_les, v_s2, v_amina, 'b', 'آمِنَةُ', 'f', 'الْحَمْدُ لِلَّهِ! لَمْ نَتَوَقَّعْ هٰذَا التَّقَدُّمَ الْكَبِيرَ فِي وَقْتٍ قَصِيرٍ.', 'Хвала Аллаху! Мы не ожидали такого большого прогресса за короткое время.', 2),
      (v_les, v_s2, v_maryam, 'c', 'مَرْيَمُ', 'f', 'نَسْأَلُ اللَّهَ أَنْ يَهْدِيَنَا سُبُلَ الْحَقِّ وَأَنْ يَزِيدَنَا عِلْمًا نَافِعًا.', 'Просим Аллаха вести нас путями истины и приумножить нам полезное знание.', 3),
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'آمِينَ! ثَابِرُوا وَأَحْسِنُوا، إِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ.', 'Амин! Будьте упорны и творите добро — поистине, Аллах с творящими добро.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;
END $$;
