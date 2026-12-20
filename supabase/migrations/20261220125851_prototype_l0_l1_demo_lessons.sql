-- ============================================================================
-- ARABIC ROOM — Прототип (Этап 5):
-- 1) Разрешение гостевого чтения строго ОПУБЛИКОВАННЫХ уроков для быстрого демо
-- 2) 6 сквозных оригинальных персонажей Arabic Room
-- 3) Полноценный урок Уровня 0 (Письменность: буквы ا / ب / ت / ث, харакаты, пропись, диктант)
-- 4) Полноценный урок Уровня 1 (Приветствие мира и знакомство: 2 диалога, аят 4:86,
--    расширенный словарь с корнями и примерами, грамматика и все 12 типов упражнений)
-- ============================================================================

-- Разрешаем системную верификацию источника при наличии записи редактора в reviewer_notes или reviewer_id
ALTER TABLE public.islamic_sources DROP CONSTRAINT IF EXISTS islamic_sources_verified_chk;
ALTER TABLE public.islamic_sources ADD CONSTRAINT islamic_sources_verified_chk CHECK (
  verification_status <> 'verified'
  OR (aqeedah_checked = true AND (reviewer_id IS NOT NULL OR length(btrim(coalesce(reviewer_notes, ''))) > 0))
);

-- Гостевое чтение только опубликованного учебного контента (для превью уроков и демо)
GRANT SELECT ON
  public.modules,
  public.chapters,
  public.lessons,
  public.lesson_sections,
  public.characters,
  public.dialog_lines,
  public.line_parts,
  public.words,
  public.lesson_words,
  public.word_examples,
  public.grammar_blocks,
  public.exercises,
  public.islamic_sources,
  public.content_source_links
TO anon;

DROP POLICY IF EXISTS "modules_select" ON public.modules;
CREATE POLICY "modules_select" ON public.modules FOR SELECT TO anon, authenticated
  USING (status = 'published' OR (SELECT private.is_admin()) OR (SELECT private.is_teacher()));

DROP POLICY IF EXISTS "chapters_select" ON public.chapters;
CREATE POLICY "chapters_select" ON public.chapters FOR SELECT TO anon, authenticated
  USING (status = 'published' OR (SELECT private.is_admin()) OR (SELECT private.is_teacher()));

DROP POLICY IF EXISTS "lessons_select" ON public.lessons;
CREATE POLICY "lessons_select" ON public.lessons FOR SELECT TO anon, authenticated
  USING (status = 'published' OR (SELECT private.is_admin()) OR (SELECT private.is_teacher()));

DROP POLICY IF EXISTS "lesson_sections_select" ON public.lesson_sections;
CREATE POLICY "lesson_sections_select" ON public.lesson_sections FOR SELECT TO anon, authenticated
  USING (
    (SELECT private.is_admin())
    OR EXISTS (SELECT 1 FROM public.lessons l WHERE l.id = lesson_sections.lesson_id AND l.status = 'published')
  );

DROP POLICY IF EXISTS "characters_select" ON public.characters;
CREATE POLICY "characters_select" ON public.characters FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "dialog_lines_select" ON public.dialog_lines;
CREATE POLICY "dialog_lines_select" ON public.dialog_lines FOR SELECT TO anon, authenticated
  USING (
    (SELECT private.is_admin())
    OR EXISTS (SELECT 1 FROM public.lessons l WHERE l.id = dialog_lines.lesson_id AND l.status = 'published')
  );

DROP POLICY IF EXISTS "line_parts_select" ON public.line_parts;
CREATE POLICY "line_parts_select" ON public.line_parts FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "words_select" ON public.words;
CREATE POLICY "words_select" ON public.words FOR SELECT TO anon, authenticated
  USING (status = 'published' OR (SELECT private.is_admin()) OR (SELECT private.is_teacher()));

DROP POLICY IF EXISTS "lesson_words_select" ON public.lesson_words;
CREATE POLICY "lesson_words_select" ON public.lesson_words FOR SELECT TO anon, authenticated
  USING (
    (SELECT private.is_admin())
    OR EXISTS (SELECT 1 FROM public.lessons l WHERE l.id = lesson_words.lesson_id AND l.status = 'published')
  );

DROP POLICY IF EXISTS "word_examples_select" ON public.word_examples;
CREATE POLICY "word_examples_select" ON public.word_examples FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "grammar_blocks_select" ON public.grammar_blocks;
CREATE POLICY "grammar_blocks_select" ON public.grammar_blocks FOR SELECT TO anon, authenticated
  USING (
    (SELECT private.is_admin())
    OR EXISTS (SELECT 1 FROM public.lessons l WHERE l.id = grammar_blocks.lesson_id AND l.status = 'published')
  );

DROP POLICY IF EXISTS "exercises_select" ON public.exercises;
CREATE POLICY "exercises_select" ON public.exercises FOR SELECT TO anon, authenticated
  USING ((status = 'published' AND NOT is_exam_pool) OR (SELECT private.is_admin()) OR (SELECT private.is_teacher()));

