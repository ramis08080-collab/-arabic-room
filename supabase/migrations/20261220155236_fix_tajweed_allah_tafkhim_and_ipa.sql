-- ============================================================================
-- Исправление фонетики имени Аллаха по таджвиду (тафхым: بَارَكَ اللّٰهُ, وَرَحْمَةُ اللّٰهِ)
-- и очистка IPA-разметки под фонетический стандарт Azure ar-SA (гласная 'a'/'aː' + {br:260})
-- ============================================================================

-- 1. Словарь (замена ɑ -> a и отсутствие знаков паузы, обрезающих конечную огласовку)
UPDATE public.words SET tts_hint = '{ph:ˈθa.ba.ta|ثَبَتَ}' WHERE ar_vocalized = 'ثَبَتَ';
UPDATE public.words SET tts_hint = '{ph:ˈbaː.bun|بابٌ}' WHERE ar_vocalized = 'بابٌ';
UPDATE public.words SET tts_hint = '{ph:ˈʔa.bun|أَبٌ}' WHERE ar_vocalized = 'أَبٌ';
UPDATE public.words SET tts_hint = '{ph:ˈtaː.ba|تابَ}' WHERE ar_vocalized = 'تابَ';

UPDATE public.words SET tts_hint = 'أَهْلًا {ph:ˈbi.ka|بِكَ}{br:320}أَهْلًا {ph:ˈbi.ki|بِكِ}' WHERE ar_vocalized = 'أَهْلًا بِكَ / بِكِ';
UPDATE public.words SET tts_hint = '{ph:ˈmar.ħa.ban|مَرْحَبًا}' WHERE ar_vocalized = 'مَرْحَبًا';
UPDATE public.words SET tts_hint = '{ph:ˈʔa.na|أَنا}' WHERE ar_vocalized = 'أَنا';
UPDATE public.words SET tts_hint = '{ph:ˈʔan.ta|أَنْتَ}' WHERE ar_vocalized = 'أَنْتَ';
UPDATE public.words SET tts_hint = '{ph:ˈʔan.ti|أَنْتِ}' WHERE ar_vocalized = 'أَنْتِ';
UPDATE public.words SET tts_hint = '{ph:ˈtˤaː.li.bun|طالِبٌ}' WHERE ar_vocalized = 'طالِبٌ';
UPDATE public.words SET tts_hint = '{ph:ˈtˤaː.li.ba.tun|طالِبَةٌ}' WHERE ar_vocalized = 'طالِبَةٌ';
UPDATE public.words SET tts_hint = '{ph:mu.ˈʕal.li.mun|مُعَلِّمٌ}' WHERE ar_vocalized = 'مُعَلِّمٌ';
UPDATE public.words SET tts_hint = '{ph:mu.ˈʕal.li.ma.tun|مُعَلِّمَةٌ}' WHERE ar_vocalized = 'مُعَلِّمَةٌ';
UPDATE public.words SET tts_hint = '{ph:dʒa.ˈdiː.dun|جَديدٌ}' WHERE ar_vocalized = 'جَديدٌ';
UPDATE public.words SET tts_hint = '{ph:ˈdar.sun|دَرْسٌ}' WHERE ar_vocalized = 'دَرْسٌ';
UPDATE public.words SET tts_hint = '{ph:ta.ˈfadˤ.dˤal|تَفَضَّلْ}{br:320}{ph:ta.fadˤ.ˈdˤa.liː|تَفَضَّلِي}' WHERE ar_vocalized = 'تَفَضَّلْ / تَفَضَّلي';

-- 2. Все 12 реплик диалогов: твёрдое чтение اللّٰه после фатхи/даммы и ясные окончания -ка / -ки
UPDATE public.dialog_lines
SET tts_hint = 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ.'
WHERE ar_vocalized = 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ.';

UPDATE public.dialog_lines
SET tts_hint = 'وَعَلَيْكُمُ السَّلامُ وَرَحْمَةُ اللّٰهِ وَبَرَكاتُهُ{br:260}أَهْلًا {ph:ˈbi.ka|بِكَ}'
WHERE ar_vocalized LIKE '%أَهْلًا بِكَ!';

UPDATE public.dialog_lines
SET tts_hint = 'وَعَلَيْكُمُ السَّلامُ وَرَحْمَةُ اللّٰهِ وَبَرَكاتُهُ{br:260}أَهْلًا {ph:ˈbi.ki|بِكِ}'
WHERE ar_vocalized LIKE '%أَهْلًا بِكِ!';

UPDATE public.dialog_lines
SET tts_hint = '{ph:ˈʔa.na|أَنا} {ph:ˈjaː.si.run|ياسِرٌ}{br:240}{ph:ˈʔa.na|أَنا} {ph:ˈtˤaː.li.bun|طالِبٌ} {ph:dʒa.ˈdiː.dun|جَديدٌ}'
WHERE ar_vocalized = 'أَنا ياسِرٌ. أَنا طالِبٌ جَديدٌ.';

