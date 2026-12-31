-- ============================================================================
-- ARABIC ROOM — Полная синхронизация словаря Уровня 1 с Книгой 1:
-- 1. Привязка 5 слов из Уровня 0 к их урокам Уровня 1 (مُفِيدٌ, عَمَلٌ, بَابٌ, عَلَّمَ, كَبِيرٌ) + примеры
-- 2. Перенос 3 слов в более ранние уроки (فَقَطْ→L7, نَظِيفٌ→L9, مَتَى→L19; старые→is_new=false)
-- 3. Добавление 6 недостающих слов (أُسْتَاذَةٌ, مِنْ أَيْنَ؟, جِدًّا, أَمْ, حَائِطٌ, بِكَمْ؟) с 5 языками и ElevenLabs v4
-- 4. Обновление 7 важных пар м.р./ж.р. (Вариант 1) с озвучкой обеих форм ElevenLabs v4
-- 5. Обновление заголовков секций словарей на всех 5 языках и инкремент content_version
-- ============================================================================

BEGIN;

DO $$
DECLARE
  v_w integer;
  v_ex integer;
  v_sec integer;
BEGIN
  -- ==========================================================================
  -- 1. ПРИВЯЗКА 5 СЛОВ ИЗ УРОВНЯ 0 К УРОКАМ УРОВНЯ 1 + ПРИМЕРЫ (5 ЯЗЫКОВ)
  -- ==========================================================================

  -- L06 (lesson_id=14): مُفِيدٌ (id=46)
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (14, 46, true, 'Полезный / полезная (مُفِيدٌ / مُفِيدَةٌ)', 11)
  ON CONFLICT (lesson_id, word_id) DO UPDATE
    SET is_new = true, context_note = EXCLUDED.context_note, sort = 11;

  IF NOT EXISTS (SELECT 1 FROM public.word_examples WHERE word_id = 46) THEN
    INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort)
    VALUES (46, 'هٰذَا دَرْسٌ مُفِيدٌ جِدًّا.', 'Этот урок очень полезный.', 1)
    RETURNING id INTO v_ex;
    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('word_example', v_ex::text, 'text', 'uz', 'Bu dars juda foydali.', 'published'),
      ('word_example', v_ex::text, 'text', 'uz-Cyrl', 'Бу дарс жуда фойдали.', 'published'),
      ('word_example', v_ex::text, 'text', 'tt', 'Бу дәрес бик файдалы.', 'published'),
      ('word_example', v_ex::text, 'text', 'tg', 'Ин дарс хеле муфид аст.', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';
  END IF;

  -- L07 (lesson_id=15): عَمَلٌ (id=29)
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (15, 29, true, 'Работа, дело, труд', 10)
  ON CONFLICT (lesson_id, word_id) DO UPDATE
    SET is_new = true, context_note = EXCLUDED.context_note, sort = 10;

  IF NOT EXISTS (SELECT 1 FROM public.word_examples WHERE word_id = 29) THEN
    INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort)
    VALUES (29, 'الْعَمَلُ الصَّالِحُ نَافِعٌ.', 'Благое дело полезно.', 1)
    RETURNING id INTO v_ex;
    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('word_example', v_ex::text, 'text', 'uz', 'Solih amal foydalidir.', 'published'),
      ('word_example', v_ex::text, 'text', 'uz-Cyrl', 'Солиҳ амал фойдалидир.', 'published'),
      ('word_example', v_ex::text, 'text', 'tt', 'Изге гамәл файдалы.', 'published'),
      ('word_example', v_ex::text, 'text', 'tg', 'Амали солеҳ муфид аст.', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';
  END IF;

  -- L09 (lesson_id=17): بَابٌ (id=2)
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (17, 2, true, 'Дверь (мн. ч. أَبْوَابٌ)', 10)
  ON CONFLICT (lesson_id, word_id) DO UPDATE
    SET is_new = true, context_note = EXCLUDED.context_note, sort = 10;

  IF NOT EXISTS (SELECT 1 FROM public.word_examples WHERE word_id = 2) THEN
    INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort)
    VALUES (2, 'بَابُ الْفَصْلِ مَفْتُوحٌ.', 'Дверь класса открыта.', 1)
    RETURNING id INTO v_ex;
    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('word_example', v_ex::text, 'text', 'uz', 'Sinf eshigi ochiq.', 'published'),
      ('word_example', v_ex::text, 'text', 'uz-Cyrl', 'Синф эшиги очиқ.', 'published'),
      ('word_example', v_ex::text, 'text', 'tt', 'Сыйныф ишеге ачык.', 'published'),
      ('word_example', v_ex::text, 'text', 'tg', 'Дари синф кушода аст.', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';
  END IF;

  -- L12 (lesson_id=20): عَلَّمَ (id=40)
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (20, 40, true, 'Обучил (пара تَعَلَّمَ ↔ عَلَّمَ)', 8)
  ON CONFLICT (lesson_id, word_id) DO UPDATE
    SET is_new = true, context_note = EXCLUDED.context_note, sort = 8;

  IF NOT EXISTS (SELECT 1 FROM public.word_examples WHERE word_id = 40) THEN
    INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort)
    VALUES (40, 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ.', 'Лучший из вас — тот, кто изучил Коран и обучил ему других.', 1)
    RETURNING id INTO v_ex;
    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('word_example', v_ex::text, 'text', 'uz', 'Sizlarning eng yaxshingiz — Qurʼonni oʻrgangan va boshqalarga oʻrgatgan kishidir.', 'published'),
      ('word_example', v_ex::text, 'text', 'uz-Cyrl', 'Сизларнинг энг яхшингиз — Қуръонни ўрганган ва бошқаларга ўргатган кишидир.', 'published'),
      ('word_example', v_ex::text, 'text', 'tt', 'Сезнең иң хәерлегез — Коръәнне өйрәнгән һәм башкаларга өйрәткән кеше.', 'published'),
      ('word_example', v_ex::text, 'text', 'tg', 'Беҳтарини шумо касест, ки Қуръонро омӯхт ва ба дигарон омӯзонд.', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';
  END IF;

  -- L25 (lesson_id=33): كَبِيرٌ (id=39)
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (33, 39, true, 'Большой, старший (пара كَبِيرٌ ↔ صَغِيرٌ)', 11)
  ON CONFLICT (lesson_id, word_id) DO UPDATE
    SET is_new = true, context_note = EXCLUDED.context_note, sort = 11;

  IF NOT EXISTS (SELECT 1 FROM public.word_examples WHERE word_id = 39) THEN
    INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort)
    VALUES (39, 'أَخِي الْكَبِيرُ طَبِيبٌ.', 'Мой старший брат — врач.', 1)
    RETURNING id INTO v_ex;
    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('word_example', v_ex::text, 'text', 'uz', 'Katta akam shifokor.', 'published'),
      ('word_example', v_ex::text, 'text', 'uz-Cyrl', 'Катта акам шифокор.', 'published'),
      ('word_example', v_ex::text, 'text', 'tt', 'Минем олы абыем — табиб.', 'published'),
      ('word_example', v_ex::text, 'text', 'tg', 'Бародари калонии ман табиб аст.', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';
  END IF;

  -- ==========================================================================
  -- 2. ПЕРЕНОС 3 СЛОВ В РАННИЕ УРОКИ (В СТАРЫХ ПОМЕЧАЕМ is_new = false)
  -- ==========================================================================

  -- فَقَطْ (id=229): L07 (lesson_id=15) is_new=true, L21 (lesson_id=29) is_new=false
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (15, 229, true, 'Только, лишь', 11)
  ON CONFLICT (lesson_id, word_id) DO UPDATE
    SET is_new = true, context_note = EXCLUDED.context_note, sort = 11;
  UPDATE public.lesson_words SET is_new = false WHERE lesson_id = 29 AND word_id = 229;

  -- نَظِيفٌ (id=162): L09 (lesson_id=17) is_new=true, L14 (lesson_id=22) is_new=false
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (17, 162, true, 'Чистый, опрятный (نَظِيفٌ / نَظِيفَةٌ)', 11)
  ON CONFLICT (lesson_id, word_id) DO UPDATE
    SET is_new = true, context_note = EXCLUDED.context_note, sort = 11;
  UPDATE public.lesson_words SET is_new = false WHERE lesson_id = 22 AND word_id = 162;

  -- مَتَى (id=240): L19 (lesson_id=27) is_new=true, L23 (lesson_id=31) is_new=false
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (27, 240, true, 'Когда? (вопрос о времени)', 11)
  ON CONFLICT (lesson_id, word_id) DO UPDATE
    SET is_new = true, context_note = EXCLUDED.context_note, sort = 11;
  UPDATE public.lesson_words SET is_new = false WHERE lesson_id = 31 AND word_id = 240;

  -- ==========================================================================
  -- 3. ДОБАВЛЕНИЕ 6 НОВЫХ СЛОВ (5 ЯЗЫКОВ + ПРИМЕРЫ + ОЗВУЧКА ELEVENLABS v4)
  -- ==========================================================================

  -- 3.1. أُسْتَاذَةٌ → L03 (lesson_id=11)
  SELECT id INTO v_w FROM public.words WHERE ar_vocalized = 'أُسْتَاذَةٌ' LIMIT 1;
  IF v_w IS NULL THEN
    INSERT INTO public.words (
      ar_vocalized, ru, transcription, audio_url, tts_hint,
      part_of_speech, gender, plural_ar, root, grammar_notes, status
    ) VALUES (
      'أُسْتَاذَةٌ',
      'преподавательница, учительница, устаза',
      'уста̄затун',
      'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u3_ustadha.mp3?v=1798742638326',
      'أُسْتَاذَةٌ.',
      'noun', 'f', 'أُسْتَاذَاتٌ', 'أ س ت ذ',
      'Женский род от أُسْتَاذٌ. Множественное число: أُسْتَاذَاتٌ. При вежливом обращении: يَا أُسْتَاذَةُ!',
      'published'
    ) RETURNING id INTO v_w;
  END IF;
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (11, v_w, true, 'Женский род от أُسْتَاذٌ', 11)
  ON CONFLICT (lesson_id, word_id) DO UPDATE SET is_new = true, context_note = EXCLUDED.context_note, sort = 11;

  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('word', v_w::text, 'text', 'uz', 'oʻqituvchi ayol, ustoz, ustoza', 'published'),
    ('word', v_w::text, 'ru', 'uz', 'oʻqituvchi ayol, ustoz, ustoza', 'published'),
    ('word', v_w::text, 'grammar_notes', 'uz', 'أُسْتَاذٌ soʻzining muannas shakli. Koʻpligi: أُسْتَاذَاتٌ. Hurmat bilan murojaatda: يَا أُسْتَاذَةُ!', 'published'),
    ('word', v_w::text, 'text', 'uz-Cyrl', 'ўқитувчи аёл, устоз, устоза', 'published'),
    ('word', v_w::text, 'ru', 'uz-Cyrl', 'ўқитувчи аёл, устоз, устоза', 'published'),
    ('word', v_w::text, 'grammar_notes', 'uz-Cyrl', 'أُسْتَاذٌ сўзининг муаннас шакли. Кўплиги: أُسْتَاذَاتٌ. Ҳурмат билан мурожаатда: يَا أُسْتَاذَةُ!', 'published'),
    ('word', v_w::text, 'text', 'tt', 'укытучы (хатын-кыз), остазә', 'published'),
    ('word', v_w::text, 'ru', 'tt', 'укытучы (хатын-кыз), остазә', 'published'),
    ('word', v_w::text, 'grammar_notes', 'tt', 'أُسْتَاذٌ сүзенең хатын-кыз җенесе. Күплек саны: أُسْتَاذَاتٌ. Хөрмәт белән мөрәҗәгатьтә: يَا أُسْتَاذَةُ!', 'published'),
    ('word', v_w::text, 'text', 'tg', 'муаллима, устоза', 'published'),
    ('word', v_w::text, 'ru', 'tg', 'муаллима, устоза', 'published'),
    ('word', v_w::text, 'grammar_notes', 'tg', 'Шакли занонаи أُسْتَاذٌ. Ҷамъ: أُسْتَاذَاتٌ. Ҳангоми муроҷиати эҳтиромона: يَا أُسْتَاذَةُ!', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  IF NOT EXISTS (SELECT 1 FROM public.word_examples WHERE word_id = v_w) THEN
    INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort)
    VALUES (v_w, 'هٰذِهِ أُسْتَاذَةٌ مَاهِرَةٌ.', 'Это умелая преподавательница.', 1)
    RETURNING id INTO v_ex;
    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('word_example', v_ex::text, 'text', 'uz', 'Bu mohir oʻqituvchi ayol.', 'published'),
      ('word_example', v_ex::text, 'text', 'uz-Cyrl', 'Бу моҳир ўқитувчи аёл.', 'published'),
      ('word_example', v_ex::text, 'text', 'tt', 'Бу — оста укытучы хатын-кыз.', 'published'),
      ('word_example', v_ex::text, 'text', 'tg', 'Ин муаллимаи моҳир аст.', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';
  END IF;

  -- 3.2. مِنْ أَيْنَ؟ → L05 (lesson_id=13)
  SELECT id INTO v_w FROM public.words WHERE ar_vocalized = 'مِنْ أَيْنَ؟' LIMIT 1;
  IF v_w IS NULL THEN
    INSERT INTO public.words (
      ar_vocalized, ru, transcription, audio_url, tts_hint,
      part_of_speech, gender, plural_ar, root, grammar_notes, status
    ) VALUES (
      'مِنْ أَيْنَ؟',
      'откуда?',
      'мин айна',
      'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u5_min_ayna.mp3?v=1798742639175',
      'مِنْ أَيْنَ؟',
      'phrase', NULL, NULL, NULL,
      'Вопросительное выражение из предлога مِنْ («из») и أَيْنَ («где»): مِنْ أَيْنَ أَنْتَ؟ — Откуда ты?',
      'published'
    ) RETURNING id INTO v_w;
  END IF;
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (13, v_w, true, 'Вопрос о происхождении: «Откуда?»', 10)
  ON CONFLICT (lesson_id, word_id) DO UPDATE SET is_new = true, context_note = EXCLUDED.context_note, sort = 10;

  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('word', v_w::text, 'text', 'uz', 'qayerdan?', 'published'),
    ('word', v_w::text, 'ru', 'uz', 'qayerdan?', 'published'),
    ('word', v_w::text, 'grammar_notes', 'uz', 'مِنْ («-dan») koʻmakchisi va أَيْنَ («qayerda») soʻroq soʻzidan tuzilgan ibora: مِنْ أَيْنَ أَنْتَ؟ — Qayerdansiz?', 'published'),
    ('word', v_w::text, 'text', 'uz-Cyrl', 'қаердан?', 'published'),
    ('word', v_w::text, 'ru', 'uz-Cyrl', 'қаердан?', 'published'),
    ('word', v_w::text, 'grammar_notes', 'uz-Cyrl', 'مِنْ («-дан») кўмакчиси ва أَيْنَ («қаерда») сўроқ сўзидан тузилган ибора: مِنْ أَيْنَ أَنْتَ؟ — Қаердансиз?', 'published'),
    ('word', v_w::text, 'text', 'tt', 'каян?', 'published'),
    ('word', v_w::text, 'ru', 'tt', 'каян?', 'published'),
    ('word', v_w::text, 'grammar_notes', 'tt', 'مِنْ («-дан/-дән») бәйлеге һәм أَيْنَ («кайда») сорау сүзеннән төзелгән гыйбарә: مِنْ أَيْنَ أَنْتَ؟ — Син каян?', 'published'),
    ('word', v_w::text, 'text', 'tg', 'аз куҷо?', 'published'),
    ('word', v_w::text, 'ru', 'tg', 'аз куҷо?', 'published'),
    ('word', v_w::text, 'grammar_notes', 'tg', 'Ибораи саволӣ аз пешоянди مِنْ («аз») ва أَيْنَ («куҷо»): مِنْ أَيْنَ أَنْتَ؟ — Ту аз куҷо ҳастӣ?', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  IF NOT EXISTS (SELECT 1 FROM public.word_examples WHERE word_id = v_w) THEN
    INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort)
    VALUES (v_w, 'مِنْ أَيْنَ أَنْتَ يَا يَاسِرُ؟', 'Откуда ты, Ясир?', 1)
    RETURNING id INTO v_ex;
    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('word_example', v_ex::text, 'text', 'uz', 'Qayerdansan, Yosir?', 'published'),
      ('word_example', v_ex::text, 'text', 'uz-Cyrl', 'Қаердансан, Ёсир?', 'published'),
      ('word_example', v_ex::text, 'text', 'tt', 'Син каян, Ясир?', 'published'),
      ('word_example', v_ex::text, 'text', 'tg', 'Ту аз куҷо ҳастӣ, Ёсир?', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';
  END IF;

  -- 3.3. جِدًّا → L06 (lesson_id=14)
  SELECT id INTO v_w FROM public.words WHERE ar_vocalized = 'جِدًّا' LIMIT 1;
  IF v_w IS NULL THEN
    INSERT INTO public.words (
      ar_vocalized, ru, transcription, audio_url, tts_hint,
      part_of_speech, gender, plural_ar, root, grammar_notes, status
    ) VALUES (
      'جِدًّا',
      'очень, весьма',
      'джиддан',
      'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u6_jiddan.mp3?v=1798742640158',
      'جِدًّا.',
      'particle', NULL, NULL, 'ج د د',
      'Ставится всегда ПОСЛЕ прилагательного, которое усиливает: الدَّرْسُ سَهْلٌ جِدًّا! — Урок очень лёгкий!',
      'published'
    ) RETURNING id INTO v_w;
  END IF;
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (14, v_w, true, 'Усилительное слово «очень» (ставится после прилагательного)', 10)
  ON CONFLICT (lesson_id, word_id) DO UPDATE SET is_new = true, context_note = EXCLUDED.context_note, sort = 10;

  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('word', v_w::text, 'text', 'uz', 'juda, nihoyatda', 'published'),
    ('word', v_w::text, 'ru', 'uz', 'juda, nihoyatda', 'published'),
    ('word', v_w::text, 'grammar_notes', 'uz', 'Doimo oʻzi kuchaytirayotgan sifatdan KEYIN qoʻyiladi: الدَّرْسُ سَهْلٌ جِدًّا! — Dars juda oson!', 'published'),
    ('word', v_w::text, 'text', 'uz-Cyrl', 'жуда, ниҳоятда', 'published'),
    ('word', v_w::text, 'ru', 'uz-Cyrl', 'жуда, ниҳоятда', 'published'),
    ('word', v_w::text, 'grammar_notes', 'uz-Cyrl', 'Доимо ўзи кучайтираётган сифатдан КЕЙИН қўйилади: الدَّرْسُ سَهْلٌ جِدًّا! — Дарс жуда осон!', 'published'),
    ('word', v_w::text, 'text', 'tt', 'бик, гаять', 'published'),
    ('word', v_w::text, 'ru', 'tt', 'бик, гаять', 'published'),
    ('word', v_w::text, 'grammar_notes', 'tt', 'Һәрвакыт үзе көчәйткән сыйфаттан СОҢ куела: الدَّرْسُ سَهْلٌ جِدًّا! — Дәрес бик җиңел!', 'published'),
    ('word', v_w::text, 'text', 'tg', 'хеле, бисёр', 'published'),
    ('word', v_w::text, 'ru', 'tg', 'хеле, бисёр', 'published'),
    ('word', v_w::text, 'grammar_notes', 'tg', 'Ҳамеша ПАС АЗ сифате меояд, ки онро тақвият медиҳад: الدَّرْسُ سَهْلٌ جِدًّا! — Дарс хеле осон аст!', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  IF NOT EXISTS (SELECT 1 FROM public.word_examples WHERE word_id = v_w) THEN
    INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort)
    VALUES (v_w, 'اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ جِدًّا.', 'Арабский язык очень красивый.', 1)
    RETURNING id INTO v_ex;
    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('word_example', v_ex::text, 'text', 'uz', 'Arab tili juda chiroyli.', 'published'),
      ('word_example', v_ex::text, 'text', 'uz-Cyrl', 'Араб тили жуда чиройли.', 'published'),
      ('word_example', v_ex::text, 'text', 'tt', 'Гарәп теле бик матур.', 'published'),
      ('word_example', v_ex::text, 'text', 'tg', 'Забони арабӣ хеле зебо аст.', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';
  END IF;

  -- 3.4. أَمْ → L07 (lesson_id=15)
  SELECT id INTO v_w FROM public.words WHERE ar_vocalized = 'أَمْ' LIMIT 1;
  IF v_w IS NULL THEN
    INSERT INTO public.words (
      ar_vocalized, ru, transcription, audio_url, tts_hint,
      part_of_speech, gender, plural_ar, root, grammar_notes, status
    ) VALUES (
      'أَمْ',
      'или? (в вопросе выбора)',
      'ам',
      'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u7_am.mp3?v=1798742641103',
      'أَمْ.',
      'particle', NULL, NULL, NULL,
      'Союз «или» в вопросах выбора между двумя вариантами (после вопросительной хамзы أَ): أَأَنْتَ طَبِيبٌ أَمْ مُهَنْدِسٌ؟',
      'published'
    ) RETURNING id INTO v_w;
  END IF;
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (15, v_w, true, 'Вопросительный союз «или?»', 12)
  ON CONFLICT (lesson_id, word_id) DO UPDATE SET is_new = true, context_note = EXCLUDED.context_note, sort = 12;

  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('word', v_w::text, 'text', 'uz', 'yoki? (tanlov savolida)', 'published'),
    ('word', v_w::text, 'ru', 'uz', 'yoki? (tanlov savolida)', 'published'),
    ('word', v_w::text, 'grammar_notes', 'uz', 'Ikki variantdan birini tanlash savolida (أَ soʻroq hamzasidan keyin) ishlatiladi: أَأَنْتَ طَبِيبٌ أَمْ مُهَنْدِسٌ؟', 'published'),
    ('word', v_w::text, 'text', 'uz-Cyrl', 'ёки? (танлов саволида)', 'published'),
    ('word', v_w::text, 'ru', 'uz-Cyrl', 'ёки? (танлов саволида)', 'published'),
    ('word', v_w::text, 'grammar_notes', 'uz-Cyrl', 'Икки вариантдан бирини танлаш саволида (أَ сўроқ ҳамзасидан кейин) ишлатилади: أَأَنْتَ طَبِيبٌ أَمْ مُهَنْدِسٌ؟', 'published'),
    ('word', v_w::text, 'text', 'tt', 'әллә? яисә? (сайлау соравында)', 'published'),
    ('word', v_w::text, 'ru', 'tt', 'әллә? яисә? (сайлау соравында)', 'published'),
    ('word', v_w::text, 'grammar_notes', 'tt', 'Ике вариант арасыннан сайлау соравында (أَ сорау хәмзәсеннән соң) кулланыла: أَأَنْتَ طَبِيبٌ أَمْ مُهَنْدِسٌ؟', 'published'),
    ('word', v_w::text, 'text', 'tg', 'ё? (дар саволи интихобӣ)', 'published'),
    ('word', v_w::text, 'ru', 'tg', 'ё? (дар саволи интихобӣ)', 'published'),
    ('word', v_w::text, 'grammar_notes', 'tg', 'Дар саволи интихоби байни ду чиз (пас аз ҳамзаи саволии أَ) меояд: أَأَنْتَ طَبِيبٌ أَمْ مُهَنْدِسٌ؟', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  IF NOT EXISTS (SELECT 1 FROM public.word_examples WHERE word_id = v_w) THEN
    INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort)
    VALUES (v_w, 'أَأَنْتَ طَبِيبٌ أَمْ مُهَنْدِسٌ؟', 'Ты врач или инженер?', 1)
    RETURNING id INTO v_ex;
    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('word_example', v_ex::text, 'text', 'uz', 'Sen shifokormisan yoki muhandismisan?', 'published'),
      ('word_example', v_ex::text, 'text', 'uz-Cyrl', 'Сен шифокормисан ёки муҳандисмисан?', 'published'),
      ('word_example', v_ex::text, 'text', 'tt', 'Син табибмы әллә инженермы?', 'published'),
      ('word_example', v_ex::text, 'text', 'tg', 'Ту табиб ҳастӣ ё муҳандис?', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';
  END IF;

  -- 3.5. حَائِطٌ → L14 (lesson_id=22)
  SELECT id INTO v_w FROM public.words WHERE ar_vocalized = 'حَائِطٌ' LIMIT 1;
  IF v_w IS NULL THEN
    INSERT INTO public.words (
      ar_vocalized, ru, transcription, audio_url, tts_hint,
      part_of_speech, gender, plural_ar, root, grammar_notes, status
    ) VALUES (
      'حَائِطٌ',
      'стена',
      'х̣а̄’итˤун',
      'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u14_hait.mp3?v=1798742642069',
      'حَائِطٌ.',
      'noun', 'm', 'حِيطَانٌ', 'ح و ط',
      'Мужской род. Ломаное множественное число: حِيطَانٌ. На стене: عَلَى الْحَائِطِ.',
      'published'
    ) RETURNING id INTO v_w;
  END IF;
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (22, v_w, true, 'Стена (عَلَى الْحَائِطِ)', 11)
  ON CONFLICT (lesson_id, word_id) DO UPDATE SET is_new = true, context_note = EXCLUDED.context_note, sort = 11;

  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('word', v_w::text, 'text', 'uz', 'devor', 'published'),
    ('word', v_w::text, 'ru', 'uz', 'devor', 'published'),
    ('word', v_w::text, 'grammar_notes', 'uz', 'Muzakkar jins. Siniq koʻpligi: حِيطَانٌ. Devorda: عَلَى الْحَائِطِ.', 'published'),
    ('word', v_w::text, 'text', 'uz-Cyrl', 'девор', 'published'),
    ('word', v_w::text, 'ru', 'uz-Cyrl', 'девор', 'published'),
    ('word', v_w::text, 'grammar_notes', 'uz-Cyrl', 'Музаккар жинс. Синиқ кўплиги: حِيطَانٌ. Деворда: عَلَى الْحَائِطِ.', 'published'),
    ('word', v_w::text, 'text', 'tt', 'дивар, стена', 'published'),
    ('word', v_w::text, 'ru', 'tt', 'дивар, стена', 'published'),
    ('word', v_w::text, 'grammar_notes', 'tt', 'Ир-ат җенесе. Сынык күплек саны: حِيطَانٌ. Диварда: عَلَى الْحَائِطِ.', 'published'),
    ('word', v_w::text, 'text', 'tg', 'девор', 'published'),
    ('word', v_w::text, 'ru', 'tg', 'девор', 'published'),
    ('word', v_w::text, 'grammar_notes', 'tg', 'Ҷинси мардона. Ҷамъи шикаста: حِيطَانٌ. Дар девор: عَلَى الْحَائِطِ.', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  IF NOT EXISTS (SELECT 1 FROM public.word_examples WHERE word_id = v_w) THEN
    INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort)
    VALUES (v_w, 'السَّاعَةُ عَلَى الْحَائِطِ.', 'Часы на стене.', 1)
    RETURNING id INTO v_ex;
    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('word_example', v_ex::text, 'text', 'uz', 'Soat devorda.', 'published'),
      ('word_example', v_ex::text, 'text', 'uz-Cyrl', 'Соат деворда.', 'published'),
      ('word_example', v_ex::text, 'text', 'tt', 'Сәгать диварда.', 'published'),
      ('word_example', v_ex::text, 'text', 'tg', 'Соат дар девор аст.', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';
  END IF;

  -- 3.6. بِكَمْ؟ → L31 (lesson_id=39)
  SELECT id INTO v_w FROM public.words WHERE ar_vocalized = 'بِكَمْ؟' LIMIT 1;
  IF v_w IS NULL THEN
    INSERT INTO public.words (
      ar_vocalized, ru, transcription, audio_url, tts_hint,
      part_of_speech, gender, plural_ar, root, grammar_notes, status
    ) VALUES (
      'بِكَمْ؟',
      'сколько стоит? почём?',
      'бикам',
      'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u31_bikam.mp3?v=1798742643445',
      'بِكَمْ؟',
      'phrase', NULL, NULL, NULL,
      'Состоит из предлога بِـ и вопросительного слова كَمْ («сколько?»). Главный вопрос о цене на рынке: بِكَمْ هٰذَا؟',
      'published'
    ) RETURNING id INTO v_w;
  END IF;
  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (39, v_w, true, 'Вопрос о цене на рынке', 11)
  ON CONFLICT (lesson_id, word_id) DO UPDATE SET is_new = true, context_note = EXCLUDED.context_note, sort = 11;

  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('word', v_w::text, 'text', 'uz', 'qancha turadi? necha pul?', 'published'),
    ('word', v_w::text, 'ru', 'uz', 'qancha turadi? necha pul?', 'published'),
    ('word', v_w::text, 'grammar_notes', 'uz', 'بِـ koʻmakchisi va كَمْ («qancha?») soʻroq soʻzidan iborat. Bozorda narx soʻrashning asosiy savoli: بِكَمْ هٰذَا؟', 'published'),
    ('word', v_w::text, 'text', 'uz-Cyrl', 'қанча туради? неча пул?', 'published'),
    ('word', v_w::text, 'ru', 'uz-Cyrl', 'қанча туради? неча пул?', 'published'),
    ('word', v_w::text, 'grammar_notes', 'uz-Cyrl', 'بِـ кўмакчиси ва كَمْ («қанча?») сўроқ сўзидан иборат. Бозорда нарх сўрашнинг асосий саволи: بِكَمْ هٰذَا؟', 'published'),
    ('word', v_w::text, 'text', 'tt', 'күпме тора? ничә сум?', 'published'),
    ('word', v_w::text, 'ru', 'tt', 'күпме тора? ничә сум?', 'published'),
    ('word', v_w::text, 'grammar_notes', 'tt', 'بِـ бәйлеге һәм كَمْ («күпме?») сорау сүзеннән тора. Базарда бәя сорауның төп соравы: بِكَمْ هٰذَا؟', 'published'),
    ('word', v_w::text, 'text', 'tg', 'чанд пул аст? ба чанд?', 'published'),
    ('word', v_w::text, 'ru', 'tg', 'чанд пул аст? ба чанд?', 'published'),
    ('word', v_w::text, 'grammar_notes', 'tg', 'Аз пешоянди بِـ ва калимаи саволии كَمْ («чанд?») иборат аст. Саволи асосӣ дар бораи нарх дар бозор: بِكَمْ هٰذَا؟', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  IF NOT EXISTS (SELECT 1 FROM public.word_examples WHERE word_id = v_w) THEN
    INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort)
    VALUES (v_w, 'بِكَمْ كِيلُو التُّفَّاحِ؟', 'Сколько стоит килограмм яблок?', 1)
    RETURNING id INTO v_ex;
    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('word_example', v_ex::text, 'text', 'uz', 'Bir kilo olma qancha turadi?', 'published'),
      ('word_example', v_ex::text, 'text', 'uz-Cyrl', 'Бир кило олма қанча туради?', 'published'),
      ('word_example', v_ex::text, 'text', 'tt', 'Бер кило алма күпме тора?', 'published'),
      ('word_example', v_ex::text, 'text', 'tg', 'Як кило себ чанд пул аст?', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';
  END IF;

  -- ==========================================================================
  -- 4. ОБНОВЛЕНИЕ 7 ВАЖНЫХ ПАР М.Р./Ж.Р. (ВАРИАНТ 1) + ОЗВУЧКА ELEVENLABS v4
  -- ==========================================================================

  -- L07: طَبِيبٌ / طَبِيبَةٌ (id=94)
  UPDATE public.words SET
    ar_vocalized = 'طَبِيبٌ / طَبِيبَةٌ',
    ru = 'врач, доктор (м. / ж.)',
    transcription = 'тˤабӣбун / тˤабӣбатун',
    audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u7_tabib_tabiba.mp3?v=1798742645064',
    tts_hint = 'طَبِيبٌ، طَبِيبَةٌ.',
    gender = NULL,
    updated_at = now()
  WHERE id = 94;

  -- L07: مُهَنْدِسٌ / مُهَنْدِسَةٌ (id=95)
  UPDATE public.words SET
    ar_vocalized = 'مُهَنْدِسٌ / مُهَنْدِسَةٌ',
    ru = 'инженер (м. / ж.)',
    transcription = 'муhандисун / муhандисатун',
    audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u7_muhandis_muhandisa.mp3?v=1798742646506',
    tts_hint = 'مُهَنْدِسٌ، مُهَنْدِسَةٌ.',
    gender = NULL,
    updated_at = now()
  WHERE id = 95;

  -- L15: عَالٍ / عَالِيَةٌ (id=174)
  UPDATE public.words SET
    ar_vocalized = 'عَالٍ / عَالِيَةٌ',
    ru = 'высокий / высокая (о здании, минарете, горе)',
    transcription = '‘а̄лин / ‘а̄лийатун',
    audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u15_alin_aliya.mp3?v=1798742647763',
    tts_hint = 'عَالٍ، عَالِيَةٌ.',
    gender = NULL,
    updated_at = now()
  WHERE id = 174;

  -- L17: أَبْيَضُ / بَيْضَاءُ (id=192)
  UPDATE public.words SET
    ar_vocalized = 'أَبْيَضُ / بَيْضَاءُ',
    ru = 'белый / белая',
    transcription = 'абйадˤу / байдˤа̄’у',
    audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u17_abyad_bayda.mp3?v=1798742649057',
    tts_hint = 'أَبْيَضُ، بَيْضَاءُ.',
    gender = NULL,
    updated_at = now()
  WHERE id = 192;

  -- L21: وَاحِدٌ / وَاحِدَةٌ (id=221)
  UPDATE public.words SET
    ar_vocalized = 'وَاحِدٌ / وَاحِدَةٌ',
    ru = 'один / одна',
    transcription = 'ўа̄х̣идун / ўа̄х̣идатун',
    audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u21_wahid_wahida.mp3?v=1798742650499',
    tts_hint = 'وَاحِدٌ، وَاحِدَةٌ.',
    gender = NULL,
    updated_at = now()
  WHERE id = 221;

  -- L21: اِثْنَانِ / اثْنَتَانِ (id=222)
  UPDATE public.words SET
    ar_vocalized = 'اِثْنَانِ / اثْنَتَانِ',
    ru = 'два / две',
    transcription = 'исна̄ни / исната̄ни',
    audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u21_ithnan_ithnatan.mp3?v=1798742651981',
    tts_hint = 'اِثْنَانِ، اثْنَتَانِ.',
    gender = NULL,
    updated_at = now()
  WHERE id = 222;

  -- L29: لَيْسَ / لَيْسَتْ (id=304)
  UPDATE public.words SET
    ar_vocalized = 'لَيْسَ / لَيْسَتْ',
    ru = 'не является (м. / ж. — отрицание именного предложения)',
    transcription = 'ляйса / ляйсат',
    audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u29_laysa_laysat.mp3?v=1798742653149',
    tts_hint = 'لَيْسَ، لَيْسَتْ.',
    gender = NULL,
    updated_at = now()
  WHERE id = 304;

  -- ==========================================================================
  -- 5. ОБНОВЛЕНИЕ ЗАГОЛОВКОВ СЕКЦИЙ СЛОВАРЕЙ НА ВСЕХ 5 ЯЗЫКАХ + content_version
  -- ==========================================================================

  -- L03 (sec=55): 11 слов
  UPDATE public.lesson_sections SET title = 'Словарь урока (11 новых слов)' WHERE id = 55;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('section', '55', 'title', 'uz', 'Dars lugʻati (11 ta yangi soʻz)', 'published'),
    ('section', '55', 'title', 'uz-Cyrl', 'Дарс луғати (11 та янги сўз)', 'published'),
    ('section', '55', 'title', 'tt', 'Дәрес сүзлеге (11 яңа сүз)', 'published'),
    ('section', '55', 'title', 'tg', 'Луғати дарс (11 калимаи нав)', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  -- L05 (sec=66): 10 слов
  UPDATE public.lesson_sections SET title = 'Словарь урока (10 новых слов)' WHERE id = 66;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('section', '66', 'title', 'uz', 'Dars lugʻati (10 ta yangi soʻz)', 'published'),
    ('section', '66', 'title', 'uz-Cyrl', 'Дарс луғати (10 та янги сўз)', 'published'),
    ('section', '66', 'title', 'tt', 'Дәрес сүзлеге (10 яңа сүз)', 'published'),
    ('section', '66', 'title', 'tg', 'Луғати дарс (10 калимаи нав)', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  -- L06 (sec=72): 11 слов (9 новых + 2 повторение)
  UPDATE public.lesson_sections SET title = 'Словарь урока (11 слов)' WHERE id = 72;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('section', '72', 'title', 'uz', 'Dars lugʻati (11 ta soʻz)', 'published'),
    ('section', '72', 'title', 'uz-Cyrl', 'Дарс луғати (11 та сўз)', 'published'),
    ('section', '72', 'title', 'tt', 'Дәрес сүзлеге (11 сүз)', 'published'),
    ('section', '72', 'title', 'tg', 'Луғати дарс (11 калима)', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  -- L07 (sec=78): 12 слов
  UPDATE public.lesson_sections SET title = 'Словарь урока (12 новых слов)' WHERE id = 78;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('section', '78', 'title', 'uz', 'Dars lugʻati (12 ta yangi soʻz)', 'published'),
    ('section', '78', 'title', 'uz-Cyrl', 'Дарс луғати (12 та янги сўз)', 'published'),
    ('section', '78', 'title', 'tt', 'Дәрес сүзлеге (12 яңа сүз)', 'published'),
    ('section', '78', 'title', 'tg', 'Луғати дарс (12 калимаи нав)', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  -- L09 (sec=89): 11 слов
  UPDATE public.lesson_sections SET title = 'Словарь урока (11 новых слов)' WHERE id = 89;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('section', '89', 'title', 'uz', 'Dars lugʻati (11 ta yangi soʻz)', 'published'),
    ('section', '89', 'title', 'uz-Cyrl', 'Дарс луғати (11 та янги сўз)', 'published'),
    ('section', '89', 'title', 'tt', 'Дәрес сүзлеге (11 яңа сүз)', 'published'),
    ('section', '89', 'title', 'tg', 'Луғати дарс (11 калимаи нав)', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  -- L12 (sec=106): 8 слов
  UPDATE public.lesson_sections SET title = 'Словарь урока (8 новых слов)' WHERE id = 106;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('section', '106', 'title', 'uz', 'Dars lugʻati (8 ta yangi soʻz)', 'published'),
    ('section', '106', 'title', 'uz-Cyrl', 'Дарс луғати (8 та янги сўз)', 'published'),
    ('section', '106', 'title', 'tt', 'Дәрес сүзлеге (8 яңа сүз)', 'published'),
    ('section', '106', 'title', 'tg', 'Луғати дарс (8 калимаи нав)', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  -- L14 (sec=118): 11 слов (10 новых + 1 повторение)
  UPDATE public.lesson_sections SET title = 'Словарь урока (11 слов)' WHERE id = 118;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('section', '118', 'title', 'uz', 'Dars lugʻati (11 ta soʻz)', 'published'),
    ('section', '118', 'title', 'uz-Cyrl', 'Дарс луғати (11 та сўз)', 'published'),
    ('section', '118', 'title', 'tt', 'Дәрес сүзлеге (11 сүз)', 'published'),
    ('section', '118', 'title', 'tg', 'Луғати дарс (11 калима)', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  -- L19 (sec=147): 11 слов
  UPDATE public.lesson_sections SET title = 'Словарь урока (11 новых слов)' WHERE id = 147;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('section', '147', 'title', 'uz', 'Dars lugʻati (11 ta yangi soʻz)', 'published'),
    ('section', '147', 'title', 'uz-Cyrl', 'Дарс луғати (11 та янги сўз)', 'published'),
    ('section', '147', 'title', 'tt', 'Дәрес сүзлеге (11 яңа сүз)', 'published'),
    ('section', '147', 'title', 'tg', 'Луғати дарс (11 калимаи нав)', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  -- L25 (sec=181): 11 слов
  UPDATE public.lesson_sections SET title = 'Словарь урока (11 новых слов)' WHERE id = 181;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('section', '181', 'title', 'uz', 'Dars lugʻati (11 ta yangi soʻz)', 'published'),
    ('section', '181', 'title', 'uz-Cyrl', 'Дарс луғати (11 та янги сўз)', 'published'),
    ('section', '181', 'title', 'tt', 'Дәрес сүзлеге (11 яңа сүз)', 'published'),
    ('section', '181', 'title', 'tg', 'Луғати дарс (11 калимаи нав)', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  -- L31 (sec=216): 11 слов
  UPDATE public.lesson_sections SET title = 'Словарь урока (11 новых слов)' WHERE id = 216;
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('section', '216', 'title', 'uz', 'Dars lugʻati (11 ta yangi soʻz)', 'published'),
    ('section', '216', 'title', 'uz-Cyrl', 'Дарс луғати (11 та янги сўз)', 'published'),
    ('section', '216', 'title', 'tt', 'Дәрес сүзлеге (11 яңа сүз)', 'published'),
    ('section', '216', 'title', 'tg', 'Луғати дарс (11 калимаи нав)', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

  -- Инкремент content_version всех 15 затронутых уроков
  UPDATE public.lessons
  SET content_version = coalesce(content_version, 1) + 1
  WHERE id IN (11, 13, 14, 15, 17, 20, 22, 23, 25, 27, 29, 31, 33, 37, 39);

END $$;

COMMIT;