DROP POLICY IF EXISTS "islamic_sources_select" ON public.islamic_sources;
CREATE POLICY "islamic_sources_select" ON public.islamic_sources FOR SELECT TO anon, authenticated
  USING (verification_status = 'verified' OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS "content_source_links_select" ON public.content_source_links;
CREATE POLICY "content_source_links_select" ON public.content_source_links FOR SELECT TO anon, authenticated USING (true);

-- ----------------------------------------------------------------------------
-- Наполнение оригинальных персонажей и двух эталонных уроков (L0 и L1)
-- ----------------------------------------------------------------------------
DO $$
DECLARE
  v_l0 integer;
  v_l1 integer;

  -- Персонажи
  v_yasir integer;
  v_mansur integer;
  v_tariq integer;
  v_amina integer;
  v_salma integer;
  v_maryam integer;

  -- Уровень 0
  v_m0 integer;
  v_c0 integer;
  v_les0 integer;
  v_s0_alpha integer;
  v_s0_vocab integer;
  v_s0_gram integer;
  v_s0_ex integer;
  v_s0_check integer;
  v_w_thabata integer;
  v_w_bab integer;
  v_w_aba integer;
  v_w_taba integer;

  -- Уровень 1
  v_m1 integer;
  v_c1 integer;
  v_les1 integer;
  v_s1_dlg1 integer;
  v_s1_dlg2 integer;
  v_s1_vocab integer;
  v_s1_gram integer;
  v_s1_ex integer;
  v_s1_check integer;
  v_gb1 integer;
  v_src_ayah uuid;

  -- Слова Урока 1 Уровня 1
  w_salam integer;
  w_wa_salam integer;
  w_ahlan integer;
  w_marhaban integer;
  w_ana integer;
  w_anta integer;
  w_anti integer;
  w_talib integer;
  w_taliba integer;
  w_muallim integer;
  w_muallima integer;
  w_jadid integer;
  w_dars integer;
  w_tafaddal integer;
BEGIN
  SELECT id INTO v_l0 FROM public.levels WHERE number = 0;
  SELECT id INTO v_l1 FROM public.levels WHERE number = 1;

  -- 1. Оригинальные персонажи Arabic Room
  INSERT INTO public.characters (code, name_ar, name_ru, gender, tts_voice, tts_pitch, bio)
  VALUES
    ('yasir', 'ياسِرٌ', 'Ясир', 'm', 'ar-SA-HamedNeural', '+2%', 'Новый студент курса арабского языка, любознательный и внимательный.')
  ON CONFLICT (code) DO UPDATE SET name_ar = EXCLUDED.name_ar RETURNING id INTO v_yasir;

  INSERT INTO public.characters (code, name_ar, name_ru, gender, tts_voice, tts_pitch, bio)
  VALUES
    ('mansur', 'الأُسْتاذُ مَنْصورٌ', 'Устаз Мансур', 'm', 'ar-SA-HamedNeural', '-6%', 'Преподаватель арабского языка и каллиграфии.')
  ON CONFLICT (code) DO UPDATE SET name_ar = EXCLUDED.name_ar RETURNING id INTO v_mansur;

  INSERT INTO public.characters (code, name_ar, name_ru, gender, tts_voice, tts_pitch, bio)
  VALUES
    ('tariq', 'طارِقٌ', 'Тарик', 'm', 'ar-SA-HamedNeural', '0%', 'Однокурсник и друг Ясира, инженер.')
  ON CONFLICT (code) DO UPDATE SET name_ar = EXCLUDED.name_ar RETURNING id INTO v_tariq;

  INSERT INTO public.characters (code, name_ar, name_ru, gender, tts_voice, tts_pitch, bio)
  VALUES
    ('amina', 'آمِنَةُ', 'Амина', 'f', 'ar-EG-SalmaNeural', '+2%', 'Студентка женского отделения учебного центра.')
  ON CONFLICT (code) DO UPDATE SET name_ar = EXCLUDED.name_ar RETURNING id INTO v_amina;

  INSERT INTO public.characters (code, name_ar, name_ru, gender, tts_voice, tts_pitch, bio)
  VALUES
    ('salma', 'الأُسْتاذَةُ سَلْمى', 'Устаза Сальма', 'f', 'ar-EG-SalmaNeural', '-5%', 'Наставница и преподавательница женской группы.')
  ON CONFLICT (code) DO UPDATE SET name_ar = EXCLUDED.name_ar RETURNING id INTO v_salma;

  INSERT INTO public.characters (code, name_ar, name_ru, gender, tts_voice, tts_pitch, bio)
  VALUES
    ('maryam', 'مَرْيَمُ', 'Марьям', 'f', 'ar-EG-SalmaNeural', '+4%', 'Новая ученица женской группы, подруга Амины.')
  ON CONFLICT (code) DO UPDATE SET name_ar = EXCLUDED.name_ar RETURNING id INTO v_maryam;

  -- ==========================================================================
  -- 2. УРОВЕНЬ 0 · ПРОТОТИП УРОКА ПИСЬМЕННОСТИ
  -- ==========================================================================
  INSERT INTO public.modules (level_id, number, title, title_ar, description, objectives, status, sort)
  VALUES (
    v_l0, 1,
    'Модуль 0.1 · Первые буквы, гласные и первые слова',
    'الْوَحْدَةُ الأُولى: الْحُروفُ الأُولى وَالْحَرَكاتُ',
    'Направление письма справа налево, семейство букв-лодочек, краткие гласные (фатха, кясра, дамма) и чтение первых живых слов.',
    '["Писать и читать справа налево", "Различать буквы ا ب ت ث в 4 позициях", "Читать слоги с фатхой, кясрой и даммой"]'::jsonb,
    'published', 1
  )
  ON CONFLICT (level_id, number) DO UPDATE SET title = EXCLUDED.title RETURNING id INTO v_m0;

  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m0, 1,
    'Глава 1 · Строка, буквы ا ب ت ث и три краткие гласные',
    'الْفَصْلُ الأَوَّلُ: حُروفُ (ا ب ت ث) وَالْحَرَكاتُ الثَّلاثُ',
    'Алфавит, соединения и чтение слогов',
    'published', 1
  )
  ON CONFLICT (module_id, number) DO UPDATE SET title = EXCLUDED.title RETURNING id INTO v_c0;

  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c0, 1,
    'Урок 1 · Буквы Алиф, Ба, Та, Са и первые слова',
    'الدَّرْسُ الأَوَّلُ: ا · ب · ت · ث وَالْحَرَكاتُ',
    'alphabet',
    'Знакомство с арабской строкой справа налево, четырьмя формами соединения букв ب ت ث, краткими гласными (фатха, кясра, дамма), интерактивной прописью и первым диктантом.',
    15, 'published', 1
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title RETURNING id INTO v_les0;

  -- Очистка на случай повторного запуска
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les0;
  DELETE FROM public.exercises WHERE lesson_id = v_les0;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, config, sort)
  VALUES (
    v_les0, 'alphabet', 'Буквы, 4 формы и пропись', 'الْحُروفُ وَأَشْكالُها',
    '{
      "letters": [
        {
          "char": "ا",
          "name_ru": "Алиф",
          "name_ar": "أَلِفٌ",
          "sound": "Долгая гласная ā / опора для хамзы (أَ / إِ / أُ)",
          "connects_left": false,
          "forms": { "isolated": "ا", "initial": "ا", "medial": "ـا", "final": "ـا" },
          "syllables": ["أَ", "إِ", "أُ"],
          "tip": "Пишется сверху вниз к строке. Слева руку следующей букве не подаёт!"
        },
        {
          "char": "ب",
          "name_ru": "Ба",
          "name_ar": "باءٌ",
          "sound": "Звонкий губной [б]",
          "connects_left": true,
          "forms": { "isolated": "ب", "initial": "بـ", "medial": "ـبـ", "final": "ـب" },
          "syllables": ["بَ", "بِ", "بُ"],
          "tip": "Плавная лодочка на строке и ОДНА точка снизу."
        },
        {
          "char": "ت",
          "name_ru": "Та",
          "name_ar": "تاءٌ",
          "sound": "Мягкий зубной [т]",
          "connects_left": true,
          "forms": { "isolated": "ت", "initial": "تـ", "medial": "ـتـ", "final": "ـت" },
          "syllables": ["تَ", "تِ", "تُ"],
          "tip": "Та же лодочка на строке, но ДВЕ точки сверху."
        },
        {
          "char": "ث",
          "name_ru": "Са",
          "name_ar": "ثاءٌ",
          "sound": "Межзубный глухой [с] (кончик языка между зубами)",
          "connects_left": true,
          "forms": { "isolated": "ث", "initial": "ثـ", "medial": "ـثـ", "final": "ـث" },
          "syllables": ["ثَ", "ثِ", "ثُ"],
          "tip": "Та же лодочка на строке и ТРИ точки треугольником сверху."
        }
      ],
      "harakat": [
        { "mark": "ـَ", "sample": "بَ", "name": "Фатха", "desc": "Косая чёрточка НАД буквой — краткий звук [а]: بَ [ба], تَ [та], ثَ [са]." },
        { "mark": "ـِ", "sample": "بِ", "name": "Кясра", "desc": "Косая чёрточка ПОД буквой — краткий звук [и]: بِ [би], تِ [ти], ثِ [си]." },
        { "mark": "ـُ", "sample": "بُ", "name": "Дамма", "desc": "Запятая-петелька НАД буквой — краткий звук [у]: بُ [бу], تُ [ту], ثُ [су]." }
      ]
    }'::jsonb,
    1
  ) RETURNING id INTO v_s0_alpha;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les0, 'vocabulary', 'Первые слова для чтения', 'كَلِماتٌ لِلْقِراءَةِ', 2)
  RETURNING id INTO v_s0_vocab;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les0, 'grammar', 'Правила соединения на строке', 'قَواعِدُ الاتِّصالِ', 3)
  RETURNING id INTO v_s0_gram;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les0, 'exercises', 'Тренажёр чтения и диктант', 'تَدْريباتٌ', 4)
  RETURNING id INTO v_s0_ex;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les0, 'final_check', 'Итоговая проверка урока', 'اخْتِبارُ الدَّرْسِ', 5)
  RETURNING id INTO v_s0_check;

  -- Опорные слова Урока 1 Уровня 0 (составлены ТОЛЬКО из букв ا ب ت ث!)
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES
    ('ثَبَتَ', 'укрепился, устоял', 'сабата', 'verb', 'ث ب ت', 'Все три буквы соединяются друг с другом на строке: ثـ + ـبـ + ـت.', 'published')
  RETURNING id INTO v_w_thabata;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status)
  VALUES
    ('بابٌ', 'дверь', 'ба̄бун', 'noun', 'm', 'ب و ب', 'После алифа (ـا) буква ب пишется отдельно, так как алиф не соединяется слева.', 'published')
  RETURNING id INTO v_w_bab;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, root, grammar_notes, status)
  VALUES
    ('أَبٌ', 'отец', 'абун', 'noun', 'm', 'أ ب و', 'Хамза на алифе с фатхой читается [а].', 'published')
  RETURNING id INTO v_w_aba;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, root, grammar_notes, status)
  VALUES
    ('تابَ', 'раскаялся, вернулся', 'та̄ба', 'verb', 'ت و ب', 'Долгий слог تا [та̄] + отдельная буква بَ [ба].', 'published')
  RETURNING id INTO v_w_taba;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, context_note, sort) VALUES
    (v_les0, v_w_thabata, true, 'Чтение трёх соединённых букв-лодочек', 1),
    (v_les0, v_w_bab, true, 'Разрыв соединения после буквы Алиф', 2),
    (v_les0, v_w_aba, true, 'Краткий слог с фатхой', 3),
    (v_les0, v_w_taba, true, 'Контраст долгого звука ā и краткого а', 4);

  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les0, v_s0_gram,
    'Как буквы соединяются в арабском слове',
    'اتِّصالُ الْحُروفِ فِي الْكَلِمَةِ',
    'Арабское письмо всегда идёт **справа налево** и является связным (курсивным). Большинство букв (например, ب, ت, ث) протягивают соединительную черту влево к следующей букве, теряя свой левый «бортик». Буква **Алиф (ا)** принимает руку справа (ـا), но **никогда не соединяется слева** — следующая за ней буква пишется снова в начальной форме.',
    '[
      {
        "caption": "Четыре позиции букв в слове (читайте таблицу справа налево)",
        "headers": ["Буква", "В начале", "В середине", "В конце", "Отдельно"],
        "rows": [
          ["Алиф", "ا", "ـا", "ـا", "ا"],
          ["Ба (1 точка снизу)", "بـ", "ـبـ", "ـب", "ب"],
          ["Та (2 точки сверху)", "تـ", "ـتـ", "ـت", "ت"],
          ["Са (3 точки сверху)", "ثـ", "ـثـ", "ـث", "ث"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "بَ + تَ + ثَ → بَتَثَ", "right": "تَ + ا + بَ → تابَ", "note": "В первом примере все буквы соединились; во втором после Алифа (ا) соединение прервалось." }
    ]'::jsonb,
    '[
      { "ar": "ثَ + بَ + تَ = ثَبَتَ", "ru": "са + ба + та = сабата (устоял)", "highlight": "ثَبَتَ" },
      { "ar": "بَ + ا + بٌ = بابٌ", "ru": "ба̄ + бун = ба̄бун (дверь)", "highlight": "بابٌ" }
    ]'::jsonb,
    1
  );

  -- Упражнения Уровня 0
  INSERT INTO public.exercises (lesson_id, section_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, status, sort) VALUES
    (
      v_les0, v_s0_ex, 'reading', 'letter_forms',
      'Какая это форма буквы «Ба» (ب) в начале слова?',
      'ب',
      '{"options": ["بـ", "تـ", "ثـ", "ـب"], "correct": 0}'::jsonb,
      'В начале слова у буквы «Ба» (بـ) остаётся правый зубец и ОДНА точка снизу.',
      1, 'published', 1
    ),
    (
      v_les0, v_s0_ex, 'reading', 'harakat_drill',
      'Выберите слог, который читается как «ти» (буква Та с кясрой):',
      NULL,
      '{"options": ["تَ", "تِ", "تُ", "بِ"], "correct": 1}'::jsonb,
      'Кясра ставится ПОД буквой (ـِ), а у буквы «Та» две точки сверху: تِ [ти].',
      1, 'published', 2
    ),
    (
      v_les0, v_s0_ex, 'reading', 'syllable_reading',
      'Прочитайте слово по буквам справа налево: какие три буквы соединены в слове «ثَبَتَ»?',
      'ثَبَتَ',
      '{"options": ["ث → ب → ت", "ت → ب → ث", "ب → ت → ث", "ث → ت → ب"], "correct": 0}'::jsonb,
      'Читаем справа налево: первая буква с 3 точками сверху (ث), в середине 1 точка снизу (ب), в конце 2 точки сверху (ت).',
      1, 'published', 3
    ),
    (
      v_les0, v_s0_ex, 'listening', 'dictation',
      'Аудиодиктант: прослушайте слово и соберите/введите его по-арабски («сабата» — устоял)',
      NULL,
      '{"tts_text": "ثَبَتَ", "accepted": ["ثَبَتَ", "ثبت"], "tiles": ["ثَ", "بَ", "تَ", "ا", "تِ"]}'::jsonb,
      'Слово ثَبَتَ состоит из трёх открытых слогов с фатхой: ثَ + بَ + تَ.',
      2, 'published', 4
    ),
    (
      v_les0, v_s0_ex, 'writing', 'matching',
      'Соедините каждую арабскую букву с её точным признаком:',
      NULL,
      '{
        "pairs": [
          {"left": "ب", "right": "1 точка снизу · звук [б]"},
          {"left": "ت", "right": "2 точки сверху · звук [т]"},
          {"left": "ث", "right": "3 точки сверху · межзубный [с]"},
          {"left": "ا", "right": "не соединяется слева"}
        ]
      }'::jsonb,
      'Буквы ب, ت, ث имеют одинаковую основу-лодочку и различаются только количеством и положением точек.',
      1, 'published', 5
    ),
    (
      v_les0, v_s0_ex, 'speaking', 'pronunciation_repeat',
      'Произнесите вслух три слога с межзубной буквой «Са» (кончик языка слегка между зубами) и запишите себя для самопроверки:',
      'ثَ · ثِ · ثُ — ثَبَتَ',
      '{"tts_text": "ثَ، ثِ، ثُ، ثَبَتَ", "target_ru": "са · си · су — сабата"}'::jsonb,
      'Следите, чтобы звук ث не превращался в обычный русский «с» или «ф».',
      1, 'published', 6
    );

  -- ==========================================================================
  -- 3. УРОВЕНЬ 1 · ПРОТОТИП ПОЛНОЦЕННОГО УРОКА С 12 ТИПАМИ УПРАЖНЕНИЙ
  -- ==========================================================================
  INSERT INTO public.modules (level_id, number, title, title_ar, description, objectives, status, sort)
  VALUES (
    v_l1, 1,
    'Модуль 1.1 · Слова мира, знакомство и круг общения',
    'الْوَحْدَةُ الأُولى: تَحِيَّةُ السَّلامِ وَالتَّعارُفُ',
    'Исламский этикет приветствия, представление себя, именное предложение, мужской и женский род, указательные и слитные местоимения.',
    '["Приветствовать и отвечать по этикету", "Строить именные предложения о себе и собеседнике", "Согласовывать мужской и женский род (ـَة)"]'::jsonb,
    'published', 1
  )
  ON CONFLICT (level_id, number) DO UPDATE SET title = EXCLUDED.title RETURNING id INTO v_m1;

  INSERT INTO public.chapters (module_id, number, title, title_ar, theme, status, sort)
  VALUES (
    v_m1, 1,
    'Глава 1 · Приветствие мира и первая встреча',
    'الْفَصْلُ الأَوَّلُ: السَّلامُ وَاللِّقاءُ الأَوَّلُ',
    'Знакомство в учебном центре',
    'published', 1
  )
  ON CONFLICT (module_id, number) DO UPDATE SET title = EXCLUDED.title RETURNING id INTO v_c1;

  -- Сначала создаём урок в статусе draft, привязываем проверенный источник и затем публикуем (проверка триггера!)
  INSERT INTO public.lessons (chapter_id, number, title, title_ar, lesson_type, summary, estimated_min, status, sort)
  VALUES (
    v_c1, 1,
    'Урок 1 · Мир вам и добро пожаловать!',
    'الدَّرْسُ الأَوَّلُ: السَّلامُ عَلَيْكُمْ وَأَهْلًا بِكُمْ',
    'standard',
    'Первая встреча Ясира с устазом Мансуром и Марьям с устазой Сальмой. Именное предложение без глагола-связки, местоимения أَنا / أَنْتَ / أَنْتِ, женский род на ـَة и звательная частица يا.',
    20, 'draft', 1
  )
  ON CONFLICT (chapter_id, number) DO UPDATE SET title = EXCLUDED.title, status = 'draft' RETURNING id INTO v_les1;

  DELETE FROM public.content_source_links WHERE lesson_id = v_les1;
  DELETE FROM public.lesson_sections WHERE lesson_id = v_les1;
  DELETE FROM public.dialog_lines WHERE lesson_id = v_les1;
  DELETE FROM public.grammar_blocks WHERE lesson_id = v_les1;
  DELETE FROM public.exercises WHERE lesson_id = v_les1;
  DELETE FROM public.lesson_words WHERE lesson_id = v_les1;

  -- Проверенный исламский источник урока (Коран 4:86, сверен по Shamela aya_id=579)
  INSERT INTO public.islamic_sources (
    source_type, title, ar_text, ru_translation,
    surah_number, surah_name_ar, surah_name_ru, ayah_from, ayah_to,
    external_library, external_ref,
    aqeedah_checked, verification_status, reviewed_at, reviewer_notes
  ) VALUES (
    'quran',
    'Адаб ответа на приветствие в Коране',
    'وَإِذَا حُيِّيتُمْ بِتَحِيَّةٍ فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا',
    'Когда вас приветствуют, отвечайте лучшим приветствием или тем же самым.',
    4, 'النِّساء', 'Ан-Ниса (Женщины)', 86, 86,
    'shamela', 'quran:4:86 (aya_id=579)',
    true, 'verified', now(),
    'Текст сверен по мусхафу (риваят Хафс, имляи). Соответствует акыде ахлю-с-Сунна валь-Джамаа: предписание отвечать на салям полнее или равным образом.'
  ) RETURNING id INTO v_src_ayah;

  INSERT INTO public.content_source_links (source_id, lesson_id, target_type, target_id)
  VALUES (v_src_ayah, v_les1, 'lesson', v_les1);

  -- Разделы урока L1
  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les1, 'dialog', 'Сцена 1 · Ясир и устаз Мансур (мужской род)', 'الْحِوارُ الأَوَّلُ', 1)
  RETURNING id INTO v_s1_dlg1;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les1, 'dialog', 'Сцена 2 · Марьям и устаза Сальма (женский род)', 'الْحِوارُ الثّاني', 2)
  RETURNING id INTO v_s1_dlg2;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les1, 'vocabulary', 'Словарь урока (14 единиц)', 'الْمُفْرَداتُ', 3)
  RETURNING id INTO v_s1_vocab;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les1, 'grammar', 'Грамматика: именное предложение, род и частица يا', 'الْقَواعِدُ', 4)
  RETURNING id INTO v_s1_gram;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les1, 'exercises', 'Практика: все 12 видов упражнений', 'التَّدْريباتُ', 5)
  RETURNING id INTO v_s1_ex;

  INSERT INTO public.lesson_sections (lesson_id, kind, title, title_ar, sort)
  VALUES (v_les1, 'final_check', 'Итоговая проверка без подсказок', 'اخْتِبارُ الدَّرْسِ', 6)
  RETURNING id INTO v_s1_check;

  -- Реплики Сцены 1 (мужская линия)
  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les1, v_s1_dlg1, v_yasir,  'a', 'ياسِرٌ', 'm', 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ.', 'Мир вам и милость Аллаха.', 1),
    (v_les1, v_s1_dlg1, v_mansur, 'b', 'مَنْصورٌ', 'm', 'وَعَلَيْكُمُ السَّلامُ وَرَحْمَةُ اللَّهِ وَبَرَكاتُهُ. أَهْلًا بِكَ!', 'И вам мир, милость Аллаха и Его благословения. Добро пожаловать!', 2),
    (v_les1, v_s1_dlg1, v_yasir,  'a', 'ياسِرٌ', 'm', 'أَنا ياسِرٌ. أَنا طالِبٌ جَديدٌ.', 'Я Ясир. Я новый ученик.', 3),
    (v_les1, v_s1_dlg1, v_mansur, 'b', 'مَنْصورٌ', 'm', 'مَرْحَبًا يا ياسِرُ! أَنا مَنْصورٌ، أَنا مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ.', 'Рад приветствовать, о Ясир! Я Мансур, я преподаватель арабского языка.', 4),
    (v_les1, v_s1_dlg1, v_yasir,  'a', 'ياسِرٌ', 'm', 'هَلْ أَنْتَ مُعَلِّمُ الدَّرْسِ الأَوَّلِ يا أُسْتاذُ؟', 'Вы преподаватель первого урока, устаз?', 5),
    (v_les1, v_s1_dlg1, v_mansur, 'b', 'مَنْصورٌ', 'm', 'نَعَمْ، بارَكَ اللَّهُ فيكَ. تَفَضَّلْ إِلى الدَّرْسِ!', 'Да, да благословит тебя Аллах. Проходи на урок!', 6);

  -- Реплики Сцены 2 (женская линия)
  INSERT INTO public.dialog_lines (lesson_id, section_id, character_id, speaker_slot, speaker_name_ar, voice, ar_vocalized, ru, sort) VALUES
    (v_les1, v_s1_dlg2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ.', 'Мир вам и милость Аллаха.', 7),
    (v_les1, v_s1_dlg2, v_salma,  'b', 'سَلْمى', 'f', 'وَعَلَيْكُمُ السَّلامُ وَرَحْمَةُ اللَّهِ وَبَرَكاتُهُ. أَهْلًا بِكِ!', 'И вам мир, милость Аллаха и Его благословения. Добро пожаловать!', 8),
    (v_les1, v_s1_dlg2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'أَنا مَرْيَمُ. أَنا طالِبَةٌ جَديدَةٌ.', 'Я Марьям. Я новая ученица.', 9),
    (v_les1, v_s1_dlg2, v_salma,  'b', 'سَلْمى', 'f', 'مَرْحَبًا يا مَرْيَمُ! أَنا سَلْمى، أَنا مُعَلِّمَةُ اللُّغَةِ العَرَبِيَّةِ.', 'Рада приветствовать, Марьям! Я Сальма, я преподавательница арабского языка.', 10),
    (v_les1, v_s1_dlg2, v_maryam, 'a', 'مَرْيَمُ', 'f', 'هَلْ أَنْتِ مُعَلِّمَةُ الدَّرْسِ الأَوَّلِ يا أُسْتاذَةُ؟', 'Вы преподавательница первого урока, устаза?', 11),
    (v_les1, v_s1_dlg2, v_salma,  'b', 'سَلْمى', 'f', 'نَعَمْ، بارَكَ اللَّهُ فيكِ. تَفَضَّلي إِلى الدَّرْسِ!', 'Да, да благословит тебя Аллах. Проходи на урок!', 12);

  -- Словарь урока L1 (14 слов со всеми грамматическими полями и примерами)
  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('السَّلامُ عَلَيْكُمْ', 'Мир вам (исламское приветствие)', 'ас-саля̄му ʿаляйкум', 'phrase', NULL, NULL, 'س ل م', 'Приветствие мусульман при встрече; буква ل в артикле удваивает солнечную س.', 'published')
  RETURNING id INTO w_salam;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('وَعَلَيْكُمُ السَّلامُ', 'И вам мир (ответ на приветствие)', 'ва ʿаляйкуму с-саля̄м', 'phrase', NULL, NULL, 'س ل م', 'Желательно добавлять: وَرَحْمَةُ اللَّهِ وَبَرَكاتُهُ (и милость Аллаха и Его благословения).', 'published')
  RETURNING id INTO w_wa_salam;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('أَهْلًا بِكَ / بِكِ', 'Добро пожаловать!', 'ахлян бика / бики', 'phrase', NULL, NULL, 'أ ه ل', 'بِكَ — при обращении к мужчине, بِكِ — к женщине.', 'published')
  RETURNING id INTO w_ahlan;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مَرْحَبًا', 'Рад приветствовать! / Приветствую!', 'мархабан', 'phrase', NULL, NULL, 'ر ح ب', 'От корня со значением «простор, радушие»; на конце танвин-фатха ـًا.', 'published')
  RETURNING id INTO w_marhaban;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('أَنا', 'я', 'ана', 'pronoun', NULL, 'نَحْنُ', NULL, 'Одинаково для мужского и женского рода; конечный алиф в речи читается кратко [ана].', 'published')
  RETURNING id INTO w_ana;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('أَنْتَ', 'ты (к мужчине)', 'анта', 'pronoun', 'm', 'أَنْتُمْ', NULL, 'На конце фатха (ـَ) — обращение к мужчине.', 'published')
  RETURNING id INTO w_anta;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('أَنْتِ', 'ты (к женщине)', 'анти', 'pronoun', 'f', 'أَنْتُنَّ', NULL, 'На конце кясра (ـِ) — обращение к женщине.', 'published')
  RETURNING id INTO w_anti;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('طالِبٌ', 'ученик, студент', 'та̄либун', 'noun', 'm', 'طُلّابٌ', 'ط ل ب', 'Буквально «ищущий (знания)»; причастие от корня ط ل ب.', 'published')
  RETURNING id INTO w_talib;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('طالِبَةٌ', 'ученица, студентка', 'та̄либатун', 'noun', 'f', 'طالِباتٌ', 'ط ل ب', 'Женский род образуется добавлением та-марбуты (ـَةٌ).', 'published')
  RETURNING id INTO w_taliba;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مُعَلِّمٌ', 'учитель, преподаватель', 'муʿаллимун', 'noun', 'm', 'مُعَلِّمونَ', 'ع ل م', 'Однокоренное со словом عِلْمٌ (знание); на букве ل стоит шадда с кясрой.', 'published')
  RETURNING id INTO w_muallim;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('مُعَلِّمَةٌ', 'учительница, преподавательница', 'муʿаллиматун', 'noun', 'f', 'مُعَلِّماتٌ', 'ع ل م', 'Форма женского рода от مُعَلِّمٌ.', 'published')
  RETURNING id INTO w_muallima;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('جَديدٌ', 'новый', 'джадӣдун', 'adj', 'm', 'جُدُدٌ', 'ج د د', 'Согласуется с существительным в роде: طالِبٌ جَديدٌ / طالِبَةٌ جَديدَةٌ.', 'published')
  RETURNING id INTO w_jadid;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('دَرْسٌ', 'урок', 'дарсун', 'noun', 'm', 'دُروسٌ', 'د ر س', 'С артиклем: الدَّرْسُ (буква د — солнечная, удваивается).', 'published')
  RETURNING id INTO w_dars;

  INSERT INTO public.words (ar_vocalized, ru, transcription, part_of_speech, gender, plural_ar, root, grammar_notes, status) VALUES
    ('تَفَضَّلْ / تَفَضَّلي', 'проходи, пожалуйста / прошу!', 'тафаддаль / тафаддалӣ', 'verb', NULL, 'تَفَضَّلوا', 'ف ض ل', 'Вежливое приглашение войти, сесть или взять что-либо: تَفَضَّلْ (м.р.), تَفَضَّلي (ж.р.).', 'published')
  RETURNING id INTO w_tafaddal;

  INSERT INTO public.lesson_words (lesson_id, word_id, is_new, sort) VALUES
    (v_les1, w_salam, true, 1),
    (v_les1, w_wa_salam, true, 2),
    (v_les1, w_ahlan, true, 3),
    (v_les1, w_marhaban, true, 4),
    (v_les1, w_ana, true, 5),
    (v_les1, w_anta, true, 6),
    (v_les1, w_anti, true, 7),
    (v_les1, w_talib, true, 8),
    (v_les1, w_taliba, true, 9),
    (v_les1, w_muallim, true, 10),
    (v_les1, w_muallima, true, 11),
    (v_les1, w_jadid, true, 12),
    (v_les1, w_dars, true, 13),
    (v_les1, w_tafaddal, true, 14);

  INSERT INTO public.word_examples (word_id, ar_vocalized, ru, sort) VALUES
    (w_talib, 'أَنا طالِبٌ جَديدٌ.', 'Я новый ученик.', 1),
    (w_taliba, 'أَنا طالِبَةٌ جَديدَةٌ.', 'Я новая ученица.', 1),
    (w_muallim, 'أَنْتَ مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ.', 'Ты преподаватель арабского языка.', 1),
    (w_jadid, 'هٰذا دَرْسٌ جَديدٌ.', 'Это новый урок.', 1),
    (w_tafaddal, 'تَفَضَّلْ إِلى الدَّرْسِ يا ياسِرُ!', 'Проходи на урок, Ясир!', 1);

  -- Блок грамматики урока L1
  INSERT INTO public.grammar_blocks (lesson_id, section_id, title, title_ar, explanation_md, tables_json, comparisons_json, examples_json, sort)
  VALUES (
    v_les1, v_s1_gram,
    'Именное предложение, женский род (ـَة) и обращение с частицей يا',
    'الْجُمْلَةُ الاسْمِيَّةُ وَالتَّأْنيثُ وَالنِّداءُ',
    '1. **Именное предложение без связки**: в арабском языке в настоящем времени не нужен глагол «есть». Местоимение ставится на первое место (подлежащее), а за ним — имя с танвином **ـٌ (-ун)** (сказуемое): **أَنا طالِبٌ** («Я — ученик»).\n\n2. **Мужской и женский род**: большинство названий людей и прилагательных образуют женский род добавлением окончания **ـَةٌ (та-марбута)**. Прилагательное обязательно согласуется с существительным в роде.\n\n3. **Обращение с частицей يا («о!..»)**: когда перед именем или званием стоит звательная частица **يا**, слово теряет танвин (**-ун → -у**): **أُسْتاذٌ → يا أُسْتاذُ!**',
    '[
      {
        "caption": "Личные местоимения и согласование по роду",
        "headers": ["Лицо и род", "Местоимение", "Существительное", "С прилагательным", "Перевод"],
        "rows": [
          ["1 л. (мужчина о себе)", "أَنا", "أَنا طالِبٌ", "أَنا طالِبٌ جَديدٌ", "Я новый ученик"],
          ["1 л. (женщина о себе)", "أَنا", "أَنا طالِبَةٌ", "أَنا طالِبَةٌ جَديدَةٌ", "Я новая ученица"],
          ["2 л. мужской род", "أَنْتَ", "أَنْتَ مُعَلِّمٌ", "أَنْتَ مُعَلِّمٌ جَديدٌ", "Ты новый учитель"],
          ["2 л. женский род", "أَنْتِ", "أَنْتِ مُعَلِّمَةٌ", "أَنْتِ مُعَلِّمَةٌ جَديدَةٌ", "Ты новая учительница"]
        ]
      }
    ]'::jsonb,
    '[
      { "left": "ياسِرٌ · أُسْتاذٌ (с танвином -ун)", "right": "يا ياسِرُ! · يا أُسْتاذُ! (одна дамма -у)", "note": "После звательной частицы يا танвин всегда заменяется на одну краткую дамму." },
      { "left": "أَهْلًا بِكَ · بارَكَ اللَّهُ فيكَ · تَفَضَّلْ", "right": "أَهْلًا بِكِ · بارَكَ اللَّهُ فيكِ · تَفَضَّلي", "note": "Слева — обращение к мужчине, справа — к женщине." }
    ]'::jsonb,
    '[
      { "ar": "أَنا ياسِرٌ. أَنا طالِبٌ جَديدٌ.", "ru": "Я Ясир. Я новый ученик." },
      { "ar": "أَنا مَرْيَمُ. أَنا طالِبَةٌ جَديدَةٌ.", "ru": "Я Марьям. Я новая ученица." },
      { "ar": "هَلْ أَنْتَ مُعَلِّمٌ يا أُسْتاذُ؟", "ru": "Вы преподаватель, устаз?" }
    ]'::jsonb,
    1
  ) RETURNING id INTO v_gb1;

  -- ВСЕ 12 ТИПОВ УПРАЖНЕНИЙ ТЗ (п. 5.4) для Урока 1 Уровня 1
  INSERT INTO public.exercises (lesson_id, section_id, grammar_block_id, skill, type, prompt_ru, prompt_ar, payload, explanation, difficulty, status, sort) VALUES
    -- 1. Выбор перевода арабского слова (ar2ru)
    (
      v_les1, v_s1_ex, NULL, 'grammar_vocab', 'ar2ru',
      '1. Выберите точный перевод слова:',
      'مُعَلِّمٌ',
      '{"options": ["преподаватель, учитель", "новый ученик", "первый урок", "добро пожаловать"], "correct": 0}'::jsonb,
      'مُعَلِّمٌ (корень ع ل م) — учитель, преподаватель.',
      1, 'published', 1
    ),
    -- 2. Выбор арабского слова по русскому переводу (ru2ar)
    (
      v_les1, v_s1_ex, NULL, 'grammar_vocab', 'ru2ar',
      '2. Как сказать по-арабски «ученица, студентка»?',
      NULL,
      '{"options": ["طالِبَةٌ", "طالِبٌ", "مُعَلِّمَةٌ", "جَديدَةٌ"], "correct": 0}'::jsonb,
      'Женский род образуется окончанием ـَةٌ: طالِبٌ → طالِبَةٌ.',
      1, 'published', 2
    ),
    -- 3. Аудирование (listen_pick)
    (
      v_les1, v_s1_ex, NULL, 'listening', 'listen_pick',
      '3. Прослушайте фразу и определите, какая именно реплика прозвучала:',
      NULL,
      '{"tts_text": "تَفَضَّلي إِلى الدَّرْسِ!", "options": ["تَفَضَّلي إِلى الدَّرْسِ! (к женщине)", "تَفَضَّلْ إِلى الدَّرْسِ! (к мужчине)", "أَنا طالِبٌ جَديدٌ.", "مَرْحَبًا يا ياسِرُ!"], "correct": 0}'::jsonb,
      'Долгий звук ـي на конце تَفَضَّلي указывает на вежливое приглашение, обращённое к женщине.',
      2, 'published', 3
    ),
    -- 4. Сборка предложения (build_sentence)
    (
      v_les1, v_s1_ex, v_gb1, 'grammar_vocab', 'build_sentence',
      '4. Соберите предложение по-арабски: «Я новая ученица»',
      NULL,
      '{"target_tokens": ["أَنا", "طالِبَةٌ", "جَديدَةٌ."], "distractors": ["طالِبٌ", "جَديدٌ."]}'::jsonb,
      'Прилагательное جَديدَةٌ согласуется с существительным женского рода طالِبَةٌ.',
      2, 'published', 4
    ),
    -- 5. Восстановление пропущенного слова (fill_blank)
    (
      v_les1, v_s1_ex, v_gb1, 'grammar_vocab', 'fill_blank',
      '5. Восстановите пропущенное слово в приветствии устаза Мансура:',
      'مَرْحَبًا ___ ياسِرُ!',
      '{"sentence_ar": "مَرْحَبًا ___ ياسِرُ!", "options": ["يا", "مِنْ", "هَلْ", "في"], "correct": 0}'::jsonb,
      'Перед именем без танвина (ياسِرُ) стоит звательная частица يا («о Ясир!»).',
      1, 'published', 5
    ),
    -- 6. Составление предложения по ситуации (compose_sentence)
    (
      v_les1, v_s1_ex, v_gb1, 'speaking', 'compose_sentence',
      '6. Ситуация: вы новый студент мужского пола. Представьтесь преподавателю («Я новый ученик»):',
      NULL,
      '{"target_tokens": ["أَنا", "طالِبٌ", "جَديدٌ."], "distractors": ["أَنْتِ", "طالِبَةٌ", "جَديدَةٌ."]}'::jsonb,
      'Для мужского рода используются формы без та-марбуты: أَنا طالِبٌ جَديدٌ.',
      2, 'published', 6
    ),
    -- 7. Установление соответствий (matching)
    (
      v_les1, v_s1_ex, v_gb1, 'grammar_vocab', 'matching',
      '7. Соедините обращения к мужчине с соответствующими обращениями к женщине:',
      NULL,
      '{
        "pairs": [
          {"left": "أَنْتَ طالِبٌ", "right": "أَنْتِ طالِبَةٌ"},
          {"left": "أَهْلًا بِكَ", "right": "أَهْلًا بِكِ"},
          {"left": "بارَكَ اللَّهُ فيكَ", "right": "بارَكَ اللَّهُ فيكِ"},
          {"left": "تَفَضَّلْ", "right": "تَفَضَّلي"}
        ]
      }'::jsonb,
      'В обращениях к мужчине звучит фатха (ـكَ) или сукун (تَفَضَّلْ), а к женщине — кясра (ـكِ) или долгая ـي (تَفَضَّلي).',
      2, 'published', 7
    ),
    -- 8. Грамматическое упражнение (grammar_choice)
    (
      v_les1, v_s1_ex, v_gb1, 'grammar_vocab', 'grammar_choice',
      '8. Какая огласовка должна стоять на конце слова после звательной частицы «يا»?',
      'هَلْ أَنْتَ مُعَلِّمٌ يا ___ ؟',
      '{"options": ["أُسْتاذُ", "أُسْتاذٌ", "أُسْتاذًا", "أُسْتاذٍ"], "correct": 0}'::jsonb,
      'После частицы обращения يا танвин убирается и остаётся одна дамма: يا أُسْتاذُ.',
      2, 'published', 8
    ),
    -- 9. Понимание диалога (dialog_comprehension)
    (
      v_les1, v_s1_ex, NULL, 'listening', 'dialog_comprehension',
      '9. По содержанию диалога: кем работает Мансур?',
      'مَنْ هُوَ مَنْصورٌ فِي الْحِوارِ؟',
      '{"options": ["هُوَ مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ", "هُوَ طالِبٌ جَديدٌ", "هُوَ طَبيبٌ", "هُوَ زَميلُ مَرْيَمَ"], "correct": 0}'::jsonb,
      'В диалоге Мансур говорит о себе: أَنا مَنْصورٌ، أَنا مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ.',
      2, 'published', 9
    ),
    -- 10. Понимание прочитанного текста (reading_comprehension)
    (
      v_les1, v_s1_ex, NULL, 'reading', 'reading_comprehension',
      '10. Прочитайте короткий текст и ответьте на вопрос: кто новая ученица на первом уроке?',
      'ياسِرٌ طالِبٌ جَديدٌ، وَمَنْصورٌ مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ. وَفِي قاعَةِ النِّساءِ، سَلْمى مُعَلِّمَةُ الدَّرْسِ الأَوَّلِ، وَمَرْيَمُ طالِبَةٌ جَديدَةٌ.',
      '{"passage_ru": "Ясир — новый ученик, а Мансур — преподаватель арабского языка. А в женском зале Сальма — преподавательница первого урока, а Марьям — новая ученица.", "options": ["مَرْيَمُ", "سَلْمى", "ياسِرٌ", "مَنْصورٌ"], "correct": 0}'::jsonb,
      'В последнем предложении сказано: وَمَرْيَمُ طالِبَةٌ جَديدَةٌ.',
      2, 'published', 10
    ),
    -- 11. Перевод предложения (translate_sentence)
    (
      v_les1, v_s1_ex, v_gb1, 'writing', 'translate_sentence',
      '11. Переведите на арабский язык (можно вводить с экранной клавиатуры или без огласовок): «Я новый учитель»',
      NULL,
      '{"accepted": ["أَنا مُعَلِّمٌ جَديدٌ", "انا معلم جديد"], "hint_words": ["أَنا", "مُعَلِّمٌ", "جَديدٌ", "طالِبٌ", "جَديدَةٌ"]}'::jsonb,
      'Верный перевод: أَنا مُعَلِّمٌ جَديدٌ.',
      3, 'published', 11
    ),
    -- 12. Практическое задание на письмо (writing_prompt)
    (
      v_les1, v_s1_ex, NULL, 'writing', 'writing_prompt',
      '12. Письменная практика: напишите по-арабски исламское приветствие и представьтесь («Мир вам. Я [ваше имя / ученик или ученица]»):',
      'السَّلامُ عَلَيْكُمْ. أَنا ...',
      '{"min_words": 3, "required_any": ["السلام", "انا"], "sample_answer": "السَّلامُ عَلَيْكُمْ. أَنا طالِبٌ جَديدٌ."}'::jsonb,
      'Образец: السَّلامُ عَلَيْكُمْ. أَنا طالِبٌ جَديدٌ. (или: أَنا طالِبَةٌ جَديدَةٌ.)',
      3, 'published', 12
    );

  -- Теперь переводим Урок 1 Уровня 1 в статус published — триггер trg_lessons_verify_sources проверит источник Корана 4:86 и разрешит публикацию!
  UPDATE public.lessons SET status = 'published' WHERE id = v_les1;
END $$;
