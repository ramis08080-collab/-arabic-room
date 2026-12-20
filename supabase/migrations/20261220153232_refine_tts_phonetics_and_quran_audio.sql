-- ============================================================================
-- ARABIC ROOM — Этап 6: Точная фонетика огласовок (IPA SSML) и чтение Корана
-- ============================================================================

-- 1. Поле audio_url для хранения записи чтеца Корана / диктора исламских источников
ALTER TABLE public.islamic_sources
  ADD COLUMN IF NOT EXISTS audio_url text;

-- 2. Полный выверенный текст аята 4:86 (риваят Хафс, сверено по Shamela aya_id=579),
--    чтобы текст карточки слово в слово совпадал с записью шейха Махмуда Халиля аль-Хусари
UPDATE public.islamic_sources
SET
  ar_text = 'وَإِذَا حُيِّيتُمْ بِتَحِيَّةٍ فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا إِنَّ اللَّهَ كَانَ عَلَى كُلِّ شَيْءٍ حَسِيبًا',
  ru_translation = 'Когда вас приветствуют, отвечайте лучшим приветствием или тем же самым. Воистину, Аллах подсчитывает всякую вещь.',
  updated_at = now()
WHERE source_type = 'quran' AND surah_number = 4 AND ayah_from = 86;

-- 3. Переводим женских персонажей на чистый классический голос Фусхи ar-SA-ZariyahNeural
--    (без египетского диалектного оттенка) с индивидуальной высотой тона
UPDATE public.characters SET tts_voice = 'ar-SA-ZariyahNeural', tts_pitch = '+2%' WHERE code = 'amina';
UPDATE public.characters SET tts_voice = 'ar-SA-ZariyahNeural', tts_pitch = '-5%' WHERE code = 'salma';
UPDATE public.characters SET tts_voice = 'ar-SA-ZariyahNeural', tts_pitch = '+4%' WHERE code = 'maryam';

-- 4. Точные фонетические подсказки IPA (tts_hint) для всех 18 словарных карточек прототипа,
--    чтобы учебная озвучка отчётливо произносила каждую огласовку и танвин без сглатывания в паузе
UPDATE public.words SET tts_hint = '{ph:θabata|ثَبَتَ}' WHERE ar_vocalized = 'ثَبَتَ';
UPDATE public.words SET tts_hint = '{ph:baːbun|بابٌ}' WHERE ar_vocalized = 'بابٌ';
UPDATE public.words SET tts_hint = '{ph:ʔabun|أَبٌ}' WHERE ar_vocalized = 'أَبٌ';
UPDATE public.words SET tts_hint = '{ph:taːba|تابَ}' WHERE ar_vocalized = 'تابَ';

UPDATE public.words SET tts_hint = 'السَّلامُ عَلَيْكُمْ' WHERE ar_vocalized = 'السَّلامُ عَلَيْكُمْ';
UPDATE public.words SET tts_hint = 'وَعَلَيْكُمُ السَّلامُ' WHERE ar_vocalized = 'وَعَلَيْكُمُ السَّلامُ';
UPDATE public.words SET tts_hint = 'أَهْلًا {ph:bika|بِكَ}، أَهْلًا {ph:biki|بِكِ}' WHERE ar_vocalized = 'أَهْلًا بِكَ / بِكِ';
UPDATE public.words SET tts_hint = '{ph:marħaban|مَرْحَبًا}' WHERE ar_vocalized = 'مَرْحَبًا';
UPDATE public.words SET tts_hint = '{ph:ʔana|أَنا}' WHERE ar_vocalized = 'أَنا';
UPDATE public.words SET tts_hint = '{ph:ʔanta|أَنْتَ}' WHERE ar_vocalized = 'أَنْتَ';
UPDATE public.words SET tts_hint = '{ph:ʔanti|أَنْتِ}' WHERE ar_vocalized = 'أَنْتِ';
UPDATE public.words SET tts_hint = '{ph:tˤɑːlibun|طالِبٌ}' WHERE ar_vocalized = 'طالِبٌ';
UPDATE public.words SET tts_hint = '{ph:tˤɑːlibatun|طالِبَةٌ}' WHERE ar_vocalized = 'طالِبَةٌ';
UPDATE public.words SET tts_hint = '{ph:muʕallimun|مُعَلِّمٌ}' WHERE ar_vocalized = 'مُعَلِّمٌ';
UPDATE public.words SET tts_hint = '{ph:muʕallimatun|مُعَلِّمَةٌ}' WHERE ar_vocalized = 'مُعَلِّمَةٌ';
UPDATE public.words SET tts_hint = '{ph:dʒadiːdun|جَديدٌ}' WHERE ar_vocalized = 'جَديدٌ';
UPDATE public.words SET tts_hint = '{ph:darsun|دَرْسٌ}' WHERE ar_vocalized = 'دَرْسٌ';
UPDATE public.words SET tts_hint = '{ph:tafadˤdˤɑl|تَفَضَّلْ}، {ph:tafadˤdˤɑliː|تَفَضَّلِي}' WHERE ar_vocalized = 'تَفَضَّلْ / تَفَضَّلي';

