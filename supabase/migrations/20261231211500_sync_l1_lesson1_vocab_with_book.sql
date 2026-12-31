-- ============================================================================
-- ARABIC ROOM — Синхронизация словаря Урока 1 Уровня 1 с печатной Книгой 1:
-- 1. Привязка существующих слов هَلْ и نَعَمْ к Уроку 1 (в Уроке 6 — is_new = false)
-- 2. Добавление фразы بَارَكَ اللَّهُ فِيكَ / فِيكِ с озвучкой ElevenLabs v4 и 5 языками
-- 3. Обновление карточки جَديدٌ → جَدِيدٌ / جَدِيدَةٌ с озвучкой обеих форм ElevenLabs v4
-- 4. Обновление заголовка секции словаря Урока 1 (14 → 17 единиц) и content_version
-- ============================================================================

BEGIN;

DO $$
DECLARE
  v_les1 integer;
  v_les6 integer;
  v_w_hal integer;
  v_w_naam integer;
  v_w_baraka integer;
  v_w_jadid integer;
  v_ex_baraka integer;
  v_sec_vocab integer;
BEGIN
  SELECT l.id INTO v_les1
  FROM public.lessons l
  JOIN public.chapters c ON c.id = l.chapter_id
  JOIN public.modules m ON m.id = c.module_id
  JOIN public.levels lv ON lv.id = m.level_id
  WHERE lv.number = 1 AND m.number = 1 AND c.number = 1 AND l.number = 1
  LIMIT 1;

  SELECT l.id INTO v_les6
  FROM public.lessons l
  JOIN public.chapters c ON c.id = l.chapter_id
  JOIN public.modules m ON m.id = c.module_id
  JOIN public.levels lv ON lv.id = m.level_id
  WHERE lv.number = 1 AND m.number = 1 AND c.number = 2 AND l.number = 2
  LIMIT 1;

  IF v_les1 IS NULL THEN
    RAISE EXCEPTION 'Урок 1 Уровня 1 не найден';
  END IF;

  -- 1. Находим существующие слова هَلْ и نَعَمْ (из Урока 6) и привязываем их к Уроку 1
  SELECT w.id INTO v_w_hal
  FROM public.words w
  LEFT JOIN public.lesson_words lw ON lw.word_id = w.id AND lw.lesson_id = v_les6
  WHERE w.ar_vocalized = 'هَلْ'
  ORDER BY (lw.lesson_id IS NOT NULL) DESC, w.id ASC
  LIMIT 1;

  SELECT w.id INTO v_w_naam
  FROM public.words w
  LEFT JOIN public.lesson_words lw ON lw.word_id = w.id AND lw.lesson_id = v_les6
  WHERE w.ar_vocalized = 'نَعَمْ'
  ORDER BY (lw.lesson_id IS NOT NULL) DESC, w.id ASC
  LIMIT 1;

  IF v_w_hal IS NOT NULL THEN
    INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
    VALUES (v_les1, v_w_hal, true, 'Вопрос «да / нет» (هَلْ أَنْتَ...؟)', 15)
    ON CONFLICT (lesson_id, word_id) DO UPDATE
      SET is_new = true, context_note = EXCLUDED.context_note, sort = 15;

    IF v_les6 IS NOT NULL THEN
      UPDATE public.lesson_words
      SET is_new = false
      WHERE lesson_id = v_les6 AND word_id = v_w_hal;
    END IF;
  END IF;

  IF v_w_naam IS NOT NULL THEN
    INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
    VALUES (v_les1, v_w_naam, true, 'Ответ «да»', 16)
    ON CONFLICT (lesson_id, word_id) DO UPDATE
      SET is_new = true, context_note = EXCLUDED.context_note, sort = 16;

    IF v_les6 IS NOT NULL THEN
      UPDATE public.lesson_words
      SET is_new = false
      WHERE lesson_id = v_les6 AND word_id = v_w_naam;
    END IF;
  END IF;

  -- 2. Добавляем фразу بَارَكَ اللَّهُ فِيكَ / فِيكِ в словарь Урока 1 (если ещё нет)
  SELECT id INTO v_w_baraka
  FROM public.words
  WHERE ar_vocalized = 'بَارَكَ اللَّهُ فِيكَ / فِيكِ'
  LIMIT 1;

  IF v_w_baraka IS NULL THEN
    INSERT INTO public.words (
      ar_vocalized, ru, transcription, audio_url, tts_hint,
      part_of_speech, gender, plural_ar, root, grammar_notes, status
    ) VALUES (
      'بَارَكَ اللَّهُ فِيكَ / فِيكِ',
      'Да благословит тебя Аллах!',
      'ба̄рака Лла̄hу фӣка / фӣки',
      'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u1_baraka_allahu_fika.mp3?v=1798740536197',
      'بَارَكَ اللَّهُ فِيكَ، بَارَكَ اللَّهُ فِيكِ.',
      'phrase',
      NULL,
      'بَارَكَ اللَّهُ فِيكُمْ',
      'ب ر ك',
      'Исламская мольба благодарности: فِيكَ — при обращении к мужчине, فِيكِ — к женщине.',
      'published'
    ) RETURNING id INTO v_w_baraka;
  ELSE
    UPDATE public.words
    SET
      ru = 'Да благословит тебя Аллах!',
      transcription = 'ба̄рака Лла̄hу фӣка / фӣки',
      audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u1_baraka_allahu_fika.mp3?v=1798740536197',
      tts_hint = 'بَارَكَ اللَّهُ فِيكَ، بَارَكَ اللَّهُ فِيكِ.',
      grammar_notes = 'Исламская мольба благодарности: فِيكَ — при обращении к мужчине, فِيكِ — к женщине.',
      status = 'published',
      updated_at = now()
    WHERE id = v_w_baraka;
  END IF;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort)
  VALUES (v_les1, v_w_baraka, true, 'Благопожелание: فِيكَ (м.р.) / فِيكِ (ж.р.)', 17)
  ON CONFLICT (lesson_id, word_id) DO UPDATE
    SET is_new = true, context_note = EXCLUDED.context_note, sort = 17;

  SELECT id INTO v_ex_baraka
  FROM public.word_examples
  WHERE word_id = v_w_baraka
  ORDER BY sort ASC, id ASC
  LIMIT 1;

  IF v_ex_baraka IS NULL THEN
    INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort)
    VALUES (v_w_baraka, 'نَعَمْ، بَارَكَ اللَّهُ فِيكَ. تَفَضَّلْ إِلَى الدَّرْسِ!', 'Да, да благословит тебя Аллах. Проходи на урок!', 1)
    RETURNING id INTO v_ex_baraka;
  END IF;

  IF v_ex_baraka IS NOT NULL THEN
    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('word_example', v_ex_baraka::text, 'text', 'uz', 'Ha, Alloh senga baraka bersin. Darsga marhamat!', 'published'),
      ('word_example', v_ex_baraka::text, 'text', 'uz-Cyrl', 'Ҳа, Аллоҳ сенга барака берсин. Дарсга марҳамат!', 'published'),
      ('word_example', v_ex_baraka::text, 'text', 'tt', 'Әйе, Аллаһ сиңа бәрәкәт бирсен. Дәрескә рәхим ит!', 'published'),
      ('word_example', v_ex_baraka::text, 'text', 'tg', 'Бале, Аллоҳ ба ту баракат диҳад. Ба дарс марҳамат!', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE
      SET text = EXCLUDED.text, status = 'published';
  END IF;

  -- Переводы بَارَكَ اللَّهُ فِيكَ / فِيكِ на uz, uz-Cyrl, tt, tg
  INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
    ('word', v_w_baraka::text, 'text', 'uz', 'Alloh senga baraka bersin!', 'published'),
    ('word', v_w_baraka::text, 'ru', 'uz', 'Alloh senga baraka bersin!', 'published'),
    ('word', v_w_baraka::text, 'grammar_notes', 'uz', 'Islomiy duo-minnatdorchilik: فِيكَ — erkakka, فِيكِ — ayolga murojaat.', 'published'),

    ('word', v_w_baraka::text, 'text', 'uz-Cyrl', 'Аллоҳ сенга барака берсин!', 'published'),
    ('word', v_w_baraka::text, 'ru', 'uz-Cyrl', 'Аллоҳ сенга барака берсин!', 'published'),
    ('word', v_w_baraka::text, 'grammar_notes', 'uz-Cyrl', 'Исломий дуо-миннатдорчилик: فِيكَ — эркакка, فِيكِ — аёлга мурожаат.', 'published'),

    ('word', v_w_baraka::text, 'text', 'tt', 'Аллаһ сиңа бәрәкәт бирсен!', 'published'),
    ('word', v_w_baraka::text, 'ru', 'tt', 'Аллаһ сиңа бәрәкәт бирсен!', 'published'),
    ('word', v_w_baraka::text, 'grammar_notes', 'tt', 'Ислам рәхмәт догасы: فِيكَ — ир-атка, فِيكِ — хатын-кызга мөрәҗәгать.', 'published'),

    ('word', v_w_baraka::text, 'text', 'tg', 'Аллоҳ ба ту баракат диҳад!', 'published'),
    ('word', v_w_baraka::text, 'ru', 'tg', 'Аллоҳ ба ту баракат диҳад!', 'published'),
    ('word', v_w_baraka::text, 'grammar_notes', 'tg', 'Дуои сипосгузории исломӣ: فِيكَ — ба мард, فِيكِ — ба зан.', 'published')
  ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE
    SET text = EXCLUDED.text, status = 'published';

  -- 3. Обновляем карточку جَديدٌ Урока 1 → جَدِيدٌ / جَدِيدَةٌ с озвучкой обеих форм
  SELECT w.id INTO v_w_jadid
  FROM public.words w
  JOIN public.lesson_words lw ON lw.word_id = w.id
  WHERE lw.lesson_id = v_les1
    AND w.ar_vocalized IN ('جَديدٌ', 'جَدِيدٌ', 'جَديدٌ / جَديدَةٌ', 'جَدِيدٌ / جَدِيدَةٌ')
  LIMIT 1;

  IF v_w_jadid IS NOT NULL THEN
    UPDATE public.words
    SET
      ar_vocalized = 'جَدِيدٌ / جَدِيدَةٌ',
      ru = 'новый / новая',
      transcription = 'джадӣдун / джадӣдатун',
      audio_url = 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/el/alpha/l1_u1_jadid_jadida.mp3?v=1798740537615',
      tts_hint = 'جَدِيدٌ، جَدِيدَةٌ.',
      gender = NULL,
      updated_at = now()
    WHERE id = v_w_jadid;
  END IF;

  -- 4. Обновляем заголовок секции словаря Урока 1 (14 → 17 единиц) на всех 5 языках
  SELECT id INTO v_sec_vocab
  FROM public.lesson_sections
  WHERE lesson_id = v_les1 AND kind = 'vocabulary'
  LIMIT 1;

  IF v_sec_vocab IS NOT NULL THEN
    UPDATE public.lesson_sections
    SET title = 'Словарь урока (17 единиц)'
    WHERE id = v_sec_vocab;

    INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status) VALUES
      ('section', v_sec_vocab::text, 'title', 'uz', 'Dars lugʻati (17 ta soʻz)', 'published'),
      ('section', v_sec_vocab::text, 'title', 'uz-Cyrl', 'Дарс луғати (17 та сўз)', 'published'),
      ('section', v_sec_vocab::text, 'title', 'tt', 'Дәрес сүзлеге (17 берәмлек)', 'published'),
      ('section', v_sec_vocab::text, 'title', 'tg', 'Луғати дарс (17 воҳид)', 'published')
    ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE
      SET text = EXCLUDED.text, status = 'published';
  END IF;

  -- 5. Инкрементируем content_version Урока 1 и Урока 6 для обновления кэша у всех клиентов
  UPDATE public.lessons
  SET content_version = coalesce(content_version, 1) + 1
  WHERE id IN (v_les1, v_les6);

END $$;

COMMIT;
