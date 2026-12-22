-- Level 6 (Средний II, B1.2) setup: publish level, update description, and add 4-language translations
BEGIN;

UPDATE public.levels
SET
  description = 'Породы глагола (VI–X), полная система слабых глаголов, сложные условные конструкции и плавный переход к чтению с частичными огласовками.',
  status = 'published'
WHERE number = 6;

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'level', lv.id::text, v.field, v.lang, v.text, 'published'
FROM public.levels lv
CROSS JOIN (VALUES
  ('title', 'tt', '6 нчы дәрәҗә · Урта II'),
  ('description', 'tt', 'Фигыль баблары (VI–X), зәгыйфь фигыльләр системасы, катлаулы шарт җөмләләре һәм өлешчә хәрәкәләр белән укуга күчеш.'),
  ('title', 'uz', '6-daraja · Oʻrta II'),
  ('description', 'uz', 'Feʼl boblari (VI–X), zaif feʼllar tizimi, murakkab shart gaplari va qisman harakatli matnlarni oʻqishga oʻtish.'),
  ('title', 'uz-Cyrl', '6-даража · Ўрта II'),
  ('description', 'uz-Cyrl', 'Феъл боблари (VI–X), заиф феъллар тизими, мураккаб шарт гаплари ва қисман ҳаракатли матнларни ўқишга ўтиш.'),
  ('title', 'tg', 'Сатҳи 6 · Миёна II'),
  ('description', 'tg', 'Бобҳои феъл (VI–X), низоми феълҳои заиф, ҷумлаҳои мураккаби шартӣ ва гузариш ба хондани матнҳо бо ҳаракатҳои қисман.')
) AS v(field, lang, text)
WHERE lv.number = 6
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

COMMIT;
