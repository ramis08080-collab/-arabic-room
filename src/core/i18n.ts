export type AppLang = 'ru' | 'uz' | 'uz-Cyrl' | 'tt' | 'tg';

export const APP_LANGUAGES: Array<{ code: AppLang; label: string; native: string }> = [
  { code: 'ru', label: 'Русский', native: 'Русский' },
  { code: 'uz', label: 'Узбекский (лат.)', native: 'Oʻzbek' },
  { code: 'uz-Cyrl', label: 'Узбекский (кир.)', native: 'Ўзбек' },
  { code: 'tt', label: 'Татарский', native: 'Татарча' },
  { code: 'tg', label: 'Таджикский', native: 'Тоҷикӣ' }
];

export type UiKey =
  | 'nav_home'
  | 'nav_study'
  | 'nav_study_mobile'
  | 'nav_practice'
  | 'nav_exams'
  | 'nav_exams_mobile'
  | 'nav_profile'
  | 'nav_program'
  | 'nav_words'
  | 'nav_skills'
  | 'nav_live_teacher'
  | 'nav_live_student'
  | 'nav_cabinet'
  | 'nav_teacher'
  | 'nav_admin'
  | 'sign_in'
  | 'settings'
  | 'auth_subtitle'
  | 'auth_pill_1'
  | 'auth_pill_2'
  | 'auth_pill_3'
  | 'auth_choose_lang'
  | 'auth_title_signin'
  | 'auth_title_signup'
  | 'auth_title_forgot'
  | 'auth_desc_signin'
  | 'auth_desc_forgot'
  | 'auth_btn_google'
  | 'auth_or_email'
  | 'auth_label_name'
  | 'auth_label_email'
  | 'auth_label_pass'
  | 'auth_btn_signin'
  | 'auth_btn_signup'
  | 'auth_btn_forgot'
  | 'auth_toggle_signup'
  | 'auth_toggle_signin'
  | 'auth_back_signin'
  | 'auth_forgot_link'
  | 'auth_privacy'
  | 'ob_title'
  | 'ob_subtitle'
  | 'ob_solo_title'
  | 'ob_solo_desc'
  | 'ob_solo_cta'
  | 'ob_group_title'
  | 'ob_group_desc'
  | 'ob_code_placeholder'
  | 'ob_code_submit'
  | 'ob_footer_note'
  | 'ob_invite_detected';

