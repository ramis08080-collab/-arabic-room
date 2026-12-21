-- ============================================================================
-- ARABIC ROOM — Переводы Уровней 1 и 2 на таджикский язык (tg)
-- Таджикская кириллица (ғ, ӣ, қ, ӯ, ҳ, ҷ) · Идемпотентная миграция
-- ============================================================================

BEGIN;

-- 1. Levels (title, description)
INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'level', id::text, 'title', 'tg', 'Сатҳи 1 · Ибтидоӣ I', 'published' FROM public.levels WHERE number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'level', id::text, 'description', 'tg', 'Муколамаҳои асосӣ, саломдиҳӣ, оила, рӯзгор, ҷонишинҳо, изофат, шумораи ҷамъ ва хондани нахустин матнҳои пайваста.', 'published' FROM public.levels WHERE number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'level', id::text, 'title', 'tg', 'Сатҳи 2 · Ибтидоӣ II', 'published' FROM public.levels WHERE number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'level', id::text, 'description', 'tg', 'Низоми пурраи феъли арабӣ: замони ҳозира, гузашта, оянда, сиғаи амр, инкорҳо, пайвандакҳо ва ҳикояҳои пайваста.', 'published' FROM public.levels WHERE number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

-- 2. Modules (title, description)
INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'module', m.id::text, 'title', 'tg', 'Модули 1.1 · Суханони сулҳ, шиносоӣ ва муҳити муошират', 'published' FROM public.modules m JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'module', m.id::text, 'description', 'tg', 'Одоби исломии саломдиҳӣ, муаррифии худ, ҷумлаи исмӣ, ҷинси мардона ва занона, ҷонишинҳои ишоратӣ ва пайваст.', 'published' FROM public.modules m JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'module', m.id::text, 'title', 'tg', 'Модули 1.2 · Хона, масҷид ва покизагӣ', 'published' FROM public.modules m JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'module', m.id::text, 'description', 'tg', 'Сохти хона ва тартибу низом дар ҳуҷраҳо, ҷонишинҳои ишоратии дур, покизагӣ ва омодагӣ ба намоз, масҷиди маҳалла, панҷ вақт намоз, шумораи дугона (мусанно), шумориш аз 1 то 10 ва рӯзҳои ҳафта.', 'published' FROM public.modules m JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'module', m.id::text, 'title', 'tg', 'Модули 1.3 · Оила, ахлоқи нек ва муоширати ҳаррӯза', 'published' FROM public.modules m JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'module', m.id::text, 'description', 'tg', 'Оила, хешу табор ва эҳтироми нек ба падару модар, меҳмоннавозӣ, таоми ҳалол ва харид дар бозор, фаслҳои сол, аёдати бемор ва ҷамъбасти ниҳоии тамоми Сатҳи 1.', 'published' FROM public.modules m JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'module', m.id::text, 'title', 'tg', 'Модули 2.1 · Феъли замони ҳозира ва реҷаи рӯз', 'published' FROM public.modules m JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'module', m.id::text, 'description', 'tg', 'Омӯзиши пурраи феъли замони ҳозира (الْفِعْلُ الْمُضَارِعُ): тасриф дар шумораи танҳо ва ҷамъ, пуркунандаи мустақим бо фатҳа, инкори феъл бо لَا, баёни соатҳо, роҳ, мақсадҳои амал бо لِـ ва матнҳои китобии пайваста.', 'published' FROM public.modules m JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'module', m.id::text, 'title', 'tg', 'Модули 2.2 · Феъли замони гузашта ва ҳикояҳо дар бораи гузашта', 'published' FROM public.modules m JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'module', m.id::text, 'description', 'tg', 'Омӯзиши пурраи феъли замони гузашта (الْفِعْلُ الْمَاضِي): тасриф дар шумораи танҳо ва ҷамъ, инкори замони гузашта бо مَا, феъли ёвари كَانَ / كَانَتْ, ибораҳои замонӣ (أَمْسِ, الْأُسْبُوعَ الْمَاضِيَ), сохторҳои قَبْلَ أَنْ / بَعْدَ أَنْ ва ҳикояҳои пайваста дар бораи сафарҳо ва таърих.', 'published' FROM public.modules m JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'module', m.id::text, 'title', 'tg', 'Модули 2.3 · Сиғаи амр, замони оянда ва анҷоми Сатҳи 2', 'published' FROM public.modules m JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'module', m.id::text, 'description', 'tg', 'Омӯзиши сиғаи амр (فِعْلُ الْأَمْرِ) ва наҳй (لَا النَّاهِيَةُ), замони оянда (سَـ / سَوْفَ / لَنْ), феълҳои модалӣ (أُرِيدُ أَنْ / يَجِبُ أَنْ / أَسْتَطِيعُ أَنْ), ҷонишинҳои нисбӣ (الَّذِي / الَّتِي / الَّذِينَ) ва ҷамъбасти хатмии ҳар се замони Сатҳи 2.', 'published' FROM public.modules m JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

-- 3. Chapters (title, theme)
INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 1 · Шиносоӣ ва саломдиҳӣ', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 1 AND c.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Саломдиҳии исломӣ, шиносоӣ, номҳо ва нахустин муколамаҳо', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 1 AND c.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 2 · Кишварҳо, шаҳрҳо, забонҳо ва касбҳо', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 1 AND c.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Аслу насаб, халқҳо, забонҳо ва шуғлҳои мардум', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 1 AND c.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 3 · Синфхона, китобхона ва роҳи илм', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 1 AND c.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Ашёи синфхона, пешояндҳои макон ва таркиби изофӣ (ал-изофа)', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 1 AND c.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 4 · Хонаи мо ва осудагӣ', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 2 AND c.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Ҳуҷраҳои хона, ашёи рӯзгор, тартибу низом, манзара аз тиреза ва одоби исломии меҳмондорӣ', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 2 AND c.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 5 · Покизагӣ ва роҳ сӯи масҷид', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 2 AND c.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Покизагӣ, таҳорат, либоси тозаву озода, масҷиди маҳалла, панҷ намози фарзӣ ва вақтҳои шабонарӯз', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 2 AND c.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 6 · Шумориш аз 1 то 10, рӯзҳои ҳафта ва тартиб дар корҳо', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 2 AND c.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Шумораи дугона, шумориши миқдорӣ аз 1 то 10, рӯзҳои ҳафта, ҷадвали дарсҳо ва эҳтиёткории вақт', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 2 AND c.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 7 · Оила ва эҳтироми падару модар', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 3 AND c.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Падару модар, бародарон, хоҳарон, насли калонсол, силаи раҳм ва сухани нек ба бузургсолон', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 3 AND c.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 8 · Меҳмоннавозӣ ва таоми ҳалол', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 3 AND c.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Зиёфати меҳмон, инкори لَيْسَ, одоби набавии таомхӯрӣ ва муколамаи боадабона дар бозор', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 3 AND c.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 9 · Обу ҳаво, саломатӣ ва ҷамъбасти хатмии Сатҳи 1', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 3 AND c.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Фаслҳои сол ва табиат ҳамчун нишонаҳои Офаридгор, аёдати рафиқи бемор ва маҷмӯаи пурраи Сатҳи 1', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND m.number = 3 AND c.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 1 · Субҳи мусулмон ва нахустин феълҳо', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 1 AND c.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Шиносоӣ бо феъли замони ҳозира: шахси 1-ум, 2-юм ва 3-юми шумораи танҳо, пуркунандаи мустақим ва реҷаи субҳ', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 1 AND c.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 2 · Таҳсил, илм ва инкори феъл', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 1 AND c.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Феълҳои омӯзиш, ҷонишинҳои пайвасти пуркунанда, инкори لَا, идоракунии пешояндӣ ва пайвандаки لِأَنَّ', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 1 AND c.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 3 · Соатҳо, роҳ, шумораи ҷамъи феъл ва мақсадҳо', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 1 AND c.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Баёни вақт бо соатҳо, нақлиёт ва феълҳои ҳаракат, шумораи ҷамъи музореъ ва ҳиссачаи мақсади لِـ', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 1 AND c.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 4 · Рӯзи дирӯз ва замони гузашта (шумораи танҳо)', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 2 AND c.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Асоси феъли замони гузашта дар шахси 3-юм, 1-ум ва 2-юми шумораи танҳо ва ҳикоя дар бораи рӯзи гузашта', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 2 AND c.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 5 · Шумораи ҷамъ, инкори مَا ва феъли كَانَ', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 2 AND c.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Рӯйдодҳои муштарак дар гузашта (نَحْنُ / أَنْتُمْ / هُمْ), инкори гузашта бо مَا ва замони гузаштаи ҷумлаи исмӣ бо كَانَ', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 2 AND c.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 6 · Сафарҳо, пайвандакҳои замон ва дарсҳои сабр', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 2 AND c.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Ибораҳои замони гузашта, ҷумлаҳои мураккаб бо قَبْلَ أَنْ / بَعْدَ أَنْ, сафарҳо ва ҷамъбасти тамоми Модули 2.2', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 2 AND c.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 7 · Сиғаи амр ва наҳй', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 3 AND c.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Хоҳишҳо, маслиҳатҳо ва насиҳатҳо дар сиғаи амр (шумораи танҳо ва ҷамъ) ва шакли наҳй бо لَا النَّاهِيَةُ', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 3 AND c.number = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 8 · Замони оянда, инкори لَنْ ва нақшаҳо барои оянда', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 3 AND c.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Замони оянда (سَـ / سَوْفَ), инкори оянда (لَنْ), сохторҳои модалӣ (أُرِيدُ / يَجِبُ / أَسْتَطِيعُ أَنْ) ва мақсадҳои мусулмон', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 3 AND c.number = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'title', 'tg', 'Боби 9 · Ҷумлаҳои мураккаб ва ҷамъбасти хатмии Сатҳи 2', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 3 AND c.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'chapter', c.id::text, 'theme', 'tg', 'Ҷонишинҳои нисбӣ (الَّذِي / الَّتِي / الَّذِينَ), ҷумлаҳои шартӣ (إِذَا), низоми пурраи феълҳо ва натиҷаи хатмии Сатҳи 2', 'published' FROM public.chapters c JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND m.number = 3 AND c.number = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

-- 4. Lessons (title, summary)
INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 1 · Шиносоӣ дар маркази таълимӣ', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Саломдиҳии исломӣ, шиносоӣ, муаррифии худ ва ҷонишинҳои шахсии шумораи танҳо.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 2 · Номат чист ва аҳволат чӣ тавр аст?', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Шиносоии Ёсир бо ҳаммизаш Ториқ ва суҳбати Омина бо Марям пеш аз оғози дарс. Саволҳои مَا ва كَيْفَ, ҷонишинҳои пайвасти ـِي / ـكَ / ـكِ дар назди исм ва ҷавоби الْحَمْدُ لِلَّهِ.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 3 · Ин рафиқи ман аст', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ториқ донишҷӯи нав Ёсирро ба устоз Мансур муаррифӣ мекунад ва Омина Марямро бо устоза Салмо шинос месозад. Ҷонишинҳои ишоратии هٰذَا / هٰذِهِ, ҷонишинҳои шахси 3-юм هُوَ / هِيَ ва саволи مَنْ (кӣ?).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 5 · Ту аз куҷо ҳастӣ?', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 5
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Дар вақти танаффус донишҷӯён нақл мекунанд, ки аз кадом кишварҳо, шаҳрҳо ва деҳаҳо омадаанд. Саволи مِنْ أَيْنَ («аз куҷо?»), пешояндҳои مِنْ ва فِي ва шиносоии нахустин бо ҳолати ҷарр (ал-маҷрур).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 5
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 6 · Забонҳо, халқҳо ва саволи «ҳа / не» (هَلْ)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 6
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Суҳбат дар бораи забони модарӣ ва зебоии забони арабӣ. Сохтани сифатҳои нисбӣ бо пасванди ـِيٌّ / ـِيَّةٌ (ан-нисба) ва сохтани саволҳои умумӣ бо ҳиссачаи هَلْ ва ҷавобҳои نَعَمْ / لَا.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 6
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 7 · Кӣ бо чӣ машғул аст? Касбҳо ва хислатҳо', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 7
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ёсир, Ториқ, Омина ва Марям дар бораи касбҳои наздикони худ ва сифатҳои ахлоқӣ нақл мекунанд. Мувофиқати исм ва сифати аслӣ (ан-наъат).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 7
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 9 · Дар рӯи миз чӣ гузошта шудааст?', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 9
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ёсир, Ториқ, Марям ва устоза Салмо дар синфхонаи таълимӣ. Ашёи синфхона, саволи مَا هٰذَا / مَا هٰذِهِ ва фарқи муҳим байни «هٰذَا كِتَابٌ» (ин китоб аст) ва «هٰذَا الْكِتَابُ جَدِيدٌ» (ин китоб нав аст).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 9
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 10 · Дафтарам дар куҷост? Пешояндҳои макон', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 10
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ҷустуҷӯи луғат, қалам ва калид дар ҳуҷраи таълимӣ. Пешояндҳо ва зарфҳои макон عَلَى (дар болои), تَحْتَ (дар зери), أَمَامَ (дар пеши), خَلْفَ (дар пушти), بِجَانِبِ (дар паҳлӯи), калимаҳои هُنَا / هُنَاكَ ва тағйири тартиб «عَلَى الْمَكْتَبِ كِتَابٌ».', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 10
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 11 · Ин китоби кист? Таркиби ал-изофа', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 11
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Саёҳат дар китобхонаи маркази таълимӣ. Муҳимтарин сохтори забони арабӣ — муайянкунандаи номувофиқи ал-изофа («китоби шогирд» — كِتَابُ الطَّالِبِ, «дари масҷид» — بَابُ الْمَسْجِدِ) ва саволи لِمَنْ («аз они кист?»).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 11
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 13 · Ҳуҷраҳо ва сохти хона', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 13
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ториқ Ёсирро ба меҳмонӣ даъват карда, хонаашро нишон медиҳад ва Омина Марямро дар хонааш пешвоз мегирад. Сохторҳои моликият عِنْدِي («ман дорам») ва لِي («ба ман тааллуқ дорад / ман дорам»).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 13
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 14 · Чизҳои хона ва тартибу низом', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 14
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Омина ва Марям пеш аз омадани меҳмонон ҳуҷраро ба тартиб медароранд ва Ёсир ҳуҷраи дарсии худро мураттаб месозад. Мувофиқати пурраи сифат бо исми муайян ва фарқи он аз хабар.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 14
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 15 · Манзара аз тиреза: дур ва наздик', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 15
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Устоз Мансур ва Ёсир аз тиреза ба кӯча, боғ ва манораи баланди масҷид менигаранд ва устоза Салмову Марям мактаби наздик ва боғи дурро муқоиса мекунанд. Ҷонишинҳои ишоратии ашёи дур ذٰلِكَ (ҷ. мардона) ва تِلْكَ (ҷ. занона).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 15
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 18 · Роҳ сӯи масҷиди маҳалла', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 18
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ёсир ва Ториқ пеш аз азон ба масҷиди маҳалла мераванд ва ба имом салом медиҳанд, Омина ва Марям бошанд пас аз намоз ба толори занонаи масҷид барои ҳалқаи хониш мераванд. Пешоянди самт إِلَى ва калимаҳои замон قَبْلَ («пеш аз») ва بَعْدَ («пас аз»).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 18
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 21 · Шумораи дугона: «ду китоб, ду дарс»', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 21
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ёсир дар китобхона аз устоз Мансур ду ҷилди луғат ва ду дафтар мегирад, Омина ва Марям бошанд ду дарсро такрор мекунанд. Ифтихори хоси дастури арабӣ — шумораи дугона (الْمُثَنَّى) бо анҷомаи ـَانِ.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 21
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 22 · Шумориш аз 3 то 10 ва саволи «Чанд?» (كَمْ؟)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 22
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ториқ ва устоз Мансур китобҳои рӯи раф ва панҷ намози фарзиро мешуморанд, устоза Салмо ва Омина бошанд рӯзҳои ҳафта ва саҳифаҳои дарсро мешуморанд. Саволи миқдор كَمْ؟ ва қоидаи классикии ададҳо аз 3 то 10.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 22
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 23 · Рӯзҳои ҳафта ва ҷадвали таълимӣ', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 23
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ёсир ва Ториқ ҷадвали дарсҳои дастури забон, хониш ва хатнависиро мувофиқи рӯзҳои ҳафта месанҷанд ва Оминаву Марям рӯзи ҷумъа ва рӯзи истироҳатро муҳокима мекунанд. Номҳои ҳар ҳафт рӯзи ҳафта ва саволи مَتَى؟ («Кай?»).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 23
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 25 · Падару модар, бародарон ва хоҳарон', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 25
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ёсир ба хона ба падару модараш занг мезанад ва ба Ториқ дар бораи оилааш нақл мекунад, Омина бошад Марямро бо қиссаи бобо, бибӣ, бародар ва хоҳараш шинос мекунад. Ҷонишини пайвасти шахси 1-уми шумораи ҷамъ ـنَا («мо / аз они мо»).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 25
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 26 · Хешу табор ва шумораи ҷамъи одамон', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 26
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Омадани амак (бародари падар) ва тағо (бародари модар) ба хонаи Ториқ ва суҳбати устоза Салмо бо шогирддухтарон. Ҷонишинҳои шахсии шумораи ҷамъ نَحْنُ (мо), أَنْتُمْ (шумо), هُمْ (онҳо) ва шумораи ҷамъи солими ـُونَ ва ـَاتٌ.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 26
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 29 · Зиёфат барои меҳмони азиз', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 29
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ториқ Ёсирро бо хурмо, асал, нони тару тоза ва чойи гарм меҳмондорӣ мекунад, Омина бошад барои Марям ва устоза Салмо дастурхон меорояд. Инкори ҷумлаи исмӣ бо феъли ёвари لَيْسَ (ҷ. мардона) ва لَيْسَتْ (ҷ. занона).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 29
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 31 · Дар бозор барои маҳсулот: хушмуомилагӣ ва нархи ҳалол', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 31
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ёсир дар бозор аз фурӯшандаи боинсоф себ, равғани зайтун ва биринҷ мехарад, Марям бошад барои оила асал ва хурмо интихоб мекунад. Саволи нарх بِكَمْ؟, хоҳиши боадабона مِنْ فَضْلِكَ / مِنْ فَضْلِكِ ва миннатдорӣ جَزَاكَ اللَّهُ خَيْرًا.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 31
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 35 · Қиссаи бузурги ҷамъбастии Сатҳи 1: «Роҳи мо ба сӯи забони арабӣ»', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 35
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Қиссаи бузурги китобӣ аз 8 ҷумла (~125 калима), ки ҳар шаш қаҳрамони Arabic Room ва мавзӯъҳои ҳар се модули Сатҳи 1-ро муттаҳид месозад, бо иловаи нақшаи меъмории ҷамъбастии дастури забон пеш аз дарси хатмӣ.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 1 AND l.sort = 35
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 1 · Бедоршавии субҳ ва намози бомдод (أَـ / نَـ)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Нахустин феълҳои замони ҳозира дар шахси 1-ум: «ман бедор мешавам, таҳорат мекунам, намоз мехонам, мехонам» (пешванди أَـ) ва «мо» (пешванди نَـ).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 1
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 2 · Ту мехонӣ, ту менависӣ (تَـ / تَـ...ـينَ)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Тасрифи феъли замони ҳозира дар шахси 2-юм: муроҷиат ба мард (أَنْتَ تَكْتُبُ) ва ба зан (أَنْتِ تَكْتُبِينَ).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 2
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 3 · Ӯ (мард) кор мекунад, ӯ (зан) меомӯзад (يَـ / تَـ) ва ҳолати насб', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Шахси 3-юми феъли замони ҳозира (هُوَ يَـ / هِيَ تَـ), пуркунандаи мустақим (الْمَفْعُولُ بِهِ) бо фатҳа ва ояти тиловати субҳгоҳии Қуръон (17:78).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 3
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 4 · Хониш: Субҳ дар хонаи Ёсир ва Омина', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 4
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Матни китобии пайваста барои ҳар 6 шакли замони ҳозираи танҳо ва ҷамъ (أَنَا / نَحْنُ / أَنْتَ / أَنْتِ / هُوَ / هِيَ) + ҳадиси саҳеҳ дар бораи намоз дар вақташ.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 4
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 5 · Дар дарси забони арабӣ (أَفْهَمُهُ / أَسْمَعُهَا)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 5
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Феълҳои омӯзиш (фаҳмидан, шунидан, пурсидан, аз ёд кардан, сухан гуфтан) ва пайвастани ҷонишинҳои ـهُ / ـهَا ба феъл.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 5
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 6 · Инкори феъл бо «لَا» ва фарқи он аз «لَيْسَ»', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 6
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Инкори феъли замони ҳозира бо ҳиссачаи لَا (لَا أَتَأَخَّرُ, لَا يَغِيبُ, لَا أَنْسَى) ва фарқи дақиқ байни لَا ва لَيْسَ.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 6
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 7 · Дар китобхона: «لِمَاذَا؟ / لِأَنَّ» ва феълҳо бо пешояндҳо', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 7
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Феълҳои бо пешоянд идорашаванда (أَبْحَثُ عَنْ, أَسْتَمِعُ إِلَى, أُفَكِّرُ فِي), саволи لِمَاذَا؟ ва ҷавоби لِأَنَّ («зеро / барои он ки») + ҳадиси Саҳеҳи Муслим № 2699.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 7
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 8 · Хониш: Роҳ ба сӯи илми нофеъ', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 8
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ҳикояи китобии пайваста дар бораи кӯшиши Ториқ ва Марям дар омӯзиши забон, таҳкими инкори لَا ва ояти сураи «Аз-Зумар» (39:9).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 8
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 9 · Соат чанд аст? (كَمِ السَّاعَةُ؟)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 9
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Чӣ гуна ба арабӣ вақти дақиқро пурсидан ва гуфтан: соатҳои тартибӣ (الْوَاحِدَةُ ... الثَّانِيَةَ عَشْرَةَ), ним (النِّصْفُ), чоряк (الرُّبْعُ), «кам» (إِلَّا).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 9
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 10 · Роҳ ба марказ ва нақлиёт', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 10
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Феълҳои ҳаракат (савори нақлиёт шудан / рафтан أَرْكَبُ, пиёда рафтан أَمْشِي, расидан أَصِلُ, баргаштан أَرْجِعُ, интизор шудан أَنْتَظِرُ) ва луғати роҳ.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 10
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 11 · Шумораи ҷамъи феъл (يَـ...ُونَ / تَـ...ُونَ) ва мақсади «لِـ»', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 11
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Тасрифи феъл дар шумораи ҷамъ (أَنْتُمْ تَدْرُسُونَ, هُمْ يَعْمَلُونَ), ҳиссачаи мақсади لِـ бо фатҳа (لِأُصَلِّيَ, لِنَفْهَمَ) ва сураи «Ал-Аср» (103:1–3).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 11
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 12 · Ҷамъбасти Модули 2.1: Як рӯзи мубораки донишҷӯ', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 12
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Матни китобии пайвастаи ҷамъбастӣ барои тамоми Модули 2.1 (ҳамаи шаклҳои феъли замони ҳозира, соатҳо, нақлиёт, инкори لَا, пешояндҳо ва мақсадҳо) + ҳадис дар бораи устуворӣ дар корҳои нек.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 12
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 13 · Рӯзи дирӯз: шахси 3-юми замони гузашта (فَعَلَ / فَعَلَتْ)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 13
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Шиносоӣ бо феъли замони гузаштаи арабӣ (الْفِعْلُ الْمَاضِي): шакли асосии ҷинси мардона «ӯ кард» (ذَهَبَ، قَرَأَ، كَتَبَ) ва ҷинси занона «ӯ кард» бо анҷомаи ـتْ (ذَهَبَتْ، قَرَأَتْ).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 13
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 14 · Замони гузашта: «ман» (ـتُ), «ту м.» (ـتَ), «ту з.» (ـتِ)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 14
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Анҷомаҳои шахсии феъли замони гузашта дар шахси 1-ум ва 2-юми шумораи танҳо: сукун дар ҳарфи охири реша + ـتُ (ман), ـتَ (ту м.), ـتِ (ту з.).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 14
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 15 · Шукр ба Аллоҳ ва феълҳои эҳсосот (شَكَرَ، فَرِحَ، وَجَدَ)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 15
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Феълҳои шукргузорӣ ва эҳсосот дар замони гузашта (شَكَرَ، فَرِحَ، أَعْطَى، وَجَدَ), пуркунандаи мустақим бо ҷонишини пайваст (شَكَرْتُهُ) ва ояти сураи «Иброҳим» (14:7).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 15
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 16 · Хониш: «Шоми тиловати Қуръон дар хонаи бобо»', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 16
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ҳикояи китобии пайваста дар замони гузашта бо ҷамъбасти ҳамаи шаклҳои шумораи танҳо (هُوَ / هِيَ / أَنَا / أَنْتَ / أَنْتِ) ва ҳадиси саҳеҳ аз «Саҳеҳ»-и ал-Бухорӣ № 5027.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 16
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 17 · Шумораи ҷамъи замони гузашта: نَحْنُ (ـنَا), أَنْتُمْ (ـتُمْ), هُمْ (ـُوا)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 17
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Тасрифи феъли замони гузашта дар шумораи ҷамъ: «мо» (ـنَا), «шумо» (ـتُمْ) ва «онҳо» (ـُوا бо алифи ҷудокунандаи беталаффуз).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 17
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 18 · Инкори замони гузашта бо مَا (مَا ذَهَبْتُ / مَا نَسِينَا)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 18
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Чӣ гуна гуфтани «ман нарафтам, мо фаромӯш накардем, ӯ дер намонд» бо ҳиссачаи مَا ва муқоисаи дақиқи се инкори забони арабӣ: لَيْسَ (исм), لَا (ҳозира), مَا (гузашта).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 18
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 19 · Феъли ёвари كَانَ / كَانَتْ / كُنْتُ ва нияти холисона', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 19
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Чӣ гуна гузаронидани ҷумлаи исмӣ ба замони гузашта бо كَانَ (хабар бо фатҳа: كَانَ الْيَوْمُ جَمِيلًا) ва ҳадиси бузург «Ҳамоно амалҳо ба ниятҳо вобастаанд» (ал-Бухорӣ № 1).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 19
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 20 · Хониш: «Фурӯтанӣ ҳангоми пирӯзӣ ва сураи Ан-Наср»', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 20
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Матни китобӣ дар мавзӯи шукргузорӣ, тавба ва фурӯтанӣ ҳангоми муваффақият бо таҳкими шумораи ҷамъи замони гузашта, مَا ва كَانَ ва сураи пурраи «Ан-Наср» (110:1–3).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 20
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 21 · Ибораҳои замони гузашта: ҳафтаи гузашта, як моҳ пеш', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 21
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Нишонаҳои дақиқи вақт дар гузашта (الْأُسْبُوعَ الْمَاضِيَ، الشَّهْرَ الْمَاضِيَ، قَبْلَ يَوْمَيْنِ، السَّنَةَ الْمَاضِيَةَ) ва луғати сафарҳо (سَافَرَ، وَصَلَ، مَطَارٌ).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 21
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 22 · Пайвандакҳои пайдарпайӣ: قَبْلَ أَنْ (пеш аз он ки) ва بَعْدَ أَنْ (пас аз он ки)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 22
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Сохтани ҷумлаҳои мураккаб дар бораи пайдарпайии амалҳо: قَبْلَ أَنْ + феъли замони ҳозира бо фатҳа (قَبْلَ أَنْ أُسَافِرَ) ва بَعْدَ أَنْ + феъли замони гузашта (بَعْدَ أَنْ وَصَلْنَا).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 22
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 23 · Шиносоӣ бо бародарон аз кишварҳои гуногун ва сураи «Ал-Ҳуҷурот» (49:13)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 23
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Феълҳои амали мутақобила ба «мо» ва «онҳо» (تَعَارَفْنَا، تَحَدَّثْنَا، الْتَقَيْنَا), ҳикоя дар бораи шиносоӣ бо шогирдон аз кишварҳои гуногун ва ояти 49:13 дар бораи тақво.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 23
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 24 · Хониш: «Сафари хотирмон ва ҳолати аҷиби мӯъмин»', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 24
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Ҳикояи китобии ҷамъбастии Модули 2.2, ки ҳамаи шаклҳои замони гузашта, مَا, كَانَ, قَبْلَ أَنْ / بَعْدَ أَنْ ва ҳадиси саҳеҳро аз «Саҳеҳ»-и Муслим № 2999 муттаҳид мекунад.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 24
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 25 · Сиғаи амр (шумораи танҳо): бихон, бинавис, гӯш кун', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 25
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Сохтани сиғаи амр (فِعْلُ الْأَمْرِ) аз феъли замони ҳозира барои мард (сукун: اكْتُبْ) ва зан (ـِي: اكْتُبِي).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 25
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 26 · Сиғаи амр дар шумораи ҷамъ (ـُوا) ва хоҳишҳои боадабона', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 26
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Муроҷиат ба гурӯҳ (أَنْتُمْ → анҷомаи ـُوا: اجْلِسُوا، اكْتُبُوا، تَعَاوَنُوا) ва ибораҳои нарми хоҳиш (مِنْ فَضْلِكَ / تَفَضَّلُوا).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 26
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 27 · Наҳй (لَا النَّاهِيَةُ): «Хашмгин машав, дер мамон, фаромӯш макун»', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 27
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Шакли кӯтоҳшудаи феъл пас аз ҳиссачаи наҳйи لَا (сукун: لَا تَغْضَبْ، афтидани ن: لَا تَغْضَبِي / لَا تَغْضَبُوا) ва ҳадиси машҳури ал-Бухорӣ № 6116.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 27
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 28 · Хониш: «Нахустин калимаи Ваҳй — Бихон!»', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 28
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Матни китобӣ дар бораи фазилати хониш, қалам ва илм бо таҳкими сиғаи амр ва панҷ ояти нахустини сураи «Ал-Алақ» (96:1–5).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 28
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 29 · Замони оянда: пешванди سَـ ва ҳиссачаи سَوْفَ', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 29
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Осонтарин роҳ дар забони арабӣ барои сохтани замони оянда: пешванди سَـ (ояндаи наздик) ва ҳиссачаи سَوْفَ (ояндаи дур) пеш аз феъли замони ҳозира + ибораҳои غَدًا / الْأُسْبُوعَ الْقَادِمَ.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 29
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 30 · Инкори замони оянда бо ҳиссачаи لَنْ (ҳолати насби феъл)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 30
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Инкори қатъӣ дар оянда бо ҳиссачаи لَنْ + фатҳа дар охири феъл (لَنْ أَتَأَخَّرَ) ва ҷадвали пурраи ҳар 4 инкори забони арабӣ (لَيْسَ / لَا / مَا / لَنْ).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 30
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 31 · Феълҳои модалӣ: мехоҳам (أُرِيدُ أَنْ), бояд (يَجِبُ أَنْ), метавонам (أَسْتَطِيعُ أَنْ)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 31
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Се сохтори модалии зарурӣ дар нутқ (أُرِيدُ أَنْ / يَجِبُ أَنْ / أَسْتَطِيعُ أَنْ + феъл бо фатҳа) ва оятҳои умед аз сураи «Аз-Зуҳо» (93:4–5).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 31
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 32 · Хониш: «Ба сӯи чизи судманд бикӯш ва аз Аллоҳ мадад талаб»', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 32
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Матни китобӣ дар бораи гузоштани мақсадҳо, таваккул бар Аллоҳ ва мубориза бо дилмондагӣ бо таҳкими سَـ / سَوْفَ / لَنْ / أُرِيدُ أَنْ ва ҳадиси Саҳеҳи Муслим № 2664.', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 32
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 33 · Ҷонишинҳои нисбӣ: الَّذِي (ки / он ки — м.), الَّتِي (ки / он ки — з.), الَّذِينَ (ононе ки)', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 33
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Сохтани муайянкунандаҳои муфассал бо الَّذِي (ҷ. мардона, танҳо), الَّتِي (ҷ. занона, танҳо ва ҷамъи беҷонҳо) ва الَّذِينَ (ҷамъи одамон).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 33
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 34 · Ҷумлаҳои шартӣ бо إِذَا («агар / вақте ки») ва пайвандакҳои لِذٰلِكَ / لٰكِنَّ', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 34
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Сохтани ибораҳои шартӣ бо إِذَا + замони гузашта (бо маънои оянда/қоидаи умумӣ) ва пайвандакҳои мантиқии нутқ: لٰكِنَّ (аммо), لِذٰلِكَ (бинобар ин), عِنْدَمَا (ҳангоме ки).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 34
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 35 · Низоми ягонаи феъли арабӣ (الْمَاضِي · الْمُضَارِعُ · الْأَمْرُ) ва ояти 29:69', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 35
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Машқи ҷамъбастии гузариш байни замони гузашта, ҳозира, оянда ва сиғаи амр дар муколамаи зинда + ояти сураи «Ал-Анкабут» (29:69).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 35
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'title', 'tg', 'Дарси 36 · Хониш: «Номаи хатмкунандаи Сатҳи 2 ва роҳ ба сӯи фаҳми дин»', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 36
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'lesson', l.id::text, 'summary', 'tg', 'Матни хатмии тантанавии Сатҳи 2, ки тамоми дастури Модулҳои 2.1–2.3-ро муттаҳид месозад, ва ҳадиси саҳеҳ «Ба ҳар кӣ Аллоҳ хайр бихоҳад, ба ӯ фаҳми динро ато мекунад» (ал-Бухорӣ № 71).', 'published' FROM public.lessons l JOIN public.chapters c ON c.id = l.chapter_id JOIN public.modules m ON m.id = c.module_id JOIN public.levels lv ON lv.id = m.level_id WHERE lv.number = 2 AND l.sort = 36
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

