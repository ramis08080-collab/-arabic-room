-- ============================================================================
-- ARABIC ROOM — Включение всех 5 языков платформы в public.languages
-- (ru, uz, uz-Cyrl, tt, tg) + обновление content_version уроков Уровней 1–2
-- ============================================================================

UPDATE public.languages
SET enabled = true
WHERE code IN ('ru', 'uz', 'uz-Cyrl', 'tt', 'tg');
