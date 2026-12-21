-- ============================================================================
-- ARABIC ROOM — Серверная защита учебного контента (Вариант 2: Строгий вход):
-- Закрываем доступ к учебным таблицам для неавторизованной роли anon.
-- Все опубликованные уровни, модули, главы, уроки, словарь, упражнения,
-- первоисточники и экзамены доступны только авторизованным пользователям
-- (роль authenticated) с сохранением всех существующих правил каскадной видимости.
-- ============================================================================

ALTER POLICY "levels_select" ON public.levels TO authenticated;
ALTER POLICY "modules_select" ON public.modules TO authenticated;
ALTER POLICY "chapters_select" ON public.chapters TO authenticated;
ALTER POLICY "lessons_select" ON public.lessons TO authenticated;
ALTER POLICY "lesson_sections_select" ON public.lesson_sections TO authenticated;
ALTER POLICY "characters_select" ON public.characters TO authenticated;
ALTER POLICY "dialog_lines_select" ON public.dialog_lines TO authenticated;
ALTER POLICY "line_parts_select" ON public.line_parts TO authenticated;
ALTER POLICY "words_select" ON public.words TO authenticated;
ALTER POLICY "lesson_words_select" ON public.lesson_words TO authenticated;
ALTER POLICY "word_examples_select" ON public.word_examples TO authenticated;
ALTER POLICY "grammar_blocks_select" ON public.grammar_blocks TO authenticated;
ALTER POLICY "exercises_select" ON public.exercises TO authenticated;
ALTER POLICY "islamic_sources_select" ON public.islamic_sources TO authenticated;
ALTER POLICY "content_source_links_select" ON public.content_source_links TO authenticated;
ALTER POLICY "exams_select" ON public.exams TO authenticated;

-- Также отзываем EXECUTE на RPC получения вопросов экзамена у anon
REVOKE EXECUTE ON FUNCTION public.get_exam_questions(uuid) FROM anon;