-- 5. Words (text)
INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'устувор гашт, пойдор монд', 'published' FROM public.words WHERE ar_vocalized = 'ثَبَتَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дар', 'published' FROM public.words WHERE ar_vocalized = 'بابٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'падар', 'published' FROM public.words WHERE ar_vocalized = 'أَبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тавба кард, бозгашт', 'published' FROM public.words WHERE ar_vocalized = 'تابَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'Ассалому алайкум (саломи исломӣ)', 'published' FROM public.words WHERE ar_vocalized = 'السَّلامُ عَلَيْكُمْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'Ва алайкумуссалом (ҷавоб ба салом)', 'published' FROM public.words WHERE ar_vocalized = 'وَعَلَيْكُمُ السَّلامُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'Хуш омадӣ!', 'published' FROM public.words WHERE ar_vocalized = 'أَهْلًا بِكَ / بِكِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'Хуш омадед! / Салом!', 'published' FROM public.words WHERE ar_vocalized = 'مَرْحَبًا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман', 'published' FROM public.words WHERE ar_vocalized = 'أَنا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ту (ба мард)', 'published' FROM public.words WHERE ar_vocalized = 'أَنْتَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ту (ба зан)', 'published' FROM public.words WHERE ar_vocalized = 'أَنْتِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шогирд, донишҷӯ', 'published' FROM public.words WHERE ar_vocalized = 'طالِبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шогирддухтар, донишҷӯдухтар', 'published' FROM public.words WHERE ar_vocalized = 'طالِبَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'муаллим, омӯзгор', 'published' FROM public.words WHERE ar_vocalized = 'مُعَلِّمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'муаллима, омӯзгорзан', 'published' FROM public.words WHERE ar_vocalized = 'مُعَلِّمَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'нав', 'published' FROM public.words WHERE ar_vocalized = 'جَديدٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дарс', 'published' FROM public.words WHERE ar_vocalized = 'دَرْسٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'марҳамат, бифармо / биё!', 'published' FROM public.words WHERE ar_vocalized = 'تَفَضَّلْ / تَفَضَّلي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ном, унвон; исм', 'published' FROM public.words WHERE ar_vocalized = 'اِسْمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳол, аҳвол, вазъият', 'published' FROM public.words WHERE ar_vocalized = 'حَالٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'чӣ тавр? чӣ гуна?', 'published' FROM public.words WHERE ar_vocalized = 'كَيْفَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'на (пеш аз феъли замони гузашта)', 'published' FROM public.words WHERE ar_vocalized = 'مَا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хуб, дар хайр, сиҳату саломат', 'published' FROM public.words WHERE ar_vocalized = 'بِخَيْرٍ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'Алҳамдулиллоҳ (ҳамду сано бар Аллоҳ)', 'published' FROM public.words WHERE ar_vocalized = 'الْحَمْدُ لِلَّهِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'аз шиносоӣ шодам (ҳарф. «шарафёб гаштам»)', 'published' FROM public.words WHERE ar_vocalized = 'تَشَرَّفْتُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ташаккур, сипосгузорам', 'published' FROM public.words WHERE ar_vocalized = 'شُكْرًا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'эй! (ҳиссачаи нидо ва муроҷиат)', 'published' FROM public.words WHERE ar_vocalized = 'يَا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ин (ҷинси мардона)', 'published' FROM public.words WHERE ar_vocalized = 'هٰذَا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ин (ҷинси занона)', 'published' FROM public.words WHERE ar_vocalized = 'هٰذِهِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ (мард)', 'published' FROM public.words WHERE ar_vocalized = 'هُوَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ (зан)', 'published' FROM public.words WHERE ar_vocalized = 'هِيَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'кӣ? (барои одамон)', 'published' FROM public.words WHERE ar_vocalized = 'مَنْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дӯст, рафиқ', 'published' FROM public.words WHERE ar_vocalized = 'صَدِيقٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дугона, дӯст (зан)', 'published' FROM public.words WHERE ar_vocalized = 'صَدِيقَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳамкурс, ҳамкор, рафиқ', 'published' FROM public.words WHERE ar_vocalized = 'زَمِيلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳамкурс, ҳамкор (ҷ. занона)', 'published' FROM public.words WHERE ar_vocalized = 'زَمِيلَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'устоз, омӯзгор, профессор', 'published' FROM public.words WHERE ar_vocalized = 'أُسْتَاذٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'калима; сухан', 'published' FROM public.words WHERE ar_vocalized = 'كَلِمَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'нек, пок, хуб', 'published' FROM public.words WHERE ar_vocalized = 'طَيِّبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'садақа, хайру эҳсон', 'published' FROM public.words WHERE ar_vocalized = 'صَدَقَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'субҳ, пагоҳӣ', 'published' FROM public.words WHERE ar_vocalized = 'صَبَاحٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'марказ (таълимӣ, илмӣ)', 'published' FROM public.words WHERE ar_vocalized = 'مَرْكَزٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'синфхона, аудитория; боб, фасл', 'published' FROM public.words WHERE ar_vocalized = 'فَصْلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бародар', 'published' FROM public.words WHERE ar_vocalized = 'أَخٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хоҳар', 'published' FROM public.words WHERE ar_vocalized = 'أُخْتٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дар куҷо? ба куҷо?', 'published' FROM public.words WHERE ar_vocalized = 'أَيْنَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'аз', 'published' FROM public.words WHERE ar_vocalized = 'مِنْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дар, дар дохили', 'published' FROM public.words WHERE ar_vocalized = 'فِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'кишвар, диёр, шаҳр', 'published' FROM public.words WHERE ar_vocalized = 'بَلَدٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шаҳр', 'published' FROM public.words WHERE ar_vocalized = 'مَدِينَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'деҳа, қишлоқ', 'published' FROM public.words WHERE ar_vocalized = 'قَرْيَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ватан, меҳан', 'published' FROM public.words WHERE ar_vocalized = 'وَطَنٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шарқ', 'published' FROM public.words WHERE ar_vocalized = 'شَرْقٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ғарб', 'published' FROM public.words WHERE ar_vocalized = 'غَرْبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'оё? (ҳиссачаи саволи умумии «ҳа/не»)', 'published' FROM public.words WHERE ar_vocalized = 'هَلْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳа, бале', 'published' FROM public.words WHERE ar_vocalized = 'نَعَمْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'на (инкори феъли замони ҳозира)', 'published' FROM public.words WHERE ar_vocalized = 'لَا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'забон (нутқ)', 'published' FROM public.words WHERE ar_vocalized = 'لُغَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'арабӣ; араб', 'published' FROM public.words WHERE ar_vocalized = 'عَرَبِيٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'русӣ; шаҳрванди Русия', 'published' FROM public.words WHERE ar_vocalized = 'رُوسِيٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'осон, сода', 'published' FROM public.words WHERE ar_vocalized = 'سَهْلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'зебо, хушрӯ', 'published' FROM public.words WHERE ar_vocalized = 'جَمِيلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳоло, акнун', 'published' FROM public.words WHERE ar_vocalized = 'الْآنَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'табиб, духтур', 'published' FROM public.words WHERE ar_vocalized = 'طَبِيبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'муҳандис', 'published' FROM public.words WHERE ar_vocalized = 'مُهَنْدِسٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тоҷир, савдогар, соҳибкор', 'published' FROM public.words WHERE ar_vocalized = 'تَاجِرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'нависанда, котиб', 'published' FROM public.words WHERE ar_vocalized = 'كَاتِبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'коргар, меҳнаткаш', 'published' FROM public.words WHERE ar_vocalized = 'عَامِلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'моҳир, устод, бомаҳорат', 'published' FROM public.words WHERE ar_vocalized = 'مَاهِرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'кӯшо, пуркору боғайрат', 'published' FROM public.words WHERE ar_vocalized = 'مُجْتَهِدٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'амин, боинсоф, боэътимод', 'published' FROM public.words WHERE ar_vocalized = 'أَمِينٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ростгӯ, содиқ, самимӣ', 'published' FROM public.words WHERE ar_vocalized = 'صَادِقٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шиносоии мутақобила, ҳамдигарро шинохтан', 'published' FROM public.words WHERE ar_vocalized = 'تَعَارُفٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мардум, одамон, башарият', 'published' FROM public.words WHERE ar_vocalized = 'النَّاسُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'халқ, миллат', 'published' FROM public.words WHERE ar_vocalized = 'شَعْبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'карим, саховатманд, бузургвор', 'published' FROM public.words WHERE ar_vocalized = 'كَرِيمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тақво, парҳезгорӣ', 'published' FROM public.words WHERE ar_vocalized = 'تَقْوَى'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'Ҳамадон, Доно', 'published' FROM public.words WHERE ar_vocalized = 'عَلِيمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'Аз ҳама хабардор, Огоҳ ба нозукиҳо', 'published' FROM public.words WHERE ar_vocalized = 'خَبِيرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дафтар', 'published' FROM public.words WHERE ar_vocalized = 'دَفْتَرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'варақи коғаз, саҳифа', 'published' FROM public.words WHERE ar_vocalized = 'وَرَقَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҷузвдон, сумка, ҷомадон', 'published' FROM public.words WHERE ar_vocalized = 'حَقِيبَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мизи корӣ, парта; идора', 'published' FROM public.words WHERE ar_vocalized = 'مَكْتَبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'курсӣ, стул', 'published' FROM public.words WHERE ar_vocalized = 'كُرْسِيٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тахтаи синф', 'published' FROM public.words WHERE ar_vocalized = 'سَبُّورَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тиреза', 'published' FROM public.words WHERE ar_vocalized = 'نَافِذَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'кушода, боз', 'published' FROM public.words WHERE ar_vocalized = 'مَفْتُوحٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'пӯшида, баста', 'published' FROM public.words WHERE ar_vocalized = 'مُغْلَقٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дар болои, бар рӯи', 'published' FROM public.words WHERE ar_vocalized = 'عَلَى'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дар зери', 'published' FROM public.words WHERE ar_vocalized = 'تَحْتَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дар пеши, дар рӯбарӯи', 'published' FROM public.words WHERE ar_vocalized = 'أَمَامَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дар пушти, дар ақиби', 'published' FROM public.words WHERE ar_vocalized = 'خَلْفَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дар паҳлӯи, дар наздикии', 'published' FROM public.words WHERE ar_vocalized = 'بِجَانِبِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ин ҷо', 'published' FROM public.words WHERE ar_vocalized = 'هُنَا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'он ҷо; вуҷуд дорад', 'published' FROM public.words WHERE ar_vocalized = 'هُنَاكَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'луғат, фарҳанг', 'published' FROM public.words WHERE ar_vocalized = 'مُعْجَمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'калид', 'published' FROM public.words WHERE ar_vocalized = 'مِفْتَاحٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'наздик / дур', 'published' FROM public.words WHERE ar_vocalized = 'قَرِيبٌ / بَعِيدٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'китобхона; мағозаи китоб', 'published' FROM public.words WHERE ar_vocalized = 'مَكْتَبَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'толор, аудиторияи васеъ', 'published' FROM public.words WHERE ar_vocalized = 'قَاعَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'савол, пурсиш', 'published' FROM public.words WHERE ar_vocalized = 'سُؤَالٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҷавоб, посух', 'published' FROM public.words WHERE ar_vocalized = 'جَوَابٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'саҳифа', 'published' FROM public.words WHERE ar_vocalized = 'صَفْحَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'равшан, фаҳмо', 'published' FROM public.words WHERE ar_vocalized = 'وَاضِحٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'муҳим', 'published' FROM public.words WHERE ar_vocalized = 'مُهِمٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'аз они кист? ба кӣ тааллуқ дорад?', 'published' FROM public.words WHERE ar_vocalized = 'لِمَنْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'Қуръон (Китоби Муқаддас)', 'published' FROM public.words WHERE ar_vocalized = 'الْقُرْآنُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'Парвардигор, Молик ва Тарбиякунанда', 'published' FROM public.words WHERE ar_vocalized = 'رَبٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ба ман биафзой, зиёд гардон!', 'published' FROM public.words WHERE ar_vocalized = 'زِدْنِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'омӯхт / ёд гирифт', 'published' FROM public.words WHERE ar_vocalized = 'تَعَلَّمَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хайр, некӣ; беҳтар', 'published' FROM public.words WHERE ar_vocalized = 'خَيْرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'нофеъ, судманд, муфид', 'published' FROM public.words WHERE ar_vocalized = 'نَافِعٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳақ, ҳақиқат, ростӣ', 'published' FROM public.words WHERE ar_vocalized = 'الْحَقُّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хона, манзил', 'published' FROM public.words WHERE ar_vocalized = 'بَيْتٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хона (квартира)', 'published' FROM public.words WHERE ar_vocalized = 'شَقَّةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳуҷра, утоқ', 'published' FROM public.words WHERE ar_vocalized = 'غُرْفَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ошхона', 'published' FROM public.words WHERE ar_vocalized = 'مَطْبَخٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳавлӣ, саҳни хона', 'published' FROM public.words WHERE ar_vocalized = 'فِنَاءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'зинапоя, нардбон', 'published' FROM public.words WHERE ar_vocalized = 'سُلَّمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ошёна', 'published' FROM public.words WHERE ar_vocalized = 'طَابِقٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'васеъ, фарох', 'published' FROM public.words WHERE ar_vocalized = 'وَاسِعٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'танг', 'published' FROM public.words WHERE ar_vocalized = 'ضَيِّقٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ором, сокит', 'published' FROM public.words WHERE ar_vocalized = 'هَادِئٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'назди, пеши (бо ҷонишинҳо: «дорад»)', 'published' FROM public.words WHERE ar_vocalized = 'عِنْدَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'кат, бистар', 'published' FROM public.words WHERE ar_vocalized = 'سَرِيرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҷевон, шкаф', 'published' FROM public.words WHERE ar_vocalized = 'خِزَانَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дастурхон, мизи таом', 'published' FROM public.words WHERE ar_vocalized = 'مَائِدَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'чароғ, лампа', 'published' FROM public.words WHERE ar_vocalized = 'مِصْبَاحٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'қолин; ҷойнамоз', 'published' FROM public.words WHERE ar_vocalized = 'سَجَّادَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'оина', 'published' FROM public.words WHERE ar_vocalized = 'مِرْآةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'соат', 'published' FROM public.words WHERE ar_vocalized = 'سَاعَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тоза, покиза', 'published' FROM public.words WHERE ar_vocalized = 'نَظِيفٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мураттаб, ба тартиб даровардашуда', 'published' FROM public.words WHERE ar_vocalized = 'مُرَتَّبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'қадимӣ, кӯҳна', 'published' FROM public.words WHERE ar_vocalized = 'قَدِيمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'он (ҷ. мардона, барои ашёи дур)', 'published' FROM public.words WHERE ar_vocalized = 'ذٰلِكَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'он (ҷ. занона, барои ашёи дур)', 'published' FROM public.words WHERE ar_vocalized = 'تِلْكَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'кӯча, хиёбон', 'published' FROM public.words WHERE ar_vocalized = 'شَارِعٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'боғ, гулгашт', 'published' FROM public.words WHERE ar_vocalized = 'حَدِيقَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дарахт', 'published' FROM public.words WHERE ar_vocalized = 'شَجَرَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мактаб', 'published' FROM public.words WHERE ar_vocalized = 'مَدْرَسَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'манора', 'published' FROM public.words WHERE ar_vocalized = 'مِئْذَنَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дароз; баланд (дар бораи қад, дарахт)', 'published' FROM public.words WHERE ar_vocalized = 'طَوِيلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'кӯтоҳ; пастқад', 'published' FROM public.words WHERE ar_vocalized = 'قَصِيرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'баланд, муртафеъ (дар бораи бино, манора, кӯҳ)', 'published' FROM public.words WHERE ar_vocalized = 'عَالٍ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'меҳмон', 'published' FROM public.words WHERE ar_vocalized = 'ضَيْفٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳамсоя', 'published' FROM public.words WHERE ar_vocalized = 'جَارٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'аҳл, оила, аҳли хонадон', 'published' FROM public.words WHERE ar_vocalized = 'أَهْلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'иҷозат пурсидан (барои ворид шудан)', 'published' FROM public.words WHERE ar_vocalized = 'اِسْتِئْذَانٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'маскан, манзил, оромиш ва осудагӣ', 'published' FROM public.words WHERE ar_vocalized = 'سَكَنٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'муборак, бобаракат', 'published' FROM public.words WHERE ar_vocalized = 'مُبَارَكٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'роҳат, мувофиқ, осуда', 'published' FROM public.words WHERE ar_vocalized = 'مُرِيحٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'одоб, хушрафторӣ, адаб', 'published' FROM public.words WHERE ar_vocalized = 'أَدَبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'об', 'published' FROM public.words WHERE ar_vocalized = 'مَاءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'таҳорат, покӣ, покизагӣ', 'published' FROM public.words WHERE ar_vocalized = 'طَهَارَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'таҳорати хурд (вузӯ)', 'published' FROM public.words WHERE ar_vocalized = 'وُضُوءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'либос, ҷома, куртаи дароз', 'published' FROM public.words WHERE ar_vocalized = 'ثَوْبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'курта', 'published' FROM public.words WHERE ar_vocalized = 'قَمِيصٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'сачоқ, дастпоккун', 'published' FROM public.words WHERE ar_vocalized = 'مِنْشَفَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'пок (аз ҷумла тибқи шариат пок)', 'published' FROM public.words WHERE ar_vocalized = 'طَاهِرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хунук, сард', 'published' FROM public.words WHERE ar_vocalized = 'بَارِدٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'гарм, тафсон', 'published' FROM public.words WHERE ar_vocalized = 'حَارٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'сафед', 'published' FROM public.words WHERE ar_vocalized = 'أَبْيَضُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'масҷид', 'published' FROM public.words WHERE ar_vocalized = 'مَسْجِدٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'азон (даъват ба намоз)', 'published' FROM public.words WHERE ar_vocalized = 'أَذَانٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'намоз', 'published' FROM public.words WHERE ar_vocalized = 'صَلَاةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'имом (пешнамоз)', 'published' FROM public.words WHERE ar_vocalized = 'إِمَامٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'саф, қатор (намозгузорон ё шогирдон)', 'published' FROM public.words WHERE ar_vocalized = 'صَفٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'меҳроб (ҷои имом дар масҷид, ки самти қибларо нишон медиҳад)', 'published' FROM public.words WHERE ar_vocalized = 'مِحْرَابٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'қибла (самти Каъба дар Макка)', 'published' FROM public.words WHERE ar_vocalized = 'قِبْلَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ба, ба сӯи, то', 'published' FROM public.words WHERE ar_vocalized = 'إِلَى'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'пеш аз, қабл аз (аз рӯи замон)', 'published' FROM public.words WHERE ar_vocalized = 'قَبْلَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'пас аз, баъд аз (аз рӯи замон)', 'published' FROM public.words WHERE ar_vocalized = 'بَعْدَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'субҳ, сапедадам; намози бомдод', 'published' FROM public.words WHERE ar_vocalized = 'فَجْرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'пешин; намози пешин', 'published' FROM public.words WHERE ar_vocalized = 'ظُهْرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'вақти аср; намози аср', 'published' FROM public.words WHERE ar_vocalized = 'عَصْرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ғуруб (ғарб); намози шом', 'published' FROM public.words WHERE ar_vocalized = 'مَغْرِبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шаб; намози хуфтан', 'published' FROM public.words WHERE ar_vocalized = 'عِشَاءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бегоҳ, шом', 'published' FROM public.words WHERE ar_vocalized = 'مَسَاءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'рӯз, шабонарӯз', 'published' FROM public.words WHERE ar_vocalized = 'يَوْمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шаб', 'published' FROM public.words WHERE ar_vocalized = 'لَيْلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'вақт, муҳлати муайян', 'published' FROM public.words WHERE ar_vocalized = 'وَقْتٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'маҳалла, гузар', 'published' FROM public.words WHERE ar_vocalized = 'حَيٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'раҳмат, меҳрубонӣ', 'published' FROM public.words WHERE ar_vocalized = 'رَحْمَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'фазл, бахшиш, фазилат', 'published' FROM public.words WHERE ar_vocalized = 'فَضْلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хутба (мавъиза)', 'published' FROM public.words WHERE ar_vocalized = 'خُطْبَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'минбар (ҷои баромади имом дар масҷид)', 'published' FROM public.words WHERE ar_vocalized = 'مِنْبَرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'барвақт; пешакӣ оянда', 'published' FROM public.words WHERE ar_vocalized = 'مُبَكِّرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ворид шуд, даромад', 'published' FROM public.words WHERE ar_vocalized = 'دَخَلَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хориҷ шуд, баромад', 'published' FROM public.words WHERE ar_vocalized = 'خَرَجَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'як, ягона', 'published' FROM public.words WHERE ar_vocalized = 'وَاحِدٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ду', 'published' FROM public.words WHERE ar_vocalized = 'اِثْنَانِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бор, маротиба', 'published' FROM public.words WHERE ar_vocalized = 'مَرَّةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҷузъ, қисм, ҷилд (1/30 қисми Қуръон)', 'published' FROM public.words WHERE ar_vocalized = 'جُزْءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мисол, намуна', 'published' FROM public.words WHERE ar_vocalized = 'مِثَالٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'сатр, хат', 'published' FROM public.words WHERE ar_vocalized = 'سَطْرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ракаат (як бахши намоз)', 'published' FROM public.words WHERE ar_vocalized = 'رَكْعَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'фақат, танҳо', 'published' FROM public.words WHERE ar_vocalized = 'فَقَطْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'чанд? чӣ қадар?', 'published' FROM public.words WHERE ar_vocalized = 'كَمْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'се (٣)', 'published' FROM public.words WHERE ar_vocalized = 'ثَلَاثَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'чор (٤)', 'published' FROM public.words WHERE ar_vocalized = 'أَرْبَعَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'панҷ (٥)', 'published' FROM public.words WHERE ar_vocalized = 'خَمْسَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шаш (٦)', 'published' FROM public.words WHERE ar_vocalized = 'سِتَّةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳафт (٧)', 'published' FROM public.words WHERE ar_vocalized = 'سَبْعَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳашт (٨)', 'published' FROM public.words WHERE ar_vocalized = 'ثَمَانِيَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'нӯҳ (٩)', 'published' FROM public.words WHERE ar_vocalized = 'تِسْعَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'даҳ (١٠)', 'published' FROM public.words WHERE ar_vocalized = 'عَشَرَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳафта', 'published' FROM public.words WHERE ar_vocalized = 'أُسْبُوعٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'кай?', 'published' FROM public.words WHERE ar_vocalized = 'مَتَى'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'якшанбе (ҳарф. «рӯзи якум»)', 'published' FROM public.words WHERE ar_vocalized = 'الْأَحَدُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'душанбе (ҳарф. «рӯзи дуюм»)', 'published' FROM public.words WHERE ar_vocalized = 'الِاثْنَيْنِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'сешанбе (ҳарф. «рӯзи сеюм»)', 'published' FROM public.words WHERE ar_vocalized = 'الثُّلَاثَاءُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'чоршанбе (ҳарф. «рӯзи чорум»)', 'published' FROM public.words WHERE ar_vocalized = 'الْأَرْبِعَاءُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'панҷшанбе (ҳарф. «рӯзи панҷум»)', 'published' FROM public.words WHERE ar_vocalized = 'الْخَمِيسُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҷумъа (рӯзи ҷамъшавӣ барои намози ҷумъа)', 'published' FROM public.words WHERE ar_vocalized = 'الْجُمُعَةُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шанбе', 'published' FROM public.words WHERE ar_vocalized = 'السَّبْتُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҷадвал, реҷа, нақша', 'published' FROM public.words WHERE ar_vocalized = 'جَدْوَلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'рӯзи истироҳат, таътил', 'published' FROM public.words WHERE ar_vocalized = 'عُطْلَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'неъмат, марҳамат', 'published' FROM public.words WHERE ar_vocalized = 'نِعْمَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'саломатӣ, сиҳатӣ', 'published' FROM public.words WHERE ar_vocalized = 'صِحَّةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'вақти холӣ, фароғат', 'published' FROM public.words WHERE ar_vocalized = 'فَرَاغٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'зикр (ёди Аллоҳ); ёдоварӣ', 'published' FROM public.words WHERE ar_vocalized = 'ذِكْرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'низом, тартиб', 'published' FROM public.words WHERE ar_vocalized = 'نِظَامٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'муназзам, бонизом', 'published' FROM public.words WHERE ar_vocalized = 'مُنَظَّمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'фаъол, бардам, боғайрат', 'published' FROM public.words WHERE ar_vocalized = 'نَشِيطٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бузург, азим', 'published' FROM public.words WHERE ar_vocalized = 'عَظِيمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'оила, хонавода', 'published' FROM public.words WHERE ar_vocalized = 'أُسْرَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'падар, волид', 'published' FROM public.words WHERE ar_vocalized = 'وَالِدٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'модар, волида (инчунин أُمٌّ)', 'published' FROM public.words WHERE ar_vocalized = 'وَالِدَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'писар', 'published' FROM public.words WHERE ar_vocalized = 'اِبْنٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'духтар', 'published' FROM public.words WHERE ar_vocalized = 'بِنْتٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бобо', 'published' FROM public.words WHERE ar_vocalized = 'جَدٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бибӣ, модаркалон', 'published' FROM public.words WHERE ar_vocalized = 'جَدَّةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хурд; хурдсол', 'published' FROM public.words WHERE ar_vocalized = 'صَغِيرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мо', 'published' FROM public.words WHERE ar_vocalized = 'نَحْنُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шумо (гурӯҳи мардон ё гурӯҳи омехта)', 'published' FROM public.words WHERE ar_vocalized = 'أَنْتُمْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'онҳо (мардон ё гурӯҳи омехта)', 'published' FROM public.words WHERE ar_vocalized = 'هُمْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'амак (бародари падар)', 'published' FROM public.words WHERE ar_vocalized = 'عَمٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тағо (бародари модар)', 'published' FROM public.words WHERE ar_vocalized = 'خَالٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шавҳар, ҳамсар', 'published' FROM public.words WHERE ar_vocalized = 'زَوْجٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'зан, ҳамсар', 'published' FROM public.words WHERE ar_vocalized = 'زَوْجَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'кӯдак, тифл', 'published' FROM public.words WHERE ar_vocalized = 'طِفْلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'меҳрубон, раҳим, дилсӯз', 'published' FROM public.words WHERE ar_vocalized = 'رَحِيمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'некӯкорӣ, эҳтироми фарзандӣ ва меҳрубонӣ', 'published' FROM public.words WHERE ar_vocalized = 'بِرٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'эҳсон, анҷом додани некӣ ба беҳтарин тарз', 'published' FROM public.words WHERE ar_vocalized = 'إِحْسَانٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'эҳтиром, иззат', 'published' FROM public.words WHERE ar_vocalized = 'اِحْتِرَامٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'сухан, гуфтор, қавл', 'published' FROM public.words WHERE ar_vocalized = 'قَوْلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дил, қалб', 'published' FROM public.words WHERE ar_vocalized = 'قَلْبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хешутаборӣ, пайванди хешовандии хунӣ', 'published' FROM public.words WHERE ar_vocalized = 'رَحِمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хушбахт, шодмон', 'published' FROM public.words WHERE ar_vocalized = 'سَعِيدٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хешованд (ҷ. أَقَارِبُ — хешовандон)', 'published' FROM public.words WHERE ar_vocalized = 'قَرِيبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'зиёрат, дидорбинӣ, аёдат', 'published' FROM public.words WHERE ar_vocalized = 'زِيَارَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ризқ, рӯзӣ, атои Аллоҳ', 'published' FROM public.words WHERE ar_vocalized = 'رِزْقٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'баракат', 'published' FROM public.words WHERE ar_vocalized = 'بَرَكَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'муҳаббат, дилбастагӣ', 'published' FROM public.words WHERE ar_vocalized = 'مَحَبَّةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'меҳрубон, дилсӯз, мушфиқ', 'published' FROM public.words WHERE ar_vocalized = 'حَنُونٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'пири муҳтарам; шайх, устоди донишманд', 'published' FROM public.words WHERE ar_vocalized = 'شَيْخٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'якҷоя, бо ҳам', 'published' FROM public.words WHERE ar_vocalized = 'مَعًا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'таом, хӯрок, ғизо', 'published' FROM public.words WHERE ar_vocalized = 'طَعَامٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'нӯшокӣ, ошомиданӣ', 'published' FROM public.words WHERE ar_vocalized = 'شَرَابٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'нон', 'published' FROM public.words WHERE ar_vocalized = 'خُبْزٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хурмо (исми ҷамъ)', 'published' FROM public.words WHERE ar_vocalized = 'تَمْرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шир; ҷурғот, дӯғ', 'published' FROM public.words WHERE ar_vocalized = 'لَبَنٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'чой', 'published' FROM public.words WHERE ar_vocalized = 'شَايٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'асал', 'published' FROM public.words WHERE ar_vocalized = 'عَسَلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мева, меваҷот', 'published' FROM public.words WHERE ar_vocalized = 'فَاكِهَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'гӯшт', 'published' FROM public.words WHERE ar_vocalized = 'لَحْمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тару тоза (дар бораи маҳсулот, нон, мева)', 'published' FROM public.words WHERE ar_vocalized = 'طَازَجٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'нест (инкори ҷумлаи исмӣ)', 'published' FROM public.words WHERE ar_vocalized = 'لَيْسَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'наҳорӣ, субҳона (инчунин ифтори рӯзадор)', 'published' FROM public.words WHERE ar_vocalized = 'فُطُورٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хӯроки нисфирӯзӣ', 'published' FROM public.words WHERE ar_vocalized = 'غَدَاءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хӯроки шом (бо фатҳа бар ع!)', 'published' FROM public.words WHERE ar_vocalized = 'عَشَاءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'даст, панҷаи даст', 'published' FROM public.words WHERE ar_vocalized = 'يَدٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тарафи рост; дасти рост', 'published' FROM public.words WHERE ar_vocalized = 'يَمِينٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'истакон, пиёла', 'published' FROM public.words WHERE ar_vocalized = 'كُوبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'табақ, лаълӣ', 'published' FROM public.words WHERE ar_vocalized = 'طَبَقٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'қошуқ', 'published' FROM public.words WHERE ar_vocalized = 'مِلْعَقَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'гурусна', 'published' FROM public.words WHERE ar_vocalized = 'جَائِعٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'сер', 'published' FROM public.words WHERE ar_vocalized = 'شَبْعَانُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бозор', 'published' FROM public.words WHERE ar_vocalized = 'سُوقٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'фурӯшанда, савдогар', 'published' FROM public.words WHERE ar_vocalized = 'بَائِعٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'нарх, қимат', 'published' FROM public.words WHERE ar_vocalized = 'سِعْرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'арзон', 'published' FROM public.words WHERE ar_vocalized = 'رَخِيصٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'гарон, қиматбаҳо', 'published' FROM public.words WHERE ar_vocalized = 'غَالٍ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'себ (исми ҷамъ)', 'published' FROM public.words WHERE ar_vocalized = 'تُفَّاحٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'равған (растанӣ)', 'published' FROM public.words WHERE ar_vocalized = 'زَيْتٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'биринҷ', 'published' FROM public.words WHERE ar_vocalized = 'أَرُزٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'лутфан, марҳамат кунед (ҳарф. «аз лутфи ту»)', 'published' FROM public.words WHERE ar_vocalized = 'مِنْ فَضْلِكَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҷазокаллоҳу хайран! Аллоҳ ба ту подоши нек диҳад! (беҳтарин ташаккур тибқи Суннат)', 'published' FROM public.words WHERE ar_vocalized = 'جَزَاكَ اللَّهُ خَيْرًا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳалол (тибқи Шариат иҷозатдодашуда)', 'published' FROM public.words WHERE ar_vocalized = 'حَلَالٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'меҳмоннавозӣ, зиёфати меҳмонон', 'published' FROM public.words WHERE ar_vocalized = 'ضِيَافَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мизбон, соҳибхона', 'published' FROM public.words WHERE ar_vocalized = 'مُضِيفٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шукргузор, сипосгузор', 'published' FROM public.words WHERE ar_vocalized = 'شَاكِرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'зайтун', 'published' FROM public.words WHERE ar_vocalized = 'زَيْتُونٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тиҷорат, савдо', 'published' FROM public.words WHERE ar_vocalized = 'تِجَارَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мард, инсон', 'published' FROM public.words WHERE ar_vocalized = 'رَجُلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'обу ҳаво; фазо', 'published' FROM public.words WHERE ar_vocalized = 'جَوٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'офтоб, хуршед', 'published' FROM public.words WHERE ar_vocalized = 'شَمْسٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'моҳ', 'published' FROM public.words WHERE ar_vocalized = 'قَمَرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'осмон', 'published' FROM public.words WHERE ar_vocalized = 'سَمَاءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'борон', 'published' FROM public.words WHERE ar_vocalized = 'مَطَرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'баҳор', 'published' FROM public.words WHERE ar_vocalized = 'رَبِيعٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тобистон', 'published' FROM public.words WHERE ar_vocalized = 'صَيْفٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тирамоҳ', 'published' FROM public.words WHERE ar_vocalized = 'خَرِيفٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'зимистон', 'published' FROM public.words WHERE ar_vocalized = 'شِتَاءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'муътадил, мулоим (дар бораи обу ҳаво, об)', 'published' FROM public.words WHERE ar_vocalized = 'مُعْتَدِلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'аммо, валекин', 'published' FROM public.words WHERE ar_vocalized = 'لٰكِنَّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бемор, касал', 'published' FROM public.words WHERE ar_vocalized = 'مَرِيضٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дору, дармон', 'published' FROM public.words WHERE ar_vocalized = 'دَوَاءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'аёдати бемор; дармонгоҳ, клиника', 'published' FROM public.words WHERE ar_vocalized = 'عِيَادَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шифо, сиҳатёбӣ', 'published' FROM public.words WHERE ar_vocalized = 'شِفَاءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'истироҳат, оромиш', 'published' FROM public.words WHERE ar_vocalized = 'رَاحَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'қавӣ, тавоно', 'published' FROM public.words WHERE ar_vocalized = 'قَوِيٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'заиф, суст', 'published' FROM public.words WHERE ar_vocalized = 'ضَعِيفٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'офият, сиҳату саломатӣ, раҳоӣ аз бемориҳо', 'published' FROM public.words WHERE ar_vocalized = 'عَافِيَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дуо, муроҷиат ба Аллоҳ', 'published' FROM public.words WHERE ar_vocalized = 'دُعَاءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'иншоаллоҳ (агар Аллоҳ хоҳад)', 'published' FROM public.words WHERE ar_vocalized = 'إِنْ شَاءَ اللَّهُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'қисса, ҳикоя', 'published' FROM public.words WHERE ar_vocalized = 'قِصَّةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'сафар, саёҳат', 'published' FROM public.words WHERE ar_vocalized = 'رِحْلَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳадаф, мақсад', 'published' FROM public.words WHERE ar_vocalized = 'هَدَفٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'фаҳм, дарк', 'published' FROM public.words WHERE ar_vocalized = 'فَهْمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳамкорӣ, кумаки мутақобила', 'published' FROM public.words WHERE ar_vocalized = 'تَعَاوُنٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'муваффақият, комёбӣ', 'published' FROM public.words WHERE ar_vocalized = 'نَجَاحٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'сатҳ, зина', 'published' FROM public.words WHERE ar_vocalized = 'مُسْتَوًى'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'омода, тайёр (ба чизе)', 'published' FROM public.words WHERE ar_vocalized = 'مُسْتَعِدٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дараҷа, зина, сатҳ', 'published' FROM public.words WHERE ar_vocalized = 'دَرَجَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'имон', 'published' FROM public.words WHERE ar_vocalized = 'إِيمَانٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'сабр, шикебоӣ', 'published' FROM public.words WHERE ar_vocalized = 'صَبْرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳикмат, хирад', 'published' FROM public.words WHERE ar_vocalized = 'حِكْمَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'қадам', 'published' FROM public.words WHERE ar_vocalized = 'خُطْوَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'матн', 'published' FROM public.words WHERE ar_vocalized = 'نَصٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тавфиқ, мададу ёрии Аллоҳ ба сӯи хайр', 'published' FROM public.words WHERE ar_vocalized = 'تَوْفِيقٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман бедор мешавам', 'published' FROM public.words WHERE ar_vocalized = 'أَسْتَيْقِظُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман таҳорат (вузӯ) мекунам', 'published' FROM public.words WHERE ar_vocalized = 'أَتَوَضَّأُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман намоз мехонам', 'published' FROM public.words WHERE ar_vocalized = 'أُصَلِّي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман мехонам', 'published' FROM public.words WHERE ar_vocalized = 'أَقْرَأُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман меравам / равона мешавам', 'published' FROM public.words WHERE ar_vocalized = 'أَذْهَبُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мо оғоз мекунем', 'published' FROM public.words WHERE ar_vocalized = 'نَبْدَأُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'барвақт, субҳи барвақт', 'published' FROM public.words WHERE ar_vocalized = 'مُبَكِّرًا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ту мекунӣ (ҷ. мардона / ҷ. занона)', 'published' FROM public.words WHERE ar_vocalized = 'تَفْعَلُ / تَفْعَلِينَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ту менависӣ (ҷ. мардона / ҷ. занона)', 'published' FROM public.words WHERE ar_vocalized = 'تَكْتُبُ / تَكْتُبِينَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман менишинам', 'published' FROM public.words WHERE ar_vocalized = 'أَجْلِسُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман мехӯрам', 'published' FROM public.words WHERE ar_vocalized = 'آكُلُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман менӯшам', 'published' FROM public.words WHERE ar_vocalized = 'أَشْرَبُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман мебароям', 'published' FROM public.words WHERE ar_vocalized = 'أَخْرُجُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман такрор мекунам (дарсро)', 'published' FROM public.words WHERE ar_vocalized = 'أُرَاجِعُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'вазифаи хонагӣ, вазифа', 'published' FROM public.words WHERE ar_vocalized = 'وَاجِبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ кор мекунад / меҳнат мекунад', 'published' FROM public.words WHERE ar_vocalized = 'يَعْمَلُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ меомӯзад / таҳсил мекунад', 'published' FROM public.words WHERE ar_vocalized = 'يَدْرُسُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ (зан) тайёр мекунад (хӯрок, дарс)', 'published' FROM public.words WHERE ar_vocalized = 'تُعِدُّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ (зан) ба тартиб меорад / меғундорад', 'published' FROM public.words WHERE ar_vocalized = 'تُرَتِّبُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ мекушояд', 'published' FROM public.words WHERE ar_vocalized = 'يَفْتَحُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'беморхона', 'published' FROM public.words WHERE ar_vocalized = 'مُسْتَشْفًى'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ (мард) мегӯяд / ӯ (зан) мегӯяд', 'published' FROM public.words WHERE ar_vocalized = 'يَقُولُ / تَقُولُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дар атрофи, гирди', 'published' FROM public.words WHERE ar_vocalized = 'حَوْلَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'фаъолӣ, бардамӣ', 'published' FROM public.words WHERE ar_vocalized = 'نَشَاطٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'кор, амал, кирдор', 'published' FROM public.words WHERE ar_vocalized = 'عَمَلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳар рӯз', 'published' FROM public.words WHERE ar_vocalized = 'كُلَّ يَوْمٍ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман мефаҳмам', 'published' FROM public.words WHERE ar_vocalized = 'أَفْهَمُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман мешунавам / гӯш мекунам', 'published' FROM public.words WHERE ar_vocalized = 'أَسْمَعُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман аз ёд мекунам / нигоҳ медорам', 'published' FROM public.words WHERE ar_vocalized = 'أَحْفَظُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман сухан мегӯям / гуфтугӯ мекунам', 'published' FROM public.words WHERE ar_vocalized = 'أَتَكَلَّمُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман мепурсам', 'published' FROM public.words WHERE ar_vocalized = 'أَسْأَلُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман бо овози баланд такрор мекунам', 'published' FROM public.words WHERE ar_vocalized = 'أُكَرِّرُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шарҳ, тавзеҳ', 'published' FROM public.words WHERE ar_vocalized = 'شَرْحٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хуб, ба хубӣ', 'published' FROM public.words WHERE ar_vocalized = 'جَيِّدًا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман дер мемонам', 'published' FROM public.words WHERE ar_vocalized = 'أَتَأَخَّرُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ ғоиб мешавад / дарсро мегузаронад', 'published' FROM public.words WHERE ar_vocalized = 'يَغِيبُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман фаромӯш мекунам', 'published' FROM public.words WHERE ar_vocalized = 'أَنْسَى'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ дурӯғ мегӯяд', 'published' FROM public.words WHERE ar_vocalized = 'يَكْذِبُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'узр, сабаби узрнок', 'published' FROM public.words WHERE ar_vocalized = 'عُذْرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳамеша, доимо', 'published' FROM public.words WHERE ar_vocalized = 'دَائِمًا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман (чизеро) меҷӯям', 'published' FROM public.words WHERE ar_vocalized = 'أَبْحَثُ عَنْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман бодиққат гӯш мекунам', 'published' FROM public.words WHERE ar_vocalized = 'أَسْتَمِعُ إِلَى'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман дар бораи (чизе) фикр мекунам / меандешам', 'published' FROM public.words WHERE ar_vocalized = 'أُفَكِّرُ فِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'чаро? барои чӣ?', 'published' FROM public.words WHERE ar_vocalized = 'لِمَاذَا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'зеро, барои он ки', 'published' FROM public.words WHERE ar_vocalized = 'لِأَنَّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'маъно, мазмун', 'published' FROM public.words WHERE ar_vocalized = 'مَعْنًى'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дастури забон, наҳв (синтаксис)', 'published' FROM public.words WHERE ar_vocalized = 'النَّحْوُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'иҷтиҳод, кӯшишу ғайрат', 'published' FROM public.words WHERE ar_vocalized = 'اِجْتِهَادٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ ворид мешавад / медарояд', 'published' FROM public.words WHERE ar_vocalized = 'يَدْخُلُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ медонад', 'published' FROM public.words WHERE ar_vocalized = 'يَعْلَمُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ ба (чизе) ниёз дорад', 'published' FROM public.words WHERE ar_vocalized = 'يَحْتَاجُ إِلَى'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'фоида, қайди муфид', 'published' FROM public.words WHERE ar_vocalized = 'فَائِدَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'соат чанд аст?', 'published' FROM public.words WHERE ar_vocalized = 'كَمِ السَّاعَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ним (30 дақ.)', 'published' FROM public.words WHERE ar_vocalized = 'نِصْفٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'чоряк (15 дақ.)', 'published' FROM public.words WHERE ar_vocalized = 'رُبْعٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ ба анҷом мерасад', 'published' FROM public.words WHERE ar_vocalized = 'يَنْتَهِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', '(соати) ҳафтум', 'published' FROM public.words WHERE ar_vocalized = 'السَّابِعَةُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', '(соати) ҳаштум', 'published' FROM public.words WHERE ar_vocalized = 'الثَّامِنَةُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', '(соати) даҳум', 'published' FROM public.words WHERE ar_vocalized = 'الْعَاشِرَةُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман пиёда меравам', 'published' FROM public.words WHERE ar_vocalized = 'أَمْشِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман савор мешавам / меравам (бо нақлиёт)', 'published' FROM public.words WHERE ar_vocalized = 'أَرْكَبُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман мерасам', 'published' FROM public.words WHERE ar_vocalized = 'أَصِلُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман бармегардам', 'published' FROM public.words WHERE ar_vocalized = 'أَرْجِعُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман интизор мешавам', 'published' FROM public.words WHERE ar_vocalized = 'أَنْتَظِرُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'автобус', 'published' FROM public.words WHERE ar_vocalized = 'حَافِلَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'автомобил, мошин', 'published' FROM public.words WHERE ar_vocalized = 'سَيَّارَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'истгоҳ, стансия', 'published' FROM public.words WHERE ar_vocalized = 'مَحَطَّةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шумо (ҷамъ) меомӯзед / таҳсил мекунед', 'published' FROM public.words WHERE ar_vocalized = 'تَدْرُسُونَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'онҳо кор мекунанд / амал мекунанд', 'published' FROM public.words WHERE ar_vocalized = 'يَعْمَلُونَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'то ки, барои он ки (ломи мақсад)', 'published' FROM public.words WHERE ar_vocalized = 'لِـ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ фоида меорад', 'published' FROM public.words WHERE ar_vocalized = 'يَنْفَعُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'кори нек, амали солеҳ', 'published' FROM public.words WHERE ar_vocalized = 'صَالِحَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'уммат, ҷамоат', 'published' FROM public.words WHERE ar_vocalized = 'أُمَّةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ истироҳат мекунад', 'published' FROM public.words WHERE ar_vocalized = 'يَسْتَرِيحُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ шукр мекунад', 'published' FROM public.words WHERE ar_vocalized = 'يَشْكُرُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ мехобад / ба хоб меравад', 'published' FROM public.words WHERE ar_vocalized = 'يَنَامُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҷамоат, гурӯҳ', 'published' FROM public.words WHERE ar_vocalized = 'جَمَاعَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳаёт, зиндагӣ', 'published' FROM public.words WHERE ar_vocalized = 'حَيَاةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ рафт / равона шуд', 'published' FROM public.words WHERE ar_vocalized = 'ذَهَبَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ хонд', 'published' FROM public.words WHERE ar_vocalized = 'قَرَأَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ навишт', 'published' FROM public.words WHERE ar_vocalized = 'كَتَبَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ баргашт', 'published' FROM public.words WHERE ar_vocalized = 'رَجَعَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ омад / ҳозир шуд', 'published' FROM public.words WHERE ar_vocalized = 'حَضَرَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ фаҳмид', 'published' FROM public.words WHERE ar_vocalized = 'فَهِمَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ кумак кард', 'published' FROM public.words WHERE ar_vocalized = 'سَاعَدَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дирӯз', 'published' FROM public.words WHERE ar_vocalized = 'أَمْسِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман аз ёд кардам', 'published' FROM public.words WHERE ar_vocalized = 'حَفِظْتُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман шунидам / гӯш кардам', 'published' FROM public.words WHERE ar_vocalized = 'سَمِعْتُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман такрор кардам (дарсро)', 'published' FROM public.words WHERE ar_vocalized = 'رَاجَعْتُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ту кардӣ (м. / з.)', 'published' FROM public.words WHERE ar_vocalized = 'فَعَلْتَ / فَعَلْتِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман нӯшидам', 'published' FROM public.words WHERE ar_vocalized = 'شَرِبْتُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'сабти овозӣ', 'published' FROM public.words WHERE ar_vocalized = 'تَسْجِيلٌ صَوْتِيٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ду бор, ду маротиба', 'published' FROM public.words WHERE ar_vocalized = 'مَرَّتَيْنِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман фаромӯш кардам', 'published' FROM public.words WHERE ar_vocalized = 'نَسِيتُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ (чизеро) ҷустуҷӯ кард', 'published' FROM public.words WHERE ar_vocalized = 'بَحَثَ عَنْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ ёфт, пайдо кард', 'published' FROM public.words WHERE ar_vocalized = 'وَجَدَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ ташаккур кард / шукр гуфт', 'published' FROM public.words WHERE ar_vocalized = 'شَكَرَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ шод шуд', 'published' FROM public.words WHERE ar_vocalized = 'فَرِحَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ дод / супурд', 'published' FROM public.words WHERE ar_vocalized = 'أَعْطَى'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'зиёдшавӣ, афзуншавӣ', 'published' FROM public.words WHERE ar_vocalized = 'زِيَادَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман аёдат кардам / дидан кардам', 'published' FROM public.words WHERE ar_vocalized = 'زُرْتُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ пешвоз гирифт / қабул кард (меҳмононро)', 'published' FROM public.words WHERE ar_vocalized = 'اسْتَقْبَلَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ ислоҳ кард / дуруст кард', 'published' FROM public.words WHERE ar_vocalized = 'صَحَّحَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ омӯзонд (ба касе)', 'published' FROM public.words WHERE ar_vocalized = 'عَلَّمَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мусҳаф (нусхаи Қуръон)', 'published' FROM public.words WHERE ar_vocalized = 'مُصْحَفٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'насиҳат, маслиҳати нек', 'published' FROM public.words WHERE ar_vocalized = 'نَصِيحَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'азиз, гаронбаҳо', 'published' FROM public.words WHERE ar_vocalized = 'غَالٍ / غَالِيَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мо рафтем', 'published' FROM public.words WHERE ar_vocalized = 'ذَهَبْنَا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шумо рафтед', 'published' FROM public.words WHERE ar_vocalized = 'ذَهَبْتُمْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'онҳо омаданд / ҳозир шуданд', 'published' FROM public.words WHERE ar_vocalized = 'حَضَرُوا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мо даромадем / ворид шудем', 'published' FROM public.words WHERE ar_vocalized = 'دَخَلْنَا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'онҳо иштирок карданд', 'published' FROM public.words WHERE ar_vocalized = 'شَارَكُوا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ (чизеро) эҳсос кард', 'published' FROM public.words WHERE ar_vocalized = 'شَعَرَ بِـ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хастагӣ, мондашавӣ', 'published' FROM public.words WHERE ar_vocalized = 'تَعَبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ фиристод', 'published' FROM public.words WHERE ar_vocalized = 'أَرْسَلَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ дер монд / ақиб монд аз', 'published' FROM public.words WHERE ar_vocalized = 'تَأَخَّرَ عَنْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'гурӯҳ (таълимӣ)', 'published' FROM public.words WHERE ar_vocalized = 'مَجْمُوعَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'балки, бар хилоф, баръакс', 'published' FROM public.words WHERE ar_vocalized = 'بَلْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'буд (мард / зан)', 'published' FROM public.words WHERE ar_vocalized = 'كَانَ / كَانَتْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман будам / мо будем', 'published' FROM public.words WHERE ar_vocalized = 'كُنْتُ / كُنَّا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ният', 'published' FROM public.words WHERE ar_vocalized = 'نِيَّةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ту рост гуфтӣ / ту ҳақ ҳастӣ', 'published' FROM public.words WHERE ar_vocalized = 'صَدَقْتَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'фаҳмо', 'published' FROM public.words WHERE ar_vocalized = 'مَفْهُومٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳалқа, маҷлис барои омӯзиши илм', 'published' FROM public.words WHERE ar_vocalized = 'حَلْقَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'нусрат, мадад, пирӯзӣ', 'published' FROM public.words WHERE ar_vocalized = 'نَصْرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'фатҳ, кушоиш, пирӯзӣ', 'published' FROM public.words WHERE ar_vocalized = 'فَتْحٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тавозуъ, фурӯтанӣ, хоксорӣ', 'published' FROM public.words WHERE ar_vocalized = 'تَوَاضُعٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ шинохт / донист', 'published' FROM public.words WHERE ar_vocalized = 'عَرَفَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ муваффақ шуд / имтиҳонро супурд', 'published' FROM public.words WHERE ar_vocalized = 'نَجَحَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тасбеҳ (пок донистани Аллоҳ)', 'published' FROM public.words WHERE ar_vocalized = 'تَسْبِيحٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'истиғфор (талаби омурзиш)', 'published' FROM public.words WHERE ar_vocalized = 'اسْتِغْفَارٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ сафар кард', 'published' FROM public.words WHERE ar_vocalized = 'سَافَرَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ расид', 'published' FROM public.words WHERE ar_vocalized = 'وَصَلَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ иқомат кард / монд', 'published' FROM public.words WHERE ar_vocalized = 'أَقَامَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳавопаймо', 'published' FROM public.words WHERE ar_vocalized = 'طَائِرَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'фурудгоҳ', 'published' FROM public.words WHERE ar_vocalized = 'مَطَارٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'гузашта (м. / з.)', 'published' FROM public.words WHERE ar_vocalized = 'الْمَاضِي / الْمَاضِيَةُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'Ба саломатӣ баргаштанатон муборак!', 'published' FROM public.words WHERE ar_vocalized = 'الْحَمْدُ لِلَّهِ عَلَى السَّلَامَةِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'пеш аз он ки', 'published' FROM public.words WHERE ar_vocalized = 'قَبْلَ أَنْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'пас аз он ки', 'published' FROM public.words WHERE ar_vocalized = 'بَعْدَ أَنْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ омода кард / ҷамъ овард', 'published' FROM public.words WHERE ar_vocalized = 'جَهَّزَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ бо (касе) хайрухуш кард', 'published' FROM public.words WHERE ar_vocalized = 'وَدَّعَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'дуои сафар (дуои мусофир)', 'published' FROM public.words WHERE ar_vocalized = 'دُعَاءُ السَّفَرِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ду ракаат (намоз)', 'published' FROM public.words WHERE ar_vocalized = 'رَكْعَتَيْنِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хотираҳо, таассурот', 'published' FROM public.words WHERE ar_vocalized = 'ذِكْرَيَاتٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'Чӣ қадар зебост!', 'published' FROM public.words WHERE ar_vocalized = 'مَا أَجْمَلَ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мо бо ... вохӯрдем', 'published' FROM public.words WHERE ar_vocalized = 'الْتَقَيْنَا بِـ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мо бо ҳамдигар шинос шудем', 'published' FROM public.words WHERE ar_vocalized = 'تَعَارَفْنَا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мо суҳбат кардем', 'published' FROM public.words WHERE ar_vocalized = 'تَحَدَّثْنَا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ офарид / халқ кард', 'published' FROM public.words WHERE ar_vocalized = 'خَلَقَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'қабила', 'published' FROM public.words WHERE ar_vocalized = 'قَبِيلَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тақво, парҳезгорӣ', 'published' FROM public.words WHERE ar_vocalized = 'التَّقْوَى'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'гуногун, мухталиф', 'published' FROM public.words WHERE ar_vocalized = 'مُخْتَلِفٌ / مُخْتَلِفَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ сабр кард', 'published' FROM public.words WHERE ar_vocalized = 'صَبَرَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ хашмгин шуд', 'published' FROM public.words WHERE ar_vocalized = 'غَضِبَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'сакина, оромиш, оромӣ', 'published' FROM public.words WHERE ar_vocalized = 'سَكِينَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шодӣ, хушӣ, неъмат', 'published' FROM public.words WHERE ar_vocalized = 'سَرَّاءُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'озмоиш, мусибат, сахтӣ', 'published' FROM public.words WHERE ar_vocalized = 'ضَرَّاءُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ ба ёд овард', 'published' FROM public.words WHERE ar_vocalized = 'تَذَكَّرَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ тарк кард / парвоз кард аз', 'published' FROM public.words WHERE ar_vocalized = 'غَادَرَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'Масҷиди Набавӣ ﷺ (дар Мадина)', 'published' FROM public.words WHERE ar_vocalized = 'الْمَسْجِدُ النَّبَوِيُّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бихон! (ба мард / ба зан)', 'published' FROM public.words WHERE ar_vocalized = 'اقْرَأْ / اقْرَئِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бинавис! (ба мард / ба зан)', 'published' FROM public.words WHERE ar_vocalized = 'اكْتُبْ / اكْتُبِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бикушо! (ба мард / ба зан)', 'published' FROM public.words WHERE ar_vocalized = 'افْتَحْ / افْتَحِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бинишин! (ба мард / ба зан)', 'published' FROM public.words WHERE ar_vocalized = 'اجْلِسْ / اجْلِسِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'гӯш кун / бишнав! (ба мард / ба зан)', 'published' FROM public.words WHERE ar_vocalized = 'اسْمَعْ / اسْمَعِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хуб, итоат мекунам! (м. / з.)', 'published' FROM public.words WHERE ar_vocalized = 'حَاضِرٌ / حَاضِرَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҷумла (ибора)', 'published' FROM public.words WHERE ar_vocalized = 'جُمْلَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҷавоб, посух', 'published' FROM public.words WHERE ar_vocalized = 'إِجَابَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'марҳамат, бифармоед! (ҷамъ)', 'published' FROM public.words WHERE ar_vocalized = 'تَفَضَّلُوا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бодиққат бошед! (ҷамъ)', 'published' FROM public.words WHERE ar_vocalized = 'انْتَبِهُوا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'такрор кун! (хоҳиши боз гуфтан)', 'published' FROM public.words WHERE ar_vocalized = 'أَعِدْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ба ҳамдигар кумак кунед! (ҷамъ)', 'published' FROM public.words WHERE ar_vocalized = 'تَعَاوَنُوا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'қайд, мулоҳиза, эзоҳ', 'published' FROM public.words WHERE ar_vocalized = 'مُلَاحَظَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'оромӣ, хомӯшӣ', 'published' FROM public.words WHERE ar_vocalized = 'هُدُوءٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бо камоли майл / бо хушнудии тамом!', 'published' FROM public.words WHERE ar_vocalized = 'بِكُلِّ سُرُورٍ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хашмгин машав! (ба мард)', 'published' FROM public.words WHERE ar_vocalized = 'لَا تَغْضَبْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ба ман насиҳат деҳ!', 'published' FROM public.words WHERE ar_vocalized = 'أَوْصِنِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'васият, насиҳат, панд', 'published' FROM public.words WHERE ar_vocalized = 'وَصِيَّةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'шитоб макун! (ба мард)', 'published' FROM public.words WHERE ar_vocalized = 'لَا تَتَسَرَّعْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'нигарон машав! (ба зан)', 'published' FROM public.words WHERE ar_vocalized = 'لَا تَقْلَقِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'зикр кун / ба ёд ор!', 'published' FROM public.words WHERE ar_vocalized = 'اذْكُرْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'такрор (такрори мавод)', 'published' FROM public.words WHERE ar_vocalized = 'مُرَاجَعَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хашм, ғазаб', 'published' FROM public.words WHERE ar_vocalized = 'غَضَبٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'нозил шуд / фуруд омад', 'published' FROM public.words WHERE ar_vocalized = 'نَزَلَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'рисолат, паём, нома', 'published' FROM public.words WHERE ar_vocalized = 'رِسَالَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'инсон (инсоният)', 'published' FROM public.words WHERE ar_vocalized = 'الْإِنْسَانُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'танбалӣ макун!', 'published' FROM public.words WHERE ar_vocalized = 'لَا تَتَكَاسَلْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'оғоз кун!', 'published' FROM public.words WHERE ar_vocalized = 'ابْدَأْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бипурс / бихоҳ!', 'published' FROM public.words WHERE ar_vocalized = 'اسْأَلْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'Каримтарин, Саховатмандтарин (Номи Аллоҳ)', 'published' FROM public.words WHERE ar_vocalized = 'الْأَكْرَمُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хоҳам / ба зудӣ (нишондиҳандаҳои замони оянда)', 'published' FROM public.words WHERE ar_vocalized = 'سَـ / سَوْفَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'фардо, пагоҳ', 'published' FROM public.words WHERE ar_vocalized = 'غَدًا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'оянда, навбатӣ', 'published' FROM public.words WHERE ar_vocalized = 'الْقَادِمُ / الْقَادِمَةُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'оянда', 'published' FROM public.words WHERE ar_vocalized = 'الْمُسْتَقْبَلُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'нақша', 'published' FROM public.words WHERE ar_vocalized = 'خُطَّةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'умра (ҳаҷҷи хурд)', 'published' FROM public.words WHERE ar_vocalized = 'الْعُمْرَةُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман зиёрат / аёдат хоҳам кард', 'published' FROM public.words WHERE ar_vocalized = 'سَأَزُورُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'на / ҳаргиз на (дар замони оянда, феълро дар фатҳа мегузорад)', 'published' FROM public.words WHERE ar_vocalized = 'لَنْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ниҳоӣ, хатмӣ, охирин', 'published' FROM public.words WHERE ar_vocalized = 'نِهَائِيٌّ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман талаф медиҳам / беҳуда сарф мекунам', 'published' FROM public.words WHERE ar_vocalized = 'أُضَيِّعُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бе, бидуни', 'published' FROM public.words WHERE ar_vocalized = 'دُونَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ ноком мешавад / ноумед мегардад', 'published' FROM public.words WHERE ar_vocalized = 'يَخِيبُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хоҳад буд (замони ояндаи كَانَ)', 'published' FROM public.words WHERE ar_vocalized = 'سَيَكُونُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ кӯшид / саъй кард', 'published' FROM public.words WHERE ar_vocalized = 'اجْتَهَدَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'аз имрӯз ба баъд, минбаъд', 'published' FROM public.words WHERE ar_vocalized = 'بَعْدَ الْيَوْمِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман мехоҳам (чизеро анҷом диҳам)', 'published' FROM public.words WHERE ar_vocalized = 'أُرِيدُ أَنْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'лозим аст / зарур аст / бояд', 'published' FROM public.words WHERE ar_vocalized = 'يَجِبُ أَنْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман метавонам / қодирам', 'published' FROM public.words WHERE ar_vocalized = 'أَسْتَطِيعُ أَنْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'тафсир, тавзеҳи Қуръон', 'published' FROM public.words WHERE ar_vocalized = 'تَفْسِيرٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'равонии сухан, озодона гап задан', 'published' FROM public.words WHERE ar_vocalized = 'طَلَاقَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'натиҷа, оқибат', 'published' FROM public.words WHERE ar_vocalized = 'نَتِيجَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ (бо овози баланд) такрор мекунад', 'published' FROM public.words WHERE ar_vocalized = 'يُكَرِّرُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ба (чизе) ҳарису кӯшо бош!', 'published' FROM public.words WHERE ar_vocalized = 'احْرِصْ عَلَى'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'аз Аллоҳ мадад талаб!', 'published' FROM public.words WHERE ar_vocalized = 'اسْتَعِنْ بِاللَّهِ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'оҷиз машав / даст наафтон!', 'published' FROM public.words WHERE ar_vocalized = 'لَا تَعْجِزْ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳиммат, ғайрат, азми қавӣ', 'published' FROM public.words WHERE ar_vocalized = 'هِمَّةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'таваккул (эътимод бар Аллоҳ)', 'published' FROM public.words WHERE ar_vocalized = 'التَّوَكُّلُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҷаҳд, кӯшиш, саъй', 'published' FROM public.words WHERE ar_vocalized = 'جُهْدٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ман идома медиҳам', 'published' FROM public.words WHERE ar_vocalized = 'أُوَاصِلُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ки / он ки (ҷ. мардона, танҳо)', 'published' FROM public.words WHERE ar_vocalized = 'الَّذِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ки / он ки / ононе ки (ҷ. занона, танҳо ва ҷамъи ашё)', 'published' FROM public.words WHERE ar_vocalized = 'الَّتِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ки / ононе ки (ҷамъи одамон)', 'published' FROM public.words WHERE ar_vocalized = 'الَّذِينَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ пеш меравад / пешрафт мекунад', 'published' FROM public.words WHERE ar_vocalized = 'يَتَقَدَّمُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'навиштан, хатнависӣ', 'published' FROM public.words WHERE ar_vocalized = 'كِتَابَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'суръат, тезӣ', 'published' FROM public.words WHERE ar_vocalized = 'سُرْعَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'маълумот, хабар', 'published' FROM public.words WHERE ar_vocalized = 'مَعْلُومَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'пешрафта', 'published' FROM public.words WHERE ar_vocalized = 'مُتَقَدِّمٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'агар / вақте ки (шарт)', 'published' FROM public.words WHERE ar_vocalized = 'إِذَا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ҳангоме ки, вақте ки (пайвандаки замон)', 'published' FROM public.words WHERE ar_vocalized = 'عِنْدَمَا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'бинобар ин, аз ин рӯ', 'published' FROM public.words WHERE ar_vocalized = 'لِذٰلِكَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ шуд / гардид', 'published' FROM public.words WHERE ar_vocalized = 'أَصْبَحَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'одат, расм', 'published' FROM public.words WHERE ar_vocalized = 'عَادَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'самара, мева, натиҷа', 'published' FROM public.words WHERE ar_vocalized = 'ثَمَرَةٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'асос, бунёд, таҳкурсӣ', 'published' FROM public.words WHERE ar_vocalized = 'أَسَاسٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'устувориву саботкорӣ нишон диҳед!', 'published' FROM public.words WHERE ar_vocalized = 'ثَابِرُوا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ саъю кӯшиш намуд', 'published' FROM public.words WHERE ar_vocalized = 'جَاهَدَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ ба роҳи рост ҳидоят мекунад', 'published' FROM public.words WHERE ar_vocalized = 'يَهْدِي'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'роҳ, сабил', 'published' FROM public.words WHERE ar_vocalized = 'سَبِيلٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'некӯкор (муҳсин)', 'published' FROM public.words WHERE ar_vocalized = 'مُحْسِنٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ зиёд мекунад / меафзояд', 'published' FROM public.words WHERE ar_vocalized = 'يَزِيدُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ интизор дошт / тахмин мезад', 'published' FROM public.words WHERE ar_vocalized = 'تَوَقَّعَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мо ба анҷом расонидем / тамом кардем', 'published' FROM public.words WHERE ar_vocalized = 'أَتْمَمْنَا'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'анҷомдиҳӣ, ба итмом расонидан', 'published' FROM public.words WHERE ar_vocalized = 'إِتْمَامٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'хатмкунанда', 'published' FROM public.words WHERE ar_vocalized = 'خِرِّيجٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ихлос, самимият', 'published' FROM public.words WHERE ar_vocalized = 'إِخْلَاصٌ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'мо бознахоҳем истод', 'published' FROM public.words WHERE ar_vocalized = 'لَنْ نَتَوَقَّفَ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'ӯ фаҳми амиқ (фиқҳ) ато мекунад', 'published' FROM public.words WHERE ar_vocalized = 'يُفَقِّهُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'идома додан (роҳ, таҳсил)', 'published' FROM public.words WHERE ar_vocalized = 'الْمُوَاصَلَةُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'word', id::text, 'text', 'tg', 'корҳои нек ба анҷом мерасанд', 'published' FROM public.words WHERE ar_vocalized = 'تَتِمُّ الصَّالِحَاتُ'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

