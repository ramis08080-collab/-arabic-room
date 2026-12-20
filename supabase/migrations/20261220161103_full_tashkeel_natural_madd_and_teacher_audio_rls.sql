-- ============================================================================
-- ARABIC ROOM — Полный классический ташкиль (парные огласовки перед маддом),
-- возврат естественной длительности маддов (без лишних <phoneme> на обычных словах),
-- два живых женских голоса Фусхи и права загрузки записей диктора в Storage
-- ============================================================================

-- 1. Разрешаем загрузку живых аудиозаписей в Storage как Администратору, так и Преподавателю (п. 11 ТЗ)
DROP POLICY IF EXISTS "storage_admin_media_insert" ON storage.objects;
CREATE POLICY "storage_admin_media_insert" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id IN ('audio', 'illustrations')
    AND ((SELECT private.is_admin()) OR (SELECT private.is_teacher()))
  );

DROP POLICY IF EXISTS "storage_admin_media_update" ON storage.objects;
CREATE POLICY "storage_admin_media_update" ON storage.objects FOR UPDATE TO authenticated
  USING (
    bucket_id IN ('audio', 'illustrations')
    AND ((SELECT private.is_admin()) OR (SELECT private.is_teacher()))
  )
  WITH CHECK (
    bucket_id IN ('audio', 'illustrations')
    AND ((SELECT private.is_admin()) OR (SELECT private.is_teacher()))
  );

DROP POLICY IF EXISTS "storage_admin_media_delete" ON storage.objects;
CREATE POLICY "storage_admin_media_delete" ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id IN ('audio', 'illustrations')
    AND ((SELECT private.is_admin()) OR (SELECT private.is_teacher()))
  );

-- 2. Индивидуальные классические голоса Фусхи для персонажей (проверены на мадд и букву ج)
UPDATE public.characters SET name_ar = 'يَاسِرٌ', tts_voice = 'ar-SA-HamedNeural', tts_pitch = '+2%' WHERE code = 'yasir';
UPDATE public.characters SET name_ar = 'الأُسْتَاذُ مَنْصُورٌ', tts_voice = 'ar-SA-HamedNeural', tts_pitch = '-6%' WHERE code = 'mansur';
UPDATE public.characters SET name_ar = 'طَارِقٌ', tts_voice = 'ar-SA-HamedNeural', tts_pitch = '0%' WHERE code = 'tariq';
UPDATE public.characters SET name_ar = 'الأُسْتَاذَةُ سَلْمَى', tts_voice = 'ar-QA-AmalNeural', tts_pitch = '-2%' WHERE code = 'salma';
UPDATE public.characters SET name_ar = 'مَرْيَمُ', tts_voice = 'ar-SA-ZariyahNeural', tts_pitch = '+2%' WHERE code = 'maryam';
UPDATE public.characters SET name_ar = 'آمِنَةُ', tts_voice = 'ar-QA-AmalNeural', tts_pitch = '+2%' WHERE code = 'amina';

-- 3. Полный классический ташкиль в словаре + естественный мадд (tts_hint = NULL на обычных словах!)
UPDATE public.words SET ar_vocalized = 'ثَبَتَ', tts_hint = NULL WHERE id = 1;
UPDATE public.words SET ar_vocalized = 'بَابٌ', tts_hint = NULL WHERE id = 2;
UPDATE public.words SET ar_vocalized = 'أَبٌ', tts_hint = NULL WHERE id = 3;
UPDATE public.words SET ar_vocalized = 'تَابَ', tts_hint = NULL WHERE id = 4;

