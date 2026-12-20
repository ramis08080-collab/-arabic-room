-- ============================================================================
-- Разрешаем Postgres выполнять RLS-хелперы из закрытой схемы private
-- при проверке политик таблиц (схема private не экспортирована в PostgREST API)
-- ============================================================================

GRANT USAGE ON SCHEMA private TO anon, authenticated;

GRANT EXECUTE ON FUNCTION private.is_admin() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION private.is_teacher() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION private.in_group(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION private.teaches_group(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION private.teaches_student(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION private.shares_group(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION private.local_today(uuid) TO authenticated;
