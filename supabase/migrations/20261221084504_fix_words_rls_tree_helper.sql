-- ============================================================================
-- ARABIC ROOM — Проверка видимости слов через SECURITY DEFINER хелпер
-- (чтобы RLS на lesson_words не маскировала привязки слов отключённых уровней)
-- ============================================================================

CREATE OR REPLACE FUNCTION private.is_word_tree_published(p_word_id integer)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    NOT EXISTS (
      SELECT 1 FROM public.lesson_words lw
      WHERE lw.word_id = p_word_id
    )
    OR EXISTS (
      SELECT 1
      FROM public.lesson_words lw
      JOIN public.lessons l ON l.id = lw.lesson_id
      JOIN public.chapters c ON c.id = l.chapter_id
      JOIN public.modules m ON m.id = c.module_id
      JOIN public.levels lv ON lv.id = m.level_id
      WHERE lw.word_id = p_word_id
        AND l.status = 'published'
        AND c.status = 'published'
        AND m.status = 'published'
        AND lv.status = 'published'
    );
$$;

REVOKE EXECUTE ON FUNCTION private.is_word_tree_published(integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION private.is_word_tree_published(integer) TO anon, authenticated, service_role;

DROP POLICY IF EXISTS "words_select" ON public.words;
CREATE POLICY "words_select" ON public.words FOR SELECT TO anon, authenticated
  USING (
    (status = 'published' AND (SELECT private.is_word_tree_published(id)))
    OR (SELECT private.is_admin())
    OR (SELECT private.is_teacher())
  );
