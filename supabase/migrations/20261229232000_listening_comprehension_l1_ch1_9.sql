-- ============================================================================
-- ARABIC ROOM — Раздел «فَهْمُ الْمَسْمُوعِ» (Понимание на слух) · Уровень 1 (Главы 1–9)
-- 1) Разрешаем тип упражнения 'listening_comprehension' в public.exercises
-- 2) Исключаем 'listening_comprehension' из авто-генератора обычных домашек
-- 3) Добавляем 9 аудирований (Уроки 4, 8, 12, 16, 20, 24, 28, 32, 36) со скрытыми
--    переводами на 5 языков (ru, uz, uz_cyrl, tt, tg) и студийной озвучкой ElevenLabs v4
-- ============================================================================

BEGIN;

ALTER TABLE public.exercises DROP CONSTRAINT IF EXISTS exercises_type_check;
ALTER TABLE public.exercises ADD CONSTRAINT exercises_type_check CHECK (type IN (
  'ar2ru',
  'ru2ar',
  'listen_pick',
  'build_sentence',
  'fill_blank',
  'compose_sentence',
  'matching',
  'grammar_choice',
  'dialog_comprehension',
  'reading_comprehension',
  'translate_sentence',
  'writing_prompt',
  'letter_forms',
  'harakat_drill',
  'syllable_reading',
  'dictation',
  'pronunciation_repeat',
  'listening_comprehension'
));

CREATE OR REPLACE FUNCTION public.get_homework_questions(p_assignment_id uuid)
RETURNS SETOF public.exercises
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_a public.assignments;
  v_level_id integer;
  v_has_lids boolean;
  v_limit integer;
BEGIN
  IF (SELECT auth.uid()) IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT * INTO v_a FROM public.assignments WHERE id = p_assignment_id;
  IF v_a.id IS NULL THEN
    RAISE EXCEPTION 'Задание не найдено';
  END IF;

  IF NOT ((SELECT private.in_group(v_a.group_id)) OR (SELECT private.teaches_group(v_a.group_id))) THEN
    RAISE EXCEPTION 'Нет доступа к этому заданию';
  END IF;

  SELECT current_level_id INTO v_level_id FROM public.groups WHERE id = v_a.group_id;
  v_has_lids := coalesce(array_length(v_a.lesson_ids, 1), 0) > 0;
  v_limit := greatest(1, coalesce(v_a.question_count, 8));

  RETURN QUERY
  SELECT ex.*
  FROM public.exercises ex
  LEFT JOIN public.lessons l ON l.id = ex.lesson_id
  LEFT JOIN public.chapters ch ON ch.id = l.chapter_id
  LEFT JOIN public.modules m ON m.id = ch.module_id
  WHERE ex.status = 'published'
    AND ex.type NOT IN ('pronunciation_repeat', 'listening_comprehension')
    AND (
      (v_has_lids AND ex.lesson_id = ANY(v_a.lesson_ids))
      OR (NOT v_has_lids AND v_a.lesson_id IS NOT NULL AND ex.lesson_id = v_a.lesson_id)
      OR (NOT v_has_lids AND v_a.lesson_id IS NULL AND (v_level_id IS NULL OR m.level_id = v_level_id))
    )
    AND (
      v_a.type IN ('mix', 'cards')
      OR (v_a.type = 'grammar' AND ex.type IN ('grammar_choice', 'fill_blank'))
      OR (v_a.type IN ('translate', 'ru2ar') AND ex.type IN ('translate_sentence', 'ru2ar'))
      OR (v_a.type = 'ar2ru' AND ex.type IN ('ar2ru', 'matching'))
      OR (v_a.type = 'reading' AND ex.type IN ('reading_comprehension', 'dialog_comprehension'))
      OR (v_a.type = 'listen_pick' AND ex.type IN ('listen_pick', 'dictation'))
      OR (v_a.type = 'build_sentence' AND ex.type IN ('build_sentence', 'compose_sentence', 'translate_sentence'))
      OR ex.type = v_a.type
    )
  ORDER BY random()
  LIMIT v_limit;

  IF FOUND THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT ex.*
  FROM public.exercises ex
  LEFT JOIN public.lessons l ON l.id = ex.lesson_id
  LEFT JOIN public.chapters ch ON ch.id = l.chapter_id
  LEFT JOIN public.modules m ON m.id = ch.module_id
  WHERE ex.status = 'published'
    AND ex.type NOT IN ('pronunciation_repeat', 'listening_comprehension')
    AND (
      (v_has_lids AND ex.lesson_id = ANY(v_a.lesson_ids))
      OR (NOT v_has_lids AND v_a.lesson_id IS NOT NULL AND ex.lesson_id = v_a.lesson_id)
      OR (NOT v_has_lids AND v_a.lesson_id IS NULL AND (v_level_id IS NULL OR m.level_id = v_level_id))
    )
  ORDER BY random()
  LIMIT v_limit;
END;
$$;

DO $$
DECLARE
  v_l1 integer;
  v_mod integer;
  v_ch integer;
  v_les integer;
