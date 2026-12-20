-- ============================================================================
-- ARABIC ROOM — Этап 7.3: Экзамены (глава / модуль / уровень / преподаватель)
-- и Вступительное тестирование для определения начального уровня (Части 8 и 13 ТЗ)
-- ============================================================================

-- 1. Разрешаем гостевой просмотр списка общедоступных опубликованных экзаменов (в т.ч. Вступительного теста)
GRANT SELECT ON public.exams TO anon;

DROP POLICY IF EXISTS "exams_select" ON public.exams;
CREATE POLICY "exams_select" ON public.exams FOR SELECT TO anon, authenticated
  USING (
    (status = 'published' AND group_id IS NULL)
    OR (SELECT private.is_admin())
    OR (group_id IS NOT NULL AND (SELECT private.teaches_group(group_id)))
    OR (
      status = 'published'
      AND group_id IS NOT NULL
      AND (SELECT private.in_group(group_id))
      AND (student_ids IS NULL OR (SELECT auth.uid()) = ANY (student_ids))
    )
  );

-- 2. RPC: Получение пакета вопросов для экзамена или Вступительного теста
CREATE OR REPLACE FUNCTION public.get_exam_questions(p_exam_id uuid)
RETURNS SETOF public.exercises
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_exam public.exams;
  v_limit integer;
BEGIN
  SELECT * INTO v_exam FROM public.exams WHERE id = p_exam_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Экзамен не найден';
  END IF;

  -- Проверка прав доступа к экзамену
  IF NOT (
    (v_exam.status = 'published' AND v_exam.group_id IS NULL)
    OR (v_uid IS NOT NULL AND (SELECT private.is_admin()))
    OR (v_uid IS NOT NULL AND v_exam.group_id IS NOT NULL AND (SELECT private.teaches_group(v_exam.group_id)))
    OR (
      v_uid IS NOT NULL
      AND v_exam.status = 'published'
      AND v_exam.group_id IS NOT NULL
      AND (SELECT private.in_group(v_exam.group_id))
      AND (v_exam.student_ids IS NULL OR v_uid = ANY (v_exam.student_ids))
    )
  ) THEN
    RAISE EXCEPTION 'Нет доступа к этому экзамену';
  END IF;

  v_limit := greatest(3, least(40, coalesce((v_exam.config->>'question_count')::integer, 12)));

  -- Вступительный тест: возвращаем все ступенчатые вопросы по порядку возрастания уровня
  IF v_exam.scope = 'placement' THEN
    RETURN QUERY
      SELECT e.*
      FROM public.exercises e
      WHERE e.is_exam_pool = true
        AND e.lesson_id IS NULL
        AND e.status = 'published'
        AND (e.payload ? 'placement_tier')
      ORDER BY e.sort ASC;
    RETURN;
  END IF;

  -- Экзамен после главы
  IF v_exam.scope = 'chapter' AND v_exam.chapter_id IS NOT NULL THEN
    RETURN QUERY
      SELECT e.*
      FROM public.exercises e
      JOIN public.lessons l ON l.id = e.lesson_id
      WHERE l.chapter_id = v_exam.chapter_id
        AND e.status = 'published'
        AND e.type <> 'pronunciation_repeat'
      ORDER BY e.is_exam_pool DESC, random()
      LIMIT v_limit;
    RETURN;
  END IF;

  -- Экзамен после модуля
  IF v_exam.scope = 'module' AND v_exam.module_id IS NOT NULL THEN
    RETURN QUERY
      SELECT e.*
      FROM public.exercises e
      JOIN public.lessons l ON l.id = e.lesson_id
      JOIN public.chapters c ON c.id = l.chapter_id
      WHERE c.module_id = v_exam.module_id
        AND e.status = 'published'
        AND e.type <> 'pronunciation_repeat'
      ORDER BY e.is_exam_pool DESC, random()
      LIMIT v_limit;
    RETURN;
  END IF;

  -- Итоговый экзамен после уровня
  IF v_exam.scope = 'level' AND v_exam.level_id IS NOT NULL THEN
    RETURN QUERY
      SELECT e.*
      FROM public.exercises e
      JOIN public.lessons l ON l.id = e.lesson_id
      JOIN public.chapters c ON c.id = l.chapter_id
      JOIN public.modules m ON m.id = c.module_id
      WHERE m.level_id = v_exam.level_id
        AND e.status = 'published'
        AND e.type <> 'pronunciation_repeat'
      ORDER BY e.is_exam_pool DESC, random()
      LIMIT v_limit;
    RETURN;
  END IF;

  -- Авторский экзамен преподавателя / администратора (по выбранному уроку, главе, уровню или общему банку)
  RETURN QUERY
    SELECT e.*
    FROM public.exercises e
    LEFT JOIN public.lessons l ON l.id = e.lesson_id
    LEFT JOIN public.chapters c ON c.id = l.chapter_id
    LEFT JOIN public.modules m ON m.id = c.module_id
    WHERE e.status = 'published'
      AND e.type <> 'pronunciation_repeat'
      AND (
        (v_exam.chapter_id IS NOT NULL AND l.chapter_id = v_exam.chapter_id)
        OR (v_exam.module_id IS NOT NULL AND c.module_id = v_exam.module_id)
        OR (v_exam.level_id IS NOT NULL AND m.level_id = v_exam.level_id)
        OR (v_exam.chapter_id IS NULL AND v_exam.module_id IS NULL AND v_exam.level_id IS NULL AND e.lesson_id IS NOT NULL)
      )
    ORDER BY random()
    LIMIT v_limit;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_exam_questions(uuid) TO anon, authenticated, service_role;