UPDATE public.words SET ar_vocalized = 'السَّلَامُ عَلَيْكُمْ', tts_hint = NULL WHERE id = 5;
UPDATE public.words SET ar_vocalized = 'وَعَلَيْكُمُ السَّلَامُ', tts_hint = NULL WHERE id = 6;
UPDATE public.words SET ar_vocalized = 'أَهْلًا بِكَ / بِكِ', tts_hint = 'أَهْلًا {ph:ˈbi.ka|بِكَ}{br:320}أَهْلًا {ph:ˈbi.ki|بِكِ}' WHERE id = 7;
UPDATE public.words SET ar_vocalized = 'مَرْحَبًا', tts_hint = NULL WHERE id = 8;
UPDATE public.words SET ar_vocalized = 'أَنَا', tts_hint = '{ph:ˈʔa.na|أَنَا}' WHERE id = 9;
UPDATE public.words SET ar_vocalized = 'أَنْتَ', tts_hint = '{ph:ˈʔan.ta|أَنْتَ}' WHERE id = 10;
UPDATE public.words SET ar_vocalized = 'أَنْتِ', tts_hint = '{ph:ˈʔan.ti|أَنْتِ}' WHERE id = 11;
UPDATE public.words SET ar_vocalized = 'طَالِبٌ', plural_ar = 'طُلَّابٌ', tts_hint = NULL WHERE id = 12;
UPDATE public.words SET ar_vocalized = 'طَالِبَةٌ', plural_ar = 'طَالِبَاتٌ', tts_hint = NULL WHERE id = 13;
UPDATE public.words SET ar_vocalized = 'مُعَلِّمٌ', plural_ar = 'مُعَلِّمُونَ', tts_hint = NULL WHERE id = 14;
UPDATE public.words SET ar_vocalized = 'مُعَلِّمَةٌ', plural_ar = 'مُعَلِّمَاتٌ', tts_hint = NULL WHERE id = 15;
UPDATE public.words SET ar_vocalized = 'جَدِيدٌ', plural_ar = 'جُدُدٌ', tts_hint = NULL WHERE id = 16;
UPDATE public.words SET ar_vocalized = 'دَرْسٌ', plural_ar = 'دُرُوسٌ', tts_hint = NULL WHERE id = 17;
UPDATE public.words SET ar_vocalized = 'تَفَضَّلْ / تَفَضَّلِي', plural_ar = 'تَفَضَّلُوا', tts_hint = 'تَفَضَّلْ{br:320}تَفَضَّلِي' WHERE id = 18;

-- 4. Полный ташкиль в 12 репликах диалогов: естественный мадд в طَالِبٌ / يَاسِرٌ / جَدِيدٌ,
--    точечное краткое {ph:ˈʔa.na|أَنَا} и тафхым اللّٰه
UPDATE public.dialog_lines SET
  speaker_name_ar = 'يَاسِرٌ',
  ar_vocalized = 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ.',
  tts_hint = 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ.'
WHERE id = 1;

UPDATE public.dialog_lines SET
  speaker_name_ar = 'مَنْصُورٌ',
  ar_vocalized = 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. أَهْلًا بِكَ!',
  tts_hint = 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ. أَهْلًا {ph:ˈbi.ka|بِكَ}'
WHERE id = 2;

UPDATE public.dialog_lines SET
  speaker_name_ar = 'يَاسِرٌ',
  ar_vocalized = 'أَنَا يَاسِرٌ. أَنَا طَالِبٌ جَدِيدٌ.',
  tts_hint = '{ph:ˈʔa.na|أَنَا} يَاسِرٌ. {ph:ˈʔa.na|أَنَا} طَالِبٌ جَدِيدٌ.'
WHERE id = 3;

UPDATE public.dialog_lines SET
  speaker_name_ar = 'مَنْصُورٌ',
  ar_vocalized = 'مَرْحَبًا يَا يَاسِرُ! أَنَا مَنْصُورٌ، أَنَا مُعَلِّمُ اللُّغَةِ الْعَرَبِيَّةِ.',
  tts_hint = 'مَرْحَبًا يَا {ph:ˈjaː.si.ru|يَاسِرُ}{br:240}{ph:ˈʔa.na|أَنَا} مَنْصُورٌ، {ph:ˈʔa.na|أَنَا} مُعَلِّمُ اللُّغَةِ الْعَرَبِيَّةِ.'
WHERE id = 4;

UPDATE public.dialog_lines SET
  speaker_name_ar = 'يَاسِرٌ',
  ar_vocalized = 'هَلْ أَنْتَ مُعَلِّمُ الدَّرْسِ الْأَوَّلِ يَا أُسْتَاذُ؟',
  tts_hint = 'هَلْ {ph:ˈʔan.ta|أَنْتَ} مُعَلِّمُ الدَّرْسِ الْأَوَّلِ يَا أُسْتَاذُ؟'
WHERE id = 5;

UPDATE public.dialog_lines SET
  speaker_name_ar = 'مَنْصُورٌ',
  ar_vocalized = 'نَعَمْ، بَارَكَ اللَّهُ فِيكَ. تَفَضَّلْ إِلَى الدَّرْسِ!',
  tts_hint = 'نَعَمْ، بَارَكَ اللّٰهُ {ph:ˈfiː.ka|فِيكَ}{br:240}تَفَضَّلْ إِلَى الدَّرْسِ!'
