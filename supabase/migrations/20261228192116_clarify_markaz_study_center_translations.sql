-- Clarify translation of مَرْكَز (учебный центр) across Lessons 4, 5, 8, and 10 in all 5 UI languages
BEGIN;

-- 1. Russian source strings in public.dialog_lines
UPDATE public.dialog_lines
SET ru = 'Меня зовут Амина, а Тарик — мой брат. Я ученица в учебном центре.'
WHERE id = 40;

UPDATE public.dialog_lines
SET ru = 'Добро пожаловать в наш город и в наш учебный центр, сестра моя!'
WHERE id = 49;

UPDATE public.dialog_lines
SET ru = 'В нашем учебном центре учатся старательные студенты с востока и с запада.'
WHERE id = 62;

UPDATE public.dialog_lines
SET ru = 'А где мечеть? Она далеко? — Нет, она близко, позади учебного центра.'
WHERE id = 77;

-- 2. Other 4 languages in public.translations (tt, uz, uz-Cyrl, tg)
UPDATE public.translations
SET text = 'Минем исемем Әминә, ә Тарик — минем абыем. Мин уку үзәгендә укучы.', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '40' AND lang = 'tt';

UPDATE public.translations
SET text = 'Ismim Omina, Toriq esa mening akam. Men oʻquv markazida oʻquvchiman.', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '40' AND lang = 'uz';

UPDATE public.translations
SET text = 'Исмим Омина, Ториқ эса менинг акам. Мен ўқув марказида ўқувчиман.', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '40' AND lang = 'uz-Cyrl';

UPDATE public.translations
SET text = 'Номи ман Омина аст ва Ториқ бародарам мебошад. Ман шогирддухтар дар маркази таълимӣ ҳастам.', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '40' AND lang = 'tg';

UPDATE public.translations
SET text = 'Шәһәребезгә һәм уку үзәгебезгә рәхим ит, кардәшем!', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '49' AND lang = 'tt';

UPDATE public.translations
SET text = 'Shahrimizga va oʻquv markazimizga xush kelibsan, singlim!', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '49' AND lang = 'uz';

UPDATE public.translations
SET text = 'Шаҳримизга ва ўқув марказимизга хуш келибсан, синглим!', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '49' AND lang = 'uz-Cyrl';

UPDATE public.translations
SET text = 'Ба шаҳри мо ва ба маркази таълимии мо хуш омадӣ, хоҳарам!', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '49' AND lang = 'tg';

UPDATE public.translations
SET text = 'Безнең уку үзәгендә көнчыгыштан һәм көнбатыштан килгән тырыш укучылар белем ала.', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '62' AND lang = 'tt';

UPDATE public.translations
SET text = 'Oʻquv markazimizda sharqdan ham, gʻarbdan ham tirishqoq talabalar oʻqiydi.', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '62' AND lang = 'uz';

UPDATE public.translations
SET text = 'Ўқув марказимизда шарқдан ҳам, ғарбдан ҳам тиришқоқ талабалар ўқийди.', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '62' AND lang = 'uz-Cyrl';

UPDATE public.translations
SET text = 'Дар маркази таълимии мо донишҷӯёни кӯшо аз шарқ ва аз ғарб таҳсил мекунанд.', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '62' AND lang = 'tg';

UPDATE public.translations
SET text = 'Ә мәчет кайда? Ул еракмы? — Юк, ул якын, уку үзәге артында.', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '77' AND lang = 'tt';

UPDATE public.translations
SET text = 'Masjid qayerda? U uzoqdami? — Yoʻq, u yaqin, oʻquv markazining orqasida.', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '77' AND lang = 'uz';

UPDATE public.translations
SET text = 'Масжид қаерда? У узоқдами? — Йўқ, у яқин, ўқув марказининг орқасида.', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '77' AND lang = 'uz-Cyrl';

UPDATE public.translations
SET text = 'Масҷид дар куҷост? Оё он дур аст? — Не, он наздик, дар пушти маркази таълимӣ аст.', updated_at = now()
WHERE entity_type = 'dialog_line' AND entity_id = '77' AND lang = 'tg';

COMMIT;