-- 3. RPC: Сохранение попытки экзамена, автоматический зачёт и начисление +40 XP
CREATE OR REPLACE FUNCTION public.submit_exam_attempt(
  p_exam_id uuid,
  p_score_pct integer,
  p_answers jsonb,
  p_breakdown jsonb,
  p_recommended_level_num integer DEFAULT NULL
)
RETURNS public.exam_attempts
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_exam public.exams;
  v_attempt_no smallint;
  v_score smallint;
  v_passed boolean;
  v_already_passed boolean;
  v_rec_level_id integer := NULL;
  v_row public.exam_attempts;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Войдите в аккаунт для сохранения результата экзамена';
  END IF;

  SELECT * INTO v_exam FROM public.exams WHERE id = p_exam_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Экзамен не найден';
  END IF;

  v_score := greatest(0, least(100, coalesce(p_score_pct, 0)))::smallint;
  v_passed := (v_score >= v_exam.pass_pct);

  SELECT coalesce(max(attempt_no), 0) + 1,
         bool_or(coalesce(passed, false))
    INTO v_attempt_no, v_already_passed
  FROM public.exam_attempts
  WHERE exam_id = p_exam_id AND student_id = v_uid;

  IF p_recommended_level_num IS NOT NULL THEN
    SELECT id INTO v_rec_level_id FROM public.levels WHERE number = p_recommended_level_num LIMIT 1;
  END IF;

  INSERT INTO public.exam_attempts (
    exam_id,
    student_id,
    attempt_no,
    finished_at,
    answers,
    score_pct,
    passed,
    breakdown,
    recommended_level_id
  )
  VALUES (
    p_exam_id,
    v_uid,
    v_attempt_no,
    now(),
    coalesce(p_answers, '[]'::jsonb),
    v_score,
    v_passed,
    coalesce(p_breakdown, '{}'::jsonb),
    v_rec_level_id
  )
  RETURNING * INTO v_row;

  IF v_exam.scope = 'placement' THEN
    UPDATE public.profiles
    SET placement_completed_at = coalesce(placement_completed_at, now())
    WHERE id = v_uid;
  ELSIF v_passed AND NOT coalesce(v_already_passed, false) THEN
    PERFORM private.grant_xp(v_uid, private.local_today(v_uid), 'exam', p_exam_id::text, 40, true);
  END IF;

  RETURN v_row;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.submit_exam_attempt(uuid, integer, jsonb, jsonb, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_exam_attempt(uuid, integer, jsonb, jsonb, integer) TO authenticated, service_role;

-- 4. RPC: Применение рекомендованного уровня по итогам Вступительного теста
CREATE OR REPLACE FUNCTION public.apply_placement_level(p_level_number integer)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_lv_id integer;
  v_mod_id integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Необходима авторизация';
  END IF;

  SELECT id INTO v_lv_id FROM public.levels WHERE number = p_level_number LIMIT 1;
  IF v_lv_id IS NULL THEN
    RAISE EXCEPTION 'Уровень не найден';
  END IF;

  SELECT id INTO v_mod_id
  FROM public.modules
  WHERE level_id = v_lv_id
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

-- 5. Наполнение: Вступительный тест (15 ступенчатых вопросов по Уровням 0–5) и экзамены глав/модулей/уровня
DO $$
DECLARE
  v_lv0 integer;
  v_lv1 integer;
  v_mod1 integer;
  v_ch0 integer;
  v_ch1 integer;
BEGIN
  SELECT id INTO v_lv0 FROM public.levels WHERE number = 0;
  SELECT id INTO v_lv1 FROM public.levels WHERE number = 1;
  SELECT id INTO v_mod1 FROM public.modules WHERE level_id = v_lv1 AND number = 1;
  SELECT m_ch.id INTO v_ch0
    FROM public.chapters m_ch
    JOIN public.modules m ON m.id = m_ch.module_id
    WHERE m.level_id = v_lv0 LIMIT 1;
  SELECT id INTO v_ch1 FROM public.chapters WHERE module_id = v_mod1 AND number = 1;

  -- Очищаем прежний банк вступительного теста при повторном накате
  DELETE FROM public.exercises WHERE is_exam_pool = true AND lesson_id IS NULL AND (payload ? 'placement_tier');
  DELETE FROM public.exams WHERE group_id IS NULL AND scope IN ('placement', 'chapter', 'module', 'level');

  -- 15 диагностических вопросов Вступительного теста (от алфавита до синтаксиса и чтения текста)
  INSERT INTO public.exercises (
    lesson_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, is_exam_pool, status, sort
  ) VALUES
    -- Ступень 0: Арабская письменность (вопросы 1–4)
    (
      NULL, 'reading', 'letter_forms',
      '1. [Письменность] Какая из этих форм является буквой «Та» (ت) в середине слова?',
      NULL,
      '{"placement_tier": 0, "options": ["ـتـ", "ـبـ", "ـثـ", "ـيـ"], "correct": 0}'::jsonb,
      'У буквы «Та» (ـتـ) две точки расположены СВЕРХУ над соединительной строкой.',
      1, true, 'published', 101
    ),
    (
      NULL, 'reading', 'harakat_drill',
      '2. [Письменность] Как правильно читается слово с шаддой и танвином дамма:',
      'مُعَلِّمٌ',
      '{"placement_tier": 0, "tts_text": "مُعَلِّمٌ", "options": ["муʿаллимун", "муʿалиман", "маʿалламу", "муʿаллимин"], "correct": 0}'::jsonb,
      'Шадда с кясрой на букве ل даёт удвоенное «лли», а две даммы на конце (ـٌ) — танвин «-ун».',
      1, true, 'published', 102
    ),
    (
      NULL, 'reading', 'syllable_reading',
      '3. [Письменность] Почему в слове «دَرْسٌ» буквы د и ر не соединены со следующими за ними буквами?',
      'دَرْسٌ',
      '{"placement_tier": 0, "tts_text": "دَرْسٌ", "options": ["Буквы د и ر никогда не соединяются слева", "Из-за сукуна над буквой ر", "В начале слова буквы не соединяются", "После краткой фатхи соединение рвётся"], "correct": 0}'::jsonb,
      'Шесть букв арабского алфавита (ا، د، ذ، ر، ز، و) не соединяются с последующей буквой слева.',
      1, true, 'published', 103
    ),
    (
      NULL, 'reading', 'grammar_choice',
      '4. [Письменность] В каком слове буква «лям» определённого артикля «الـ» НЕ читается, а следующая солнечная буква удваивается?',
      NULL,
      '{"placement_tier": 0, "options": ["السَّلَامُ", "الْقَلَمُ", "الْكِتَابُ", "الْمَسْجِدُ"], "correct": 0}'::jsonb,
      'Буква س — солнечная: артикль ассимилируется и слово читается «ас-саля̄му». Буквы ق، ك، م — лунные.',
      1, true, 'published', 104
    ),

    -- Ступень 1: Начальный уровень A1.1 (вопросы 5–8)
    (
      NULL, 'listening', 'listen_pick',
      '5. [Уровень 1] Прослушайте вопрос преподавателя и выберите его точный смысл:',
      NULL,
      '{"placement_tier": 1, "tts_text": "مَرْحَبًا يَا طَارِقُ، هَلْ أَنْتَ طَالِبٌ جَدِيدٌ؟", "options": ["Приветствую, о Тарик! Ты новый ученик?", "Добро пожаловать, Тарик! Где твой учитель?", "Мир тебе, Тарик! Это первый урок?", "Приветствую, Тарик! Ты преподаватель арабского языка?"], "correct": 0}'::jsonb,
      'Прозвучала фраза: مَرْحَبًا يَا طَارِقُ، هَلْ أَنْتَ طَالِبٌ جَدِيدٌ؟ («Приветствую, о Тарик! Ты новый ученик?»).',
      2, true, 'published', 105
    ),
    (
      NULL, 'grammar_vocab', 'grammar_choice',
      '6. [Уровень 1] Выберите грамматически верное прилагательное для подлежащего женского рода:',
      'هٰذِهِ طَالِبَةٌ ___ .',
      '{"placement_tier": 1, "options": ["جَدِيدَةٌ", "جَدِيدٌ", "الْجَدِيدَةُ", "جَدِيدًا"], "correct": 0}'::jsonb,
      'Сказуемое-словосочетание طَالِبَةٌ جَدِيدَةٌ согласуется в женском роде (ـَةٌ) и неопределённом состоянии.',
      2, true, 'published', 106
    ),
    (
      NULL, 'grammar_vocab', 'grammar_choice',
      '7. [Уровень 1] Какая форма слова верна после звательной частицы «يَا»?',
      'السَّلَامُ عَلَيْكُمْ يَا ___ !',
      '{"placement_tier": 1, "options": ["أُسْتَاذُ", "أُسْتَاذٌ", "أُسْتَاذٍ", "الْأُسْتَاذُ"], "correct": 0}'::jsonb,
      'После звательной частицы يَا однословное обращение теряет танвин и оканчивается на одну дамму: يَا أُسْتَاذُ.',
      2, true, 'published', 107
    ),
    (
      NULL, 'grammar_vocab', 'build_sentence',
      '8. [Уровень 1] Соберите предложение: «Я преподаватель арабского языка»',
      NULL,
      '{"placement_tier": 1, "target_tokens": ["أَنَا", "مُعَلِّمُ", "اللُّغَةِ", "الْعَرَبِيَّةِ."], "distractors": ["مُعَلِّمَةٌ", "أَنْتَ"]}'::jsonb,
      'В конструкции идафы слово مُعَلِّمُ ставится без танвина и без артикля перед اللُّغَةِ الْعَرَبِيَّةِ.',
      2, true, 'published', 108
    ),

    -- Ступень 2: Начальный уровень II A1.2 (вопросы 9–11)
    (
      NULL, 'grammar_vocab', 'grammar_choice',
      '9. [Уровень 2] Выберите правильную форму глагола настоящего времени: «Ясир пишет урок в тетради»',
      'يَاسِرٌ ___ الدَّرْسَ فِي الدَّفْتَرِ.',
      '{"placement_tier": 2, "options": ["يَكْتُبُ", "تَكْتُبُ", "أَكْتُبُ", "نَكْتُبُ"], "correct": 0}'::jsonb,
      'Для 3-го лица мужского рода единственного числа (هُوَ) глагол настоящего времени начинается с префикса يَـ: يَكْتُبُ.',
      2, true, 'published', 109
    ),
    (
      NULL, 'grammar_vocab', 'grammar_choice',
      '10. [Уровень 2] Какой падеж принимает имя после предлога «فِي»?',
      'الطُّلَّابُ يَجْلِسُونَ فِي ___ .',
      '{"placement_tier": 2, "options": ["الْفَصْلِ", "الْفَصْلُ", "الْفَصْلَ", "فَصْلٌ"], "correct": 0}'::jsonb,
      'После предлогов места (فِي، إِلَى، مِنْ، عَلَى) имя ставится в родительном падеже (маджрур) с кясрой: فِي الْفَصْلِ.',
      2, true, 'published', 110
    ),
    (
      NULL, 'grammar_vocab', 'grammar_choice',
      '11. [Уровень 2] Как правильно оформить первое слово идафы («дверь мечети открыта»)?',
      '___ الْمَسْجِدِ مَفْتُوحٌ.',
      '{"placement_tier": 2, "options": ["بَابُ", "الْبَابُ", "بَابٌ", "بَابَ"], "correct": 0}'::jsonb,
      'Первый член идафы (мудаф) никогда не принимает артикль الـ и танвин: بَابُ الْمَسْجِدِ.',
      3, true, 'published', 111
    ),

    -- Ступени 3–5: Базовый и Средний уровни A2–B1 (вопросы 12–15)
    (
      NULL, 'grammar_vocab', 'grammar_choice',
      '12. [Уровень 3] Выберите верную форму глагола прошедшего времени: «Я пошёл в библиотеку утром»',
      '___ إِلَى الْمَكْتَبَةِ صَبَاحًا.',
      '{"placement_tier": 3, "options": ["ذَهَبْتُ", "ذَهَبْتَ", "ذَهَبَ", "ذَهَبُوا"], "correct": 0}'::jsonb,
      'В прошедшем времени для 1-го лица единственного числа («я») присоединяется суффикс ـْتُ: ذَهَبْتُ.',
      3, true, 'published', 112
    ),
    (
      NULL, 'grammar_vocab', 'grammar_choice',
      '13. [Уровень 4] Выберите правильные огласовки подлежащего и сказуемого после частицы «إِنَّ»:',
      'إِنَّ ___ ___ .',
      '{"placement_tier": 4, "options": ["الْعِلْمَ نَافِعٌ", "الْعِلْمُ نَافِعٌ", "الْعِلْمُ نَافِعًا", "الْعِلْمِ نَافِعٍ"], "correct": 0}'::jsonb,
      'Частица إِنَّ ставит подлежащее в винительный падеж (фатха: الْعِلْمَ), а сказуемое оставляет в именительном (дамма: نَافِعٌ).',
      4, true, 'published', 113
    ),
    (
      NULL, 'grammar_vocab', 'grammar_choice',
      '14. [Уровень 4] Как оформляется именная часть сказуемого при глаголе «كَانَ» («Экзамен был лёгким»)?',
      'كَانَ الِاخْتِبَارُ ___ .',
      '{"placement_tier": 4, "options": ["سَهْلًا", "سَهْلٌ", "سَهْلٍ", "السَّهْلُ"], "correct": 0}'::jsonb,
      'Глагол كَانَ оставляет подлежащее в именительном падеже (الِاخْتِبَارُ), а сказуемое ставит в винительный падеж: سَهْلًا.',
      4, true, 'published', 114
    ),
    (
      NULL, 'reading', 'reading_comprehension',
      '15. [Уровень 5] Прочитайте короткий классический отрывок и определите, что автор называет ключом к пониманию наук:',
      'طَلَبُ الْعِلْمِ يَحْتَاجُ إِلَى الصَّبْرِ وَالْمُدَاوَمَةِ، وَإِتْقَانُ اللُّغَةِ الْعَرَبِيَّةِ مِفْتَاحٌ لِفَهْمِ الْكِتَابِ وَالسُّنَّةِ وَكُتُبِ الْعُلَمَاءِ.',
      '{"placement_tier": 5, "options": ["Совершенное владение арабским языком", "Быстрое чтение без повторения", "Изучение только современных газет", "Заучивание слов без грамматики"], "correct": 0}'::jsonb,
      'В тексте сказано: وَإِتْقَانُ اللُّغَةِ الْعَرَبِيَّةِ مِفْتَاحٌ لِفَهْمِ الْكِتَابِ وَالسُّنَّةِ وَكُتُبِ الْعُلَمَاءِ.',
      4, true, 'published', 115
    );

  -- Создаём 5 эталонных экзаменов платформы (Вступительный тест + глава + модуль + уровень)
  INSERT INTO public.exams (scope, title, config, time_limit_min, pass_pct, show_results, status)
  VALUES (
    'placement',
    'Вступительное тестирование · Определение вашего уровня (Уровни 0–5)',
    '{"question_count": 15, "description": "Ступенчатая диагностика от арабского алфавита и огласовок до глаголов, падежей и чтения текстов. По итогам система порекомендует точный уровень старта."}'::jsonb,
    20, 1, true, 'published'
  );

  IF v_ch0 IS NOT NULL THEN
    INSERT INTO public.exams (scope, level_id, chapter_id, title, config, time_limit_min, pass_pct, show_results, status)
    VALUES (
      'chapter', v_lv0, v_ch0,
      'Экзамен после Главы 1 (Уровень 0) · Буквы ا ب ت ث и краткие гласные',
      '{"question_count": 5}'::jsonb,
      10, 80, true, 'published'
    );
  END IF;

  IF v_lv0 IS NOT NULL THEN
    INSERT INTO public.exams (scope, level_id, title, config, time_limit_min, pass_pct, show_results, status)
    VALUES (
      'level', v_lv0,
      'Итоговый экзамен Уровня 0 · Арабская письменность',
      '{"question_count": 5}'::jsonb,
      15, 85, true, 'published'
    );
  END IF;

  IF v_ch1 IS NOT NULL THEN
    INSERT INTO public.exams (scope, level_id, module_id, chapter_id, title, config, time_limit_min, pass_pct, show_results, status)
    VALUES (
      'chapter', v_lv1, v_mod1, v_ch1,
      'Экзамен после Главы 1 (Уровень 1) · Приветствие мира и первая встреча',
      '{"question_count": 8}'::jsonb,
      15, 80, true, 'published'
    );
  END IF;

  IF v_mod1 IS NOT NULL THEN
    INSERT INTO public.exams (scope, level_id, module_id, title, config, time_limit_min, pass_pct, show_results, status)
    VALUES (
      'module', v_lv1, v_mod1,
      'Экзамен после Модуля 1.1 · Слова мира, знакомство и круг общения',
      '{"question_count": 10}'::jsonb,
      20, 80, true, 'published'
    );
  END IF;
END $$;
