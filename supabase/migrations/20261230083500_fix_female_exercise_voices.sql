-- Fix exercises whose Arabic text is a verbatim female dialog line:
-- previously TTS batch generation voiced all exercises (except "تَفَضَّلِي") with a male voice.
-- Point those exercises directly to the matching female character's ElevenLabs studio audio
-- from public.dialog_lines (e.g. ex=102 in lesson 12 -> Amina's line 40) and bump content_version.

BEGIN;

WITH dl_norm AS (
  SELECT
    d.id,
    d.lesson_id,
    d.voice,
    d.audio_url,
    regexp_replace(d.ar_vocalized, '[\u064B-\u065F\u0670\u0640[:punct:]«»؟،؛\s]+', '', 'g') AS norm
  FROM public.dialog_lines d
  WHERE d.audio_url IS NOT NULL
),
ex_norm AS (
  SELECT
    e.id,
    e.lesson_id,
    e.audio_url,
    regexp_replace(COALESCE(e.payload->>'tts_text', e.prompt_ar), '[\u064B-\u065F\u0670\u0640[:punct:]«»؟،؛\s]+', '', 'g') AS norm
  FROM public.exercises e
  WHERE e.audio_url IS NOT NULL
),
matched AS (
  SELECT DISTINCT ON (e.id)
    e.id AS exercise_id,
    e.lesson_id,
    f.audio_url AS female_audio_url
  FROM ex_norm e
  JOIN dl_norm f
    ON f.voice = 'f'
   AND f.norm = e.norm
   AND length(e.norm) >= 8
  WHERE NOT EXISTS (
    SELECT 1 FROM dl_norm m
    WHERE m.voice = 'm' AND m.norm = e.norm
  )
    AND e.audio_url <> f.audio_url
  ORDER BY e.id, (f.lesson_id = e.lesson_id) DESC, f.id ASC
),
updated_ex AS (
  UPDATE public.exercises e
  SET audio_url = m.female_audio_url
  FROM matched m
  WHERE e.id = m.exercise_id
  RETURNING e.lesson_id
)
UPDATE public.lessons l
SET content_version = content_version + 1
WHERE l.id IN (SELECT DISTINCT lesson_id FROM updated_ex);

COMMIT;
