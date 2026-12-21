-- ============================================================================
-- ARABIC ROOM — Уровень 2 · Модуль 2.2 (Уроки 13, 14, 15, 17, 18, 19, 21, 22, 23):
-- Единый стандарт «2 раздельных диалога в каждом уроке» (Мужской + Женский)
-- по теме, грамматике и словарю урока. Существующие аудио и прогресс не затронуты.
-- ============================================================================

DO $$
DECLARE
  v_yasir integer; v_mansur integer; v_tariq integer;
  v_amina integer; v_salma integer; v_maryam integer;
  v_les integer; v_s2 integer;
BEGIN
  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  -- УРОК 13 (был смешанный 4м + 2ж → разделяем и дополняем женскую сцену до 4 реплик)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 13;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Вчерашний день Ясира (فَعَلَ)', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Вчерашний день Амины (فَعَلَتْ)', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    UPDATE public.dialog_lines SET section_id = v_s2, sort = sort - 4 WHERE lesson_id = v_les AND voice = 'f';
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'وَهَلْ ذَهَبَتْ آمِنَةُ إِلَى الْمَكْتَبَةِ بَعْدَ الدَّرْسِ؟', 'А Амина ходила в библиотеку после урока?', 3),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ، ذَهَبَتْ إِلَى الْمَكْتَبَةِ وَقَرَأَتْ كِتَابًا، ثُمَّ رَجَعَتْ إِلَى الْبَيْتِ قَبْلَ الْمَغْرِبِ.', 'Да, она пошла в библиотеку и почитала книгу, а затем вернулась домой до магриба.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 14 (был смешанный 4м + 2ж → разделяем и дополняем женскую сцену до 4 реплик)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 14;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Что ты делал вчера? (ـتُ / ـتَ)', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Что ты делала вчера? (ـتُ / ـتِ)', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    UPDATE public.dialog_lines SET section_id = v_s2, sort = sort - 4 WHERE lesson_id = v_les AND voice = 'f';
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'وَهَلْ سَمِعْتِ التَّسْجِيلَ الصَّوْتِيَّ وَحَفِظْتِ الْكَلِمَاتِ يَا مَرْيَمُ؟', 'А ты прослушала аудиозапись и выучила слова, Марьям?', 3),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ، سَمِعْتُ التَّسْجِيلَ مَرَّتَيْنِ وَرَاجَعْتُ الْأَمْثِلَةَ كُلَّهَا.', 'Да, устаза, я прослушала запись дважды и повторила все примеры.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 15 (был мужской → добавляем Диалог 2 женский: нашла, обрадовалась, поблагодарила)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 15;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Потерянный и найденный учебник', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Найденная тетрадь и благодарность', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_amina, 'a', 'آمِنَةُ', 'f', 'أَمْسِ نَسِيتُ دَفْتَرِي فِي الْقَاعَةِ، فَبَحَثْتُ عَنْهُ كَثِيرًا.', 'Вчера я забыла свою тетрадь в аудитории и долго искала её.', 1),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'وَهَلْ وَجَدْتِهِ يَا آمِنَةُ؟', 'И ты нашла её, Амина?', 2),
      (v_les, v_s2, v_amina, 'a', 'آمِنَةُ', 'f', 'نَعَمْ، وَجَدَتْهُ الْأُسْتَاذَةُ سَلْمَى وَأَعْطَتْنِي إِيَّاهُ، فَفَرِحْتُ وَشَكَرْتُهَا.', 'Да, устаза Сальма нашла её и отдала мне — я обрадовалась и поблагодарила её.', 3),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'الْحَمْدُ لِلَّهِ! الشُّكْرُ لِلَّهِ سَبَبٌ لِزِيَادَةِ النِّعَمِ.', 'Хвала Аллаху! Благодарность Аллаху — причина приумножения милостей.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 17 (был мужской → добавляем Диалог 2 женский: мн. число прошедшего времени ـنَا / ـتُمْ / ـُوا)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 17;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Поездка группы братьев', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Выходной день в кругу семьи', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'أَيْنَ ذَهَبْتِ يَوْمَ الْعُطْلَةِ مَعَ أُسْرَتِكِ يَا آمِنَةُ؟', 'Куда ты ездила в выходной день со своей семьёй, Амина?', 1),
      (v_les, v_s2, v_amina, 'b', 'آمِنَةُ', 'f', 'ذَهَبْنَا فِي رِحْلَةٍ جَمِيلَةٍ إِلَى بَيْتِ جَدِّي وَدَخَلْنَا الْحَدِيقَةَ مَعًا.', 'Мы поехали в прекрасную поездку в дом дедушки и вместе зашли в сад.', 2),
      (v_les, v_s2, v_maryam, 'c', 'مَرْيَمُ', 'f', 'وَأَنَا وَإِخْوَتِي قَرَأْنَا قِصَصًا نَافِعَةً وَشَارَكْنَا فِي حَلْقَةِ الْقُرْآنِ.', 'А я со своими братьями и сёстрами читали полезные рассказы и участвовали в кружке Корана.', 3),
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'مَا شَاءَ اللَّهُ! قَضَيْتُمْ عُطْلَةً مُبَارَكَةً وَنَافِعَةً.', 'Ма шаа Аллах! Вы провели благословенный и полезный выходной.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 18 (был женский → добавляем Диалог 2 мужской: отрицание прошедшего времени с مَا)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 18;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (женский) · Почему ты не пришла вчера? (مَا)', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (мужской) · Я не забыл и не отстал от группы', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'لِمَاذَا مَا حَضَرْتَ أَمْسِ يَا طَارِقُ؟', 'Почему ты не пришёл вчера, Тарик?', 1),
      (v_les, v_s2, v_tariq, 'b', 'طَارِقٌ', 'm', 'شَعَرْتُ بِتَعَبٍ قَلِيلٍ يَا أُسْتَاذُ، فَمَا خَرَجْتُ مِنَ الْبَيْتِ.', 'Я почувствовал лёгкую усталость, устаз, поэтому не вышел из дома.', 2),
      (v_les, v_s2, v_yasir, 'c', 'يَاسِرٌ', 'm', 'أَرْسَلْتُ لَهُ صُورَةَ الدَّفْتَرِ أَمْسِ، فَمَا تَأَخَّرَ عَنِ الْمَجْمُوعَةِ.', 'Вчера я отправил ему фото тетради, так что он не отстал от группы.', 3),
      (v_les, v_s2, v_tariq, 'b', 'طَارِقٌ', 'm', 'نَعَمْ، مَا نَسِيتُ الدَّرْسَ، بَلْ سَمِعْتُ التَّسْجِيلَ وَكَتَبْتُ الْوَاجِبَ.', 'Да, я не забыл урок — наоборот, прослушал запись и написал задание.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 19 (был мужской → добавляем Диалог 2 женский: كَانَ / كَانَتْ / كُنْتُ)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 19;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Как прошёл вчерашний экзамен?', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Подготовка и искреннее намерение', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_amina, 'a', 'آمِنَةُ', 'f', 'كَيْفَ كَانَتِ الْأَسْئِلَةُ فِي الِاخْتِبَارِ أَمْسِ يَا مَرْيَمُ؟', 'Какими были вчерашние вопросы на экзамене, Марьям?', 1),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'كَانَتِ الْأَسْئِلَةُ وَاضِحَةً وَمَفْهُومَةً، وَكُنْتُ مُسْتَعِدَّةً لَهَا.', 'Вопросы были ясными и понятными, и я была готова к ним.', 2),
      (v_les, v_s2, v_salma, 'c', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'الْحَمْدُ لِلَّهِ، كُنَّا نُرَاجِعُ مَعًا بِإِخْلَاصٍ، فَالنِّيَّةُ الصَّالِحَةُ أَسَاسُ النَّجَاحِ.', 'Хвала Аллаху, мы повторяли вместе с искренностью — ведь праведное намерение есть основа успеха.', 3),
      (v_les, v_s2, v_amina, 'a', 'آمِنَةُ', 'f', 'صَدَقْتِ يَا أُسْتَاذَةُ، إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ.', 'Вы правы, устаза: поистине, дела оцениваются по намерениям.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 21 (был мужской → добавляем Диалог 2 женский: выражения прошлого времени и поездка)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 21;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Поездка Тарика на прошлой неделе', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Возвращение из поездки', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'الْحَمْدُ لِلَّهِ عَلَى السَّلَامَةِ يَا آمِنَةُ! مَتَى وَصَلْتِ مِنَ السَّفَرِ؟', 'С благополучным возвращением, Амина! Когда ты прибыла из поездки?', 1),
      (v_les, v_s2, v_amina, 'b', 'آمِنَةُ', 'f', 'اللَّهُ يُسَلِّمُكِ! وَصَلْتُ قَبْلَ يَوْمَيْنِ، سَافَرْنَا الْأُسْبُوعَ الْمَاضِيَ بِالطَّائِرَةِ.', 'Да сохранит тебя Аллах! Я прибыла два дня назад — на прошлой неделе мы летали на самолёте.', 2),
      (v_les, v_s2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'كَيْفَ كَانَتِ الرِّحْلَةُ؟ وَكَمْ يَوْمًا أَقَمْتِ هُنَاكَ؟', 'Какой была поездка? И сколько дней ты там пробыла?', 3),
      (v_les, v_s2, v_amina, 'b', 'آمِنَةُ', 'f', 'كَانَتِ الرِّحْلَةُ مُرِيحَةً جِدًّا، وَأَقَمْنَا هُنَاكَ أَرْبَعَةَ أَيَّامٍ سَعِيدَةٍ.', 'Поездка была очень удобной, и мы пробыли там четыре счастливых дня.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 22 (был женский → добавляем Диалог 2 мужской: قَبْلَ أَنْ и بَعْدَ أَنْ)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 22;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (женский) · Подготовка к поездке (قَبْلَ أَنْ / بَعْدَ أَنْ)', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (мужской) · Адаб путника до и после дороги', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'مَاذَا فَعَلْتَ قَبْلَ أَنْ تُسَافِرَ يَا يَاسِرُ؟', 'Что ты сделал прежде чем отправиться в путь, Ясир?', 1),
      (v_les, v_s2, v_yasir, 'b', 'يَاسِرٌ', 'm', 'قَبْلَ أَنْ أُسَافِرَ جَهَّزْتُ الْحَقِيبَةَ وَوَدَّعْتُ وَالِدَيَّ وَقَرَأْتُ دُعَاءَ السَّفَرِ.', 'Прежде чем поехать, я собрал чемодан, попрощался с родителями и прочитал дуа путника.', 2),
      (v_les, v_s2, v_tariq, 'c', 'طَارِقٌ', 'm', 'وَبَعْدَ أَنْ وَصَلْتَ إِلَى الْمَدِينَةِ، مَاذَا فَعَلْتَ؟', 'А после того как ты прибыл в город, что ты сделал?', 3),
      (v_les, v_s2, v_yasir, 'b', 'يَاسِرٌ', 'm', 'بَعْدَ أَنْ وَصَلْنَا صَلَّيْنَا رَكْعَتَيْنِ شُكْرًا لِلَّهِ وَكَتَبْتُ ذِكْرَيَاتِي.', 'После того как мы прибыли, мы совершили два ракаата в благодарность Аллаху, и я записал свои впечатления.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 23 (был мужской → добавляем Диалог 2 женский: знакомство народов и сура Аль-Худжурат)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 23;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Встреча братьев из разных стран', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Знакомство сестёр на арабском языке', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_amina, 'a', 'آمِنَةُ', 'f', 'الشَّهْرَ الْمَاضِيَ الْتَقَيْنَا بِطَالِبَاتٍ مِنْ بِلَادٍ مُخْتَلِفَةٍ فِي مَرْكَزِنَا.', 'В прошлом месяце мы встретились с ученицами из разных стран в нашем центре.', 1),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'تَحَدَّثْنَا مَعَهُنَّ بِالْعَرَبِيَّةِ الْفُصْحَى وَتَعَارَفْنَا بِسُرْعَةٍ.', 'Мы беседовали с ними на литературном арабском языке и быстро познакомились.', 2),
      (v_les, v_s2, v_salma, 'c', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'سُبْحَانَ اللَّهِ! خَلَقَنَا اللَّهُ شُعُوبًا وَقَبَائِلَ لِنَتَعَارَفَ، وَأَكْرَمُنَا عِنْدَ اللَّهِ أَتْقَانَا.', 'Субханаллах! Аллах сотворил нас народами и племенами, чтобы мы узнавали друг друга, а самый почтенный из нас перед Аллахом — наиболее богобоязненный.', 3),
      (v_les, v_s2, v_amina, 'a', 'آمِنَةُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ، اللُّغَةُ الْعَرَبِيَّةُ تَجْمَعُ قُلُوبَ الْمُسْلِمِينَ.', 'Да, устаза, арабский язык объединяет сердца мусульман.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;
END $$;
