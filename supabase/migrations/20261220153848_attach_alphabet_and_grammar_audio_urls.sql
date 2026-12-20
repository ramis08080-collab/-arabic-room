-- ============================================================================
-- Привязка сгенерированных студийных MP3 (Supabase Storage) к буквам/слогам
-- Уровня 0 и примерам в грамматических блоках + инкремент content_version
-- ============================================================================

UPDATE public.lesson_sections
SET config = jsonb_set(
  config,
  '{audio_map}',
  '{
    "أَلِفٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l_alif.mp3?v=1797781096858",
    "باءٌ":   "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l_ba.mp3?v=1797781097231",
    "تاءٌ":   "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l_ta.mp3?v=1797781097589",
    "ثاءٌ":   "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l_tha.mp3?v=1797781097947",
    "أَ":     "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/s_a.mp3?v=1797781098321",
    "إِ":     "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/s_i.mp3?v=1797781098713",
    "أُ":     "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/s_u.mp3?v=1797781099022",
    "بَ":     "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/s_ba.mp3?v=1797781099378",
    "بِ":     "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/s_bi.mp3?v=1797781099740",
    "بُ":     "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/s_bu.mp3?v=1797781100087",
    "تَ":     "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/s_ta.mp3?v=1797781100469",
    "تِ":     "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/s_ti.mp3?v=1797781100788",
    "تُ":     "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/s_tu.mp3?v=1797781101102",
    "ثَ":     "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/s_tha.mp3?v=1797781101445",
    "ثِ":     "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/s_thi.mp3?v=1797781101807",
    "ثُ":     "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/s_thu.mp3?v=1797781102144"
  }'::jsonb
)
WHERE lesson_id = 1 AND kind = 'alphabet';

UPDATE public.grammar_blocks
SET examples_json = '[
  {
    "ar": "ثَ + بَ + تَ = ثَبَتَ",
    "ru": "са + ба + та = сабата (устоял)",
    "highlight": "ثَبَتَ",
    "audio_url": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/g0_1.mp3?v=1797781102592"
  },
  {
    "ar": "بَ + ا + بٌ = بابٌ",
    "ru": "ба̄ + бун = ба̄бун (дверь)",
    "highlight": "بابٌ",
    "audio_url": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/g0_2.mp3?v=1797781102979"
  }
]'::jsonb
WHERE lesson_id = 1;

UPDATE public.grammar_blocks
SET examples_json = '[
  {
    "ar": "أَنا ياسِرٌ. أَنا طالِبٌ جَديدٌ.",
    "ru": "Я Ясир. Я новый ученик.",
    "audio_url": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/g1_1.mp3?v=1797781103370"
  },
  {
    "ar": "أَنا مَرْيَمُ. أَنا طالِبَةٌ جَديدَةٌ.",
    "ru": "Я Марьям. Я новая ученица.",
    "audio_url": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/g1_2.mp3?v=1797781103766"
  },
  {
    "ar": "هَلْ أَنْتَ مُعَلِّمٌ يا أُسْتاذُ؟",
    "ru": "Вы преподаватель, устаз?",
    "audio_url": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/g1_3.mp3?v=1797781104170"
  }
]'::jsonb
WHERE lesson_id = 2;

UPDATE public.lessons SET content_version = content_version + 1;
