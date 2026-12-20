-- ============================================================================
-- Разрешаем роли anon вызывать RLS-хелперы in_group / teaches_group при чтении
-- публичного списка экзаменов (при auth.uid() IS NULL они безопасно возвращают false)
-- ============================================================================

GRANT EXECUTE ON FUNCTION private.in_group(uuid) TO anon;
GRANT EXECUTE ON FUNCTION private.teaches_group(uuid) TO anon;