UPDATE public.dialog_lines
SET tts_hint = '{ph:ˈmar.ħa.ban|مَرْحَبًا} يا {ph:ˈjaː.si.ru|ياسِرُ}{br:260}{ph:ˈʔa.na|أَنا} {ph:man.ˈsˤuː.run|مَنْصورٌ}، {ph:ˈʔa.na|أَنا} مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ.'
WHERE ar_vocalized LIKE 'مَرْحَبًا يا ياسِرُ!%';

UPDATE public.dialog_lines
SET tts_hint = 'هَلْ {ph:ˈʔan.ta|أَنْتَ} مُعَلِّمُ الدَّرْسِ الأَوَّلِ يا {ph:ʔus.ˈtaː.ðu|أُسْتاذُ}'
WHERE ar_vocalized = 'هَلْ أَنْتَ مُعَلِّمُ الدَّرْسِ الأَوَّلِ يا أُسْتاذُ؟';

UPDATE public.dialog_lines
SET tts_hint = 'نَعَمْ{br:180}بَارَكَ اللّٰهُ {ph:ˈfiː.ka|فِيكَ}{br:260}{ph:ta.ˈfadˤ.dˤal|تَفَضَّلْ} إِلَى الدَّرْسِ!'
WHERE ar_vocalized LIKE '%بارَكَ اللَّهُ فيكَ%';

UPDATE public.dialog_lines
SET tts_hint = '{ph:ˈʔa.na|أَنا} {ph:ˈmar.ja.mu|مَرْيَمُ}{br:240}{ph:ˈʔa.na|أَنا} {ph:ˈtˤaː.li.ba.tun|طالِبَةٌ} {ph:dʒa.ˈdiː.da.tun|جَديدَةٌ}'
WHERE ar_vocalized = 'أَنا مَرْيَمُ. أَنا طالِبَةٌ جَديدَةٌ.';

UPDATE public.dialog_lines
SET tts_hint = '{ph:ˈmar.ħa.ban|مَرْحَبًا} يا {ph:ˈmar.ja.mu|مَرْيَمُ}{br:260}{ph:ˈʔa.na|أَنا} سَلْمى، {ph:ˈʔa.na|أَنا} مُعَلِّمَةُ اللُّغَةِ العَرَبِيَّةِ.'
WHERE ar_vocalized LIKE 'مَرْحَبًا يا مَرْيَمُ!%';

UPDATE public.dialog_lines
SET tts_hint = 'هَلْ {ph:ˈʔan.ti|أَنْتِ} مُعَلِّمَةُ الدَّرْسِ الأَوَّلِ يا {ph:ʔus.ˈtaː.ða.tu|أُسْتاذَةُ}'
WHERE ar_vocalized = 'هَلْ أَنْتِ مُعَلِّمَةُ الدَّرْسِ الأَوَّلِ يا أُسْتاذَةُ؟';

UPDATE public.dialog_lines
SET tts_hint = 'نَعَمْ{br:180}بَارَكَ اللّٰهُ {ph:ˈfiː.ki|فِيكِ}{br:260}{ph:ta.fadˤ.ˈdˤa.liː|تَفَضَّلِي} إِلَى الدَّرْسِ!'
WHERE ar_vocalized LIKE '%بارَكَ اللَّهُ فيكِ%';

-- 3. Примеры употребления слов и упражнения
UPDATE public.word_examples
SET tts_hint = '{ph:ˈʔa.na|أَنا} {ph:ˈtˤaː.li.bun|طالِبٌ} {ph:dʒa.ˈdiː.dun|جَديدٌ}'
WHERE ar_vocalized = 'أَنا طالِبٌ جَديدٌ.';

UPDATE public.word_examples
SET tts_hint = '{ph:ˈʔa.na|أَنا} {ph:ˈtˤaː.li.ba.tun|طالِبَةٌ} {ph:dʒa.ˈdiː.da.tun|جَديدَةٌ}'
WHERE ar_vocalized = 'أَنا طالِبَةٌ جَديدَةٌ.';

UPDATE public.word_examples
SET tts_hint = '{ph:ˈʔan.ta|أَنْتَ} مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ.'
WHERE ar_vocalized = 'أَنْتَ مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ.';

UPDATE public.word_examples
SET tts_hint = 'هٰذا {ph:ˈdar.sun|دَرْسٌ} {ph:dʒa.ˈdiː.dun|جَديدٌ}'
WHERE ar_vocalized = 'هٰذا دَرْسٌ جَديدٌ.';

UPDATE public.word_examples
SET tts_hint = '{ph:ta.ˈfadˤ.dˤal|تَفَضَّلْ} إِلَى الدَّرْسِ يا {ph:ˈjaː.si.ru|ياسِرُ}'
WHERE ar_vocalized = 'تَفَضَّلْ إِلى الدَّرْسِ يا ياسِرُ!';

UPDATE public.exercises
SET payload = jsonb_set(payload, '{tts_text}', '"{ph:ta.fadˤ.ˈdˤa.liː|تَفَضَّلِي} إِلَى الدَّرْسِ!"'::jsonb)
WHERE type = 'listen_pick';

UPDATE public.lessons SET content_version = content_version + 1;