WHERE id = 6;

UPDATE public.dialog_lines SET
  speaker_name_ar = 'مَرْيَمُ',
  ar_vocalized = 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ.',
  tts_hint = 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ.'
WHERE id = 7;

UPDATE public.dialog_lines SET
  speaker_name_ar = 'سَلْمَى',
  ar_vocalized = 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ. أَهْلًا بِكِ!',
  tts_hint = 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ. أَهْلًا بِكِ!'
WHERE id = 8;

UPDATE public.dialog_lines SET
  speaker_name_ar = 'مَرْيَمُ',
  ar_vocalized = 'أَنَا مَرْيَمُ. أَنَا طَالِبَةٌ جَدِيدَةٌ.',
  tts_hint = '{ph:ˈʔa.na|أَنَا} مَرْيَمُ. {ph:ˈʔa.na|أَنَا} طَالِبَةٌ جَدِيدَةٌ.'
WHERE id = 9;

UPDATE public.dialog_lines SET
  speaker_name_ar = 'سَلْمَى',
  ar_vocalized = 'مَرْحَبًا يَا مَرْيَمُ! أَنَا سَلْمَى، أَنَا مُعَلِّمَةُ اللُّغَةِ الْعَرَبِيَّةِ.',
  tts_hint = 'مَرْحَبًا يَا مَرْيَمُ! {ph:ˈʔa.na|أَنَا} سَلْمَى، {ph:ˈʔa.na|أَنَا} مُعَلِّمَةُ اللُّغَةِ الْعَرَبِيَّةِ.'
WHERE id = 10;

UPDATE public.dialog_lines SET
  speaker_name_ar = 'مَرْيَمُ',
  ar_vocalized = 'هَلْ أَنْتِ مُعَلِّمَةُ الدَّرْسِ الْأَوَّلِ يَا أُسْتَاذَةُ؟',
  tts_hint = 'هَلْ {ph:ˈʔan.ti|أَنْتِ} مُعَلِّمَةُ الدَّرْسِ الْأَوَّلِ يَا أُسْتَاذَةُ؟'
WHERE id = 11;

UPDATE public.dialog_lines SET
  speaker_name_ar = 'سَلْمَى',
  ar_vocalized = 'نَعَمْ، بَارَكَ اللَّهُ فِيكِ. تَفَضَّلِي إِلَى الدَّرْسِ!',
  tts_hint = 'نَعَمْ، بَارَكَ اللّٰهُ فِيكِ. تَفَضَّلِي إِلَى الدَّرْسِ!'
WHERE id = 12;

-- 5. Примеры употребления слов (полный ташкиль + естественный мадд)
UPDATE public.word_examples SET
  ar_vocalized = 'أَنَا طَالِبٌ جَدِيدٌ.',
  tts_hint = '{ph:ˈʔa.na|أَنَا} طَالِبٌ جَدِيدٌ.'
WHERE id = 1;

UPDATE public.word_examples SET
  ar_vocalized = 'أَنَا طَالِبَةٌ جَدِيدَةٌ.',
  tts_hint = '{ph:ˈʔa.na|أَنَا} طَالِبَةٌ جَدِيدَةٌ.'
WHERE id = 2;

UPDATE public.word_examples SET
  ar_vocalized = 'أَنْتَ مُعَلِّمُ اللُّغَةِ الْعَرَبِيَّةِ.',
  tts_hint = '{ph:ˈʔan.ta|أَنْتَ} مُعَلِّمُ اللُّغَةِ الْعَرَبِيَّةِ.'
WHERE id = 3;

UPDATE public.word_examples SET
  ar_vocalized = 'هٰذَا دَرْسٌ جَدِيدٌ.',
  tts_hint = 'هٰذَا دَرْسٌ جَدِيدٌ.'
WHERE id = 4;

UPDATE public.word_examples SET
  ar_vocalized = 'تَفَضَّلْ إِلَى الدَّرْسِ يَا يَاسِرُ!',
  tts_hint = 'تَفَضَّلْ إِلَى الدَّرْسِ يَا يَاسِرُ!'
WHERE id = 5;

UPDATE public.exercises
SET payload = jsonb_set(payload, '{tts_text}', '"تَفَضَّلِي إِلَى الدَّرْسِ!"'::jsonb)
WHERE type = 'listen_pick';

UPDATE public.lessons SET content_version = content_version + 1;
