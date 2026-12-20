-- ============================================================================
-- Явная выдача прав доступа для Supabase Data API (PostgREST)
-- В новых проектах Supabase таблицы не получают авто-GRANT для anon/authenticated.
-- Построчный доступ на всех таблицах строго ограничен включёнными политиками RLS.
-- ============================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- До входа в аккаунт доступны только список языков и опубликованные уровни программы
GRANT SELECT ON public.languages, public.levels TO anon;

-- Авторизованные пользователи работают с таблицами строго в рамках своих RLS-политик
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO authenticated;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT USAGE, SELECT ON SEQUENCES TO authenticated;
