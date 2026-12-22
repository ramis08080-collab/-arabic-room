-- Update Level 3 description and add 4-language translations (tt, uz, uz-Cyrl, tg) for Level 3 title & description
BEGIN;

UPDATE public.levels
SET description = 'Идафа и три падежа, все виды множественного числа, числительные, частицы كَانَ и إِنَّ, степени сравнения, причастия, сложные предложения и первоисточники.'
WHERE number = 3;

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'level', id::text, v.field, v.lang, v.text, 'published'
FROM public.levels lv
CROSS JOIN (VALUES
  ('title', 'tt', '3 нче дәрәҗә · База I'),
  ('description', 'tt', 'Изафә һәм өч килеш, күплек санның барлык төрләре, саннар, كَانَ һәм إِنَّ кисәкчәләре, чагыштыру дәрәҗәләре, сыйфат фигыльләр, кушма җөмләләр һәм чыганаклар.'),
  ('title', 'uz', '3-daraja · Baza I'),
  ('description', 'uz', 'Izofa va uch kelishik, koʻplikning barcha turlari, sonlar, كَانَ va إِنَّ yuklamalari, qiyosiy darajalar, sifatdoshlar, qoʻshma gaplar va asl manbalar.'),
  ('title', 'uz-Cyrl', '3-даража · База I'),
  ('description', 'uz-Cyrl', 'Изофа ва уч келишик, кўпликнинг барча турлари, сонлар, كَانَ ва إِنَّ юкламалари, қиёсий даражалар, сифатдошлар, қўшма гаплар ва асл манбалар.'),
  ('title', 'tg', 'Сатҳи 3 · Асосӣ I'),
  ('description', 'tg', 'Изофа ва се падеж, ҳамаи навъҳои шумораи ҷамъ, шумораҳо, ҳиссачаҳои كَانَ ва إِنَّ, дараҷаҳои муқоисавӣ, сифати феълӣ, ҷумлаҳои мураккаб ва сарчашмаҳо.')
) AS v(field, lang, text)
WHERE lv.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

COMMIT;
