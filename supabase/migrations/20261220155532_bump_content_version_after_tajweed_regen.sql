-- ============================================================================
-- Обновление реплик 6 и 12, ссылок примеров грамматики и content_version уроков
-- после регенерации аудио с правилом тафхыма в имени Аллаха (بَارَكَ اللّٰهُ فِيكَ)
-- ============================================================================

UPDATE public.dialog_lines
SET tts_hint = 'نَعَمْ، بَارَكَ اللّٰهُ {ph:ˈfiː.ka|فِيكَ}{br:240}{ph:ta.ˈfadˤ.dˤal|تَفَضَّلْ} إِلَى الدَّرْسِ!'
WHERE ar_vocalized LIKE '%بارَكَ اللَّهُ فيكَ%';

UPDATE public.dialog_lines
SET tts_hint = 'نَعَمْ، بَارَكَ اللّٰهُ {ph:ˈfiː.ki|فِيكِ}، {ph:ta.fadˤ.ˈdˤa.liː|تَفَضَّلِي} إِلَى الدَّرْسِ!'
WHERE ar_vocalized LIKE '%بارَكَ اللَّهُ فيكِ%';

UPDATE public.grammar_blocks
SET examples_json = '[
  {
    "ar": "أَنا ياسِرٌ. أَنا طالِبٌ جَديدٌ.",
    "ru": "Я Ясир. Я новый ученик.",
    "audio_url": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/g1_1.mp3?v=1797782121548"
  },
  {
    "ar": "أَنا مَرْيَمُ. أَنا طالِبَةٌ جَديدَةٌ.",
    "ru": "Я Марьям. Я новая ученица.",
    "audio_url": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/g1_2.mp3?v=1797782121994"
  },
  {
    "ar": "هَلْ أَنْتَ مُعَلِّمٌ يا أُسْتاذُ؟",
    "ru": "Вы преподаватель, устаз?",
    "audio_url": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/g1_3.mp3?v=1797782122423"
  }
]'::jsonb
WHERE lesson_id = 2;

UPDATE public.lessons SET content_version = content_version + 1;
