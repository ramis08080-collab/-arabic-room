-- ============================================================================
-- Привязка студийных MP3 (Supabase Storage) к буквам, слогам и знакам Уроков 2–7 Уровня 0
-- ============================================================================

UPDATE public.lesson_sections
SET config = jsonb_set(config, '{audio_map}', '{
  "دَالٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_1_d8afd98ed8a7.mp3?v=1797797103878",
  "دَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_2_d8afd98e.mp3?v=1797797104188",
  "دِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_3_d8afd990.mp3?v=1797797104826",
  "دُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_4_d8afd98f.mp3?v=1797797105137",
  "ذَالٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_5_d8b0d98ed8a7.mp3?v=1797797105483",
  "ذَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_6_d8b0d98e.mp3?v=1797797106008",
  "ذِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_7_d8b0d990.mp3?v=1797797106376",
  "ذُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_8_d8b0d98f.mp3?v=1797797106717",
  "رَاءٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_9_d8b1d98ed8a7.mp3?v=1797797107064",
  "رَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_10_d8b1d98e.mp3?v=1797797107361",
  "رِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_11_d8b1d990.mp3?v=1797797107680",
  "رُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_12_d8b1d98f.mp3?v=1797797108018",
  "زَايٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_13_d8b2d98ed8a7.mp3?v=1797797108352",
  "زَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_14_d8b2d98e.mp3?v=1797797110342",
  "زِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_15_d8b2d990.mp3?v=1797797110637",
  "زُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_16_d8b2d98f.mp3?v=1797797110976",
  "نُونٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_17_d986d98fd988.mp3?v=1797797111290",
  "نَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_18_d986d98e.mp3?v=1797797112107",
  "نِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_19_d986d990.mp3?v=1797797112672",
  "نُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_20_d986d98f.mp3?v=1797797112987",
  "مِيمٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_21_d985d990d98a.mp3?v=1797797113342",
  "مَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_22_d985d98e.mp3?v=1797797114361",
  "مِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_23_d985d990.mp3?v=1797797114748",
  "مُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_24_d985d98f.mp3?v=1797797115607",
  "بِنْ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_25_d8a8d990d986.mp3?v=1797797116098"
}'::jsonb)
WHERE id = 12;

UPDATE public.lesson_sections
SET config = jsonb_set(config, '{audio_map}', '{
  "سِينٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_26_d8b3d990d98a.mp3?v=1797797116583",
  "سَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_27_d8b3d98e.mp3?v=1797797116947",
  "سِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_28_d8b3d990.mp3?v=1797797117280",
  "سُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_29_d8b3d98f.mp3?v=1797797117602",
  "شِينٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_30_d8b4d990d98a.mp3?v=1797797117965",
  "شَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_31_d8b4d98e.mp3?v=1797797118286",
  "شِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_32_d8b4d990.mp3?v=1797797118781",
  "شُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_33_d8b4d98f.mp3?v=1797797119431",
  "فَاءٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_34_d981d98ed8a7.mp3?v=1797797119761",
  "فَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_35_d981d98e.mp3?v=1797797120117",
  "فِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_36_d981d990.mp3?v=1797797120465",
  "فُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_37_d981d98f.mp3?v=1797797121168",
  "قَافٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_38_d982d98ed8a7.mp3?v=1797797121511",
  "قَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_39_d982d98e.mp3?v=1797797121889",
  "قِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_40_d982d990.mp3?v=1797797122356",
  "قُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_41_d982d98f.mp3?v=1797797122685",
  "جِيمٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_42_d8acd990d98a.mp3?v=1797797123002",
  "جَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_43_d8acd98e.mp3?v=1797797123318",
  "جِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_44_d8acd990.mp3?v=1797797123690",
  "جُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_45_d8acd98f.mp3?v=1797797124042",
  "حَاءٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_46_d8add98ed8a7.mp3?v=1797797124349",
  "حَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_47_d8add98e.mp3?v=1797797124686",
  "حِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_48_d8add990.mp3?v=1797797125001",
  "حُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_49_d8add98f.mp3?v=1797797125421",
  "خَاءٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_50_d8aed98ed8a7.mp3?v=1797797125764",
  "خَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_51_d8aed98e.mp3?v=1797797126115",
  "خِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_52_d8aed990.mp3?v=1797797126555",
  "خُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_53_d8aed98f.mp3?v=1797797128607"
}'::jsonb)
WHERE id = 17;