BEGIN
  SELECT id INTO v_l1 FROM public.levels WHERE number = 1;
  IF v_l1 IS NULL THEN
    RAISE EXCEPTION 'Level 1 not found';
  END IF;

  -- l1_ch1_listening: Module 1.1, Chapter 1, Lesson 4
  SELECT id INTO v_mod FROM public.modules WHERE level_id = v_l1 AND number = 1;
  SELECT id INTO v_ch FROM public.chapters WHERE module_id = v_mod AND number = 1;
  SELECT id INTO v_les FROM public.lessons WHERE chapter_id = v_ch AND number = 4;
  IF v_les IS NULL THEN
    RAISE EXCEPTION 'Target lesson not found for l1_ch1_listening';
  END IF;

  DELETE FROM public.exercises
  WHERE lesson_id = v_les AND type = 'listening_comprehension';

  INSERT INTO public.exercises (
    lesson_id, skill, type, prompt_ru, prompt_ar, audio_url, payload, explanation, difficulty, is_exam_pool, status, sort
  ) VALUES (
    v_les,
    'listening',
    'listening_comprehension',
    'فَهْمُ الْمَسْمُوعِ · Новое утро в учебном центре',
    'صَبَاحٌ جَدِيدٌ فِي الْمَرْكَزِ',
    'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch1_listening.mp3',
    '{"code":"l1_ch1_listening","title_ar":"صَبَاحٌ جَدِيدٌ فِي الْمَرْكَزِ","title_ru":"Новое утро в учебном центре","title_i18n":{"ru":"Новое утро в учебном центре","uz":"Oʻquv markazida yangi tong","uz_cyrl":"Ўқув марказида янги тонг","tt":"Уку үзәгендә яңа иртә","tg":"Субҳи нав дар маркази таълимӣ"},"mode":"dialog","audio_url":"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch1_listening.mp3","transcript":[{"speaker_ar":"عُمَرُ","speaker_ru":"Умар","character_code":"yasir","ar_vocalized":"السَّلَامُ عَلَيْكُمْ! أَنَا عُمَرُ، طَالِبٌ جَدِيدٌ فِي الْمَرْكَزِ.","ar_plain":"السلام عليكم! أنا عمر، طالب جديد في المركز.","ru":"Мир вам! Я Умар, новый ученик в центре.","tr_i18n":{"ru":"Мир вам! Я Умар, новый ученик в центре.","uz":"Assalomu alaykum! Men Umarman, markazdagi yangi talabaman.","uz_cyrl":"Ассалому алайкум! Мен Умарман, марказдаги янги талабаман.","tt":"Әссәламү галәйкүм! Мин Гомәр, үзәктә яңа шәкерт.","tg":"Ассалому алайкум! Ман Умар ҳастам, донишҷӯи нав дар марказ."}},{"speaker_ar":"سَالِمٌ","speaker_ru":"Салим","character_code":"tariq","ar_vocalized":"وَعَلَيْكُمُ السَّلَامُ! أَهْلًا بِكَ يَا عُمَرُ! أَنَا سَالِمٌ، وَهٰذَا صَدِيقِي حَسَنٌ.","ar_plain":"وعليكم السلام! أهلا بك يا عمر! أنا سالم، وهذا صديقي حسن.","ru":"И вам мир! Добро пожаловать, Умар! Я Салим, а это мой друг Хасан.","tr_i18n":{"ru":"И вам мир! Добро пожаловать, Умар! Я Салим, а это мой друг Хасан.","uz":"Va alaykum assalom! Xush kelibsiz, Umar! Men Salimman, bu esa doʻstim Hasan.","uz_cyrl":"Ва алайкум ассалом! Хуш келибсиз, Умар! Мен Салимман, бу эса дўстим Ҳасан.","tt":"Вә галәйкүм әссәлам! Рәхим ит, Гомәр! Мин Салим, ә бу минем дустым Хәсән.","tg":"Ва алайкум ассалом! Хуш омадед, Умар! Ман Солим ҳастам ва ин дӯстам Ҳасан аст."}},{"speaker_ar":"عُمَرُ","speaker_ru":"Умар","character_code":"yasir","ar_vocalized":"تَشَرَّفْتُ! كَيْفَ حَالُكَ؟","ar_plain":"تشرفت! كيف حالك؟","ru":"Очень приятно! Как твои дела?","tr_i18n":{"ru":"Очень приятно! Как твои дела?","uz":"Tanishganimdan xursandman! Ahvolingiz qanday?","uz_cyrl":"Танишганимдан хурсандман! Аҳволингиз қандай?","tt":"Танышуыма шатмын! Хәлләрең ничек?","tg":"Аз шиносоӣ шодам! Ҳоли шумо чӣ тавр аст?"}},{"speaker_ar":"سَالِمٌ","speaker_ru":"Салим","character_code":"tariq","ar_vocalized":"بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ! هَلْ هٰذَا فَصْلُ الْأُسْتَاذِ خَالِدٍ؟","ar_plain":"بخير، والحمد لله! هل هذا فصل الأستاذ خالد؟","ru":"Хорошо, хвала Аллаху! Это класс устаза Халида?","tr_i18n":{"ru":"Хорошо, хвала Аллаху! Это класс устаза Халида?","uz":"Yaxshi, alhamdulillah! Bu ustoz Xolidning sinfimi?","uz_cyrl":"Яхши, алҳамдулиллаҳ! Бу устоз Холиднинг синфими?","tt":"Яхшы, әлхәмдүлилләһ! Бу остаз Халидның сыйныфымы?","tg":"Хуб, алҳамдулиллоҳ! Оё ин синфи устод Холид аст?"}},{"speaker_ar":"عُمَرُ","speaker_ru":"Умар","character_code":"yasir","ar_vocalized":"نَعَمْ، هُوَ مُعَلِّمٌ طَيِّبٌ. تَفَضَّلْ يَا أَخِي!","ar_plain":"نعم، هو معلم طيب. تفضل يا أخي!","ru":"Да, он добрый учитель. Проходи, брат мой!","tr_i18n":{"ru":"Да, он добрый учитель. Проходи, брат мой!","uz":"Ha, u mehribon muallim. Marhamat, birodarim!","uz_cyrl":"Ҳа, у меҳрибон муаллим. Марҳамат, биродарим!","tt":"Әйе, ул яхшы мөгаллим. Рәхим ит, кардәшем!","tg":"Бале, ӯ муаллими меҳрубон аст. Марҳамат, бародарам!"}},{"speaker_ar":"سَالِمٌ","speaker_ru":"Салим","character_code":"tariq","ar_vocalized":"شُكْرًا يَا عُمَرُ، بَارَكَ اللَّهُ فِيكَ!","ar_plain":"شكرا يا عمر، بارك الله فيك!","ru":"Спасибо, Умар, да благословит тебя Аллах!","tr_i18n":{"ru":"Спасибо, Умар, да благословит тебя Аллах!","uz":"Rahmat, Umar, Alloh sizga baraka bersin!","uz_cyrl":"Раҳмат, Умар, Аллоҳ сизга барака берсин!","tt":"Рәхмәт, Гомәр, Аллаһ сиңа бәрәкәт бирсен!","tg":"Ташаккур, Умар, Аллоҳ ба шумо баракат диҳад!"}}],"questions":[{"id":1,"kind":"mcq","prompt_ar":"مَنِ الطَّالِبُ الْجَدِيدُ فِي الْمَرْكَزِ؟","options_ar":["عُمَرُ","سَالِمٌ","حَسَنٌ"],"correct_index":0},{"id":2,"kind":"mcq","prompt_ar":"مَنْ صَدِيقُ سَالِمٍ؟","options_ar":["خَالِدٌ","حَسَنٌ","عُمَرُ"],"correct_index":1},{"id":3,"kind":"tf","prompt_ar":"الْأُسْتَاذُ خَالِدٌ طَالِبٌ جَدِيدٌ.","options_ar":["صَحِيحٌ","خَطَأٌ"],"correct_index":1},{"id":4,"kind":"mcq","prompt_ar":"كَيْفَ حَالُ سَالِمٍ؟","options_ar":["بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ","هُوَ أُسْتَاذٌ","هٰذَا مَرْكَزٌ جَدِيدٌ"],"correct_index":0}]}'::jsonb,
    NULL,
    1,
    false,
    'published',
    99
  );

  UPDATE public.lessons
  SET content_version = coalesce(content_version, 1) + 1
  WHERE id = v_les;

  -- l1_ch2_listening: Module 1.1, Chapter 2, Lesson 4
  SELECT id INTO v_mod FROM public.modules WHERE level_id = v_l1 AND number = 1;
  SELECT id INTO v_ch FROM public.chapters WHERE module_id = v_mod AND number = 2;
  SELECT id INTO v_les FROM public.lessons WHERE chapter_id = v_ch AND number = 4;
  IF v_les IS NULL THEN
    RAISE EXCEPTION 'Target lesson not found for l1_ch2_listening';
  END IF;

  DELETE FROM public.exercises
  WHERE lesson_id = v_les AND type = 'listening_comprehension';

  INSERT INTO public.exercises (
    lesson_id, skill, type, prompt_ru, prompt_ar, audio_url, payload, explanation, difficulty, is_exam_pool, status, sort
  ) VALUES (
    v_les,
    'listening',
    'listening_comprehension',
    'فَهْمُ الْمَسْمُوعِ · Знакомство: моя страна, язык и работа',
    'تَعَارُفٌ: بَلَدِي وَلُغَتِي وَعَمَلِي',
    'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch2_listening.mp3',
    '{"code":"l1_ch2_listening","title_ar":"تَعَارُفٌ: بَلَدِي وَلُغَتِي وَعَمَلِي","title_ru":"Знакомство: моя страна, язык и работа","title_i18n":{"ru":"Знакомство: моя страна, язык и работа","uz":"Tanishuv: yurtim, tilim va ishim","uz_cyrl":"Танишув: юртим, тилим ва ишим","tt":"Танышу: илем, телем һәм эшем","tg":"Шиносоӣ: кишварам, забонам ва корам"},"mode":"monolog","audio_url":"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch2_listening.mp3","transcript":[{"speaker_ar":"طَارِقٌ","speaker_ru":"Тарик","character_code":"tariq","ar_vocalized":"السَّلَامُ عَلَيْكُمْ! اسْمِي طَارِقٌ، وَأَنَا طَالِبٌ جَدِيدٌ فِي الْمَرْكَزِ. أَنَا مِنْ قَرْيَةٍ جَمِيلَةٍ فِي شَرْقِ الْبَلَدِ، وَأَنَا الْآنَ فِي مَدِينَةٍ كَبِيرَةٍ.","ar_plain":"السلام عليكم! اسمي طارق، وأنا طالب جديد في المركز. أنا من قرية جميلة في شرق البلد، وأنا الآن في مدينة كبيرة.","ru":"Мир вам! Меня зовут Тарик, и я новый ученик в центре. Я из красивой деревни на востоке страны, а сейчас я в большом городе.","tr_i18n":{"ru":"Мир вам! Меня зовут Тарик, и я новый ученик в центре. Я из красивой деревни на востоке страны, а сейчас я в большом городе.","uz":"Assalomu alaykum! Ismim Toriq, markazdagi yangi talabaman. Men yurtning sharqidagi goʻzal qishloqdanman, hozir esa katta shahardaman.","uz_cyrl":"Ассалому алайкум! Исмим Ториқ, марказдаги янги талабаман. Мен юртнинг шарқидаги гўзал қишлоқданман, ҳозир эса катта шаҳардаман.","tt":"Әссәламү галәйкүм! Исемем Тарик, мин үзәктә яңа шәкерт. Мин илнең көнчыгышындагы матур авылдан, ә хәзер зур шәһәрдә.","tg":"Ассалому алайкум! Номи ман Ториқ аст ва ман донишҷӯи нав дар марказам. Ман аз деҳаи зебое дар шарқи кишварам ва ҳоло дар шаҳри калон ҳастам."}},{"speaker_ar":"طَارِقٌ","speaker_ru":"Тарик","character_code":"tariq","ar_vocalized":"لُغَتِي الرُّوسِيَّةُ، وَاللُّغَةُ الْعَرَبِيَّةُ لُغَةٌ جَمِيلَةٌ وَمُفِيدَةٌ جِدًّا.","ar_plain":"لغتي الروسية، واللغة العربية لغة جميلة ومفيدة جدا.","ru":"Мой язык — русский, а арабский язык — очень красивый и полезный язык.","tr_i18n":{"ru":"Мой язык — русский, а арабский язык — очень красивый и полезный язык.","uz":"Tilim rus tili, arab tili esa juda goʻzal va foydali tildir.","uz_cyrl":"Тилим рус тили, араб тили эса жуда гўзал ва фойдали тилдир.","tt":"Телем — рус теле, ә гарәп теле бик матур һәм файдалы тел.","tg":"Забони ман русӣ аст ва забони арабӣ забони бисёр зебо ва муфид аст."}},{"speaker_ar":"طَارِقٌ","speaker_ru":"Тарик","character_code":"tariq","ar_vocalized":"أَنَا مُهَنْدِسٌ مُجْتَهِدٌ، وَصَدِيقِي يُوسُفُ طَبِيبٌ مَاهِرٌ وَأَمِينٌ.","ar_plain":"أنا مهندس مجتهد، وصديقي يوسف طبيب ماهر وأمين.","ru":"Я старательный инженер, а мой друг Юсуф — умелый и надёжный врач.","tr_i18n":{"ru":"Я старательный инженер, а мой друг Юсуф — умелый и надёжный врач.","uz":"Men tirishqoq muhandisman, doʻstim Yusuf esa mohir va ishonchli shifokor.","uz_cyrl":"Мен тиришқоқ муҳандисман, дўстим Юсуф эса моҳир ва ишончли шифокор.","tt":"Мин тырыш инженер, ә дустым Йосыф оста һәм ышанычлы табиб.","tg":"Ман муҳандиси кӯшишманд ҳастам ва дӯстам Юсуф табиби моҳир ва амин аст."}},{"speaker_ar":"طَارِقٌ","speaker_ru":"Тарик","character_code":"tariq","ar_vocalized":"وَأَخِي كَرِيمٌ تَاجِرٌ صَادِقٌ فِي عَمَلِهِ، وَالتَّعَارُفُ بَيْنَ النَّاسِ خَيْرٌ كَثِيرٌ.","ar_plain":"وأخي كريم تاجر صادق في عمله، والتعارف بين الناس خير كثير.","ru":"А мой брат Карим — правдивый торговец в своём деле, и познание людьми друг друга — большое благо.","tr_i18n":{"ru":"А мой брат Карим — правдивый торговец в своём деле, и познание людьми друг друга — большое благо.","uz":"Akam Karim esa oʻz ishida rostgoʻy savdogar, insonlar oʻrtasidagi tanishuv katta yaxshilikdir.","uz_cyrl":"Акам Карим эса ўз ишида ростгўй савдогар, инсонлар ўртасидаги танишув катта яхшиликдир.","tt":"Ә абыем Кәрим үз эшендә гадел сәүдәгәр, кешеләр арасында танышу — зур изгелек.","tg":"Ва бародарам Карим дар кори худ тоҷири ростгӯ аст ва шиносоӣ миёни мардум хайри бузург аст."}}],"questions":[{"id":1,"kind":"mcq","prompt_ar":"مِنْ أَيْنَ طَارِقٌ؟","options_ar":["مِنْ غَرْبِ الْبَلَدِ","مِنْ قَرْيَةٍ فِي شَرْقِ الْبَلَدِ","مِنْ مَدِينَةٍ قَدِيمَةٍ"],"correct_index":1},{"id":2,"kind":"mcq","prompt_ar":"مَا عَمَلُ طَارِقٍ؟","options_ar":["طَبِيبٌ","تَاجِرٌ","مُهَنْدِسٌ"],"correct_index":2},{"id":3,"kind":"tf","prompt_ar":"يُوسُفُ تَاجِرٌ صَادِقٌ.","options_ar":["صَحِيحٌ","خَطَأٌ"],"correct_index":1},{"id":4,"kind":"mcq","prompt_ar":"كَيْفَ اللُّغَةُ الْعَرَبِيَّةُ عِنْدَ طَارِقٍ؟","options_ar":["جَمِيلَةٌ وَمُفِيدَةٌ جِدًّا","بَعِيدَةٌ جِدًّا","قَرْيَةٌ جَمِيلَةٌ"],"correct_index":0}]}'::jsonb,
    NULL,
    1,
    false,
    'published',
    99
  );

  UPDATE public.lessons
  SET content_version = coalesce(content_version, 1) + 1
  WHERE id = v_les;

  -- l1_ch3_listening: Module 1.1, Chapter 3, Lesson 4
  SELECT id INTO v_mod FROM public.modules WHERE level_id = v_l1 AND number = 1;
  SELECT id INTO v_ch FROM public.chapters WHERE module_id = v_mod AND number = 3;
  SELECT id INTO v_les FROM public.lessons WHERE chapter_id = v_ch AND number = 4;
  IF v_les IS NULL THEN
    RAISE EXCEPTION 'Target lesson not found for l1_ch3_listening';
  END IF;

  DELETE FROM public.exercises
  WHERE lesson_id = v_les AND type = 'listening_comprehension';

  INSERT INTO public.exercises (
    lesson_id, skill, type, prompt_ru, prompt_ar, audio_url, payload, explanation, difficulty, is_exam_pool, status, sort
  ) VALUES (
    v_les,
    'listening',
    'listening_comprehension',
    'فَهْمُ الْمَسْمُوعِ · В учебном классе и библиотеке',
    'فِي الْفَصْلِ الدِّرَاسِيِّ وَالْمَكْتَبَةِ',
    'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch3_listening.mp3',
    '{"code":"l1_ch3_listening","title_ar":"فِي الْفَصْلِ الدِّرَاسِيِّ وَالْمَكْتَبَةِ","title_ru":"В учебном классе и библиотеке","title_i18n":{"ru":"В учебном классе и библиотеке","uz":"Oʻquv sinfi va kutubxonada","uz_cyrl":"Ўқув синфи ва кутубхонада","tt":"Уку сыйныфында һәм китапханәдә","tg":"Дар синфхона ва китобхона"},"mode":"dialog","audio_url":"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch3_listening.mp3","transcript":[{"speaker_ar":"بِلَالٌ","speaker_ru":"Биляль","character_code":"yasir","ar_vocalized":"السَّلَامُ عَلَيْكُمْ يَا حَمْزَةُ! كَيْفَ حَالُكَ الْيَوْمَ؟ أَيْنَ الْمُعْجَمُ الْعَرَبِيُّ الْجَدِيدُ؟","ar_plain":"السلام عليكم يا حمزة! كيف حالك اليوم؟ أين المعجم العربي الجديد؟","ru":"Мир тебе, Хамза! Как твои дела сегодня? Где новый арабский словарь?","tr_i18n":{"ru":"Мир тебе, Хамза! Как твои дела сегодня? Где новый арабский словарь?","uz":"Assalomu alaykum, Hamza! Bugun ahvolingiz qanday? Yangi arabcha lugʻat qayerda?","uz_cyrl":"Ассалому алайкум, Ҳамза! Бугун аҳволингиз қандай? Янги арабча луғат қаерда?","tt":"Әссәламү галәйкүм, Хәмзә! Бүген хәлләрең ничек? Яңа гарәп сүзлеге кайда?","tg":"Ассалому алайкум, Ҳамза! Имрӯз ҳолат чӣ тавр аст? Луғати нави арабӣ дар куҷост?"}},{"speaker_ar":"حَمْزَةُ","speaker_ru":"Хамза","character_code":"mansur","ar_vocalized":"وَعَلَيْكُمُ السَّلَامُ! بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ! الْمُعْجَمُ عَلَى الْمَكْتَبِ بِجَانِبِ الدَّفْتَرِ.","ar_plain":"وعليكم السلام! بخير، والحمد لله! المعجم على المكتب بجانب الدفتر.","ru":"И тебе мир! Хорошо, хвала Аллаху! Словарь на столе рядом с тетрадью.","tr_i18n":{"ru":"И тебе мир! Хорошо, хвала Аллаху! Словарь на столе рядом с тетрадью.","uz":"Va alaykum assalom! Yaxshi, alhamdulillah! Lugʻat stolda, daftarning yonida.","uz_cyrl":"Ва алайкум ассалом! Яхши, алҳамдулиллаҳ! Луғат столда, дафтарнинг ёнида.","tt":"Вә галәйкүм әссәлам! Яхшы, әлхәмдүлилләһ! Сүзлек өстәлдә, дәфтәр янында.","tg":"Ва алайкум ассалом! Хуб, алҳамдулиллоҳ! Луғат дар рӯи миз дар паҳлӯи дафтар аст."}},{"speaker_ar":"بِلَالٌ","speaker_ru":"Биляль","character_code":"yasir","ar_vocalized":"شُكْرًا يَا صَدِيقِي! وَلِمَنْ هٰذِهِ الْحَقِيبَةُ الْجَدِيدَةُ تَحْتَ الْكُرْسِيِّ؟","ar_plain":"شكرا يا صديقي! ولمن هذه الحقيبة الجديدة تحت الكرسي؟","ru":"Спасибо, мой друг! А чья эта новая сумка под стулом?","tr_i18n":{"ru":"Спасибо, мой друг! А чья эта новая сумка под стулом?","uz":"Rahmat, doʻstim! Stul ostidagi bu yangi sumka kimniki?","uz_cyrl":"Раҳмат, дўстим! Стул остидаги бу янги сумка кимники?","tt":"Рәхмәт, дустым! Ә урындык астындагы бу яңа сумка кемнеке?","tg":"Ташаккур, дӯстам! Ва ин ҷузвдони нав дар зери курсӣ аз они кист?"}},{"speaker_ar":"حَمْزَةُ","speaker_ru":"Хамза","character_code":"mansur","ar_vocalized":"هٰذِهِ حَقِيبَةُ أُسْتَاذِ الْفَصْلِ، وَمِفْتَاحُ الْمَكْتَبَةِ أَمَامَ السَّبُّورَةِ.","ar_plain":"هذه حقيبة أستاذ الفصل، ومفتاح المكتبة أمام السبورة.","ru":"Это сумка преподавателя класса, а ключ от библиотеки перед доской.","tr_i18n":{"ru":"Это сумка преподавателя класса, а ключ от библиотеки перед доской.","uz":"Bu sinf ustozining sumkasi, kutubxona kaliti esa doska oldida.","uz_cyrl":"Бу синф устозининг сумкаси, кутубхона калити эса доска олдида.","tt":"Бу сыйныф остазының сумкасы, ә китапханә ачкычы такта алдында.","tg":"Ин ҷузвдони устоди синф аст ва калиди китобхона дар пеши тахта аст."}},{"speaker_ar":"بِلَالٌ","speaker_ru":"Биляль","character_code":"yasir","ar_vocalized":"هَلِ الْمَكْتَبَةُ قَرِيبَةٌ مِنْ هُنَا؟","ar_plain":"هل المكتبة قريبة من هنا؟","ru":"Библиотека близко отсюда?","tr_i18n":{"ru":"Библиотека близко отсюда?","uz":"Kutubxona bu yerdan yaqinmi?","uz_cyrl":"Кутубхона бу ердан яқинми?","tt":"Китапханә моннан якынмы?","tg":"Оё китобхона ба ин ҷо наздик аст?"}},{"speaker_ar":"حَمْزَةُ","speaker_ru":"Хамза","character_code":"mansur","ar_vocalized":"نَعَمْ، هِيَ قَرِيبَةٌ وَنَظِيفَةٌ، وَبَابُ الْقَاعَةِ مَفْتُوحٌ، وَالدَّرْسُ وَاضِحٌ وَمُهِمٌّ.","ar_plain":"نعم، هي قريبة ونظيفة، وباب القاعة مفتوح، والدرس واضح ومهم.","ru":"Да, она близко и чистая, дверь зала открыта, а урок ясный и важный.","tr_i18n":{"ru":"Да, она близко и чистая, дверь зала открыта, а урок ясный и важный.","uz":"Ha, u yaqin va ozoda, zal eshigi ochiq, dars esa aniq va muhim.","uz_cyrl":"Ҳа, у яқин ва озода, зал эшиги очиқ, дарс эса аниқ ва муҳим.","tt":"Әйе, ул якын һәм чиста, зал ишеге ачык, ә дәрес ачык һәм мөһим.","tg":"Бале, он наздик ва тоза аст, дари толор кушода аст ва дарс равшану муҳим аст."}}],"questions":[{"id":1,"kind":"mcq","prompt_ar":"أَيْنَ الْمُعْجَمُ الْعَرَبِيُّ؟","options_ar":["تَحْتَ الْكُرْسِيِّ","عَلَى الْمَكْتَبِ بِجَانِبِ الدَّفْتَرِ","أَمَامَ السَّبُّورَةِ"],"correct_index":1},{"id":2,"kind":"mcq","prompt_ar":"لِمَنِ الْحَقِيبَةُ الْجَدِيدَةُ؟","options_ar":["لِبِلَالٍ","لِحَمْزَةَ","لِأُسْتَاذِ الْفَصْلِ"],"correct_index":2},{"id":3,"kind":"tf","prompt_ar":"مِفْتَاحُ الْمَكْتَبَةِ خَلْفَ النَّافِذَةِ.","options_ar":["صَحِيحٌ","خَطَأٌ"],"correct_index":1},{"id":4,"kind":"mcq","prompt_ar":"كَيْفَ بَابُ الْقَاعَةِ الْآنَ؟","options_ar":["مُغْلَقٌ","مَفْتُوحٌ","بَعِيدٌ"],"correct_index":1}]}'::jsonb,
    NULL,
    1,
    false,
    'published',
    99
  );

  UPDATE public.lessons
  SET content_version = coalesce(content_version, 1) + 1
  WHERE id = v_les;

  -- l1_ch4_listening: Module 1.2, Chapter 1, Lesson 4
  SELECT id INTO v_mod FROM public.modules WHERE level_id = v_l1 AND number = 2;
  SELECT id INTO v_ch FROM public.chapters WHERE module_id = v_mod AND number = 1;
  SELECT id INTO v_les FROM public.lessons WHERE chapter_id = v_ch AND number = 4;
  IF v_les IS NULL THEN
    RAISE EXCEPTION 'Target lesson not found for l1_ch4_listening';
  END IF;

  DELETE FROM public.exercises
  WHERE lesson_id = v_les AND type = 'listening_comprehension';

  INSERT INTO public.exercises (
    lesson_id, skill, type, prompt_ru, prompt_ar, audio_url, payload, explanation, difficulty, is_exam_pool, status, sort
  ) VALUES (
    v_les,
    'listening',
    'listening_comprehension',
    'فَهْمُ الْمَسْمُوعِ · Наш тихий дом в районе',
    'بَيْتُنَا الْهَادِئُ فِي الْحَيِّ',
    'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch4_listening.mp3',
    '{"code":"l1_ch4_listening","title_ar":"بَيْتُنَا الْهَادِئُ فِي الْحَيِّ","title_ru":"Наш тихий дом в районе","title_i18n":{"ru":"Наш тихий дом в районе","uz":"Mahalladagi tinch uyimiz","uz_cyrl":"Маҳалладаги тинч уйимиз","tt":"Мәхәлләдәге тыныч өебез","tg":"Хонаи ороми мо дар маҳалла"},"mode":"monolog","audio_url":"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch4_listening.mp3","transcript":[{"speaker_ar":"خَالِدٌ","speaker_ru":"Халид","character_code":"mansur","ar_vocalized":"السَّلَامُ عَلَيْكُمْ! أَنَا خَالِدٌ، مُهَنْدِسٌ فِي هٰذِهِ الْمَدِينَةِ. هٰذَا بَيْتِي الْجَدِيدُ، وَشَقَّتِي فِي الطَّابِقِ الثَّانِي. الْبَيْتُ هَادِئٌ وَمُرِيحٌ جِدًّا.","ar_plain":"السلام عليكم! أنا خالد، مهندس في هذه المدينة. هذا بيتي الجديد، وشقتي في الطابق الثاني. البيت هادئ ومريح جدا.","ru":"Мир вам! Я Халид, инженер в этом городе. Это мой новый дом, а моя квартира на втором этаже. Дом очень тихий и уютный.","tr_i18n":{"ru":"Мир вам! Я Халид, инженер в этом городе. Это мой новый дом, а моя квартира на втором этаже. Дом очень тихий и уютный.","uz":"Assalomu alaykum! Men Xolidman, shu shaharda muhandisman. Bu mening yangi uyim, xonadonim ikkinchi qavatda. Uy juda tinch va shinam.","uz_cyrl":"Ассалому алайкум! Мен Холидман, шу шаҳарда муҳандисман. Бу менинг янги уйим, хонадоним иккинчи қаватда. Уй жуда тинч ва шинам.","tt":"Әссәламү галәйкүм! Мин Халид, бу шәһәрдә инженер. Бу минем яңа өем, фатирым икенче катта. Өй бик тыныч һәм уңайлы.","tg":"Ассалому алайкум! Ман Холид ҳастам, муҳандис дар ин шаҳр. Ин хонаи нави ман аст ва манзилам дар ошёнаи дуюм аст. Хона бисёр ором ва бароҳат аст."}},{"speaker_ar":"خَالِدٌ","speaker_ru":"Халид","character_code":"mansur","ar_vocalized":"عِنْدِي غُرْفَةٌ وَاسِعَةٌ وَمُرَتَّبَةٌ، وَمَطْبَخٌ نَظِيفٌ، وَفِنَاءٌ جَمِيلٌ.","ar_plain":"عندي غرفة واسعة ومرتبة، ومطبخ نظيف، وفناء جميل.","ru":"У меня просторная и аккуратная комната, чистая кухня и красивый двор.","tr_i18n":{"ru":"У меня просторная и аккуратная комната, чистая кухня и красивый двор.","uz":"Mening keng va tartibli xonam, ozoda oshxonam va goʻzal hovlim bor.","uz_cyrl":"Менинг кенг ва тартибли хонам, озода ошхонам ва гўзал ҳовлим бор.","tt":"Минем иркен һәм тәртипле бүлмәм, чиста аш бүлмәм һәм матур ишегалдым бар.","tg":"Ман ҳуҷраи васеъ ва ботартиб, ошхонаи тоза ва ҳавлии зебо дорам."}},{"speaker_ar":"خَالِدٌ","speaker_ru":"Халид","character_code":"mansur","ar_vocalized":"فِي الْغُرْفَةِ سَرِيرٌ، وَخِزَانَةٌ كَبِيرَةٌ، وَسَجَّادَةٌ نَظِيفَةٌ، وَمِصْبَاحٌ جَدِيدٌ، وَسَاعَةٌ بِجَانِبِ الْمِرْآةِ، وَعَلَى الْمَكْتَبِ مُعْجَمٌ عَرَبِيٌّ وَدَفْتَرٌ.","ar_plain":"في الغرفة سرير، وخزانة كبيرة، وسجادة نظيفة، ومصباح جديد، وساعة بجانب المرآة، وعلى المكتب معجم عربي ودفتر.","ru":"В комнате кровать, большой шкаф, чистый ковёр, новый светильник, часы рядом с зеркалом, а на столе арабский словарь и тетрадь.","tr_i18n":{"ru":"В комнате кровать, большой шкаф, чистый ковёр, новый светильник, часы рядом с зеркалом, а на столе арабский словарь и тетрадь.","uz":"Xonada karavot, katta javon, ozoda gilam, yangi chiroq, oyna yonida soat, stolda esa arabcha lugʻat va daftar bor.","uz_cyrl":"Хонада каравот, катта жавон, озода гилам, янги чироқ, ойна ёнида соат, столда эса арабча луғат ва дафтар бор.","tt":"Бүлмәдә карават, зур шкаф, чиста келәм, яңа лампа, көзге янында сәгать, ә өстәлдә гарәп сүзлеге һәм дәфтәр бар.","tg":"Дар ҳуҷра кат, ҷевони калон, қолини тоза, чароғи нав, соат дар паҳлӯи оина ва дар рӯи миз луғати арабӣ ва дафтар ҳаст."}},{"speaker_ar":"خَالِدٌ","speaker_ru":"Халид","character_code":"mansur","ar_vocalized":"ذٰلِكَ الشَّارِعُ طَوِيلٌ وَنَظِيفٌ، وَتِلْكَ حَدِيقَةٌ قَرِيبَةٌ فِيهَا أَشْجَارٌ عَالِيَةٌ، وَجَارُنَا رَجُلٌ كَرِيمٌ.","ar_plain":"ذلك الشارع طويل ونظيف، وتلك حديقة قريبة فيها أشجار عالية، وجارنا رجل كريم.","ru":"Та улица длинная и чистая, а вон там близкий сад с высокими деревьями, и наш сосед — благородный человек.","tr_i18n":{"ru":"Та улица длинная и чистая, а вон там близкий сад с высокими деревьями, и наш сосед — благородный человек.","uz":"U koʻcha uzun va ozoda, narigi tomonda esa baland daraxtlari bor yaqin bogʻ bor, qoʻshnimiz olijanob inson.","uz_cyrl":"У кўча узун ва озода, нариги томонда эса баланд дарахтлари бор яқин боғ бор, қўшнимиз олижаноб инсон.","tt":"Теге урам озын һәм чиста, ә тегендә биек агачлы якын бакча бар, күршебез — юмарт кеше.","tg":"Он кӯча дароз ва тоза аст, ва он ҷо боғи наздике бо дарахтони баланд ҳаст, ва ҳамсояи мо марди саховатманд аст."}}],"questions":[{"id":1,"kind":"mcq","prompt_ar":"أَيْنَ شَقَّةُ خَالِدٍ؟","options_ar":["فِي الطَّابِقِ الْأَوَّلِ","فِي الطَّابِقِ الثَّانِي","بَعِيدَةٌ عَنِ الشَّارِعِ"],"correct_index":1},{"id":2,"kind":"mcq","prompt_ar":"أَيْنَ السَّاعَةُ فِي الْغُرْفَةِ؟","options_ar":["تَحْتَ السَّرِيرِ","فِي الْمَطْبَخِ","بِجَانِبِ الْمِرْآةِ"],"correct_index":2},{"id":3,"kind":"tf","prompt_ar":"الْغُرْفَةُ ضَيِّقَةٌ وَقَدِيمَةٌ.","options_ar":["صَحِيحٌ","خَطَأٌ"],"correct_index":1},{"id":4,"kind":"mcq","prompt_ar":"مَا فِي الْحَدِيقَةِ الْقَرِيبَةِ؟","options_ar":["أَشْجَارٌ عَالِيَةٌ","مَطْبَخٌ وَاسِعٌ","سُلَّمٌ طَوِيلٌ"],"correct_index":0}]}'::jsonb,
    NULL,
    1,
    false,
    'published',
    99
  );

  UPDATE public.lessons
  SET content_version = coalesce(content_version, 1) + 1
  WHERE id = v_les;

  -- l1_ch5_listening: Module 1.2, Chapter 2, Lesson 4
  SELECT id INTO v_mod FROM public.modules WHERE level_id = v_l1 AND number = 2;
  SELECT id INTO v_ch FROM public.chapters WHERE module_id = v_mod AND number = 2;
  SELECT id INTO v_les FROM public.lessons WHERE chapter_id = v_ch AND number = 4;
  IF v_les IS NULL THEN
    RAISE EXCEPTION 'Target lesson not found for l1_ch5_listening';
  END IF;

  DELETE FROM public.exercises
  WHERE lesson_id = v_les AND type = 'listening_comprehension';

  INSERT INTO public.exercises (
    lesson_id, skill, type, prompt_ru, prompt_ar, audio_url, payload, explanation, difficulty, is_exam_pool, status, sort
  ) VALUES (
    v_les,
    'listening',
    'listening_comprehension',
    'فَهْمُ الْمَسْمُوعِ · Омовение и путь в мечеть',
    'الْوُضُوءُ وَالطَّرِيقُ إِلَى الْمَسْجِدِ',
    'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch5_listening.mp3',
    '{"code":"l1_ch5_listening","title_ar":"الْوُضُوءُ وَالطَّرِيقُ إِلَى الْمَسْجِدِ","title_ru":"Омовение и путь в мечеть","title_i18n":{"ru":"Омовение и путь в мечеть","uz":"Tahorat va masjidga yoʻl","uz_cyrl":"Таҳорат ва масжидга йўл","tt":"Тәһарәт һәм мәчеткә юл","tg":"Таҳорат ва роҳ ба сӯи масҷид"},"mode":"monolog","audio_url":"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch5_listening.mp3","transcript":[{"speaker_ar":"يَاسِرٌ","speaker_ru":"Ясир","character_code":"yasir","ar_vocalized":"مَسْجِدُ حَيِّنَا قَرِيبٌ مِنْ بَيْتِي الْهَادِئِ، وَمِئْذَنَتُهُ عَالِيَةٌ وَجَمِيلَةٌ، وَبِجَانِبِهِ حَدِيقَةٌ نَظِيفَةٌ وَشَارِعٌ طَوِيلٌ.","ar_plain":"مسجد حينا قريب من بيتي الهادئ، ومئذنته عالية وجميلة، وبجانبه حديقة نظيفة وشارع طويل.","ru":"Мечеть нашего района близко от моего тихого дома, её минарет высокий и красивый, а рядом с ней чистый сад и длинная улица.","tr_i18n":{"ru":"Мечеть нашего района близко от моего тихого дома, её минарет высокий и красивый, а рядом с ней чистый сад и длинная улица.","uz":"Mahallamiz masjidi mening tinch uyimga yaqin, uning minorasi baland va goʻzal, yonida esa ozoda bogʻ va uzun koʻcha bor.","uz_cyrl":"Маҳалламиз масжиди менинг тинч уйимга яқин, унинг минораси баланд ва гўзал, ёнида эса озода боғ ва узун кўча бор.","tt":"Мәхәлләбез мәчете минем тыныч өемнән якын, манарасы биек һәм матур, ә янында чиста бакча һәм озын урам бар.","tg":"Масҷиди маҳаллаи мо ба хонаи ороми ман наздик аст, манораи он баланд ва зебост ва дар паҳлӯяш боғи тозаву кӯчаи дароз аст."}},{"speaker_ar":"يَاسِرٌ","speaker_ru":"Ясир","character_code":"yasir","ar_vocalized":"صَبَاحًا، قَبْلَ صَلَاةِ الْفَجْرِ، الْوُضُوءُ بِالْمَاءِ النَّظِيفِ، ثُمَّ الطَّرِيقُ إِلَى الْمَسْجِدِ مُبَكِّرًا مَعَ جَارِنَا الْكَرِيمِ.","ar_plain":"صباحا، قبل صلاة الفجر، الوضوء بالماء النظيف، ثم الطريق إلى المسجد مبكرا مع جارنا الكريم.","ru":"Утром, перед утренней молитвой — омовение чистой водой, затем дорога в мечеть рано вместе с нашим уважаемым соседом.","tr_i18n":{"ru":"Утром, перед утренней молитвой — омовение чистой водой, затем дорога в мечеть рано вместе с нашим уважаемым соседом.","uz":"Ertalab, bomdod namozidan oldin toza suv bilan tahorat, soʻng hurmatli qoʻshnimiz bilan masjidga erta yoʻl.","uz_cyrl":"Эрталаб, бомдод намозидан олдин тоза сув билан таҳорат, сўнг ҳурматли қўшнимиз билан масжидга эрта йўл.","tt":"Иртән, иртәнге намаз алдыннан чиста су белән тәһарәт, аннары хөрмәтле күршебез белән иртәрәк мәчеткә юл.","tg":"Субҳ, пеш аз намози бомдод, таҳорат бо оби тоза, сипас роҳ ба сӯи масҷид барвақт ҳамроҳи ҳамсояи мӯҳтарамамон."}},{"speaker_ar":"يَاسِرٌ","speaker_ru":"Ясир","character_code":"yasir","ar_vocalized":"دَخَلَ يَاسِرٌ الْمَسْجِدَ قَبْلَ الْأَذَانِ. الصَّفُّ الْأَوَّلُ مُرَتَّبٌ، وَالْإِمَامُ أَمَامَ الْمِحْرَابِ، وَالْمِنْبَرُ نَظِيفٌ.","ar_plain":"دخل ياسر المسجد قبل الأذان. الصف الأول مرتب، والإمام أمام المحراب، والمنبر نظيف.","ru":"Ясир вошёл в мечеть до азана. Первый ряд ровный, имам перед михрабом, а минбар чистый.","tr_i18n":{"ru":"Ясир вошёл в мечеть до азана. Первый ряд ровный, имам перед михрабом, а минбар чистый.","uz":"Yosir azondan oldin masjidga kirdi. Birinchi saf tekis, imom mehrob oldida, minbar esa ozoda.","uz_cyrl":"Ёсир азондан олдин масжидга кирди. Биринчи саф текис, имом меҳроб олдида, минбар эса озода.","tt":"Ясир азанга кадәр мәчеткә керде. Беренче саф тигез, имам михраб алдында, ә мөнбәр чиста.","tg":"Ёсир пеш аз азон ба масҷид даромад. Сафи аввал баробар аст, имом дар пеши меҳроб ва минбар тоза аст."}},{"speaker_ar":"يَاسِرٌ","speaker_ru":"Ясир","character_code":"yasir","ar_vocalized":"بَعْدَ الصَّلَاةِ خَرَجَ يَاسِرٌ مِنَ الْمَسْجِدِ إِلَى بَيْتِهِ، وَفِي الْمَسَاءِ صَلَاةُ الْمَغْرِبِ وَالْعِشَاءِ فِي وَقْتِهَا، وَالْحَمْدُ لِلَّهِ عَلَى فَضْلِهِ وَرَحْمَتِهِ.","ar_plain":"بعد الصلاة خرج ياسر من المسجد إلى بيته، وفي المساء صلاة المغرب والعشاء في وقتها، والحمد لله على فضله ورحمته.","ru":"После молитвы Ясир вышел из мечети к себе домой, вечером — молитвы Магриб и Иша в своё время, и хвала Аллаху за Его милость и милосердие.","tr_i18n":{"ru":"После молитвы Ясир вышел из мечети к себе домой, вечером — молитвы Магриб и Иша в своё время, и хвала Аллаху за Его милость и милосердие.","uz":"Namozdan soʻng Yosir masjiddan uyiga chiqdi, kechqurun esa shom va xufton namozlari oʻz vaqtida, Allohning fazli va rahmati uchun hamd boʻlsin.","uz_cyrl":"Намоздан сўнг Ёсир масжиддан уйига чиқди, кечқурун эса шом ва хуфтон намозлари ўз вақтида, Аллоҳнинг фазли ва раҳмати учун ҳамд бўлсин.","tt":"Намаздан соң Ясир мәчеттән өенә чыкты, ә кичен ахшам һәм ястү намазлары үз вакытында, Аллаһка фазлы һәм рәхмәте өчен мактау булсын.","tg":"Пас аз намоз Ёсир аз масҷид ба хонааш баромад, бегоҳӣ намози шом ва хуфтан дар вақташ аст ва ситоиш ба Аллоҳ барои фазлу раҳматаш."}}],"questions":[{"id":1,"kind":"mcq","prompt_ar":"مَتَى دَخَلَ يَاسِرٌ الْمَسْجِدَ؟","options_ar":["بَعْدَ صَلَاةِ الظُّهْرِ","قَبْلَ الْأَذَانِ مُبَكِّرًا","لَيْلًا بَعْدَ الْعِشَاءِ"],"correct_index":1},{"id":2,"kind":"mcq","prompt_ar":"أَيْنَ الْإِمَامُ فِي الْمَسْجِدِ؟","options_ar":["خَلْفَ الْبَابِ","أَمَامَ الْمِحْرَابِ","فِي فِنَاءِ الْبَيْتِ"],"correct_index":1},{"id":3,"kind":"tf","prompt_ar":"الْمَسْجِدُ بَعِيدٌ عَنْ بَيْتِ يَاسِرٍ.","options_ar":["صَحِيحٌ","خَطَأٌ"],"correct_index":1},{"id":4,"kind":"mcq","prompt_ar":"مَا الصَّلَوَاتُ فِي الْمَسَاءِ؟","options_ar":["الْفَجْرُ وَالظُّهْرُ","الْعَصْرُ فَقَطْ","الْمَغْرِبُ وَالْعِشَاءُ"],"correct_index":2}]}'::jsonb,
    NULL,
    1,
    false,
    'published',
    99
  );

  UPDATE public.lessons
  SET content_version = coalesce(content_version, 1) + 1
  WHERE id = v_les;

  -- l1_ch6_listening: Module 1.2, Chapter 3, Lesson 4
  SELECT id INTO v_mod FROM public.modules WHERE level_id = v_l1 AND number = 2;
  SELECT id INTO v_ch FROM public.chapters WHERE module_id = v_mod AND number = 3;
  SELECT id INTO v_les FROM public.lessons WHERE chapter_id = v_ch AND number = 4;
  IF v_les IS NULL THEN
    RAISE EXCEPTION 'Target lesson not found for l1_ch6_listening';
  END IF;

  DELETE FROM public.exercises
  WHERE lesson_id = v_les AND type = 'listening_comprehension';

  INSERT INTO public.exercises (
    lesson_id, skill, type, prompt_ru, prompt_ar, audio_url, payload, explanation, difficulty, is_exam_pool, status, sort
  ) VALUES (
    v_les,
    'listening',
    'listening_comprehension',
    'فَهْمُ الْمَسْمُوعِ · Наше расписание на неделю',
    'جَدْوَلُنَا فِي الْأُسْبُوعِ',
    'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch6_listening.mp3',
    '{"code":"l1_ch6_listening","title_ar":"جَدْوَلُنَا فِي الْأُسْبُوعِ","title_ru":"Наше расписание на неделю","title_i18n":{"ru":"Наше расписание на неделю","uz":"Haftalik jadvalimiz","uz_cyrl":"Ҳафталик жадвалимиз","tt":"Атналык расписаниебез","tg":"Ҷадвали ҳафтаинаи мо"},"mode":"dialog","audio_url":"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch6_listening.mp3","transcript":[{"speaker_ar":"يُوسُفُ","speaker_ru":"Юсуф","character_code":"tariq","ar_vocalized":"السَّلَامُ عَلَيْكُمْ يَا زَيْدُ! كَمْ يَوْمًا الدِّرَاسَةُ فِي جَدْوَلِكَ فِي مَرْكَزِ اللُّغَةِ الْعَرَبِيَّةِ؟","ar_plain":"السلام عليكم يا زيد! كم يوما الدراسة في جدولك في مركز اللغة العربية؟","ru":"Мир тебе, Зейд! Сколько дней учёба в твоём расписании в центре арабского языка?","tr_i18n":{"ru":"Мир тебе, Зейд! Сколько дней учёба в твоём расписании в центре арабского языка?","uz":"Assalomu alaykum, Zayd! Arab tili markazidagi jadvalingizda oʻqish necha kun?","uz_cyrl":"Ассалому алайкум, Зайд! Араб тили марказидаги жадвалингизда ўқиш неча кун?","tt":"Әссәламү галәйкүм, Зәйд! Гарәп теле үзәгендәге расписаниеңда уку ничә көн?","tg":"Ассалому алайкум, Зайд! Дар ҷадвали ту дар маркази забони арабӣ таҳсил чанд рӯз аст?"}},{"speaker_ar":"زَيْدٌ","speaker_ru":"Зейд","character_code":"yasir","ar_vocalized":"وَعَلَيْكُمُ السَّلَامُ يَا صَدِيقِي! الدِّرَاسَةُ خَمْسَةُ أَيَّامٍ فِي الْأُسْبُوعِ: مِنَ الِاثْنَيْنِ إِلَى الْجُمُعَةِ، فِي الْقَاعَةِ الْكَبِيرَةِ.","ar_plain":"وعليكم السلام يا صديقي! الدراسة خمسة أيام في الأسبوع: من الاثنين إلى الجمعة، في القاعة الكبيرة.","ru":"И тебе мир, мой друг! Учёба пять дней в неделю: с понедельника по пятницу, в большом зале.","tr_i18n":{"ru":"И тебе мир, мой друг! Учёба пять дней в неделю: с понедельника по пятницу, в большом зале.","uz":"Va alaykum assalom, doʻstim! Oʻqish haftada besh kun: dushanbadan jumagacha, katta zalda.","uz_cyrl":"Ва алайкум ассалом, дўстим! Ўқиш ҳафтада беш кун: душанбадан жумагача, катта залда.","tt":"Вә галәйкүм әссәлам, дустым! Уку атнага биш көн: дүшәмбедән җомгага кадәр, зур залда.","tg":"Ва алайкум ассалом, дӯстам! Таҳсил дар як ҳафта панҷ рӯз аст: аз душанбе то ҷумъа, дар толори калон."}},{"speaker_ar":"يُوسُفُ","speaker_ru":"Юсуф","character_code":"tariq","ar_vocalized":"وَمَتَى الْعُطْلَةُ؟","ar_plain":"ومتى العطلة؟","ru":"А когда выходной?","tr_i18n":{"ru":"А когда выходной?","uz":"Dam olish kuni qachon?","uz_cyrl":"Дам олиш куни қачон?","tt":"Ә ял көннәре кайчан?","tg":"Ва рӯзи истироҳат кай аст?"}},{"speaker_ar":"زَيْدٌ","speaker_ru":"Зейд","character_code":"yasir","ar_vocalized":"الْعُطْلَةُ يَوْمَانِ فَقَطْ: السَّبْتُ وَالْأَحَدُ، وَفِيهَا رَاحَةٌ وَذِكْرٌ وَزِيَارَةُ الْمَكْتَبَةِ الْقَرِيبَةِ فِي حَيِّنَا.","ar_plain":"العطلة يومان فقط: السبت والأحد، وفيها راحة وذكر وزيارة المكتبة القريبة في حينا.","ru":"Выходных только два дня: суббота и воскресенье, и в них отдых, поминание Аллаха и посещение близкой библиотеки в нашем районе.","tr_i18n":{"ru":"Выходных только два дня: суббота и воскресенье, и в них отдых, поминание Аллаха и посещение близкой библиотеки в нашем районе.","uz":"Dam olish faqat ikki kun: shanba va yakshanba, ularda dam olish, zikr va mahallamizdagi yaqin kutubxonaga borish bor.","uz_cyrl":"Дам олиш фақат икки кун: шанба ва якшанба, уларда дам олиш, зикр ва маҳалламиздаги яқин кутубхонага бориш бор.","tt":"Ял бары тик ике көн: шимбә һәм якшәмбе, анда ял, зикер һәм мәхәлләбездәге якын китапханәгә бару.","tg":"Истироҳат танҳо ду рӯз аст: шанбе ва якшанбе, дар онҳо истироҳат, зикр ва рафтан ба китобхонаи наздики маҳаллаамон."}},{"speaker_ar":"يُوسُفُ","speaker_ru":"Юсуф","character_code":"tariq","ar_vocalized":"وَكَمْ دَرْسًا عِنْدَكَ يَوْمَ الْأَرْبِعَاءِ؟","ar_plain":"وكم درسا عندك يوم الأربعاء؟","ru":"А сколько уроков у тебя в среду?","tr_i18n":{"ru":"А сколько уроков у тебя в среду?","uz":"Chorshanba kuni nechta darsingiz bor?","uz_cyrl":"Чоршанба куни нечта дарсингиз бор?","tt":"Ә чәршәмбе көнне ничә дәресең бар?","tg":"Ва рӯзи чоршанбе чанд дарс дорӣ?"}},{"speaker_ar":"زَيْدٌ","speaker_ru":"Зейд","character_code":"yasir","ar_vocalized":"عِنْدِي دَرْسَانِ صَبَاحًا قَبْلَ الظُّهْرِ، وَفِي كُلِّ دَرْسٍ مِثَالَانِ وَثَلَاثُ كَلِمَاتٍ جَدِيدَةٍ. الصِّحَّةُ وَالْفَرَاغُ نِعْمَتَانِ عَظِيمَتَانِ!","ar_plain":"عندي درسان صباحا قبل الظهر، وفي كل درس مثالان وثلاث كلمات جديدة. الصحة والفراغ نعمتان عظيمتان!","ru":"У меня два урока утром до полудня, и в каждом уроке два примера и три новых слова. Здоровье и свободное время — две великие милости!","tr_i18n":{"ru":"У меня два урока утром до полудня, и в каждом уроке два примера и три новых слова. Здоровье и свободное время — две великие милости!","uz":"Ertalab peshindan oldin ikkita darsim bor, har darsda ikkita misol va uchta yangi soʻz. Sogʻliq va boʻsh vaqt — ikki ulugʻ neʼmatdir!","uz_cyrl":"Эрталаб пешиндан олдин иккита дарсим бор, ҳар дарсда иккита мисол ва учта янги сўз. Соғлиқ ва бўш вақт — икки улуғ неъматдир!","tt":"Иртән өйләгә кадәр ике дәресем бар, һәр дәрестә ике мисал һәм өч яңа сүз. Сәламәтлек һәм буш вакыт — ике зур нигъмәт!","tg":"Субҳ пеш аз пешин ду дарс дорам ва дар ҳар дарс ду мисол ва се калимаи нав. Саломатӣ ва вақти холӣ ду неъмати бузурганд!"}}],"questions":[{"id":1,"kind":"mcq","prompt_ar":"كَمْ يَوْمًا الدِّرَاسَةُ فِي جَدْوَلِ زَيْدٍ؟","options_ar":["ثَلَاثَةُ أَيَّامٍ","خَمْسَةُ أَيَّامٍ","سَبْعَةُ أَيَّامٍ"],"correct_index":1},{"id":2,"kind":"mcq","prompt_ar":"مَتَى الْعُطْلَةُ عِنْدَ زَيْدٍ؟","options_ar":["الْخَمِيسُ وَالْجُمُعَةُ","الِاثْنَيْنِ وَالثُّلَاثَاءُ","السَّبْتُ وَالْأَحَدُ"],"correct_index":2},{"id":3,"kind":"tf","prompt_ar":"عِنْدَ زَيْدٍ أَرْبَعَةُ دُرُوسٍ يَوْمَ الْأَرْبِعَاءِ.","options_ar":["صَحِيحٌ","خَطَأٌ"],"correct_index":1},{"id":4,"kind":"mcq","prompt_ar":"مَا النِّعْمَتَانِ الْعَظِيمَتَانِ فِي كَلَامِ زَيْدٍ؟","options_ar":["الصِّحَّةُ وَالْفَرَاغُ","الْكِتَابُ وَالْقَلَمُ","السَّبْتُ وَالْأَحَدُ"],"correct_index":0}]}'::jsonb,
    NULL,
    1,
    false,
    'published',
    99
  );

  UPDATE public.lessons
  SET content_version = coalesce(content_version, 1) + 1
  WHERE id = v_les;

  -- l1_ch7_listening: Module 1.3, Chapter 1, Lesson 4
  SELECT id INTO v_mod FROM public.modules WHERE level_id = v_l1 AND number = 3;
  SELECT id INTO v_ch FROM public.chapters WHERE module_id = v_mod AND number = 1;
  SELECT id INTO v_les FROM public.lessons WHERE chapter_id = v_ch AND number = 4;
  IF v_les IS NULL THEN
    RAISE EXCEPTION 'Target lesson not found for l1_ch7_listening';
  END IF;

  DELETE FROM public.exercises
  WHERE lesson_id = v_les AND type = 'listening_comprehension';

  INSERT INTO public.exercises (
    lesson_id, skill, type, prompt_ru, prompt_ar, audio_url, payload, explanation, difficulty, is_exam_pool, status, sort
  ) VALUES (
    v_les,
    'listening',
    'listening_comprehension',
    'فَهْمُ الْمَسْمُوعِ · Наша счастливая семья и посещение родственников',
    'أُسْرَتُنَا السَّعِيدَةُ وَزِيَارَةُ الْأَقَارِبِ',
    'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch7_listening.mp3',
    '{"code":"l1_ch7_listening","title_ar":"أُسْرَتُنَا السَّعِيدَةُ وَزِيَارَةُ الْأَقَارِبِ","title_ru":"Наша счастливая семья и посещение родственников","title_i18n":{"ru":"Наша счастливая семья и посещение родственников","uz":"Baxtli oilamiz va qarindoshlarni ziyorat qilish","uz_cyrl":"Бахтли оиламиз ва қариндошларни зиёрат қилиш","tt":"Бәхетле гаиләбез һәм туганнарны зыярәт итү","tg":"Оилаи хушбахти мо ва зиёрати хешовандон"},"mode":"monolog","audio_url":"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch7_listening.mp3","transcript":[{"speaker_ar":"مَرْيَمُ","speaker_ru":"Марьям","character_code":"maryam","ar_vocalized":"السَّلَامُ عَلَيْكُمْ! أَنَا مَرْيَمُ، طَالِبَةٌ مُجْتَهِدَةٌ فِي الْمَدْرَسَةِ. أُسْرَتُنَا سَعِيدَةٌ وَفِيهَا مَحَبَّةٌ وَبَرَكَةٌ، وَبَيْتُنَا وَاسِعٌ وَنَظِيفٌ وَبِجَانِبِهِ حَدِيقَةٌ جَمِيلَةٌ.","ar_plain":"السلام عليكم! أنا مريم، طالبة مجتهدة في المدرسة. أسرتنا سعيدة وفيها محبة وبركة، وبيتنا واسع ونظيف وبجانبه حديقة جميلة.","ru":"Мир вам! Я Марьям, старательная ученица в школе. Наша семья счастливая, в ней любовь и благодать, а наш дом просторный и чистый, и рядом с ним красивый сад.","tr_i18n":{"ru":"Мир вам! Я Марьям, старательная ученица в школе. Наша семья счастливая, в ней любовь и благодать, а наш дом просторный и чистый, и рядом с ним красивый сад.","uz":"Assalomu alaykum! Men Maryamman, maktabda tirishqoq oʻquvchiman. Oilamiz baxtli, unda mehr va baraka bor, uyimiz keng va ozoda, yonida esa goʻzal bogʻ bor.","uz_cyrl":"Ассалому алайкум! Мен Марямман, мактабда тиришқоқ ўқувчиман. Оиламиз бахтли, унда меҳр ва барака бор, уйимиз кенг ва озода, ёнида эса гўзал боғ бор.","tt":"Әссәламү галәйкүм! Мин Мәрьям, мәктәптә тырыш укучы. Гаиләбез бәхетле, анда мәхәббәт һәм бәрәкәт бар, өебез иркен һәм чиста, ә янында матур бакча.","tg":"Ассалому алайкум! Ман Марям ҳастам, хонандаи кӯшишманд дар мактаб. Оилаи мо хушбахт аст, дар он муҳаббату баракат ҳаст, хонаамон васеъу тоза ва дар паҳлӯяш боғи зебост."}},{"speaker_ar":"مَرْيَمُ","speaker_ru":"Марьям","character_code":"maryam","ar_vocalized":"وَالِدِي مُعَلِّمٌ صَادِقٌ، وَوَالِدَتِي طَبِيبَةٌ رَحِيمَةٌ. نَحْنُ إِخْوَةٌ وَأَخَوَاتٌ: لِي أَخَوَانِ نَشِيطَانِ وَأُخْتٌ صَغِيرَةٌ.","ar_plain":"والدي معلم صادق، ووالدتي طبيبة رحيمة. نحن إخوة وأخوات: لي أخوان نشيطان وأخت صغيرة.","ru":"Мой отец — правдивый учитель, а моя мама — милосердный врач. Мы братья и сёстры: у меня два активных брата и младшая сестра.","tr_i18n":{"ru":"Мой отец — правдивый учитель, а моя мама — милосердный врач. Мы братья и сёстры: у меня два активных брата и младшая сестра.","uz":"Otam rostgoʻy muallim, onam esa rahmdil shifokor. Biz aka-uka va opa-singillarmiz: mening ikkita faol akam va kichik singlim bor.","uz_cyrl":"Отам ростгўй муаллим, онам эса раҳмдил шифокор. Биз ака-ука ва опа-сингиллармиз: менинг иккита фаол акам ва кичик синглим бор.","tt":"Әтием — тугры мөгаллим, әнием — мәрхәмәтле табиб. Без туганнар: минем ике актив абыем һәм кечкенә сеңлем бар.","tg":"Падарам муаллими ростгӯ ва модарам табиби меҳрубон аст. Мо бародарону хоҳарон ҳастем: ду бародари фаъол ва як хоҳари хурдӣ дорам."}},{"speaker_ar":"مَرْيَمُ","speaker_ru":"Марьям","character_code":"maryam","ar_vocalized":"جَدُّنَا شَيْخٌ حَنُونٌ وَكَرِيمٌ، وَجَدَّتُنَا طَيِّبَةٌ، وَبَيْتُهُمَا قَرِيبٌ مِنْ بَيْتِنَا فِي نَفْسِ الْحَيِّ، بِجَانِبِ الْمَسْجِدِ الْكَبِيرِ.","ar_plain":"جدنا شيخ حنون وكريم، وجدتنا طيبة، وبيتهما قريب من بيتنا في نفس الحي، بجانب المسجد الكبير.","ru":"Наш дедушка — ласковый и благородный старец, и наша бабушка добрая, а их дом близко от нашего дома в том же районе, рядом с большой мечетью.","tr_i18n":{"ru":"Наш дедушка — ласковый и благородный старец, и наша бабушка добрая, а их дом близко от нашего дома в том же районе, рядом с большой мечетью.","uz":"Bobomiz mehribon va olijanob qariya, buvimiz esa koʻngli ochiq, ularning uyi bizning uyimizga yaqin, shu mahallada, katta masjid yonida.","uz_cyrl":"Бобомиз меҳрибон ва олижаноб қария, бувимиз эса кўнгли очиқ, уларнинг уйи бизнинг уйимизга яқин, шу маҳаллада, катта масжид ёнида.","tt":"Бабабыз — мәрхәмәтле һәм юмарт аксакал, әбиебез ягымлы, аларның өе безнең өйдән якын, шул ук мәхәлләдә, зур мәчет янында.","tg":"Бобоямон пирамарди меҳрубону саховатманд ва бибиямон некхоҳ аст, хонаи онҳо ба хонаи мо дар ҳамон маҳалла, дар паҳлӯи масҷиди калон наздик аст."}},{"speaker_ar":"مَرْيَمُ","speaker_ru":"Марьям","character_code":"maryam","ar_vocalized":"يَوْمَ الْجُمُعَةِ بَعْدَ الصَّلَاةِ عِنْدَنَا زِيَارَةٌ لِلْجَدِّ وَالْجَدَّةِ وَالْعَمِّ وَالْخَالِ مَعًا. بِرُّ الْوَالِدَيْنِ وَالْإِحْسَانُ إِلَى الْأَقَارِبِ سَبَبٌ لِلرِّزْقِ وَالْبَرَكَةِ.","ar_plain":"يوم الجمعة بعد الصلاة عندنا زيارة للجد والجدة والعم والخال معا. بر الوالدين والإحسان إلى الأقارب سبب للرزق والبركة.","ru":"В пятницу после молитвы у нас визит к дедушке, бабушке, дяде по отцу и дяде по матери вместе. Благочестие к родителям и доброта к родственникам — причина удела и благодати.","tr_i18n":{"ru":"В пятницу после молитвы у нас визит к дедушке, бабушке, дяде по отцу и дяде по матери вместе. Благочестие к родителям и доброта к родственникам — причина удела и благодати.","uz":"Juma kuni namozdan keyin birgalikda bobo, buvi, amaki va togʻamizni ziyorat qilamiz. Ota-onaga yaxshilik va qarindoshlarga silai rahm rizq va baraka sababidir.","uz_cyrl":"Жума куни намоздан кейин биргаликда бобо, буви, амаки ва тоғамизни зиёрат қиламиз. Ота-онага яхшилик ва қариндошларга силаи раҳм ризқ ва барака сабабидир.","tt":"Җомга көнне намаздан соң бергәләп бабай, әби, бабакай һәм абзыйларны зыярәт итәбез. Ата-анага изгелек һәм туганнарга игелек — ризык һәм бәрәкәт сәбәбе.","tg":"Рӯзи ҷумъа пас аз намоз ҳамагӣ ба зиёрати бобо, бибӣ, амак ва тағо меравем. Неки ба падару модар ва эҳсон ба хешовандон сабаби ризқу баракат аст."}}],"questions":[{"id":1,"kind":"mcq","prompt_ar":"مَا عَمَلُ وَالِدَةِ مَرْيَمَ؟","options_ar":["مُعَلِّمَةٌ","طَبِيبَةٌ","مُهَنْدِسَةٌ"],"correct_index":1},{"id":2,"kind":"mcq","prompt_ar":"كَمْ أَخًا لِمَرْيَمَ؟","options_ar":["أَخٌ وَاحِدٌ","أَخَوَانِ","ثَلَاثَةُ إِخْوَةٍ"],"correct_index":1},{"id":3,"kind":"tf","prompt_ar":"بَيْتُ الْجَدِّ وَالْجَدَّةِ بَعِيدٌ جِدًّا عَنْ بَيْتِ مَرْيَمَ.","options_ar":["صَحِيحٌ","خَطَأٌ"],"correct_index":1},{"id":4,"kind":"mcq","prompt_ar":"مَتَى زِيَارَةُ الْأَقَارِبِ عِنْدَ أُسْرَةِ مَرْيَمَ؟","options_ar":["يَوْمَ الِاثْنَيْنِ","يَوْمَ الْأَرْبِعَاءِ","يَوْمَ الْجُمُعَةِ"],"correct_index":2}]}'::jsonb,
    NULL,
    1,
    false,
    'published',
    99
  );

  UPDATE public.lessons
  SET content_version = coalesce(content_version, 1) + 1
  WHERE id = v_les;

  -- l1_ch8_listening: Module 1.3, Chapter 2, Lesson 4
  SELECT id INTO v_mod FROM public.modules WHERE level_id = v_l1 AND number = 3;
  SELECT id INTO v_ch FROM public.chapters WHERE module_id = v_mod AND number = 2;
  SELECT id INTO v_les FROM public.lessons WHERE chapter_id = v_ch AND number = 4;
  IF v_les IS NULL THEN
    RAISE EXCEPTION 'Target lesson not found for l1_ch8_listening';
  END IF;

  DELETE FROM public.exercises
  WHERE lesson_id = v_les AND type = 'listening_comprehension';

  INSERT INTO public.exercises (
    lesson_id, skill, type, prompt_ru, prompt_ar, audio_url, payload, explanation, difficulty, is_exam_pool, status, sort
  ) VALUES (
    v_les,
    'listening',
    'listening_comprehension',
    'فَهْمُ الْمَسْمُوعِ · На рынке ради угощения гостя',
    'فِي السُّوقِ لِإِكْرَامِ الضَّيْفِ',
    'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch8_listening.mp3',
    '{"code":"l1_ch8_listening","title_ar":"فِي السُّوقِ لِإِكْرَامِ الضَّيْفِ","title_ru":"На рынке ради угощения гостя","title_i18n":{"ru":"На рынке ради угощения гостя","uz":"Mehmonni kutib olish uchun bozorda","uz_cyrl":"Меҳмонни кутиб олиш учун бозорда","tt":"Кунакны хөрмәтләү өчен базарда","tg":"Дар бозор барои меҳмондорӣ"},"mode":"dialog","audio_url":"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch8_listening.mp3","transcript":[{"speaker_ar":"أَبُو يَاسِرٍ","speaker_ru":"Абу Ясир","character_code":"mansur","ar_vocalized":"السَّلَامُ عَلَيْكُمْ! صَبَاحًا، قَبْلَ الظُّهْرِ، أَنَا فِي السُّوقِ الْقَرِيبِ مِنْ حَيِّنَا. هَلْ عِنْدَكَ تُفَّاحٌ طَازَجٌ وَتَمْرٌ وَعَسَلٌ؟ عِنْدَنَا الْيَوْمَ ضَيْفٌ كَرِيمٌ مَعَ أُسْرَتِهِ عَلَى الْغَدَاءِ فِي بَيْتِنَا.","ar_plain":"السلام عليكم! صباحا، قبل الظهر، أنا في السوق القريب من حينا. هل عندك تفاح طازج وتمر وعسل؟ عندنا اليوم ضيف كريم مع أسرته على الغداء في بيتنا.","ru":"Мир вам! Утром, до полудня, я на рынке рядом с нашим районом. У тебя есть свежие яблоки, финики и мёд? У нас сегодня уважаемый гость со своей семьёй на обед у нас дома.","tr_i18n":{"ru":"Мир вам! Утром, до полудня, я на рынке рядом с нашим районом. У тебя есть свежие яблоки, финики и мёд? У нас сегодня уважаемый гость со своей семьёй на обед у нас дома.","uz":"Assalomu alaykum! Ertalab, peshindan oldin mahallamiz yaqinidagi bozordaman. Sizda yangi olma, xurmo va asal bormi? Bugun uyimizda oilasi bilan aziz mehmon tushlikka keladi.","uz_cyrl":"Ассалому алайкум! Эрталаб, пешиндан олдин маҳалламиз яқинидаги бозордаман. Сизда янги олма, хурмо ва асал борми? Бугун уйимизда оиласи билан азиз меҳмон тушликка келади.","tt":"Әссәламү галәйкүм! Иртән, өйләгә кадәр мәхәлләбез янындагы базарда мин. Синдә яңа алма, хөрмә һәм бал бармы? Бүген өебездә гаиләсе белән хөрмәтле кунак төшке ашка килә.","tg":"Ассалому алайкум! Субҳ, пеш аз пешин, ман дар бозори наздики маҳаллаамон ҳастам. Оё ту себи тару тоза, хурмо ва асал дорӣ? Имрӯз дар хонаи мо меҳмони азиз бо оилааш ба хӯроки нисфирӯзӣ меояд."}},{"speaker_ar":"الْبَائِعُ","speaker_ru":"Продавец","character_code":"tariq","ar_vocalized":"وَعَلَيْكُمُ السَّلَامُ! نَعَمْ، هٰذَا تُفَّاحٌ طَازَجٌ، وَهٰذَا تَمْرٌ جَيِّدٌ، وَعَسَلٌ حَلَالٌ، وَزَيْتُونٌ وَخُبْزٌ وَلَبَنٌ.","ar_plain":"وعليكم السلام! نعم، هذا تفاح طازج، وهذا تمر جيد، وعسل حلال، وزيتون وخبز ولبن.","ru":"И вам мир! Да, вот свежие яблоки, хорошие финики, халяльный мёд, оливки, хлеб и молоко.","tr_i18n":{"ru":"И вам мир! Да, вот свежие яблоки, хорошие финики, халяльный мёд, оливки, хлеб и молоко.","uz":"Va alaykum assalom! Ha, mana yangi olma, yaxshi xurmo, halol asal, zaytun, non va sut.","uz_cyrl":"Ва алайкум ассалом! Ҳа, мана янги олма, яхши хурмо, ҳалол асал, зайтун, нон ва сут.","tt":"Вә галәйкүм әссәлам! Әйе, менә яңа алма, яхшы хөрмә, хәләл бал, зәйтүн, икмәк һәм сөт.","tg":"Ва алайкум ассалом! Бале, инак себи тоза, хурмои хуб, асали ҳалол, зайтун, нон ва шир."}},{"speaker_ar":"أَبُو يَاسِرٍ","speaker_ru":"Абу Ясир","character_code":"mansur","ar_vocalized":"بِكَمْ هٰذَا التُّفَّاحُ مِنْ فَضْلِكَ؟","ar_plain":"بكم هذا التفاح من فضلك؟","ru":"Сколько стоят эти яблоки, пожалуйста?","tr_i18n":{"ru":"Сколько стоят эти яблоки, пожалуйста?","uz":"Iltimos, bu olma qancha turadi?","uz_cyrl":"Илтимос, бу олма қанча туради?","tt":"Зинһар, бу алма күпме тора?","tg":"Лутфан, ин себ чанд пул аст?"}},{"speaker_ar":"الْبَائِعُ","speaker_ru":"Продавец","character_code":"tariq","ar_vocalized":"السِّعْرُ رَخِيصٌ، لَيْسَ غَالِيًا: خَمْسَةُ دَنَانِيرَ فَقَطْ، وَالشَّايُ وَالْأَرُزُّ هُنَا بِجَانِبِ الزَّيْتِ.","ar_plain":"السعر رخيص، ليس غاليا: خمسة دنانير فقط، والشاي والأرز هنا بجانب الزيت.","ru":"Цена дешёвая, не дорого: всего пять динаров, а чай и рис здесь рядом с маслом.","tr_i18n":{"ru":"Цена дешёвая, не дорого: всего пять динаров, а чай и рис здесь рядом с маслом.","uz":"Narxi arzon, qimmat emas: bor-yoʻgʻi besh dinor, choy va guruch esa shu yerda, yogʻ yonida.","uz_cyrl":"Нархи арзон, қиммат эмас: бор-йўғи беш динор, чой ва гуруч эса шу ерда, ёғ ёнида.","tt":"Бәясе арзан, кыйммәт түгел: нибары биш динар, ә чәй белән дөге монда, май янында.","tg":"Нархаш арзон аст, гарон нест: танҳо панҷ динор, ва чойу биринҷ ин ҷо дар паҳлӯи равған аст."}},{"speaker_ar":"أَبُو يَاسِرٍ","speaker_ru":"Абу Ясир","character_code":"mansur","ar_vocalized":"أَنْتَ بَائِعٌ أَمِينٌ وَصَادِقٌ، وَمَائِدَتُنَا جَاهِزَةٌ لِلضَّيْفِ. تَفَضَّلْ، وَجَزَاكَ اللَّهُ خَيْرًا!","ar_plain":"أنت بائع أمين وصادق، ومائدتنا جاهزة للضيف. تفضل، وجزاك الله خيرا!","ru":"Ты надёжный и правдивый продавец, и наш стол готов для гостя. Возьми, и да воздаст тебе Аллах благом!","tr_i18n":{"ru":"Ты надёжный и правдивый продавец, и наш стол готов для гостя. Возьми, и да воздаст тебе Аллах благом!","uz":"Siz ishonchli va rostgoʻy sotuvchisiz, dasturxonimiz mehmon uchun tayyor. Marhamat, Alloh sizni yaxshilik bilan mukofotlasin!","uz_cyrl":"Сиз ишончли ва ростгўй сотувчисиз, дастурхонимиз меҳмон учун тайёр. Марҳамат, Аллоҳ сизни яхшилик билан мукофотласин!","tt":"Син ышанычлы һәм гадел сатучы, табыныбыз кунак өчен әзер. Рәхим ит, Аллаһ сиңа хәерле әҗер бирсен!","tg":"Ту фурӯшандаи амин ва ростгӯ ҳастӣ ва дастархонамон барои меҳмон омода аст. Бигир ва Аллоҳ ба ту хайр подош диҳад!"}},{"speaker_ar":"الْبَائِعُ","speaker_ru":"Продавец","character_code":"tariq","ar_vocalized":"وَإِيَّاكَ يَا أَخِي، وَضِيَافَةٌ مُبَارَكَةٌ!","ar_plain":"وإياك يا أخي، وضيافة مباركة!","ru":"И тебе, брат мой, благословенного гостеприимства!","tr_i18n":{"ru":"И тебе, брат мой, благословенного гостеприимства!","uz":"Sizga ham, birodarim, mehmondorchiligingiz muborak boʻlsin!","uz_cyrl":"Сизга ҳам, биродарим, меҳмондорчилигингиз муборак бўлсин!","tt":"Сиңа да, кардәшем, кунакчыллыгыгыз бәрәкәтле булсын!","tg":"Ба ту низ, бародарам, меҳмоннавозии муборак!"}}],"questions":[{"id":1,"kind":"mcq","prompt_ar":"مَتَى الضَّيْفُ عِنْدَ أَبِي يَاسِرٍ؟","options_ar":["عَلَى الْفَطُورِ","عَلَى الْغَدَاءِ","عَلَى الْعَشَاءِ"],"correct_index":1},{"id":2,"kind":"mcq","prompt_ar":"كَيْفَ سِعْرُ التُّفَّاحِ؟","options_ar":["غَالٍ جِدًّا","رَخِيصٌ، لَيْسَ غَالِيًا","عَشَرَةُ دَنَانِيرَ"],"correct_index":1},{"id":3,"kind":"tf","prompt_ar":"التُّفَّاحُ قَدِيمٌ وَلَيْسَ طَازَجًا.","options_ar":["صَحِيحٌ","خَطَأٌ"],"correct_index":1},{"id":4,"kind":"mcq","prompt_ar":"كَيْفَ الْبَائِعُ فِي كَلَامِ أَبِي يَاسِرٍ؟","options_ar":["أَمِينٌ وَصَادِقٌ","جَائِعٌ وَشَبْعَانُ","بَعِيدٌ عَنِ السُّوقِ"],"correct_index":0}]}'::jsonb,
    NULL,
    1,
    false,
    'published',
    99
  );

  UPDATE public.lessons
  SET content_version = coalesce(content_version, 1) + 1
  WHERE id = v_les;

  -- l1_ch9_listening: Module 1.3, Chapter 3, Lesson 4
  SELECT id INTO v_mod FROM public.modules WHERE level_id = v_l1 AND number = 3;
  SELECT id INTO v_ch FROM public.chapters WHERE module_id = v_mod AND number = 3;
  SELECT id INTO v_les FROM public.lessons WHERE chapter_id = v_ch AND number = 4;
  IF v_les IS NULL THEN
    RAISE EXCEPTION 'Target lesson not found for l1_ch9_listening';
  END IF;

  DELETE FROM public.exercises
  WHERE lesson_id = v_les AND type = 'listening_comprehension';

  INSERT INTO public.exercises (
    lesson_id, skill, type, prompt_ru, prompt_ar, audio_url, payload, explanation, difficulty, is_exam_pool, status, sort
  ) VALUES (
    v_les,
    'listening',
    'listening_comprehension',
    'فَهْمُ الْمَسْمُوعِ · Посещение друга и завершение Первого уровня',
    'عِيَادَةُ الصَّدِيقِ وَخِتَامُ الْمُسْتَوَى الْأَوَّلِ',
    'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch9_listening.mp3',
    '{"code":"l1_ch9_listening","title_ar":"عِيَادَةُ الصَّدِيقِ وَخِتَامُ الْمُسْتَوَى الْأَوَّلِ","title_ru":"Посещение друга и завершение Первого уровня","title_i18n":{"ru":"Посещение друга и завершение Первого уровня","uz":"Doʻstni ziyorat qilish va 1-daraja yakuni","uz_cyrl":"Дўстни зиёрат қилиш ва 1-даража якуни","tt":"Дустның хәлен белү һәм 1 нче дәрәҗә тәмамлану","tg":"Аёдати дӯст ва анҷоми Сатҳи аввал"},"mode":"dialog","audio_url":"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/listening/l1_ch9_listening.mp3","transcript":[{"speaker_ar":"سَعِيدٌ","speaker_ru":"Саид","character_code":"yasir","ar_vocalized":"السَّلَامُ عَلَيْكُمْ يَا أَحْمَدُ! كَيْفَ حَالُكَ الْيَوْمَ؟ الْجَوُّ فِي الرَّبِيعِ مُعْتَدِلٌ، وَلٰكِنَّ السَّمَاءَ فِيهَا مَطَرٌ قَلِيلٌ.","ar_plain":"السلام عليكم يا أحمد! كيف حالك اليوم؟ الجو في الربيع معتدل، ولكن السماء فيها مطر قليل.","ru":"Мир тебе, Ахмад! Как твои дела сегодня? Погода весной умеренная, но на небе небольшой дождь.","tr_i18n":{"ru":"Мир тебе, Ахмад! Как твои дела сегодня? Погода весной умеренная, но на небе небольшой дождь.","uz":"Assalomu alaykum, Ahmad! Bugun ahvolingiz qanday? Bahorda ob-havo moʻtadil, lekin osmonda ozgina yomgʻir bor.","uz_cyrl":"Ассалому алайкум, Аҳмад! Бугун аҳволингиз қандай? Баҳорда об-ҳаво мўътадил, лекин осмонда озгина ёмғир бор.","tt":"Әссәламү галәйкүм, Әхмәд! Бүген хәлләрең ничек? Язын һава торышы уртача, ләкин күктә бераз яңгыр бар.","tg":"Ассалому алайкум, Аҳмад! Имрӯз ҳолат чӣ тавр аст? Ҳаво дар баҳор мӯътадил аст, аммо дар осмон борони каме ҳаст."}},{"speaker_ar":"أَحْمَدُ","speaker_ru":"Ахмад","character_code":"mansur","ar_vocalized":"وَعَلَيْكُمُ السَّلَامُ يَا سَعِيدُ! أَنَا الْآنَ بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ! شُكْرًا عَلَى زِيَارَتِكَ.","ar_plain":"وعليكم السلام يا سعيد! أنا الآن بخير، والحمد لله! شكرا على زيارتك.","ru":"И тебе мир, Саид! Сейчас я уже хорошо, хвала Аллаху! Спасибо за твой визит.","tr_i18n":{"ru":"И тебе мир, Саид! Сейчас я уже хорошо, хвала Аллаху! Спасибо за твой визит.","uz":"Va alaykum assalom, Said! Hozir yaxshiman, alhamdulillah! Ziyoratingiz uchun rahmat.","uz_cyrl":"Ва алайкум ассалом, Саид! Ҳозир яхшиман, алҳамдулиллаҳ! Зиёратингиз учун раҳмат.","tt":"Вә галәйкүм әссәлам, Сәид! Хәзер инде яхшы, әлхәмдүлилләһ! Хәлемне белүең өчен рәхмәт.","tg":"Ва алайкум ассалом, Саид! Ҳоло хубам, алҳамдулиллоҳ! Барои аёдатат ташаккур."}},{"speaker_ar":"سَعِيدٌ","speaker_ru":"Саид","character_code":"yasir","ar_vocalized":"هَلِ الدَّوَاءُ مُفِيدٌ؟ لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ! دُعَاؤُنَا لَكَ بِالشِّفَاءِ وَالْعَافِيَةِ.","ar_plain":"هل الدواء مفيد؟ لا بأس، طهور إن شاء الله! دعاؤنا لك بالشفاء والعافية.","ru":"Лекарство полезное? Ничего страшного, очищение, если пожелает Аллах! Наша мольба за тебя об исцелении и здравии.","tr_i18n":{"ru":"Лекарство полезное? Ничего страшного, очищение, если пожелает Аллах! Наша мольба за тебя об исцелении и здравии.","uz":"Dori foydalimi? Hechqisi yoʻq, inshaalloh gunohlardan poklanishdir! Sizga shifo va ofiyat tilab duo qilamiz.","uz_cyrl":"Дори фойдалими? Ҳечқиси йўқ, иншааллоҳ гуноҳлардан покланишдир! Сизга шифо ва офият тилаб дуо қиламиз.","tt":"Дару файдалымы? Зарар юк, иншә Аллаһ гөнаһлардан чистарыну! Сиңа шифа һәм сәламәтлек теләп дога кылабыз.","tg":"Оё дору муфид аст? Боке нест, иншоаллоҳ покшавӣ аст! Дуои мо барои ту шифо ва офият аст."}},{"speaker_ar":"أَحْمَدُ","speaker_ru":"Ахмад","character_code":"mansur","ar_vocalized":"نَعَمْ، الدَّوَاءُ نَافِعٌ، وَالرَّاحَةُ مُهِمَّةٌ، وَالْآنَ عِنْدِي كُوبُ شَايٍ وَعَسَلٌ طَازَجٌ، وَأَنَا قَوِيٌّ وَلَسْتُ ضَعِيفًا!","ar_plain":"نعم، الدواء نافع، والراحة مهمة، والآن عندي كوب شاي وعسل طازج، وأنا قوي ولست ضعيفا!","ru":"Да, лекарство полезное, и отдых важен, сейчас у меня чашка чая и свежий мёд, и я сильный и не слабый!","tr_i18n":{"ru":"Да, лекарство полезное, и отдых важен, сейчас у меня чашка чая и свежий мёд, и я сильный и не слабый!","uz":"Ha, dori foydali, dam olish ham muhim, hozir menda bir piyola choy va yangi asal bor, men kuchliman, kuchsiz emasman!","uz_cyrl":"Ҳа, дори фойдали, дам олиш ҳам муҳим, ҳозир менда бир пиёла чой ва янги асал бор, мен кучлиман, кучсиз эмасман!","tt":"Әйе, дару файдалы, ял да мөһим, хәзер миндә бер чынаяк чәй һәм яңа бал бар, мин көчле, көчсез түгел!","tg":"Бале, дору судманд аст ва истироҳат муҳим аст, ҳоло як пиёла чой ва асали тоза дорам ва ман қавӣ ҳастам, на заиф!"}},{"speaker_ar":"سَعِيدٌ","speaker_ru":"Саид","character_code":"yasir","ar_vocalized":"هٰذَا خَبَرٌ جَمِيلٌ! رِحْلَتُنَا مَعَ الْكِتَابِ الْأَوَّلِ جَمِيلَةٌ، وَفِيهَا صَبْرٌ وَتَعَاوُنٌ وَفَهْمٌ.","ar_plain":"هذا خبر جميل! رحلتنا مع الكتاب الأول جميلة، وفيها صبر وتعاون وفهم.","ru":"Это прекрасная новость! Наше путешествие с Первой книгой прекрасное, в нём терпение, взаимопомощь и понимание.","tr_i18n":{"ru":"Это прекрасная новость! Наше путешествие с Первой книгой прекрасное, в нём терпение, взаимопомощь и понимание.","uz":"Bu ajoyib xabar! Birinchi kitob bilan sayohatimiz goʻzal, unda sabr, hamkorlik va tushunish bor.","uz_cyrl":"Бу ажойиб хабар! Биринчи китоб билан саёҳатимиз гўзал, унда сабр, ҳамкорлик ва тушуниш бор.","tt":"Бу бик яхшы хәбәр! Беренче китап белән сәяхәтебез гүзәл, анда сабырлык, ярдәмләшү һәм аңлау бар.","tg":"Ин хабари зебост! Сафари мо бо Китоби аввал зебост, дар он сабр, ҳамкорӣ ва фаҳмиш ҳаст."}},{"speaker_ar":"أَحْمَدُ","speaker_ru":"Ахмад","character_code":"mansur","ar_vocalized":"نَعَمْ، نَحْنُ الْآنَ مُسْتَعِدُّونَ لِلْمُسْتَوَى الثَّانِي إِنْ شَاءَ اللَّهُ، وَالتَّوْفِيقُ مِنَ اللَّهِ!","ar_plain":"نعم، نحن الآن مستعدون للمستوى الثاني إن شاء الله، والتوفيق من الله!","ru":"Да, мы теперь готовы ко Второму уровню, если пожелает Аллах, и успех — от Аллаха!","tr_i18n":{"ru":"Да, мы теперь готовы ко Второму уровню, если пожелает Аллах, и успех — от Аллаха!","uz":"Ha, endi inshaalloh Ikkinchi darajaga tayyormiz, tavfiq Allohdandir!","uz_cyrl":"Ҳа, энди иншааллоҳ Иккинчи даражага тайёрмиз, тавфиқ Аллоҳдандир!","tt":"Әйе, хәзер иншә Аллаһ Икенче дәрәҗәгә әзербез, тәүфыйк Аллаһтан!","tg":"Бале, мо ҳоло иншоаллоҳ ба Сатҳи дуюм омодаем ва тавфиқ аз Аллоҳ аст!"}}],"questions":[{"id":1,"kind":"mcq","prompt_ar":"كَيْفَ الْجَوُّ فِي فَصْلِ الرَّبِيعِ؟","options_ar":["حَارٌّ فِي الصَّيْفِ","مُعْتَدِلٌ، وَلٰكِنْ فِيهِ مَطَرٌ قَلِيلٌ","بَارِدٌ فِي الشِّتَاءِ"],"correct_index":1},{"id":2,"kind":"mcq","prompt_ar":"كَيْفَ حَالُ أَحْمَدَ الْآنَ؟","options_ar":["مَرِيضٌ وَضَعِيفٌ","بِخَيْرٍ وَقَوِيٌّ","جَائِعٌ جِدًّا"],"correct_index":1},{"id":3,"kind":"tf","prompt_ar":"أَحْمَدُ مُسْتَعِدٌّ لِلْمُسْتَوَى الثَّانِي.","options_ar":["صَحِيحٌ","خَطَأٌ"],"correct_index":0},{"id":4,"kind":"mcq","prompt_ar":"مَا دُعَاءُ سَعِيدٍ لِأَحْمَدَ؟","options_ar":["الشِّفَاءُ وَالْعَافِيَةُ","الْعُطْلَةُ وَالسُّوقُ","الْحَقِيبَةُ وَالْمِفْتَاحُ"],"correct_index":0}]}'::jsonb,
    NULL,
    1,
    false,
    'published',
    99
  );

  UPDATE public.lessons
  SET content_version = coalesce(content_version, 1) + 1
  WHERE id = v_les;

END $$;

COMMIT;
