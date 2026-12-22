-- Level 4 (Базовый II, A2.2) setup: publish level, update description, add 4-language translations, and insert 2 new doctor characters
BEGIN;

UPDATE public.levels
SET
  description = 'Наклонения глагола и повелительное наклонение, числа 11–1000, пять имён и двухпадежные имена, состояние и уточнение, особые и слабые глаголы, исключение и связная речь.',
  status = 'published'
WHERE number = 4;

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'level', id::text, v.field, v.lang, v.text, 'published'
FROM public.levels lv
CROSS JOIN (VALUES
  ('title', 'tt', '4 нче дәрәҗә · База II'),
  ('description', 'tt', 'Фигыль төркемчәләре һәм боерык фигыль, 11–1000 саннары, биш исем һәм ике килешле исемнәр, хәл һәм тәмииз, үзенчәлекле һәм зәгыйфь фигыльләр, истисна һәм бәйләнешле сөйләм.'),
  ('title', 'uz', '4-daraja · Baza II'),
  ('description', 'uz', 'Feʼl mayllari va buyruq mayli, 11–1000 sonlari, besh ism va ikki kelishikli ismlar, hol va tamyiz, maxsus va zaif feʼllar, istisno va ravon nutq.'),
  ('title', 'uz-Cyrl', '4-даража · База II'),
  ('description', 'uz-Cyrl', 'Феъл майллари ва буйруқ майли, 11–1000 сонлари, беш исм ва икки келишикли исмлар, ҳол ва тамйиз, махсус ва заиф феъллар, истисно ва равон нутқ.'),
  ('title', 'tg', 'Сатҳи 4 · Асосӣ II'),
  ('description', 'tg', 'Сиғаҳои феъл ва феъли амр, шумораҳои 11–1000, панҷ исм ва исмҳои дупадежӣ, ҳол ва тамйиз, феълҳои хос ва заиф, истисно ва нутқи равон.')
) AS v(field, lang, text)
WHERE lv.number = 4
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.characters (code, name_ru, name_ar, gender, tts_voice, tts_pitch, bio)
VALUES
  (
    'khalid',
    'Доктор Халид',
    'د. خَالِدٌ',
    'm',
    'el:pqHfZKP75CvOlQylNhV4',
    '0%',
    'Опытный врач и старший наставник для мужских диалогов.'
  ),
  (
    'khadija',
    'Доктор Хадиджа',
    'د. خَدِيجَةُ',
    'f',
    'el:Xb7hH8MSUJpSbSDYk0k2',
    '0%',
    'Опытный врач и мудрая наставница для женских диалогов.'
  )
ON CONFLICT (code) DO UPDATE SET
  name_ru = EXCLUDED.name_ru,
  name_ar = EXCLUDED.name_ar,
  gender = EXCLUDED.gender,
  tts_voice = EXCLUDED.tts_voice,
  tts_pitch = EXCLUDED.tts_pitch,
  bio = EXCLUDED.bio;

COMMIT;