-- 5. Точное сохранение грамматических окончаний (род и звательный падеж после يا) в репликах диалогов
UPDATE public.dialog_lines
SET tts_hint = 'وَعَلَيْكُمُ السَّلامُ وَرَحْمَةُ اللَّهِ وَبَرَكاتُهُ. أَهْلًا {ph:bika|بِكَ}!'
WHERE ar_vocalized LIKE '%أَهْلًا بِكَ!';

UPDATE public.dialog_lines
SET tts_hint = 'وَعَلَيْكُمُ السَّلامُ وَرَحْمَةُ اللَّهِ وَبَرَكاتُهُ. أَهْلًا {ph:biki|بِكِ}!'
WHERE ar_vocalized LIKE '%أَهْلًا بِكِ!';

UPDATE public.dialog_lines
SET tts_hint = '{ph:ʔana|أَنا} {ph:jaːsirun|ياسِرٌ}. {ph:ʔana|أَنا} {ph:tˤɑːlibun|طالِبٌ} {ph:dʒadiːdun|جَديدٌ}.'
WHERE ar_vocalized = 'أَنا ياسِرٌ. أَنا طالِبٌ جَديدٌ.';

UPDATE public.dialog_lines
SET tts_hint = '{ph:marħaban|مَرْحَبًا} يا {ph:jaːsiru|ياسِرُ}! {ph:ʔana|أَنا} {ph:mansˤuːrun|مَنْصورٌ}، {ph:ʔana|أَنا} مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ.'
WHERE ar_vocalized LIKE 'مَرْحَبًا يا ياسِرُ!%';

UPDATE public.dialog_lines
SET tts_hint = 'هَلْ {ph:ʔanta|أَنْتَ} مُعَلِّمُ الدَّرْسِ الأَوَّلِ يا {ph:ʔustaːðu|أُسْتاذُ}؟'
WHERE ar_vocalized = 'هَلْ أَنْتَ مُعَلِّمُ الدَّرْسِ الأَوَّلِ يا أُسْتاذُ؟';

UPDATE public.dialog_lines
SET tts_hint = 'نَعَمْ، بارَكَ اللَّهُ {ph:fiːka|فيكَ}. {ph:tafadˤdˤɑl|تَفَضَّلْ} إِلى الدَّرْسِ!'
WHERE ar_vocalized LIKE '%بارَكَ اللَّهُ فيكَ%';

UPDATE public.dialog_lines
SET tts_hint = '{ph:ʔana|أَنا} {ph:marjamu|مَرْيَمُ}. {ph:ʔana|أَنا} {ph:tˤɑːlibatun|طالِبَةٌ} {ph:dʒadiːdatun|جَديدَةٌ}.'
WHERE ar_vocalized = 'أَنا مَرْيَمُ. أَنا طالِبَةٌ جَديدَةٌ.';

