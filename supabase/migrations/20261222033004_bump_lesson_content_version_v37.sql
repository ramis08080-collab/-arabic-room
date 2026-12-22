-- Bump lessons.content_version so all clients refresh exercises, grammar, and section translations
UPDATE public.lessons SET content_version = COALESCE(content_version, 1) + 1;