-- 6. Dialog lines (text)
INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ассалому алайкум ва раҳматуллоҳ.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'السَّلامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва алайкумуссалом ва раҳматуллоҳи ва баракотуҳу. Хуш омадӣ!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَعَلَيْكُمُ السَّلامُ وَرَحْمَةُ اللَّهِ وَبَرَكاتُهُ. أَهْلًا بِكَ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман Ёсир ҳастам. Ман шогирди нав ҳастам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَنا ياسِرٌ. أَنا طالِبٌ جَديدٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хуш омадӣ, эй Ёсир! Ман Мансур ҳастам, ман муаллими забони арабӣ ҳастам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَرْحَبًا يا ياسِرُ! أَنا مَنْصورٌ، أَنا مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Шумо муаллими дарси якум ҳастед, устоз?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ أَنْتَ مُعَلِّمُ الدَّرْسِ الأَوَّلِ يا أُسْتاذُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, Аллоҳ ба ту баракат диҳад. Марҳамат ба дарс!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، بارَكَ اللَّهُ فيكَ. تَفَضَّلْ إِلى الدَّرْسِ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва алайкумуссалом ва раҳматуллоҳи ва баракотуҳу. Хуш омадӣ!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَعَلَيْكُمُ السَّلامُ وَرَحْمَةُ اللَّهِ وَبَرَكاتُهُ. أَهْلًا بِكِ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман Марям ҳастам. Ман шогирддухтари нав ҳастам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَنا مَرْيَمُ. أَنا طالِبَةٌ جَديدَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хуш омадӣ, Марям! Ман Салмо ҳастам, ман муаллимаи забони арабӣ ҳастам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَرْحَبًا يا مَرْيَمُ! أَنا سَلْمى، أَنا مُعَلِّمَةُ اللُّغَةِ العَرَبِيَّةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Шумо муаллимаи дарси якум ҳастед, устоза?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ أَنْتِ مُعَلِّمَةُ الدَّرْسِ الأَوَّلِ يا أُسْتاذَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, Аллоҳ ба ту баракат диҳад. Марҳамат ба дарс!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، بارَكَ اللَّهُ فيكِ. تَفَضَّلي إِلى الدَّرْسِ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ассалому алайкум! Ман шогирд дар ин дарс ҳастам. Номи ту чист?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'السَّلَامُ عَلَيْكُمْ! أَنَا طَالِبٌ فِي هٰذَا الدَّرْسِ. مَا اسْمُكَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва алайкумуссалом ва раҳматуллоҳ. Номи ман Ёсир аст ва ман шогирди нав ҳастам. Номи ту чист?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ. اِسْمِي يَاسِرٌ، وَأَنَا طَالِبٌ جَدِيدٌ. وَمَا اسْمُكَ أَنْتَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Номи ман Ториқ аст. Аз шиносоӣ бо ту шодам, Ёсир! Аҳволат чӣ тавр аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'اِسْمِي طَارِقٌ. تَشَرَّفْتُ بِكَ يَا يَاسِرُ! كَيْفَ حَالُكَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман хубам, Алҳамдулиллоҳ. Аҳволи ту чӣ тавр аст, Ториқ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. وَكَيْفَ حَالُكَ أَنْتَ يَا طَارِقُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хубам, Алҳамдулиллоҳ. Ташаккур, Ёсир, Аллоҳ ба ту баракат диҳад!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. شُكْرًا يَا يَاسِرُ، بَارَكَ اللَّهُ فِيكَ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ассалому алайкум! Хуш омадӣ, номи ту чист?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'السَّلَامُ عَلَيْكُمْ! مَرْحَبًا بِكِ، مَا اسْمُكِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва алайкумуссалом ва раҳматуллоҳ. Номи ман Марям аст ва ман шогирддухтари нав ҳастам. Номи ту чист?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ. اِسْمِي مَرْيَمُ، وَأَنَا طَالِبَةٌ جَدِيدَةٌ. وَمَا اسْمُكِ أَنْتِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Номи ман Омина аст. Аз шиносоӣ шодам, Марям! Аҳволат чӣ тавр аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'اِسْمِي آمِنَةُ. تَشَرَّفْتُ بِكِ يَا مَرْيَمُ! كَيْفَ حَالُكِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хубам, Алҳамдулиллоҳ! Ташаккур, Омина, Аллоҳ ба ту баракат диҳад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ! شُكْرًا يَا آمِنَةُ، بَارَكَ اللَّهُ فِيكِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ассалому алайкум, устоз Мансур! Аҳволатон чӣ тавр аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'السَّلَامُ عَلَيْكُمْ يَا أُسْتَاذُ مَنْصُورُ! كَيْفَ حَالُكَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва алайкумуссалом ва раҳматуллоҳ, Ториқ. Ман хубам, Алҳамдулиллоҳ. Ин кист?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ يَا طَارِقُ. أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. مَنْ هٰذَا؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ин Ёсир аст. Ӯ ҳамкурси ман дар дарс аст ва дӯсти хуб аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هٰذَا يَاسِرٌ. هُوَ زَمِيلِي فِي الدَّرْسِ، وَهُوَ صَدِيقٌ طَيِّبٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хуш омадӣ, Ёсир! Аз шиносоӣ бо ту ва дӯстат Ториқ шодам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَهْلًا بِكَ يَا يَاسِرُ! تَشَرَّفْتُ بِكَ وَبِصَدِيقِكَ طَارِقٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ташаккур, устоз, Аллоҳ ба шумо баракат диҳад!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'شُكْرًا يَا أُسْتَاذُ، بَارَكَ اللَّهُ فِيكَ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Салом, Омина! Ин шогирддухтар кист?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَرْحَبًا يَا آمِنَةُ! مَنْ هٰذِهِ الطَّالِبَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ин Марям аст, устоза. Ӯ ҳамкурси нави ман ва дугонаам аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هٰذِهِ مَرْيَمُ يَا أُسْتَاذَةُ. هِيَ زَمِيلَتِي الْجَدِيدَةُ، وَهِيَ صَدِيقَتِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хуш омадӣ, Марям! Ҳамроҳи дугонаат Омина бифармо.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَهْلًا بِكِ يَا مَرْيَمُ! تَفَضَّلِي مَعَ صَدِيقَتِكِ آمِنَةَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ин субҳи нек дар маркази забони арабӣ аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هٰذَا صَبَاحٌ طَيِّبٌ فِي مَرْكَزِ اللُّغَةِ الْعَرَبِيَّةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Номи ман Ёсир аст, ман шогирди нав дар ин синфхона ҳастам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'اِسْمِي يَاسِرٌ، أَنَا طَالِبٌ جَدِيدٌ فِي هٰذَا الْفَصْلِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ин Ториқ аст. Ӯ ҳамкурс ва бародари исломии ман аст ва ӯ дӯсти хуб аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هٰذَا طَارِقٌ. هُوَ زَمِيلِي وَأَخِي فِي الْإِسْلَامِ، وَهُوَ صَدِيقٌ طَيِّبٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва ин устоз Мансур аст. Ӯ муаллими забони арабӣ мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَهٰذَا الْأُسْتَاذُ مَنْصُورٌ. هُوَ مُعَلِّمُ اللُّغَةِ الْعَرَبِيَّةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Номи ман Омина аст ва Ториқ бародарам мебошад. Ман шогирддухтар дар марказ ҳастам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'اِسْمِي آمِنَةُ، وَطَارِقٌ أَخِي. أَنَا طَالِبَةٌ فِي الْمَرْكَزِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ин Марям аст. Ӯ хоҳар ва дугонаи нави ман аст, устоза Салмо бошад муаллимаам мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هٰذِهِ مَرْيَمُ. هِيَ أُخْتِي وَصَدِيقَتِي الْجَدِيدَةُ، وَالْأُسْتَاذَةُ سَلْمَى مُعَلِّمَتِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Салом сухани нек аст ва сухани нек садақа мебошад!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'السَّلَامُ كَلِمَةٌ طَيِّبَةٌ، وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ту аз куҷо ҳастӣ, Ёсир?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مِنْ أَيْنَ أَنْتَ يَا يَاسِرُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман аз Русия, аз шаҳри бузурге дар шарқ ҳастам. Ту аз куҷо ҳастӣ, Ториқ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَنَا مِنْ رُوسِيَا، مِنْ مَدِينَةٍ كَبِيرَةٍ فِي الشَّرْقِ. وَمِنْ أَيْنَ أَنْتَ يَا طَارِقُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман аз Мадинаи Мунаввара ҳастам ва он ватани ман аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَنَا مِنَ الْمَدِينَةِ الْمُنَوَّرَةِ، وَهِيَ وَطَنِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мошоаллоҳ! Ин сарзамини нек ва муборак аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا شَاءَ اللَّهُ! هٰذَا بَلَدٌ طَيِّبٌ وَمُبَارَكٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ту аз куҷо ҳастӣ, Марям? Ту аз шаҳр ҳастӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مِنْ أَيْنَ أَنْتِ يَا مَرْيَمُ؟ أَمِنْ مَدِينَةٍ أَنْتِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Не, ман аз деҳае дар ғарб ҳастам ва ҳоло дар ин шаҳр таҳсил мекунам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَا، أَنَا مِنْ قَرْيَةٍ فِي الْغَرْبِ، وَأَنَا الْآنَ طَالِبَةٌ فِي هٰذِهِ الْمَدِينَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ба шаҳри мо ва ба маркази мо хуш омадӣ, хоҳарам!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَهْلًا بِكِ فِي مَدِينَتِنَا وَفِي مَرْكَزِنَا يَا أُخْتِي!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё ту араб ҳастӣ, Ёсир?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ أَنْتَ عَرَبِيٌّ يَا يَاسِرُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Не, устоз, ман аз Русия (русзабон) ҳастам ва забонам русӣ аст. Оё Ториқ араб аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَا يَا أُسْتَاذُ، أَنَا رُوسِيٌّ، وَلُغَتِي الرُّوسِيَّةُ. وَهَلْ طَارِقٌ عَرَبِيٌّ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, Ториқ араб аст ва забонаш арабӣ мебошад. Забони арабӣ хеле зебо ва судманд аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، طَارِقٌ عَرَبِيٌّ، وَلُغَتُهُ الْعَرَبِيَّةُ. اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَمُفِيدَةٌ جِدًّا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё дарси арабӣ ҳоло осон аст, Марям?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلِ الدَّرْسُ الْعَرَبِيُّ سَهْلٌ الْآنَ يَا مَرْيَمُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза, Алҳамдулиллоҳ! Забони арабӣ зебо ва осон аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ، الْحَمْدُ لِلَّهِ! اللُّغَةُ الْعَرَبِيَّةُ جَمِيلَةٌ وَسَهْلَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман арабдухтар ҳастам, Марям дугонаам аст ва мо дар як синфхонаем!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَنَا عَرَبِيَّةٌ، وَمَرْيَمُ صَدِيقَتِي، وَنَحْنُ فِي فَصْلٍ وَاحِدٍ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ту фақат донишҷӯ ҳастӣ, Ториқ, ё муҳандис?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ أَنْتَ طَالِبٌ فَقَطْ يَا طَارِقُ، أَمْ مُهَنْدِسٌ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман дар шаҳр муҳандисам, падарам бошад тоҷири амин ва ростгӯст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَنَا مُهَنْدِسٌ فِي الْمَدِينَةِ، وَأَبِي تَاجِرٌ أَمِينٌ وَصَادِقٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мошоаллоҳ! Падари ман табиби моҳир аст ва бародарам нависандаи кӯшост.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا شَاءَ اللَّهُ! أَبِي طَبِيبٌ مَاهِرٌ، وَأَخِي كَاتِبٌ مُجْتَهِدٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хоҳарат чӣ кор мекунад, Марям? Оё ӯ муаллима аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا عَمَلُ أُخْتِكِ يَا مَرْيَمُ؟ هَلْ هِيَ مُعَلِّمَةٌ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Не, хоҳарам дар шаҳр табиби моҳир аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَا، أُخْتِي طَبِيبَةٌ مَاهِرَةٌ فِي الْمَدِينَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ту бошӣ шогирддухтари кӯшо ва амин ҳастӣ, Марям, Аллоҳ ба ту баракат диҳад!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنْتِ طَالِبَةٌ مُجْتَهِدَةٌ وَأَمِينَةٌ يَا مَرْيَمُ، بَارَكَ اللَّهُ فِيكِ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар маркази мо донишҷӯёни кӯшо аз шарқ ва аз ғарб таҳсил мекунанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي مَرْكَزِنَا طُلَّابٌ مُجْتَهِدُونَ مِنَ الشَّرْقِ وَمِنَ الْغَرْبِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ёсир донишҷӯи русӣ аз шаҳри бузург аст ва падараш табиби моҳир мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَاسِرٌ طَالِبٌ رُوسِيٌّ مِنْ مَدِينَةٍ كَبِيرَةٍ، وَأَبُوهُ طَبِيبٌ مَاهِرٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ториқ бошад муҳандиси араб аз Мадинаи Мунаввара аст ва ӯ дӯсти боэътимод мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَطَارِقٌ مُهَنْدِسٌ عَرَبِيٌّ مِنَ الْمَدِينَةِ الْمُنَوَّرَةِ، وَهُوَ صَدِيقٌ أَمِينٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар синфхонаи духтарон бошад Омина ва Марям ҳастанд. Марям аз деҳаи зебост ва ӯ шогирддухтари боғайрат аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَفِي فَصْلِ الطَّالِبَاتِ آمِنَةُ وَمَرْيَمُ. مَرْيَمُ مِنْ قَرْيَةٍ جَمِيلَةٍ، وَهِيَ طَالِبَةٌ مُجْتَهِدَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Забони арабӣ моро барои шиносоӣ ва бародарӣ муттаҳид мекунад ва гиромитарини мардум назди Аллоҳ парҳезгортарини онҳост.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'اللُّغَةُ الْعَرَبِيَّةُ تَجْمَعُنَا لِلتَّعَارُفِ وَالْأُخُوَّةِ، وَأَكْرَمُ النَّاسِ عِنْدَ اللَّهِ أَتْقَاهُمْ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ин чист, Ёсир? Оё ин китоб аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا هٰذَا يَا يَاسِرُ؟ أَهٰذَا كِتَابٌ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Не, ин дафтар аст. Ин дафтар нав аст ва ин китоб муфид мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَا، هٰذَا دَفْتَرٌ. هٰذَا الدَّفْتَرُ جَدِيدٌ، وَهٰذَا الْكِتَابُ مُفِيدٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ин чӣ? Ин ҷузвдони зебост, миз ва курсӣ бошанд роҳату наванд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَمَا هٰذِهِ؟ هٰذِهِ حَقِيبَةٌ جَمِيلَةٌ، وَالْمَكْتَبُ وَالْكُرْسِيُّ جَدِيدَانِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Нигар, Марям: ин тахтаи синф калон аст ва ин варақи коғаз тоза аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'انْظُرِي يَا مَرْيَمُ: هٰذِهِ السَّبُّورَةُ كَبِيرَةٌ، وَهٰذِهِ الْوَرَقَةُ نَظِيفَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза! Дар пӯшида аст ва тиреза кушода мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ! الْبَابُ مُغْلَقٌ، وَالنَّافِذَةُ مَفْتُوحَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Луғати ман дар куҷост, Ториқ? Оё он дар ҷузвдон аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَيْنَ مُعْجَمِي يَا طَارِقُ؟ هَلْ هُوَ فِي الْحَقِيبَةِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Не, луғат ин ҷо дар рӯи миз аст ва қалами ту дар зери дафтар мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَا، الْمُعْجَمُ هُنَا عَلَى الْمَكْتَبِ، وَقَلَمُكَ تَحْتَ الدَّفْتَرِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ташаккур, бародарам! Дар рӯи миз боз як варақи нави коғаз низ ҳаст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'شُكْرًا يَا أَخِي! وَعَلَى الْمَكْتَبِ وَرَقَةٌ جَدِيدَةٌ أَيْضًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Марям, ҷузвдон дар куҷост ва калид дар куҷост?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَا مَرْيَمُ، أَيْنَ الْحَقِيبَةُ وَأَيْنَ الْمِفْتَاحُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҷузвдон дар пеши курсӣ аст ва калид он ҷо дар паҳлӯи дар мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْحَقِيبَةُ أَمَامَ الْكُرْسِيِّ، وَالْمِفْتَاحُ هُنَاكَ بِجَانِبِ الْبَابِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Масҷид дар куҷост? Оё он дур аст? — Не, он наздик, дар пушти марказ аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَيْنَ الْمَسْجِدُ؟ هَلْ هُوَ بَعِيدٌ؟ — لَا، هُوَ قَرِيبٌ خَلْفَ الْمَرْكَزِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бифармоед, Ёсир ва Ториқ! Ин китобхонаи марказ аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تَفَضَّلَا يَا يَاسِرُ وَيَا طَارِقُ! هٰذِهِ مَكْتَبَةُ الْمَرْكَزِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мошоаллоҳ! Толори китобхона бузург ва зебост. Ин луғат аз они кист, устоз?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا شَاءَ اللَّهُ! قَاعَةُ الْمَكْتَبَةِ كَبِيرَةٌ وَجَمِيلَةٌ. لِمَنْ هٰذَا الْمُعْجَمُ يَا أُسْتَاذُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ин луғати муаллим аст, дар рӯи миз бошад китоби шогирд ва дафтари дарс мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هٰذَا مُعْجَمُ الْمُعَلِّمِ، وَعَلَى الْمَكْتَبِ كِتَابُ الطَّالِبِ وَدَفْتَرُ الدَّرْسِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Устоза Салмо, ин ҷузвдон дар паҳлӯи дари толор аз они кист?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَا أُسْتَاذَةُ سَلْمَى، لِمَنْ هٰذِهِ الْحَقِيبَةُ بِجَانِبِ بَابِ الْقَاعَةِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ин ҷузвдони Омина аст. Саҳифаи китобро бикушо, Марям: саволи дарс фаҳмост?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هِيَ حَقِيبَةُ آمِنَةَ. اِفْتَحِي صَفْحَةَ الْكِتَابِ يَا مَرْيَمُ: هَلْ سُؤَالُ الدَّرْسِ وَاضِحٌ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале! Саволи дарс муҳим аст ва ҷавоби устоза хеле равшан мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ! سُؤَالُ الدَّرْسِ مُهِمٌّ، وَجَوَابُ الْأُسْتَاذَةِ وَاضِحٌ جِدًّا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман Ёсир ҳастам ва ҳоло ҳамроҳи дӯстам Ториқ дар китобхонаи марказ мебошам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَنَا يَاسِرٌ، وَأَنَا الْآنَ مَعَ صَدِيقِي طَارِقٍ فِي مَكْتَبَةِ الْمَرْكَزِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Толори китобхона васеъ аст ва тирезаи толор кушода мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'قَاعَةُ الْمَكْتَبَةِ كَبِيرَةٌ، وَنَافِذَةُ الْقَاعَةِ مَفْتُوحَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар пешам мизи нав аст ва дар рӯи миз китоби забони арабӣ ва луғати судманд мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَمَامِي مَكْتَبٌ جَدِيدٌ، وَعَلَى الْمَكْتَبِ كِتَابُ اللُّغَةِ الْعَرَبِيَّةِ وَمُعْجَمٌ مُفِيدٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Забони арабӣ калиди илми нофеъ ва фаҳми Қуръони Карим мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'اللُّغَةُ الْعَرَبِيَّةُ مِفْتَاحُ الْعِلْمِ النَّافِعِ وَفَهْمِ الْقُرْآنِ الْكَرِيمِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Шогирди кӯшо ва шогирддухтари кӯшо ҳамеша мегӯянд: «Парвардигоро, илми маро биафзой!»', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الطَّالِبُ الْمُجْتَهِدُ وَالطَّالِبَةُ الْمُجْتَهِدَةُ يَقُولَانِ دَائِمًا: رَبِّ زِدْنِي عِلْمًا!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хуш омадӣ ба хонаи ман, Ёсир! Бифармо, хона дар ҳамин ошёна аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَهْلًا بِكَ يَا يَاسِرُ فِي بَيْتِي! تَفَضَّلْ، الشَّقَّةُ فِي هٰذَا الطَّابِقِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ташаккур, Ториқ! Мошоаллоҳ, зинапоя васеъ аст ва хона хеле ором мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'شُكْرًا يَا طَارِقُ! مَا شَاءَ اللَّهُ، السُّلَّمُ وَاسِعٌ، وَالشَّقَّةُ هَادِئَةٌ جِدًّا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, Алҳамдулиллоҳ. Ман ин ҷо ҳуҷраи ором дорам ва дар ҳуҷра миз ва китобҳо ҳастанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، وَالْحَمْدُ لِلَّهِ. لِي غُرْفَةٌ هَادِئَةٌ هُنَا، وَفِي الْغُرْفَةِ مَكْتَبٌ وَكُتُبٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё дар хонаат ошхонаи калон дорӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَهَلْ عِنْدَكَ مَطْبَخٌ كَبِيرٌ فِي الشَّقَّةِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ошхона каме танг аст, аммо дар пеши хона ҳавлии васеъ ва зебо вуҷуд дорад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْمَطْبَخُ ضَيِّقٌ قَلِيلًا، وَلٰكِنْ أَمَامَ الْبَيْتِ فِنَاءٌ وَاسِعٌ وَجَمِيلٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хуш омадӣ, Марям! Ин хонаи ман аст ва дар пеши хона ҳавлии ором аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَرْحَبًا بِكِ يَا مَرْيَمُ! هٰذَا بَيْتِي، وَأَمَامَ الْبَيْتِ فِنَاءٌ هَادِئٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аллоҳ ба ту баракат диҳад, Омина! Оё барои дарс хондан ҳуҷраи алоҳида дорӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَارَكَ اللَّهُ لَكِ يَا آمِنَةُ! هَلْ عِنْدَكِ غُرْفَةٌ خَاصَّةٌ لِلدَّرْسِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, дар паҳлӯи ошхона ҳуҷраи васеъ дорам ва дар он тирезаи калон ҳаст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، عِنْدِي غُرْفَةٌ وَاسِعَةٌ بِجَانِبِ الْمَطْبَخِ، وَفِيهَا نَافِذَةٌ كَبِيرَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳуҷра ҳоло тоза ва мураттаб аст, Алҳамдулиллоҳ!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْغُرْفَةُ نَظِيفَةٌ وَمُرَتَّبَةٌ الْآنَ، وَالْحَمْدُ لِلَّهِ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале! Қолини нав дар миёнаи ҳуҷра аст ва мизи калони таом дар паҳлӯи тиреза мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ! السَّجَّادَةُ الْجَدِيدَةُ فِي وَسَطِ الْغُرْفَةِ، وَالْمَائِدَةُ الْكَبِيرَةُ بِجَانِبِ النَّافِذَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Соати қадимӣ ва оина дар куҷоянд?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَيْنَ السَّاعَةُ الْقَدِيمَةُ وَالْمِرْآةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Соати қадимӣ дар рӯи девор аст ва оинаи тоза дар паҳлӯи ҷевон мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'السَّاعَةُ الْقَدِيمَةُ عَلَى الْحَائِطِ، وَالْمِرْآةُ النَّظِيفَةُ بِجَانِبِ الْخِزَانَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Нигар, Ториқ: кати нав дар паҳлӯи ҷевон аст ва мизи корӣ дар пеши тиреза мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'انْظُرْ يَا طَارِقُ: السَّرِيرُ الْجَدِيدُ بِجَانِبِ الْخِزَانَةِ، وَالْمَكْتَبُ أَمَامَ النَّافِذَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Тартиби зебо! Дар рӯи миз бошад чароғи нав ва китоби забони арабӣ гузошта шудаанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تَرْتِيبٌ جَمِيلٌ! وَعَلَى الْمَكْتَبِ الْمِصْبَاحُ الْجَدِيدُ وَكِتَابُ اللُّغَةِ الْعَرَبِيَّةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳуҷраи мураттаб барои дарс ва хониш хеле муфид аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْغُرْفَةُ الْمُرَتَّبَةُ مُفِيدَةٌ جِدًّا لِلدَّرْسِ وَالْقِرَاءَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Манзара аз тиреза чӣ қадар зебост, устоз! Ин кӯчаи васеъ ва дароз аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا أَجْمَلَ الْمَنْظَرَ مِنَ النَّافِذَةِ يَا أُسْتَاذُ! هٰذَا شَارِعٌ وَاسِعٌ وَطَوِيلٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, Ёсир. Ин маркази мо ин ҷост ва он масҷиди маҳалла он ҷост.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا يَاسِرُ. هٰذَا مَرْكَزُنَا هُنَا، وَذٰلِكَ مَسْجِدُ الْحَيِّ هُنَاكَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва он бинои баланд дар паҳлӯи масҷид чист?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَمَا تِلْكَ الْبِنَايَةُ الْعَالِيَةُ بِجَانِبِ الْمَسْجِدِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Он манораи масҷид аст! Манора баланд ва зебост, дар пеши масҷид бошад боғи ором аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تِلْكَ مِئْذَنَةُ الْمَسْجِدِ! الْمِئْذَنَةُ عَالِيَةٌ وَجَمِيلَةٌ، وَأَمَامَ الْمَسْجِدِ حَدِيقَةٌ هَادِئَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Нигаред, устоза Салмо: ин дарахти паст дар пеши дар аст ва он дарахти баланд дар боғ мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'انْظُرِي يَا أُسْتَاذَةُ سَلْمَى: هٰذِهِ شَجَرَةٌ قَصِيرَةٌ أَمَامَ الْبَابِ، وَتِلْكَ شَجَرَةٌ طَوِيلَةٌ فِي الْحَدِيقَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дуруст аст! Ва ин китобхонаи наздик аст, он бошад мактаби калон дар пушти боғ мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'صَحِيحٌ! وَهٰذِهِ مَكْتَبَةٌ قَرِيبَةٌ، وَتِلْكَ مَدْرَسَةٌ كَبِيرَةٌ خَلْفَ الْحَدِيقَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хонаи мусулмон манзили ором ва муборак аст ва ҳуҷраҳо дар он тозаву мураттабанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَيْتُ الْمُسْلِمِ سَكَنٌ هَادِئٌ وَمُبَارَكٌ، وَالْغُرَفُ فِيهِ نَظِيفَةٌ وَمُرَتَّبَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар пеши хонаам кӯчаи васеъ аст ва дар пушти он кӯча боғи зебо ва масҷиди наздик мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَمَامَ بَيْتِي شَارِعٌ وَاسِعٌ، وَخَلْفَ ذٰلِكَ الشَّارِعِ حَدِيقَةٌ جَمِيلَةٌ وَمَسْجِدٌ قَرِيبٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Вақте меҳмон ё ҳамсоя ба хона меояд, аз рӯи одоб иҷозати вуруд пурсидан ва ба аҳли хона салом додан аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'إِذَا حَضَرَ الضَّيْفُ أَوِ الْجَارُ إِلَى الْبَيْتِ، فَمِنَ الْأَدَبِ الِاسْتِئْذَانُ وَالسَّلَامُ عَلَى أَهْلِ الْبَيْتِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар ҳуҷраи осуда мизи калон барои меҳмонон, қолини тоза ва чароғи зебо гузошта шудааст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي الْغُرْفَةِ الْمُرِيحَةِ مَائِدَةٌ كَبِيرَةٌ لِلضُّيُوفِ، وَسَجَّادَةٌ نَظِيفَةٌ، وَمِصْبَاحٌ جَمِيلٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ториқ, вақти таҳорат расид. Оби ин ҷо хунук аст ё гарм?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَا طَارِقُ، حَانَ وَقْتُ الْوُضُوءِ. هَلِ الْمَاءُ هُنَا بَارِدٌ أَمْ حَارٌّ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ин оби пок ва муътадил аст ва инак сачоқи тоза дар паҳлӯи дар.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هٰذَا مَاءٌ طَاهِرٌ وَمُعْتَدِلٌ، وَهٰذِهِ مِنْشَفَةٌ نَظِيفَةٌ بِجَانِبِ الْبَابِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ташаккур, бародарам! Устози мо Мансур дар куҷост?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'شُكْرًا يَا أَخِي! أَيْنَ أُسْتَاذُنَا مَنْصُورٌ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ӯ ҳоло дар ҳуҷрааш аст. Либосаш сафед ва тоза аст ва ҷойнамозаш дар ҷузвдонаш мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هُوَ فِي غُرْفَتِهِ الْآنَ. ثَوْبُهُ أَبْيَضُ وَنَظِيفٌ، وَسَجَّادَتُهُ فِي حَقِيبَتِهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Покизагӣ дар Ислом хеле муҳим аст, Омина: покӣ нисфи имон аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الطَّهَارَةُ مُهِمَّةٌ جِدًّا فِي الْإِسْلَامِ يَا آمِنَةُ: الطُّهُورُ شَطْرُ الْإِيمَانِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза! Ҳамкурсам Марям низ ба тозагӣ эҳтиёткор аст: ҳуҷрааш мураттаб ва сачоқаш тоза аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ! وَزَمِيلَتِي مَرْيَمُ حَرِيصَةٌ عَلَى النَّظَافَةِ: غُرْفَتُهَا مُرَتَّبَةٌ، وَمِنْشَفَتُهَا نَظِيفَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Биё ба масҷид равем, Ёсир! Мо ҳамеша пеш аз азон мебароем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَيَّا بِنَا إِلَى الْمَسْجِدِ يَا يَاسِرُ! نَحْنُ نَذْهَبُ دَائِمًا قَبْلَ الْأَذَانِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мошоаллоҳ, толори масҷид васеъ аст! Меҳроб ва самти қибла дар куҷост?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا شَاءَ اللَّهُ، قَاعَةُ الْمَسْجِدِ وَاسِعَةٌ! أَيْنَ الْمِحْرَابُ وَاتِّجَاهُ الْقِبْلَةِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Меҳроб дар пеши сафи аввал аст ва имом ҳангоми намоз дар пеши саф меистад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْمِحْرَابُ أَمَامَ الصَّفِّ الْأَوَّلِ، وَالْإِمَامُ يَقِفُ أَمَامَ الصَّفِّ فِي الصَّلَاةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё пас аз намоз бо имом дарс ҳаст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَهَلْ هُنَاكَ دَرْسٌ مَعَ الْإِمَامِ بَعْدَ الصَّلَاةِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, пас аз намоз дарси кӯтоҳ ва судманд ҳаст, сипас ба хона бармегардем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، بَعْدَ الصَّلَاةِ دَرْسٌ قَصِيرٌ وَمُفِيدٌ، ثُمَّ نَرْجِعُ إِلَى الْبَيْتِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пеш аз дарс ба куҷо меравӣ, Марям?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'إِلَى أَيْنَ تَذْهَبِينَ يَا مَرْيَمُ قَبْلَ الدَّرْسِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман ба намозгоҳи занон дар масҷид меравам ва пас аз намоз дар ҳалқаи Қуръон бо устоза Салмо иштирок мекунам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَذْهَبُ إِلَى مُصَلَّى النِّسَاءِ فِي الْمَسْجِدِ، وَبَعْدَ الصَّلَاةِ أَحْضُرُ حَلْقَةَ الْقُرْآنِ مَعَ الْأُسْتَاذَةِ سَلْمَى.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳар як намоз дар Ислом дар давоми шабонарӯз вақти муайян дорад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لِكُلِّ صَلَاةٍ فِي الْإِسْلَامِ وَقْتٌ مَعْلُومٌ فِي الْيَوْمِ وَاللَّيْلَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоз: мо намози бомдодро субҳдам мехонем, сипас пагоҳӣ дарсро оғоз мекунем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذُ: نُصَلِّي صَلَاةَ الْفَجْرِ فَجْرًا، ثُمَّ نَبْدَأُ الدَّرْسَ صَبَاحًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар миёнаи рӯз намози пешин ва пас аз он намози аср аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَفِي وَسَطِ الْيَوْمِ صَلَاةُ الظُّهْرِ، وَبَعْدَهَا صَلَاةُ الْعَصْرِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Офарин ба ҳардуи шумо! Бегоҳ намози шом ва шабона намози хуфтан аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَحْسَنْتُمَا! وَمَسَاءً صَلَاةُ الْمَغْرِبِ، وَلَيْلًا صَلَاةُ الْعِشَاءِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дарсатро кай мехонӣ, Марям: пагоҳӣ ё бегоҳ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَتَى تَقْرَئِينَ دَرْسَكِ يَا مَرْيَمُ: صَبَاحًا أَمْ مَسَاءً؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман Қуръонро субҳдам пас аз намози бомдод мехонам ва калимаҳои навро бегоҳ пеш аз намози хуфтан такрор мекунам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَقْرَأُ الْقُرْآنَ فَجْرًا بَعْدَ الصَّلَاةِ، وَأُراجِعُ الْمُفْرَدَاتِ مَسَاءً قَبْلَ الْعِشَاءِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ин субҳи муборак дар маҳаллаи ороми мост.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هٰذَا صَبَاحٌ مُبَارَكٌ فِي حَيِّنَا الْهَادِئِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ториқ бо оби пок таҳорат кард, либоси сафеди тозаашро пӯшид, сипас барвақт, пеш аз азон ба масҷид рафт.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تَوَضَّأَ طَارِقٌ بِمَاءٍ طَاهِرٍ، وَلَبِسَ ثَوْبَهُ الْأَبْيَضَ النَّظِيفَ، ثُمَّ ذَهَبَ إِلَى الْمَسْجِدِ مُبَكِّرًا قَبْلَ الْأَذَانِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар дари масҷид дуои даромаданро мехонем: «Бор Илоҳо, дарҳои раҳмататро ба рӯи ман бикушо!»', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'عِنْدَ بَابِ الْمَسْجِدِ نَقُولُ دُعَاءَ الدُّخُولِ: اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Имом дар минбар аст ва донишҷӯён дар сафи аввал бо одоб ба хутба гӯш медиҳанд ва пас аз намоз аз Аллоҳ фазли Ӯро мепурсем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْإِمَامُ عَلَى الْمِنْبَرِ، وَالطُّلَّابُ فِي الصَّفِّ الْأَوَّلِ يَسْتَمِعُونَ إِلَى الْخُطْبَةِ بِأَدَبٍ، وَبَعْدَ الصَّلَاةِ نَسْأَلُ اللَّهَ مِنْ فَضْلِهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ассалому алайкум, устоз Мансур! Оё ин луғат танҳо аз як ҷилд иборат аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'السَّلَامُ عَلَيْكُمْ يَا أُسْتَاذُ مَنْصُورُ! هَلْ هٰذَا الْمُعْجَمُ جُزْءٌ وَاحِدٌ فَقَطْ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва алайкумуссалом, Ёсир. Не, ин луғат ду ҷилд дорад: ҷилди якум ва ҷилди дуюм.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَعَلَيْكُمُ السَّلَامُ يَا يَاسِرُ. لَا، هٰذَا الْمُعْجَمُ جُزْآنِ اثْنَانِ: الْجُزْءُ الْأَوَّلُ وَالْجُزْءُ الثَّانِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Олӣ! Дар ҷузвдони ман бошад ду дафтари нав ва ду қалам ҳаст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مُمْتَازٌ! وَعِنْدِي فِي الْحَقِيبَةِ دَفْتَرَانِ جَدِيدَانِ وَقَلَمَانِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аллоҳ ба ту баракат диҳад! Дар намози бомдод бошад ду ракаат аст ва пас аз он мо ду саҳифа аз китоб мехонем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَارَكَ اللَّهُ فِيكَ! وَفِي صَلَاةِ الْفَجْرِ رَكْعَتَانِ، وَبَعْدَهَا نَقْرَأُ صَفْحَتَيْنِ مِنَ الْكِتَابِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Нигар, Марям: дар ин саҳифа ду мисоли равшан ва ду сатр барои навиштан ҳаст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'انْظُرِي يَا مَرْيَمُ: فِي هٰذِهِ الصَّفْحَةِ مِثَالَانِ وَاضِحَانِ وَسَطْرَانِ لِلْكِتَابَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, дар сатри аввал бошад ду калимаи нав ҳаст. Ман мисолро як бор хондам, сипас онро ду бор хондам!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، وَفِي السَّطْرِ الْأَوَّلِ كَلِمَتَانِ جَدِيدَتَانِ. قَرَأْتُ الْمِثَالَ مَرَّةً وَاحِدَةً، ثُمَّ قَرَأْتُهُ مَرَّتَيْنِ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ториқ, дар шабонарӯз чанд намози фарзӣ ҳаст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَا طَارِقُ، كَمْ صَلَاةً مَفْرُوضَةً فِي الْيَوْمِ وَاللَّيْلَةِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар шабонарӯз панҷ намоз ҳаст, устоз.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي الْيَوْمِ وَاللَّيْلَةِ خَمْسُ صَلَوَاتٍ يَا أُسْتَاذُ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Офарин! Дар хонаи ту чанд ҳуҷра ва дар ҷевонат чанд китоб ҳаст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَحْسَنْتَ! وَكَمْ غُرْفَةً فِي شَقَّتِكَ، وَكَمْ كِتَابًا فِي خِزَانَتِكَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар хонаи ман се ҳуҷра ва дар ҷевонам ҳашт китоб ва чор луғат ҳаст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي شَقَّتِي ثَلَاثُ غُرَفٍ، وَفِي خِزَانَتِي ثَمَانِيَةُ كُتُبٍ وَأَرْبَعَةُ مَعَاجِمَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар як ҳафта чанд рӯз ҳаст, Омина?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَمْ يَوْمًا فِي الْأُسْبُوعِ يَا آمِنَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар як ҳафта ҳафт рӯз аст: шаш рӯз барои таҳсил ва кор, ва як рӯз барои истироҳат.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ: سِتَّةُ أَيَّامٍ لِلدِّرَاسَةِ وَالْعَمَلِ، وَيَوْمٌ وَاحِدٌ لِلْعُطْلَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Олӣ! Дар ин синфхона бошад нӯҳ шогирддухтар аст ва дар дарс даҳ саҳифа мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مُمْتَازٌ! وَفِي هٰذَا الْفَصْلِ تِسْعُ طَالِبَاتٍ، وَفِي الدَّرْسِ عَشَرُ صَفَحَاتٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Инак ҷадвали нави дарсҳо, Ториқ! Дарси дастури забон кай аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هٰذَا جَدْوَلُ الدُّرُوسِ الْجَدِيدُ يَا طَارِقُ! مَتَى دَرْسُ الْقَوَاعِدِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дарси дастури забон рӯзи якшанбе ва рӯзи сешанбе пагоҳӣ аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'دَرْسُ الْقَوَاعِدِ يَوْمَ الْأَحَدِ وَيَوْمَ الثُّلَاثَاءِ صَبَاحًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Рӯзи душанбе ва рӯзи чоршанбе мо чӣ дорем?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَمَاذَا عِنْدَنَا يَوْمَ الِاثْنَيْنِ وَيَوْمَ الْأَرْبِعَاءِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Рӯзи душанбе дарси хониш аст ва рӯзи чоршанбе дарси хатнависӣ ва имло.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَوْمَ الِاثْنَيْنِ دَرْسُ الْقِرَاءَةِ، وَيَوْمَ الْأَرْبِعَاءِ دَرْسُ الْكِتَابَةِ وَالْإِمْلَاءِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Такрор бо устоза Салмо кай аст, Омина?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَتَى الْمُرَاجَعَةُ مَعَ الْأُسْتَاذَةِ سَلْمَى يَا آمِنَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Такрор рӯзи панҷшанбе аст. Рӯзи ҷумъа рӯзи муборак барои намоз ва тиловати Қуръон аст, рӯзи шанбе бошад рӯзи истироҳат мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْمُرَاجَعَةُ يَوْمَ الْخَمِيسِ. وَيَوْمُ الْجُمُعَةِ يَوْمٌ مُبَارَكٌ لِلصَّلَاةِ وَقِرَاءَةِ الْقُرْآنِ، وَيَوْمُ السَّبْتِ عُطْلَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман дар хонаи ором дар наздикии масҷиди маҳалла зиндагӣ мекунам ва он манораи баландаш дар рӯбарӯи тирезаам аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَسْكُنُ فِي شَقَّةٍ هَادِئَةٍ قَرِيبَةٍ مِنْ مَسْجِدِ الْحَيِّ، وَتِلْكَ مِئْذَنَتُهُ الْعَالِيَةُ أَمَامَ نَافِذَتِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман ҳуҷраи мураттаб дорам ва дар ҷевонам даҳ китоб ва ду дафтари забони арабӣ ҳаст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لِي غُرْفَةٌ مُرَتَّبَةٌ، وَفِي خِزَانَتِي عَشَرَةُ كُتُبٍ وَدَفْتَرَانِ لِلُّغَةِ الْعَرَبِيَّةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар ҳафта ҳафт рӯз ва дар ҳар рӯз панҷ намоз аст: мо рӯзамонро субҳдам бо таҳорат, намоз ва зикри Аллоҳ оғоз мекунем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ، وَفِي كُلِّ يَوْمٍ خَمْسُ صَلَوَاتٍ: نَبْدَأُ يَوْمَنَا فَجْرًا بِالْوُضُوءِ وَالصَّلَاةِ وَذِكْرِ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Саломатӣ ва вақти холӣ ду неъмати бузурганд ва донишҷӯи фаъол вақти худро дар таҳсил ва кори судманд нигоҳ медорад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الصِّحَّةُ وَالْفَرَاغُ نِعْمَتَانِ عَظِيمَتَانِ، وَالطَّالِبُ النَّشِيطُ يُحَافِظُ عَلَى وَقْتِهِ فِي الدِّرَاسَةِ وَالْعَمَلِ النَّافِعِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Рӯзи ҷумъа бошад ба хутба гӯш медиҳем, Қуръон мехонем ва аз Аллоҳ раҳмату фазли Ӯро мепурсем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَيَوْمَ الْجُمُعَةِ نَسْتَمِعُ إِلَى الْخُطْبَةِ وَنَقْرَأُ الْقُرْآنَ، وَنَسْأَلُ اللَّهَ مِنْ رَحْمَتِهِ وَفَضْلِهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё оилаи ту калон аст, Ёсир?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ أُسْرَتُكَ كَبِيرَةٌ يَا يَاسِرُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, Алҳамдулиллоҳ! Оилаи мо калон аст: падарамон муҳандис ва модарамон муаллима мебошанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، وَالْحَمْدُ لِلَّهِ! أُسْرَتُنَا كَبِيرَةٌ: وَالِدُنَا مُهَنْدِسٌ، وَوَالِدَتُنَا مُعَلِّمَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мошоаллоҳ! Оё бародар ё хоҳар дорӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا شَاءَ اللَّهُ! وَهَلْ لَكَ أَخٌ أَوْ أُخْتٌ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, ман бародари калонӣ ва ду хоҳарча дорам. Бародари калониам табиб аст ва ман писари дуюм дар оила мебошам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، لِي أَخٌ كَبِيرٌ وَأُخْتَانِ صَغِيرَتَانِ. أَخِي الْكَبِيرُ طَبِيبٌ، وَأَنَا الِابْنُ الثَّانِي فِي الْأُسْرَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бо шумо дар хонаатон кӣ зиндагӣ мекунад, Омина?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَنْ يَسْكُنُ مَعَكُمْ فِي بَيْتِكُمْ يَا آمِنَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар хонаи мо бобо ва бибиамон ҳамроҳи падару модарам зиндагӣ мекунанд. Ман бошам духтари калонӣ дар оилаамон ҳастам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي بَيْتِنَا يَسْكُنُ جَدُّنَا وَجَدَّتُنَا مَعَ وَالِدِي وَأُمِّي. وَأَنَا الْبِنْتُ الْكَبِيرَةُ فِي أُسْرَتِنَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аллоҳ ба оилаатон баракат диҳад ва бобову бибиатро ҳифз кунад!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَارَكَ اللَّهُ فِي أُسْرَتِكُمْ وَحَفِظَ جَدَّكِ وَجَدَّتَكِ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Имрӯз мо хеле шодем, устоз! Амакам, ҳамсараш ва кӯдакашон меҳмонони хонаи мо ҳастанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْيَوْمَ نَحْنُ مَسْرُورُونَ جِدًّا يَا أُسْتَاذُ! عَمِّي وَزَوْجَتُهُ وَطِفْلُهُمَا ضُيُوفٌ فِي بَيْتِنَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мошоаллоҳ! Бо онҳо боз кӣ ҳаст, Ториқ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا شَاءَ اللَّهُ! وَمَنْ مَعَهُمْ أَيْضًا يَا طَارِقُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳамроҳи онҳо тағоям ва писаронаш ҳастанд. Онҳо муаллимон ва муҳандисони бузургворанд ва ҳамаашон ба хурдсолон меҳрубонанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَعَهُمْ خَالِي وَأَبْنَاؤُهُ. هُمْ مُعَلِّمُونَ وَمُهَنْدِسُونَ كِرَامٌ، وَكُلُّهُمْ رَحِيمٌ بِالصِّغَارِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Шумо оилаи кариму мубораке ҳастед, Аллоҳ ба шумо баракат диҳад!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَنْتُمْ أُسْرَةٌ كَرِيمَةٌ وَمُبَارَكَةٌ، بَارَكَ اللَّهُ فِيكُمْ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мо занони мусулмон, муаллимаҳо ва донишҷӯдухтарон дар як маркази таълимӣ ҳастем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَحْنُ مُسْلِمَاتٌ وَمُعَلِّمَاتٌ وَطَالِبَاتٌ فِي مَرْكَزٍ وَاحِدٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза! Муаллимаҳои ин ҷо низ бо шогирддухтарон саховатманд ва меҳрубонанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ! وَالْمُعَلِّمَاتُ هُنَا كَرِيمَاتٌ وَرَحِيمَاتٌ بِالطَّالِبَاتِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз ибодати танҳо Аллоҳ некӯкорӣ ба падару модар ва эҳсон ба он ду меояд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَعْدَ عِبَادَةِ اللَّهِ وَحْدَهُ يَأْتِي بِرُّ الْوَالِدَيْنِ وَالْإِحْسَانُ إِلَيْهِمَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Рост гуфтед, устоз! Сухани бузургворона ба падару модар ба дили падар ва дили модар шодӣ меоварад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'صَدَقْتَ يَا أُسْتَاذُ! الْقَوْلُ الْكَرِيمُ لِلْوَالِدَيْنِ يُدْخِلُ السُّرُورَ عَلَى قَلْبِ الْأَبِ وَقَلْبِ الْأُمِّ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хонаи бузурги бобоям ба хонаи мо наздик аст: мо ҳамеша бо одобу эҳтиром ба дидорбинии ӯ меравем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَبَيْتُ جَدِّي الْكَبِيرُ قَرِيبٌ مِنْ بَيْتِنَا: نَزُورُهُ دَائِمًا بِأَدَبٍ وَاحْتِرَامٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Инсони содиқ ба падару модараш некӣ мекунад ва ҳамсоягону калонсолонро эҳтиром менамояд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْإِنسَانُ الصَّادِقُ مُحْسِنٌ إِلَى وَالِدَيْهِ، وَمُحْتَرِمٌ لِجِيرَانِهِ وَكِبَارِ السِّنِّ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза! Оилаи мо ба шарофати эҳтироми падару модар ва силаи раҳм хушбахт аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ! وَأُسْرَتُنَا سَعِيدَةٌ بِبَرَكَةِ بِرِّ الْوَالِدَيْنِ وَصِلَةِ الرَّحِمِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бегоҳи рӯзи ҷумъа оилаи калони мо дар хонаи васеи бобоямон ҷамъ меояд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي مَسَاءِ يَوْمِ الْجُمُعَةِ تَجْتَمِعُ أُسْرَتُنَا الْكَبِيرَةُ فِي بَيْتِ جَدِّنَا الْوَاسِعِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ба ин дидорбинии муборак падару модарам, инчунин амак ва тағоям ҳамроҳи кӯдакони хурдсол меоянд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَحْضُرُ إِلَى هٰذِهِ الزِّيَارَةِ الْمُبَارَكَةِ وَالِدِي وَأُمِّي، وَعَمِّي وَخَالِي مَعَ الْأَطْفَالِ الصِّغَارِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бобоям пири саховатманд ва меҳрубон аст, бибиам бошад зани нек ва дилсӯзест, ки ҳамаи писарону духтаронро дӯст медорад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'جَدِّي شَيْخٌ كَرِيمٌ وَحَنُونٌ، وَجَدَّتِي امْرَأَةٌ طَيِّبَةٌ وَرَحِيمَةٌ تُحِبُّ جَمِيعَ الْأَبْنَاءِ وَالْبَنَاتِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мо якҷоя дар ҳуҷраи мураттаб менишинем ва бо муҳаббат, одоб ва сухани бузургворона суҳбат мекунем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَحْنُ نَجْلِسُ مَعًا فِي الْغُرْفَةِ الْمُرَتَّبَةِ، وَنَتَحَدَّثُ بِمَحَبَّةٍ وَأَدَبٍ وَقَوْلٍ كَرِيمٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз намози хуфтан бародари калониам оятҳое аз Қуръони Каримро мехонад ва бобоям барои оила дуои баракат дар ризқ ва саломатӣ мекунад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَعْدَ صَلَاةِ الْعِشَاءِ يَقْرَأُ أَخِي الْكَبِيرُ آيَاتٍ مِنَ الْقُرْآنِ الْكَرِيمِ، وَيَدْعُو جَدِّي لِلْأُسْرَةِ بِالْبَرَكَةِ فِي الرِّزْقِ وَالصِّحَّةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Силаи раҳм сабаби муҳаббат миёни хешовандон ва хушбахтии дилҳо дар дунё ва охират аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'صِلَةُ الرَّحِمِ سَبَبٌ لِلْمَحَبَّةِ بَيْنَ الْأَقَارِبِ وَسَعَادَةِ الْقُلُوبِ فِي الدُّنْيَا وَالْآخِرَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ба дастурхон бифармо, Ёсир! Мо нони тару тоза, гӯшти болаззат, хурмо ва асал дорем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تَفَضَّلْ إِلَى الْمَائِدَةِ يَا يَاسِرُ! عِنْدَنَا خُبْزٌ طَازَجٌ، وَلَحْمٌ طَيِّبٌ، وَتَمْرٌ وَعَسَلٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мошоаллоҳ, таом хеле бомазза аст! Оё чой хунук аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا شَاءَ اللَّهُ، الطَّعَامُ طَيِّبٌ جِدًّا! هَلِ الشَّايُ بَارِدٌ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Не, чой хунук нест, баръакс он гарм аст, шир бошад хунук ва тару тоза мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَا، الشَّايُ لَيْسَ بَارِدًا، بَلْ هُوَ حَارٌّ، وَاللَّبَنُ بَارِدٌ وَطَازَجٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Нӯши ҷон кун, Марям! Ин меваи тару тоза ва ин нӯшокии табиӣ бо асал аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تَفَضَّلِي يَا مَرْيَمُ! هٰذِهِ فَاكِهَةٌ طَازَجَةٌ، وَهٰذَا شَرَابٌ طَبِيعِيٌّ مَعَ الْعَسَلِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дастонат дард накунанд, Омина! Мева кӯҳна нест, баръакс тару тоза ва ширин аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'سَلِمَتْ يَدَاكِ يَا آمِنَةُ! الْفَاكِهَةُ لَيْسَتْ قَدِيمَةً، بَلْ هِيَ طَازَجَةٌ وَحُلْوَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Вақти хӯроки нисфирӯзӣ расид, Ториқ, ва ман пас аз дарсҳо гурусна шудаам!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'حَانَ وَقْتُ الْغَدَاءِ يَا طَارِقُ، وَأَنَا جَائِعٌ بَعْدَ الدُّرُوسِ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дастонамонро шустем ва даст ҳоло тоза аст. Пеш аз хӯрок «Бисмиллоҳ» мегӯем ва бо дасти рост мехӯрем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'غَسَلْنَا أَيْدِيَنَا، وَالْيَدُ نَظِيفَةٌ الْآنَ. قَبْلَ الطَّعَامِ نَقُولُ: بِسْمِ اللَّهِ، وَنَأْكُلُ بِالْيَمِينِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз хӯрдан ва нӯшидан, вақте инсон сер шуд, мегӯяд: «Алҳамдулиллоҳ (Шукри Аллоҳ)!»', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَبَعْدَ الطَّعَامِ وَالشَّرَابِ، إِذَا صَارَ الْإِنسَانُ شَبْعَانَ، يَقُولُ: الْحَمْدُ لِلَّهِ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Субҳ дар наҳорӣ дар рӯи дастурхон чӣ ҳаст, Омина?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَاذَا عَلَى الْمَائِدَةِ فِي الْفُطُورِ صَبَاحًا يَا آمِنَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар рӯи дастурхон табақи калоне бо нону хурмо ҳаст ва дар паҳлӯи табақ истакони шир ва қошуқи тоза барои асал мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'عَلَى الْمَائِدَةِ طَبَقٌ كَبِيرٌ فِيهِ خُبْزٌ وَتَمْرٌ، وَبِجَانِبِ الطَّبَقِ كُوبُ لَبَنٍ وَمِلْعَقَةٌ نَظِيفَةٌ لِلْعَسَلِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бегоҳ бошад мо ҳамроҳи оила пеш аз намози хуфтан хӯроки сабуки шом дорем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَفِي الْمَسَاءِ عِنْدَنَا عَشَاءٌ خَفِيفٌ مَعَ الْأُسْرَةِ قَبْلَ صَلَاةِ الْعِشَاءِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ассалому алайкум! Лутфан бигӯ, бародарам, ин себи тару тоза чанд пул аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'السَّلَامُ عَلَيْكُمْ! مِنْ فَضْلِكَ يَا أَخِي، بِكَمْ هٰذَا التُّفَّاحُ الطَّازَجُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва алайкумуссалом ва раҳматуллоҳ! Нарх имрӯз арзон аст: себ панҷ дирҳам ва биринҷ шаш дирҳам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ! السِّعْرُ رَخِيصٌ الْيَوْمَ: التُّفَّاحُ بِخَمْسَةِ دَرَاهِمَ، وَالْأَرُزُّ بِسِتَّةِ دَرَاهِمَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё равғани зайтун гарон аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَهَلْ زَيْتُ الزَّيْتُونِ غَالٍ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Не, гарон нест: ин шиша ҳамагӣ даҳ дирҳам аст. Марҳамат, бародарам!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَا، لَيْسَ غَالِيًا: هٰذِهِ الزُّجَاجَةُ بِعَشَرَةِ دَرَاهِمَ فَقَطْ. تَفَضَّلْ يَا أَخِي!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ташаккур, ҷазокаллоҳу хайран ва Аллоҳ ба тиҷоратат дар бозор баракат диҳад!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'شُكْرًا، جَزَاكَ اللَّهُ خَيْرًا وَبَارَكَ لَكَ فِي سُوقِكَ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Лутфан бигӯ, Омина, оё ин бозор ба хонаи шумо наздик аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مِنْ فَضْلِكِ يَا آمِنَةُ، هَلْ هٰذَا السُّوقُ قَرِيبٌ مِنْ بَيْتِكُمْ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, бозор наздик аст, фурӯшандаи ин ҷо ростгӯ ва боинсоф мебошад ва нархҳо гарон нестанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، السُّوقُ قَرِيبٌ، وَالْبَائِعُ هُنَا صَادِقٌ وَأَمِينٌ، وَالْأَسْعَارُ لَيْسَتْ غَالِيَةً.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҷазокиллоҳу хайран, хоҳарам!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'جَزَاكِ اللَّهُ خَيْرًا يَا أُخْتِي!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Субҳи рӯзи панҷшанбе падари Ториқ ба бозори наздики маҳалла рафт.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي صَبَاحِ يَوْمِ الْخَمِيسِ ذَهَبَ وَالِدُ طَارِقٍ إِلَى سُوقِ الْحَيِّ الْقَرِيبِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Фурӯшанда дар он бозор марди ростгӯ ва амин дар тиҷораташ мебошад, маҳсулоташ ҳалол ва тару тоза аст ва нархҳояш баланд нестанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْبَائِعُ فِي ذٰلِكَ السُّوقِ رَجُلٌ صَادِقٌ وَأَمِينٌ فِي تِجَارَتِهِ، وَطَعَامُهُ حَلَالٌ وَطَازَجٌ، وَأَسْعَارُهُ لَيْسَتْ غَالِيَةً.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Падар барои зиёфати меҳмонон биринҷ, гӯшти ҳалол, равғани зайтун, себ ва хурмо харид ва ба фурӯшанда гуфт: «Ҷазокаллоҳу хайран!»', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'اشْتَرَى الْوَالِدُ أَرُزًّا وَلَحْمًا حَلَالًا وَزَيْتَ زَيْتُونٍ وَتُفَّاحًا وَتَمْرًا لِلضِّيَافَةِ، وَقَالَ لِلْبَائِعِ: جَزَاكَ اللَّهُ خَيْرًا!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бегоҳ пас аз намози шом ба хонаи Ториқ устоз Мансур, Ёсир ва ҳамсоягон омаданд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي الْمَسَاءِ حَضَرَ الْأُسْتَاذُ مَنْصُورٌ وَيَاسِرٌ وَالْجِيرَانُ إِلَى بَيْتِ طَارِقٍ بَعْدَ صَلَاةِ الْمَغْرِبِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мизбони саховатманд меҳмононашро бо чеҳраи кушод иззат мекунад, меҳмонон бошанд пеш аз хӯроки шом «Бисмиллоҳ» мегӯянд ва бо дасти рост мехӯранд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْمُضِيفُ الْكَرِيمُ يُكْرِمُ ضُيُوفَهُ بِبَشَاشَةٍ، وَالضُّيُوفُ يَقُولُونَ قَبْلَ الْعَشَاءِ: بِسْمِ اللَّهِ، وَيَأْكُلُونَ بِالْيَمِينِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз таом меҳмонон Аллоҳро барои неъматҳояш шукр гуфтанд, сипас барои аҳли хона дуои хайру баракат карданд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَعْدَ الطَّعَامِ شَكَرَ الضُّيُوفُ اللَّهَ عَلَى نِعَمِهِ، ثُمَّ دَعَوْا لِأَهْلِ الْبَيْتِ بِالْخَيْرِ وَالْبَرَكَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Имрӯз обу ҳаво чӣ тавр аст, устоз? Осмон соф аст ва офтоб медурахшад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَيْفَ الْجَوُّ الْيَوْمَ يَا أُسْتَاذُ؟ السَّمَاءُ صَافِيَةٌ، وَالشَّمْسُ مُشْرِقَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар ин тирамоҳ ҳаво каме сард аст, аммо офтоб гарм ва форам мебошад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْجَوُّ بَارِدٌ قَلِيلًا فِي هٰذَا الْخَرِيفِ، وَلٰكِنَّ الشَّمْسَ دَافِئَةٌ وَمُرِيحَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Шабона бошад дар осмон моҳ намоён мешавад! Осмон, офтоб, моҳ ва борон нишонаҳои бузург аз оятҳои Аллоҳ мебошанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَفِي اللَّيْلِ يَظْهَرُ الْقَمَرُ فِي السَّمَاءِ! السَّمَاءُ وَالشَّمْسُ وَالْقَمَرُ وَالْمَطَرُ آيَاتٌ عَظِيمَةٌ مِنْ آيَاتِ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар сол чор фасл аст, Омина: ту тобистонро бештар дӯст медорӣ ё зимистонро?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي السَّنَةِ أَرْبَعَةُ فُصُولٍ يَا آمِنَةُ: هَلْ تُفَضِّلِينَ الصَّيْفَ أَوِ الشِّتَاءَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Тобистон гарм аст ва зимистон хунук, аммо баҳор муътадил ва зебост ва дар он борони судманд барои дарахтон меборад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الصَّيْفُ حَارٌّ، وَالشِّتَاءُ بَارِدٌ، وَلٰكِنَّ الرَّبِيعَ مُعْتَدِلٌ وَجَمِيلٌ، وَفِيهِ مَطَرٌ نَافِعٌ لِلْأَشْجَارِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ассалому алайкум, Ториқ! Боке нест, сабаби покшавӣ бошад, иншоаллоҳ. Имрӯз саломатиат чӣ тавр аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'السَّلَامُ عَلَيْكُمْ يَا طَارِقُ! لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ. كَيْفَ صِحَّتُكَ الْيَوْمَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва алайкумуссалом ва раҳматуллоҳ! Ман каме беморам ва сустӣ эҳсос мекунам, аммо пас аз дору ва истироҳат ҳолам ҳоло беҳтар аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ! أَنَا مَرِيضٌ قَلِيلًا وَأَشْعُرُ بِضَعْفٍ، وَلٰكِنَّ حَالِي أَفْضَلُ الْآنَ بَعْدَ الدَّوَاءِ وَالرَّاحَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аёдати бемор ҳаққи ту бар мост, бародарам! Аз Аллоҳи Бузург барои ту шифо ва офият мепурсем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'عِيَادَةُ الْمَرِيضِ حَقٌّ عَلَيْنَا يَا أَخِي! نَسْأَلُ اللَّهَ الْعَظِيمَ لَكَ الشِّفَاءَ وَالْعَافِيَةَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҷазокумуллоҳу хайран барои дидорбинӣ ва дуои некатон!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'جَزَاكُمُ اللَّهُ خَيْرًا عَلَى زِيَارَتِكُمْ وَدُعَائِكُمُ الطَّيِّبِ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Боке нест, Марям, сабаби покшавӣ бошад, иншоаллоҳ! Бароят асали табиӣ ва чойи гарм овардам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَا بَأْسَ عَلَيْكِ يَا مَرْيَمُ، طَهُورٌ إِنْ شَاءَ اللَّهُ! أَحْضَرْتُ لَكِ عَسَلًا طَبِيعِيًّا وَشَايًا دَافِئًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ташаккур, дугонаам! Ман ҳоло сиҳату саломатам ва фардо бо қувват ва бардам ба дарс бармегардам, иншоаллоҳ.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'شُكْرًا يَا صَدِيقَتِي! أَنَا الْآنَ بِعَافِيَةٍ، وَسَأَرْجِعُ إِلَى الدَّرْسِ غَدًا قَوِيَّةً وَنَشِيطَةً إِنْ شَاءَ اللَّهُ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Сафари мо бо забони арабӣ дар як субҳи зебои фасли тирамоҳ дар маркази илми нофеъ оғоз ёфт.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَدَأَتْ رِحْلَتُنَا مَعَ اللُّغَةِ الْعَرَبِيَّةِ فِي صَبَاحٍ جَمِيلٍ مِنْ فَصْلِ الْخَرِيفِ فِي مَرْكَزِ الْعِلْمِ النَّافِعِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар толори васеи дарсӣ Ёсир бо ҳамкурсаш Ториқ ва устоз Мансур вохӯрд, дар толори духтарон бошад Марям бо дугонааш Омина ва устоза Салмо шинос шуд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي قَاعَةِ الدَّرْسِ الْوَاسِعَةِ التَقَى يَاسِرٌ بِزَمِيلِهِ طَارِقٍ وَبِالْأُسْتَاذِ مَنْصُورٍ، وَفِي قَاعَةِ الطَّالِبَاتِ التَقَتْ مَرْيَمُ بِصَدِيقَتِهَا آمِنَةَ وَبِالْأُسْتَاذَةِ سَلْمَى.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳамаи онҳо аз кишварҳо ва шаҳрҳои гуногунанд, аммо ҳадафашон ягона аст: фаҳмидани Қуръони Карим ва Суннати Набавӣ ба забони арабии равшан.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْجَمِيعُ مِنْ بُلْدَانٍ وَمُدُنٍ مُخْتَلِفَةٍ، وَلٰكِنَّ هَدَفَهُمْ وَاحِدٌ: فَهْمُ الْقُرْآنِ الْكَرِيمِ وَالسُّنَّةِ النَّبَوِيَّةِ بِلِسَانٍ عَرَبِيٍّ مُبِينٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар ҳар рӯз аз ҳафт рӯзи ҳафта шогирдон ва шогирддухтарон покизагӣ ва панҷ намози фарзиро дар вақтҳои муқарраршудаи онҳо риоя мекунанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي كُلِّ يَوْمٍ مِنَ الْأَيَّامِ السَّبْعَةِ يُحَافِظُ الطُّلَّابُ وَالطَّالِبَاتُ عَلَى الطَّهَارَةِ وَالصَّلَوَاتِ الْخَمْسِ فِي أَوْقَاتِهَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пеш аз дарс онҳо калимаҳои навро дар китобхона мехонанд ва дар рӯи мизҳояшон ду дафтар, луғат ва қаламҳои ба тартиб гузошташуда ҳаст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'قَبْلَ الدَّرْسِ يَقْرَؤُونَ الْمُفْرَدَاتِ الْجَدِيدَةَ فِي الْمَكْتَبَةِ، وَعَلَى مَكَاتِبِهِمْ دَفْتَرَانِ وَمُعْجَمٌ وَأَقْلَامٌ مُرَتَّبَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар хона бошад падару модар, меҳмонон ва ҳамсоягонро бо сухани бузургворона ва зиёфати ҳалолу пок иззат мекунанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَفِي الْبَيْتِ يُكْرِمُونَ الْوَالِدَيْنِ وَالضُّيُوفَ وَالْجِيرَانَ بِقَوْلٍ كَرِيمٍ وَطَعَامٍ حَلَالٍ طَيِّبٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳамкорӣ миёни ҳамкурсон, аёдати бемор ва дуои шифо аз зеботарин самараҳои бародарии исломӣ мебошанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'التَّعَاوُنُ بَيْنَ الزُّمَلَاءِ وَعِيَادَةُ الْمَرِيضِ وَالدُّعَاءُ بِالشِّفَاءِ مِنْ أَجْمَلِ ثِمَارِ الْأُخُوَّةِ الْإِسْلَامِيَّةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳоло мо ба анҷоми Сатҳи Якум расидем: роҳ душвор нест ва мо ба муваффақият дар имтиҳони ҷамъбастӣ омодаем, иншоаллоҳ!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْآنَ نَحْنُ فِي نِهَايَةِ الْمُسْتَوَى الْأَوَّلِ: الطَّرِيقُ لَيْسَ صَعْبًا، وَنَحْنُ مُسْتَعِدُّونَ لِلنَّجَاحِ فِي الِاخْتِبَارِ الشَّامِلِ إِنْ شَاءَ اللَّهُ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳамду сано бар Аллоҳе, ки ба неъмати Ӯ корҳои нек ба анҷом мерасанд! Имрӯз шумо сию шаш дарси Сатҳи Якумро хатм кардед.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ! الْيَوْمَ أَتْمَمْتُمْ سِتَّةً وَثَلَاثِينَ دَرْسًا فِي الْمُسْتَوَى الْأَوَّلِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Талаби илм ба имони содиқ, сабри зебо ва қадамҳои устувори ҳаррӯза ниёз дорад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'طَلَبُ الْعِلْمِ يَحْتَاجُ إِلَى إِيمَانٍ صَادِقٍ، وَصَبْرٍ جَمِيلٍ، وَخُطْوَاتٍ ثَابِتَةٍ فِي كُلِّ يَوْمٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳар калимаи нави арабӣ калидест барои зинаи нави фаҳм ва ҳикмат.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كُلُّ كَلِمَةٍ عَرَبِيَّةٍ جَدِيدَةٍ هِيَ مِفْتَاحٌ لِدَرَجَةٍ جَدِيدَةٍ مِنَ الْفَهْمِ وَالْحِكْمَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Акнун шумо ҷумлаҳо ва матнҳои пайвастаи арабиро мехонед, муколамаҳо, оятҳо ва ҳадисҳои саҳеҳи набавиро мефаҳмед.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَنْتُمُ الْآنَ تَقْرَؤُونَ الْجُمَلَ وَالنُّصُوصَ الْعَرَبِيَّةَ، وَتَفْهَمُونَ الْحِوَارَاتِ وَالْآيَاتِ وَالْأَحَادِيثَ النَّبَوِيَّةَ الصَّحِيحَةَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар Сатҳи Дуюм шумо низоми феъли арабиро дар замони гузашта, ҳозираву оянда ва сиғаи амр ба таври муфассал ва равшан меомӯзед.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي الْمُسْتَوَى الثَّانِي سَتَدْرُسُونَ نِظَامَ الْفِعْلِ الْعَرَبِيِّ فِي الْمَاضِي وَالْمُضَارِعِ وَالْأَمْرِ بِتَفْصِيلٍ وَوُضُوحٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аз Аллоҳ барои шумо дар имтиҳони хатмии ниҳоӣ тавфиқ ва дурустӣ мепурсем ва ҳамеша мегӯем: «Парвардигоро, илми маро биафзой!»', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَسْأَلُ اللَّهَ لَكُمُ التَّوْفِيقَ وَالسَّدَادَ فِي الِاخْتِبَارِ النِّهَائِيِّ، وَنَقُولُ دَائِمًا: رَبِّ زِدْنِي عِلْمًا!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман барвақт, пеш аз намози бомдод бедор мешавам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَنَا أَسْتَيْقِظُ مُبَكِّرًا قَبْلَ صَلَاةِ الْفَجْرِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман низ барвақт бедор мешавам: бо оби сард таҳорат мекунам ва намози бомдодро дар масҷид мехонам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنَا أَسْتَيْقِظُ مُبَكِّرًا، أَتَوَضَّأُ بِمَاءٍ بَارِدٍ وَأُصَلِّي الْفَجْرَ فِي الْمَسْجِدِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз намоз бошад як саҳифа аз Қуръони Карим мехонам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَبَعْدَ الصَّلَاةِ أَقْرَأُ صَفْحَةً مِنَ الْقُرْآنِ الْكَرِيمِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мо дар хона наҳорӣ мехӯрем, сипас ба маркази таълимӣ меравем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَحْنُ نَتَنَاوَلُ الْفُطُورَ فِي الْبَيْتِ، ثُمَّ نَذْهَبُ إِلَى الْمَرْكَزِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мошоаллоҳ! Мо рӯзамонро бо зикри Аллоҳ ва талаби илм оғоз мекунем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا شَاءَ اللَّهُ! نَحْنُ نَبْدَأُ يَوْمَنَا بِذِكْرِ اللَّهِ وَطَلَبِ الْعِلْمِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Алҳамдулиллоҳ, мо ин реҷаи зеборо дӯст медорем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْحَمْدُ لِلَّهِ، نَحْنُ نُحِبُّ هٰذَا النِّظَامَ الْجَمِيلَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз намози бомдод чӣ кор мекунӣ, Ёсир?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَاذَا تَفْعَلُ بَعْدَ الْفَجْرِ يَا يَاسِرُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар ҳуҷраам менишинам, дарсро мехонам ва вазифаи хонагиро менависам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَجْلِسُ فِي غُرْفَتِي، أَقْرَأُ الدَّرْسَ وَأَكْتُبُ الْوَاجِبَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё пеш аз баромадан чой менӯшӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ تَشْرَبُ الشَّايَ قَبْلَ الْخُرُوجِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, хурмо мехӯрам ва чой менӯшам, сипас ба марказ мебароям.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، آكُلُ التَّمْرَ وَأَشْرَبُ الشَّايَ، ثُمَّ أَخْرُجُ إِلَى الْمَرْكَزِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ту чӣ, Марям, пагоҳӣ чӣ кор мекунӣ? Калимаҳои навро менависӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنْتِ يَا مَرْيَمُ، مَاذَا تَفْعَلِينَ فِي الصَّبَاحِ؟ هَلْ تَكْتُبِينَ الْكَلِمَاتِ الْجَدِيدَةَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза, калимаҳоро дар дафтар менависам ва дарсро такрор мекунам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ، أَكْتُبُ الْكَلِمَاتِ فِي الدَّفْتَرِ وَأُرَاجِعُ الدَّرْسَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Падарам дар беморхона кор мекунад ва ӯ пагоҳӣ аз хона мебарояд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَبِي يَعْمَلُ فِي الْمُسْتَشْفَى، وَهُوَ يَخْرُجُ مِنَ الْبَيْتِ صَبَاحًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Модарат чӣ кор мекунад, Омина?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَمَاذَا تَفْعَلُ وَالِدَتُكِ يَا آمِنَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Модарам наҳорӣ тайёр мекунад ва хонаро ба тартиб меорад, сипас Қуръон мехонад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أُمِّي تُعِدُّ الْفُطُورَ وَتُرَتِّبُ الْبَيْتَ، ثُمَّ تَقْرَأُ الْقُرْآنَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бародарат Ёсир чӣ? Оё ӯ ҳар рӯз забони арабиро меомӯзад?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَخُوكِ يَاسِرٌ؟ هَلْ يَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ كُلَّ يَوْمٍ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, Ёсир забони арабиро меомӯзад ва пас аз намози бомдод китобашро мекушояд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، يَاسِرٌ يَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ وَيَفْتَحُ كِتَابَهُ بَعْدَ الْفَجْرِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аллоҳ ба оилаат баракат диҳад! Дар хондани Қуръон дар вақти бомдод баракати бузург аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَارَكَ اللَّهُ فِي أُسْرَتِكِ! قِرَاءَةُ الْقُرْآنِ فِي الْفَجْرِ فِيهَا بَرَكَةٌ عَظِيمَةٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳар субҳ оилаи Ёсир пеш аз намози бомдод бедор мешавад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي كُلِّ صَبَاحٍ تَسْتَيْقِظُ أُسْرَةُ يَاسِرٍ قَبْلَ صَلَاةِ الْفَجْرِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Падар ва Ёсир таҳорат мекунанд ва ба масҷиди наздик мераванд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَتَوَضَّأُ الْأَبُ وَيَاسِرٌ وَيَذْهَبَانِ إِلَى الْمَسْجِدِ الْقَرِيبِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Модар ва Омина бошанд дар хона намоз мехонанд, сипас Омина як саҳифа Қуръон мехонад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَتُصَلِّي الْأُمُّ وَآمِنَةُ فِي الْبَيْتِ، ثُمَّ تَقْرَأُ آمِنَةُ صَفْحَةً مِنَ الْقُرْآنِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз он модар наҳории болаззат омода мекунад: хурмо, нон, асал ва чой.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَعْدَ ذٰلِكَ تُعِدُّ الْأُمُّ الْفُطُورَ الطَّيِّبَ: التَّمْرَ وَالْخُبْزَ وَالْعَسَلَ وَالشَّايَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оила гирди дастурхон менишинад ва мегӯяд: «Бисмиллоҳ».', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تَجْلِسُ الْأُسْرَةُ حَوْلَ الْمَائِدَةِ وَتَقُولُ: بِسْمِ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Падар ба кораш ба беморхона мебарояд, Ёсир ва Омина бошанд бо бардамӣ ба дарс равона мешаванд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَخْرُجُ الْأَبُ إِلَى عَمَلِهِ فِي الْمُسْتَشْفَى، وَيَذْهَبُ يَاسِرٌ وَآمِنَةُ إِلَى الدَّرْسِ بِنَشَاطٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё дарси навро мефаҳмӣ, Ториқ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ تَفْهَمُ الدَّرْسَ الْجَدِيدَ يَا طَارِقُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоз, онро хуб мефаҳмам ва шарҳро бо диққат гӯш мекунам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذُ، أَفْهَمُهُ جَيِّدًا وَأَسْمَعُ الشَّرْحَ بِانْتِبَاهٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман калимаҳои навро аз ёд мекунам ва онҳоро ҳар рӯз такрор мекунам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَنَا أَحْفَظُ الْكَلِمَاتِ الْجَدِيدَةَ وَأُكَرِّرُهَا كُلَّ يَوْمٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Офарин ба ҳардуятон! Ту бо оилаат ба арабӣ суҳбат мекунӣ, Ёсир?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَحْسَنْتُمَا! هَلْ تَتَكَلَّمُ الْعَرَبِيَّةَ مَعَ أُسْرَتِكَ يَا يَاسِرُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, ман бо хоҳарам Омина ба арабӣ суҳбат мекунам ва аз ӯ дар бораи калимаҳо мепурсам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، أَتَكَلَّمُ الْعَرَبِيَّةَ مَعَ أُخْتِي آمِنَةَ وَأَسْأَلُهَا عَنِ الْكَلِمَاتِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Вақте калимаи душвореро вомехӯрам, аз муаллим мепурсам ва онро дар дафтар менависам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَعِنْدَمَا أَجِدُ كَلِمَةً صَعْبَةً، أَسْأَلُ الْمُعَلِّمَ وَأَكْتُبُهَا فِي الدَّفْتَرِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Шогирддухтари кӯшо ба дарс дер намемонад ва бе сабаби узрнок дарсро намегузаронад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الطَّالِبَةُ الْمُجْتَهِدَةُ لَا تَتَأَخَّرُ عَنِ الدَّرْسِ وَلَا تَغِيبُ بِدُونِ عُذْرٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза, ман дер намемонам ва вазифаи хонагиамро фаромӯш намекунам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ، أَنَا لَا أَتَأَخَّرُ وَلَا أَنْسَى وَاجِبِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва мо дар вақти шарҳ сухан намегӯем, балки бодиққат гӯш мекунем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَنَحْنُ لَا نَتَكَلَّمُ أَثْنَاءَ الشَّرْحِ، بَلْ نَسْتَمِعُ جَيِّدًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Олӣ! Вақте дарсро ҳар рӯз такрор мекунем, он душвор нест.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مُمْتَازٌ! الدَّرْسُ لَيْسَ صَعْبًا عِنْدَمَا نُرَاجِعُهُ كُلَّ يَوْمٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва мӯъмин ҳаргиз дурӯғ намегӯяд ва ҳамеша рост мегӯяд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَالْمُؤْمِنُ لَا يَكْذِبُ أَبَدًا وَيَقُولُ الصِّدْقَ دَائِمًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар китобхона чиро меҷӯӣ, Ёсир?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'عَمَّ تَبْحَثُ فِي الْمَكْتَبَةِ يَا يَاسِرُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман луғати арабӣ ва китобе дар бораи дастури забон меҷӯям.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَبْحَثُ عَنْ مُعْجَمٍ عَرَبِيٍّ وَعَنْ كِتَابٍ فِي النَّحْوِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Чаро забони арабиро бо чунин кӯшиш меомӯзӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لِمَاذَا تَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ بِهٰذَا الاِجْتِهَادِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман онро меомӯзам, зеро он забони Қуръони Карим ва Суннати Набавӣ аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَدْرُسُهَا لِأَنَّهَا لُغَةُ الْقُرْآنِ الْكَرِيمِ وَالسُّنَّةِ النَّبَوِيَّةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Офарин, Ёсир! Мо ба Қуръон гӯш медиҳем ва дар бораи маъноҳои он меандешем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَحْسَنْتَ يَا يَاسِرُ! نَحْنُ نَسْتَمِعُ إِلَى الْقُرْآنِ وَنُفَكِّرُ فِي مَعَانِيهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ториқ ва Марям талаби илми нофеъро дӯст медоранд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يُحِبُّ طَارِقٌ وَمَرْيَمُ طَلَبَ الْعِلْمِ النَّافِعِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пагоҳӣ Ториқ барвақт ба толор ворид мешавад ва ба дарс дер намемонад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي الصَّبَاحِ يَدْخُلُ طَارِقٌ الْقَاعَةَ مُبَكِّرًا وَلَا يَتَأَخَّرُ عَنِ الدَّرْسِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ӯ ба шарҳи устоз Мансур бодиққат гӯш медиҳад ва қайдҳои муфидро дар дафтараш менависад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَسْتَمِعُ إِلَى شَرْحِ الْأُسْتَاذِ مَنْصُورٍ، وَيَكْتُبُ الْفَوَائِدَ فِي دَفْتَرِهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Марям бошад пас аз дарс ба китобхона меравад ва китобҳои судмандро меҷӯяд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَمَرْيَمُ تَذْهَبُ إِلَى الْمَكْتَبَةِ بَعْدَ الدَّرْسِ، وَتَبْحَثُ عَنْ كُتُبٍ مُفِيدَةٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ӯ калимаҳои навро аз ёд мекунад ва онҳоро фаромӯш намекунад, зеро ҳар бегоҳ онҳоро такрор мекунад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هِيَ تَحْفَظُ الْكَلِمَاتِ الْجَدِيدَةَ وَلَا تَنْسَاهَا لِأَنَّهَا تُرَاجِعُهَا كُلَّ مَسَاءٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Донишҷӯён медонанд, ки роҳи илм ба сабр ва кӯшиш ниёз дорад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَعْلَمُ الطُّلَّابُ أَنَّ طَرِيقَ الْعِلْمِ يَحْتَاجُ إِلَى الصَّبْرِ وَالِاجْتِهَادِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳоло соат чанд аст, Ториқ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَمِ السَّاعَةُ الْآنَ يَا طَارِقُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳоло соат ҳафту ним (7:30)-и пагоҳӣ аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'السَّاعَةُ الْآنَ السَّابِعَةُ وَالنِّصْفُ صَبَاحًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дарси арабӣ соати чанд оғоз мешавад?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي أَيِّ سَاعَةٍ يَبْدَأُ دَرْسُ الْعَرَبِيَّةِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Он соати 8:15 (ҳашту понздаҳ) оғоз мешавад ва соати 9:45 (понздаҳ дақиқа кам даҳ) ба анҷом мерасад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَبْدَأُ فِي السَّاعَةِ الثَّامِنَةِ وَالرُّبْعِ، وَيَنْتَهِي فِي السَّاعَةِ الْعَاشِرَةِ إِلَّا رُبْعًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Вақти кофӣ дорем, биё ҳоло бароем!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَعَنَا وَقْتٌ كَافٍ، هَيَّا نَخْرُجُ الْآنَ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Чӣ тавр ба маркази таълимӣ меравӣ, Омина?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَيْفَ تَذْهَبِينَ إِلَى الْمَرْكَزِ يَا آمِنَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хонаи мо наздик аст, бинобар ин ман то марказ даҳ дақиқа пиёда меравам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَيْتُنَا قَرِيبٌ، فَأَنَا أَمْشِي إِلَى الْمَرْكَزِ عَشْرَ دَقَائِقَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хонаи мо бошад каме дур аст, бинобар ин ман дар истгоҳ автобусро интизор мешавам ва ба он савор мешавам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَمَّا بَيْتُنَا فَبَعِيدٌ قَلِيلًا، لِذٰلِكَ أَنْتَظِرُ الْحَافِلَةَ عِنْدَ الْمَحَطَّةِ وَأَرْكَبُهَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз дарсҳо кай ба хона мерасӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَتَى تَصِلِينَ إِلَى الْبَيْتِ بَعْدَ الدُّرُوسِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пеш аз намози пешин бо мошин ҳамроҳи падарам ба хона бармегардам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَرْجِعُ إِلَى الْبَيْتِ بِالسَّيَّارَةِ مَعَ وَالِدِي قَبْلَ صَلَاةِ الظُّهْرِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Эй донишҷӯён, шумо забони арабиро меомӯзед ва вазифаҳоро бо ҷиддият менависед — мақсади шумо чист?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَا طُلَّابُ، أَنْتُمْ تَدْرُسُونَ الْعَرَبِيَّةَ وَتَكْتُبُونَ الْوَاجِبَاتِ بِجِدٍّ، مَا هَدَفُكُمْ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мо забони арабиро меомӯзем, то Қуръонро бифаҳмем ва китобҳои илмро бихонем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَحْنُ نَدْرُسُ الْعَرَبِيَّةَ لِنَفْهَمَ الْقُرْآنَ وَنَقْرَأَ كُتُبَ الْعِلْمِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Донишҷӯён дар маркази мо вақти худро нигоҳ медоранд ва корҳои нек анҷом медиҳанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَالطُّلَّابُ فِي مَرْكَزِنَا يَحْفَظُونَ أَوْقَاتَهُمْ وَيَعْمَلُونَ الصَّالِحَاتِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, онҳо ба масҷид мераванд, то намоз бихонанд, ва меомӯзанд, то ба уммати худ фоида расонанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، هُمْ يَذْهَبُونَ إِلَى الْمَسْجِدِ لِيُصَلُّوا وَيَتَعَلَّمُونَ لِيَنْفَعُوا أُمَّتَهُمْ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳар рӯз Ёсир пеш аз намози бомдод бедор мешавад, таҳорат мекунад ва ба масҷид меравад, то бо ҷамоат намоз бихонад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَسْتَيْقِظُ يَاسِرٌ كُلَّ يَوْمٍ قَبْلَ الْفَجْرِ، يَتَوَضَّأُ وَيَذْهَبُ إِلَى الْمَسْجِدِ لِيُصَلِّيَ مَعَ الْجَمَاعَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз намоз як саҳифа Қуръон мехонад ва ҳамроҳи оилааш наҳорӣ мехӯрад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَعْدَ الصَّلَاةِ يَقْرَأُ صَفْحَةً مِنَ الْقُرْآنِ وَيَتَنَاوَلُ الْفُطُورَ مَعَ أُسْرَتِهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Соати 7:30 ӯ аз хона мебарояд ва ҳамроҳи хоҳараш Омина пиёда ба маркази таълимӣ меравад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي السَّاعَةِ السَّابِعَةِ وَالنِّصْفِ يَخْرُجُ مِنَ الْبَيْتِ وَيَمْشِي إِلَى الْمَرْكَزِ مَعَ أُخْتِهِ آمِنَةَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дарс соати 8:15 оғоз мешавад; донишҷӯён ба шарҳ бодиққат гӯш медиҳанд ва дар вақти он сухан намегӯянд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَبْدَأُ الدَّرْسُ فِي الثَّامِنَةِ وَالرُّبْعِ؛ يَسْتَمِعُ الطُّلَّابُ إِلَى الشَّرْحِ وَلَا يَتَكَلَّمُونَ أَثْنَاءَهُ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз намози пешин Ёсир ба хона бармегардад, каме истироҳат мекунад, сипас вазифаи хонагиро менависад ва калимаҳоро такрор мекунад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَعْدَ الظُّهْرِ يَرْجِعُ يَاسِرٌ إِلَى الْبَيْتِ، يَسْتَرِيحُ قَلِيلًا، ثُمَّ يَكْتُبُ الْوَاجِبَ وَيُرَاجِعُ الْكَلِمَاتِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бегоҳ бо падару модараш менишинад ва Аллоҳро барои неъмати илм ва саломатӣ шукр мегӯяд, сипас барвақт ба хоб меравад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي الْمَسَاءِ يَجْلِسُ مَعَ وَالِدَيْهِ وَيَشْكُرُ اللَّهَ عَلَى نِعْمَةِ الْعِلْمِ وَالصِّحَّةِ، ثُمَّ يَنَامُ مُبَكِّرًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дирӯз пас аз намози пешин Ёсир ба куҷо рафт?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَيْنَ ذَهَبَ يَاسِرٌ أَمْسِ بَعْدَ الظُّهْرِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ёсир ба китобхонаи калон рафт ва китоби судманде хонд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'ذَهَبَ يَاسِرٌ إِلَى الْمَكْتَبَةِ الْكَبِيرَةِ وَقَرَأَ كِتَابًا نَافِعًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё ӯ вазифаи хонагиро пеш аз намози шом навишт?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَهَلْ كَتَبَ الْوَاجِبَ قَبْلَ الْمَغْرِبِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, вазифаро навишт, сипас бегоҳ ба хона баргашт.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، كَتَبَ الْوَاجِبَ ثُمَّ رَجَعَ إِلَى الْبَيْتِ مَسَاءً.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Омина бошад ба дарс барвақт омад ва қоидаро хуб фаҳмид.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَمَّا آمِنَةُ فَحَضَرَتِ الدَّرْسَ مُبَكِّرَةً وَفَهِمَتِ الْقَاعِدَةَ جَيِّدًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, ва ба хоҳараки хурдсолаш дар хондани сураи нав кумак кард.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، وَسَاعَدَتْ أُخْتَهَا الصَّغِيرَةَ فِي قِرَاءَةِ السُّورَةِ الْجَدِيدَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё дирӯз калимаҳои навро аз ёд кардӣ, Ториқ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ حَفِظْتَ الْكَلِمَاتِ الْجَدِيدَةَ أَمْسِ يَا طَارِقُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоз, калимаҳоро аз ёд кардам ва сабти овозиро ду бор гӯш кардам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذُ، حَفِظْتُ الْكَلِمَاتِ وَسَمِعْتُ التَّسْجِيلَ الصَّوْتِيَّ مَرَّتَيْنِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Офарин! Мисолҳоро дар куҷо навиштӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَحْسَنْتَ! وَأَيْنَ كَتَبْتَ الْأَمْثِلَةَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мисолҳоро дар дафтари навам навиштам ва тамоми дарсро такрор кардам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَتَبْتُ الْأَمْثِلَةَ فِي دَفْتَرِي الْجَدِيدِ وَرَاجَعْتُ الدَّرْسَ كُلَّهُ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ту чӣ, Марям, дирӯз бегоҳ чӣ хондӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنْتِ يَا مَرْيَمُ، مَاذَا قَرَأْتِ مَسَاءَ أَمْسِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Сураи «Ал-Каҳф»-ро хондам ва бо модарам чой нӯшидам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'قَرَأْتُ سُورَةَ الْكَهْفِ وَشَرِبْتُ الشَّايَ مَعَ وَالِدَتِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дирӯз пас аз намози аср китобамро дар масҷид фаромӯш кардам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَمْسِ نَسِيتُ كِتَابِي فِي الْمَسْجِدِ بَعْدَ صَلَاةِ الْعَصْرِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё онро ҷустуҷӯ кардӣ? Ва оё онро ёфтӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ بَحَثْتَ عَنْهُ؟ وَهَلْ وَجَدْتَهُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, ба масҷид баргаштам — имом онро ёфта буд ва ба ман дод.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، رَجَعْتُ إِلَى الْمَسْجِدِ، فَوَجَدَهُ الْإِمَامُ وَأَعْطَانِي إِيَّاهُ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Алҳамдулиллоҳ! Бе шак, ту хеле шод шудӣ.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْحَمْدُ لِلَّهِ! لَا شَكَّ أَنَّكَ فَرِحْتَ كَثِيرًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хеле шод шудам, ба имом ташаккур гуфтам ва Аллоҳро барои неъматҳояш шукр кардам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فَرِحْتُ كَثِيرًا وَشَكَرْتُ الْإِمَامَ وَشَكَرْتُ اللَّهَ عَلَى نِعَمِهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Офарин, Ёсир! Зеро шукргузорӣ сабаби афзудани неъматҳост, чунонки Аллоҳи Таоло дар Китобаш ваъда додааст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَحْسَنْتَ يَا يَاسِرُ، فَالشُّكْرُ سَبَبٌ لِزِيَادَةِ النِّعَمِ كَمَا وَعَدَ اللَّهُ تَعَالَى فِي كِتَابِهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дирӯз бегоҳ пас аз намози шом ҳамроҳи хоҳарам Омина ба хонаи бобоям рафтам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي مَسَاءِ أَمْسِ زُرْتُ بَيْتَ جَدِّي مَعَ أُخْتِي آمِنَةَ بَعْدَ صَلَاةِ الْمَغْرِبِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бобоям дарро бо табассуми зебо кушод ва моро бо шодии бузург пешвоз гирифт.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فَتَحَ جَدِّي الْبَابَ بِابْتِسَامَةٍ جَمِيلَةٍ وَاسْتَقْبَلَنَا بِفَرَحٍ كَبِيرٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бибиам чой ва хурмо омода кард ва ҳама дар ҳуҷраи ором нишастанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَعَدَّتْ جَدَّتِي الشَّايَ وَالتَّمْرَ، فَجَلَسَ الْجَمِيعُ فِي الْغُرْفَةِ الْهَادِئَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мусҳафро кушодам ва як саҳифа аз сураи «Иброҳим» хондам, сипас бобоям қироати маро шунид ва як калимаро бароям ислоҳ кард.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فَتَحْتُ الْمُصْحَفَ وَقَرَأْتُ صَفْحَةً مِنْ سُورَةِ إِبْرَاهِيمَ، ثُمَّ سَمِعَ جَدِّي قِرَاءَتِي وَصَحَّحَ لِي كَلِمَةً وَاحِدَةً.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бобоям гуфт: «Писарам, Паёмбар ﷺ фармудааст: беҳтарини шумо касест, ки Қуръонро омӯхтааст ва ба дигарон омӯзондааст».', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'قَالَ جَدِّي: يَا بُنَيَّ، قَالَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ба бобоям барои насиҳати гаронбаҳояш ташаккур гуфтам ва хушҳол ба хона баргаштам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'شَكَرْتُ جَدِّي عَلَى نَصِيحَتِهِ الْغَالِيَةِ وَرَجَعْتُ إِلَى الْبَيْتِ سَعِيدًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар рӯзи истироҳат ба куҷо рафтед, донишҷӯён?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَيْنَ ذَهَبْتُمْ يَوْمَ الْعُطْلَةِ يَا طُلَّابُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мо якҷоя ба масҷиди ҷомеъ рафтем ва он ҷо намози пешинро хондем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'ذَهَبْنَا مَعًا إِلَى الْمَسْجِدِ الْجَامِعِ وَصَلَّيْنَا الظُّهْرَ هُنَاكَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз намоз ба китобхонаи масҷид даромадем ва қиссаҳои судманд хондем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَعْدَ الصَّلَاةِ دَخَلْنَا مَكْتَبَةَ الْمَسْجِدِ وَقَرَأْنَا قِصَصًا نَافِعَةً.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Донишҷӯёни нав чӣ кор карданд? Оё онҳо бо шумо иштирок карданд?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَمَاذَا فَعَلَ الطُّلَّابُ الْجُدُدُ؟ هَلْ شَارَكُوا مَعَكُمْ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, онҳо барвақт омаданд, бо мо нишастанд ва қайдҳои муфиди зиёде навиштанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، حَضَرُوا مُبَكِّرِينَ، جَلَسُوا مَعَنَا وَكَتَبُوا فَوَائِدَ كَثِيرَةً.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мошоаллоҳ! Ҳамаатон офарин, Аллоҳ ба вақтҳоятон баракат диҳад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا شَاءَ اللَّهُ! أَحْسَنْتُمْ جَمِيعًا، بَارَكَ اللَّهُ فِي أَوْقَاتِكُمْ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Чаро дирӯз ба дарс наомадӣ, Омина?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لِمَاذَا مَا حَضَرْتِ الدَّرْسَ أَمْسِ يَا آمِنَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бубахшед, устоза, каме хастагӣ ҳис кардам ва аз хона набаромадам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'عَفْوًا يَا أُسْتَاذَةُ، شَعَرْتُ بِتَعَبٍ قَلِيلٍ فَمَا خَرَجْتُ مِنَ الْبَيْتِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аллоҳ туро шифо ва офият диҳад! Оё тамоми дарсро аз даст додӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'شَفَاكِ اللَّهُ وَعَافَاكِ! هَلْ فَاتَكِ الدَّرْسُ كُلُّهُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дарсро фаромӯш накардам, устоза: баръакс, сабтро гӯш кардам ва вазифаи хонагиро навиштам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا نَسِيتُ الدَّرْسَ يَا أُسْتَاذَةُ، بَلْ سَمِعْتُ التَّسْجِيلَ وَكَتَبْتُ الْوَاجِبَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дирӯз акси дафтарро ба ӯ фиристодам, бинобар ин аз гурӯҳ ақиб намонд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَرْسَلْتُ لَهَا صُورَةَ الدَّفْتَرِ أَمْسِ، فَمَا تَأَخَّرَتْ عَنِ الْمَجْمُوعَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҷазокиллоҳу хайран, Марям! Ҳамкорӣ миёни шогирддухтарон кори зебост.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'جَزَاكِ اللَّهُ خَيْرًا يَا مَرْيَمُ! التَّعَاوُنُ بَيْنَ الطَّالِبَاتِ أَمْرٌ جَمِيلٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Имтиҳони дирӯза аз рӯи боб чӣ тавр буд, Ёсир?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَيْفَ كَانَ الِاخْتِبَارُ الْفَصْلِيُّ أَمْسِ يَا يَاسِرُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Имтиҳон равшан ва судманд буд ва саволҳо фаҳмо буданд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَانَ الِاخْتِبَارُ وَاضِحًا وَمُفِيدًا، وَكَانَتِ الْأَسْئِلَةُ مَفْهُومَةً.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё ба он омода будӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ كُنْتَ مُسْتَعِدًّا لَهُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, омода будам ва мо ҳар бегоҳ қоидаҳоро такрор мекардем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، كُنْتُ مُسْتَعِدًّا وَكُنَّا نُرَاجِعُ الْقَوَاعِدَ كُلَّ مَسَاءٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Муваффақияти ҳақиқӣ бо нияти нек оғоз мешавад: омӯхтани забон барои фаҳмидани дини худ ва ризогии Аллоҳ.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'النَّجَاحُ الْحَقِيقِيُّ يَبْدَأُ بِالنِّيَّةِ الصَّالِحَةِ: أَنْ نَتَعَلَّمَ اللُّغَةَ لِفَهْمِ دِينِنَا وَإِرْضَاءِ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Рост гуфтед, устоз, зеро амалҳо ба ниятҳо вобастаанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'صَدَقْتَ يَا أُسْتَاذُ، فَالْأَعْمَالُ بِالنِّيَّاتِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар маҷлиси дирӯза пас аз намози аср дар масҷид нишастем ва сураи «Ан-Наср»-ро якҷоя омӯхтем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي حَلْقَةِ أَمْسِ جَلَسْنَا فِي الْمَسْجِدِ بَعْدَ صَلَاةِ الْعَصْرِ وَتَدَارَسْنَا سُورَةَ النَّصْرِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Маҷлис ором ва муборак буд ва ҳамаи шогирдон ҳозир шуданд — касе ғоиб набуд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَانَتِ الْحَلْقَةُ هَادِئَةً وَمُبَارَكَةً، وَحَضَرَ الطُّلَّابُ جَمِيعًا فَمَا غَابَ أَحَدٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мо фаҳмидем, ки Паёмбар ﷺ дар рӯзи фатҳи Макка бо тавозуъ ва ситоиши Парвардигораш ба Макка ворид шуд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'عَرَفْنَا أَنَّ النَّبِيَّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ دَخَلَ مَكَّةَ يَوْمَ الْفَتْحِ مُتَوَاضِعًا حَامِدًا لِرَبِّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Шогирдон сураро бо тартили зебо хонданд ва маънои тасбеҳу истиғфорро фаҳмиданд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'قَرَأَ الطُّلَّابُ السُّورَةَ بِتَرْتِيلٍ جَمِيلٍ، وَفَهِمُوا مَعْنَى التَّسْبِيحِ وَالِاسْتِغْفَارِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мо омӯхтем, ки мусулмон вақте муваффақ мешавад, кибр намекунад, балки Аллоҳро ҳамд мегӯяд ва аз Ӯ омурзиш мехоҳад — ҳамоно Ӯ тавбапазир аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تَعَلَّمْنَا أَنَّ الْمُسْلِمَ إِذَا نَجَحَ لَا يَتَكَبَّرُ، بَلْ يَحْمَدُ اللَّهَ وَيَسْتَغْفِرُهُ، إِنَّهُ كَانَ تَوَّابًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ба саломатӣ баргаштанат муборак, Ториқ! Кай аз сафар расидӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْحَمْدُ لِلَّهِ عَلَى السَّلَامَةِ يَا طَارِقُ! مَتَى وَصَلْتَ مِنَ السَّفَرِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аллоҳ туро дар амон дорад! Ду рӯз пеш расидам — ҳафтаи гузашта ба шаҳри Қазон сафар карда будам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'اللَّهُ يُسَلِّمُكَ! وَصَلْتُ قَبْلَ يَوْمَيْنِ، سَافَرْتُ الْأُسْبُوعَ الْمَاضِيَ إِلَى مَدِينَةِ قَازَانَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Чӣ тавр сафар кардӣ? Бо ҳавопаймо ё бо қатора?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَيْفَ سَافَرْتَ؟ بِالطَّائِرَةِ أَمْ بِالْقِطَارِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аз фурудгоҳ бо ҳавопаймо парвоз кардам ва сафар тез ва роҳат буд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'سَافَرْتُ بِالطَّائِرَةِ مِنَ الْمَطَارِ، وَكَانَتِ الرِّحْلَةُ سَرِيعَةً وَمُرِيحَةً.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Он ҷо чанд рӯз мондӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَمْ يَوْمًا أَقَمْتَ هُنَاكَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Панҷ рӯз мондам: он ҷо масҷидҳоро зиёрат кардам ва бо дӯстонам вохӯрдам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَقَمْتُ خَمْسَةَ أَيَّامٍ، زُرْتُ فِيهَا الْمَسَاجِدَ وَالتَقَيْتُ بِأَصْدِقَائِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пеш аз он ки бо оилаат сафар кунӣ, чӣ кор кардӣ, Марям?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَاذَا فَعَلْتِ قَبْلَ أَنْ تُسَافِرِي مَعَ أُسْرَتِكِ يَا مَرْيَمُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пеш аз сафар кардан ҷомадонро омода кардам ва бо бибиам хайрухуш намудам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'قَبْلَ أَنْ أُسَافِرَ جَهَّزْتُ الْحَقِيبَةَ وَوَدَّعْتُ جَدَّتِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё пеш аз савори мошин шудан дуои сафарро хондӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَهَلْ قَرَأْتِ دُعَاءَ السَّفَرِ قَبْلَ أَنْ تَرْكَبِي السَّيَّارَةَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, ҳамаамон якҷоя дуои сафарро хондем, пас аз расидан бошад ба шукронаи Аллоҳ ду ракаат намоз хондем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، قَرَأْنَا دُعَاءَ السَّفَرِ جَمِيعًا، وَبَعْدَ أَنْ وَصَلْنَا صَلَّيْنَا رَكْعَتَيْنِ شُكْرًا لِلَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Чӣ қадар зебост ин одоб! Пас аз баргаштан хотираҳоятро дар дафтар навиштӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا أَجْمَلَ هٰذَا الْأَدَبَ! وَبَعْدَ أَنْ رَجَعْتِ، هَلْ كَتَبْتِ ذِكْرَيَاتِكِ فِي الدَّفْتَرِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза, тамоми қиссаи сафарро ба арабӣ навиштам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ، كَتَبْتُ قِصَّةَ الرِّحْلَةِ كُلَّهَا بِالْعَرَبِيَّةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар ҳамоиши донишҷӯён моҳи гузашта бо шогирдон аз кишварҳои гуногун вохӯрдем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي الْمُؤْتَمَرِ الطُّلَّابِيِّ الشَّهْرَ الْمَاضِيَ الْتَقَيْنَا بِطُلَّابٍ مِنْ بِلَادٍ مُخْتَلِفَةٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бо онҳо ба кадом забон суҳбат кардед?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بِأَيِّ لُغَةٍ تَحَدَّثْتُمْ مَعَهُمْ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳамаамон ба забони арабии адабӣ (фусҳо) суҳбат кардем ва зуд шинос шудем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تَحَدَّثْنَا جَمِيعًا بِاللُّغَةِ الْعَرَبِيَّةِ الْفُصْحَى، وَتَعَارَفْنَا بِسُرْعَةٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Субҳоналлоҳ! Забони арабӣ мусулмононро аз халқҳои зиёде муттаҳид месозад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'سُبْحَانَ اللَّهِ! اللُّغَةُ الْعَرَبِيَّةُ تَجْمَعُ الْمُسْلِمِينَ مِنْ شُعُوبٍ كَثِيرَةٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, Аллоҳ моро халқҳо ва қабилаҳо офарид, то ҳамдигарро бишносем, ва меъёр назди Аллоҳ тақвост.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، خَلَقَنَا اللَّهُ شُعُوبًا وَقَبَائِلَ لِنَتَعَارَفَ، وَالْمِيزَانُ عِنْدَ اللَّهِ هُوَ التَّقْوَى.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Соли гузашта бо падарам ба Мадинаи Мунаввара сафар кардам ва он зеботарин сафар дар ҳаётам буд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فِي السَّنَةِ الْمَاضِيَةِ سَافَرْتُ مَعَ وَالِدِي إِلَى الْمَدِينَةِ الْمُنَوَّرَةِ، وَكَانَتْ أَجْمَلَ رِحْلَةٍ فِي حَيَاتِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пеш аз он ки аз фурудгоҳ парвоз кунем, ҳавопаймо ду соат дер монд, аммо мо хашмгин нашудем, балки сабр кардем ва Қуръон хондем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'قَبْلَ أَنْ نُغَادِرَ الْمَطَارَ تَأَخَّرَتِ الطَّائِرَةُ سَاعَتَيْنِ، فَمَا غَضِبْنَا، بَلْ صَبَرْنَا وَقَرَأْنَا الْقُرْآنَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз он ки ба Мадина расидем, дар Масҷиди Набавӣ ﷺ намоз хондем ва дар дилҳоямон оромиши бузург эҳсос намудем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَعْدَ أَنْ وَصَلْنَا إِلَى الْمَدِينَةِ صَلَّيْنَا فِي الْمَسْجِدِ النَّبَوِيِّ وَشَعَرْنَا بِسَكِينَةٍ عَظِيمَةٍ فِي قُلُوبِنَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Он ҷо бо бародарон аз кишварҳои зиёде шинос шудем ва бо онҳо ба забони арабии адабӣ суҳбат кардем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هُنَاكَ تَعَارَفْنَا مَعَ إِخْوَةٍ مِنْ بِلَادٍ كَثِيرَةٍ وَتَحَدَّثْنَا مَعَهُمْ بِالْعَرَبِيَّةِ الْفُصْحَى.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳангоми бозгашт сухани Паёмбар ﷺ-ро ба ёд овардам: «Агар ба ӯ шодӣ расад — шукр мекунад ва агар ба ӯ сахтӣ расад — сабр мекунад».', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'عِنْدَ الرُّجُوعِ تَذَكَّرْتُ قَوْلَ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Китобатро бикушо, Ёсир, ва ҷумлаи аввалро бо овози равшан бихон.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'افْتَحْ كِتَابَكَ يَا يَاسِرُ وَاقْرَأِ الْجُمْلَةَ الْأُولَى بِصَوْتٍ وَاضِحٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Итоат мекунам, устоз, ҳоло мехонам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'حَاضِرٌ يَا أُسْتَاذُ، سَأَقْرَأُ الْآنَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Офарин! Калимаи навро дар тахтаи синф бинавис ва дар ҷои худ бинишин.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَحْسَنْتَ! اكْتُبِ الْكَلِمَةَ الْجَدِيدَةَ عَلَى السَّبُّورَةِ وَاجْلِسْ فِي مَكَانِكَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ту бошӣ, Марям, муколамаро бодиққат гӯш кун, сипас ҷавобро дар дафтар бинавис.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنْتِ يَا مَرْيَمُ، اسْمَعِي الْحِوَارَ جَيِّدًا ثُمَّ اكْتُبِي الْإِجَابَةَ فِي الدَّفْتَرِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Итоат мекунам, устоза, ташаккур ба шумо.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'حَاضِرَةٌ يَا أُسْتَاذَةُ، شُكْرًا لَكِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Марҳамат, донишҷӯён, ба толор дароед ва бо оромӣ бинишинед.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تَفَضَّلُوا يَا طُلَّابُ، ادْخُلُوا الْقَاعَةَ وَاجْلِسُوا بِهُدُوءٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дафтарҳоро бикушоед, ба шарҳ диққат диҳед ва қайдҳои муҳимро бинависед.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'افْتَحُوا الدَّفَاتِرَ، انْتَبِهُوا إِلَى الشَّرْحِ، وَاكْتُبُوا الْمُلَاحَظَاتِ الْمُهِمَّةَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Лутфан, устоз, ин ҷумларо боз як бор такрор кунед.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مِنْ فَضْلِكَ يَا أُسْتَاذُ، أَعِدْ هٰذِهِ الْجُمْلَةَ مَرَّةً أُخْرَى.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бо камоли майл! Ба ҳамдигар кумак кунед ва ҳамкурсони наватонро дастгирӣ намоед.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بِكُلِّ سُرُورٍ! وَتَعَاوَنُوا فِيمَا بَيْنَكُمْ، وَسَاعِدُوا زُمَلَاءَكُمُ الْجُدُدَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҷазокаллоҳу хайран, устоз, ба изни Аллоҳ кӯшиш хоҳем кард.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'جَزَاكَ اللَّهُ خَيْرًا يَا أُسْتَاذُ، سَنَجْتَهِدُ بِإِذْنِ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ба ман насиҳати судманд диҳед, устоз, баъзан ман зуд хашмгин мешавам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَوْصِنِي بِنَصِيحَةٍ نَافِعَةٍ يَا أُسْتَاذُ، فَأَحْيَانًا أَغْضَبُ بِسُرْعَةٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хашмгин машав, Ториқ! Аллоҳро зикр кун ва аз шайтон ба Аллоҳ паноҳ биҷӯ.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَا تَغْضَبْ يَا طَارِقُ! وَاذْكُرِ اللَّهَ وَاسْتَعِذْ بِاللَّهِ مِنَ الشَّيْطَانِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар вақти хашм сухан магӯ ва дар ҳукм кардан дар бораи мардум шитоб макун.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَلَا تَتَكَلَّمْ عِنْدَ الْغَضَبِ، وَلَا تَتَسَرَّعْ فِي الْحُكْمِ عَلَى النَّاسِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ту бошӣ, Омина, пеш аз имтиҳон нигарон машав ва такрори ҳаррӯзаро тарк макун.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنْتِ يَا آمِنَةُ، لَا تَقْلَقِي قَبْلَ الِاخْتِبَارِ، وَلَا تَتْرُكِي الْمُرَاجَعَةَ الْيَوْمِيَّةَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ташаккур, устоза, ба изни Аллоҳ ба насиҳати шумо амал хоҳам кард.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'شُكْرًا يَا أُسْتَاذَةُ، سَأَعْمَلُ بِوَصِيَّتِكِ بِإِذْنِ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Нахустин калимае, ки аз Қуръони Карим нозил шуд, феъли амри бузург аст: «Бихон!»', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَوَّلُ كَلِمَةٍ نَزَلَتْ مِنَ الْقُرْآنِ الْكَرِيمِ هِيَ فِعْلُ أَمْرٍ عَظِيمٌ: اقْرَأْ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Рисолат бо даъват ба хониш ва навиштан оғоз ёфт ва Аллоҳи Таоло фармуд: «Он ки ба василаи қалам омӯзонд».', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَدَأَتِ الرِّسَالَةُ بِطَلَبِ الْقِرَاءَةِ وَالْكِتَابَةِ، فَقَالَ اللَّهُ تَعَالَى: الَّذِي عَلَّمَ بِالْقَلَمِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бинобар ин, эй талабгори илм: ҳар рӯз бихон, он чи меомӯзиро бинавис ва дар такрор танбалӣ макун.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لِذٰلِكَ يَا طَالِبَ الْعِلْمِ: اقْرَأْ كُلَّ يَوْمٍ، وَاكْتُبْ مَا تَتَعَلَّمُهُ، وَلَا تَتَكَاسَلْ عَنِ الْمُرَاجَعَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳар кори судмандро бо номи Аллоҳ оғоз кун ва аз Аллоҳ илми нофеъ ва фаҳми дурустро бипурс.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'ابْدَأْ كُلَّ عَمَلٍ نَافِعٍ بِاسْمِ اللَّهِ، وَاسْأَلِ اللَّهَ الْعِلْمَ النَّافِعَ وَالْفَهْمَ الصَّحِيحَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Фардо пас аз намози ҷумъа чӣ кор хоҳӣ кард, Ториқ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَاذَا سَتَفْعَلُ غَدًا بَعْدَ صَلَاةِ الْجُمُعَةِ يَا طَارِقُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ба аёдати амакам меравам, сипас дарсҳои ҳафтаро такрор хоҳам кард, иншоаллоҳ.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'سَأَزُورُ عَمِّي، ثُمَّ سَأُرَاجِعُ دُرُوسَ الْأُسْبُوعِ إِنْ شَاءَ اللَّهُ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Моҳи оянда чӣ? Оё оилаат ба ҷое сафар мекунад?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَفِي الشَّهْرِ الْقَادِمِ؟ هَلْ سَتُسَافِرُ أُسْرَتُكَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мо барои адои умра ба Макка сафар хоҳем кард, иншоаллоҳ.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'سَوْفَ نُسَافِرُ إِلَى مَكَّةَ لِأَدَاءِ الْعُمْرَةِ إِنْ شَاءَ اللَّهُ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аллоҳ пешакӣ аз шумо қабул фармояд! Ва фаромӯш накунед, ки ҳангоми ҳар нақша барои оянда «иншоаллоҳ» бигӯед.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تَقَبَّلَ اللَّهُ مِنْكُمْ مُقَدَّمًا! وَلَا تَنْسَوْا أَنْ تَقُولُوا «إِنْ شَاءَ اللَّهُ» عِنْدَ كُلِّ خُطَّةٍ لِلْمُسْتَقْبَلِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳафтаи оянда имтиҳони хатмии сатҳи дуюм баргузор мешавад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْأُسْبُوعَ الْقَادِمَ سَيَكُونُ الِاخْتِبَارُ النِّهَائِيُّ لِلْمُسْتَوَى الثَّانِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман такрорро тарк нахоҳам кард ва ин ҳафта вақтамро беҳуда сарф нахоҳам намуд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَنْ أَغِيبَ عَنِ الْمُرَاجَعَةِ، وَلَنْ أُضَيِّعَ وَقْتِي هٰذَا الْأُسْبُوعَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва мо ягон қоидаро бе фаҳмидан намегузорем — ҳамаро якҷоя такрор хоҳем кард.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَنَحْنُ لَنْ نَتْرُكَ أَيَّ قَاعِدَةٍ دُونَ فَهْمٍ، سَنُرَاجِعُ الْجَمِيعَ مَعًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аллоҳ ба ҳардуи шумо баракат диҳад! Ҳар кӣ кӯшиш кунад, ба изни Аллоҳ ноком нахоҳад шуд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَارَكَ اللَّهُ فِيكُمَا! مَنْ اجْتَهَدَ فَلَنْ يَخِيبَ بِإِذْنِ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё акнун метавонӣ матни кӯтоҳи арабиро бихонӣ, Ёсир?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ تَسْتَطِيعُ الْآنَ أَنْ تَقْرَأَ نَصًّا عَرَبِيًّا قَصِيرًا يَا يَاسِرُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоз, ман метавонам дарсҳоро бихонам ва бифаҳмам, ва мехоҳам тафсири Қуръонро бифаҳмам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذُ، أَسْتَطِيعُ أَنْ أَقْرَأَ وَأَفْهَمَ الدُّرُوسَ، وَأُرِيدُ أَنْ أَفْهَمَ تَفْسِيرَ الْقُرْآنِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман бошам мехоҳам ба арабӣ озодона суҳбат кунам — ба ман чӣ кор кардан лозим аст?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنَا أُرِيدُ أَنْ أَتَحَدَّثَ بِالْعَرَبِيَّةِ بِطَلَاقَةٍ، فَمَاذَا يَجِبُ أَنْ أَفْعَلَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бояд зиёд гӯш кунӣ ва ҷумлаҳоро бо овози шунаво такрор намоӣ, ва натиҷаи некро хоҳӣ дид.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَجِبُ أَنْ تَسْتَمِعَ كَثِيرًا وَأَنْ تُكَرِّرَ الْجُمَلَ بِصَوْتٍ مَسْمُوعٍ، وَسَوْفَ تَرَى النَّتِيجَةَ الطَّيِّبَةَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Имрӯз барои моҳи оянда нақшаи равшан навиштам ва қатъан азм кардам, ки омӯзиши арабиро бо ҷиддият идома диҳам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَتَبْتُ الْيَوْمَ خُطَّةً وَاضِحَةً لِلشَّهْرِ الْقَادِمِ، وَعَزَمْتُ أَنْ أُوَاصِلَ تَعَلُّمَ الْعَرَبِيَّةِ بِجِدٍّ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳар рӯз ҳафт калимаи навро аз ёд хоҳам кард ва вақтамро ба чизе, ки фоида надорад, сарф нахоҳам намуд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'سَأَحْفَظُ كُلَّ يَوْمٍ سَبْعَ كَلِمَاتٍ جَدِيدَةٍ، وَلَنْ أُضَيِّعَ وَقْتِي فِيمَا لَا يَنْفَعُ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Паёмбар ﷺ фармудааст: «Ба он чи ба ту фоида меорад ҳарису кӯшо бош, аз Аллоҳ мадад талаб ва оҷиз машав».', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'قَالَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجِزْ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мо бояд анҷоми сабабҳоро бо таваккул бар Аллоҳ якҷо кунем — ва Аллоҳ ба кӯшишҳои мо ҳатман баракат хоҳад дод.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَجِبُ أَنْ نَجْمَعَ بَيْنَ الْأَخْذِ بِالْأَسْبَابِ وَالتَّوَكُّلِ عَلَى اللَّهِ، وَسَوْفَ يُبَارِكُ اللَّهُ فِي جُهْدِنَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Инак китобе, ки ҳафтаи гузашта хондам, ва он хеле судманд аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هٰذَا هُوَ الْكِتَابُ الَّذِي قَرَأْتُهُ الْأُسْبُوعَ الْمَاضِيَ، وَهُوَ نَافِعٌ جِدًّا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Қиссае, ки дар бораи сафарат ба Мадина навиштӣ, дар куҷост?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَيْنَ الْقِصَّةُ الَّتِي كَتَبْتَهَا عَنْ رِحْلَتِكَ إِلَى الْمَدِينَةِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Он дар дафтар аст, калимаҳое бошанд, ки мо аз ёд кардем, дар навиштани он ба ман хеле кумак карданд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هِيَ فِي الدَّفْتَرِ، وَالْكَلِمَاتُ الَّتِي حَفِظْنَاهَا سَاعَدَتْنِي كَثِيرًا فِي كِتَابَتِهَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Шогирдоне, ки ҳар рӯз такрор мекунанд, бо суръати баланд пешрафт мекунанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الطُّلَّابُ الَّذِينَ يُرَاجِعُونَ كُلَّ يَوْمٍ يَتَقَدَّمُونَ بِسُرْعَةٍ كَبِيرَةٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Вақте омӯзиши арабиро оғоз кардам, гумон мекардам, ки қоидаҳо душворанд, аммо акнун онҳо равшан шуданд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'عِنْدَمَا بَدَأْتُ تَعَلُّمَ الْعَرَبِيَّةِ ظَنَنْتُ أَنَّ الْقَوَاعِدَ صَعْبَةٌ، لٰكِنَّهَا أَصْبَحَتْ وَاضِحَةً الْآنَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, Омина: агар асосро фаҳмӣ, ҳама чизе, ки пас аз он меояд, бароят осон мегардад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا آمِنَةُ، إِذَا فَهِمْتِ الْأَسَاسَ سَهُلَ عَلَيْكِ كُلُّ مَا بَعْدَهُ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва агар ҳар рӯз даҳ дақиқа бихонем, хеле пеш меравем — бинобар ин хонишро одати ҳаррӯза кардам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَإِذَا قَرَأْنَا كُلَّ يَوْمٍ عَشْرَ دَقَائِقَ فَسَوْفَ نَتَقَدَّمُ كَثِيرًا، لِذٰلِكَ جَعَلْتُ الْقِرَاءَةَ عَادَةً يَوْمِيَّةً.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Офарин, Марям! Агар дар кори нек бардавом бошӣ, ба зудӣ самараи онро хоҳӣ дид.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَحْسَنْتِ يَا مَرْيَمُ! إِذَا دَاوَمْتِ عَلَى الْعَمَلِ الصَّالِحِ رَأَيْتِ ثَمَرَتَهُ قَرِيبًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дирӯз асосро омӯхтем, имрӯз матнҳоро мехонем, фардо бошад китобҳои илмро ба изни Аллоҳ хоҳем фаҳмид.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَمْسِ تَعَلَّمْنَا الْأَسَاسَ، وَالْيَوْمَ نَقْرَأُ النُّصُوصَ، وَغَدًا سَنَفْهَمُ كُتُبَ الْعِلْمِ بِإِذْنِ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Алҳамдулиллоҳ! Мо интизор надоштем, ки ба ин сатҳ ин қадар зуд мерасем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْحَمْدُ لِلَّهِ! لَمْ نَتَوَقَّعْ أَنَّنَا سَنَصِلُ إِلَى هٰذَا الْمُسْتَوَى بِهٰذِهِ السُّرْعَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас сабр кунед ва саботкор бошед, бародаронам, зеро ононеро, ки дар талаби ҳақ кӯшиш карданд, Аллоҳ ба роҳҳои Худ ҳидоят мекунад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فَاصْبِرُوا وَثَابِرُوا يَا إِخْوَتِي، فَالَّذِينَ جَاهَدُوا فِي طَلَبِ الْحَقِّ يَهْدِيهِمُ اللَّهُ سُبُلَهُ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аз Аллоҳ мепурсем, ки моро аз ҷумлаи некӯкорон гардонад ва илми нофеи моро биафзояд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَسْأَلُ اللَّهَ أَنْ يَجْعَلَنَا مِنَ الْمُحْسِنِينَ وَأَنْ يَزِيدَنَا عِلْمًا نَافِعًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳамду сано бар Аллоҳе, ки ба неъмати Ӯ корҳои нек ба анҷом мерасанд! Имрӯз мо сатҳи дуюми забони арабиро ба итмом расонидем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ! الْيَوْمَ أَتْمَمْنَا الْمُسْتَوَى الثَّانِيَ مِنَ اللُّغَةِ الْعَرَبِيَّةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мо замони ҳозира, гузашта, сиғаи амр ва ояндаро омӯхтем ва акнун матнҳо ва ҳадисҳоро бо фаҳми равшан мехонем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تَعَلَّمْنَا الْفِعْلَ الْمُضَارِعَ وَالْمَاضِيَ وَالْأَمْرَ وَالْمُسْتَقْبَلَ، وَأَصْبَحْنَا نَقْرَأُ النُّصُوصَ وَالْأَحَادِيثَ بِفَهْمٍ وَاضِحٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ба устодонамон, ки моро бо сабр ва ихлос омӯзонданд, ташаккур гуфтем ва дар ин ҳад бознахоҳем истод.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'شَكَرْنَا أَسَاتِذَتَنَا الَّذِينَ عَلَّمُونَا بِصَبْرٍ وَإِخْلَاصٍ، وَلَنْ نَتَوَقَّفَ عِنْدَ هٰذَا الْحَدِّ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Паёмбар ﷺ фармудааст: «Ба ҳар кӣ Аллоҳ хайр бихоҳад, ба ӯ фаҳми динро ато мекунад».', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'قَالَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас, бародарам, ба идома додани роҳ кӯшо бош — ва мо дар сатҳи сеюм вохӯрем, иншоаллоҳ!', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'فَاحْرِصْ يَا أَخِي عَلَى الْمُوَاصَلَةِ، وَسَوْفَ نَلْتَقِي فِي الْمُسْتَوَى الثَّالِثِ إِنْ شَاءَ اللَّهُ!'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман барвақт пеш аз намози бомдод бедор мешавам, таҳорат мекунам ва дар ҳуҷраам намоз мехонам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَنَا أَسْتَيْقِظُ مُبَكِّرَةً قَبْلَ صَلَاةِ الْفَجْرِ، أَتَوَضَّأُ وَأُصَلِّي فِي غُرْفَتِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман бошам пас аз намоз як саҳифа Қуръон мехонам, сипас ба маркази таълимӣ меравам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنَا أَقْرَأُ صَفْحَةً مِنَ الْقُرْآنِ بَعْدَ الصَّلَاةِ، ثُمَّ أَذْهَبُ إِلَى الْمَرْكَزِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Офарин ба ҳардуятон! Мо рӯзамонро бо зикри Аллоҳ оғоз мекунем ва ин реҷаи муборакро дӯст медорем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَحْسَنْتُمَا! نَحْنُ نَبْدَأُ يَوْمَنَا بِذِكْرِ اللَّهِ وَنُحِبُّ هٰذَا النِّظَامَ الْمُبَارَكَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза, мо ҳар субҳ бо бардамӣ мехонем ва меомӯзем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ، نَحْنُ نَقْرَأُ وَنَتَعَلَّمُ كُلَّ صَبَاحٍ بِنَشَاطٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё пеш аз баромадан чой менӯшӣ ва наҳорӣ мехӯрӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَهَلْ تَشْرَبِينَ الشَّايَ وَتَأْكُلِينَ الْفُطُورَ قَبْلَ أَنْ تَخْرُجِي؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза, хурмо мехӯрам ва чой менӯшам, сипас ба маркази таълимӣ мебароям.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ، آكُلُ التَّمْرَ وَأَشْرَبُ الشَّايَ، ثُمَّ أَخْرُجُ إِلَى الْمَرْكَزِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Падарат дар куҷо кор мекунад, Ториқ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَيْنَ يَعْمَلُ وَالِدُكَ يَا طَارِقُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Падарам дар беморхона кор мекунад, модарам бошад наҳорӣ тайёр мекунад ва хонаро ба тартиб меорад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَالِدِي يَعْمَلُ فِي الْمُسْتَشْفَى، وَأُمِّي تُعِدُّ الْفُطُورَ وَتُرَتِّبُ الْبَيْتَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хоҳараки хурдсолат чӣ? Оё ӯ забони арабиро меомӯзад?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأُخْتُكَ الصَّغِيرَةُ؟ هَلْ تَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, ӯ пас аз намози бомдод китобашро мекушояд ва дарсро бо баракати бузург мехонад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، هِيَ تَفْتَحُ كِتَابَهَا بَعْدَ الْفَجْرِ وَتَقْرَأُ الدَّرْسَ بِبَرَكَةٍ عَظِيمَةٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё дарси навро мефаҳмӣ, Омина?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ تَفْهَمِينَ الدَّرْسَ الْجَدِيدَ يَا آمِنَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза, ман шарҳро бодиққат гӯш мекунам ва қоидаро мефаҳмам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ، أَسْمَعُ الشَّرْحَ جَيِّدًا وَأَفْهَمُ الْقَاعِدَةَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ту чӣ, Марям, ҳар рӯз чанд калима аз ёд мекунӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنْتِ يَا مَرْيَمُ، كَمْ كَلِمَةً تَحْفَظِينَ كُلَّ يَوْمٍ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳафт калима аз ёд мекунам ва дар бораи ҳар калимаи нав мепурсам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَحْفَظُ سَبْعَ كَلِمَاتٍ وَأَسْأَلُ عَنْ كُلِّ كَلِمَةٍ جَدِيدَةٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё Ёсир ба дарс дер мемонад, Ториқ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ يَتَأَخَّرُ يَاسِرٌ عَنِ الدَّرْسِ يَا طَارِقُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Не, Ёсир ҳаргиз дер намемонад ва дарсҳои марказро намегузаронад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَا، يَاسِرٌ لَا يَتَأَخَّرُ أَبَدًا وَلَا يَغِيبُ عَنِ الْمَرْكَزِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ту чӣ, Ториқ, вазифаи хонагиро фаромӯш мекунӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنْتَ يَا طَارِقُ، هَلْ تَنْسَى الْوَاجِبَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман вазифаи хонагиро фаромӯш намекунам ва такрорро ҳар бегоҳ тарк намесозам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَا أَنْسَى الْوَاجِبَ وَلَا أَتْرُكُ الْمُرَاجَعَةَ كُلَّ مَسَاءٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Чаро забони арабиро меомӯзӣ, Марям?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لِمَاذَا تَدْرُسِينَ اللُّغَةَ الْعَرَبِيَّةَ يَا مَرْيَمُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман арабиро меомӯзам, зеро он забони Қуръони Карим ва Суннати Набавӣ аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَدْرُسُ الْعَرَبِيَّةَ لِأَنَّهَا لُغَةُ الْقُرْآنِ الْكَرِيمِ وَالسُّنَّةِ النَّبَوِيَّةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман бошам маъноҳои дурустро меҷӯям ва ҳар рӯз ба дарсҳо гӯш медиҳам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنَا أَبْحَثُ عَنِ الْمَعَانِي الصَّحِيحَةِ وَأَسْتَمِعُ إِلَى الدُّرُوسِ كُلَّ يَوْمٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аллоҳ ба ҳардуи шумо баракат диҳад — роҳи талаби илм роҳи муборак ба сӯи Ҷаннат аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَارَكَ اللَّهُ فِيكُمَا، طَلَبُ الْعِلْمِ طَرِيقٌ مُبَارَكٌ إِلَى الْجَنَّةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳоло соат чанд аст, Марям?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَمِ السَّاعَةُ الْآنَ يَا مَرْيَمُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳоло соат ҳашту ними пагоҳӣ аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'السَّاعَةُ الْآنَ الثَّامِنَةُ وَالنِّصْفُ صَبَاحًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дарси забони арабӣ соати чанд оғоз мешавад ва соати чанд ба анҷом мерасад?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَتَى يَبْدَأُ دَرْسُ اللُّغَةِ الْعَرَبِيَّةِ وَمَتَى يَنْتَهِي؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Расо соати нӯҳ оғоз мешавад ва соати даҳу понздаҳ ба анҷом мерасад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَبْدَأُ فِي السَّاعَةِ التَّاسِعَةِ تَمَامًا وَيَنْتَهِي فِي الْعَاشِرَةِ وَالرُّبْعِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳар пагоҳ чӣ тавр ба марказ меравӣ, Ёсир?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَيْفَ تَذْهَبُ إِلَى الْمَرْكَزِ كُلَّ صَبَاحٍ يَا يَاسِرُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аз истгоҳи наздик ба автобус савор мешавам ва даҳ дақиқа пеш аз дарс мерасам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَرْكَبُ الْحَافِلَةَ مِنَ الْمَحَطَّةِ الْقَرِيبَةِ، وَأَصِلُ قَبْلَ الدَّرْسِ بِعَشْرِ دَقَائِقَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз дарсҳо кай ба хона бармегардӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَمَتَى تَرْجِعُ إِلَى الْبَيْتِ بَعْدَ الدُّرُوسِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз намози пешин пиёда бармегардам — роҳ наздик ва дилпазир аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَرْجِعُ مَشْيًا عَلَى الْأَقْدَامِ بَعْدَ صَلَاةِ الظُّهْرِ، فَالطَّرِيقُ قَرِيبٌ وَجَمِيلٌ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҳадафи бузургтарини ту аз омӯзиши забони арабӣ чист, Омина?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا هَدَفُكِ الْأَكْبَرُ مِنْ تَعَلُّمِ اللُّغَةِ الْعَرَبِيَّةِ يَا آمِنَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман забони арабиро меомӯзам, то Қуръон бихонам ва маъноҳои намозро бифаҳмам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ لِأَقْرَأَ الْقُرْآنَ وَلِأَفْهَمَ مَعَانِيَ الصَّلَاةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва мо вақтамонро нигоҳ медорем, то дар дунё ва охират комёб шавем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَنَحْنُ نُحَافِظُ عَلَى أَوْقَاتِنَا لِنَنْجَحَ فِي الدُّنْيَا وَالْآخِرَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Офарин! Вақт неъмати бузург аст, ки Аллоҳ ба он дар сураи «Ал-Аср» қасам хӯрдааст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَحْسَنْتُمَا! الْوَقْتُ نِعْمَةٌ عَظِيمَةٌ أَقْسَمَ اللَّهُ بِهَا فِي سُورَةِ الْعَصْرِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё Омина пас аз дарс ба китобхона рафт?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَهَلْ ذَهَبَتْ آمِنَةُ إِلَى الْمَكْتَبَةِ بَعْدَ الدَّرْسِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, ӯ ба китобхона рафт ва китобе хонд, сипас пеш аз намози шом ба хона баргашт.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، ذَهَبَتْ إِلَى الْمَكْتَبَةِ وَقَرَأَتْ كِتَابًا، ثُمَّ رَجَعَتْ إِلَى الْبَيْتِ قَبْلَ الْمَغْرِبِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё сабти овозиро гӯш кардӣ ва калимаҳоро аз ёд намудӣ, Марям?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَهَلْ سَمِعْتِ التَّسْجِيلَ الصَّوْتِيَّ وَحَفِظْتِ الْكَلِمَاتِ يَا مَرْيَمُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза, сабтро ду бор гӯш кардам ва ҳамаи мисолҳоро такрор намудам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ، سَمِعْتُ التَّسْجِيلَ مَرَّتَيْنِ وَرَاجَعْتُ الْأَمْثِلَةَ كُلَّهَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дирӯз дафтарамро дар толор фаромӯш кардам ва онро хеле ҷустуҷӯ намудам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَمْسِ نَسِيتُ دَفْتَرِي فِي الْقَاعَةِ، فَبَحَثْتُ عَنْهُ كَثِيرًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва оё онро ёфтӣ, Омина?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَهَلْ وَجَدْتِهِ يَا آمِنَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза Салмо онро ёфта ба ман дод — ман шод шудам ва ба ӯ ташаккур гуфтам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، وَجَدَتْهُ الْأُسْتَاذَةُ سَلْمَى وَأَعْطَتْنِي إِيَّاهُ، فَفَرِحْتُ وَشَكَرْتُهَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Алҳамдулиллоҳ! Шукр ба Аллоҳ сабаби афзоиши неъматҳост.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْحَمْدُ لِلَّهِ! الشُّكْرُ لِلَّهِ سَبَبٌ لِزِيَادَةِ النِّعَمِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дар рӯзи истироҳат бо оилаат ба куҷо рафта будӣ, Омина?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَيْنَ ذَهَبْتِ يَوْمَ الْعُطْلَةِ مَعَ أُسْرَتِكِ يَا آمِنَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мо ба сафари зебое ба хонаи бобоям рафтем ва якҷоя ба боғ даромадем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'ذَهَبْنَا فِي رِحْلَةٍ جَمِيلَةٍ إِلَى بَيْتِ جَدِّي وَدَخَلْنَا الْحَدِيقَةَ مَعًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман ва бародарону хоҳаронам қиссаҳои судманд хондем ва дар ҳалқаи Қуръон иштирок кардем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنَا وَإِخْوَتِي قَرَأْنَا قِصَصًا نَافِعَةً وَشَارَكْنَا فِي حَلْقَةِ الْقُرْآنِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мошоаллоҳ! Шумо рӯзи истироҳати муборак ва судманд гузаронидед.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا شَاءَ اللَّهُ! قَضَيْتُمْ عُطْلَةً مُبَارَكَةً وَنَافِعَةً.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Чаро дирӯз наомадӣ, Ториқ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لِمَاذَا مَا حَضَرْتَ أَمْسِ يَا طَارِقُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Каме хастагӣ ҳис кардам, устоз, бинобар ин аз хона набаромадам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'شَعَرْتُ بِتَعَبٍ قَلِيلٍ يَا أُسْتَاذُ، فَمَا خَرَجْتُ مِنَ الْبَيْتِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Дирӯз акси дафтарро ба ӯ фиристодам, пас аз гурӯҳ ақиб намонд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَرْسَلْتُ لَهُ صُورَةَ الدَّفْتَرِ أَمْسِ، فَمَا تَأَخَّرَ عَنِ الْمَجْمُوعَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, дарсро фаромӯш накардам — баръакс, сабтро гӯш кардам ва вазифаро навиштам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، مَا نَسِيتُ الدَّرْسَ، بَلْ سَمِعْتُ التَّسْجِيلَ وَكَتَبْتُ الْوَاجِبَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Саволҳои дирӯза дар имтиҳон чӣ гуна буданд, Марям?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَيْفَ كَانَتِ الْأَسْئِلَةُ فِي الِاخْتِبَارِ أَمْسِ يَا مَرْيَمُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Саволҳо равшан ва фаҳмо буданд ва ман ба онҳо омода будам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَانَتِ الْأَسْئِلَةُ وَاضِحَةً وَمَفْهُومَةً، وَكُنْتُ مُسْتَعِدَّةً لَهَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Алҳамдулиллоҳ, мо якҷоя бо ихлос такрор мекардем — зеро нияти нек асоси муваффақият аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْحَمْدُ لِلَّهِ، كُنَّا نُرَاجِعُ مَعًا بِإِخْلَاصٍ، فَالنِّيَّةُ الصَّالِحَةُ أَسَاسُ النَّجَاحِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Рост гуфтед, устоза: ҳамоно амалҳо ба ниятҳо вобастаанд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'صَدَقْتِ يَا أُسْتَاذَةُ، إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ба саломатӣ баргаштанат муборак, Омина! Кай аз сафар расидӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْحَمْدُ لِلَّهِ عَلَى السَّلَامَةِ يَا آمِنَةُ! مَتَى وَصَلْتِ مِنَ السَّفَرِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аллоҳ туро дар амон дорад! Ду рӯз пеш расидам — ҳафтаи гузашта бо ҳавопаймо парвоз карда будем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'اللَّهُ يُسَلِّمُكِ! وَصَلْتُ قَبْلَ يَوْمَيْنِ، سَافَرْنَا الْأُسْبُوعَ الْمَاضِيَ بِالطَّائِرَةِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Сафар чӣ тавр гузашт? Ва он ҷо чанд рӯз мондӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَيْفَ كَانَتِ الرِّحْلَةُ؟ وَكَمْ يَوْمًا أَقَمْتِ هُنَاكَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Сафар хеле роҳат буд ва мо он ҷо чор рӯзи хуш гузаронидем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'كَانَتِ الرِّحْلَةُ مُرِيحَةً جِدًّا، وَأَقَمْنَا هُنَاكَ أَرْبَعَةَ أَيَّامٍ سَعِيدَةٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пеш аз он ки ба сафар бароӣ, чӣ кор кардӣ, Ёсир?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَاذَا فَعَلْتَ قَبْلَ أَنْ تُسَافِرَ يَا يَاسِرُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пеш аз сафар ҷомадонро омода кардам, бо падару модарам хайрухуш намудам ва дуои сафарро хондам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'قَبْلَ أَنْ أُسَافِرَ جَهَّزْتُ الْحَقِيبَةَ وَوَدَّعْتُ وَالِدَيَّ وَقَرَأْتُ دُعَاءَ السَّفَرِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз он ки ба шаҳр расидӣ, чӣ кор кардӣ?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَبَعْدَ أَنْ وَصَلْتَ إِلَى الْمَدِينَةِ، مَاذَا فَعَلْتَ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пас аз расидан ба шукронаи Аллоҳ ду ракаат намоз хондем ва ман хотираҳоямро навиштам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بَعْدَ أَنْ وَصَلْنَا صَلَّيْنَا رَكْعَتَيْنِ شُكْرًا لِلَّهِ وَكَتَبْتُ ذِكْرَيَاتِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Моҳи гузашта дар марказамон бо шогирддухтарон аз кишварҳои гуногун вохӯрдем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الشَّهْرَ الْمَاضِيَ الْتَقَيْنَا بِطَالِبَاتٍ مِنْ بِلَادٍ مُخْتَلِفَةٍ فِي مَرْكَزِنَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бо онҳо ба забони арабии адабӣ суҳбат кардем ва зуд шинос шудем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تَحَدَّثْنَا مَعَهُنَّ بِالْعَرَبِيَّةِ الْفُصْحَى وَتَعَارَفْنَا بِسُرْعَةٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Субҳоналлоҳ! Аллоҳ моро халқҳо ва қабилаҳо офарид, то ҳамдигарро бишносем, ва гиромитарини мо назди Аллоҳ парҳезгортарини мост.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'سُبْحَانَ اللَّهِ! خَلَقَنَا اللَّهُ شُعُوبًا وَقَبَائِلَ لِنَتَعَارَفَ، وَأَكْرَمُنَا عِنْدَ اللَّهِ أَتْقَانَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза, забони арабӣ дилҳои мусулмононро муттаҳид мекунад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ، اللُّغَةُ الْعَرَبِيَّةُ تَجْمَعُ قُلُوبَ الْمُسْلِمِينَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ташаккур, устоз, калимаро навиштам ва дар ҷоям нишастам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'شُكْرًا يَا أُسْتَاذُ، كَتَبْتُ الْكَلِمَةَ وَجَلَسْتُ فِي مَكَانِي.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ту бошӣ, Омина, китобатро бикушо ва ҷумлаи дуюмро бо овози равшан бихон.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنْتِ يَا آمِنَةُ، افْتَحِي كِتَابَكِ وَاقْرَئِي الْجُمْلَةَ الثَّانِيَةَ بِصَوْتٍ وَاضِحٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Итоат мекунам, устоза, ҳоло ба изни Аллоҳ мехонам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'حَاضِرَةٌ يَا أُسْتَاذَةُ، سَأَقْرَأُ الْآنَ بِإِذْنِ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Марҳамат, шогирддухтарон, бо оромӣ бинишинед ва ба шарҳ диққат диҳед.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'تَفَضَّلْنَ يَا طَالِبَاتُ، اجْلِسُوا بِهُدُوءٍ وَانْتَبِهُوا إِلَى الشَّرْحِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Лутфан, устоза, ин ҷумларо боз як бор такрор кунед.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مِنْ فَضْلِكِ يَا أُسْتَاذَةُ، أَعِيدِي هٰذِهِ الْجُمْلَةَ مَرَّةً أُخْرَى.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бо хушнудии тамом! Қайдҳои муҳимро бинавис ва бо ҳамдигар ҳамкорӣ кунед.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'بِكُلِّ سُرُورٍ! اُكْتُبِي الْمُلَاحَظَاتِ الْمُهِمَّةَ، وَتَعَاوَنُوا فِيمَا بَيْنَكُمْ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҷазокиллоҳу хайран, устоза, шарҳи шумо хеле равшан аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'جَزَاكِ اللَّهُ خَيْرًا يَا أُسْتَاذَةُ، شَرْحُكِ وَاضِحٌ جِدًّا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ҷазокаллоҳу хайран, устоз, насиҳати шумо хеле арзишманд аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'جَزَاكَ اللَّهُ خَيْرًا يَا أُسْتَاذُ، وَصِيَّتُكَ غَالِيَةٌ جِدًّا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ба ман низ насиҳат диҳед, устоза! Ҳангоми хашм чӣ кор кунам?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَوْصِينِي أَيْضًا يَا أُسْتَاذَةُ! مَاذَا أَفْعَلُ عِنْدَ الْغَضَبِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Хашмгин машав, Марям, Аллоҳро зикр кун ва дар сухан шитоб макун.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَا تَغْضَبِي يَا مَرْيَمُ، وَاذْكُرِي اللَّهَ، وَلَا تَتَسَرَّعِي فِي الْكَلَامِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Фардо чӣ кор хоҳӣ кард, Марям?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَاذَا سَتَفْعَلِينَ غَدًا يَا مَرْيَمُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Пагоҳӣ ба дидорбинии бибиам меравам, бегоҳ бошад дарсро такрор хоҳам кард, иншоаллоҳ.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'سَأَزُورُ جَدَّتِي صَبَاحًا، ثُمَّ سَأُرَاجِعُ الدَّرْسَ مَسَاءً إِنْ شَاءَ اللَّهُ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Нақшаат барои моҳи оянда чист?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَمَا خُطَّتُكِ لِلشَّهْرِ الْقَادِمِ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Мо сатҳи сеюмро оғоз хоҳем кард ва ман ба изни Аллоҳ сураи навро аз ёд хоҳам кард.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'سَوْفَ نَبْدَأُ الْمُسْتَوَى الثَّالِثَ وَسَأَحْفَظُ سُورَةً جَدِيدَةً بِإِذْنِ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Имтиҳони хатмӣ ҳафтаи оянда мешавад, ҷавонон.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الِاخْتِبَارُ النِّهَائِيُّ سَيَكُونُ الْأُسْبُوعَ الْقَادِمَ يَا شَبَابُ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аз имрӯз ба баъд дер нахоҳам монд ва ин ҳафта вақтамро беҳуда сарф нахоҳам кард.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'لَنْ أَتَأَخَّرَ بَعْدَ الْيَوْمِ، وَلَنْ أُضَيِّعَ وَقْتِي هٰذَا الْأُسْبُوعَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ва мо ягон дарсро бе такрор намегузорем — ба изни Аллоҳ кӯшиш хоҳем кард.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَنَحْنُ لَنْ نَتْرُكَ أَيَّ دَرْسٍ دُونَ مُرَاجَعَةٍ، سَنَجْتَهِدُ بِإِذْنِ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Офарин! Ҳар кӣ кӯшиш кунад, ба изни Аллоҳ ноком нахоҳад шуд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'أَحْسَنْتُمَا! مَنْ اجْتَهَدَ فَلَنْ يَخِيبَ بِإِذْنِ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Оё акнун метавонӣ матни арабиро бихонӣ, Омина?', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هَلْ تَسْتَطِيعِينَ الْآنَ أَنْ تَقْرَئِي نَصًّا عَرَبِيًّا يَا آمِنَةُ؟'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, устоза, метавонам матнҳои кӯтоҳро бихонам ва бифаҳмам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ يَا أُسْتَاذَةُ، أَسْتَطِيعُ أَنْ أَقْرَأَ وَأَفْهَمَ النُّصُوصَ الْقَصِيرَةَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Ман бошам мехоҳам тафсири Қуръонро бифаҳмам ва озодона суҳбат кунам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'وَأَنَا أُرِيدُ أَنْ أَفْهَمَ تَفْسِيرَ الْقُرْآنِ وَأَتَحَدَّثَ بِطَلَاقَةٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бояд ҳар рӯз ҷумлаҳоро такрор кунӣ — ва натиҷаи некро хоҳӣ дид.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'يَجِبُ أَنْ تُكَرِّرِي الْجُمَلَ كُلَّ يَوْمٍ، وَسَوْفَ تَرَيْنَ نَتِيجَةً طَيِّبَةً.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Инак қиссае, ки дар бораи сафари оилаамон навиштам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'هٰذِهِ هِيَ الْقِصَّةُ الَّتِي كَتَبْتُهَا عَنْ رِحْلَةِ أُسْرَتِنَا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Чӣ қадар зебост! Ва инак китобе, ки дирӯз бо модарам хондам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'مَا أَجْمَلَهَا! وَهٰذَا هُوَ الْكِتَابُ الَّذِي قَرَأْتُهُ مَعَ وَالِدَتِي أَمْسِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Маълумоте, ки дар дафтар менависед, муддати дароз дар хотира мемонад.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْمَعْلُومَاتُ الَّتِي تَكْتُبْنَهَا فِي الدَّفْتَرِ تَبْقَى فِي الذَّاكِرَةِ طَوِيلًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, ва шогирдоне, ки ҳар рӯз такрор мекунанд, зуд пеш мераванд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، وَالطُّلَّابُ الَّذِينَ يُرَاجِعُونَ كُلَّ يَوْمٍ يَتَقَدَّمُونَ بِسُرْعَةٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Вақте сатҳи дуюмро оғоз кардам, гумон мекардам, ки феълҳо душворанд, аммо онҳо осон шуданд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'عِنْدَمَا بَدَأْتُ الْمُسْتَوَى الثَّانِيَ ظَنَنْتُ أَنَّ الْأَفْعَالَ صَعْبَةٌ، لٰكِنَّهَا أَصْبَحَتْ سَهْلَةً.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Бале, агар асосро фаҳмӣ — ҳама чиз осон мешавад, бинобар ин ман ҳар рӯз такрор мекунам.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَعَمْ، إِذَا فَهِمْتَ الْأَسَاسَ سَهُلَ عَلَيْكَ كُلُّ شَيْءٍ، لِذٰلِكَ أُرَاجِعُ كُلَّ يَوْمٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Агар хонишро одати ҳаррӯза кунӣ, ба зудӣ самараи онро хоҳӣ дид.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'إِذَا جَعَلْتَ الْقِرَاءَةَ عَادَةً يَوْمِيَّةً رَأَيْتَ ثَمَرَتَهَا قَرِيبًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Агар кӯшиш кунем ва сабр намоем, ба изни Аллоҳ муваффақ хоҳем шуд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'إِذَا اجْتَهَدْنَا وَصَبَرْنَا فَسَوْفَ نَنْجَحُ بِإِذْنِ اللَّهِ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Алҳамдулиллоҳ! Мо чунин пешрафти бузургро дар муддати кӯтоҳ интизор надоштем.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'الْحَمْدُ لِلَّهِ! لَمْ نَتَوَقَّعْ هٰذَا التَّقَدُّمَ الْكَبِيرَ فِي وَقْتٍ قَصِيرٍ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Аз Аллоҳ мепурсем, ки моро ба роҳҳои ҳақ ҳидоят кунад ва илми нофеи моро биафзояд.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'نَسْأَلُ اللَّهَ أَنْ يَهْدِيَنَا سُبُلَ الْحَقِّ وَأَنْ يَزِيدَنَا عِلْمًا نَافِعًا.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

INSERT INTO public.translations (entity_type, entity_id, field, lang, text, status)
SELECT 'dialog_line', id::text, 'text', 'tg', 'Омин! Саботкор бошед ва некӣ кунед — ҳамоно Аллоҳ бо некӯкорон аст.', 'published' FROM public.dialog_lines WHERE ar_vocalized = 'آمِينَ! ثَابِرُوا وَأَحْسِنُوا، إِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ.'
ON CONFLICT (entity_type, entity_id, field, lang) DO UPDATE SET text = EXCLUDED.text, status = 'published';

COMMIT;
