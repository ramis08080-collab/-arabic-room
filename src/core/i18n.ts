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
  | 'settings';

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
    settings: 'Настройки'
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
    settings: 'Sozlamalar'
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
    settings: 'Созламалар'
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
    settings: 'Көйләүләр'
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
    settings: 'Танзимот'
  }
};

export function uiText(lang: string | undefined | null, key: UiKey): string {
  const code = (APP_LANGUAGES.some((l) => l.code === lang) ? lang : 'ru') as AppLang;
  return UI_STRINGS[code][key] || UI_STRINGS.ru[key];
}
