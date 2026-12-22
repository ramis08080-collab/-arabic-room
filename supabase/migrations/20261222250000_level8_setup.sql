-- Level 8 (Высокий, C1) setup: keep status='draft' until ElevenLabs audio is synthesized, add 4-language translations
BEGIN;

UPDATE public.levels
SET
  description = 'Основы стилистики и красноречия (баляга), работа с первоисточниками, точный перевод и самостоятельное академическое письмо.',
  status = 'draft'
WHERE number = 8;

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'level', lv.id::text, v.field, v.lang, v.text, 'published'
FROM public.levels lv
CROSS JOIN (VALUES
  ('title', 'tt', '8 нче дәрәҗә · Югары (C1)'),
  ('description', 'tt', 'Стилистика һәм нәфис сүз сәнгате (бәлагат) нигезләре, беренчел чыганаклар белән эшләү, төгәл тәрҗемә һәм мөстәкыйль академик язу.'),
  ('title', 'uz', '8-daraja · Oliy (C1)'),
  ('description', 'uz', 'Uslubiyat va balogʻat (badiiy nutq) asoslari, asl manbalar bilan ishlash, aniq tarjima va mustaqil akademik yozuv.'),
  ('title', 'uz-Cyrl', '8-даража · Олий (C1)'),
  ('description', 'uz-Cyrl', 'Услубият ва балоғат (бадиий нутқ) асослари, асл манбалар билан ишлаш, аниқ таржима ва мустақил академик ёзув.'),
  ('title', 'tg', 'Сатҳи 8 · Олӣ (C1)'),
  ('description', 'tg', 'Асосҳои услубшиносӣ ва балоғат, кор бо сарчашмаҳои аслӣ, тарҷумаи дақиқ ва навиштани мустақилонаи академӣ.')
) AS v(field, lang, text)
WHERE lv.number = 8
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

COMMIT;
