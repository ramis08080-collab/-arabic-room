-- Allow 'exam' entity_type in public.translations
ALTER TABLE public.translations DROP CONSTRAINT IF EXISTS translations_entity_type_check;
ALTER TABLE public.translations ADD CONSTRAINT translations_entity_type_check CHECK (entity_type IN (
  'level', 'module', 'chapter', 'lesson', 'section',
  'dialog_line', 'line_part', 'word', 'word_example',
  'grammar_block', 'exercise', 'islamic_source', 'exam'
));
