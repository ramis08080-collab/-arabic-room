-- ============================================================================
-- ARABIC ROOM — Усиленный вступительный тест (25 вопросов, порог 85%, потолок L3)
-- - 12 вопросов по программе L1 + 13 вопросов по программе L2 (и 4 резервных L0)
-- - Локализация всех 29 вопросов и заголовка экзамена на uz, uz-Cyrl, tt, tg
-- - Серверный потолок L3 в public.apply_placement_level для самостоятельных учеников
-- ============================================================================

BEGIN;

-- 1. Ограничиваем потолок apply_placement_level до L3 на уровне сервера (для учеников)
CREATE OR REPLACE FUNCTION public.apply_placement_level(p_level_number integer)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_role text;
  v_study_mode text;
  v_in_group boolean;
  v_target_num integer := p_level_number;
  v_lv_id integer;
  v_mod_id integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT role, study_mode INTO v_role, v_study_mode
  FROM public.profiles
  WHERE id = v_uid;

  SELECT EXISTS (
    SELECT 1 FROM public.group_members WHERE student_id = v_uid
  ) INTO v_in_group;

  IF coalesce(v_role, 'student') = 'student' AND (v_study_mode = 'group' OR v_in_group) THEN
    RAISE EXCEPTION 'Уровень ученика в группе назначает преподаватель';
  END IF;

  -- Самостоятельный ученик через вступительный тест может стартовать максимум с L3
  IF coalesce(v_role, 'student') = 'student' AND v_target_num > 3 THEN
    v_target_num := 3;
  END IF;

  SELECT id INTO v_lv_id
  FROM public.levels
  WHERE number = v_target_num AND status = 'published'
  LIMIT 1;

  IF v_lv_id IS NULL THEN
    RAISE EXCEPTION 'Уровень не найден';
  END IF;

  SELECT id INTO v_mod_id
  FROM public.modules
  WHERE level_id = v_lv_id AND status = 'published'
  ORDER BY sort, number
  LIMIT 1;

  UPDATE public.profiles
  SET
    current_level_id = v_lv_id,
    current_module_id = v_mod_id,
    placement_completed_at = coalesce(placement_completed_at, now())
  WHERE id = v_uid;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.apply_placement_level(integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.apply_placement_level(integer) TO authenticated, service_role;

-- 2. Обновляем банк вопросов вступительного теста и все переводы
DO $$
DECLARE
  v_ex_id bigint;
  v_exam_id uuid;
BEGIN
  DELETE FROM public.translations
  WHERE entity_type = 'exercise'
    AND entity_id IN (
      SELECT id::text FROM public.exercises
      WHERE is_exam_pool = true AND lesson_id IS NULL AND (payload ? 'placement_tier')
    );

  DELETE FROM public.exercises
  WHERE is_exam_pool = true AND lesson_id IS NULL AND (payload ? 'placement_tier');

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'reading', 'letter_forms',
    '[Письменность] Какая из этих форм является буквой «Та» (ت) в середине слова?',
    NULL,
    '{"placement_tier":0,"options":["ـتـ","ـبـ","ـثـ","ـيـ"],"correct":0}'::jsonb,
    'У буквы «Та» (ـتـ) две точки расположены сверху над строкой.',
    1, true, 'published', 101
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '[Yozuv] Quyidagi shakllardan qaysi biri soʻz oʻrtasidagi «To» (ت) harfidir?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', '«To» (ـتـ) harfining ikki nuqtasi satr ustida joylashgan.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '[Ёзув] Қуйидаги шакллардан қайси бири сўз ўртасидаги «То» (ت) ҳарфидир?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', '«То» (ـتـ) ҳарфининг икки нуқтаси сатр устида жойлашган.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '[Язу] Бу формаларның кайсысы сүз уртасындагы «Та» (ت) хәрефе?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', '«Та» (ـتـ) хәрефенең ике ноктасы юл өстендә урнашкан.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '[Хат] Кадоме аз ин шаклҳо ҳарфи «То» (ت) дар байни калима аст?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Ҳарфи «То» (ـتـ) ду нуқта дар болои сатр дорад.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'reading', 'harakat_drill',
    '[Письменность] Как правильно читается слово с шаддой и танвином дамма:',
    'مُعَلِّمٌ',
    '{"placement_tier":0,"tts_text":"مُعَلِّمٌ","options":["муʿаллимун","муʿалиман","маʿалламу","муʿаллимин"],"correct":0}'::jsonb,
    'Шадда с кясрой на ل даёт удвоенное «лли», а танвин дамма (ـٌ) — окончание «-ун».',
    1, true, 'published', 102
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '[Yozuv] Shadda va tanvin dammali soʻz qanday toʻgʻri oʻqiladi:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'ل harfidagi kasrali shadda «lli» tovushini, tanvin damma (ـٌ) esa «-un» qoʻshimchasini beradi.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'uz', '{"options":["muʿallimun","muʿaliman","maʿallamu","muʿallimin"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '[Ёзув] Шадда ва танвин даммали сўз қандай тўғри ўқилади:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'ل ҳарфидаги касрали шадда «лли» товушини, танвин дамма (ـٌ) эса «-ун» қўшимчасини беради.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'uz-Cyrl', '{"options":["муʿаллимун","муʿалиман","маʿалламу","муʿаллимин"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '[Язу] Шәддә һәм тәнвин даммалы сүз ничек дөрес укыла:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'ل хәрефендәге кәсрәле шәддә «лли» авазын, ә тәнвин дамма (ـٌ) «-ун» кушымчасын бирә.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'tt', '{"options":["мөгаллимүн","мөгалимән","магалламү","мөгаллимин"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '[Хат] Калимаи дорои шадда ва танвини замма чӣ тавр дуруст хонда мешавад:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Шадда бо касра дар ل садои дучандаи «лли» ва танвини замма (ـٌ) пасванди «-ун» медиҳад.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'tg', '{"options":["муʿаллимун","муʿалиман","маʿалламу","муʿаллимин"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'reading', 'syllable_reading',
    '[Письменность] Почему в слове «دَرْسٌ» буквы د и ر не соединяются со следующими буквами?',
    'دَرْسٌ',
    '{"placement_tier":0,"tts_text":"دَرْسٌ","options":["Буквы د и ر никогда не соединяются слева","Из-за сукуна над буквой ر","В начале слова буквы не соединяются","После краткой фатхи соединение рвётся"],"correct":0}'::jsonb,
    'Шесть букв (ا، د، ذ، ر، ز، و) не соединяются с последующей буквой слева.',
    1, true, 'published', 103
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '[Yozuv] Nima uchun «دَرْسٌ» soʻzida د va ر harflari keyingi harflarga ulanmaydi?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Oltita harf (ا، د، ذ، ر، ز، و) chap tomondagi keyingi harf bilan ulanmaydi.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'uz', '{"options":["د va ر harflari hech qachon chap tomondan ulanmaydi","ر harfi ustidagi sukun tufayli","Soʻz boshida harflar ulanmaydi","Qisqa fathadan keyin ulanish uziladi"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '[Ёзув] Нима учун «دَرْسٌ» сўзида د ва ر ҳарфлари кейинги ҳарфларга уланмайди?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Олтита ҳарф (ا، د، ذ، ر، ز، و) чап томондаги кейинги ҳарф билан уланмайди.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'uz-Cyrl', '{"options":["د ва ر ҳарфлари ҳеч қачон чап томондан уланмайди","ر ҳарфи устидаги сукун туфайли","Сўз бошида ҳарфлар уланмайди","Қисқа фатҳадан кейин уланиш узилади"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '[Язу] Ни өчен «دَرْسٌ» сүзендә د һәм ر хәрефләре киләсе хәрефләр белән тоташмый?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Алты хәреф (ا، د، ذ، ر، ز، و) сул яктагы киләсе хәреф белән тоташмый.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'tt', '{"options":["د һәм ر хәрефләре беркайчан да сул яктан тоташмый","ر хәрефе өстендәге сүкүн аркасында","Сүз башында хәрефләр тоташмый","Кыска фәтхадан соң тоташу өзелә"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '[Хат] Чаро дар калимаи «دَرْسٌ» ҳарфҳои د ва ر бо ҳарфҳои баъдӣ пайваст намешаванд?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Шаш ҳарф (ا، د، ذ، ر، ز، و) бо ҳарфи баъдӣ аз тарафи чап пайваст намешаванд.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'tg', '{"options":["Ҳарфҳои د ва ر ҳеҷ гоҳ аз тарафи чап пайваст намешаванд","Аз сабаби сукун дар болои ҳарфи ر","Дар аввали калима ҳарфҳо пайваст намешаванд","Пас аз фатҳаи кӯтоҳ пайвастшавӣ қатъ мешавад"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'reading', 'grammar_choice',
    '[Письменность] В каком слове буква «лям» артикля «الـ» НЕ читается, а следующая солнечная буква удваивается?',
    NULL,
    '{"placement_tier":0,"options":["السَّلَامُ","الْقَلَمُ","الْكِتَابُ","الْمَسْجِدُ"],"correct":0}'::jsonb,
    'Буква س — солнечная: артикль ассимилируется (ас-саля̄му). Буквы ق، ك، م — лунные.',
    1, true, 'published', 104
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '[Yozuv] Qaysi soʻzda «الـ» artiklidagi «lom» oʻqilmaydi va keyingi quyosh harfi ikkilanadi?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'س — quyosh harfi: artikl unga singib ketadi (as-salāmu). ق، ك، م — oy harflari.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '[Ёзув] Қайси сўзда «الـ» артиклидаги «лом» ўқилмайди ва кейинги қуёш ҳарфи иккиланади?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'س — қуёш ҳарфи: артикл унга сингиб кетади (ас-саламу). ق، ك، م — ой ҳарфлари.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '[Язу] Кайсы сүздә «الـ» артиклендәге «ләм» укылмый, ә киләсе кояш хәрефе икеләнә?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'س — кояш хәрефе: артикль аның белән кушыла (әс-сәләмү). ق، ك، م — ай хәрефләре.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '[Хат] Дар кадом калима ҳарфи «лом»-и артикли «الـ» хонда намешавад ва ҳарфи шамсии баъдӣ дучанд мешавад?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'س ҳарфи шамсӣ аст: артикл идғом мешавад (ас-салому). Ҳарфҳои ق، ك، م қамарӣ мебошанд.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '1. [Уровень 1] Выберите верную форму слова «моя школа» (слитное местоимение к слову с та-марбутой «مَدْرَسَةٌ»):',
    'هٰذِهِ ___ الْجَدِيدَةُ فِي الْمَدِينَةِ.',
    '{"placement_tier":1,"options":["مَدْرَسَتِي","مَدْرَسَةِي","الْمَدْرَسَتِي","مَدْرَسَتُي"],"correct":0}'::jsonb,
    'Перед слитным местоимением ـِي та-марбута превращается в обычную ت, артикль الـ не ставится, а перед ي ставится кясра: مَدْرَسَتِي.',
    2, true, 'published', 105
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '1. [1-daraja] «Mening maktabim» soʻzining toʻgʻri shaklini tanlang (to-marbutali «مَدْرَسَةٌ» soʻziga egalik qoʻshimchasi):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'ـِي qoʻshimchasidan oldin to-marbuta oddiy ت ga aylanadi, الـ artikli qoʻyilmaydi va ي dan oldin kasra keladi: مَدْرَسَتِي.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '1. [1-даража] «Менинг мактабим» сўзининг тўғри шаклини танланг (то-марбутали «مَدْرَسَةٌ» сўзига эгалик қўшимчаси):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'ـِي қўшимчасидан олдин то-марбута оддий ت га айланади, الـ артикли қўйилмайди ва ي дан олдин касра келади: مَدْرَسَتِي.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '1. [1 нче дәрәҗә] «Минем мәктәбем» сүзенең дөрес формасын сайлагыз (та-марбуталы «مَدْرَسَةٌ» сүзенә кушымча):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'ـِي кушымчасы алдыннан та-марбута гади ت хәрефенә әйләнә, الـ артикле куелмый, ә ي алдыннан кәсрә куела: مَدْرَسَتِي.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '1. [Сатҳи 1] Шакли дурусти калимаи «мактаби ман»-ро интихоб кунед (ҷонишини пайваст ба «مَدْرَسَةٌ»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Пеш аз ـِي ҳарфи то-марбута ба ت табдил меёбад, артикли الـ гузошта намешавад ва пеш аз ي касра меояд: مَدْرَسَتِي.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '2. [Уровень 1] Слово «يَدٌ» (рука) не имеет ة на конце. Выберите правильное согласование: «Эта рука чистая»:',
    '___ يَدٌ ___ .',
    '{"placement_tier":1,"options":["هٰذِهِ ... نَظِيفَةٌ","هٰذَا ... نَظِيفٌ","هٰذَا ... نَظِيفَةٌ","هٰذِهِ ... نَظِيفٌ"],"correct":0}'::jsonb,
    'Парные части тела (يَدٌ، عَيْنٌ، أُذُنٌ، رِجْلٌ) в арабском относятся к женскому роду без ة: هٰذِهِ يَدٌ نَظِيفَةٌ.',
    2, true, 'published', 106
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '2. [1-daraja] «يَدٌ» (qoʻl) soʻzida ة yoʻq. «Bu qoʻl toza» gapining toʻgʻri moslashuvini tanlang:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Juft tana aʼzolari (يَدٌ، عَيْنٌ، أُذُنٌ، رِجْلٌ) arab tilida ة siz ham muannas (ayol jinsi) hisoblanadi: هٰذِهِ يَدٌ نَظِيفَةٌ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '2. [1-даража] «يَدٌ» (қўл) сўзида ة йўқ. «Бу қўл тоза» гапининг тўғри мослашувини танланг:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Жуфт тана аъзолари (يَدٌ، عَيْنٌ، أُذُنٌ، رِجْلٌ) араб тилида ة сиз ҳам муаннас (аёл жинси) ҳисобланади: هٰذِهِ يَدٌ نَظِيفَةٌ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '2. [1 нче дәрәҗә] «يَدٌ» (кул) сүзендә ة юк. «Бу кул чиста» җөмләсенең дөрес ярашуын сайлагыз:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Парлы тән әгъзалары (يَدٌ، عَيْنٌ، أُذُنٌ، رِجْلٌ) гарәп телендә ة хәрефеннән башка да хатын-кыз затына карый: هٰذِهِ يَدٌ نَظِيفَةٌ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '2. [Сатҳи 1] Калимаи «يَدٌ» (даст) дар охир ة надорад. Мувофиқати дурусти «Ин даст пок аст»-ро интихоб кунед:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Узвҳои ҷуфти бадан (يَدٌ، عَيْنٌ، أُذُنٌ، رِجْلٌ) дар арабӣ бе ة низ ҷинси занона доранд: هٰذِهِ يَدٌ نَظِيفَةٌ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '3. [Уровень 1] Выберите правильные падежные окончания после предлога «عَلَى» («на большом столе»):',
    'الْكِتَابُ الْجَدِيدُ عَلَى ___ ___ .',
    '{"placement_tier":1,"options":["الْمَكْتَبِ الْكَبِيرِ","الْمَكْتَبِ الْكَبِيرُ","الْمَكْتَبُ الْكَبِيرِ","الْمَكْتَبَ الْكَبِيرَ"],"correct":0}'::jsonb,
    'После предлога عَلَى имя ставится в маджрур (кясра), а согласованное прилагательное повторяет его падеж: عَلَى الْمَكْتَبِ الْكَبِيرِ.',
    2, true, 'published', 107
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '3. [1-daraja] «عَلَى» predlogidan keyingi toʻgʻri kelishik qoʻshimchalarini tanlang («katta stol ustida»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'عَلَى predlogidan keyin ot majrur (kasra) boʻladi va sifat ham uning kelishigini takrorlaydi: عَلَى الْمَكْتَبِ الْكَبِيرِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '3. [1-даража] «عَلَى» предлогидан кейинги тўғри келишик қўшимчаларини танланг («катта стол устида»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'عَلَى предлогидан кейин от мажрур (касра) бўлади ва сифат ҳам унинг келишигини такрорлайди: عَلَى الْمَكْتَبِ الْكَبِيرِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '3. [1 нче дәрәҗә] «عَلَى» бәйлегеннән соң дөрес килеш кушымчаларын сайлагыз («зур өстәл өстендә»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'عَلَى бәйлегеннән соң исем мәҗрүр (кәсрә) килешендә килә, ә сыйфат аның килешен кабатлый: عَلَى الْمَكْتَبِ الْكَبِيرِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '3. [Сатҳи 1] Пасвандҳои дурусти падежиро пас аз пешоянди «عَلَى» интихоб кунед («дар болои мизи калон»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Пас аз عَلَى исм дар ҳолати маҷрур (касра) меояд ва сифат низ падежи онро такрор мекунад: عَلَى الْمَكْتَبِ الْكَبِيرِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '4. [Уровень 1] Как грамматически правильно сказать «новый дом учителя» (неразрывность идафы)?',
    NULL,
    '{"placement_tier":1,"options":["بَيْتُ الْمُعَلِّمِ الْجَدِيدُ","بَيْتُ الْجَدِيدُ الْمُعَلِّمِ","الْبَيْتُ الْمُعَلِّمِ الْجَدِيدُ","بَيْتُ الْمُعَلِّمِ جَدِيدٌ"],"correct":0}'::jsonb,
    'Идафу нельзя разрывать прилагательным: «الْجَدِيدُ» ставится строго после всей идафы, в определённом состоянии и с даммой (согласуясь с «بَيْتُ»). Вариант с «جَدِيدٌ» без الـ означает уже целое предложение «Дом учителя — новый».',
    3, true, 'published', 108
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '4. [1-daraja] «Ustozning yangi uyi» birikmasini (izofaning uzilmasligi qoidasiga koʻra) qanday toʻgʻri aytish kerak?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Izofani sifat bilan boʻlib boʻlmaydi: «الْجَدِيدُ» butun izofadan keyin, aniq holatda va damma bilan («بَيْتُ» ga moslashib) qoʻyiladi.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '4. [1-даража] «Устознинг янги уйи» бирикмасини (изофанинг узилмаслиги қоидасига кўра) қандай тўғри айтиш керак?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Изофани сифат билан бўлиб бўлмайди: «الْجَدِيدُ» бутун изофадан кейин, аниқ ҳолатда ва дамма билан («بَيْتُ» га мослашиб) қўйилади.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '4. [1 нче дәрәҗә] «Укытучының яңа йорты» сүзтезмәсен (изафәнең бүленмәслеге кагыйдәсе буенча) ничек дөрес әйтергә?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Изафәне сыйфат белән бүләргә ярамый: «الْجَدِيدُ» бөтен изафәдән соң, билгеле хәлдә һәм дамма белән («بَيْتُ» сүзенә ярашып) куела.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '4. [Сатҳи 1] Ибораи «хонаи нави омӯзгор»-ро (аз рӯйи қоидаи ҷудонашавандагии изофа) чӣ тавр дуруст бояд гуфт?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Изофаро бо сифат ҷудо кардан мумкин нест: «الْجَدِيدُ» пас аз тамоми изофа, дар ҳолати муайян ва бо замма (мувофиқ бо «بَيْتُ») меояд.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '5. [Уровень 1] Выберите верное сочетание чисел 3–10 с исчисляемым («пять книг и три тетради», где كِتَابٌ м.р., а كُرَّاسَةٌ ж.р.):',
    'فِي الْفَصْلِ ___ ___ وَ___ ___ .',
    '{"placement_tier":1,"options":["خَمْسَةُ كُتُبٍ وَثَلَاثُ كُرَّاسَاتٍ","خَمْسُ كُتُبٍ وَثَلَاثَةُ كُرَّاسَاتٍ","خَمْسَةُ كِتَابٍ وَثَلَاثُ كُرَّاسَةٍ","خَمْسَةُ كُتُبٌ وَثَلَاثُ كُرَّاسَاتٌ"],"correct":0}'::jsonb,
    'Для чисел 3–10 действует правило обратного рода (к м.р. ед.ч. كِتَابٌ ставится خَمْسَةُ с ة, к ж.р. كُرَّاسَةٌ — ثَلَاثُ без ة), а исчисляемое стоит во множественном числе в родительном падеже (маджрур): خَمْسَةُ كُتُبٍ وَثَلَاثُ كُرَّاسَاتٍ.',
    3, true, 'published', 109
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '5. [1-daraja] 3–10 sonlarining sanalmish bilan toʻgʻri birikmasini tanlang («beshta kitob va uchta daftar», كِتَابٌ — muzakkar, كُرَّاسَةٌ — muannas):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', '3–10 sonlari uchun teskari jins qoidasi ishlaydi (muzakkar كِتَابٌ uchun ة li خَمْسَةُ, muannas كُرَّاسَةٌ uchun ة siz ثَلَاثُ), sanalmish esa koʻplik majrurda keladi.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '5. [1-даража] 3–10 сонларининг саналмиш билан тўғри бирикмасини танланг («бешта китоб ва учта дафтар», كِتَابٌ — музаккар, كُرَّاسَةٌ — муаннас):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', '3–10 сонлари учун тескари жинс қоидаси ишлайди (музаккар كِتَابٌ учун ة ли خَمْسَةُ, муаннас كُرَّاسَةٌ учун ة сиз ثَلَاثُ), саналмиш эса кўплик мажрурда келади.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '5. [1 нче дәрәҗә] 3–10 саннарының саналмыш белән дөрес бәйләнешен сайлагыз («биш китап һәм өч дәфтәр», كِتَابٌ — ир-ат заты, كُرَّاسَةٌ — хатын-кыз заты):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', '3–10 саннары өчен кире зат кагыйдәсе эшли (ир-ат затындагы كِتَابٌ өчен ة белән خَمْسَةُ, хатын-кыз затындагы كُرَّاسَةٌ өчен ة сыз ثَلَاثُ), ә саналмыш күплек санда мәҗрүрдә килә.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '5. [Сатҳи 1] Таркиби дурусти шумораҳои 3–10-ро интихоб кунед («панҷ китоб ва се дафтар», كِتَابٌ мардона, كُرَّاسَةٌ занона):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Барои шумораҳои 3–10 қоидаи ҷинси баръакс амал мекунад ва исми шумурдашаванда дар ҷамъи маҷрур меояд: خَمْسَةُ كُتُبٍ وَثَلَاثُ كُرَّاسَاتٍ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '6. [Уровень 1] Заполните пропуски частицей «но» и отрицанием именного предложения («Урок лёгкий, но экзамен не трудный»):',
    'الدَّرْسُ سَهْلٌ، ___ الِامْتِحَانَ ___ صَعْبًا.',
    '{"placement_tier":1,"options":["وَلٰكِنَّ ... لَيْسَ","وَلٰكِنَّ ... لَا","وَ ... لَيْسَتْ","أَوْ ... مَا"],"correct":0}'::jsonb,
    'Частица وَلٰكِنَّ ставит следующее имя в винительный падеж (الِامْتِحَانَ), а отрицание именного предложения с подлежащим м.р. требует لَيْسَ (со сказуемым в винительном падеже صَعْبًا).',
    3, true, 'published', 110
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '6. [1-daraja] «Lekin» bogʻlovchisi va ism gapining inkori bilan boʻsh joylarni toʻldiring («Dars oson, lekin imtihon qiyin emas»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'وَلٰكِنَّ yuklamasi keyingi ismni tushum kelishigiga (الِامْتِحَانَ) qoʻyadi, muzakkar egali ism gapining inkori esa لَيْسَ bilan yasaladi.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '6. [1-даража] «Лекин» боғловчиси ва исм гапининг инкори билан бўш жойларни тўлдиринг («Дарс осон, лекин имтиҳон қийин эмас»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'وَلٰكِنَّ юкламаси кейинги исмни тушум келишигига (الِامْتِحَانَ) қўяди, музаккар эгали исм гапининг инкори эса لَيْسَ билан ясалади.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '6. [1 нче дәрәҗә] «Ләкин» теркәгече һәм исем җөмләсенең инкәре белән буш урыннарны тутырыгыз («Дәрес җиңел, ләкин имтихан авыр түгел»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'وَلٰكِنَّ кисәкчәсе киләсе исемне төшем килешенә (الِامْتِحَانَ) куя, ә ир-ат затындагы ияле исем җөмләсенең инкәре لَيْسَ белән ясала.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '6. [Сатҳи 1] Ҷойҳои холиро бо пайвандаки «аммо» ва инкори ҷумлаи исмӣ пур кунед («Дарс осон аст, аммо имтиҳон душвор нест»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Ҳиссачаи وَلٰكِنَّ исми баъдиро ба насб (الِامْتِحَانَ) мегузорад ва инкори ҷумлаи исмии мардона бо لَيْسَ сохта мешавад.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'listening', 'listen_pick',
    '7. [Уровень 1 · Аудирование] Прослушайте фразу и выберите её точный смысл:',
    NULL,
    '{"placement_tier":1,"tts_text":"أُخْتِي الصَّغِيرَةُ تِلْمِيذَةٌ فِي الْمَدْرَسَةِ، وَلَيْسَتْ طَالِبَةً فِي الْجَامِعَةِ.","options":["Моя младшая сестра — школьница, а не студентка университета","Моя старшая сестра — учительница в школе рядом с университетом","Мой младший брат — студент университета, а не школьник","Моя сестра — студентка университета в другом городе"],"correct":0}'::jsonb,
    'Прозвучало: أُخْتِي الصَّغِيرَةُ تِلْمِيذَةٌ فِي الْمَدْرَسَةِ، وَلَيْسَتْ طَالِبَةً فِي الْجَامِعَةِ.',
    2, true, 'published', 111
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '7. [1-daraja · Tinglash] Jumlani tinglang va uning aniq maʼnosini tanlang:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Eshitilgan jumla: أُخْتِي الصَّغِيرَةُ تِلْمِيذَةٌ فِي الْمَدْرَسَةِ، وَلَيْسَتْ طَالِبَةً فِي الْجَامِعَةِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'uz', '{"options":["Singlim maktab oʻquvchisi, universitet talabasi emas","Opam universitet yonidagi maktabda oʻqituvchi","Ukam universitet talabasi, maktab oʻquvchisi emas","Singlim boshqa shahardagi universitet talabasi"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '7. [1-даража · Тинглаш] Жумлани тингланг ва унинг аниқ маъносини танланг:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Эшитилган жумла: أُخْتِي الصَّغِيرَةُ تِلْمِيذَةٌ فِي الْمَدْرَسَةِ، وَلَيْسَتْ طَالِبَةً فِي الْجَامِعَةِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'uz-Cyrl', '{"options":["Синглим мактаб ўқувчиси, университет талабаси эмас","Опам университет ёнидаги мактабда ўқитувчи","Укам университет талабаси, мактаб ўқувчиси эмас","Синглим бошқа шаҳардаги университет талабаси"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '7. [1 нче дәрәҗә · Тыңлау] Җөмләне тыңлагыз һәм аның төгәл мәгънәсен сайлагыз:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Яңгыраган җөмлә: أُخْتِي الصَّغِيرَةُ تِلْمِيذَةٌ فِي الْمَدْرَسَةِ، وَلَيْسَتْ طَالِبَةً فِي الْجَامِعَةِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'tt', '{"options":["Сеңлем мәктәп укучысы, университет студенты түгел","Апам университет янындагы мәктәптә укытучы","Энем университет студенты, мәктәп укучысы түгел","Сеңлем башка шәһәрдәге университет студенты"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '7. [Сатҳи 1 · Шунавоӣ] Ҷумларо гӯш кунед ва маънои дақиқи онро интихоб кунед:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Ҷумлаи шунидашуда: أُخْتِي الصَّغِيرَةُ تِلْمِيذَةٌ فِي الْمَدْرَسَةِ، وَلَيْسَتْ طَالِبَةً فِي الْجَامِعَةِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'tg', '{"options":["Хоҳари хурди ман хонандаи мактаб аст, на донишҷӯи донишгоҳ","Хоҳари калони ман муаллима дар мактаби назди донишгоҳ аст","Бародари хурди ман донишҷӯи донишгоҳ аст, на мактабхон","Хоҳари ман донишҷӯи донишгоҳ дар шаҳри дигар аст"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'listening', 'listen_pick',
    '8. [Уровень 1 · Аудирование] Прослушайте объявление о расписании и выберите верный ответ:',
    NULL,
    '{"placement_tier":1,"tts_text":"دَرْسُ اللُّغَةِ الْعَرَبِيَّةِ يَوْمَ الْخَمِيسِ مَسَاءً، بَعْدَ صَلَاةِ الْمَغْرِبِ.","options":["Урок арабского языка — в четверг вечером, после молитвы Магриб","Урок арабского языка — в пятницу утром, до молитвы Фаджр","Урок арабского языка — в среду днём, после молитвы Зухр","Урок арабского языка — в четверг утром, до молитвы Магриб"],"correct":0}'::jsonb,
    'Прозвучало: دَرْسُ اللُّغَةِ الْعَرَبِيَّةِ يَوْمَ الْخَمِيسِ مَسَاءً، بَعْدَ صَلَاةِ الْمَغْرِبِ.',
    3, true, 'published', 112
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '8. [1-daraja · Tinglash] Dars jadvali haqidagi eʼlonni tinglang va toʻgʻri javobni tanlang:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Eshitilgan jumla: دَرْسُ اللُّغَةِ الْعَرَبِيَّةِ يَوْمَ الْخَمِيسِ مَسَاءً، بَعْدَ صَلَاةِ الْمَغْرِبِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'uz', '{"options":["Arab tili darsi payshanba kuni kechqurun, shom namozidan keyin","Arab tili darsi juma kuni ertalab, bomdod namozidan oldin","Arab tili darsi chorshanba kuni kunduzi, peshin namozidan keyin","Arab tili darsi payshanba kuni ertalab, shom namozidan oldin"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '8. [1-даража · Тинглаш] Дарс жадвали ҳақидаги эълонни тингланг ва тўғри жавобни танланг:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Эшитилган жумла: دَرْسُ اللُّغَةِ الْعَرَبِيَّةِ يَوْمَ الْخَمِيسِ مَسَاءً، بَعْدَ صَلَاةِ الْمَغْرِبِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'uz-Cyrl', '{"options":["Араб тили дарси пайшанба куни кечқурун, шом намозидан кейин","Араб тили дарси жума куни эрталаб, бомдод намозидан олдин","Араб тили дарси чоршанба куни кундузи, пешин намозидан кейин","Араб тили дарси пайшанба куни эрталаб, шом намозидан олдин"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '8. [1 нче дәрәҗә · Тыңлау] Дәрес расписаниесе турындагы белдерүне тыңлагыз һәм дөрес җавапны сайлагыз:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Яңгыраган җөмлә: دَرْسُ اللُّغَةِ الْعَرَبِيَّةِ يَوْمَ الْخَمِيسِ مَسَاءً، بَعْدَ صَلَاةِ الْمَغْرِبِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'tt', '{"options":["Гарәп теле дәресе пәнҗешәмбе кичендә, ахшам намазыннан соң","Гарәп теле дәресе җомга иртәсендә, иртәнге намаздан алда","Гарәп теле дәресе чәршәмбе көндез, өйлә намазыннан соң","Гарәп теле дәресе пәнҗешәмбе иртәсендә, ахшам намазыннан алда"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '8. [Сатҳи 1 · Шунавоӣ] Эълони ҷадвали дарсро гӯш кунед ва ҷавоби дурустро интихоб кунед:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Ҷумлаи шунидашуда: دَرْسُ اللُّغَةِ الْعَرَبِيَّةِ يَوْمَ الْخَمِيسِ مَسَاءً، بَعْدَ صَلَاةِ الْمَغْرِبِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'tg', '{"options":["Дарси забони арабӣ рӯзи панҷшанбе бегоҳ, пас аз намози Шом аст","Дарси забони арабӣ рӯзи ҷумъа субҳ, пеш аз намози Бомдод аст","Дарси забони арабӣ рӯзи чоршанбе рӯзона, пас аз намози Пешин аст","Дарси забони арабӣ рӯзи панҷшанбе субҳ, пеш аз намози Шом аст"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'writing', 'build_sentence',
    '9. [Уровень 1 · Сборка] Соберите предложение: «Два новых ученика в библиотеке мечети» (будьте внимательны с лишними словами):',
    NULL,
    '{"placement_tier":1,"target_tokens":["الطَّالِبَانِ","الْجَدِيدَانِ","فِي","مَكْتَبَةِ","الْمَسْجِدِ."],"distractors":["الْمَكْتَبَةِ","الْجَدِيدُ","الْمَسْجِدُ"]}'::jsonb,
    'Двойственное число в именительном падеже: الطَّالِبَانِ الْجَدِيدَانِ; далее предлог فِي + идафа в маджруре без артикля у первого слова: فِي مَكْتَبَةِ الْمَسْجِدِ.',
    3, true, 'published', 113
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '9. [1-daraja · Gap tuzish] Gapni tuzing: «Ikki yangi oʻquvchi masjid kutubxonasida» (ortiqcha soʻzlarga eʼtibor bering):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Bosh kelishikdagi ikkilik son: الطَّالِبَانِ الْجَدِيدَانِ; keyin فِي predlogi + birinchi soʻzi artiklsiz majrur izofa: فِي مَكْتَبَةِ الْمَسْجِدِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '9. [1-даража · Гап тузиш] Гапни тузинг: «Икки янги ўқувчи масжид кутубхонасида» (ортиқча сўзларга эътибор беринг):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Бош келишикдаги иккилик сон: الطَّالِبَانِ الْجَدِيدَانِ; кейин فِي предлоги + биринчи сўзи артиклсиз мажрур изофа: فِي مَكْتَبَةِ الْمَسْجِدِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '9. [1 нче дәрәҗә · Җөмлә төзү] Җөмләне төзегез: «Ике яңа укучы мәчет китапханәсендә» (артык сүзләргә игътибар итегез):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Баш килештәге икелек сан: الطَّالِبَانِ الْجَدِيدَانِ; аннары فِي бәйлеге + беренче сүзе артикльсез мәҗрүр изафә: فِي مَكْتَبَةِ الْمَسْجِدِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '9. [Сатҳи 1 · Сохтани ҷумла] Ҷумларо созед: «Ду донишҷӯи нав дар китобхонаи масҷид ҳастанд» (ба калимаҳои зиёдатӣ диққат диҳед):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Шумораи дугона дар рафъ: الطَّالِبَانِ الْجَدِيدَانِ; сипас пешоянди فِي + изофа дар маҷрур бе артикл дар калимаи аввал: فِي مَكْتَبَةِ الْمَسْجِدِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'writing', 'build_sentence',
    '10. [Уровень 1 · Сборка] Соберите предложение: «Дом нашего дедушки не далеко от мечети»:',
    NULL,
    '{"placement_tier":1,"target_tokens":["بَيْتُ","جَدِّنَا","لَيْسَ","بَعِيدًا","عَنِ","الْمَسْجِدِ."],"distractors":["بَعِيدٌ","لَيْسَتْ","الْبَيْتُ"]}'::jsonb,
    'Идафа بَيْتُ جَدِّنَا («дом нашего дедушки»), затем لَيْسَ + сказуемое в винительном падеже بَعِيدًا + предлог عَنِ الْمَسْجِدِ.',
    3, true, 'published', 114
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '10. [1-daraja · Gap tuzish] Gapni tuzing: «Bobomizning uyi masjiddan uzoq emas»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'بَيْتُ جَدِّنَا izofasi («bobomizning uyi»), soʻng لَيْسَ + tushum kelishigidagi xabar بَعِيدًا + عَنِ الْمَسْجِدِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '10. [1-даража · Гап тузиш] Гапни тузинг: «Бобомизнинг уйи масжиддан узоқ эмас»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'بَيْتُ جَدِّنَا изофаси («бобомизнинг уйи»), сўнг لَيْسَ + тушум келишигидаги хабар بَعِيدًا + عَنِ الْمَسْجِدِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '10. [1 нче дәрәҗә · Җөмлә төзү] Җөмләне төзегез: «Бабабызның йорты мәчеттән ерак түгел»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'بَيْتُ جَدِّنَا изафәсе («бабабызның йорты»), аннары لَيْسَ + төшем килешендәге хәбәр بَعِيدًا + عَنِ الْمَسْجِدِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '10. [Сатҳи 1 · Сохтани ҷумла] Ҷумларо созед: «Хонаи бобои мо аз масҷид дур нест»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Изофаи بَيْتُ جَدِّنَا («хонаи бобои мо»), сипас لَيْسَ + хабар дар насб بَعِيدًا + عَنِ الْمَسْجِدِ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'reading', 'reading_comprehension',
    '11. [Уровень 1 · Чтение] Прочитайте текст и ответьте: кем работает дядя Тарика?',
    'يَسْكُنُ طَارِقٌ مَعَ أُسْرَتِهِ فِي شَقَّةٍ وَاسِعَةٍ قَرِيبَةٍ مِنَ الْمَسْجِدِ. لَهُ أَخَوَانِ كَبِيرَانِ وَأُخْتٌ صَغِيرَةٌ. وَالِدُهُ طَبِيبٌ مَشْهُورٌ، وَلٰكِنَّ عَمَّهُ مُهَنْدِسٌ فِي شَرِكَةٍ كَبِيرَةٍ. الْجَوُّ الْيَوْمَ بَارِدٌ قَلِيلًا، وَلَيْسَ حَارًّا.',
    '{"placement_tier":1,"options":["مُهَنْدِسٌ فِي شَرِكَةٍ كَبِيرَةٍ","طَبِيبٌ مَشْهُورٌ","مُعَلِّمٌ فِي الْمَسْجِدِ","طَالِبٌ فِي الْجَامِعَةِ"],"correct":0}'::jsonb,
    'В тексте сказано: «وَالِدُهُ طَبِيبٌ مَشْهُورٌ، وَلٰكِنَّ عَمَّهُ مُهَنْدِسٌ فِي شَرِكَةٍ كَبِيرَةٍ» — отец врач, а дядя (عَمُّهُ) — инженер в крупной компании.',
    3, true, 'published', 115
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '11. [1-daraja · Oʻqish] Matnni oʻqing va javob bering: Toriqning amakisi kim boʻlib ishlaydi?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Matnda: «وَالِدُهُ طَبِيبٌ مَشْهُورٌ، وَلٰكِنَّ عَمَّهُ مُهَنْدِسٌ فِي شَرِكَةٍ كَبِيرَةٍ» — otasi shifokor, amakisi (عَمُّهُ) esa katta kompaniyada muhandis.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '11. [1-даража · Ўқиш] Матнни ўқинг ва жавоб беринг: Ториқнинг амакиси ким бўлиб ишлайди?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Матнда: «وَالِدُهُ طَبِيبٌ مَشْهُورٌ، وَلٰكِنَّ عَمَّهُ مُهَنْدِسٌ فِي شَرِكَةٍ كَبِيرَةٍ» — отаси шифокор, амакиси (عَمُّهُ) эса катта компанияда муҳандис.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '11. [1 нче дәрәҗә · Уку] Текстны укыгыз һәм җавап бирегез: Тарикның абыйсы (әтисенең энесе/абыйсы) кем булып эшли?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Текстта: «وَالِدُهُ طَبِيبٌ مَشْهُورٌ، وَلٰكِنَّ عَمَّهُ مُهَنْدِسٌ فِي شَرِكَةٍ كَبِيرَةٍ» — әтисе табиб, ә абыйсы (عَمُّهُ) зур компаниядә инженер.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '11. [Сатҳи 1 · Хониш] Матнро хонед ва ҷавоб диҳед: амаки Ториқ чӣ кор мекунад?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Дар матн омадааст: «وَالِدُهُ طَبِيبٌ مَشْهُورٌ، وَلٰكِنَّ عَمَّهُ مُهَنْدِسٌ فِي شَرِكَةٍ كَبِيرَةٍ» — падараш табиб, аммо амакаш (عَمُّهُ) муҳандис аст.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'reading', 'reading_comprehension',
    '12. [Уровень 1 · Чтение] Сколько всего детей (включая самого Тарика) в семье и какая сегодня погода?',
    'يَسْكُنُ طَارِقٌ مَعَ أُسْرَتِهِ فِي شَقَّةٍ وَاسِعَةٍ قَرِيبَةٍ مِنَ الْمَسْجِدِ. لَهُ أَخَوَانِ كَبِيرَانِ وَأُخْتٌ صَغِيرَةٌ. وَالِدُهُ طَبِيبٌ مَشْهُورٌ، وَلٰكِنَّ عَمَّهُ مُهَنْدِسٌ فِي شَرِكَةٍ كَبِيرَةٍ. الْجَوُّ الْيَوْمَ بَارِدٌ قَلِيلًا، وَلَيْسَ حَارًّا.',
    '{"placement_tier":1,"options":["Четверо детей; сегодня прохладно, не жарко","Трое детей; сегодня очень жарко","Двое детей; сегодня прохладно","Пятеро детей; сегодня ветрено и жарко"],"correct":0}'::jsonb,
    'У Тарика 2 старших брата (أَخَوَانِ — двойственное число) и 1 младшая сестра + сам Тарик = 4 ребёнка. Погода: بَارِدٌ قَلِيلًا، وَلَيْسَ حَارًّا.',
    3, true, 'published', 116
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '12. [1-daraja · Oʻqish] Oilada jami nechta farzand (Toriqning oʻzi bilan birga) bor va bugun ob-havo qanday?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Toriqning 2 akasi (أَخَوَانِ — ikkilik) va 1 singlisi + oʻzi = 4 farzand. Ob-havo: بَارِدٌ قَلِيلًا، وَلَيْسَ حَارًّا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'uz', '{"options":["Toʻrt nafar farzand; bugun biroz salqin, issiq emas","Uch nafar farzand; bugun juda issiq","Ikki nafar farzand; bugun salqin","Besh nafar farzand; bugun shamolli va issiq"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '12. [1-даража · Ўқиш] Оилада жами нечта фарзанд (Ториқнинг ўзи билан бирга) бор ва бугун об-ҳаво қандай?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Ториқнинг 2 акаси (أَخَوَانِ — иккилик) ва 1 синглиси + ўзи = 4 фарзанд. Об-ҳаво: بَارِدٌ قَلِيلًا، وَلَيْسَ حَارًّا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'uz-Cyrl', '{"options":["Тўрт нафар фарзанд; бугун бироз салқин, иссиқ эмас","Уч нафар фарзанд; бугун жуда иссиқ","Икки нафар фарзанд; бугун салқин","Беш нафар фарзанд; бугун шамолли ва иссиқ"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '12. [1 нче дәрәҗә · Уку] Гаиләдә барысы ничә бала (Тарикны да кертеп) бар һәм бүген һава торышы нинди?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Тарикның 2 абыйсы (أَخَوَانِ — икелек сан) һәм 1 сеңлесе + үзе = 4 бала. Һава торышы: بَارِدٌ قَلِيلًا، وَلَيْسَ حَارًّا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'tt', '{"options":["Дүрт бала; бүген бераз салкын, эссе түгел","Өч бала; бүген бик эссе","Ике бала; бүген салкын","Биш бала; бүген җилле һәм эссе"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '12. [Сатҳи 1 · Хониш] Дар оила ҳамагӣ чанд фарзанд (бо худи Ториқ) ҳаст ва имрӯз ҳаво чӣ гуна аст?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Ториқ 2 бародари калон (أَخَوَانِ) ва 1 хоҳари хурд дорад + худи ӯ = 4 фарзанд. Ҳаво: بَارِدٌ قَلِيلًا، وَلَيْسَ حَارًّا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'payload_json', 'tg', '{"options":["Чор фарзанд; имрӯз каме сард аст, гарм нест","Се фарзанд; имрӯз бисёр гарм аст","Ду фарзанд; имрӯз сард аст","Панҷ фарзанд; имрӯз шамолӣ ва гарм аст"]}', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '13. [Уровень 2] Выберите верную форму глагола настоящего времени для обращения к женщине (أَنْتِ) и падеж прямого дополнения («читаешь ли ты арабскую книгу каждый день?»):',
    'يَا مَرْيَمُ، هَلْ ___ ___ الْعَرَبِيَّ كُلَّ يَوْمٍ؟',
    '{"placement_tier":2,"options":["تَقْرَئِينَ الْكِتَابَ","تَقْرَأُ الْكِتَابَ","تَقْرَئِينَ الْكِتَابُ","يَقْرَئِينَ الْكِتَابَ"],"correct":0}'::jsonb,
    'Для 2-го лица ж.р. (أَنْتِ) глагол настоящего времени имеет форму تَـ...ِينَ (تَقْرَئِينَ), а прямое дополнение стоит в винительном падеже (الْكِتَابَ).',
    3, true, 'published', 117
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '13. [2-daraja] Ayol kishiga murojaat (أَنْتِ) uchun hozirgi zamon feʼli va toʻldiruvchi kelishigini tanlang («har kuni arabcha kitobni oʻqiysanmi?»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', '2-shaxs muannas (أَنْتِ) uchun hozirgi zamon feʼli تَـ...ِينَ (تَقْرَئِينَ) shaklida, vositasiz toʻldiruvchi esa tushum kelishigida (الْكِتَابَ) keladi.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '13. [2-даража] Аёл кишига мурожаат (أَنْتِ) учун ҳозирги замон феъли ва тўлдирувчи келишигини танланг («ҳар куни арабча китобни ўқийсанми?»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', '2-шахс муаннас (أَنْتِ) учун ҳозирги замон феъли تَـ...ِينَ (تَقْرَئِينَ) шаклида, воситасиз тўлдирувчи эса тушум келишигида (الْكِتَابَ) келади.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '13. [2 нче дәрәҗә] Хатын-кызга мөрәҗәгать (أَنْتِ) өчен хәзерге заман фигылен һәм туры тәмамлык килешен сайлагыз («син көн саен гарәп китабын укыйсыңмы?»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', '2 нче зат хатын-кыз өчен (أَنْتِ) хәзерге заман фигыле تَـ...ِينَ (تَقْرَئِينَ) формасында, ә туры тәмамлык төшем килешендә (الْكِتَابَ) килә.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '13. [Сатҳи 2] Шакли дурусти феъли замони ҳозира барои муроҷиат ба зан (أَنْتِ) ва падежи пуркунандаро интихоб кунед («оё ҳар рӯз китоби арабиро мехонӣ?»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Барои шахси 2-юми занона (أَنْتِ) феъл шакли تَـ...ِينَ (تَقْرَئِينَ) дорад ва пуркунандаи бевосита дар насб (الْكِتَابَ) меояд.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '14. [Уровень 2] Выберите правильное отрицание прошедшего времени и слитное местоимение-дополнение («Эта история красивая, но я не слышал её до сегодняшнего дня»):',
    'هٰذِهِ الْقِصَّةُ جَمِيلَةٌ، وَلٰكِنِّي ___ ___ قَبْلَ الْيَوْمِ.',
    '{"placement_tier":2,"options":["مَا سَمِعْتُهَا","لَيْسَ سَمِعْتُهَا","مَا سَمِعْتُهُ","لَا سَمِعْتُهَا"],"correct":0}'::jsonb,
    'Глагол прошедшего времени отрицается частицей مَا (не لَيْسَ и не لَا), а слово الْقِصَّةُ женского рода, поэтому присоединяется ـهَا: مَا سَمِعْتُهَا.',
    3, true, 'published', 118
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '14. [2-daraja] Oʻtgan zamon inkori va feʼlga qoʻshilgan olmoshni tanlang («Bu qissa goʻzal, lekin men uni bugungacha eshitmaganman»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Oʻtgan zamon feʼli مَا bilan inkor qilinadi, الْقِصَّةُ muannas boʻlgani uchun ـهَا qoʻshiladi: مَا سَمِعْتُهَا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '14. [2-даража] Ўтган замон инкори ва феълга қўшилган олмошни танланг («Бу қисса гўзал, лекин мен уни бугунгача эшитмаганман»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Ўтган замон феъли مَا билан инкор қилинади, الْقِصَّةُ муаннас бўлгани учун ـهَا қўшилади: مَا سَمِعْتُهَا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '14. [2 нче дәрәҗә] Үткән заман инкәрен һәм фигыльгә ялганган алмашлыкны сайлагыз («Бу хикәя гүзәл, ләкин мин аны бүгенгә кадәр ишетмәдем»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Үткән заман фигыле مَا белән инкәр ителә, الْقِصَّةُ хатын-кыз затында булганлыктан ـهَا кушыла: مَا سَمِعْتُهَا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '14. [Сатҳи 2] Инкори замони гузашта ва ҷонишини пайваст ба феълро интихоб кунед («Ин қисса зебост, аммо ман онро пеш аз имрӯз нашунидаам»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Феъли замони гузашта бо مَا инкор мешавад ва чун الْقِصَّةُ занона аст, ـهَا пайваст мешавад: مَا سَمِعْتُهَا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '15. [Уровень 2] Выберите правильные формы глагола-связки «كَانَ» («Путешествие было долгим, но мы были в порядке после отдыха»):',
    '___ السَّفَرُ طَوِيلًا، وَلٰكِنْ ___ بِخَيْرٍ بَعْدَ الرَّاحَةِ.',
    '{"placement_tier":2,"options":["كَانَ ... كُنَّا","كَانَ ... كَانْنَا","كَانَتْ ... كُنَّا","كَانَ ... كُنْتُمْ"],"correct":0}'::jsonb,
    'Для السَّفَرُ (м.р.) используется كَانَ, а для 1-го лица мн.ч. («мы были») коренной алиф выпадает и получается كُنَّا (не كَانْنَا).',
    3, true, 'published', 119
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '15. [2-daraja] «كَانَ» bogʻlama feʼlining toʻgʻri shakllarini tanlang («Safar uzoq boʻldi, lekin dam olgach yaxshi boʻldik»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'السَّفَرُ (muzakkar) uchun كَانَ, 1-shaxs koʻplik («biz edik») uchun esa oʻzak alif tushib كُنَّا hosil boʻladi.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '15. [2-даража] «كَانَ» боғлама феълининг тўғри шаклларини танланг («Сафар узоқ бўлди, лекин дам олгач яхши бўлдик»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'السَّفَرُ (музаккар) учун كَانَ, 1-шахс кўплик («биз эдик») учун эса ўзак алиф тушиб كُنَّا ҳосил бўлади.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '15. [2 нче дәрәҗә] «كَانَ» фигыленең дөрес формаларын сайлагыз («Сәфәр озын булды, ләкин ялдан соң без яхшы идек»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'السَّفَرُ (ир-ат заты) өчен كَانَ, ә 1 нче зат күплек («без идек») өчен тамыр әлифе төшеп كُنَّا ясала.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '15. [Сатҳи 2] Шаклҳои дурусти феъли «كَانَ»-ро интихоб кунед («Сафар дароз буд, аммо мо пас аз истироҳат хуб будем»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Барои السَّفَرُ (мардона) كَانَ меояд, ва барои «мо будем» алиф афтода كُنَّا мешавад.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '16. [Уровень 2] Выберите верные формы повелительного наклонения для группы (أَنْتُمْ): «О ученики, поймите урок хорошо и запишите примеры в ваши тетради!»:',
    'يَا طُلَّابُ، ___ الدَّرْسَ جَيِّدًا وَ___ الْأَمْثِلَةَ فِي دَفَاتِرِكُمْ!',
    '{"placement_tier":2,"options":["افْهَمُوا ... اكْتُبُوا","افْهَمْ ... اكْتُبْ","تَفْهَمُونَ ... تَكْتُبُونَ","أُفْهَمُوا ... إِكْتُبُوا"],"correct":0}'::jsonb,
    'Повелительное наклонение для أَنْتُمْ образуется с соединительной хамзой и окончанием ـُوا (нун отпадает): اِفْهَمُوا (от يَفْهَمُ) и اُكْتُبُوا (от يَكْتُبُ).',
    3, true, 'published', 120
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '16. [2-daraja] Guruhga (أَنْتُمْ) qaratilgan buyruq mayli shakllarini tanlang: «Ey oʻquvchilar, darsni yaxshi tushuninglar va misollarni daftarlaringizga yozinglar!»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'أَنْتُمْ uchun buyruq mayli vasla hamza va ـُوا qoʻshimchasi bilan yasaladi (nun tushadi): اِفْهَمُوا va اُكْتُبُوا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '16. [2-даража] Гуруҳга (أَنْتُمْ) қаратилган буйруқ майли шаклларини танланг: «Эй ўқувчилар, дарсни яхши тушунинглар ва мисолларни дафтарларингизга ёзинглар!»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'أَنْتُمْ учун буйруқ майли васла ҳамза ва ـُوا қўшимчаси билан ясалади (нун тушади): اِفْهَمُوا ва اُكْتُبُوا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '16. [2 нче дәрәҗә] Төркемгә (أَنْتُمْ) карата боерык фигыль формаларын сайлагыз: «Әй укучылар, дәресне яхшы аңлагыз һәм мисалларны дәфтәрләрегезгә языгыз!»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'أَنْتُمْ өчен боерык фигыль бәйләүче хәмзә һәм ـُوا кушымчасы белән ясала (нүн төшә): اِفْهَمُوا һәм اُكْتُبُوا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '16. [Сатҳи 2] Шаклҳои дурусти феъли амр барои гурӯҳ (أَنْتُمْ)-ро интихоб кунед: «Эй донишҷӯён, дарсро хуб фаҳмед ва мисолҳоро дар дафтарҳоятон нависед!»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Феъли амр барои أَنْتُمْ бо ҳамзаи васл ва пасванди ـُوا (бе нун) сохта мешавад: اِفْهَمُوا ва اُكْتُبُوا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '17. [Уровень 2] Запрет (لَا النَّاهِيَةُ) усекает глагол (джазм). Выберите правильную пару: «Друг мой, не опаздывай на урок, и братья мои, не ленитесь в учёбе!»:',
    'يَا صَدِيقِي، لَا ___ عَنِ الدَّرْسِ، وَيَا إِخْوَانِي، لَا ___ فِي الطَّلَبِ!',
    '{"placement_tier":2,"options":["تَتَأَخَّرْ ... تَكْسَلُوا","تَتَأَخَّرُ ... تَكْسَلُونَ","تَتَأَخَّرَ ... تَكْسَلُوا","تَتَأَخَّرْ ... تَكْسَلُونَ"],"correct":0}'::jsonb,
    'После запретительной لَا глагол в ед.ч. получает сукун (لَا تَتَأَخَّرْ), а во мн.ч. отпадает конечный нун (لَا تَكْسَلُوا).',
    4, true, 'published', 121
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '17. [2-daraja] Taqiq yuklamasi (لَا النَّاهِيَةُ) feʼlni jazm qiladi. Toʻgʻri juftlikni tanlang: «Doʻstim, darsga kechikma, birodarlarim, ilm olishda dangasalik qilmanglar!»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Taqiq لَا sidan keyin birlik feʼl sukun oladi (لَا تَتَأَخَّرْ), koʻplikda esa oxirgi nun tushadi (لَا تَكْسَلُوا).', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '17. [2-даража] Тақиқ юкламаси (لَا النَّاهِيَةُ) феълни жазм қилади. Тўғри жуфтликни танланг: «Дўстим, дарсга кечикма, биродарларим, илм олишда дангасалик қилманглар!»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Тақиқ لَا сидан кейин бирлик феъл сукун олади (لَا تَتَأَخَّرْ), кўпликда эса охирги нун тушади (لَا تَكْسَلُوا).', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '17. [2 нче дәрәҗә] Тыю кисәкчәсе (لَا النَّاهِيَةُ) фигыльне җәземли. Дөрес парны сайлагыз: «Дустым, дәрескә соңга калма, кардәшләрем, укуда ялкауланмагыз!»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Тыючы لَا дан соң берлек фигыль сүкүн ала (لَا تَتَأَخَّرْ), ә күплектә ахыргы нүн төшә (لَا تَكْسَلُوا).', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '17. [Сатҳи 2] Ҳиссачаи наҳй (لَا النَّاهِيَةُ) феълро ҷазм мекунад. Ҷуфти дурустро интихоб кунед: «Дӯстам, ба дарс дер накун, ва бародаронам, дар талаби илм танбалӣ накунед!»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Пас аз لَا-и наҳй феъли танҳо сукун мегирад (لَا تَتَأَخَّرْ) ва дар ҷамъ нуни охир меафтад (لَا تَكْسَلُوا).', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '18. [Уровень 2] Выберите верную пару частиц отрицания и окончаний глаголов («Вчера Халид не пошёл на рынок, а завтра он не оставит повторение»):',
    'أَمْسِ ___ ___ خَالِدٌ إِلَى السُّوقِ، وَغَدًا ___ ___ الْمُرَاجَعَةَ.',
    '{"placement_tier":2,"options":["لَمْ يَذْهَبْ ... لَنْ يَتْرُكَ","لَنْ يَذْهَبَ ... لَمْ يَتْرُكْ","لَمْ يَذْهَبُ ... لَنْ يَتْرُكُ","مَا يَذْهَبْ ... لَا يَتْرُكَ"],"correct":0}'::jsonb,
    'لَمْ отрицает прошлое и ставит глагол в джазм с сукуном (لَمْ يَذْهَبْ); لَنْ отрицает будущее и ставит глагол в насб с фатхой (لَنْ يَتْرُكَ).',
    4, true, 'published', 122
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '18. [2-daraja] Inkor yuklamalari va feʼl oxirlarining toʻgʻri juftligini tanlang («Kecha Xolid bozorga bormadi, ertaga esa takrorlashni tashlamaydi»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'لَمْ oʻtgan zamonni inkor qilib feʼlni sukunli (jazm) qiladi (لَمْ يَذْهَبْ); لَنْ kelasi zamonni inkor qilib fathali (nasb) qiladi (لَنْ يَتْرُكَ).', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '18. [2-даража] Инкор юкламалари ва феъл охирларининг тўғри жуфтлигини танланг («Кеча Холид бозорга бормади, эртага эса такрорлашни ташламайди»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'لَمْ ўтган замонни инкор қилиб феълни сукунли (жазм) қилади (لَمْ يَذْهَبْ); لَنْ келаси замонни инкор қилиб фатҳали (насб) қилади (لَنْ يَتْرُكَ).', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '18. [2 нче дәрәҗә] Инкәр кисәкчәләре һәм фигыль ахырларының дөрес парын сайлагыз («Кичә Халид базарга бармады, ә иртәгә ул кабатлауны ташламаячак»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'لَمْ үткән заманны инкәр итә һәм фигыльгә сүкүн куя (لَمْ يَذْهَبْ); لَنْ киләчәк заманны инкәр итә һәм фәтха куя (لَنْ يَتْرُكَ).', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '18. [Сатҳи 2] Ҷуфти дурусти ҳиссачаҳои инкор ва охири феълҳоро интихоб кунед («Дирӯз Холид ба бозор нарафт ва фардо такрорро тарк нахоҳад кард»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'لَمْ гузаштаро инкор карда сукун медиҳад (لَمْ يَذْهَبْ); لَنْ ояндаро инкор карда фатҳа медиҳад (لَنْ يَتْرُكَ).', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '19. [Уровень 2] Выберите верные глагольные формы после связок с «أَنْ» («Ученик должен организовать своё время прежде чем начнётся экзамен»):',
    'يَجِبُ ___ ___ الطَّالِبُ وَقْتَهُ قَبْلَ ___ ___ الِامْتِحَانُ.',
    '{"placement_tier":2,"options":["أَنْ يُنَظِّمَ ... أَنْ يَبْدَأَ","أَنْ يُنَظِّمُ ... أَنْ يَبْدَأُ","أَنْ يُنَظِّمْ ... أَنْ يَبْدَأْ","أَنَّ يُنَظِّمَ ... أَنَّ يَبْدَأَ"],"correct":0}'::jsonb,
    'Частица أَنْ (с сукуном, перед глаголом) ставит глагол настоящего времени в винительное наклонение (насб — фатха на конце): أَنْ يُنَظِّمَ и قَبْلَ أَنْ يَبْدَأَ.',
    4, true, 'published', 123
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '19. [2-daraja] «أَنْ» bogʻlovchisidan keyingi toʻgʻri feʼl shakllarini tanlang («Imtihon boshlanishidan oldin oʻquvchi vaqtini tartibga solishi kerak»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Feʼldan oldin keluvchi أَنْ yuklamasi hozirgi zamon feʼlini nasb (oxirida fatha) holatiga qoʻyadi: أَنْ يُنَظِّمَ va قَبْلَ أَنْ يَبْدَأَ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '19. [2-даража] «أَنْ» боғловчисидан кейинги тўғри феъл шаклларини танланг («Имтиҳон бошланишидан олдин ўқувчи вақтини тартибга солиши керак»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Феълдан олдин келувчи أَنْ юкламаси ҳозирги замон феълини насб (охирида фатҳа) ҳолатига қўяди: أَنْ يُنَظِّمَ ва قَبْلَ أَنْ يَبْدَأَ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '19. [2 нче дәрәҗә] «أَنْ» теркәгеченнән соң дөрес фигыль формаларын сайлагыз («Имтихан башланыр алдыннан укучы вакытын тәртипкә салырга тиеш»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Фигыль алдыннан килүче أَنْ кисәкчәсе хәзерге заман фигылен нәсеб (ахырда фәтха) хәленә куя: أَنْ يُنَظِّمَ һәм قَبْلَ أَنْ يَبْدَأَ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '19. [Сатҳи 2] Шаклҳои дурусти феълро пас аз «أَنْ» интихоб кунед («Донишҷӯ бояд пеш аз оғоз шудани имтиҳон вақти худро ба тартиб дарорад»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Ҳиссачаи أَنْ пеш аз феъл онро ба ҳолати насб (фатҳа дар охир) мегузорад: أَنْ يُنَظِّمَ ва قَبْلَ أَنْ يَبْدَأَ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'grammar_vocab', 'grammar_choice',
    '20. [Уровень 2] Выберите правильные относительные местоимения («Это те ученики, которые старались, а это та сура, которую я выучил»):',
    'هٰؤُلَاءِ هُمُ الطُّلَّابُ ___ اجْتَهَدُوا، وَهٰذِهِ هِيَ السُّورَةُ ___ حَفِظْتُهَا.',
    '{"placement_tier":2,"options":["الَّذِينَ ... الَّتِي","الَّذِي ... الَّتِي","الَّذِينَ ... الَّذِي","الَّتِي ... الَّذِينَ"],"correct":0}'::jsonb,
    'Для мн.ч. разумных лиц м.р. (الطُّلَّابُ) используется الَّذِينَ, а для ед.ч. ж.р. (السُّورَةُ) — الَّتِي.',
    4, true, 'published', 124
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '20. [2-daraja] Toʻgʻri nisbiy olmoshlarni tanlang («Bular harakat qilgan oʻquvchilardir, bu esa men yodlagan suradir»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Aqlli muzakkar koʻplik (الطُّلَّابُ) uchun الَّذِينَ, birlik muannas (السُّورَةُ) uchun esa الَّتِي ishlatiladi.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '20. [2-даража] Тўғри нисбий олмошларни танланг («Булар ҳаракат қилган ўқувчилардир, бу эса мен ёдлаган сурадир»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Ақлли музаккар кўплик (الطُّلَّابُ) учун الَّذِينَ, бирлик муаннас (السُّورَةُ) учун эса الَّتِي ишлатилади.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '20. [2 нче дәрәҗә] Дөрес мөнәсәбәт алмашлыкларын сайлагыз («Болар тырышкан укучылар, ә бу мин ятлаган сүрә»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Акыллы ир-ат заты күплеге (الطُّلَّابُ) өчен الَّذِينَ, ә берлек хатын-кыз заты (السُّورَةُ) өчен الَّتِي кулланыла.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '20. [Сатҳи 2] Ҷонишинҳои нисбии дурустро интихоб кунед («Инҳо он донишҷӯёнанд, ки кӯшиш карданд, ва ин ҳамон сураест, ки ман ҳифз кардам»):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Барои ҷамъи мардонаи оқил (الطُّلَّابُ) الَّذِينَ ва барои танҳои занона (السُّورَةُ) الَّتِي меояд.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'listening', 'listen_pick',
    '21. [Уровень 2 · Аудирование] Прослушайте высказывание и выберите правильный вывод на арабском языке:',
    NULL,
    '{"placement_tier":2,"tts_text":"سَافَرَ أَخِي إِلَى الْقَاهِرَةِ قَبْلَ شَهْرٍ، وَلٰكِنَّهُ سَيَرْجِعُ إِلَيْنَا فِي نِهَايَةِ هٰذَا الْأُسْبُوعِ إِنْ شَاءَ اللَّهُ.","options":["أَخُوهُ سَافَرَ فِي الْمَاضِي وَسَيَعُودُ قَرِيبًا","أَخُوهُ لَمْ يُسَافِرْ بَعْدُ وَسَيُسَافِرُ غَدًا","أَخُوهُ رَجَعَ قَبْلَ شَهْرٍ مِنَ الْقَاهِرَةِ","أَخُوهُ لَنْ يَرْجِعَ هٰذَا الْعَامَ"],"correct":0}'::jsonb,
    'Прозвучало: «Мой брат уехал в Каир месяц назад (قَبْلَ شَهْرٍ), но вернётся к нам в конце этой недели (سَيَرْجِعُ)». Значит: أَخُوهُ سَافَرَ فِي الْمَاضِي وَسَيَعُودُ قَرِيبًا.',
    4, true, 'published', 125
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '21. [2-daraja · Tinglash] Fikrni tinglang va arab tilidagi toʻgʻri xulosani tanlang:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Eshitildi: «Akam bir oy oldin Qohiraga safar qildi (قَبْلَ شَهْرٍ), lekin shu hafta oxirida qaytadi (سَيَرْجِعُ)». Demak: أَخُوهُ سَافَرَ فِي الْمَاضِي وَسَيَعُودُ قَرِيبًا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '21. [2-даража · Тинглаш] Фикрни тингланг ва араб тилидаги тўғри хулосани танланг:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Эшитилди: «Акам бир ой олдин Қоҳирага сафар қилди (قَبْلَ شَهْرٍ), лекин шу ҳафта охирида қайтади (سَيَرْجِعُ)». Демак: أَخُوهُ سَافَرَ فِي الْمَاضِي وَسَيَعُودُ قَرِيبًا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '21. [2 нче дәрәҗә · Тыңлау] Фикерне тыңлагыз һәм гарәп телендәге дөрес нәтиҗәне сайлагыз:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Яңгырады: «Абыем бер ай элек Каһирәгә китте (قَبْلَ شَهْرٍ), ләкин бу атна ахырында кайтачак (سَيَرْجِعُ)». Димәк: أَخُوهُ سَافَرَ فِي الْمَاضِي وَسَيَعُودُ قَرِيبًا.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '21. [Сатҳи 2 · Шунавоӣ] Суханро гӯш кунед ва хулосаи дурустро ба забони арабӣ интихоб кунед:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Шунида шуд: «Бародарам як моҳ пеш ба Қоҳира сафар кард (قَبْلَ شَهْرٍ), аммо дар охири ин ҳафта бармегардад (سَيَرْجِعُ)».', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'writing', 'build_sentence',
    '22. [Уровень 2 · Сборка] Соберите предложение: «Я хочу понять Коран, поэтому изучаю арабский язык» (есть лишние слова):',
    NULL,
    '{"placement_tier":2,"target_tokens":["أُرِيدُ","أَنْ","أَفْهَمَ","الْقُرْآنَ،","لِذٰلِكَ","أَتَعَلَّمُ","الْعَرَبِيَّةَ."],"distractors":["أَفْهَمُ","أَنَّ","يَتَعَلَّمُ"]}'::jsonb,
    'После أُرِيدُ أَنْ глагол стоит с фатхой (أَفْهَمَ), затем связка следствия لِذٰلِكَ («поэтому») и глагол 1-го лица أَتَعَلَّمُ.',
    4, true, 'published', 126
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '22. [2-daraja · Gap tuzish] Gapni tuzing: «Men Qurʼonni tushunishni xohlayman, shuning uchun arab tilini oʻrganaman» (ortiqcha soʻzlar bor):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'أُرِيدُ أَنْ dan keyin feʼl fatha bilan (أَفْهَمَ), soʻng natija bogʻlovchisi لِذٰلِكَ («shuning uchun») va 1-shaxs feʼli أَتَعَلَّمُ keladi.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '22. [2-даража · Гап тузиш] Гапни тузинг: «Мен Қуръонни тушунишни хоҳлайман, шунинг учун араб тилини ўрганаман» (ортиқча сўзлар бор):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'أُرِيدُ أَنْ дан кейин феъл фатҳа билан (أَفْهَمَ), сўнг натижа боғловчиси لِذٰلِكَ («шунинг учун») ва 1-шахс феъли أَتَعَلَّمُ келади.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '22. [2 нче дәрәҗә · Җөмлә төзү] Җөмләне төзегез: «Мин Коръәнне аңларга телим, шуңа күрә гарәп телен өйрәнәм» (артык сүзләр бар):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'أُرِيدُ أَنْ дан соң фигыль фәтха белән (أَفْهَمَ), аннары لِذٰلِكَ («шуңа күрә») һәм 1 нче зат фигыле أَتَعَلَّمُ килә.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '22. [Сатҳи 2 · Сохтани ҷумла] Ҷумларо созед: «Ман мехоҳам Қуръонро фаҳмам, бинобар ин забони арабиро меомӯзам» (калимаҳои зиёдатӣ ҳастанд):', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Пас аз أُرِيدُ أَنْ феъл бо фатҳа меояд (أَفْهَمَ), сипас пайвандаки لِذٰلِكَ («бинобар ин») ва феъли шахси 1-ум أَتَعَلَّمُ.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'writing', 'build_sentence',
    '23. [Уровень 2 · Сборка] Соберите предложение: «Если будешь повторять слова каждый день, ты не забудешь их»:',
    NULL,
    '{"placement_tier":2,"target_tokens":["إِذَا","رَاجَعْتَ","الْكَلِمَاتِ","كُلَّ","يَوْمٍ،","فَلَنْ","تَنْسَاهَا."],"distractors":["فَلَمْ","الْكَلِمَاتُ","تَنْسَاهُ"]}'::jsonb,
    'Условие إِذَا + прошедшее время رَاجَعْتَ + الْكَلِمَاتِ (мн.ч. неразумных = ж.р. ед.ч., поэтому далее ـهَا: فَلَنْ تَنْسَاهَا, а не ـهُ и не لَمْ).',
    4, true, 'published', 127
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '23. [2-daraja · Gap tuzish] Gapni tuzing: «Agar soʻzlarni har kuni takrorlasang, ularni unutmaysan»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'إِذَا sharti + oʻtgan zamon رَاجَعْتَ + الْكَلِمَاتِ (aqlsiz koʻplik = birlik muannas, shuning uchun ـهَا: فَلَنْ تَنْسَاهَا).', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '23. [2-даража · Гап тузиш] Гапни тузинг: «Агар сўзларни хар куни такрорласанг, уларни унутмайсан»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'إِذَا шарти + ўтган замон رَاجَعْتَ + الْكَلِمَاتِ (ақлсиз кўплик = бирлик муаннас, шунинг учун ـهَا: فَلَنْ تَنْسَاهَا).', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '23. [2 нче дәрәҗә · Җөмлә төзү] Җөмләне төзегез: «Әгәр сүзләрне көн саен кабатласаң, аларны онытмаячаксың»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'إِذَا шарты + үткән заман رَاجَعْتَ + الْكَلِمَاتِ (акылсыз күплек = берлек хатын-кыз заты, шуңа ـهَا: فَلَنْ تَنْسَاهَا).', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '23. [Сатҳи 2 · Сохтани ҷумла] Ҷумларо созед: «Агар калимаҳоро ҳар рӯз такрор кунӣ, онҳоро фаромӯш нахоҳӣ кард»:', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Шарти إِذَا + замони гузашта رَاجَعْتَ + الْكَلِمَاتِ (ҷамъи ғайриоқил = танҳои занона, аз ин рӯ ـهَا: فَلَنْ تَنْسَاهَا).', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'reading', 'reading_comprehension',
    '24. [Уровень 2 · Чтение без огласовок] Прочитайте текст и выберите верный ответ на арабском: что помогло Юсуфу преодолеть трудность?',
    'كان يوسف طالبا مجتهدا في المستوى الثاني. في بداية العام لم يستطع أن يفهم النصوص الطويلة بدون حركات، ولكنه لم ييأس، بل وضع لنفسه خطة واضحة: يراجع الكلمات صباحا، ويقرأ صفحة واحدة مساء، ويستمع إلى الحوارات قبل النوم. وبعد ستة أشهر استطاع أن يقرأ القصص القصيرة بسهولة، وبدأ يستعد للمستوى الثالث.',
    '{"placement_tier":2,"options":["الالتزام بخطة يومية للمراجعة والقراءة والاستماع","ترك القراءة والاكتفاء بحفظ القواعد فقط","السفر إلى بلد عربي لمدة أسبوع واحد","الانتقال المباشر إلى المستوى الثالث بدون مراجعة"],"correct":0}'::jsonb,
    'В тексте говорится, что Юсуф не отчаялся (لم ييأس), а составил чёткий ежедневный план: повторять слова утром, читать страницу вечером и слушать диалоги перед сном.',
    4, true, 'published', 128
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '24. [2-daraja · Harakatsiz oʻqish] Matnni oʻqing va arab tilidagi toʻgʻri javobni tanlang: Yusufga qiyinchilikni yengishda nima yordam berdi?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Matnda Yusuf umidsizlanmagani (لم ييأس), balki aniq kunlik reja tuzgani aytilgan: ertalab soʻz takrorlash, kechqurun bir sahifa oʻqish va uyqudan oldin dialog tinglash.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '24. [2-даража · Ҳаракатсиз ўқиш] Матнни ўқинг ва араб тилидаги тўғри жавобни танланг: Юсуфга қийинчиликни енгишда нима ёрдам берди?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Матнда Юсуф умидсизланмагани (لم ييأس), балки аниқ кунлик режа тузгани айтилган: эрталаб сўз такрорлаш, кечқурун бир саҳифа ўқиш ва уйқудан олдин диалог тинглаш.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '24. [2 нче дәрәҗә · Хәрәкәсез уку] Текстны укыгыз һәм гарәп телендәге дөрес җавапны сайлагыз: Йосыфка кыенлыкны җиңәргә нәрсә ярдәм итте?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Текстта Йосыфның өметсезлеккә бирелмәве (لم ييأس), ә ачык көндәлек план төзүе әйтелә: иртән сүзләр кабатлау, кичен бер бит уку һәм йоклар алдыннан диалоглар тыңлау.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '24. [Сатҳи 2 · Хониши бе ҳаракат] Матнро хонед ва ҷавоби дурустро ба арабӣ интихоб кунед: ба Юсуф чӣ кумак кард, ки душвориро паси сар кунад?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Дар матн гуфта шудааст, ки Юсуф ноумед нашуд (لم ييأس), балки нақшаи дақиқи ҳаррӯза кашид: субҳ такрор, бегоҳ хондани як саҳифа ва пеш аз хоб шунидани муколамаҳо.', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  INSERT INTO public.exercises (lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort)
  VALUES (
    NULL, 'reading', 'reading_comprehension',
    '25. [Уровень 2 · Чтение без огласовок] Какое утверждение о Юсуфе из этого текста является ВЕРНЫМ?',
    'كان يوسف طالبا مجتهدا في المستوى الثاني. في بداية العام لم يستطع أن يفهم النصوص الطويلة بدون حركات، ولكنه لم ييأس، بل وضع لنفسه خطة واضحة: يراجع الكلمات صباحا، ويقرأ صفحة واحدة مساء، ويستمع إلى الحوارات قبل النوم. وبعد ستة أشهر استطاع أن يقرأ القصص القصيرة بسهولة، وبدأ يستعد للمستوى الثالث.',
    '{"placement_tier":2,"options":["بعد نصف سنة صار يقرأ القصص القصيرة بسهولة","في بداية العام كان يفهم جميع النصوص الطويلة بسهولة","كان يستمع إلى الحوارات صباحا ويراجع الكلمات قبل النوم","توقف عن الدراسة بعد ستة أشهر"],"correct":0}'::jsonb,
    'В тексте: «وبعد ستة أشهر استطاع أن يقرأ القصص القصيرة بسهولة» — «через шесть месяцев (= полгода, نصف سنة) он смог легко читать короткие рассказы».',
    4, true, 'published', 129
  ) RETURNING id INTO v_ex_id;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz', '25. [2-daraja · Harakatsiz oʻqish] Ushbu matndan Yusuf haqidagi qaysi fikr TOʻGʻRI?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz', 'Matnda: «وبعد ستة أشهر استطاع أن يقرأ القصص القصيرة بسهولة» — «olti oydan (= yarim yil, نصف سنة) soʻng qisqa hikoyalarni oson oʻqiy oldi».', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'uz-Cyrl', '25. [2-даража · Ҳаракатсиз ўқиш] Ушбу матндан Юсуф ҳақидаги қайси фикр ТЎҒРИ?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'uz-Cyrl', 'Матнда: «وبعد ستة أشهر استطاع أن يقرأ القصص القصيرة بسهولة» — «олти ойдан (= ярим йил, نصف سنة) сўнг қисқа ҳикояларни осон ўқий олди».', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tt', '25. [2 нче дәрәҗә · Хәрәкәсез уку] Бу тексттан Йосыф турындагы кайсы фикер ДӨРЕС?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tt', 'Текстта: «وبعد ستة أشهر استطاع أن يقرأ القصص القصيرة بسهولة» — «алты айдан (= ярты ел, نصف سنة) соң ул кыска хикәяләрне җиңел укый башлады».', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'prompt_ru', 'tg', '25. [Сатҳи 2 · Хониши бе ҳаракат] Кадом гуфта дар бораи Юсуф аз ин матн ДУРУСТ аст?', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES ('exercise', v_ex_id::text, 'explanation', 'tg', 'Дар матн: «وبعد ستة أشهر استطاع أن يقرأ القصص القصيرة بسهولة» — «пас аз шаш моҳ (= ним сол, نصف سنة) тавонист қиссаҳои кӯтоҳро ба осонӣ хонад».', 'published') ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;

  -- 3. Обновляем запись Вступительного теста (сохраняя его UUID и историю попыток)
  SELECT id INTO v_exam_id
  FROM public.exams
  WHERE scope = 'placement' AND group_id IS NULL
  ORDER BY created_at ASC
  LIMIT 1;

  IF v_exam_id IS NOT NULL THEN
    UPDATE public.exams
    SET
      title = 'Вступительное тестирование · Определение уровня (Уровни 1–3)',
      config = '{"question_count": 25, "description": "Усиленная диагностика из 25 вопросов по программе Уровней 1 и 2 (порог 85% на каждую ступень, максимальный стартовый уровень — L3)."}'::jsonb,
      time_limit_min = 25,
      status = 'published'
    WHERE id = v_exam_id;

    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('exam', v_exam_id::text, 'title', 'uz', 'Kirish diagnostikasi · Darajani aniqlash (1–3-darajalar)', 'published'),
      ('exam', v_exam_id::text, 'title', 'uz-Cyrl', 'Кириш диагностикаси · Даражани аниқлаш (1–3-даражалар)', 'published'),
      ('exam', v_exam_id::text, 'title', 'tt', 'Кереш диагностикасы · Дәрәҗәне билгеләү (1–3 нче дәрәҗәләр)', 'published'),
      ('exam', v_exam_id::text, 'title', 'tg', 'Санҷиши воридшавӣ · Муайян кардани сатҳ (Сатҳҳои 1–3)', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = EXCLUDED.status;
  END IF;
END $$;

COMMIT;
