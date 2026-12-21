-- ============================================================================
-- ARABIC ROOM — Этап 8: Уровень 1 · Модуль 1.2 · Глава 5 (Уроки 17–20)
-- Тема: «Чистота и путь в мечеть» — слитные местоимения 3-го лица (ـهُ / ـهَا),
-- предлоги إِلَى / قَبْلَ / بَعْدَ, 5 обязательных молитв и обстоятельства времени,
-- хадисы «Сахих Муслим» (№ 223 и № 713) и сура «Ан-Ниса» (4:103)
-- ============================================================================

DO $$
DECLARE
  v_l1 integer;
  v_m12 integer;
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
  v_s_d2 integer;
  v_s_voc integer;
  v_s_gr integer;
  v_s_ex integer;
  v_s_chk integer;

  v_src_tuhur uuid;
  v_src_nisa103 uuid;
  v_src_masjid_dua uuid;

  w1 integer; w2 integer; w3 integer; w4 integer; w5 integer;
  w6 integer; w7 integer; w8 integer; w9 integer; w10 integer;
BEGIN
  SELECT id INTO v_l1 FROM public.levels WHERE number = 1;
  SELECT id INTO v_m12 FROM public.modules WHERE level_id = v_l1 AND number = 2;

  SELECT id INTO v_yasir FROM public.characters WHERE code = 'yasir';
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';
  SELECT id INTO v_tariq FROM public.characters WHERE code = 'tariq';
  SELECT id INTO v_amina FROM public.characters WHERE code = 'amina';
  SELECT id INTO v_salma FROM public.characters WHERE code = 'salma';
  SELECT id INTO v_maryam FROM public.characters WHERE code = 'maryam';

  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m12, 2,
    'Глава 5 · Чистота и путь в мечеть',
    'الْفَصْلُ الْخَامِسُ: الطَّهَارَةُ وَالطَّرِيقُ إِلَى الْمَسْجِدِ',
    'Чистота, омовение, опрятная одежда, квартальная мечеть, пять обязательных молитв и времена суток',
    'published', 5
  )
  ON CONFLICT (module_id, number) DO UPDATE SET
    title = EXCLUDED.title,
    title_ar = EXCLUDED.title_ar,
    theme = EXCLUDED.theme,
    status = 'published',
    sort = 5
  RETURNING id INTO v_c5;

  -- ==========================================================================
  -- УРОК 17 · Чистота и вода (ـهُ / ـهَا · Сахих Муслим № 223)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c5, 1,
    'Урок 17 · Чистота, вода и опрятная одежда',
    'الدَّرْسُ السَّابِعَ عَشَرَ: الطَّهَارَةُ وَالْمَاءُ الطَّاهِرُ',
    'standard',
    'Ясир и Тарик готовятся к молитве и совершают омовение, а Амина и устаза Сальма разбирают хадис Муслима о достоинстве чистоты. Слитные местоимения 3-го лица ед. числа ـهُ («его») и ـهَا («её»).',
    19, 'draft', 17
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'draft', sort = 17
  RETURNING id INTO v_les17;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les17;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les17;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les17;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les17;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les17;
  DELETE FROM public.exercises WHERE lesson_id = v_les17;

  -- Проверенный источник: Сахих Муслим № 223 (Shamela book_id=1727, page=482)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, graded_by_scholar,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000117',
    'hadith',
    'Чистота — половина веры, а хвала Аллаху наполняет Весы',
    'الطُّهُورُ شَطْرُ الْإِيمَانِ، وَالْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ',
    'Очищение — половина веры, а слова «Хвала Аллаху» наполняют Весы (благих деяний в Судный день).',
    'Сахих Муслим',
    '№ 223 (Книга очищения, гл. 1)',
    'sahih',
    'Имам Муслим ибн аль-Хаджжадж',
    'shamela',
    'shamela:book_id=1727,page=482; book_id=148486,page=305',
    true, 'verified', now(),
    'Достоверный хадис Абу Малика аль-Аш’ари (да будет доволен им Аллах) по изданию «Сахих Муслим» под ред. М. Ф. Абд аль-Баки (1/203, book_id=1727, page=482). Полностью соответствует акыде ахлю-с-Сунна валь-Джамаа (включая веру в действительные Весы Судного дня — аль-Мизан).'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_tuhur;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_tuhur, v_les17, 'lesson', v_les17);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les17, 'dialog', 'Сцена 1 · Ясир и Тарик готовятся к омовению', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les17, 'dialog', 'Сцена 2 · Устаза Сальма и Амина говорят об опрятности', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les17, 'vocabulary', 'Словарь урока (10 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les17, 'grammar', 'Слитные местоимения 3-го лица: «его» (ـهُ / ـهِ) и «её» (ـهَا)', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les17, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les17, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les17, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'يَا طَارِقُ، حَانَ وَقْتُ الْوُضُوءِ. هَلِ الْمَاءُ هُنَا بَارِدٌ أَمْ حَارٌّ؟', 'Тарик, настало время омовения. Вода здесь холодная или горячая?', 'يَا طَارِقُ، حَانَ وَقْتُ الْوُضُوءِ. {br:180} هَلِ الْمَاءُ هُنَا بَارِدٌ أَمْ حَارٌّ؟', 1),
    (v_les17, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'هٰذَا مَاءٌ طَاهِرٌ وَمُعْتَدِلٌ، وَهٰذِهِ مِنْشَفَةٌ نَظِيفَةٌ بِجَانِبِ الْبَابِ.', 'Это чистая и умеренно тёплая вода, а вот чистое полотенце рядом с дверью.', 'هٰذَا مَاءٌ طَاهِرٌ وَمُعْتَدِلٌ، {br:180} وَهٰذِهِ مِنْشَفَةٌ نَظِيفَةٌ بِجَانِبِ الْبَابِ.', 2),
    (v_les17, v_s_d1, v_yasir, 'a', 'يَاسِرٌ', 'm', 'شُكْرًا يَا أَخِي! أَيْنَ أُسْتَاذُنَا مَنْصُورٌ؟', 'Спасибо, брат мой! Где наш устаз Мансур?', 'شُكْرًا يَا أَخِي! {br:160} أَيْنَ أُسْتَاذُنَا مَنْصُورٌ؟', 3),
    (v_les17, v_s_d1, v_tariq, 'b', 'طَارِقٌ', 'm', 'هُوَ فِي غُرْفَتِهِ الْآنَ. ثَوْبُهُ أَبْيَضُ وَنَظِيفٌ، وَسَجَّادَتُهُ فِي حَقِيبَتِهِ.', 'Он сейчас в своей комнате. Его одежда белая и чистая, а его молитвенный коврик — в его сумке.', 'هُوَ فِي غُرْفَتِهِ الْآنَ. {br:180} ثَوْبُهُ أَبْيَضُ وَنَظِيفٌ، وَسَجَّادَتُهُ فِي حَقِيبَتِهِ.', 4),

    (v_les17, v_s_d2, v_salma, 'a', 'سَلْمَى', 'f', 'الطَّهَارَةُ مُهِمَّةٌ جِدًّا فِي الْإِسْلَامِ يَا آمِنَةُ: الطُّهُورُ شَطْرُ الْإِيمَانِ.', 'Чистота очень важна в Исламе, Амина: очищение — половина веры.', 'الطَّهَارَةُ مُهِمَّةٌ جِدًّا فِي الْإِسْلَامِ يَا آمِنَةُ: {br:180} الطُّهُورُ شَطْرُ الْإِيمَانِ.', 5),
    (v_les17, v_s_d2, v_amina, 'b', 'آمِنَةُ', 'f', 'نَعَمْ يَا أُسْتَاذَةُ! وَزَمِيلَتِي مَرْيَمُ حَرِيصَةٌ عَلَى النَّظَافَةِ: غُرْفَتُهَا مُرَتَّبَةٌ، وَمِنْشَفَتُهَا نَظِيفَةٌ.', 'Да, устаза! И моя однокурсница Марьям бережно относится к чистоте: её комната прибрана, а её полотенце чистое.', 'نَعَمْ يَا أُسْتَاذَةُ! {br:180} وَزَمِيلَتِي مَرْيَمُ حَرِيصَةٌ عَلَى النَّظَافَةِ: {br:160} غُرْفَتُهَا مُرَتَّبَةٌ، وَمِنْشَفَتُهَا نَظِيفَةٌ.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مَاءٌ', 'вода', 'ма̄’ун', 'noun', 'm', 'مِيَاهٌ', 'م و ه', 'Мужской род! Поэтому прилагательное согласуется в м.р.: مَاءٌ طَاهِرٌ وَبَارِدٌ.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('طَهَارَةٌ', 'чистота, ритуальное очищение', 'тˤаhа̄ратун', 'noun', 'f', 'ط ه ر', 'В хадисе Муслима близкое однокоренное слово: الطُّهُورُ (само действие очищения и вода для него).', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('وُضُوءٌ', 'малое омовение (вуду)', 'ўудˤӯ’ун', 'noun', 'm', 'و ض أ', 'От корня و-ض-أ («светлость, чистота и сияние»).', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('ثَوْبٌ', 'одежда, одеяние, длинная рубаха', 'саўбун', 'noun', 'm', 'ثِيَابٌ', 'ث و ب', 'ثَوْبُهُ نَظِيفٌ — его одежда чистая.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('قَمِيصٌ', 'рубашка', 'къамӣсˤун', 'noun', 'm', 'قُمْصَانٌ', 'ق م ص', 'قَمِيصٌ أَبْيَضُ — белая рубашка.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مِنْشَفَةٌ', 'полотенце', 'миншафатун', 'noun', 'f', 'مَنَاشِفُ', 'ن ش ف', 'При добавлении слитного местоимения ة переходит в ت: مِنْشَفَتُهَا (её полотенце).', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('طَاهِرٌ', 'чистый (в т.ч. шариатски чистый)', 'тˤа̄hирун', 'adj', 'm', 'ط ه ر', 'مَاءٌ طَاهِرٌ — чистая, пригодная для омовения вода.', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('بَارِدٌ', 'холодный, прохладный', 'ба̄ридун', 'adj', 'm', 'ب ر د', 'Женский род: بَارِدَةٌ.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('حَارٌّ', 'горячий, жаркий', 'х̣а̄ррун', 'adj', 'm', 'ح ر ر', 'Обратите внимание на долгий Алиф и шадду над ر: حَارٌّ (ж.р. حَارَّةٌ).', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('أَبْيَضُ', 'белый', 'абйадˤу', 'adj', 'm', 'ب ي ض', 'Цвета модели أَفْعَلُ не принимают танвин (أَبْيَضُ — с одной даммой!); женский род: بَيْضَاءُ.', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'هٰذَا مَاءٌ طَاهِرٌ وَبَارِدٌ.', 'Это чистая и прохладная вода.', 'هٰذَا مَاءٌ طَاهِرٌ وَبَارِدٌ.', 1),
    (w4, 'ثَوْبُهُ أَبْيَضُ، وَحَقِيبَتُهَا جَدِيدَةٌ.', 'Его одежда белая, а её сумка новая.', 'ثَوْبُهُ أَبْيَضُ، {br:180} وَحَقِيبَتُهَا جَدِيدَةٌ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les17, w1, true, 'Мужской род: مَاءٌ طَاهِرٌ', 1),
    (v_les17, w2, true, 'الطَّهَارَةُ / الطُّهُورُ', 2),
    (v_les17, w3, true, 'وَقْتُ الْوُضُوءِ — время омовения', 3),
    (v_les17, w4, true, 'Мн. ч. ثِيَابٌ', 4),
    (v_les17, w5, true, 'قَمِيصٌ أَبْيَضُ — белая рубашка', 5),
    (v_les17, w6, true, 'مِنْشَفَتُهَا — её полотенце', 6),
    (v_les17, w7, true, 'Чистый (корень ط-ه-ر)', 7),
    (v_les17, w8, true, 'Антоним: حَارٌّ', 8),
    (v_les17, w9, true, 'Антоним: بَارِدٌ', 9),
    (v_les17, w10, true, 'Без танвина: أَبْيَضُ (ж.р. بَيْضَاءُ)', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les17, v_s_gr,
    'Слитные местоимения 3-го лица: «его» (ـهُ / ـهِ) и «её» (ـهَا)',
    'ضَمِيرَا الْغَائِبِ وَالْغَائِبَةِ الْمُتَّصِلَانِ (ـهُ / ـهَا)',
    'Продолжаем собирать систему слитных местоимений: к **ـِي / ـكَ / ـكِ** добавляем 3-е лицо единственного числа:\n\n1. **ـهُ** — *его* (от **هُوَ** — он): **ثَوْبُهُ** (*его одежда*), **بَيْتُهُ** (*его дом*).\n   - **Фонетическая гармония**: если перед окончанием **ـهُ** стоит **кясра** (например, в родительном падеже после предлога) или долгий **ـي**, то дамма для благозвучия превращается в кясру **ـهِ**: **فِي بَيْتِهِ** (*в его доме*), **فِي حَقِيبَتِهِ** (*в его сумке*)!\n2. **ـهَا** — *её* (от **هِيَ** — она): всегда пишется с долгим Алифом и не меняет огласовки: **غُرْفَتُهَا** (*её комната*), **فِي غُرْفَتِهَا** (*в её комнате*).\n3. **Правило буквы ة**: когда к слову с **تاء مربوطة (ة)** присоединяется любое слитное местоимение, **ة** раскрывается в обычную букву **ت**: **حَقِيبَةٌ → حَقِيبَتُهُ / حَقِيبَتُهَا**.',
    '[
      {
        "caption": "Склонение слов со слитными местоимениями «его» и «её»",
        "headers": ["Слово", "Именительный падеж", "После предлога فِي (род. падеж)"],
        "rows": [
          ["ثَوْبٌ + هُوَ (его одежда)", "ثَوْبُهُ", "فِي ثَوْبِهِ (ـهُ → ـهِ после кясры!)"],
          ["غُرْفَةٌ + هُوَ (его комната)", "غُرْفَتُهُ", "فِي غُرْفَتِهِ"],
          ["حَقِيبَةٌ + هِيَ (её сумка)", "حَقِيبَتُهَا", "فِي حَقِيبَتِهَا (ـهَا неизменно)"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "ثَوْبُهُ (его одежда — после даммы звучит ـهُ)", "right": "فِي بَيْتِهِ (в его доме — после кясры звучит ـهِ)", "note": "Это одно и то же местоимение «его», которое подстраивается под предыдущую кясру ради плавности чтения." }
    ]'::jsonb,
    '[
      { "ar": "ثَوْبُهُ أَبْيَضُ وَنَظِيفٌ.", "ru": "Его одежда белая и чистая." },
      { "ar": "غُرْفَتُهَا مُرَتَّبَةٌ، وَمِنْشَفَتُهَا فِي خِزَانَتِهَا.", "ru": "Её комната прибрана, а её полотенце в её шкафу." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les17, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу Тарика и Ясира: где лежит молитвенный коврик устаза Мансура?', NULL,
      '{"options": ["В его сумке (فِي حَقِيبَتِهِ)", "На лестнице", "Во дворе", "На кухне"], "correct": 0}'::jsonb,
      'Тарик говорит: وَسَجَّادَتُهُ فِي حَقِيبَتِهِ.', 1, false, 'published', 1),
    (v_les17, v_s_ex, 'grammar_vocab', 'ar2ru', 'Что означают слова Пророка ﷺ в хадисе Муслима: «الطُّهُورُ شَطْرُ الْإِيمَانِ»?', 'الطُّهُورُ شَطْرُ الْإِيمَانِ',
      '{"options": ["Очищение — половина веры", "Благое слово — милостыня", "Молитва лучше сна", "Знание — свет"], "correct": 0}'::jsonb,
      'الطُّهُورُ — очищение, شَطْرُ الْإِيمَانِ — половина веры (Сахих Муслим № 223).', 1, false, 'published', 2),
    (v_les17, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Почему в сочетании «فِي بَيْتِهِ» (в его доме) местоимение «его» читается с кясрой (ـهِ), а не с даммой (ـهُ)?', 'فِي بَيْتِهِ',
      '{"options": ["Для фонетической гармонии после кясры родительного падежа (بَيْتِ + هِ)", "Потому что это женский род", "Потому что بَيْتٌ во множественном числе", "Это опечатка"], "correct": 0}'::jsonb,
      'После кясры или долгого ـي местоимение ـهُ переходит в ـهِ.', 2, false, 'published', 3),
    (v_les17, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'ثَوْبُهُ أَبْيَضُ وَنَظِيفٌ.',
      '{"tts_text": "ثَوْبُهُ أَبْيَضُ وَنَظِيفٌ.", "options": ["ثَوْبُهُ أَبْيَضُ وَنَظِيفٌ.", "هٰذَا مَاءٌ طَاهِرٌ وَبَارِدٌ.", "غُرْفَتُهَا مُرَتَّبَةٌ.", "الطُّهُورُ شَطْرُ الْإِيمَانِ."], "correct": 0}'::jsonb,
      'Прозвучало: ثَوْبُهُ أَبْيَضُ وَنَظِيفٌ.', 1, false, 'published', 4),
    (v_les17, v_s_ex, 'grammar_vocab', 'fill_blank', 'Как правильно сказать про Марьям: «Её полотенце чистое» — «___ نَظِيفَةٌ»?', '___ نَظِيفَةٌ.',
      '{"options": ["مِنْشَفَتُهَا", "مِنْشَفَةُهَا", "مِنْشَفَتُهُ", "مِنْشَفَتِي"], "correct": 0}'::jsonb,
      'Буква ة перед слитным местоимением превращается в обычную ت: مِنْشَفَتُهَا!', 2, false, 'published', 5),
    (v_les17, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Какого грамматического рода слово «مَاءٌ» (вода) в арабском языке?', 'مَاءٌ',
      '{"options": ["Мужского рода (مَاءٌ طَاهِرٌ وَبَارِدٌ)", "Женского рода", "Двойственного числа", "Не имеет рода"], "correct": 0}'::jsonb,
      'В отличие от русского языка, مَاءٌ в арабском — мужского рода: مَاءٌ بَارِدٌ (холодная вода).', 1, false, 'published', 6),
    (v_les17, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Её комната прибрана, а её полотенце чистое»:', NULL,
      '{"target_tokens": ["غُرْفَتُهَا", "مُرَتَّبَةٌ،", "وَمِنْشَفَتُهَا", "نَظِيفَةٌ."], "distractors": ["غُرْفَتُهُ", "نَظِيفٌ"]}'::jsonb,
      'غُرْفَتُهَا مُرَتَّبَةٌ، وَمِنْشَفَتُهَا نَظِيفَةٌ.', 2, false, 'published', 7),
    (v_les17, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте слова урока с их переводом:', NULL,
      '{"pairs": [{"left": "وُضُوءٌ", "right": "малое омовение"}, {"left": "مِنْشَفَةٌ", "right": "полотенце"}, {"left": "بَارِدٌ", "right": "холодный"}, {"left": "حَارٌّ", "right": "горячий"}]}'::jsonb,
      'Отлично!', 1, false, 'published', 8),
    (v_les17, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Его одежда чистая»', NULL,
      '{"accepted": ["ثَوْبُهُ نَظِيفٌ", "ثوبه نظيف", "ثَوْبُهُ نَظِيفٌ."], "hint_words": ["ثَوْبُهُ", "نَظِيفٌ", "ثَوْبُهَا", "نَظِيفَةٌ"]}'::jsonb,
      'ثَوْبُهُ نَظِيفٌ.', 2, false, 'published', 9);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les17;

  -- ==========================================================================
  -- УРОК 18 · В мечети района (إِلَى · قَبْلَ · بَعْدَ)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c5, 2,
    'Урок 18 · Путь в квартальную мечеть',
    'الدَّرْسُ الثَّامِنَ عَشَرَ: إِلَى مَسْجِدِ الْحَيِّ قَبْلَ الْأَذَانِ',
    'standard',
    'Ясир и Тарик идут в мечеть района до азана и приветствуют имама, а Амина и Марьям идут в женский зал мечети на кружок чтения после молитвы. Предлог направления إِلَى и слова времени قَبْلَ («до») и بَعْدَ («после»).',
    18, 'published', 18
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'published', sort = 18
  RETURNING id INTO v_les18;

  DELETE FROM public.lesson_sections WHERE lesson_id = v_les18;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les18;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les18;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les18;
  DELETE FROM public.exercises WHERE lesson_id = v_les18;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les18, 'dialog', 'Сцена 1 · Ясир и Тарик приходят в мечеть до азана', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les18, 'dialog', 'Сцена 2 · Амина и Марьям идут на урок после молитвы', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les18, 'vocabulary', 'Словарь урока (10 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les18, 'grammar', 'Направление и время: إِلَى (в, к) · قَبْلَ (до) · بَعْدَ (после)', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les18, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les18, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les18, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'هَيَّا بِنَا إِلَى الْمَسْجِدِ يَا يَاسِرُ! نَحْنُ نَذْهَبُ دَائِمًا قَبْلَ الْأَذَانِ.', 'Пойдём в мечеть, Ясир! Мы всегда выходим до азана.', 'هَيَّا بِنَا إِلَى الْمَسْجِدِ يَا يَاسِرُ! {br:180} نَحْنُ نَذْهَبُ دَائِمًا قَبْلَ الْأَذَانِ.', 1),
    (v_les18, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'مَا شَاءَ اللَّهُ، قَاعَةُ الْمَسْجِدِ وَاسِعَةٌ! أَيْنَ الْمِحْرَابُ وَاتِّجَاهُ الْقِبْلَةِ؟', 'МашаАллах, зал мечети просторный! Где михраб и направление киблы?', 'مَا شَاءَ اللَّهُ، قَاعَةُ الْمَسْجِدِ وَاسِعَةٌ! {br:180} أَيْنَ الْمِحْرَابُ وَاتِّجَاهُ الْقِبْلَةِ؟', 2),
    (v_les18, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'الْمِحْرَابُ أَمَامَ الصَّفِّ الْأَوَّلِ، وَالْإِمَامُ يَقِفُ أَمَامَ الصَّفِّ فِي الصَّلَاةِ.', 'Михраб перед первым рядом, а имам встаёт перед рядом во время молитвы.', 'الْمِحْرَابُ أَمَامَ الصَّفِّ الْأَوَّلِ، {br:180} وَالْإِمَامُ يَقِفُ أَمَامَ الصَّفِّ فِي الصَّلَاةِ.', 3),
    (v_les18, v_s_d1, v_yasir, 'b', 'يَاسِرٌ', 'm', 'وَهَلْ هُنَاكَ دَرْسٌ مَعَ الْإِمَامِ بَعْدَ الصَّلَاةِ؟', 'А есть ли урок с имамом после молитвы?', 'وَهَلْ هُنَاكَ دَرْسٌ مَعَ الْإِمَامِ بَعْدَ الصَّلَاةِ؟', 4),
    (v_les18, v_s_d1, v_tariq, 'a', 'طَارِقٌ', 'm', 'نَعَمْ، بَعْدَ الصَّلَاةِ دَرْسٌ قَصِيرٌ وَمُفِيدٌ، ثُمَّ نَرْجِعُ إِلَى الْبَيْتِ.', 'Да, после молитвы короткий и полезный урок, а затем мы возвращаемся домой.', 'نَعَمْ، {br:160} بَعْدَ الصَّلَاةِ دَرْسٌ قَصِيرٌ وَمُفِيدٌ، ثُمَّ نَرْجِعُ إِلَى الْبَيْتِ.', 5),

    (v_les18, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'إِلَى أَيْنَ تَذْهَبِينَ يَا مَرْيَمُ قَبْلَ الدَّرْسِ؟', 'Куда ты идёшь до урока, Марьям?', 'إِلَى أَيْنَ تَذْهَبِينَ يَا مَرْيَمُ قَبْلَ الدَّرْسِ؟', 6),
    (v_les18, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'أَذْهَبُ إِلَى مُصَلَّى النِّسَاءِ فِي الْمَسْجِدِ، وَبَعْدَ الصَّلَاةِ أَحْضُرُ حَلْقَةَ الْقُرْآنِ مَعَ الْأُسْتَاذَةِ سَلْمَى.', 'Я иду в женский молельный зал в мечети, а после молитвы посещаю кружок Корана с устазой Сальмой.', 'أَذْهَبُ إِلَى مُصَلَّى النِّسَاءِ فِي الْمَسْجِدِ، {br:180} وَبَعْدَ الصَّلَاةِ أَحْضُرُ حَلْقَةَ الْقُرْآنِ مَعَ الْأُسْتَاذَةِ سَلْمَى.', 7);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مَسْجِدٌ', 'мечеть', 'масджидун', 'noun', 'm', 'مَسَاجِدُ', 'س ج د', 'Имя места от корня س-ج-د («земной поклон»): место совершения земных поклонов Аллаху.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('أَذَانٌ', 'азан (призыв к молитве)', 'аза̄нун', 'noun', 'm', 'أ ذ ن', 'قَبْلَ الْأَذَانِ — до азана; بَعْدَ الْأَذَانِ — после азана.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('صَلَاةٌ', 'молитва, намаз', 'сˤаля̄тун', 'noun', 'f', 'صَلَوَاتٌ', 'ص ل و', 'Женский род: الصَّلَاةُ (Син — солнечная буква: [ас-сˤаля̄ту]).', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('إِمَامٌ', 'имам (предстоятель в молитве)', 'има̄мун', 'noun', 'm', 'أَئِمَّةٌ', 'أ م م', 'إِمَامُ الْمَسْجِدِ — имам мечети (стоящий впереди общины).', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('صَفٌّ', 'ряд, строй (молящихся или учащихся)', 'сˤаффун', 'noun', 'm', 'صُفُوفٌ', 'ص ف ف', 'الصَّفُّ الْأَوَّلُ — первый ряд.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مِحْرَابٌ', 'михраб (ниша в мечети, указывающая киблу)', 'мих̣ра̄бун', 'noun', 'm', 'مَحَارِيبُ', 'ح ر ب', 'Находится в передней стене мечети перед первым рядом.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('قِبْلَةٌ', 'кибла (направление на Каабу в Мекке)', 'къиблятун', 'noun', 'f', 'ق ب ل', 'От того же корня ق-ب-ل («быть обращённым лицом, предшествовать»).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, grammar_notes, status) VALUES
    ('إِلَى', 'в, к, по направлению к', 'иля̄', 'preposition', 'На конце пишется алиф максура (ى), читается протяжно [иля̄]; ставит следующее слово в род. падеж с кясрой: إِلَى الْمَسْجِدِ.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('قَبْلَ', 'до, перед (по времени)', 'къабля', 'preposition', 'ق ب ل', 'Обстоятельство времени: требует после себя родительного падежа с кясрой (قَبْلَ الْأَذَانِ).', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('بَعْدَ', 'после (по времени)', 'ба‘да', 'preposition', 'ب ع د', 'Антоним слова قَبْلَ; также ставит следующее имя в родительный падеж с кясрой (بَعْدَ الصَّلَاةِ).', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w8, 'أَذْهَبُ إِلَى الْمَسْجِدِ قَبْلَ الْأَذَانِ.', 'Я иду в мечеть до азана.', 'أَذْهَبُ إِلَى الْمَسْجِدِ قَبْلَ الْأَذَانِ.', 1),
    (w10, 'بَعْدَ الصَّلَاةِ دَرْسٌ مُفِيدٌ فِي الْمَسْجِدِ.', 'После молитвы в мечети полезный урок.', 'بَعْدَ الصَّلَاةِ دَرْسٌ مُفِيدٌ فِي الْمَسْجِدِ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les18, w1, true, 'إِلَى الْمَسْجِدِ — в мечеть', 1),
    (v_les18, w2, true, 'قَبْلَ الْأَذَانِ — до азана', 2),
    (v_les18, w3, true, 'بَعْدَ الصَّلَاةِ — после молитвы', 3),
    (v_les18, w4, true, 'إِمَامُ الْمَسْجِدِ — имам мечети', 4),
    (v_les18, w5, true, 'الصَّفُّ الْأَوَّلُ — первый ряд', 5),
    (v_les18, w6, true, 'أَمَامَ الْمِحْرَابِ — перед михрабом', 6),
    (v_les18, w7, true, 'Направление молитвы', 7),
    (v_les18, w8, true, 'Предлог направления (+ кясра)', 8),
    (v_les18, w9, true, 'До, прежде (+ кясра)', 9),
    (v_les18, w10, true, 'После (+ кясра)', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les18, v_s_gr,
    'Предлог направления إِلَى и слова времени قَبْلَ (до) / بَعْدَ (после)',
    'حَرْفُ الْجَرِّ «إِلَى» وَظَرْفَا الزَّمَانِ «قَبْلَ» وَ«بَعْدَ»',
    'Сравните две пары пространственных и временных связок арабского языка — все они переводят следующее за ними существительное в **родительный падеж с кясрой**:\n\n1. **Откуда и куда**:\n   - **مِنَ الْبَيْتِ** — *из дома* (исходная точка).\n   - **إِلَى الْمَسْجِدِ** — *в мечеть / к мечети* (направление движения). С вопросом **أَيْنَ** получаем: **إِلَى أَيْنَ؟** (*Куда?*).\n2. **До и после**:\n   - **قَبْلَ الْأَذَانِ** — *до азана*, **قَبْلَ الدَّرْسِ** — *до урока*.\n   - **بَعْدَ الصَّلَاةِ** — *после молитвы*, **بَعْدَ الدَّرْسِ** — *после урока*.',
    '[
      {
        "caption": "Родительный падеж после предлогов движения и времени",
        "headers": ["Слово-управитель", "Значение", "Пример с родительным падежом", "Перевод"],
        "rows": [
          ["مِنْ → إِلَى", "из → в, к", "مِنَ الْبَيْتِ إِلَى الْمَسْجِدِ", "из дома в мечеть"],
          ["قَبْلَ", "до, перед (по времени)", "قَبْلَ الْأَذَانِ / قَبْلَ الدَّرْسِ", "до азана / до урока"],
          ["بَعْدَ", "после (по времени)", "بَعْدَ الصَّلَاةِ / بَعْدَ الدَّرْسِ", "после молитвы / после урока"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "أَيْنَ أَنْتَ؟ (Где ты? — местонахождение, ответ с فِي)", "right": "إِلَى أَيْنَ تَذْهَبُ؟ (Куда ты идёшь? — направление, ответ с إِلَى)", "note": "فِي الْمَسْجِدِ — в мечети (внутри), إِلَى الْمَسْجِدِ — в мечеть (по направлению к ней)." }
    ]'::jsonb,
    '[
      { "ar": "نَذْهَبُ إِلَى الْمَسْجِدِ قَبْلَ الْأَذَانِ.", "ru": "Мы идём в мечеть до азана." },
      { "ar": "بَعْدَ الصَّلَاةِ نَرْجِعُ إِلَى الْبَيْتِ.", "ru": "После молитвы мы возвращаемся домой." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les18, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу Тарика и Ясира: когда они выходят в квартальную мечеть?', NULL,
      '{"options": ["До азана (قَبْلَ الْأَذَانِ)", "После урока", "Поздно ночью", "Во время выходного"], "correct": 0}'::jsonb,
      'Тарик говорит: نَحْنُ نَذْهَبُ دَائِمًا قَبْلَ الْأَذَانِ.', 1, false, 'published', 1),
    (v_les18, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Выберите грамматически правильную запись фразы «из дома в мечеть»:', NULL,
      '{"options": ["مِنَ الْبَيْتِ إِلَى الْمَسْجِدِ", "مِنَ الْبَيْتُ إِلَى الْمَسْجِدُ", "فِي الْبَيْتِ عَلَى الْمَسْجِدِ", "مِنَ الْبَيْتِ إِلَى الْمَسْجِدَ"], "correct": 0}'::jsonb,
      'И предлог مِنْ, и предлог إِلَى ставят существительные в родительный падеж с кясрой!', 1, false, 'published', 2),
    (v_les18, v_s_ex, 'grammar_vocab', 'ar2ru', 'Что означает сочетание «بَعْدَ الصَّلَاةِ»?', 'بَعْدَ الصَّلَاةِ',
      '{"options": ["после молитвы", "до молитвы", "во время азана", "перед мечетью"], "correct": 0}'::jsonb,
      'بَعْدَ — после, الصَّلَاةِ — молитвы.', 1, false, 'published', 3),
    (v_les18, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'بَعْدَ الصَّلَاةِ دَرْسٌ قَصِيرٌ وَمُفِيدٌ.',
      '{"tts_text": "بَعْدَ الصَّلَاةِ دَرْسٌ قَصِيرٌ وَمُفِيدٌ.", "options": ["بَعْدَ الصَّلَاةِ دَرْسٌ قَصِيرٌ وَمُفِيدٌ.", "الْمِحْرَابُ أَمَامَ الصَّفِّ الْأَوَّلِ.", "هَيَّا بِنَا إِلَى الْمَسْجِدِ!", "قَاعَةُ الْمَسْجِدِ وَاسِعَةٌ."], "correct": 0}'::jsonb,
      'Прозвучало: بَعْدَ الصَّلَاةِ دَرْسٌ قَصِيرٌ وَمُفِيدٌ.', 1, false, 'published', 4),
    (v_les18, v_s_ex, 'grammar_vocab', 'fill_blank', 'Вставьте предлог, чтобы спросить «Куда ты идёшь?»: «___ أَيْنَ تَذْهَبُ؟»', '___ أَيْنَ تَذْهَبُ؟',
      '{"options": ["إِلَى", "فِي", "عَلَى", "عِنْدَ"], "correct": 0}'::jsonb,
      'إِلَى أَيْنَ؟ — «Куда?» (в отличие от أَيْنَ؟ — «Где?» и مِنْ أَيْنَ؟ — «Откуда?»).', 1, false, 'published', 5),
    (v_les18, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Михраб перед первым рядом»:', NULL,
      '{"target_tokens": ["الْمِحْرَابُ", "أَمَامَ", "الصَّفِّ", "الْأَوَّلِ."], "distractors": ["الصَّفُّ", "الْأَوَّلُ"]}'::jsonb,
      'После أَمَامَ слово الصَّفِّ и его определение الْأَوَّلِ стоят в родительном падеже с кясрой.', 2, false, 'published', 6),
    (v_les18, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте слова по теме «Мечеть» с их переводом:', NULL,
      '{"pairs": [{"left": "أَذَانٌ", "right": "призыв к молитве (азан)"}, {"left": "إِمَامٌ", "right": "имам (предстоятель)"}, {"left": "صَفٌّ", "right": "ряд (молящихся)"}, {"left": "قِبْلَةٌ", "right": "кибла (направление на Каабу)"}]}'::jsonb,
      'Превосходно!', 1, false, 'published', 7),
    (v_les18, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык сочетание: «До азана и после молитвы»', NULL,
      '{"accepted": ["قَبْلَ الْأَذَانِ وَبَعْدَ الصَّلَاةِ", "قبل الأذان وبعد الصلاة"], "hint_words": ["قَبْلَ", "الْأَذَانِ", "وَبَعْدَ", "الصَّلَاةِ", "الصَّلَاةُ"]}'::jsonb,
      'قَبْلَ الْأَذَانِ وَبَعْدَ الصَّلَاةِ.', 2, false, 'published', 8);

  -- ==========================================================================
  -- УРОК 19 · Пять молитв и части дня (Коран 4:103 · صَبَاحًا / مَسَاءً)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c5, 3,
    'Урок 19 · Пять молитв и времена суток',
    'الدَّرْسُ التَّاسِعَ عَشَرَ: الصَّلَوَاتُ الْخَمْسُ وَأَوْقَاتُ الْيَوْمِ',
    'standard',
    'Беседа устаза Мансура с учениками о пяти обязательных молитвах мусульманина, частях суток и аяте суры «Ан-Ниса» (4:103). Обстоятельства времени в винительном падеже (صَبَاحًا، مَسَاءً، فَجْرًا، لَيْلًا).',
    19, 'draft', 19
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'draft', sort = 19
  RETURNING id INTO v_les19;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les19;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les19;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les19;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les19;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les19;
  DELETE FROM public.exercises WHERE lesson_id = v_les19;

  -- Проверенный источник: Коран, сура «Ан-Ниса» (4:103, Shamela aya_id=596)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000119',
    'quran',
    'Предписанность молитвы в строго определённое время',
    'فَإِذَا قَضَيْتُمُ الصَّلَاةَ فَاذْكُرُوا اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِكُمْ ۚ فَإِذَا اطْمَأْنَنْتُمْ فَأَقِيمُوا الصَّلَاةَ ۚ إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا',
    'Когда вы завершите молитву, то поминайте Аллаха стоя, сидя или лёжа на боках. Когда же вы окажетесь в безопасности, то совершайте молитву надлежащим образом. Воистину, молитва предписана верующим в определённое время.',
    4, 'النساء', 'Ан-Ниса (Женщины)', 103, 103,
    'shamela', 'quran:4:103 (aya_id=596)',
    true, 'verified', now(),
    'Аят 4:103 сверен по мусхафу Хафс в Shamela (aya_id=596). Озвучка — живое чтение шейха Махмуда Халиля аль-Хусари. Соответствует акыде и фикху ахлю-с-Сунна валь-Джамаа.'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_nisa103;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_nisa103, v_les19, 'lesson', v_les19);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les19, 'dialog', 'Сцена 1 · Устаз Мансур и студенты называют пять молитв дня', 'الْحِوَارُ الْأَوَّلُ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les19, 'dialog', 'Сцена 2 · Утро и вечер в распорядке Марьям и Амины', 'الْحِوَارُ الثَّانِي', 2) RETURNING id INTO v_s_d2;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les19, 'vocabulary', 'Словарь урока (10 новых слов)', 'الْمُفْرَدَاتُ', 3) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les19, 'grammar', 'Обстоятельства времени с танвином фатх (صَبَاحًا · مَسَاءً · فَجْرًا · لَيْلًا)', 'الْقَوَاعِدُ', 4) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les19, 'exercises', 'Упражнения по 5 навыкам', 'التَّدْرِيبَاتُ', 5) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les19, 'final_check', 'Итоговая проверка урока', 'اخْتِبَارُ الدَّرْسِ', 6) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les19, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'لِكُلِّ صَلَاةٍ فِي الْإِسْلَامِ وَقْتٌ مَعْلُومٌ فِي الْيَوْمِ وَاللَّيْلَةِ.', 'У каждой молитвы в Исламе есть строго известное время в течение дня и ночи.', 'لِكُلِّ صَلَاةٍ فِي الْإِسْلَامِ وَقْتٌ مَعْلُومٌ فِي الْيَوْمِ وَاللَّيْلَةِ.', 1),
    (v_les19, v_s_d1, v_yasir,  'b', 'يَاسِرٌ',  'm', 'نَعَمْ يَا أُسْتَاذُ: نُصَلِّي صَلَاةَ الْفَجْرِ فَجْرًا، ثُمَّ نَبْدَأُ الدَّرْسَ صَبَاحًا.', 'Да, устаз: мы совершаем утреннюю молитву на рассвете, а затем начинаем урок утром.', 'نَعَمْ يَا أُسْتَاذُ: {br:160} نُصَلِّي صَلَاةَ الْفَجْرِ فَجْرًا، ثُمَّ نَبْدَأُ الدَّرْسَ صَبَاحًا.', 2),
    (v_les19, v_s_d1, v_tariq,  'c', 'طَارِقٌ',  'm', 'وَفِي وَسَطِ الْيَوْمِ صَلَاةُ الظُّهْرِ، وَبَعْدَهَا صَلَاةُ الْعَصْرِ.', 'А в середине дня — полуденная молитва аз-Зухр, и после неё — предвечерняя молитва аль-Аср.', 'وَفِي وَسَطِ الْيَوْمِ صَلَاةُ الظُّهْرِ، {br:180} وَبَعْدَهَا صَلَاةُ الْعَصْرِ.', 3),
    (v_les19, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'أَحْسَنْتُمَا! وَمَسَاءً صَلَاةُ الْمَغْرِبِ، وَلَيْلًا صَلَاةُ الْعِشَاءِ.', 'Молодцы вы оба! А вечером — закатная молитва аль-Магриб, и ночью — ночная молитва аль-Иша.', 'أَحْسَنْتُمَا! {br:160} وَمَسَاءً صَلَاةُ الْمَغْرِبِ، وَلَيْلًا صَلَاةُ الْعِشَاءِ.', 4),

    (v_les19, v_s_d2, v_amina,  'a', 'آمِنَةُ', 'f', 'مَتَى تَقْرَئِينَ دَرْسَكِ يَا مَرْيَمُ: صَبَاحًا أَمْ مَسَاءً؟', 'Когда ты читаешь свой урок, Марьям: утром или вечером?', 'مَتَى تَقْرَئِينَ دَرْسَكِ يَا مَرْيَمُ: {br:160} صَبَاحًا أَمْ مَسَاءً؟', 5),
    (v_les19, v_s_d2, v_maryam, 'b', 'مَرْيَمُ', 'f', 'أَقْرَأُ الْقُرْآنَ فَجْرًا بَعْدَ الصَّلَاةِ، وَأُراجِعُ الْمُفْرَدَاتِ مَسَاءً قَبْلَ الْعِشَاءِ.', 'Я читаю Коран на рассвете после молитвы, а повторяю новые слова вечером до молитвы аль-Иша.', 'أَقْرَأُ الْقُرْآنَ فَجْرًا بَعْدَ الصَّلَاةِ، {br:180} وَأُرَاجِعُ الْمُفْرَدَاتِ مَسَاءً قَبْلَ الْعِشَاءِ.', 6);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('فَجْرٌ', 'рассвет; рассветная молитва аль-Фаджр', 'фаджрун', 'noun', 'm', 'ف ج ر', 'صَلَاةُ الْفَجْرِ — утренняя (рассветная) молитва; فَجْرًا — на рассвете.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('ظُهْرٌ', 'полдень; полуденная молитва аз-Зухр', 'зˤуhрун', 'noun', 'm', 'ظ ه ر', 'صَلَاةُ الظُّهْرِ — полуденная молитва (ظ — солнечная эмфатическая буква!).', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('عَصْرٌ', 'предвечернее время; молитва аль-Аср', '‘асˤрун', 'noun', 'm', 'ع ص ر', 'صَلَاةُ الْعَصْرِ — предвечерняя (послеполуденная) молитва.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مَغْرِبٌ', 'закат (запад); закатная молитва аль-Магриб', 'магърибун', 'noun', 'm', 'غ ر ب', 'صَلَاةُ الْمَغْرِبِ — молитва сразу после захода солнца.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('عِشَاءٌ', 'ночное время; ночная молитва аль-Иша', '‘иша̄’ун', 'noun', 'm', 'ع ش و', 'Не путайте по первой гласной: عِشَاءٌ (с кясрой — ночная молитва аль-Иша) и عَشَاءٌ (с фатхой — ужин)!', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('صَبَاحٌ', 'утро', 'сˤаба̄х̣ун', 'noun', 'm', 'ص ب ح', 'صَبَاحًا — утром (с подставным Алифом танвина фатх).', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مَسَاءٌ', 'вечер', 'маса̄’ун', 'noun', 'm', 'م س و', 'مَسَاءً — вечером (после последовательности «долгий Алиф + хамза» второй Алиф для танвина фатх НЕ пишется!).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('يَوْمٌ', 'день, сутки', 'йаўмун', 'noun', 'm', 'أَيَّامٌ', 'ي و م', 'فِي الْيَوْمِ — в течение дня / в день.', 'published') RETURNING id INTO w8;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('لَيْلٌ', 'ночь', 'ляйлюн', 'noun', 'm', 'لَيَالٍ', 'ل ي ل', 'لَيْلًا — ночью.', 'published') RETURNING id INTO w9;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('وَقْتٌ', 'время, установленный срок', 'ўакътун', 'noun', 'm', 'أَوْقَاتٌ', 'و ق ت', 'В аяте 4:103 однокоренное причастие مَوْقُوتًا — «предписанной в строго определённое время».', 'published') RETURNING id INTO w10;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w1, 'أَقْرَأُ الْقُرْآنَ فَجْرًا بَعْدَ الصَّلَاةِ.', 'Я читаю Коран на рассвете после молитвы.', 'أَقْرَأُ الْقُرْآنَ فَجْرًا بَعْدَ الصَّلَاةِ.', 1),
    (w7, 'أَذْهَبُ إِلَى الْمَرْكَزِ صَبَاحًا، وَأَرْجِعُ مَسَاءً.', 'Я иду в учебный центр утром, а возвращаюсь вечером.', 'أَذْهَبُ إِلَى الْمَرْكَزِ صَبَاحًا، {br:180} وَأَرْجِعُ مَسَاءً.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les19, w1, true, '1-я молитва дня · فَجْرًا (на рассвете)', 1),
    (v_les19, w2, true, '2-я молитва дня · الظُّهْرُ', 2),
    (v_les19, w3, true, '3-я молитва дня · الْعَصْرُ', 3),
    (v_les19, w4, true, '4-я молитва дня · الْمَغْرِبُ', 4),
    (v_les19, w5, true, '5-я молитва дня · الْعِشَاءُ (с кясрой!)', 5),
    (v_les19, w6, true, 'صَبَاحًا — утром', 6),
    (v_les19, w7, true, 'مَسَاءً — вечером (без Алифа после ء)', 7),
    (v_les19, w8, true, 'Мн. ч. أَيَّامٌ (дни)', 8),
    (v_les19, w9, true, 'لَيْلًا — ночью', 9),
    (v_les19, w10, true, 'Мн. ч. أَوْقَاتٌ (времена)', 10);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les19, v_s_gr,
    'Как сказать «утром, вечером, ночью»: обстоятельства времени в винительном падеже',
    'ظَرْفُ الزَّمَانِ الْمَنْصُوبُ (صَبَاحًا · مَسَاءً · فَجْرًا · لَيْلًا)',
    'Чтобы ответить на вопрос *«когда?»* (**مَتَى؟**), от названий частей суток образуется **обстоятельство времени** путём постановки слова в **винительный падеж с танвином фатх (`ـًا / ـً`)**:\n\n- **فَجْرٌ** (*рассвет*) → **فَجْرًا** (*на рассвете*)\n- **صَبَاحٌ** (*утро*) → **صَبَاحًا** (*утром*)\n- **مَسَاءٌ** (*вечер*) → **مَسَاءً** (*вечером*)\n- **لَيْلٌ** (*ночь*) → **لَيْلًا** (*ночью*)\n\n**Орфографическое правило танвина фатх**: обычно танвин фатх получает букву-подставку Алиф (**صَبَاحًا، لَيْلًا**), но если слово оканчивается на **ة** или на **хамзу после долгого Алифа (ـاء)**, второй Алиф рядом НЕ пишется: **مَسَاءً**!',
    '[
      {
        "caption": "Пять обязательных молитв (الصَّلَوَاتُ الْخَمْسُ) по порядку суток",
        "headers": ["№", "Молитва (идафа)", "Время суток", "Обстоятельство («когда?»)"],
        "rows": [
          ["1", "صَلَاةُ الْفَجْرِ", "Рассвет (до восхода солнца)", "فَجْرًا"],
          ["2", "صَلَاةُ الظُّهْرِ", "После зенита солнца", "ظُهْرًا"],
          ["3", "صَلَاةُ الْعَصْرِ", "Предвечернее время", "عَصْرًا"],
          ["4", "صَلَاةُ الْمَغْرِبِ", "Сразу после заката", "مَسَاءً"],
          ["5", "صَلَاةُ الْعِشَاءِ", "Ночное время", "لَيْلًا"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "صَبَاحًا (с подставным Алифом на конце)", "right": "مَسَاءً (БЕЗ Алифа после ـاء!)", "note": "В арабском письме хамза не ставится между двумя Алифами подряд, поэтому пишем مَسَاءً, а не مَسَاءًا." }
    ]'::jsonb,
    '[
      { "ar": "نَبْدَأُ الدَّرْسَ صَبَاحًا، وَنُرَاجِعُ الْمُفْرَدَاتِ مَسَاءً.", "ru": "Мы начинаем урок утром, а повторяем слова вечером." },
      { "ar": "لِكُلِّ صَلَاةٍ وَقْتٌ مَعْلُومٌ.", "ru": "У каждой молитвы есть известное время." }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les19, v_s_ex, 'reading', 'dialog_comprehension', 'По диалогу Марьям и Амины: когда Марьям повторяет новые слова?', NULL,
      '{"options": ["Вечером до молитвы аль-Иша (مَسَاءً قَبْلَ الْعِشَاءِ)", "Днём на рынке", "Только в выходной", "Перед рассветом"], "correct": 0}'::jsonb,
      'Марьям говорит: وَأُرَاجِعُ الْمُفْرَدَاتِ مَسَاءً قَبْلَ الْعِشَاءِ.', 1, false, 'published', 1),
    (v_les19, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Выберите орфографически правильную запись слова «вечером»:', NULL,
      '{"options": ["مَسَاءً", "مَسَاءًا", "مَسَاءٍ", "الْمَسَاءً"], "correct": 0}'::jsonb,
      'После долгого Алифа с хамзой (ـاء) дополнительный Алиф при танвине фатх не пишется: مَسَاءً!', 1, false, 'published', 2),
    (v_les19, v_s_ex, 'grammar_vocab', 'ar2ru', 'Какая молитва следует после полуденной молитвы «صَلَاةُ الظُّهْرِ»?', 'صَلَاةُ الظُّهْرِ',
      '{"options": ["Предвечерняя молитва صَلَاةُ الْعَصْرِ", "Рассветная молитва صَلَاةُ الْفَجْرِ", "Ночная молитва صَلَاةُ الْعِشَاءِ", "Пятничная молитва"], "correct": 0}'::jsonb,
      'Порядок пяти молитв: الْفَجْرُ → الظُّهْرُ → الْعَصْرُ → الْمَغْرِبُ → الْعِشَاءُ.', 1, false, 'published', 3),
    (v_les19, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'أَقْرَأُ الْقُرْآنَ فَجْرًا بَعْدَ الصَّلَاةِ.',
      '{"tts_text": "أَقْرَأُ الْقُرْآنَ فَجْرًا بَعْدَ الصَّلَاةِ.", "options": ["أَقْرَأُ الْقُرْآنَ فَجْرًا بَعْدَ الصَّلَاةِ.", "مَسَاءً صَلَاةُ الْمَغْرِبِ.", "لِكُلِّ صَلَاةٍ وَقْتٌ مَعْلُومٌ.", "فِي وَسَطِ الْيَوْمِ صَلَاةُ الظُّهْرِ."], "correct": 0}'::jsonb,
      'Прозвучало: أَقْرَأُ الْقُرْآنَ فَجْرًا بَعْدَ الصَّلَاةِ.', 1, false, 'published', 4),
    (v_les19, v_s_ex, 'grammar_vocab', 'fill_blank', 'Вставьте обстоятельство времени «утром»: «نَبْدَأُ الدَّرْسَ ___ بَعْدَ صَلَاةِ الْفَجْرِ.»', 'نَبْدَأُ الدَّرْسَ ___ بَعْدَ صَلَاةِ الْفَجْرِ.',
      '{"options": ["صَبَاحًا", "صَبَاحٌ", "الصَّبَاحِ", "لَيْلٌ"], "correct": 0}'::jsonb,
      'Обстоятельство времени «утром» стоит в винительном падеже с танвином фатх: صَبَاحًا.', 1, false, 'published', 5),
    (v_les19, v_s_ex, 'writing', 'build_sentence', 'Соберите предложение «Вечером молитва аль-Магриб, а ночью молитва аль-Иша»:', NULL,
      '{"target_tokens": ["مَسَاءً", "صَلَاةُ", "الْمَغْرِبِ،", "وَلَيْلًا", "صَلَاةُ", "الْعِشَاءِ."], "distractors": ["صَبَاحٌ", "الْمَغْرِبُ"]}'::jsonb,
      'صَلَاةُ الْمَغْرِبِ и صَلَاةُ الْعِشَاءِ — сочетания идафы.', 2, false, 'published', 6),
    (v_les19, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте названия молитв и времён суток:', NULL,
      '{"pairs": [{"left": "الْفَجْرُ", "right": "рассвет (утренняя молитва)"}, {"left": "الظُّهْرُ", "right": "полдень (полуденная молитва)"}, {"left": "الْمَغْرِبُ", "right": "закат (закатная молитва)"}, {"left": "الْعِشَاءُ", "right": "ночная молитва"}]}'::jsonb,
      'Великолепно!', 1, false, 'published', 7),
    (v_les19, v_s_ex, 'writing', 'translate_sentence', 'Переведите на арабский язык: «Утром и вечером»', NULL,
      '{"accepted": ["صَبَاحًا وَمَسَاءً", "صباحا ومساء"], "hint_words": ["صَبَاحًا", "وَمَسَاءً", "صَبَاحٌ", "مَسَاءٌ"]}'::jsonb,
      'صَبَاحًا وَمَسَاءً.', 2, false, 'published', 8);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les19;

  -- ==========================================================================
  -- УРОК 20 · Пятничное утро в квартале и адаб мечети (Сахих Муслим № 713)
  -- ==========================================================================
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c5, 4,
    'Урок 20 · Пятничное утро и мольба при входе в мечеть (Обобщение Главы 5)',
    'الدَّرْسُ الْعِشْرُونَ: صَبَاحُ الْجُمُعَةِ وَأَدَبُ الْمَسْجِدِ',
    'standard',
    'Связный рассказ о пятничном утре в квартале Ясира и Тарика, разбор достоверной пророческой мольбы при входе в мечеть и выходе из неё («Сахих Муслим» № 713) и итоговый практикум Главы 5.',
    20, 'draft', 20
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, title_ar = EXCLUDED.title_ar, summary = EXCLUDED.summary, status = 'draft', sort = 20
  RETURNING id INTO v_les20;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les20;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les20;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les20;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les20;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les20;
  DELETE FROM public.exercises WHERE lesson_id = v_les20;

  -- Проверенный источник: Сахих Муслим № 713 (Shamela book_id=1727, page=1585)
  INSERT INTO public.islamic_sources (
    id, source_type, title, ar_text, ru_translation,
    collection_name, hadith_number, authenticity_grade, graded_by_scholar,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    '11111111-1111-4111-a111-000000000120',
    'hadith',
    'Мольба при входе в мечеть и при выходе из неё',
    'إِذَا دَخَلَ أَحَدُكُمُ الْمَسْجِدَ فَلْيَقُلْ: اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ، وَإِذَا خَرَجَ فَلْيَقُلْ: اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    'Когда кто-либо из вас входит в мечеть, пусть скажет: «О Аллах! Открой для меня врата Твоей милости», а когда выходит, пусть скажет: «О Аллах! Поистине, я прошу Тебя от Твоей щедрости».',
    'Сахих Муслим',
    '№ 713 (Книга молитвы путников, гл. 9)',
    'sahih',
    'Имам Муслим ибн аль-Хаджжадж',
    'shamela',
    'shamela:book_id=1727,page=1585; book_id=12415,page=428',
    true, 'verified', now(),
    'Достоверный хадис Абу Хумайда или Абу Усайда ас-Са’иди (да будет доволен ими Аллах) по «Сахих Муслим» (ред. Абд аль-Баки, 1/494, book_id=1727, page=1585). Соответствует акыде и Сунне ахлю-с-Сунна валь-Джамаа.'
  )
  ON CONFLICT (id) DO UPDATE SET ar_text = EXCLUDED.ar_text, ru_translation = EXCLUDED.ru_translation, verification_status = 'verified'
  RETURNING id INTO v_src_masjid_dua;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_masjid_dua, v_les20, 'lesson', v_les20);

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les20, 'dialog', 'Текст для чтения · Пятничное утро в нашем квартале', 'نَصُّ الْقِرَاءَةِ', 1) RETURNING id INTO v_s_d1;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les20, 'vocabulary', 'Словарь урока (8 новых слов)', 'الْمُفْرَدَاتُ', 2) RETURNING id INTO v_s_voc;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les20, 'grammar', 'Обобщение Главы 5 и грамматический разбор дуа мечети', 'مُرَاجَعَةُ الْفَصْلِ الْخَامِسِ', 3) RETURNING id INTO v_s_gr;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les20, 'exercises', 'Практикум чтения, аудирования и письма', 'التَّدْرِيبَاتُ', 4) RETURNING id INTO v_s_ex;
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort) VALUES (v_les20, 'final_check', 'Итоговая проверка Главы 5', 'اخْتِبَارُ الدَّرْسِ', 5) RETURNING id INTO v_s_chk;

  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, tts_hint, sort) VALUES
    (v_les20, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'هٰذَا صَبَاحٌ مُبَارَكٌ فِي حَيِّنَا الْهَادِئِ.', 'Это благословенное утро в нашем тихом квартале.', 'هٰذَا صَبَاحٌ مُبَارَكٌ فِي حَيِّنَا الْهَادِئِ.', 1),
    (v_les20, v_s_d1, v_yasir,  'a', 'يَاسِرٌ',  'm', 'تَوَضَّأَ طَارِقٌ بِمَاءٍ طَاهِرٍ، وَلَبِسَ ثَوْبَهُ الْأَبْيَضَ النَّظِيفَ، ثُمَّ ذَهَبَ إِلَى الْمَسْجِدِ مُبَكِّرًا قَبْلَ الْأَذَانِ.', 'Тарик совершил омовение чистой водой, надел свою чистую белую одежду, а затем рано, до азана, отправился в мечеть.', 'تَوَضَّأَ طَارِقٌ بِمَاءٍ طَاهِرٍ، {br:160} وَلَبِسَ ثَوْبَهُ الْأَبْيَضَ النَّظِيفَ، {br:180} ثُمَّ ذَهَبَ إِلَى الْمَسْجِدِ مُبَكِّرًا قَبْلَ الْأَذَانِ.', 2),
    (v_les20, v_s_d1, v_tariq,  'b', 'طَارِقٌ',  'm', 'عِنْدَ بَابِ الْمَسْجِدِ نَقُولُ دُعَاءَ الدُّخُولِ: اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.', 'У двери мечети мы произносим мольбу входа: «О Аллах, открой для меня врата Твоей милости!»', 'عِنْدَ بَابِ الْمَسْجِدِ نَقُولُ دُعَاءَ الدُّخُولِ: {br:200} اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.', 3),
    (v_les20, v_s_d1, v_mansur, 'a', 'مَنْصُورٌ', 'm', 'الْإِمَامُ عَلَى الْمِنْبَرِ، وَالطُّلَّابُ فِي الصَّفِّ الْأَوَّلِ يَسْتَمِعُونَ إِلَى الْخُطْبَةِ بِأَدَبٍ، وَبَعْدَ الصَّلَاةِ نَسْأَلُ اللَّهَ مِنْ فَضْلِهِ.', 'Имам на минбаре, а студенты в первом ряду с благовоспитанностью слушают проповедь, и после молитвы мы просим у Аллаха от Его щедрости.', 'الْإِمَامُ عَلَى الْمِنْبَرِ، {br:180} وَالطُّلَّابُ فِي الصَّفِّ الْأَوَّلِ يَسْتَمِعُونَ إِلَى الْخُطْبَةِ بِأَدَبٍ، {br:180} وَبَعْدَ الصَّلَاةِ نَسْأَلُ اللَّهَ مِنْ فَضْلِهِ.', 4);

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('حَيٌّ', 'квартал, жилой район', 'х̣аййун', 'noun', 'm', 'أَحْيَاءٌ', 'ح ي ي', 'مَسْجِدُ الْحَيِّ — квартальная мечеть.', 'published') RETURNING id INTO w1;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('رَحْمَةٌ', 'милость, милосердие', 'рах̣матун', 'noun', 'f', 'ر ح م', 'В мольбе мечети: أَبْوَابَ رَحْمَتِكَ — врата Твоей милости.', 'published') RETURNING id INTO w2;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('فَضْلٌ', 'щедрость, милость, достоинство', 'фадˤлюн', 'noun', 'm', 'ف ض ل', 'При выходе из мечети: اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ.', 'published') RETURNING id INTO w3;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('خُطْبَةٌ', 'проповедь (хутба)', 'хутˤбатун', 'noun', 'f', 'خُطَبٌ', 'خ ط ب', 'خُطْبَةُ الْجُمُعَةِ — пятничная проповедь.', 'published') RETURNING id INTO w4;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مِنْبَرٌ', 'минбар (кафедра имама в мечети)', 'минбарун', 'noun', 'm', 'مَنَابِرُ', 'ن ب ر', 'الْإِمَامُ عَلَى الْمِنْبَرِ — имам на минбаре.', 'published') RETURNING id INTO w5;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status) VALUES
    ('مُبَكِّرٌ', 'ранний; приходящий заблаговременно', 'мубаккирун', 'adj', 'm', 'ب ك ر', 'В качестве обстоятельства: مُبَكِّرًا — рано, заблаговременно.', 'published') RETURNING id INTO w6;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('دَخَلَ', 'вошёл', 'дахаля', 'verb', 'د خ ل', 'Повелительная форма: اُدْخُلْ؛ отглагольное имя: دُخُولٌ (вход).', 'published') RETURNING id INTO w7;
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status) VALUES
    ('خَرَجَ', 'вышел', 'хараджа', 'verb', 'خ ر ج', 'Антоним глагола دَخَلَ; отглагольное имя: خُرُوجٌ (выход).', 'published') RETURNING id INTO w8;

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, tts_hint, sort) VALUES
    (w2, 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.', 'О Аллах, открой для меня врата Твоей милости!', 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.', 1),
    (w4, 'الطُّلَّابُ يَسْتَمِعُونَ إِلَى الْخُطْبَةِ بِأَدَبٍ.', 'Студенты с благовоспитанностью слушают проповедь.', 'الطُّلَّابُ يَسْتَمِعُونَ إِلَى الْخُطْبَةِ بِأَدَبٍ.', 1);

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les20, w1, true, 'مَسْجِدُ الْحَيِّ — мечеть квартала', 1),
    (v_les20, w2, true, 'أَبْوَابَ رَحْمَتِكَ — врата Твоей милости', 2),
    (v_les20, w3, true, 'مِنْ فَضْلِكَ — от Твоей щедрости', 3),
    (v_les20, w4, true, 'خُطْبَةُ الْجُمُعَةِ — пятничная проповедь', 4),
    (v_les20, w5, true, 'عَلَى الْمِنْبَرِ — на минбаре', 5),
    (v_les20, w6, true, 'مُبَكِّرًا — рано, заблаговременно', 6),
    (v_les20, w7, true, 'Антоним: خَرَجَ', 7),
    (v_les20, w8, true, 'Антоним: دَخَلَ', 8);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les20, v_s_gr,
    'Разбор мольбы мечети и сводная система Главы 5',
    'تَحْلِيلُ دُعَاءِ الْمَسْجِدِ وَمُلَخَّصُ الْفَصْلِ الْخَامِسِ',
    'Посмотрите, как прозрачно устроена пророческая мольба при входе в мечеть:\n\n- **اللَّهُمَّ** — торжественная звательная форма, равная по смыслу **«يَا اللَّهُ!»** (*О Аллах!*), где удвоенная буква **ـمَّ** на конце заменяет частицу **يَا**.\n- **افْتَحْ لِي** — *открой для меня* (знакомый вам повелительный глагол **افْتَحْ** + изученное в Уроке 13 **لِي**!).\n- **أَبْوَابَ رَحْمَتِكَ** — *врата Твоей милости* (**أَبْوَابٌ** — мн. ч. слова **بَابٌ**, связанное в двойную идафу со словом **رَحْمَةٌ** и местоимением **ـكَ**!).\n\nИ обратите внимание на глубокую мудрость Сунны: **входя** в дом поклонения, верующий просит о **милости (رَحْمَةٌ)**, а **выходя** к мирским трудам — просит у Аллаха **щедрого удела (فَضْلٌ)**!',
    '[
      {
        "caption": "Грамматические опоры Главы 5",
        "headers": ["Тема", "Формы", "Пример из уроков"],
        "rows": [
          ["Местоимения 3-го лица", "ـهُ (после кясры ـهِ) / ـهَا", "ثَوْبُهُ أَبْيَضُ · فِي حَقِيبَتِهِ · غُرْفَتُهَا"],
          ["Направление и время", "إِلَى · قَبْلَ · بَعْدَ (+ кясра)", "إِلَى الْمَسْجِدِ قَبْلَ الْأَذَانِ"],
          ["Обстоятельства суток", "فَجْرًا · صَبَاحًا · مَسَاءً · لَيْلًا", "أَقْرَأُ الْقُرْآنَ فَجْرًا بَعْدَ الصَّلَاةِ."]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "دَخَلَ الْمَسْجِدَ (вошёл в мечеть → просим رَحْمَتِكَ)", "right": "خَرَجَ مِنَ الْمَسْجِدِ (вышел из мечети → просим مِنْ فَضْلِكَ)", "note": "Два противоположных глагола движения и две великие мольбы на каждый день." }
    ]'::jsonb,
    '[
      { "ar": "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.", "ru": "О Аллах, открой для меня врата Твоей милости!" },
      { "ar": "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ.", "ru": "О Аллах, поистине, я прошу Тебя от Твоей щедрости!" }
    ]'::jsonb,
    1
  );

  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort) VALUES
    (v_les20, v_s_ex, 'reading', 'reading_comprehension', 'Прочитайте строку из текста и ответьте, когда Тарик отправился в мечеть:', 'تَوَضَّأَ طَارِقٌ بِمَاءٍ طَاهِرٍ، وَلَبِسَ ثَوْبَهُ الْأَبْيَضَ النَّظِيفَ، ثُمَّ ذَهَبَ إِلَى الْمَسْجِدِ مُبَكِّرًا قَبْلَ الْأَذَانِ.',
      '{"passage_ru": "", "options": ["Рано, до азана (مُبَكِّرًا قَبْلَ الْأَذَانِ)", "После проповеди", "Вечером после аль-Магриба", "Поздно ночью"], "correct": 0}'::jsonb,
      'В тексте сказано: ثُمَّ ذَهَبَ إِلَى الْمَسْجِدِ مُبَكِّرًا قَبْلَ الْأَذَانِ.', 1, false, 'published', 1),
    (v_les20, v_s_ex, 'grammar_vocab', 'ar2ru', 'Что произносит мусульманин ПРИ ВХОДЕ в мечеть согласно достоверному хадису Муслима?', NULL,
      '{"options": ["اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ", "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ", "تَشَرَّفْتُ بِكَ", "صَبَاحُ الْخَيْرِ"], "correct": 0}'::jsonb,
      'При входе — اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ («открой для меня врата Твоей милости»), а при выходе — اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ.', 1, false, 'published', 2),
    (v_les20, v_s_ex, 'grammar_vocab', 'grammar_choice', 'Что грамматически означает форма обращения «اللَّهُمَّ»?', 'اللَّهُمَّ',
      '{"options": ["«О Аллах!» (равна يَا اللَّهُ, где удвоенная ـمَّ заменяет звательную частицу يَا)", "Множественное число", "Глагол прошедшего времени", "Прилагательное"], "correct": 0}'::jsonb,
      'اللَّهُمَّ — особое почтительное обращение в мольбе («О Аллах!»), поэтому перед ним никогда не ставят يَا.', 2, false, 'published', 3),
    (v_les20, v_s_ex, 'listening', 'listen_pick', 'Прослушайте фразу и выберите услышанное предложение:', 'الْإِمَامُ عَلَى الْمِنْبَرِ، وَالطُّلَّابُ فِي الصَّفِّ الْأَوَّلِ.',
      '{"tts_text": "الْإِمَامُ عَلَى الْمِنْبَرِ، وَالطُّلَّابُ فِي الصَّفِّ الْأَوَّلِ.", "options": ["الْإِمَامُ عَلَى الْمِنْبَرِ، وَالطُّلَّابُ فِي الصَّفِّ الْأَوَّلِ.", "هٰذَا صَبَاحٌ مُبَارَكٌ فِي حَيِّنَا الْهَادِئِ.", "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.", "تَوَضَّأَ طَارِقٌ بِمَاءٍ طَاهِرٍ."], "correct": 0}'::jsonb,
      'Прозвучало: الْإِمَامُ عَلَى الْمِنْبَرِ، وَالطُّلَّابُ فِي الصَّفِّ الْأَوَّلِ.', 1, false, 'published', 4),
    (v_les20, v_s_ex, 'grammar_vocab', 'fill_blank', 'Дополните мольбу входа в мечеть: «اللَّهُمَّ افْتَحْ لِي ___ رَحْمَتِكَ.»', 'اللَّهُمَّ افْتَحْ لِي ___ رَحْمَتِكَ.',
      '{"options": ["أَبْوَابَ", "سُلَّمَ", "مِصْبَاحَ", "سَرِيرَ"], "correct": 0}'::jsonb,
      'أَبْوَابَ رَحْمَتِكَ — врата Твоей милости.', 1, false, 'published', 5),
    (v_les20, v_s_ex, 'writing', 'build_sentence', 'Соберите мольбу при входе в мечеть:', NULL,
      '{"target_tokens": ["اللَّهُمَّ", "افْتَحْ", "لِي", "أَبْوَابَ", "رَحْمَتِكَ."], "distractors": ["أَبْوَابُ", "مِنْ"]}'::jsonb,
      'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.', 2, false, 'published', 6),
    (v_les20, v_s_ex, 'grammar_vocab', 'matching', 'Сопоставьте слова урока с их переводом:', NULL,
      '{"pairs": [{"left": "رَحْمَةٌ", "right": "милость, милосердие"}, {"left": "فَضْلٌ", "right": "щедрость, милость"}, {"left": "خُطْبَةٌ", "right": "проповедь"}, {"left": "دَخَلَ ↔ خَرَجَ", "right": "вошёл ↔ вышел"}]}'::jsonb,
      'Прекрасно!', 1, false, 'published', 7),
    (v_les20, v_s_ex, 'writing', 'translate_sentence', 'Запишите по-арабски мольбу входа в мечеть: «О Аллах, открой для меня врата Твоей милости»', NULL,
      '{"accepted": ["اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ", "اللهم افتح لي أبواب رحمتك", "اللهم افتح لي ابواب رحمتك", "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ."], "hint_words": ["اللَّهُمَّ", "افْتَحْ", "لِي", "أَبْوَابَ", "رَحْمَتِكَ"]}'::jsonb,
      'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.', 2, false, 'published', 8),
    (v_les20, v_s_ex, 'writing', 'writing_prompt', 'Письменная практика Главы 5: напишите 3 предложения о чистоте, пути в мечеть или своём распорядке утром и вечером (используйте قَبْلَ / بَعْدَ или صَبَاحًا / مَسَاءً):', NULL,
      '{"min_words": 6, "required_any": ["مسجد", "المسجد", "صلاة", "الصلاة", "قبل", "بعد", "صباحا", "مساء", "فجرا", "ماء", "وضوء"], "sample_answer": "أَتَوَضَّأُ بِمَاءٍ طَاهِرٍ وَأَذْهَبُ إِلَى الْمَسْجِدِ قَبْلَ الْأَذَانِ. بَعْدَ صَلَاةِ الْفَجْرِ أَقْرَأُ الْقُرْآنَ صَبَاحًا، وَأُرَاجِعُ الدَّرْسَ مَسَاءً.", "hint_words": ["أَذْهَبُ", "إِلَى", "الْمَسْجِدِ", "قَبْلَ", "الْأَذَانِ.", "أَقْرَأُ", "الْقُرْآنَ", "صَبَاحًا", "بَعْدَ", "الصَّلَاةِ،", "وَأُرَاجِعُ", "الدَّرْسَ", "مَسَاءً."]}'::jsonb,
      'Блестяще! Вы завершили Главу 5.', 3, false, 'published', 9);

  UPDATE public.lessons SET status = 'published' WHERE id = v_les20;

  -- Экзамен после Главы 5
  INSERT INTO public.exams (id, scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, status)
  VALUES (
    '00000000-0000-4000-a000-000000000122',
    'chapter', v_l1, v_m12, v_c5,
    'Экзамен после Главы 5 · Чистота, путь в мечеть и времена молитв',
    '{"question_count": 10}'::jsonb, 15, 80, 'published'
  )
  ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, module_id = EXCLUDED.module_id, chapter_id = EXCLUDED.chapter_id, status = 'published';

END $$;