UPDATE public.lesson_sections
SET config = jsonb_set(config, '{audio_map}', '{
  "عَيْنٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_54_d8b9d98ed98a.mp3?v=1797797128995",
  "عَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_55_d8b9d98e.mp3?v=1797797129523",
  "عِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_56_d8b9d990.mp3?v=1797797129848",
  "عُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_57_d8b9d98f.mp3?v=1797797130211",
  "غَيْنٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_58_d8bad98ed98a.mp3?v=1797797130589",
  "غَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_59_d8bad98e.mp3?v=1797797130954",
  "غِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_60_d8bad990.mp3?v=1797797131300",
  "غُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_61_d8bad98f.mp3?v=1797797131618",
  "صَادٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_62_d8b5d98ed8a7.mp3?v=1797797131977",
  "صَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_63_d8b5d98e.mp3?v=1797797132347",
  "صِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_64_d8b5d990.mp3?v=1797797132725",
  "صُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_65_d8b5d98f.mp3?v=1797797133079",
  "ضَادٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_66_d8b6d98ed8a7.mp3?v=1797797133394",
  "ضَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_67_d8b6d98e.mp3?v=1797797133970",
  "ضِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_68_d8b6d990.mp3?v=1797797134285",
  "ضُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_69_d8b6d98f.mp3?v=1797797134671",
  "طَاءٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_70_d8b7d98ed8a7.mp3?v=1797797134993",
  "طَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_71_d8b7d98e.mp3?v=1797797135322",
  "طِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_72_d8b7d990.mp3?v=1797797135668",
  "طُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_73_d8b7d98f.mp3?v=1797797136351",
  "ظَاءٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_74_d8b8d98ed8a7.mp3?v=1797797136704",
  "ظَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_75_d8b8d98e.mp3?v=1797797137071",
  "ظِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_76_d8b8d990.mp3?v=1797797137464",
  "ظُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_77_d8b8d98f.mp3?v=1797797137779"
}'::jsonb)
WHERE id = 22;

UPDATE public.lesson_sections
SET config = jsonb_set(config, '{audio_map}', '{
  "كَافٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_78_d983d98ed8a7.mp3?v=1797797138151",
  "كَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_79_d983d98e.mp3?v=1797797138479",
  "كِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_80_d983d990.mp3?v=1797797138833",
  "كُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_81_d983d98f.mp3?v=1797797139197",
  "لَامٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_82_d984d98ed8a7.mp3?v=1797797139540",
  "لَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_83_d984d98e.mp3?v=1797797139902",
  "لِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_84_d984d990.mp3?v=1797797140622",
  "لُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_85_d984d98f.mp3?v=1797797140961",
  "هَاءٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_86_d987d98ed8a7.mp3?v=1797797141304",
  "هَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_87_d987d98e.mp3?v=1797797141627",
  "هِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_88_d987d990.mp3?v=1797797141988",
  "هُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_89_d987d98f.mp3?v=1797797142367",
  "وَاوٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_90_d988d98ed8a7.mp3?v=1797797142749",
  "وَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_91_d988d98e.mp3?v=1797797143382",
  "وِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_92_d988d990.mp3?v=1797797143721",
  "وُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_93_d988d98f.mp3?v=1797797144080",
  "يَاءٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_94_d98ad98ed8a7.mp3?v=1797797144424",
  "يَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_95_d98ad98e.mp3?v=1797797144787",
  "يِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_96_d98ad990.mp3?v=1797797145139",
  "يُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_97_d98ad98f.mp3?v=1797797145464",
  "لَامْ أَلِفْ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_98_d984d98ed8a7.mp3?v=1797797145811",
  "لَا": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_99_d984d98ed8a7.mp3?v=1797797146706",
  "لَأَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_100_d984d98ed8a3.mp3?v=1797797147138",
  "لِإِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_101_d984d990d8a5.mp3?v=1797797147499"
}'::jsonb)
WHERE id = 27;

