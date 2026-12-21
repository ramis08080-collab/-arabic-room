-- ============================================================================
-- ARABIC ROOM — Уровень 1: Выравнивание единого голоса диктора в книжных текстах
-- (Уроки 4, 8, 12, 16, 24, 36):
--   • Урок 4: разделяем женский рассказ Амины (строки 5–6) в отдельную секцию текста
--   • Уроки 8, 12, 16, 24, 36: приводим все абзацы каждого рассказа к единому голосу
--     рассказчика (устаз Мансур — Mohammed · ElevenLabs v4) и сбрасываем audio_url
--     ТОЛЬКО у изменившихся строк для точечной переозвучки.
-- ============================================================================

DO $$
DECLARE
  v_mansur integer;
  v_les4 integer;
  v_s_t2 integer;
BEGIN
  SELECT id INTO v_mansur FROM public.characters WHERE code = 'mansur';

  -- Урок 4 Уровня 1: выносим абзацы Амины (voice = 'f') в отдельную текстовую секцию
  SELECT l.id INTO v_les4
  FROM public.lessons l
  JOIN public.chapters c ON c.id = l.chapter_id
  JOIN public.modules m ON m.id = c.module_id
  JOIN public.levels lv ON lv.id = m.level_id
  WHERE lv.number = 1 AND l.sort = 4
  LIMIT 1;

  IF v_les4 IS NOT NULL AND (SELECT count(*) FROM public.lesson_sections WHERE lesson_id = v_les4 AND kind = 'text') = 1 THEN
    UPDATE public.lesson_sections SET sort = sort + 1 WHERE lesson_id = v_les4 AND sort >= 2;
    UPDATE public.lesson_sections
      SET title = 'Текст 1 · Рассказ Ясира и устаза Мансура', title_ar = 'النَّصُّ الْأَوَّلُ'
      WHERE lesson_id = v_les4 AND kind = 'text' AND sort = 1;
    INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
      VALUES (v_les4, 'text', 'Текст 2 · Рассказ Амины о себе и подруге', 'النَّصُّ الثَّانِي', 2)
      RETURNING id INTO v_s_t2;
    UPDATE public.dialog_lines
      SET section_id = v_s_t2
      WHERE lesson_id = v_les4 AND voice = 'f';
    UPDATE public.lessons SET content_version = content_version + 1 WHERE id = v_les4;
  END IF;

  -- Уроки 8, 12, 16, 24, 36 Уровня 1: единый мужской голос рассказчика (v_mansur)
  UPDATE public.dialog_lines dl
  SET
    character_id = v_mansur,
    voice = 'm',
    speaker_slot = 'narrator',
    speaker_name_ar = NULL,
    audio_url = NULL
  FROM public.lessons l
  JOIN public.chapters c ON c.id = l.chapter_id
  JOIN public.modules m ON m.id = c.module_id
  JOIN public.levels lv ON lv.id = m.level_id
  WHERE dl.lesson_id = l.id
    AND lv.number = 1
    AND l.sort IN (8, 12, 16, 24, 36)
    AND dl.character_id IS DISTINCT FROM v_mansur;

  UPDATE public.lessons l
  SET content_version = l.content_version + 1
  FROM public.chapters c
  JOIN public.modules m ON m.id = c.module_id
  JOIN public.levels lv ON lv.id = m.level_id
  WHERE l.chapter_id = c.id
    AND lv.number = 1
    AND l.sort IN (8, 12, 16, 24, 36);
END $$;