const UI_STRINGS: Record<AppLang, Record<UiKey, string>> = {
  ru: {
    nav_home: 'Главная',
    nav_study: 'Обучение',
    nav_study_mobile: 'Учёба',
    nav_practice: 'Практика',
    nav_exams: 'Экзамены',
    nav_exams_mobile: 'Экзамен',
    nav_profile: 'Профиль',
    nav_program: 'Программа и уроки',
    nav_words: 'Слова и норма дня',
    nav_skills: '5 Навыков',
    nav_live_teacher: 'Видеокласс',
    nav_live_student: 'Эфир',
    nav_cabinet: 'Личный кабинет',
    nav_teacher: 'Преподаватель',
    nav_admin: 'Администрирование',
    sign_in: 'Войти',
    settings: 'Настройки',
    auth_subtitle: 'Системный путь к пониманию арабского языка — от первых диалогов до первоисточников',
    auth_pill_1: 'Уровни и живые диалоги',
    auth_pill_2: 'Студийная озвучка и Коран',
    auth_pill_3: 'Словарь, 5 навыков и экзамены',
    auth_choose_lang: 'Язык обучения',
    auth_title_signin: 'Вход в личный кабинет',
    auth_title_signup: 'Регистрация',
    auth_title_forgot: 'Восстановление пароля',
    auth_desc_signin: 'Войдите, чтобы открыть учебную программу, личный словарь, практику и экзамены.',
    auth_desc_forgot: 'Укажите электронную почту вашего аккаунта — мы отправим ссылку для установки нового пароля.',
    auth_btn_google: 'Продолжить через Google',
    auth_or_email: 'или по почте',
    auth_label_name: 'Имя и фамилия',
    auth_label_email: 'Электронная почта',
    auth_label_pass: 'Пароль',
    auth_btn_signin: 'Войти',
    auth_btn_signup: 'Зарегистрироваться',
    auth_btn_forgot: 'Отправить ссылку для сброса пароля',
    auth_toggle_signup: 'Создать аккаунт',
    auth_toggle_signin: 'Уже есть аккаунт',
    auth_back_signin: '← Ко входу',
    auth_forgot_link: 'Забыли пароль?',
    auth_privacy: 'Политика конфиденциальности',
    ob_title: 'Как вы планируете обучаться?',
    ob_subtitle: 'Выберите удобный формат — так мы сразу настроим ваш личный кабинет.',
    ob_solo_title: 'Учиться самостоятельно',
    ob_solo_desc: 'Свободный ритм, личная ежедневная норма слов, поэтапное открытие уроков, 5 навыков и экзамены.',
    ob_solo_cta: 'Начать самостоятельно',
    ob_group_title: 'У меня есть код от преподавателя',
    ob_group_desc: 'Присоединитесь к учебной группе: домашние задания, проверка от устаза, уведомления и живой «Эфир».',
    ob_code_placeholder: 'Код группы (например: A1B2C3)',
    ob_code_submit: 'Присоединиться к группе',
    ob_footer_note: 'Формат всегда можно изменить позже в разделе «Профиль».',
    ob_invite_detected: 'Обнаружен код приглашения от преподавателя — просто нажмите кнопку ниже!'
  },
  uz: {
    nav_home: 'Asosiy',
    nav_study: 'Taʼlim',
    nav_study_mobile: 'Taʼlim',
    nav_practice: 'Mashq',
    nav_exams: 'Imtihonlar',
    nav_exams_mobile: 'Imtihon',
    nav_profile: 'Profil',
    nav_program: 'Dastur va darslar',
    nav_words: 'Soʻzlar va kunlik meʼyor',
    nav_skills: '5 Koʻnikma',
    nav_live_teacher: 'Videosinf',
    nav_live_student: 'Efir',
    nav_cabinet: 'Shaxsiy kabinet',
    nav_teacher: 'Ustoz',
    nav_admin: 'Boshqaruv',
    sign_in: 'Kirish',
    settings: 'Sozlamalar',
    auth_subtitle: 'Arab tilini tizimli oʻrganish yoʻli — ilk suhbatlardan asl manbalargacha',
    auth_pill_1: 'Darajalar va jonli dialoglar',
    auth_pill_2: 'Studiyaviy ovoz va Qurʼon',
    auth_pill_3: 'Lugʻat, 5 koʻnikma va imtihonlar',
    auth_choose_lang: 'Taʼlim tili',
    auth_title_signin: 'Shaxsiy kabinetga kirish',
    auth_title_signup: 'Roʻyxatdan oʻtish',
    auth_title_forgot: 'Parolni tiklash',
    auth_desc_signin: 'Oʻquv dasturi, shaxsiy lugʻat, mashqlar va imtihonlarni ochish uchun tizimga kiring.',
    auth_desc_forgot: 'Akkauntingiz elektron pochtasini kiriting — yangi parol oʻrnatish havolasini yuboramiz.',
    auth_btn_google: 'Google orqali davom etish',
    auth_or_email: 'yoki pochta orqali',
    auth_label_name: 'Ism va familiya',
    auth_label_email: 'Elektron pochta',
    auth_label_pass: 'Parol',
    auth_btn_signin: 'Kirish',
    auth_btn_signup: 'Roʻyxatdan oʻtish',
    auth_btn_forgot: 'Parolni tiklash havolasini yuborish',
    auth_toggle_signup: 'Akkaunt yaratish',
    auth_toggle_signin: 'Akkauntim bor',
    auth_back_signin: '← Kirishga qaytish',
    auth_forgot_link: 'Parolni unutdingizmi?',
    auth_privacy: 'Maxfiylik siyosati',
    ob_title: 'Qanday tarzda taʼlim olmoqchisiz?',
    ob_subtitle: 'Qulay formatni tanlang — shaxsiy kabinetingizni shunga moslab beramiz.',
    ob_solo_title: 'Mustaqil oʻrganish',
    ob_solo_desc: 'Erkin jadval, kunlik soʻz meʼyori, darslarni bosqichma-bosqich ochish, 5 koʻnikma va imtihonlar.',
    ob_solo_cta: 'Mustaqil boshlash',
    ob_group_title: 'Ustozdan guruh kodim bor',
    ob_group_desc: 'Oʻquv guruhiga qoʻshiling: uy vazifalari, ustoz tekshiruvi, bildirishnomalar va jonli «Efir».',
    ob_code_placeholder: 'Guruh kodi (masalan: A1B2C3)',
    ob_code_submit: 'Guruhga qoʻshilish',
    ob_footer_note: 'Formatni istalgan vaqtda «Profil» boʻlimida oʻzgartirishingiz mumkin.',
    ob_invite_detected: 'Ustozning taklif kodi topildi — quyidagi tugmani bosing!'
  },
  'uz-Cyrl': {
    nav_home: 'Асосий',
    nav_study: 'Таълим',
    nav_study_mobile: 'Таълим',
    nav_practice: 'Машқ',
    nav_exams: 'Имтиҳонлар',
    nav_exams_mobile: 'Имтиҳон',
    nav_profile: 'Профил',
    nav_program: 'Дастур ва дарслар',
    nav_words: 'Сўзлар ва кунлик меъёр',
    nav_skills: '5 Кўникма',
    nav_live_teacher: 'Видеосинф',
    nav_live_student: 'Эфир',
    nav_cabinet: 'Шахсий кабинет',
    nav_teacher: 'Устоз',
    nav_admin: 'Бошқарув',
    sign_in: 'Кириш',
    settings: 'Созламалар',
    auth_subtitle: 'Араб тилини тизимли ўрганиш йўли — илк суҳбатлардан асл манбаларгача',
    auth_pill_1: 'Даражалар ва жонли диалоглар',
    auth_pill_2: 'Студиявий овоз ва Қуръон',
    auth_pill_3: 'Луғат, 5 кўникма ва имтиҳонлар',
    auth_choose_lang: 'Таълим тили',
    auth_title_signin: 'Шахсий кабинетга кириш',
    auth_title_signup: 'Рўйхатдан ўтиш',
    auth_title_forgot: 'Паролни тиклаш',
    auth_desc_signin: 'Ўқув дастури, шахсий луғат, машқлар ва имтиҳонларни очиш учун тизимга киринг.',
    auth_desc_forgot: 'Аккаунтингиз электрон почтасини киритинг — янги парол ўрнатиш ҳаволасини юборамиз.',
    auth_btn_google: 'Google орқали давом этиш',
    auth_or_email: 'ёки почта орқали',
    auth_label_name: 'Исм ва фамилия',
    auth_label_email: 'Электрон почта',
    auth_label_pass: 'Парол',
    auth_btn_signin: 'Кириш',
    auth_btn_signup: 'Рўйхатдан ўтиш',
    auth_btn_forgot: 'Паролни тиклаш ҳаволасини юбориш',
    auth_toggle_signup: 'Аккаунт яратиш',
    auth_toggle_signin: 'Аккаунтим бор',
    auth_back_signin: '← Киришга қайтиш',
    auth_forgot_link: 'Паролни унутдингизми?',
    auth_privacy: 'Махфийлик сиёсати',
    ob_title: 'Қандай тарзда таълим олмоқчисиз?',
    ob_subtitle: 'Қулай форматни танланг — шахсий кабинетингизни шунга мослаб берамиз.',
    ob_solo_title: 'Мустақил ўрганиш',
    ob_solo_desc: 'Эркин жадвал, кунлик сўз меъёри, дарсларни босқичма-босқич очиш, 5 кўникма ва имтиҳонлар.',
    ob_solo_cta: 'Мустақил бошлаш',
    ob_group_title: 'Устоздан гуруҳ кодим бор',
    ob_group_desc: 'Ўқув гуруҳига қўшилинг: уй вазифалари, устоз текшируви, билдиришномалар ва жонли «Эфир».',
    ob_code_placeholder: 'Гуруҳ коди (масалан: A1B2C3)',
    ob_code_submit: 'Гуруҳга қўшилиш',
    ob_footer_note: 'Форматни исталган вақтда «Профил» бўлимида ўзгартиришингиз мумкин.',
    ob_invite_detected: 'Устознинг таклиф коди топилди — қуйидаги тугмани босинг!'
  },
  tt: {
    nav_home: 'Баш бит',
    nav_study: 'Уку',
    nav_study_mobile: 'Уку',
    nav_practice: 'Күнекмә',
    nav_exams: 'Имтиханнар',
    nav_exams_mobile: 'Имтихан',
    nav_profile: 'Профиль',
    nav_program: 'Программа һәм дәресләр',
    nav_words: 'Сүзләр һәм көнлек норма',
    nav_skills: '5 Күнекмә',
    nav_live_teacher: 'Видеосыйныф',
    nav_live_student: 'Эфир',
    nav_cabinet: 'Шәхси кабинет',
    nav_teacher: 'Укытучы',
    nav_admin: 'Идарә',
    sign_in: 'Керү',
    settings: 'Көйләүләр',
    auth_subtitle: 'Гарәп телен эзлекле өйрәнү юлы — беренче диалоглардан алып беренчел чыганакларга кадәр',
    auth_pill_1: 'Дәрәҗәләр һәм җанлы диалоглар',
    auth_pill_2: 'Студия тавышы һәм Коръән',
    auth_pill_3: 'Сүзлек, 5 күнекмә һәм имтиханнар',
    auth_choose_lang: 'Уку теле',
    auth_title_signin: 'Шәхси кабинетка керү',
    auth_title_signup: 'Теркәлү',
    auth_title_forgot: 'Серсүзне торгызу',
    auth_desc_signin: 'Уку программасын, шәхси сүзлекне, күнекмәләрне һәм имтиханнарны ачу өчен керегез.',
    auth_desc_forgot: 'Электрон почтагызны языгыз — яңа серсүз кую өчен сылтама җибәрербез.',
    auth_btn_google: 'Google аша дәвам итү',
    auth_or_email: 'яки почта аша',
    auth_label_name: 'Исем һәм фамилия',
    auth_label_email: 'Электрон почта',
    auth_label_pass: 'Серсүз',
    auth_btn_signin: 'Керү',
    auth_btn_signup: 'Теркәлү',
    auth_btn_forgot: 'Серсүзне яңарту сылтамасын җибәрү',
    auth_toggle_signup: 'Аккаунт ачу',
    auth_toggle_signin: 'Аккаунтым бар',
    auth_back_signin: '← Керүгә кайту',
    auth_forgot_link: 'Серсүзне оныттыгызмы?',
    auth_privacy: 'Хосусыйлык сәясәте',
    ob_title: 'Ничек укырга җыенасыз?',
    ob_subtitle: 'Уңайлы форматны сайлагыз — шәхси кабинетыгызны шундук көйләрбез.',
    ob_solo_title: 'Мөстәкыйль уку',
    ob_solo_desc: 'Ирекле график, көнлек сүз нормасы, дәресләрне эзлекле ачу, 5 күнекмә һәм имтиханнар.',
    ob_solo_cta: 'Мөстәкыйль башлау',
    ob_group_title: 'Укытучыдан төркем кодым бар',
    ob_group_desc: 'Уку төркеменә кушылыгыз: өй эшләре, остаз тикшерүе, хәбәрләр һәм җанлы «Эфир».',
    ob_code_placeholder: 'Төркем коды (мәсәлән: A1B2C3)',
    ob_code_submit: 'Төркемгә кушылу',
    ob_footer_note: 'Форматны теләсә кайсы вакытта «Профиль» бүлегендә үзгәртеп була.',
    ob_invite_detected: 'Укытучыдан чакыру коды табылды — түбәндәге төймәгә басыгыз!'
  },
  tg: {
    nav_home: 'Асосӣ',
    nav_study: 'Омӯзиш',
    nav_study_mobile: 'Омӯзиш',
    nav_practice: 'Машқ',
    nav_exams: 'Имтиҳонҳо',
    nav_exams_mobile: 'Имтиҳон',
    nav_profile: 'Профил',
    nav_program: 'Барнома ва дарсҳо',
    nav_words: 'Калимаҳо ва меъёри рӯз',
    nav_skills: '5 Малака',
    nav_live_teacher: 'Видеосинф',
    nav_live_student: 'Эфир',
    nav_cabinet: 'Утоқи шахсӣ',
    nav_teacher: 'Омӯзгор',
    nav_admin: 'Идоракунӣ',
    sign_in: 'Воридшавӣ',
    settings: 'Танзимот',
    auth_subtitle: 'Роҳи низомманди омӯзиши забони арабӣ — аз нахустин муколамаҳо то сарчашмаҳои аслӣ',
    auth_pill_1: 'Сатҳҳо ва муколамаҳои зинда',
    auth_pill_2: 'Садогузории студиявӣ ва Қуръон',
    auth_pill_3: 'Луғат, 5 малака ва имтиҳонҳо',
    auth_choose_lang: 'Забони омӯзиш',
    auth_title_signin: 'Воридшавӣ ба утоқи шахсӣ',
    auth_title_signup: 'Сабти ном',
    auth_title_forgot: 'Барқароркунии рамз',
    auth_desc_signin: 'Барои кушодани барномаи таълимӣ, луғати шахсӣ, машқҳо ва имтиҳонҳо ворид шавед.',
    auth_desc_forgot: 'Почтаи электронии худро ворид кунед — мо пайванди ивази рамзро мефиристем.',
    auth_btn_google: 'Идома додан бо Google',
    auth_or_email: 'ё тавассути почта',
    auth_label_name: 'Ном ва насаб',
    auth_label_email: 'Почтаи электронӣ',
    auth_label_pass: 'Рамзи убур',
    auth_btn_signin: 'Ворид шудан',
    auth_btn_signup: 'Сабти ном кардан',
    auth_btn_forgot: 'Фиристодани пайванди барқароркунӣ',
    auth_toggle_signup: 'Сохтани аккаунт',
    auth_toggle_signin: 'Аллакай аккаунт дорам',
    auth_back_signin: '← Бозгашт ба воридшавӣ',
    auth_forgot_link: 'Рамзро фаромӯш кардед?',
    auth_privacy: 'Сиёсати махфият',
    ob_title: 'Чӣ гуна омӯхтан мехоҳед?',
    ob_subtitle: 'Формати мувофиқро интихоб кунед — мо утоқи шахсии шуморо мувофиқан танзим мекунем.',
    ob_solo_title: 'Омӯзиши мустақилона',
    ob_solo_desc: 'Ҷадвали озод, меъёри рӯзонаи калимаҳо, кушодани марҳилавии дарсҳо, 5 малака ва имтиҳонҳо.',
    ob_solo_cta: 'Мустақилона оғоз кардан',
    ob_group_title: 'Аз устоз рамзи гурӯҳ дорам',
    ob_group_desc: 'Ба гурӯҳи таълимӣ пайваст шавед: вазифаҳои хонагӣ, санҷиши устоз, огоҳиномаҳо ва «Эфир»-и зинда.',
    ob_code_placeholder: 'Рамзи гурӯҳ (масалан: A1B2C3)',
    ob_code_submit: 'Пайваст шудан ба гурӯҳ',
    ob_footer_note: 'Форматро ҳар вақт дар бахши «Профил» иваз кардан мумкин аст.',
    ob_invite_detected: 'Рамзи даъвати устоз ёфт шуд — тугмаи зерро пахш кунед!'
  }
};

export function uiText(lang: string | undefined | null, key: UiKey): string {
  const code = (APP_LANGUAGES.some((l) => l.code === lang) ? lang : 'ru') as AppLang;
  return UI_STRINGS[code][key] || UI_STRINGS.ru[key];
}
