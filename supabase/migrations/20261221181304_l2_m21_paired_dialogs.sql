-- ============================================================================
-- ARABIC ROOM — Уровень 2 · Модуль 2.1 (Уроки 1, 2, 3, 5, 6, 7, 9, 10, 11):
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

  -- УРОК 1 (был мужской → добавляем Диалог 2 женский: أَنَا / نَحْنُ утром)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 1;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Моё утро до восхода солнца', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Утренний распорядок сестёр', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_amina, 'a', 'آمِنَةُ', 'f', 'أَنَا أَسْتَيْقِظُ مُبَكِّرَةً قَبْلَ صَلَاةِ الْفَجْرِ، أَتَوَضَّأُ وَأُصَلِّي فِي غُرْفَتِي.', 'Я просыпаюсь рано до молитвы фаджр, совершаю омовение и молюсь в своей комнате.', 1),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'وَأَنَا أَقْرَأُ صَفْحَةً مِنَ الْقُرْآنِ بَعْدَ الصَّلَاةِ، ثُمَّ أَذْهَبُ إِلَى الْمَرْكَزِ.', 'А я читаю страницу Корана после молитвы, а затем иду в учебный центр.', 2),
      (v_les, v_s2, v_salma, 'c', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'أَحْسَنْتُمَا! نَحْنُ نَبْدَأُ يَوْمَنَا بِذِكْرِ اللَّهِ وَنُحِبُّ هٰذَا النِّظَامَ الْمُبَارَكَ.', 'Молодцы! Мы начинаем наш день с поминания Аллаха и любим этот благословенный распорядок.', 3),
      (v_les, v_s2, v_amina, 'a', 'آمِنَةُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ، نَحْنُ نَقْرَأُ وَنَتَعَلَّمُ كُلَّ صَبَاحٍ بِنَشَاطٍ.', 'Да, устаза, мы читаем и учимся каждое утро с бодростью.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 2 (был смешанный 4м + 2ж → разделяем на 2 сцены и дополняем женскую до 4 реплик)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 2;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Что ты делаешь утром? (أَنْتَ)', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Что ты делаешь утром? (أَنْتِ)', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    UPDATE public.dialog_lines SET section_id = v_s2, sort = sort - 4 WHERE lesson_id = v_les AND voice = 'f';
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'وَهَلْ تَشْرَبِينَ الشَّايَ وَتَأْكُلِينَ الْفُطُورَ قَبْلَ أَنْ تَخْرُجِي؟', 'А ты пьёшь чай и завтракаешь перед выходом?', 3),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ، آكُلُ التَّمْرَ وَأَشْرَبُ الشَّايَ، ثُمَّ أَخْرُجُ إِلَى الْمَرْكَزِ.', 'Да, устаза, я ем финики и пью чай, а затем выхожу в учебный центр.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 3 (был женский → добавляем Диалог 2 мужской: هُوَ يَعْمَلُ / هِيَ تَدْرُسُ + прямой объект)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 3;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (женский) · Кто чем занят в семье Амины', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (мужской) · Семья Тарика утром', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_yasir, 'a', 'يَاسِرٌ', 'm', 'أَيْنَ يَعْمَلُ وَالِدُكَ يَا طَارِقُ؟', 'Где работает твой отец, Тарик?', 1),
      (v_les, v_s2, v_tariq, 'b', 'طَارِقٌ', 'm', 'وَالِدِي يَعْمَلُ فِي الْمُسْتَشْفَى، وَأُمِّي تُعِدُّ الْفُطُورَ وَتُرَتِّبُ الْبَيْتَ.', 'Мой отец работает в больнице, а мама готовит завтрак и прибирает дом.', 2),
      (v_les, v_s2, v_yasir, 'a', 'يَاسِرٌ', 'm', 'وَأُخْتُكَ الصَّغِيرَةُ؟ هَلْ تَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ؟', 'А твоя младшая сестра? Она изучает арабский язык?', 3),
      (v_les, v_s2, v_tariq, 'b', 'طَارِقٌ', 'm', 'نَعَمْ، هِيَ تَفْتَحُ كِتَابَهَا بَعْدَ الْفَجْرِ وَتَقْرَأُ الدَّرْسَ بِبَرَكَةٍ عَظِيمَةٍ.', 'Да, она открывает свою книгу после фаджра и читает урок с великой благодатью.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 5 (был мужской → добавляем Диалог 2 женский: слушаю, понимаю, учу наизусть)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 5;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Как проходит урок у братьев', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · На уроке у устазы Сальмы', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'هَلْ تَفْهَمِينَ الدَّرْسَ الْجَدِيدَ يَا آمِنَةُ؟', 'Ты понимаешь новый урок, Амина?', 1),
      (v_les, v_s2, v_amina, 'b', 'آمِنَةُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ، أَسْمَعُ الشَّرْحَ جَيِّدًا وَأَفْهَمُ الْقَاعِدَةَ.', 'Да, устаза, я внимательно слушаю объяснение и понимаю правило.', 2),
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'وَأَنْتِ يَا مَرْيَمُ، كَمْ كَلِمَةً تَحْفَظِينَ كُلَّ يَوْمٍ؟', 'А ты, Марьям, сколько слов ты учишь наизусть каждый день?', 3),
      (v_les, v_s2, v_maryam, 'c', 'مَرْيَمُ', 'f', 'أَحْفَظُ سَبْعَ كَلِمَاتٍ وَأَسْأَلُ عَنْ كُلِّ كَلِمَةٍ جَدِيدَةٍ.', 'Я учу семь слов и спрашиваю о каждом новом слове.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 6 (был женский → добавляем Диалог 2 мужской: отрицание глагола с لَا)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 6;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (женский) · Дисциплина учениц (отрицание لَا)', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (мужской) · Мы не опаздываем и не пропускаем', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'هَلْ يَتَأَخَّرُ يَاسِرٌ عَنِ الدَّرْسِ يَا طَارِقُ؟', 'Ясир опаздывает на урок, Тарик?', 1),
      (v_les, v_s2, v_tariq, 'b', 'طَارِقٌ', 'm', 'لَا، يَاسِرٌ لَا يَتَأَخَّرُ أَبَدًا وَلَا يَغِيبُ عَنِ الْمَرْكَزِ.', 'Нет, Ясир никогда не опаздывает и не пропускает занятия в центре.', 2),
      (v_les, v_s2, v_mansur, 'a', 'الْأُسْتَاذُ مَنْصُورٌ', 'm', 'وَأَنْتَ يَا طَارِقُ، هَلْ تَنْسَى الْوَاجِبَ؟', 'А ты, Тарик, ты забываешь домашнее задание?', 3),
      (v_les, v_s2, v_tariq, 'b', 'طَارِقٌ', 'm', 'لَا أَنْسَى الْوَاجِبَ وَلَا أَتْرُكُ الْمُرَاجَعَةَ كُلَّ مَسَاءٍ.', 'Я не забываю домашнее задание и не оставляю повторение каждый вечер.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 7 (был мужской → добавляем Диалог 2 женский: предложные глаголы и причина لِأَنَّ)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 7;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Зачем мы изучаем арабский язык?', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Почему мы любим арабский язык', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'لِمَاذَا تَدْرُسِينَ اللُّغَةَ الْعَرَبِيَّةَ يَا مَرْيَمُ؟', 'Почему ты изучаешь арабский язык, Марьям?', 1),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'أَدْرُسُ الْعَرَبِيَّةَ لِأَنَّهَا لُغَةُ الْقُرْآنِ الْكَرِيمِ وَالسُّنَّةِ النَّبَوِيَّةِ.', 'Я изучаю арабский, потому что это язык Священного Корана и пророческой Сунны.', 2),
      (v_les, v_s2, v_amina, 'c', 'آمِنَةُ', 'f', 'وَأَنَا أَبْحَثُ عَنِ الْمَعَانِي الصَّحِيحَةِ وَأَسْتَمِعُ إِلَى الدُّرُوسِ كُلَّ يَوْمٍ.', 'А я ищу правильные смыслы и слушаю уроки каждый день.', 3),
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'بَارَكَ اللَّهُ فِيكُمَا، طَلَبُ الْعِلْمِ طَرِيقٌ مُبَارَكٌ إِلَى الْجَنَّةِ.', 'Да благословит Аллах вас обеих — путь поиска знания благословенный путь к Раю.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 9 (был мужской → добавляем Диалог 2 женский: время по часам)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 9;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Который сейчас час?', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Расписание занятий по часам', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_amina, 'a', 'آمِنَةُ', 'f', 'كَمِ السَّاعَةُ الْآنَ يَا مَرْيَمُ؟', 'Который сейчас час, Марьям?', 1),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'السَّاعَةُ الْآنَ الثَّامِنَةُ وَالنِّصْفُ صَبَاحًا.', 'Сейчас половина девятого утра.', 2),
      (v_les, v_s2, v_amina, 'a', 'آمِنَةُ', 'f', 'مَتَى يَبْدَأُ دَرْسُ اللُّغَةِ الْعَرَبِيَّةِ وَمَتَى يَنْتَهِي؟', 'Во сколько начинается урок арабского языка и во сколько заканчивается?', 3),
      (v_les, v_s2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'يَبْدَأُ فِي السَّاعَةِ التَّاسِعَةِ تَمَامًا وَيَنْتَهِي فِي الْعَاشِرَةِ وَالرُّبْعِ.', 'Начинается ровно в девять часов и заканчивается в четверть одиннадцатого.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 10 (был женский → добавляем Диалог 2 мужской: дорога и транспорт)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 10;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (женский) · Дорога сестёр в учебный центр', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (мужской) · Как Ясир и Тарик добираются до центра', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_tariq, 'a', 'طَارِقٌ', 'm', 'كَيْفَ تَذْهَبُ إِلَى الْمَرْكَزِ كُلَّ صَبَاحٍ يَا يَاسِرُ؟', 'Как ты добираешься до центра каждое утро, Ясир?', 1),
      (v_les, v_s2, v_yasir, 'b', 'يَاسِرٌ', 'm', 'أَرْكَبُ الْحَافِلَةَ مِنَ الْمَحَطَّةِ الْقَرِيبَةِ، وَأَصِلُ قَبْلَ الدَّرْسِ بِعَشْرِ دَقَائِقَ.', 'Я сажусь на автобус с ближайшей остановки и приезжаю за десять минут до урока.', 2),
      (v_les, v_s2, v_tariq, 'a', 'طَارِقٌ', 'm', 'وَمَتَى تَرْجِعُ إِلَى الْبَيْتِ بَعْدَ الدُّرُوسِ؟', 'А когда ты возвращаешься домой после уроков?', 3),
      (v_les, v_s2, v_yasir, 'b', 'يَاسِرٌ', 'm', 'أَرْجِعُ مَشْيًا عَلَى الْأَقْدَامِ بَعْدَ صَلَاةِ الظُّهْرِ، فَالطَّرِيقُ قَرِيبٌ وَجَمِيلٌ.', 'Я возвращаюсь пешком после молитвы зухр — дорога близкая и приятная.', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;

  -- УРОК 11 (был мужской → добавляем Диалог 2 женский: мн. число глагола и цель لِـ)
  SELECT l.id INTO v_les FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 11;
  IF v_les IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les AND kind = 'dialog') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les AND sort >= 2;
    UPDATE public.lesson_sections SET title = 'Диалог 1 (мужской) · Цель изучения языка (لِـ + фатха)', title_ar = 'الْحِوَارُ الْأَوَّلُ' WHERE lesson_id = v_les AND kind = 'dialog' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les, 'dialog', 'Диалог 2 (женский) · Зачем мы бережём время', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s2;
    INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'مَا هَدَفُكِ الْأَكْبَرُ مِنْ تَعَلُّمِ اللُّغَةِ الْعَرَبِيَّةِ يَا آمِنَةُ؟', 'Какова твоя главная цель в изучении арабского языка, Амина?', 1),
      (v_les, v_s2, v_amina, 'b', 'آمِنَةُ', 'f', 'أَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ لِأَقْرَأَ الْقُرْآنَ وَلِأَفْهَمَ مَعَانِيَ الصَّلَاةِ.', 'Я изучаю арабский язык, чтобы читать Коран и понимать смыслы молитвы.', 2),
      (v_les, v_s2, v_maryam, 'c', 'مَرْيَمُ', 'f', 'وَنَحْنُ نُحَافِظُ عَلَى أَوْقَاتِنَا لِنَنْجَحَ فِي الدُّنْيَا وَالْآخِرَةِ.', 'И мы бережём наше время, чтобы преуспеть в этом мире и в Вечной жизни.', 3),
      (v_les, v_s2, v_salma, 'a', 'الْأُسْتَاذَةُ سَلْمَى', 'f', 'أَحْسَنْتُمَا! الْوَقْتُ نِعْمَةٌ عَظِيمَةٌ أَقْسَمَ اللَّهُ بِهَا فِي سُورَةِ الْعَصْرِ.', 'Молодцы! Время — великая милость, которой Аллах поклялся в суре «Аль-Аср».', 4);
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les;
  END IF;
END $$;
