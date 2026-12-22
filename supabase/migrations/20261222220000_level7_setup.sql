-- Level 7 (Продвинутый, B2) setup: keep status='draft' until ElevenLabs audio is synthesized, add 4-language translations
BEGIN;

UPDATE public.levels
SET
  description = 'Полный синтаксический разбор (иъраб), научная терминология и чтение классических текстов без огласовок.',
  status = 'draft'
WHERE number = 7;

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'level', lv.id::text, v.field, v.lang, v.text, 'published'
FROM public.levels lv
CROSS JOIN (VALUES
  ('title', 'tt', '7 нче дәрәҗә · Югарырак'),
  ('description', 'tt', 'Тулы синтаксик тикшерү (игъраб), фәнни терминология һәм хәрәкәсез классик текстларны уку.'),
  ('title', 'uz', '7-daraja · Yuqori I (B2)'),
  ('description', 'uz', 'Toʻliq sintaktik tahlil (eʼrob), ilmiy terminologiya va harakatsiz klassik matnlarni oʻqish.'),
  ('title', 'uz-Cyrl', '7-даража · Юқори I (B2)'),
  ('description', 'uz-Cyrl', 'Тўлиқ синтактик таҳлил (эъроб), илмий терминология ва ҳаракатсиз классик матнларни ўқиш.'),
  ('title', 'tg', 'Сатҳи 7 · Пешрафта (B2)'),
  ('description', 'tg', 'Таҳлили пурраи наҳвӣ (эъроб), истилоҳоти илмӣ ва хондани матнҳои классикӣ бе ҳаракат.')
) AS v(field, lang, text)
WHERE lv.number = 7
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

COMMIT;
