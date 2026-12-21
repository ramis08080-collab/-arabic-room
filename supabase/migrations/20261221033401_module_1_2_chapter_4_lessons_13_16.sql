-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 1 · Модуль 1.2 · Глава 4 (Уроки 13–16)
-- Тема: «Наш дом и уют» — конструкции обладания (عِنْدِي / لِي), согласование
-- определённого прилагательного, дальние указательные (ذٰلِكَ / تِلْكَ),
-- адаб входа в дом и сура «Ан-Нур» (24:27)
-- ============================================================================

DO $$
DECLARE
  v_l1 integer;
  v_m12 integer;
  v_c4 integer;

  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  v_les13 integer;
  v_les14 integer;
  v_les15 integer;
  v_les16 integer;

  v_s_d1 integer;
  v_s_d2 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_nur uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer; w9 integer; w10 integer; w11 integer;
BEGIN
  SELECT id INTO v_l1 FROM public.levels WHERE number = 1;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  -- Создаём / обновляем Модуль 1.2 Уровня 1
  INSERT INTO public.modules (level_id, number, title, title_ar, description, objectives, status, sort)
  VALUES (
    v_l1, 2,
    'Модуль 1.2 · Дом, мечеть и чистота',
    'الْوَحْدَةُ الثَّانِيَةُ: الْبَيْتُ وَالْمَسْجِدُ وَالطَّهَارَةُ',
    'Устройство дома и порядок в комнатах, дальние указательные местоимения, чистота и подготовка к молитве, квартальная мечеть, пять молитв, двойственное число, счёт от 1 до 10 и дни недели.',
    '["Описывать свой дом, квартиру и комнаты с конструкциями عِنْدِي и لِي", "Различать согласованное определение (الْغُرْفَةُ النَّظِيفَةُ) и именное предложение (الْغُرْفَةُ نَظِيفَةٌ)", "Указывать на предметы вблизи и вдали (هٰذَا / ذٰلِكَ · هٰذِهِ / تِلْكَ)", "Использовать слитные местоимения ـهُ / ـهَا и предлоги إِلَى / قَبْلَ / بَعْدَ", "Образовывать двойственное число, считать от 1 до 10 и составлять расписание по дням недели"]'::jsonb,
    'published', 2
  )
  ON CONFLICT (level_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    description = EXCLUDED.description,
    objectives = EXCLUDED.objectives,
    status = 'published',
    sort = 2
  RETURNING id INTO v_m12;

  -- Глава 4 (первая глава Модуля 1.2)
  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m12, 1,
    'Глава 4 · Наш дом и уют',
    'الْفَصْلُ الرَّابِعُ: بَيْتُنَا وَالرَّاحَةُ فِيهِ',
    'Комнаты дома, предметы быта, порядок, вид из окна и исламский этикет гостеприимства',
    'published', 4
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 4
  RETURNING id INTO v_c4;

  -- ==========================================================================
  -- УРОК 13 · Комнаты и устройство дома (عِنْدِي · لِي)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c4, 1,
    'Урок 13 · Комнаты и устройство дома',
    'الدَّرْسُ الثَّالِثَ عَشَرَ: الْبَيْتُ وَالْغُرَفُ',
    'standard',
    'Тарик приглашает Ясира в гости и показывает свою квартиру, а Амина встречает Марьям у себя дома. Конструкции обладания عِنْدِي («у меня есть») и لِي («мне принадлежит / у меня»).',
    18, 'published', 13
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 13
  RETURNING id INTO v_les13;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les13;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les13;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les13;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les13;
  DELETE FROM public.exercises WHERE lesson_id = v_les13;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les13, 'dialog', 'Сцена 1 · Тарик приглашает Ясира в свою квартиру', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les13, 'dialog', 'Сцена 2 · Амина показывает дом своей подруге Марьям', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les13, 'vocabulary', 'Словарь урока (11 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les13, 'grammar', 'Как сказать «у меня есть»: конструкции عِنْدَ и لِـ', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les13, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les13, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les13, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'أَهْلًا بِكَ يَا يَاسِرُ فِي بَيْتِي! تَفَضَّلْ، الشَّقَّةُ فِي هٰذَا الطَّابِقِ.', 'Добро пожаловать в мой дом, Ясир! Проходи, квартира на этом этаже.', 'أَهْلًا {ph:ˈbi.ka|بِكَ} يَا يَاسِرُ فِي بَيْتِي! {br:180} تَفَضَّلْ، الشَّقَّةُ فِي هٰذَا الطَّابِقِ.', 1),
    (v_les13, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'شُكْرًا يَا طَارِقُ! مَا شَاءَ اللَّهُ، السُّلَّمُ وَاسِعٌ، وَالشَّقَّةُ هَادِئَةٌ جِدًّا.', 'Спасибо, Тарик! МашаАллах, лестница широкая, а квартира очень тихая.', 'شُكْرًا يَا طَارِقُ! {br:180} مَا شَاءَ اللَّهُ، السُّلَّمُ وَاسِعٌ، وَالشَّقَّةُ هَادِئَةٌ جِدًّا.', 2),
    (v_les13, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'نَعَمْ، وَالْحَمْدُ لِلَّهِ. لِي غُرْفَةٌ هَادِئَةٌ هُنَا، وَفِي الْغُرْفَةِ مَكْتَبٌ وَكُتُبٌ.', 'Да, хвала Аллаху. У меня здесь тихая комната, а в комнате — письменный стол и книги.', 'نَعَمْ، وَالْحَمْدُ لِلَّهِ. {br:180} لِي غُرْفَةٌ هَادِئَةٌ هُنَا، وَفِي الْغُرْفَةِ مَكْتَبٌ وَكُتُبٌ.', 3),
    (v_les13, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'وَهَلْ عِنْدَكَ مَطْبَخٌ كَبِيرٌ فِي الشَّقَّةِ؟', 'А есть ли у тебя большая кухня в квартире?', 'وَهَلْ عِنْدَكَ مَطْبَخٌ كَبِيرٌ فِي الشَّقَّةِ؟', 4),
    (v_les13, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'الْمَطْبَخُ ضَيِّقٌ قَلِيلًا، وَلٰكِنْ أَمَامَ الْبَيْتِ فِنَاءٌ وَاسِعٌ وَجَمِيلٌ.', 'Кухня немного тесная, но зато перед домом просторный и красивый двор.', 'الْمَطْبَخُ ضَيِّقٌ قَلِيلًا، {br:180} وَلٰكِنْ أَمَامَ الْبَيْتِ فِنَاءٌ وَاسِعٌ وَجَمِيلٌ.', 5),

    (v_les13, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'مَرْحَبًا بِكِ يَا مَرْيَمُ! هٰذَا بَيْتِي، وَأَمَامَ الْبَيْتِ فِنَاءٌ هَادِئٌ.', 'Рада приветствовать тебя, Марьям! Это мой дом, а перед домом тихий двор.', 'مَرْحَبًا بِكِ يَا مَرْيَمُ! {br:180} هٰذَا بَيْتِي، وَأَمَامَ الْبَيْتِ فِنَاءٌ هَادِئٌ.', 6),
    (v_les13, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'بَارَكَ اللَّهُ لَكِ يَا آمِنَةُ! هَلْ عِنْدَكِ غُرْفَةٌ خَاصَّةٌ لِلدَّرْسِ؟', 'Да благословит тебя Аллах, Амина! Есть ли у тебя отдельная комната для занятий?', 'بَارَكَ اللَّهُ لَكِ يَا آمِنَةُ! {br:180} هَلْ عِنْدَكِ غُرْفَةٌ خَاصَّةٌ لِلدَّرْسِ؟', 7),
    (v_les13, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'نَعَمْ، عِنْدِي غُرْفَةٌ وَاسِعَةٌ بِجَانِبِ الْمَطْبَخِ، وَفِيهَا نَافِذَةٌ كَبِيرَةٌ.', 'Да, у меня есть просторная комната рядом с кухней, и в ней большое окно.', 'نَعَمْ، {br:160} عِنْدِي غُرْفَةٌ وَاسِعَةٌ بِجَانِبِ الْمَطْبَخِ، وَفِيهَا نَافِذَةٌ كَبِيرَةٌ.', 8);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('بَيْتٌ', 'дом, жилище', 'байтун', 'noun', 'm', 'بُيُوتٌ', 'ب ي ت', 'С притяжательным местоимением: بَيْتِي (мой дом), فِي بَيْتِي (в моём доме).', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('شَقَّةٌ', 'квартира', 'шакъкъатун', 'noun', 'f', 'شِقَقٌ', 'ش ق ق', 'Обратите внимание на шадду над буквой ق: شَقَّةٌ وَاسِعَةٌ.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('غُرْفَةٌ', 'комната', 'гъурфатун', 'noun', 'f', 'غُرَفٌ', 'غ ر ف', 'Женский род: غُرْفَةٌ هَادِئَةٌ (тихая комната).', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مَطْبَخٌ', 'кухня', 'матˤбахун', 'noun', 'm', 'مَطَابِخُ', 'ط ب خ', 'Имя места по модели مَفْعَلٌ от корня ط-ب-خ («готовить пищу»).', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('فِنَاءٌ', 'двор, внутренний дворик', 'фина̄’ун', 'noun', 'm', 'أَفْنِيَةٌ', 'ف ن ي', 'فِنَاءُ الْبَيْتِ — двор дома.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('سُلَّمٌ', 'лестница', 'суллямун', 'noun', 'm', 'سَلَالِمُ', 'س ل م', 'От того же корня س-ل-م («безопасность, благополучие»), что и السَّلَامُ.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('طَابِقٌ', 'этаж', 'тˤа̄бикъун', 'noun', 'm', 'طَوَابِقُ', 'ط ب ق', 'فِي هٰذَا الطَّابِقِ — на этом этаже.', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('وَاسِعٌ', 'просторный, широкий', 'ўа̄си‘ун', 'adj', 'm', 'و س ع', 'Женский род: وَاسِعَةٌ (شَقَّةٌ وَاسِعَةٌ — просторная квартира).', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('ضَيِّقٌ', 'узкий, тесный', 'дˤаййикъун', 'adj', 'm', 'ض ي ق', 'Антоним слова وَاسِعٌ; женский род: ضَيِّقَةٌ.', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('هَادِئٌ', 'тихий, спокойный', 'hа̄ди’ун', 'adj', 'm', 'ه د أ', 'Хамза пишется на подставке йа (ئ) после кясры; ж.р.: هَادِئَةٌ.', 'published') RETURNING id INTO w10;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('عِنْدَ', 'у, при (с местоимениями: «имеется у...»)', '‘инда', 'preposition', 'ع ن د', 'عِنْدِي — у меня есть; عِنْدَكَ — у тебя (муж.) есть; عِنْدَكِ — у тебя (жен.) есть.', 'published') RETURNING id INTO w11;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'أَمَامَ الْبَيْتِ فِنَاءٌ وَاسِعٌ.', 'Перед домом просторный двор.', 'أَمَامَ الْبَيْتِ فِنَاءٌ وَاسِعٌ.', 1),
    (w3, 'عِنْدِي غُرْفَةٌ هَادِئَةٌ وَوَاسِعَةٌ.', 'У меня есть тихая и просторная комната.', 'عِنْدِي غُرْفَةٌ هَادِئَةٌ وَوَاسِعَةٌ.', 1),
    (w11, 'هَلْ عِنْدَكَ كِتَابٌ جَدِيدٌ؟ — نَعَمْ، عِنْدِي كِتَابٌ جَدِيدٌ.', 'Есть ли у тебя новая книга? — Да, у меня есть новая книга.', 'هَلْ عِنْدَكَ كِتَابٌ جَدِيدٌ؟ {br:180} نَعَمْ، عِنْدِي كِتَابٌ جَدِيدٌ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les13, w1, true, 'بَيْتِي — мой дом', 1),
    (v_les13, w2, true, 'شَقَّةٌ وَاسِعَةٌ — просторная квартира', 2),
    (v_les13, w3, true, 'غُرْفَةٌ هَادِئَةٌ — тихая комната', 3),
    (v_les13, w4, true, 'Имя места مَطْبَخٌ', 4),
    (v_les13, w5, true, 'فِنَاءُ الْبَيْتِ — двор дома', 5),
    (v_les13, w6, true, 'سُلَّمٌ وَاسِعٌ — широкая лестница', 6),
    (v_les13, w7, true, 'فِي هٰذَا الطَّابِقِ — на этом этаже', 7),
    (v_les13, w8, true, 'Антоним: ضَيِّقٌ', 8),
    (v_les13, w9, true, 'Антоним: وَاسِعٌ', 9),
    (v_les13, w10, true, 'Хамза на подставке ئ после кясры', 10),
    (v_les13, w11, true, 'عِنْدِي / عِنْدَكَ / عِنْدَكِ', 11);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les13, v_s_gr,
    'Конструкции обладания: как по-арабски сказать «у меня есть» (عِنْدِي и لِي)',
    'التَّعْبِيرُ عَنِ الْمِلْكِيَّةِ بِـ «عِنْدَ» وَ«لِـ»',
    'В арабском языке нет отдельного бытового глагола *«иметь»* вроде английского *have*. Вместо него используется именное предложение со словом **عِنْدَ** (*у, при себе*) или предлогом **لِـ** (*принадлежит мне / для меня*), к которым присоединяются уже знакомые вам слитные местоимения:\n\n1. **عِنْدِي / عِنْدَكَ / عِنْدَكِ** — используется для **конкретных вещей, предметов, комнат, книг**, которые находятся у человека или в его распоряжении: **عِنْدِي شَقَّةٌ وَاسِعَةٌ** (*У меня есть просторная квартира*).\n2. **لِي / لَكَ / لَكِ** (обратите внимание: перед **ـكَ / ـكِ** предлог **لِـ** получает фатху — **لَكَ، لَكِ**!) — выражает **личную принадлежность, право или родство**: **لِي غُرْفَةٌ هَادِئَةٌ** (*У меня есть своя тихая комната*), **لِي صَدِيقٌ طَيِّبٌ** (*У меня есть добрый друг*).\n\nСлово, обозначающее то, что у вас есть, является **подлежащим** такого предложения и поэтому стоит в **именительном падеже с танвином дамм** (`غُرْفَةٌ`, `كِتَابٌ`, `بَيْتٌ`)!',
    '[
      {
        "caption": "Формы обладания с местоимениями 1-го и 2-го лица",
        "headers": ["Лицо", "С конструкцией عِنْدَ", "С предлогом لِـ", "Пример предложения"],
        "rows": [
          ["Я (أَنَا)", "عِنْدِي (у меня есть)", "لِي (у меня / мне)", "عِنْدِي بَيْتٌ جَمِيلٌ. (У меня красивый дом.)"],
          ["Ты, муж. (أَنْتَ)", "عِنْدَكَ (у тебя есть)", "لَكَ (у тебя / тебе)", "هَلْ عِنْدَكَ مَكْتَبٌ؟ (Есть ли у тебя стол?)"],
          ["Ты, жен. (أَنْتِ)", "عِنْدَكِ (у тебя есть)", "لَكِ (у тебя / тебе)", "لَكِ غُرْفَةٌ وَاسِعَةٌ. (У тебя просторная комната.)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "لِي (у меня — с кясрой перед ـي)", "right": "لَكَ / لَكِ (у тебя — с фатхой перед ـكَ / ـكِ!)", "note": "Перед всеми слитными местоимениями, кроме ـِي («мой/мне»), предлог لِـ меняет кясру на фатху: لَكَ، لَكِ." }
    ]'::jsonb,
    '[
      { "ar": "عِنْدِي شَقَّةٌ هَادِئَةٌ، وَأَمَامَ الْبَيْتِ فِنَاءٌ وَاسِعٌ.", "ru": "У меня тихая квартира, а перед домом просторный двор." },
      { "ar": "هَلْ عِنْدَكِ غُرْفَةٌ وَاسِعَةٌ؟ — نَعَمْ، لِي غُرْفَةٌ وَاسِعَةٌ.", "ru": "Есть ли у тебя просторная комната? — Да, у меня есть просторная комната." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les13, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу Тарика и Ясира: что находится перед домом Тарика?', NULL,
      '{"options": ["Просторный и красивый двор (فِنَاءٌ وَاسِعٌ وَجَمِيلٌ)", "Большая библиотека", "Узкая улица", "Рынок"], "correct": 0}'::jsonb,
      'Тарик говорит: وَلٰكِنْ أَمَامَ الْبَيْتِ فِنَاءٌ وَاسِعٌ وَجَمِيلٌ.', 1, false, 'published', 1),
    (v_les13, v_s_ex, 'grammar_vocab', 'ar2ru', 'Что означает предложение «عِنْدِي غُرْفَةٌ هَادِئَةٌ»?', 'عِنْدِي غُرْفَةٌ هَادِئَةٌ',
      '{"options": ["У меня есть тихая комната", "Моя комната тесная", "Я в большой кухне", "Перед домом широкая лестница"], "correct": 0}'::jsonb,
      'عِنْدِي — у меня есть, غُرْفَةٌ هَادِئَةٌ — тихая комната.', 1, false, 'published', 2),
    (v_les13, v_s_ex, 'grammar_vocab', 'ru2ar', 'Выберите антоним (противоположное по смыслу слово) к прилагательному «وَاسِعٌ» (просторный, широкий):', NULL,
      '{"options": ["ضَيِّقٌ", "هَادِئٌ", "جَدِيدٌ", "مَفْتُوحٌ"], "correct": 0}'::jsonb,
      'وَاسِعٌ (просторный, широкий) ↔ ضَيِّقٌ (тесный, узкий).', 1, false, 'published', 3),
    (v_les13, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'أَمَامَ الْبَيْتِ فِنَاءٌ وَاسِعٌ، وَالشَّقَّةُ هَادِئَةٌ.',
      '{"tts_text": "أَمَامَ الْبَيْتِ فِنَاءٌ وَاسِعٌ، وَالشَّقَّةُ هَادِئَةٌ.", "options": ["أَمَامَ الْبَيْتِ فِنَاءٌ وَاسِعٌ، وَالشَّقَّةُ هَادِئَةٌ.", "الْمَطْبَخُ ضَيِّقٌ قَلِيلًا.", "هَلْ عِنْدَكَ مَطْبَخٌ كَبِيرٌ؟", "الشَّقَّةُ فِي هٰذَا الطَّابِقِ."], "correct": 0}'::jsonb,
      'Прозвучало: أَمَامَ الْبَيْتِ فِنَاءٌ وَاسِعٌ، وَالشَّقَّةُ هَادِئَةٌ.', 1, false, 'published', 4),
    (v_les13, v_s_ex, 'grammar_vocab', 'grammar_choice', 'В каком падеже стоит слово «غُرْفَةٌ» в предложении «لِي غُرْفَةٌ وَاسِعَةٌ» (У меня просторная комната)?', 'لِي غُرْفَةٌ وَاسِعَةٌ',
      '{"options": ["В именительном падеже с танвином дамм, так как это подлежащее", "В родительном падеже с кясрой", "С сукуном на конце", "Обязательно с артиклем الـ"], "correct": 0}'::jsonb,
      'В конструкциях لِي غُرْفَةٌ и عِنْدِي غُرْفَةٌ слово غُرْفَةٌ является отложенным подлежащим и стоит в именительном падеже (танвин дамм).', 2, false, 'published', 5),
    (v_les13, v_s_ex, 'grammar_vocab', 'fill_blank', 'Дополните вопрос Амине (к женщине): «هَلْ ___ غُرْفَةٌ وَاسِعَةٌ يَا آمِنَةُ؟»', 'هَلْ ___ غُرْفَةٌ وَاسِعَةٌ يَا آمِنَةُ؟',
      '{"options": ["عِنْدَكِ", "عِنْدَكَ", "عِنْدِي", "مِنْ"], "correct": 0}'::jsonb,
      'При обращении к женщине используется окончание ـكِ с кясрой: عِنْدَكِ.', 1, false, 'published', 6),
    (v_les13, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «У меня есть просторная квартира на этом этаже»:', NULL,
      '{"target_tokens": ["عِنْدِي", "شَقَّةٌ", "وَاسِعَةٌ", "فِي", "هٰذَا", "الطَّابِقِ."], "distractors": ["وَاسِعٌ", "الطَّابِقُ"]}'::jsonb,
      'شَقَّةٌ — ж.р. (وَاسِعَةٌ), а после предлога فِي слово الطَّابِقِ получает кясру.', 2, false, 'published', 7),
    (v_les13, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте слова по теме «Дом» с их переводом:', NULL,
      '{"pairs": [{"left": "شَقَّةٌ", "right": "квартира"}, {"left": "مَطْبَخٌ", "right": "кухня"}, {"left": "فِنَاءٌ", "right": "двор"}, {"left": "سُلَّمٌ", "right": "лестница"}]}'::jsonb,
      'Отлично! Все четыре ключевых слова усвоены.', 1, false, 'published', 8),
    (v_les13, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «У меня есть тихая комната»', NULL,
      '{"accepted": ["عِنْدِي غُرْفَةٌ هَادِئَةٌ", "عندي غرفة هادئة", "لِي غُرْفَةٌ هَادِئَةٌ", "لي غرفة هادئة", "عِنْدِي غُرْفَةٌ هَادِئَةٌ."], "hint_words": ["عِنْدِي", "غُرْفَةٌ", "هَادِئَةٌ", "هَادِئٌ", "مَطْبَخٌ"]}'::jsonb,
      'عِنْدِي غُرْفَةٌ هَادِئَةٌ (или لِي غُرْفَةٌ هَادِئَةٌ).', 2, false, 'published', 9);

  -- ==========================================================================
  -- УРОК 14 · Вещи в доме и порядок (الْغُرْفَةُ النَّظِيفَةُ vs الْغُرْفَةُ نَظِيفَةٌ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c4, 2,
    'Урок 14 · Вещи в доме и порядок',
    'الدَّرْسُ الرَّابِعَ عَشَرَ: أَثَاثُ الْبَيْتِ وَالنَّظَافَةُ',
    'standard',
    'Амина и Марьям наводят порядок в комнате перед приходом гостей, а Ясир обустраивает свою учебную комнату. Полное согласование прилагательного с определённым существительным и его отличие от сказуемого.',
    18, 'published', 14
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 14
  RETURNING id INTO v_les14;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les14;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les14;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les14;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les14;
  DELETE FROM public.exercises WHERE lesson_id = v_les14;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les14, 'dialog', 'Сцена 1 · Амина и Марьям готовят комнату к приходу гостей', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les14, 'dialog', 'Сцена 2 · Ясир и Тарик расставляют мебель в комнате', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les14, 'vocabulary', 'Словарь урока (10 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les14, 'grammar', '«Чистая комната» или «Комната чистая»: роль артикля الـ', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les14, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les14, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les14, v_s_d1, v_amina,  'a', 'آمِنَةُ', 'f', 'الْغُرْفَةُ نَظِيفَةٌ وَمُرَتَّبَةٌ الْآنَ، وَالْحَمْدُ لِلَّهِ!', 'Комната сейчас чистая и прибранная, хвала Аллаху!', 'الْغُرْفَةُ نَظِيفَةٌ وَمُرَتَّبَةٌ الْآنَ، {br:160} وَالْحَمْدُ لِلَّهِ!', 1),
    (v_les14, v_s_d1, v_maryam, 'b', 'مَرْيَمُ', 'f', 'نَعَمْ! السَّجَّادَةُ الْجَدِيدَةُ فِي وَسَطِ الْغُرْفَةِ، وَالْمَائِدَةُ الْكَبِيرَةُ بِجَانِبِ النَّافِذَةِ.', 'Да! Новый ковёр посреди комнаты, а большой обеденный стол рядом с окном.', 'نَعَمْ! {br:160} السَّجَّادَةُ الْجَدِيدَةُ فِي وَسَطِ الْغُرْفَةِ، {br:180} وَالْمَائِدَةُ الْكَبِيرَةُ بِجَانِبِ النَّافِذَةِ.', 2),
    (v_les14, v_s_d1, v_amina,  'a', 'آمِنَةُ', 'f', 'وَأَيْنَ السَّاعَةُ الْقَدِيمَةُ وَالْمِرْآةُ؟', 'А где старые часы и зеркало?', 'وَأَيْنَ السَّاعَةُ الْقَدِيمَةُ وَالْمِرْآةُ؟', 3),
    (v_les14, v_s_d1, v_maryam, 'b', 'مَرْيَمُ', 'f', 'السَّاعَةُ الْقَدِيمَةُ عَلَى الْحَائِطِ، وَالْمِرْآةُ النَّظِيفَةُ بِجَانِبِ الْخِزَانَةِ.', 'Старые часы на стене, а чистое зеркало рядом со шкафом.', 'السَّاعَةُ الْقَدِيمَةُ عَلَى الْحَائِطِ، {br:180} وَالْمِرْآةُ النَّظِيفَةُ بِجَانِبِ الْخِزَانَةِ.', 4),

    (v_les14, v_s_d2, v_yasir,  'a', 'يَاسِرٌ', 'm', 'انْظُرْ يَا طَارِقُ: السَّرِيرُ الْجَدِيدُ بِجَانِبِ الْخِزَانَةِ، وَالْمَكْتَبُ أَمَامَ النَّافِذَةِ.', 'Посмотри, Тарик: новая кровать рядом со шкафом, а письменный стол перед окном.', 'انْظُرْ يَا طَارِقُ: {br:180} السَّرِيرُ الْجَدِيدُ بِجَانِبِ الْخِزَانَةِ، وَالْمَكْتَبُ أَمَامَ النَّافِذَةِ.', 5),
    (v_les14, v_s_d2, v_tariq,  'b', 'طَارِقٌ', 'm', 'تَرْتِيبٌ جَمِيلٌ! وَعَلَى الْمَكْتَبِ الْمِصْبَاحُ الْجَدِيدُ وَكِتَابُ اللُّغَةِ الْعَرَبِيَّةِ.', 'Прекрасный порядок! А на столе — новая лампа и книга арабского языка.', 'تَرْتِيبٌ جَمِيلٌ! {br:180} وَعَلَى الْمَكْتَبِ الْمِصْبَاحُ الْجَدِيدُ وَكِتَابُ اللُّغَةِ الْعَرَبِيَّةِ.', 6),
    (v_les14, v_s_d2, v_yasir,  'a', 'يَاسِرٌ', 'm', 'الْغُرْفَةُ الْمُرَتَّبَةُ مُفِيدَةٌ جِدًّا لِلدَّرْسِ وَالْقِرَاءَةِ.', 'Прибранная комната очень полезна для урока и чтения.', 'الْغُرْفَةُ الْمُرَتَّبَةُ مُفِيدَةٌ جِدًّا لِلدَّرْسِ وَالْقِرَاءَةِ.', 7);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('سَرِيرٌ', 'кровать, ложе', 'сарӣрун', 'noun', 'm', 'أَسِرَّةٌ', 'س ر ر', 'Мужской род: السَّرِيرُ الْجَدِيدُ (новая кровать).', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('خِزَانَةٌ', 'шкаф', 'хиза̄натун', 'noun', 'f', 'خَزَائِنُ', 'خ ز ن', 'خِزَانَةُ الْكُتُبِ — книжный шкаф.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مَائِدَةٌ', 'обеденный стол, трапезный стол', 'ма̄’идатун', 'noun', 'f', 'مَوَائِدُ', 'م ي د', 'Отличайте: مَكْتَبٌ — письменный/рабочий стол, مَائِدَةٌ — обеденный стол.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مِصْبَاحٌ', 'лампа, светильник', 'мисˤба̄х̣ун', 'noun', 'm', 'مَصَابِيحُ', 'ص ب ح', 'От корня ص-ب-ح («утро, свет»): имя орудия по модели مِفْعَالٌ.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('سَجَّادَةٌ', 'ковёр; молитвенный коврик', 'саджа̄датун', 'noun', 'f', 'سَجَّادٌ', 'س ج د', 'От корня س-ج-د («земной поклон в молитве»).', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مِرْآةٌ', 'зеркало', 'мир’а̄тун', 'noun', 'f', 'مَرَايَا', 'ر أ ي', 'Пишется с волнистым знаком мадды آ (хамза + долгий Алиф) после сукуна: مِرْآةٌ.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('سَاعَةٌ', 'часы; час', 'са̄‘атун', 'noun', 'f', 'سَاعَاتٌ', 'س و ع', 'Означает как прибор («настенные/наручные часы»), так и единицу времени («один час»).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('نَظِيفٌ', 'чистый, опрятный', 'назˤӣфун', 'adj', 'm', 'ن ظ ف', 'Женский род: نَظِيفَةٌ.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مُرَتَّبٌ', 'прибранный, аккуратный, упорядоченный', 'мураттабун', 'adj', 'm', 'ر ت ب', 'Причастие с шаддой над ت; женский род: مُرَتَّبَةٌ.', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('قَدِيمٌ', 'старый, старинный, давний', 'къадӣмун', 'adj', 'm', 'ق د م', 'Антоним слова جَدِيدٌ (новый); женский род: قَدِيمَةٌ.', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w4, 'عَلَى الْمَكْتَبِ مِصْبَاحٌ جَدِيدٌ.', 'На письменном столе новая лампа.', 'عَلَى الْمَكْتَبِ مِصْبَاحٌ جَدِيدٌ.', 1),
    (w8, 'الْغُرْفَةُ النَّظِيفَةُ مُرَتَّبَةٌ وَجَمِيلَةٌ.', 'Чистая комната прибрана и красива.', 'الْغُرْفَةُ النَّظِيفَةُ مُرَتَّبَةٌ وَجَمِيلَةٌ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les14, w1, true, 'السَّرِيرُ الْجَدِيدُ — новая кровать', 1),
    (v_les14, w2, true, 'بِجَانِبِ الْخِزَانَةِ — рядом со шкафом', 2),
    (v_les14, w3, true, 'الْمَائِدَةُ الْكَبِيرَةُ — большой обеденный стол', 3),
    (v_les14, w4, true, 'Модель орудия مِفْعَالٌ', 4),
    (v_les14, w5, true, 'Ковёр / молитвенный коврик', 5),
    (v_les14, w6, true, 'الْمِرْآةُ النَّظِيفَةُ — чистое зеркало', 6),
    (v_les14, w7, true, 'Часы; один час', 7),
    (v_les14, w8, true, 'Чистый (ж.р. نَظِيفَةٌ)', 8),
    (v_les14, w9, true, 'Прибранный, аккуратный', 9),
    (v_les14, w10, true, 'Антоним: جَدِيدٌ', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les14, v_s_gr,
    'Согласованное определение с артиклем الـ и его отличие от сказуемого',
    'النَّعْتُ الْمَعْرِفَةُ وَالْفَرْقُ بَيْنَهُ وَبَيْنَ الْخَبَرِ',
    'В арабском языке один-единственный артикль **الـ** перед прилагательным полностью меняет структуру фразы — превращает словосочетание в законченное предложение или наоборот:\n\n1. **Оба слова с артиклем الـ → это словосочетание (определение, النَّعْتُ)**:\n   - **الْغُرْفَةُ النَّظِيفَةُ** — *чистая комната* *(мы ещё не сказали, что с ней — это только подлежащее!)*.\n   - Прилагательное копирует у существительного **4 признака**: артикль **الـ**, род, число и падеж (**فِي الْغُرْفَةِ النَّظِيفَةِ** — *в чистой комнате*).\n2. **Первое слово с الـ, а второе БЕЗ الـ (с танвином) → это законченное предложение**:\n   - **الْغُرْفَةُ نَظِيفَةٌ.** — *Комната чистая.* *(подлежащее + сказуемое)*.\n3. **Оба вместе в одном богатом предложении**:\n   - **الْغُرْفَةُ الْمُرَتَّبَةُ مُفِيدَةٌ.** — *Прибранная комната полезна.*',
    '[
      {
        "caption": "Сравнение трёх моделей по наличию артикля الـ",
        "headers": ["Арабская конструкция", "Схема артиклей", "Перевод и статус"],
        "rows": [
          ["غُرْفَةٌ نَظِيفَةٌ", "БЕЗ الـ + БЕЗ الـ", "чистая комната (неопред. словосочетание)"],
          ["الْغُرْفَةُ النَّظِيفَةُ", "الـ + الـ", "чистая комната (опред. словосочетание)"],
          ["الْغُرْفَةُ نَظِيفَةٌ.", "الـ + БЕЗ الـ", "Комната чистая. (законченное предложение!)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "الْبَيْتُ الْوَاسِعُ (просторный дом — фраза не окончена)", "right": "الْبَيْتُ وَاسِعٌ. (Дом просторный. — полное предложение)", "note": "Чтобы сказать «Просторный дом тихий», ставим الـ у определения и танвин у сказуемого: الْبَيْتُ الْوَاسِعُ هَادِئٌ." }
    ]'::jsonb,
    '[
      { "ar": "السَّاعَةُ الْقَدِيمَةُ عَلَى الْحَائِطِ.", "ru": "Старые часы на стене." },
      { "ar": "فِي الْغُرْفَةِ النَّظِيفَةِ سَجَّادَةٌ جَدِيدَةٌ.", "ru": "В чистой комнате новый ковёр." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les14, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу Амины и Марьям: где стоит чистое зеркало (الْمِرْآةُ النَّظِيفَةُ)?', NULL,
      '{"options": ["Рядом со шкафом (بِجَانِبِ الْخِزَانَةِ)", "На письменном столе", "В кухне", "Перед дверью"], "correct": 0}'::jsonb,
      'Марьям отвечает: وَالْمِرْآةُ النَّظِيفَةُ بِجَانِبِ الْخِزَانَةِ.', 1, false, 'published', 1),
    (v_les14, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Какая из записей является ЗАКОНЧЕННЫМ предложением «Кровать новая.»?', NULL,
      '{"options": ["السَّرِيرُ جَدِيدٌ.", "السَّرِيرُ الْجَدِيدُ", "سَرِيرٌ جَدِيدٌ", "سَرِيرُ الْجَدِيدِ"], "correct": 0}'::jsonb,
      'Определённое подлежащее с الـ (السَّرِيرُ) + неопределённое сказуемое с танвином (جَدِيدٌ) = законченное предложение!', 1, false, 'published', 2),
    (v_les14, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Выберите правильную форму для предложного сочетания «в чистой комнате»:', NULL,
      '{"options": ["فِي الْغُرْفَةِ النَّظِيفَةِ", "فِي الْغُرْفَةِ نَظِيفَةٌ", "فِي غُرْفَةٍ النَّظِيفَةِ", "فِي الْغُرْفَةِ النَّظِيفَةُ"], "correct": 0}'::jsonb,
      'Определение النَّظِيفَةِ согласуется с الْغُرْفَةِ и в артикле الـ, и в женском роде, и в родительном падеже с кясрой!', 2, false, 'published', 3),
    (v_les14, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'عَلَى الْمَكْتَبِ الْمِصْبَاحُ الْجَدِيدُ.',
      '{"tts_text": "عَلَى الْمَكْتَبِ الْمِصْبَاحُ الْجَدِيدُ.", "options": ["عَلَى الْمَكْتَبِ الْمِصْبَاحُ الْجَدِيدُ.", "السَّاعَةُ الْقَدِيمَةُ عَلَى الْحَائِطِ.", "الْغُرْفَةُ نَظِيفَةٌ وَمُرَتَّبَةٌ.", "الْمَائِدَةُ الْكَبِيرَةُ بِجَانِبِ النَّافِذَةِ."], "correct": 0}'::jsonb,
      'Прозвучало: عَلَى الْمَكْتَبِ الْمِصْبَاحُ الْجَدِيدُ.', 1, false, 'published', 4),
    (v_les14, v_s_ex, 'grammar_vocab', 'fill_blank', 'Подберите согласованное определение: «الْغُرْفَةُ ___ مُفِيدَةٌ لِلدَّرْسِ.» («Прибранная комната полезна для урока»):', 'الْغُرْفَةُ ___ مُفِيدَةٌ لِلدَّرْسِ.',
      '{"options": ["الْمُرَتَّبَةُ", "مُرَتَّبَةٌ", "الْمُرَتَّبُ", "مُرَتَّبٌ"], "correct": 0}'::jsonb,
      'Определение к الْغُرْفَةُ должно иметь артикль الـ, женский род и дамму: الْمُرَتَّبَةُ.', 2, false, 'published', 5),
    (v_les14, v_s_ex, 'grammar_vocab', 'ru2ar', 'Как по-арабски называется «обеденный стол» (в отличие от письменного стола مَكْتَبٌ)?', NULL,
      '{"options": ["مَائِدَةٌ", "مِرْآةٌ", "خِزَانَةٌ", "مِصْبَاحٌ"], "correct": 0}'::jsonb,
      'مَائِدَةٌ — обеденный / трапезный стол.', 1, false, 'published', 6),
    (v_les14, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Новый ковёр посреди комнаты»:', NULL,
      '{"target_tokens": ["السَّجَّادَةُ", "الْجَدِيدَةُ", "فِي", "وَسَطِ", "الْغُرْفَةِ."], "distractors": ["جَدِيدَةٌ", "الْجَدِيدُ"]}'::jsonb,
      'السَّجَّادَةُ الْجَدِيدَةُ — определённое подлежащее с согласованным определением женского рода.', 2, false, 'published', 7),
    (v_les14, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте предметы домашнего быта с их переводом:', NULL,
      '{"pairs": [{"left": "سَرِيرٌ", "right": "кровать"}, {"left": "خِزَانَةٌ", "right": "шкаф"}, {"left": "مِصْبَاحٌ", "right": "лампа, светильник"}, {"left": "مِرْآةٌ", "right": "зеркало"}]}'::jsonb,
      'Прекрасно!', 1, false, 'published', 8),
    (v_les14, v_s_ex, 'writing', 'translate_sentence', 'Переведите законченное предложение: «Комната чистая и прибранная»', NULL,
      '{"accepted": ["الْغُرْفَةُ نَظِيفَةٌ وَمُرَتَّبَةٌ", "الغرفة نظيفة ومرتبة", "الْغُرْفَةُ نَظِيفَةٌ وَمُرَتَّبَةٌ."], "hint_words": ["الْغُرْفَةُ", "نَظِيفَةٌ", "وَمُرَتَّبَةٌ", "النَّظِيفَةُ", "نَظِيفٌ"]}'::jsonb,
      'الْغُرْفَةُ نَظِيفَةٌ وَمُرَتَّبَةٌ. — сказуемые стоят без артикля الـ!', 2, false, 'published', 9);

  -- ==========================================================================
  -- УРОК 15 · Далеко и близко (ذٰلِكَ / تِلْكَ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c4, 3,
    'Урок 15 · Вид из окна: далеко и близко',
    'الدَّرْسُ الْخَامِسَ عَشَرَ: مِنَ النَّافِذَةِ — ذٰلِكَ وَتِلْكَ',
    'standard',
    'Устаз Мансур и Ясир смотрят из окна на улицу, сад и высокий минарет мечети, а устаза Сальма и Марьям сравнивают близкую школу и далёкий парк. Указательные местоимения дальнего предмета ذٰلِكَ (м.р.) и تِلْكَ (ж.р.).',
    18, 'published', 15
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 15
  RETURNING id INTO v_les15;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les15;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les15;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les15;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les15;
  DELETE FROM public.exercises WHERE lesson_id = v_les15;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les15, 'dialog', 'Сцена 1 · Ясир и устаз Мансур смотрят на квартал из окна', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les15, 'dialog', 'Сцена 2 · Устаза Сальма и Марьям у окна учебного зала', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les15, 'vocabulary', 'Словарь урока (10 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les15, 'grammar', 'Указательные местоимения дальнего плана: ذٰلِكَ (м.р.) и تِلْكَ (ж.р.)', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les15, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les15, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les15, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'مَا أَجْمَلَ الْمَنْظَرَ مِنَ النَّافِذَةِ يَا أُسْتَاذُ! هٰذَا شَارِعٌ وَاسِعٌ وَطَوِيلٌ.', 'Как прекрасен вид из окна, устаз! Это широкая и длинная улица.', 'مَا أَجْمَلَ الْمَنْظَرَ مِنَ النَّافِذَةِ يَا أُسْتَاذُ! {br:180} هٰذَا شَارِعٌ وَاسِعٌ وَطَوِيلٌ.', 1),
    (v_les15, v_s_d1, v_mansur, 'b', 'مَنْصُورٌ', 'm', 'نَعَمْ يَا يَاسِرُ. هٰذَا مَرْكَزُنَا هُنَا، وَذٰلِكَ مَسْجِدُ الْحَيِّ هُنَاكَ.', 'Да, Ясир. Это наш центр здесь, а то — квартальная мечеть там.', 'نَعَمْ يَا يَاسِرُ. {br:160} هٰذَا مَرْكَزُنَا هُنَا، {br:180} وَذٰلِكَ مَسْجِدُ الْحَيِّ هُنَاكَ.', 2),
    (v_les15, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'وَمَا تِلْكَ الْبِنَايَةُ الْعَالِيَةُ بِجَانِبِ الْمَسْجِدِ؟', 'А что то за высокое строение рядом с мечетью?', 'وَمَا تِلْكَ الْبِنَايَةُ الْعَالِيَةُ بِجَانِبِ الْمَسْجِدِ؟', 3),
    (v_les15, v_s_d1, v_mansur, 'b', 'مَنْصُورٌ', 'm', 'تِلْكَ مِئْذَنَةُ الْمَسْجِدِ! الْمِئْذَنَةُ عَالِيَةٌ وَجَمِيلَةٌ، وَأَمَامَ الْمَسْجِدِ حَدِيقَةٌ هَادِئَةٌ.', 'То — минарет мечети! Минарет высокий и красивый, а перед мечетью тихий сад.', 'تِلْكَ مِئْذَنَةُ الْمَسْجِدِ! {br:180} الْمِئْذَنَةُ عَالِيَةٌ وَجَمِيلَةٌ، وَأَمَامَ الْمَسْجِدِ حَدِيقَةٌ هَادِئَةٌ.', 4),

    (v_les15, v_s_d2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'انْظُرِي يَا أُسْتَاذَةُ سَلْمَى: هٰذِهِ شَجَرَةٌ قَصِيرَةٌ أَمَامَ الْبَابِ، وَتِلْكَ شَجَرَةٌ طَوِيلَةٌ فِي الْحَدِيقَةِ.', 'Посмотрите, устаза Сальма: это невысокое дерево перед дверью, а то — высокое дерево в саду.', 'انْظُرِي يَا أُسْتَاذَةُ سَلْمَى: {br:180} هٰذِهِ شَجَرَةٌ قَصِيرَةٌ أَمَامَ الْبَابِ، {br:180} وَتِلْكَ شَجَرَةٌ طَوِيلَةٌ فِي الْحَدِيقَةِ.', 5),
    (v_les15, v_s_d2, v_salma,  'b', 'سَلْمَى',  'f', 'صَحِيحٌ! وَهٰذِهِ مَكْتَبَةٌ قَرِيبَةٌ، وَتِلْكَ مَدْرَسَةٌ كَبِيرَةٌ خَلْفَ الْحَدِيقَةِ.', 'Верно! И это близкая библиотека, а то — большая школа позади сада.', 'صَحِيحٌ! {br:160} وَهٰذِهِ مَكْتَبَةٌ قَرِيبَةٌ، {br:180} وَتِلْكَ مَدْرَسَةٌ كَبِيرَةٌ خَلْفَ الْحَدِيقَةِ.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('ذٰلِكَ', 'то, тот (мужской род, для далёкого предмета)', 'за̄лика', 'pronoun', 'm', 'Как и в هٰذَا, после буквы ذ произносится долгий скрытый Алиф: [за̄лика]!', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, grammar_notes, status) VALUES
    ('تِلْكَ', 'то, та (женский род, для далёкого предмета)', 'тилька', 'pronoun', 'f', 'Дальняя пара к ближнему местоимению هٰذِهِ: هٰذِهِ شَجَرَةٌ ↔ تِلْكَ شَجَرَةٌ.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('شَارِعٌ', 'улица', 'ша̄ри‘ун', 'noun', 'm', 'شَوَارِعُ', 'ش ر ع', 'شَارِعٌ وَاسِعٌ وَطَوِيلٌ — широкая и длинная улица.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('حَدِيقَةٌ', 'сад, парк, сквер', 'х̣адӣкъатун', 'noun', 'f', 'حَدَائِقُ', 'ح د ق', 'Женский род: حَدِيقَةٌ جَمِيلَةٌ.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('شَجَرَةٌ', 'дерево', 'шаджаратун', 'noun', 'f', 'أَشْجَارٌ', 'ش ج ر', 'Единичное имя дерева ж.р.: هٰذِهِ شَجَرَةٌ، وَتِلْكَ شَجَرَةٌ.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مَدْرَسَةٌ', 'школа', 'мадрасатун', 'noun', 'f', 'مَدَارِسُ', 'د ر س', 'Имя места от знакомого вам корня د-ر-س (ср. دَرْسٌ — урок, مُدَرِّسٌ — преподаватель).', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مِئْذَنَةٌ', 'минарет', 'ми’занатун', 'noun', 'f', 'مَآذِنُ', 'أ ذ ن', 'От корня أ-ذ-ن («возвещать, призывать» — однокоренное со словом أَذَانٌ!).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('طَوِيلٌ', 'длинный; высокий (о росте, дереве)', 'тˤаўӣлюн', 'adj', 'm', 'ط و ل', 'Женский род: طَوِيلَةٌ.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('قَصِيرٌ', 'короткий; невысокий', 'къасˤӣрун', 'adj', 'm', 'ق ص ر', 'Антоним слова طَوِيلٌ; женский род: قَصِيرَةٌ.', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('عَالٍ', 'высокий, возвышенный (о здании, минарете, горе)', '‘а̄лин', 'adj', 'm', 'ع ل و', 'В м.р. без артикля оканчивается на танвин кяср ـٍ (عَالٍ, с артиклем — الْعَالِي), а в ж.р. основа раскрывается полностью: عَالِيَةٌ!', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'هٰذَا بَيْتٌ قَرِيبٌ، وَذٰلِكَ مَسْجِدٌ كَبِيرٌ.', 'Это близкий дом, а то — большая мечеть.', 'هٰذَا بَيْتٌ قَرِيبٌ، {br:180} وَذٰلِكَ مَسْجِدٌ كَبِيرٌ.', 1),
    (w2, 'هٰذِهِ مَكْتَبَةٌ، وَتِلْكَ مَدْرَسَةٌ جَدِيدَةٌ.', 'Это библиотека, а то — новая школа.', 'هٰذِهِ مَكْتَبَةٌ، {br:180} وَتِلْكَ مَدْرَسَةٌ جَدِيدَةٌ.', 1),
    (w7, 'تِلْكَ مِئْذَنَةٌ عَالِيَةٌ وَجَمِيلَةٌ.', 'То — высокий и красивый минарет.', 'تِلْكَ مِئْذَنَةٌ عَالِيَةٌ وَجَمِيلَةٌ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les15, w1, true, 'Дальнее указательное м.р. (пара к هٰذَا)', 1),
    (v_les15, w2, true, 'Дальнее указательное ж.р. (пара к هٰذِهِ)', 2),
    (v_les15, w3, true, 'شَارِعٌ طَوِيلٌ — длинная улица', 3),
    (v_les15, w4, true, 'حَدِيقَةٌ هَادِئَةٌ — тихий сад', 4),
    (v_les15, w5, true, 'شَجَرَةٌ طَوِيلَةٌ — высокое дерево', 5),
    (v_les15, w6, true, 'Корень د - ر - س', 6),
    (v_les15, w7, true, 'مِئْذَنَةُ الْمَسْجِدِ — минарет мечети', 7),
    (v_les15, w8, true, 'Антоним: قَصِيرٌ', 8),
    (v_les15, w9, true, 'Антоним: طَوِيلٌ', 9),
    (v_les15, w10, true, 'عَالٍ (м.р.) / عَالِيَةٌ (ж.р.)', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les15, v_s_gr,
    'Близко и далеко: полная система указательных местоимений ед. числа',
    'أَسْمَاءُ الْإِشَارَةِ لِلْقَرِيبِ وَلِلْبَعِيدِ',
    'Теперь вы можете указывать на предметы как **рядом с собой (هُنَا — здесь)**, так и **вдали (هُنَاكَ — там)**:\n\n- **Мужской род**: **هٰذَا** (*это, этот*) ↔ **ذٰلِكَ** (*то, тот*): **هٰذَا شَارِعٌ قَرِيبٌ، وَذٰلِكَ مَسْجِدٌ بَعِيدٌ.**\n- **Женский род**: **هٰذِهِ** (*это, эта*) ↔ **تِلْكَ** (*то, та*): **هٰذِهِ مَكْتَبَةٌ، وَتِلْكَ مَدْرَسَةٌ.**\n\n**Важное правило с артиклем الـ после указательного слова**:\n- Без артикля **الـ** получается готовое предложение: **تِلْكَ مِئْذَنَةٌ.** (*То — минарет.*)\n- С артиклем **الـ** два слова сливаются в единое словосочетание (*«тот минарет...»*): **تِلْكَ الْمِئْذَنَةُ عَالِيَةٌ.** (*Тот минарет высокий.*)',
    '[
      {
        "caption": "Указательные местоимения единственного числа",
        "headers": ["Род предмета", "Близко (هُنَا — здесь)", "Далеко (هُنَاكَ — там)", "Пример противопоставления"],
        "rows": [
          ["Мужской род", "هٰذَا [hа̄за̄]", "ذٰلِكَ [за̄лика]", "هٰذَا بَيْتٌ، وَذٰلِكَ مَسْجِدٌ."],
          ["Женский род", "هٰذِهِ [hа̄зиhи]", "تِلْكَ [тилька]", "هٰذِهِ شَجَرَةٌ، وَتِلْكَ مَدْرَسَةٌ."]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "ذٰلِكَ شَارِعٌ. (То — улица.)", "right": "ذٰلِكَ الشَّارِعُ وَاسِعٌ. (Та улица широкая.)", "note": "Если сразу после ذٰلِكَ / تِلْكَ стоит слово с الـ, они вместе образуют подлежащее («тот дом / та школа»)." }
    ]'::jsonb,
    '[
      { "ar": "هٰذِهِ شَجَرَةٌ قَصِيرَةٌ، وَتِلْكَ شَجَرَةٌ طَوِيلَةٌ.", "ru": "Это невысокое дерево, а то — высокое дерево." },
      { "ar": "تِلْكَ الْمِئْذَنَةُ عَالِيَةٌ وَجَمِيلَةٌ.", "ru": "Тот минарет высокий и красивый." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les15, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу устаза Мансура и Ясира: что находится перед квартальной мечетью?', NULL,
      '{"options": ["Тихий сад (حَدِيقَةٌ هَادِئَةٌ)", "Старый рынок", "Узкая лестница", "Вокзал"], "correct": 0}'::jsonb,
      'Устаз Мансур говорит: وَأَمَامَ الْمَسْجِدِ حَدِيقَةٌ هَادِئَةٌ.', 1, false, 'published', 1),
    (v_les15, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Какое указательное слово нужно поставить перед словом женского рода «مِئْذَنَةٌ» (минарет), находящимся ВДАЛИ?', NULL,
      '{"options": ["تِلْكَ", "ذٰلِكَ", "هٰذَا", "هُوَ"], "correct": 0}'::jsonb,
      'مِئْذَنَةٌ — слово женского рода (с تاء مربوطة), поэтому для дальнего предмета выбираем تِلْكَ!', 1, false, 'published', 2),
    (v_les15, v_s_ex, 'grammar_vocab', 'ar2ru', 'Переведите предложение «تِلْكَ الْمَدْرَسَةُ كَبِيرَةٌ.»:', 'تِلْكَ الْمَدْرَسَةُ كَبِيرَةٌ.',
      '{"options": ["Та школа большая.", "Это большая школа.", "То — школа.", "В той школе большой зал."], "correct": 0}'::jsonb,
      'تِلْكَ + الْمَدْرَسَةُ (с артиклем الـ) = подлежащее «Та школа», كَبِيرَةٌ = сказуемое «большая».', 2, false, 'published', 3),
    (v_les15, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'هٰذِهِ شَجَرَةٌ قَصِيرَةٌ، وَتِلْكَ شَجَرَةٌ طَوِيلَةٌ.',
      '{"tts_text": "هٰذِهِ شَجَرَةٌ قَصِيرَةٌ، وَتِلْكَ شَجَرَةٌ طَوِيلَةٌ.", "options": ["هٰذِهِ شَجَرَةٌ قَصِيرَةٌ، وَتِلْكَ شَجَرَةٌ طَوِيلَةٌ.", "هٰذَا شَارِعٌ وَاسِعٌ وَطَوِيلٌ.", "تِلْكَ مِئْذَنَةُ الْمَسْجِدِ!", "هٰذِهِ مَكْتَبَةٌ قَرِيبَةٌ."], "correct": 0}'::jsonb,
      'Прозвучало: هٰذِهِ شَجَرَةٌ قَصِيرَةٌ، وَتِلْكَ شَجَرَةٌ طَوِيلَةٌ.', 1, false, 'published', 4),
    (v_les15, v_s_ex, 'grammar_vocab', 'fill_blank', 'Дополните противопоставление: «هٰذَا مَرْكَزُنَا هُنَا، وَ___ مَسْجِدُ الْحَيِّ هُنَاكَ.»', 'هٰذَا مَرْكَزُنَا هُنَا، وَ___ مَسْجِدُ الْحَيِّ هُنَاكَ.',
      '{"options": ["ذٰلِكَ", "تِلْكَ", "هٰذِهِ", "هِيَ"], "correct": 0}'::jsonb,
      'مَسْجِدُ — слово мужского рода вдали (هُنَاكَ), поэтому ставим ذٰلِكَ.', 1, false, 'published', 5),
    (v_les15, v_s_ex, 'grammar_vocab', 'grammar_choice', 'От какого трёхбуквенного корня образовано слово «مَدْرَسَةٌ» (школа)?', 'مَدْرَسَةٌ',
      '{"options": ["د - ر - س (тот же корень, что и دَرْسٌ — урок)", "م - د - ر", "ك - ت - ب", "أ - ذ - ن"], "correct": 0}'::jsonb,
      'Приставка مَـ образует имя места от корня د-ر-س («учиться, изучать»): مَدْرَسَةٌ — место учёбы (школа).', 1, false, 'published', 6),
    (v_les15, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Тот минарет высокий и красивый»:', NULL,
      '{"target_tokens": ["تِلْكَ", "الْمِئْذَنَةُ", "عَالِيَةٌ", "وَجَمِيلَةٌ."], "distractors": ["ذٰلِكَ", "الْعَالِيَةُ"]}'::jsonb,
      'تِلْكَ الْمِئْذَنَةُ — подлежащее ж.р., عَالِيَةٌ وَجَمِيلَةٌ — однородные сказуемые.', 2, false, 'published', 7),
    (v_les15, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте четыре указательных местоимения с их точным значением:', NULL,
      '{"pairs": [{"left": "هٰذَا", "right": "этот (близко, м.р.)"}, {"left": "ذٰلِكَ", "right": "тот (далеко, м.р.)"}, {"left": "هٰذِهِ", "right": "эта (близко, ж.р.)"}, {"left": "تِلْكَ", "right": "та (далеко, ж.р.)"}]}'::jsonb,
      'Безупречно!', 1, false, 'published', 8),
    (v_les15, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «То — большая школа»', NULL,
      '{"accepted": ["تِلْكَ مَدْرَسَةٌ كَبِيرَةٌ", "تلك مدرسة كبيرة", "تِلْكَ مَدْرَسَةٌ كَبِيرَةٌ."], "hint_words": ["تِلْكَ", "مَدْرَسَةٌ", "كَبِيرَةٌ", "ذٰلِكَ", "كَبِيرٌ"]}'::jsonb,
      'تِلْكَ مَدْرَسَةٌ كَبِيرَةٌ.', 2, false, 'published', 9);

  -- ==========================================================================
  -- УРОК 16 · Гостеприимный дом и адаб входа (Коран 24:27 · Обобщение Главы 4)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c4, 4,
    'Урок 16 · Гостеприимный дом и адаб входа (Обобщение Главы 4)',
    'الدَّرْسُ السَّادِسَ عَشَرَ: الْبَيْتُ الْمُبَارَكُ وَآدَابُ الِاسْتِئْذَانِ',
    'standard',
    'Связный рассказ о гостеприимном доме мусульманина, кораническое наставление об испрашивании разрешения и приветствии обитателей дома (сура Ан-Нур, 24:27) и самостоятельное письменное описание своей комнаты.',
    20, 'draft', 16
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'draft', sort = 16
  RETURNING id INTO v_les16;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les16;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les16;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les16;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les16;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les16;
  DELETE FROM public.exercises WHERE lesson_id = v_les16;

  -- Проверенный источник: Коран, сура «Ан-Нур» (24:27, Shamela aya_id=2818)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000116',
    'quran',
    'Исламский этикет входа в дом: разрешение и приветствие миром',
    'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَدْخُلُوا بُيُوتًا غَيْرَ بُيُوتِكُمْ حَتَّىٰ تَسْتَأْنِسُوا وَتُسَلِّمُوا عَلَىٰ أَهْلِهَا ۚ ذَٰلِكُمْ خَيْرٌ لَكُمْ لَعَلَّكُمْ تَذَكَّرُونَ',
    'О те, которые уверовали! Не входите в чужие дома, пока не спросите разрешения и не поприветствуете миром их обитателей. Это лучше для вас, — быть может, вы помянете назидание.',
    24, 'النور', 'Ан-Нур (Свет)', 27, 27,
    'shamela', 'quran:24:27 (aya_id=2818)',
    true, 'verified', now(),
    'Аят 24:27 сверен по мусхафу Хафс в Shamela (aya_id=2818). Озвучка — живое чтение шейха Махмуда Халиля аль-Хусари. Полностью соответствует акыде и шариатскому этикету ахлю-с-Сунна валь-Джамаа.'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_nur;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_nur, v_les16, 'lesson', v_les16);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les16, 'dialog', 'Текст для чтения · Гостеприимный дом и адаб гостя', 'نَصُّ الْقِرَاءَةِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les16, 'vocabulary', 'Словарь урока (8 новых слов)', 'الْمُفْرَدَاتُ', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les16, 'grammar', 'Обобщение Главы 4 и лексический разбор аята 24:27', 'مُرَاجَعَةُ الْفَصْلِ الرَّابِعِ', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les16, 'exercises', 'Практикум чтения, аудирования и письма', 'التَّدْرِيبَاتُ', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les16, 'final_check', 'Итоговая проверка Главы 4', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les16, v_s_d1, v_tariq,  'a', 'طَارِقٌ',  'm', 'بَيْتُ الْمُسْلِمِ سَكَنٌ هَادِئٌ وَمُبَارَكٌ، وَالْغُرَفُ فِيهِ نَظِيفَةٌ وَمُرَتَّبَةٌ.', 'Дом мусульманина — тихая и благословенная обитель, а комнаты в нём чистые и прибранные.', 'بَيْتُ الْمُسْلِمِ سَكَنٌ هَادِئٌ وَمُبَارَكٌ، {br:180} وَالْغُرَفُ فِيهِ نَظِيفَةٌ وَمُرَتَّبَةٌ.', 1),
    (v_les16, v_s_d1, v_tariq,  'a', 'طَارِقٌ',  'm', 'أَمَامَ بَيْتِي شَارِعٌ وَاسِعٌ، وَخَلْفَ ذٰلِكَ الشَّارِعِ حَدِيقَةٌ جَمِيلَةٌ وَمَسْجِدٌ قَرِيبٌ.', 'Перед моим домом широкая улица, а за той улицей — красивый сад и близкая мечеть.', 'أَمَامَ بَيْتِي شَارِعٌ وَاسِعٌ، {br:180} وَخَلْفَ ذٰلِكَ الشَّارِعِ حَدِيقَةٌ جَمِيلَةٌ وَمَسْجِدٌ قَرِيبٌ.', 2),
    (v_les16, v_s_d1, v_mansur, 'b', 'مَنْصُورٌ', 'm', 'إِذَا حَضَرَ الضَّيْفُ أَوِ الْجَارُ إِلَى الْبَيْتِ، فَمِنَ الْأَدَبِ الِاسْتِئْذَانُ وَالسَّلَامُ عَلَى أَهْلِ الْبَيْتِ.', 'Когда гость или сосед приходит к дому, то из благовоспитанности — попросить разрешения войти и поприветствовать миром обитателей дома.', 'إِذَا حَضَرَ الضَّيْفُ أَوِ الْجَارُ إِلَى الْبَيْتِ، {br:180} فَمِنَ الْأَدَبِ الِاسْتِئْذَانُ وَالسَّلَامُ عَلَى أَهْلِ الْبَيْتِ.', 3),
    (v_les16, v_s_d1, v_salma,  'a', 'سَلْمَى',  'f', 'فِي الْغُرْفَةِ الْمُرِيحَةِ مَائِدَةٌ كَبِيرَةٌ لِلضُّيُوفِ، وَسَجَّادَةٌ نَظِيفَةٌ، وَمِصْبَاحٌ جَمِيلٌ.', 'В уютной комнате — большой стол для гостей, чистый ковёр и красивый светильник.', 'فِي الْغُرْفَةِ الْمُرِيحَةِ مَائِدَةٌ كَبِيرَةٌ لِلضُّيُوفِ، {br:180} وَسَجَّادَةٌ نَظِيفَةٌ، وَمِصْبَاحٌ جَمِيلٌ.', 4);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('ضَيْفٌ', 'гость', 'дˤайфун', 'noun', 'm', 'ضُيُوفٌ', 'ض ي ف', 'إِكْرَامُ الضَّيْفِ — почёт и уважение к гостю.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('جَارٌ', 'сосед', 'джа̄рун', 'noun', 'm', 'جِيرَانٌ', 'ج و ر', 'Женский род: جَارَةٌ (соседка).', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('أَهْلٌ', 'семья, домочадцы, обитатели', 'аhлюн', 'noun', 'm', 'أ ه ل', 'В идафе: أَهْلُ الْبَيْتِ — обитатели дома (от этого же слова приветствие أَهْلًا!).', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('اِسْتِئْذَانٌ', 'испрашивание разрешения (войти)', 'исти’за̄нун', 'noun', 'm', 'أ ذ ن', 'От корня أ-ذ-ن («разрешение, дозволение»).', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('سَكَنٌ', 'обитель, жилище, покой и уют', 'саканун', 'noun', 'm', 'س ك ن', 'От корня س-ك-ن («жить, обретать покой»).', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مُبَارَكٌ', 'благословенный', 'муба̄ракун', 'adj', 'm', 'ب ر ك', 'От того же корня ب-ر-ك, что и мольба بَارَكَ اللَّهُ فِيكَ!', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مُرِيحٌ', 'уютный, удобный, располагающий к отдыху', 'мурӣх̣ун', 'adj', 'm', 'ر و ح', 'Женский род: مُرِيحَةٌ (غُرْفَةٌ مُرِيحَةٌ — уютная комната).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('أَدَبٌ', 'благовоспитанность, этикет, адаб', 'адабун', 'noun', 'm', 'أ د ب', 'Множественное число: آدَابٌ (آدَابُ الِاسْتِئْذَانِ — этикет входа в дом).', 'published') RETURNING id INTO w8;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'الضَّيْفُ فِي الْغُرْفَةِ الْوَاسِعَةِ.', 'Гость в просторной комнате.', 'الضَّيْفُ فِي الْغُرْفَةِ الْوَاسِعَةِ.', 1),
    (w3, 'السَّلَامُ عَلَى أَهْلِ الْبَيْتِ مِنَ الْأَدَبِ.', 'Приветствие обитателей дома миром — часть благовоспитанности.', 'السَّلَامُ عَلَى أَهْلِ الْبَيْتِ مِنَ الْأَدَبِ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les16, w1, true, 'Мн. ч. ضُيُوفٌ (гости)', 1),
    (v_les16, w2, true, 'Мн. ч. جِيرَانٌ (соседи)', 2),
    (v_les16, w3, true, 'أَهْلُ الْبَيْتِ — обитатели дома', 3),
    (v_les16, w4, true, 'Просьба о разрешении войти', 4),
    (v_les16, w5, true, 'Спокойная обитель, жилище', 5),
    (v_les16, w6, true, 'بَيْتٌ مُبَارَكٌ — благословенный дом', 6),
    (v_les16, w7, true, 'غُرْفَةٌ مُرِيحَةٌ — уютная комната', 7),
    (v_les16, w8, true, 'Мн. ч. آدَابٌ', 8);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les16, v_s_gr,
    'Сводка Главы 4 и узнаваемые формы в аяте суры «Ан-Нур» (24:27)',
    'مُلَخَّصُ الْفَصْلِ الرَّابِعِ وَتَأَمُّلَاتٌ لُغَوِيَّةٌ',
    'Вчитайтесь в слова аята 27 суры **«Ан-Нур»** — вы уже узнаёте его ключевую лексику напрямую по-арабски!\n\n- **بُيُوتًا غَيْرَ بُيُوتِكُمْ** — *дома, помимо ваших домов* (**بُيُوتٌ** — множественное число изученного слова **بَيْتٌ**, а **ـكُمْ** — *«ваши»*).\n- **وَتُسَلِّمُوا عَلَىٰ أَهْلِهَا** — *и поприветствуете миром их обитателей* (корень **س-ل-م** от **السَّلَامُ** и слово **أَهْلٌ** — *домочадцы, обитатели*).\n- **ذَٰلِكُمْ خَيْرٌ لَكُمْ** — *это лучше для вас* (указательное **ذٰلِكَ** во мн. ч. обращения + знакомое слово **خَيْرٌ**).\n\nВ этой главе вы освоили три важнейших инструмента описания пространства: **обладание (`عِنْدِي / لِي`)**, **определённое прилагательное (`الْغُرْفَةُ الْمُرِيحَةُ`)** и **дальнее указание (`ذٰلِكَ / تِلْكَ`)**.',
    '[
      {
        "caption": "Итоговая памятка конструкций Главы 4",
        "headers": ["Что хотим выразить", "Арабская модель", "Пример"],
        "rows": [
          ["У меня есть...", "عِنْدِي / لِي + имя (танвин дамм)", "عِنْدِي غُرْفَةٌ مُرِيحَةٌ."],
          ["Определённый признак", "الـ + الـ (полное согласование)", "فِي الْغُرْفَةِ النَّظِيفَةِ"],
          ["Предмет вдали (м.р. / ж.р.)", "ذٰلِكَ / تِلْكَ", "ذٰلِكَ مَسْجِدٌ، وَتِلْكَ مِئْذَنَةٌ."]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "بَيْتٌ (один дом)", "right": "بُيُوتٌ (дома — ломаное мн. ч. в аяте 24:27)", "note": "Запоминайте множественное число сразу вместе со словом — в Коране и живой речи оно встречается постоянно!" }
    ]'::jsonb,
    '[
      { "ar": "بَيْتُ الْمُسْلِمِ سَكَنٌ هَادِئٌ وَمُبَارَكٌ.", "ru": "Дом мусульманина — тихая и благословенная обитель." },
      { "ar": "خَلْفَ ذٰلِكَ الشَّارِعِ حَدِيقَةٌ جَمِيلَةٌ.", "ru": "За той улицей красивый сад." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les16, v_s_ex, 'reading', 'reading_comprehension', 'Прочитайте строку из текста и ответьте, что по исламскому адабу делает гость перед входом в дом:', 'إِذَا حَضَرَ الضَّيْفُ أَوِ الْجَارُ إِلَى الْبَيْتِ، فَمِنَ الْأَدَبِ الِاسْتِئْذَانُ وَالسَّلَامُ عَلَى أَهْلِ الْبَيْتِ.',
      '{"passage_ru": "", "options": ["Спрашивает разрешения войти и приветствует миром обитателей дома", "Входит молча без стука", "Сразу проходит на кухню", "Громко зовёт с улицы"], "correct": 0}'::jsonb,
      'الِاسْتِئْذَانُ (испрашивание разрешения) وَالسَّلَامُ عَلَى أَهْلِ الْبَيْتِ (и приветствие обитателей дома миром) — прямое предписание аята 24:27.', 1, false, 'published', 1),
    (v_les16, v_s_ex, 'grammar_vocab', 'ar2ru', 'Что означает сочетание идафы «أَهْلُ الْبَيْتِ»?', 'أَهْلُ الْبَيْتِ',
      '{"options": ["Домочадцы, обитатели дома", "Дверь дома", "Двор дома", "Сосед дома"], "correct": 0}'::jsonb,
      'أَهْلٌ — семья, обитатели; أَهْلُ الْبَيْتِ — обитатели дома.', 1, false, 'published', 2),
    (v_les16, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Почему в сочетании «خَلْفَ ذٰلِكَ الشَّارِعِ» (за той улицей) у слова «الشَّارِعِ» на конце стоит кясра?', 'خَلْفَ ذٰلِكَ الشَّارِعِ',
      '{"options": ["Потому что после обстоятельства места خَلْفَ указательная группа стоит в родительном падеже", "Потому что شَارِعٌ женского рода", "Из-за танвина", "После звательной частицы"], "correct": 0}'::jsonb,
      'Обстоятельство خَلْفَ управляет родительным падежом; ذٰلِكَ неизменяемо, а связанное с ним слово الشَّارِعِ принимает кясру!', 2, false, 'published', 3),
    (v_les16, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'بَيْتُ الْمُسْلِمِ سَكَنٌ هَادِئٌ وَمُبَارَكٌ.',
      '{"tts_text": "بَيْتُ الْمُسْلِمِ سَكَنٌ هَادِئٌ وَمُبَارَكٌ.", "options": ["بَيْتُ الْمُسْلِمِ سَكَنٌ هَادِئٌ وَمُبَارَكٌ.", "أَمَامَ بَيْتِي شَارِعٌ وَاسِعٌ.", "فِي الْغُرْفَةِ الْمُرِيحَةِ مَائِدَةٌ كَبِيرَةٌ.", "تِلْكَ مِئْذَنَةٌ عَالِيَةٌ."], "correct": 0}'::jsonb,
      'Прозвучало: بَيْتُ الْمُسْلِمِ سَكَنٌ هَادِئٌ وَمُبَارَكٌ.', 1, false, 'published', 4),
    (v_les16, v_s_ex, 'grammar_vocab', 'fill_blank', 'Вставьте подходящее по роду прилагательное: «فِي الْغُرْفَةِ ___ مَائِدَةٌ كَبِيرَةٌ لِلضُّيُوفِ.»', 'فِي الْغُرْفَةِ ___ مَائِدَةٌ كَبِيرَةٌ لِلضُّيُوفِ.',
      '{"options": ["الْمُرِيحَةِ", "مُرِيحَةٌ", "الْمُرِيحِ", "مُرِيحٌ"], "correct": 0}'::jsonb,
      'Определение к слову الْغُرْفَةِ (ж.р., род. падеж с الـ) — الْمُرِيحَةِ.', 2, false, 'published', 5),
    (v_les16, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «За той улицей красивый сад»:', NULL,
      '{"target_tokens": ["خَلْفَ", "ذٰلِكَ", "الشَّارِعِ", "حَدِيقَةٌ", "جَمِيلَةٌ."], "distractors": ["تِلْكَ", "الشَّارِعُ"]}'::jsonb,
      'خَلْفَ ذٰلِكَ الشَّارِعِ حَدِيقَةٌ جَمِيلَةٌ.', 2, false, 'published', 6),
    (v_les16, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте слова урока с их переводом:', NULL,
      '{"pairs": [{"left": "ضَيْفٌ", "right": "гость"}, {"left": "جَارٌ", "right": "сосед"}, {"left": "مُبَارَكٌ", "right": "благословенный"}, {"left": "مُرِيحٌ", "right": "уютный, удобный"}]}'::jsonb,
      'Замечательно!', 1, false, 'published', 7),
    (v_les16, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «У меня есть уютная и чистая комната»', NULL,
      '{"accepted": ["عِنْدِي غُرْفَةٌ مُرِيحَةٌ وَنَظِيفَةٌ", "عندي غرفة مريحة ونظيفة", "عِنْدِي غُرْفَةٌ نَظِيفَةٌ وَمُرِيحَةٌ", "عندي غرفة نظيفة ومريحة", "لِي غُرْفَةٌ مُرِيحَةٌ وَنَظِيفَةٌ"], "hint_words": ["عِنْدِي", "غُرْفَةٌ", "مُرِيحَةٌ", "وَنَظِيفَةٌ", "مُرِيحٌ"]}'::jsonb,
      'عِنْدِي غُرْفَةٌ مُرِيحَةٌ وَنَظِيفَةٌ.', 2, false, 'published', 8),
    (v_les16, v_s_ex, 'writing', 'writing_prompt', 'Письменная практика Главы 4: опишите в 3–4 предложениях свой дом или свою комнату (что в ней есть и что видно из окна):', NULL,
      '{"min_words": 6, "required_any": ["بيت", "بيتي", "شقة", "غرفة", "عندي", "لي", "مكتب", "سرير", "نافذة", "شارع", "حديقة"], "sample_answer": "عِنْدِي شَقَّةٌ هَادِئَةٌ وَمُرِيحَةٌ. فِي غُرْفَتِي سَرِيرٌ وَمَكْتَبٌ وَمِصْبَاحٌ جَدِيدٌ. أَمَامَ الْبَيْتِ شَارِعٌ وَاسِعٌ، وَتِلْكَ حَدِيقَةٌ جَمِيلَةٌ.", "hint_words": ["عِنْدِي", "غُرْفَةٌ", "هَادِئَةٌ", "وَنَظِيفَةٌ.", "فِي", "الْغُرْفَةِ", "مَكْتَبٌ", "وَسَرِيرٌ", "وَمِصْبَاحٌ.", "أَمَامَ", "الْبَيْتِ", "حَدِيقَةٌ", "وَاسِعَةٌ."]}'::jsonb,
      'Отличное описание! Вы завершили Главу 4.', 3, false, 'published', 9);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les16;

  -- Экзамен после Главы 4
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000121',
    'chapter', v_l1, v_m12, v_c4,
    'Экзамен после Главы 4 · Наш дом, уют и указательные местоимения',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';

END $$;