UPDATE public.lesson_sections
SET config = jsonb_set(config, '{audio_map}', '{
  "مَدٌّ بِالْأَلِفِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_102_d985d98ed8af.mp3?v=1797797147882",
  "بَا": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_103_d8a8d98ed8a7.mp3?v=1797797148201",
  "تَا": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_104_d8aad98ed8a7.mp3?v=1797797148495",
  "كَا": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_105_d983d98ed8a7.mp3?v=1797797148828",
  "مَدٌّ بِالْوَاوِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_106_d985d98ed8af.mp3?v=1797797149200",
  "بُو": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_107_d8a8d98fd988.mp3?v=1797797149535",
  "نُو": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_108_d986d98fd988.mp3?v=1797797150150",
  "تُو": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_109_d8aad98fd988.mp3?v=1797797150774",
  "مَدٌّ بِالْيَاءِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_110_d985d98ed8af.mp3?v=1797797151206",
  "بِي": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_111_d8a8d990d98a.mp3?v=1797797151564",
  "تِي": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_112_d8aad990d98a.mp3?v=1797797151905",
  "فِي": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_113_d981d990d98a.mp3?v=1797797152229",
  "أَلِفٌ مَقْصُورَةٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_114_d8a3d98ed984.mp3?v=1797797152598",
  "عَلَى": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_115_d8b9d98ed984.mp3?v=1797797152936",
  "إِلَى": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_116_d8a5d990d984.mp3?v=1797797153268",
  "فَتًى": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_117_d981d98ed8aa.mp3?v=1797797153624",
  "رَبٌّ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_118_d8b1d98ed8a8.mp3?v=1797797154000",
  "كِتَابٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_119_d983d990d8aa.mp3?v=1797797154347",
  "كِتَابٍ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_120_d983d990d8aa.mp3?v=1797797154682",
  "قَلَمًا": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_121_d982d98ed984.mp3?v=1797797155554"
}'::jsonb)
WHERE id = 32;

UPDATE public.lesson_sections
SET config = jsonb_set(config, '{audio_map}', '{
  "تَاءٌ مَرْبُوطَةٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_122_d8aad98ed8a7.mp3?v=1797797155929",
  "مَدْرَسَةٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_123_d985d98ed8af.mp3?v=1797797156234",
  "صَلَاةٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_124_d8b5d98ed984.mp3?v=1797797156526",
  "طَالِبَةٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_125_d8b7d98ed8a7.mp3?v=1797797156913",
  "هَمْزَةٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_126_d987d98ed985.mp3?v=1797797157334",
  "أَ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_127_d8a3d98e.mp3?v=1797797158023",
  "إِ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_128_d8a5d990.mp3?v=1797797158366",
  "سُؤَالٌ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_129_d8b3d98fd8a4.mp3?v=1797797158694",
  "الْقَمَرِيَّةُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_130_d8a7d984d992.mp3?v=1797797159049",
  "الْقَمَرُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_131_d8a7d984d992.mp3?v=1797797159312",
  "الْكِتَابُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_132_d8a7d984d992.mp3?v=1797797159665",
  "الْمَسْجِدُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_133_d8a7d984d992.mp3?v=1797797160012",
  "الشَّمْسِيَّةُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_134_d8a7d984d8b4.mp3?v=1797797160381",
  "الشَّمْسُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_135_d8a7d984d8b4.mp3?v=1797797160690",
  "السَّلَامُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_136_d8a7d984d8b3.mp3?v=1797797161371",
  "النُّورُ": "https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/l0_137_d8a7d984d986.mp3?v=1797797161762"
}'::jsonb)
WHERE id = 37;

UPDATE public.lessons SET content_version = content_version + 1 WHERE id > 2;
