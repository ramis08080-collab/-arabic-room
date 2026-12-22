-- Level 5 (Средний I, B1.1) setup: publish level, update description, add 4-language translations, and insert Sheikh Ibrahim & Ustaza Zaynab
BEGIN;

UPDATE public.levels
SET
  description = 'Система пород глагола (II–V), отглагольные имена, имена места, времени и орудия, морфологическая мера, корневой словарь, языковой разбор аятов и страницы Сиры.',
  status = 'published'
WHERE number = 5;

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'level', lv.id::text, v.field, v.lang, v.text, 'published'
FROM public.levels lv
CROSS JOIN (VALUES
  ('title', 'tt', '5 нче дәрәҗә · Урта I'),
  ('description', 'tt', 'Фигыль төркемнәре системасы (II–V бәбләр), фигыль исемнәре, урын, вакыт һәм корал исемнәре, сарф үлчәме, тамыр сүзлеге, аятьләрнең тел анализы һәм Сирә сәхифәләре.'),
  ('title', 'uz', '5-daraja · Oʻrta I'),
  ('description', 'uz', 'Feʼl boblari tizimi (II–V boblar), feʼldan yasalgan ismlar, makon, zamon va qurol ismlari, sarf mezoni, oʻzak lugʻati, oyatlarning til tahlili va Siyrat sahifalari.'),
  ('title', 'uz-Cyrl', '5-даража · Ўрта I'),
  ('description', 'uz-Cyrl', 'Феъл боблари тизими (II–V боблар), феълдан ясалган исмлар, макон, замон ва қурол исмлари, сарф мезони, ўзак луғати, оятларнинг тил таҳлили ва Сийрат саҳифалари.'),
  ('title', 'tg', 'Сатҳи 5 · Миёна I'),
  ('description', 'tg', 'Низоми бобҳои феъл (бобҳои II–V), исмҳои феълӣ, исмҳои макон, замон ва олат, мезони сарфӣ, луғати решагӣ, таҳлили забонии оятҳо ва саҳифаҳои Сира.')
) AS v(field, lang, text)
WHERE lv.number = 5
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.characters (code, name_ru, name_ar, gender, tts_voice, tts_pitch, bio)
VALUES
  (
    'ibrahim',
    'Шейх Ибрахим',
    'الشَّيْخُ إِبْرَاهِيمُ',
    'm',
    'el:onwK4e9ZLuTAKqWW03F9',
    '0%',
    'Старший устаз-историк и знаток арабского языка и Сиры для мужских диалогов.'
  ),
  (
    'zaynab',
    'Устаза Зайнаб',
    'الْأُسْتَاذَةُ زَيْنَبُ',
    'f',
    'el:pFZP5JQG7iQjIQuC4Bku',
    '0%',
    'Старшая преподавательница и исследовательница Сиры и арабского языка для женских диалогов.'
  )
ON CONFLICT (code) DO UPDATE SET
  name_ru = EXCLUDED.name_ru,
  name_ar = EXCLUDED.name_ar,
  gender = EXCLUDED.gender,
  tts_voice = EXCLUDED.tts_voice,
  tts_pitch = EXCLUDED.tts_pitch,
  bio = EXCLUDED.bio;

COMMIT;