UPDATE public.dialog_lines
SET tts_hint = '{ph:marħaban|مَرْحَبًا} يا {ph:marjamu|مَرْيَمُ}! {ph:ʔana|أَنا} سَلْمى، {ph:ʔana|أَنا} مُعَلِّمَةُ اللُّغَةِ العَرَبِيَّةِ.'
WHERE ar_vocalized LIKE 'مَرْحَبًا يا مَرْيَمُ!%';

UPDATE public.dialog_lines
SET tts_hint = 'هَلْ {ph:ʔanti|أَنْتِ} مُعَلِّمَةُ الدَّرْسِ الأَوَّلِ يا {ph:ʔustaːðatu|أُسْتاذَةُ}؟'
WHERE ar_vocalized = 'هَلْ أَنْتِ مُعَلِّمَةُ الدَّرْسِ الأَوَّلِ يا أُسْتاذَةُ؟';

UPDATE public.dialog_lines
SET tts_hint = 'نَعَمْ، بارَكَ اللَّهُ {ph:fiːki|فيكِ}. {ph:tafadˤdˤɑliː|تَفَضَّلِي} إِلى الدَّرْسِ!'
WHERE ar_vocalized LIKE '%بارَكَ اللَّهُ فيكِ%';

-- 6. Примеры употребления слов в словаре
UPDATE public.word_examples
SET tts_hint = '{ph:ʔana|أَنا} {ph:tˤɑːlibun|طالِبٌ} {ph:dʒadiːdun|جَديدٌ}.'
WHERE ar_vocalized = 'أَنا طالِبٌ جَديدٌ.';

UPDATE public.word_examples
SET tts_hint = '{ph:ʔana|أَنا} {ph:tˤɑːlibatun|طالِبَةٌ} {ph:dʒadiːdatun|جَديدَةٌ}.'
WHERE ar_vocalized = 'أَنا طالِبَةٌ جَديدَةٌ.';

UPDATE public.word_examples
SET tts_hint = '{ph:ʔanta|أَنْتَ} مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ.'
WHERE ar_vocalized = 'أَنْتَ مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ.';

UPDATE public.word_examples
SET tts_hint = 'هٰذا {ph:darsun|دَرْسٌ} {ph:dʒadiːdun|جَديدٌ}.'
WHERE ar_vocalized = 'هٰذا دَرْسٌ جَديدٌ.';

UPDATE public.word_examples
SET tts_hint = '{ph:tafadˤdˤɑl|تَفَضَّلْ} إِلى الدَّرْسِ يا {ph:jaːsiru|ياسِرُ}!'
WHERE ar_vocalized = 'تَفَضَّلْ إِلى الدَّرْسِ يا ياسِرُ!';

-- 7. Упражнения с аудиостимулом
UPDATE public.exercises
SET payload = jsonb_set(payload, '{tts_text}', '"{ph:baːʔun|باءٌ}"'::jsonb)
WHERE type = 'letter_forms' AND prompt_ar = 'ب';

UPDATE public.exercises
SET payload = jsonb_set(payload, '{tts_text}', '"{ph:θabata|ثَبَتَ}"'::jsonb)
WHERE type IN ('syllable_reading', 'dictation') AND (prompt_ar = 'ثَبَتَ' OR payload->>'tts_text' = 'ثَبَتَ');

UPDATE public.exercises
SET payload = jsonb_set(payload, '{tts_text}', '"{ph:θa|ثَ}، {ph:θi|ثِ}، {ph:θu|ثُ} — {ph:θabata|ثَبَتَ}"'::jsonb)
WHERE type = 'pronunciation_repeat';

UPDATE public.exercises
SET payload = jsonb_set(payload, '{tts_text}', '"{ph:muʕallimun|مُعَلِّمٌ}"'::jsonb)
WHERE type = 'ar2ru' AND prompt_ar = 'مُعَلِّمٌ';

UPDATE public.exercises
SET payload = jsonb_set(payload, '{tts_text}', '"{ph:tafadˤdˤɑliː|تَفَضَّلِي} إِلى الدَّرْسِ!"'::jsonb)
WHERE type = 'listen_pick';

-- 8. Повышаем версию контента уроков, чтобы кеш IndexedDB у пользователей обновился автоматически
UPDATE public.lessons SET content_version = content_version + 1;
