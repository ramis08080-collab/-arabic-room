export type AppLang = 'ru' | 'uz' | 'uz-Cyrl' | 'tt' | 'tg';

export const APP_LANGUAGES: Array<{ code: AppLang; label: string; native: string }> = [
  { code: 'ru', label: 'Русский', native: 'Русский' },
  { code: 'uz', label: 'Узбекский (лат.)', native: 'Oʻzbek' },
  { code: 'uz-Cyrl', label: 'Узбекский (кир.)', native: 'Ўзбек' },
  { code: 'tt', label: 'Татарский', native: 'Татарча' },
  { code: 'tg', label: 'Таджикский', native: 'Тоҷикӣ' }
];

type UiKey =
  | 'nav_program'
  | 'nav_words'
  | 'nav_skills'
  | 'nav_exams'
  | 'nav_live_teacher'
  | 'nav_live_student'
  | 'nav_cabinet'
  | 'nav_teacher'
  | 'nav_admin'
  | 'sign_in'
  | 'settings';

const UI_STRINGS: Record<AppLang, Record<UiKey, string>> = {
  ru: {
    nav_program: 'Программа и уроки',
    nav_words: 'Слова и норма дня',
    nav_skills: '5 Навыков',
    nav_exams: 'Экзамены и уровень',
    nav_live_teacher: 'Видеокласс',
    nav_live_student: 'Эфир',
    nav_cabinet: 'Личный кабинет',
    nav_teacher: 'Преподаватель',
    nav_admin: 'Админ и Аудиостудия',
    sign_in: 'Войти',
    settings: 'Настройки'
  },
  uz: {
    nav_program: 'Dastur va darslar',
    nav_words: 'Soʻzlar va kunlik meʼyor',
    nav_skills: '5 Koʻnikma',
    nav_exams: 'Imtihonlar va daraja',
    nav_live_teacher: 'Videosinf',
    nav_live_student: 'Efir',
    nav_cabinet: 'Shaxsiy kabinet',
    nav_teacher: 'Ustoz',
    nav_admin: 'Admin va Audiostudiya',
    sign_in: 'Kirish',
    settings: 'Sozlamalar'
  },
  'uz-Cyrl': {
    nav_program: 'Дастур ва дарслар',
    nav_words: 'Сўзлар ва кунлик меъёр',
    nav_skills: '5 Кўникма',
    nav_exams: 'Имтиҳонлар ва даража',
    nav_live_teacher: 'Видеосинф',
    nav_live_student: 'Эфир',
    nav_cabinet: 'Шахсий кабинет',
    nav_teacher: 'Устоз',
    nav_admin: 'Админ ва Аудиостудия',
    sign_in: 'Кириш',
    settings: 'Созламалар'
  },
  tt: {
    nav_program: 'Программа һәм дәресләр',
    nav_words: 'Сүзләр һәм көнлек норма',
    nav_skills: '5 Күнекмә',
    nav_exams: 'Имтиханнар һәм дәрәҗә',
    nav_live_teacher: 'Видеосыйныф',
    nav_live_student: 'Эфир',
    nav_cabinet: 'Шәхси кабинет',
    nav_teacher: 'Укытучы',
    nav_admin: 'Админ һәм Аудиостудия',
    sign_in: 'Керү',
    settings: 'Көйләүләр'
  },
  tg: {
    nav_program: 'Барнома ва дарсҳо',
    nav_words: 'Калимаҳо ва меъёри рӯз',
    nav_skills: '5 Малака',
    nav_exams: 'Имтиҳонҳо ва сатҳ',
    nav_live_teacher: 'Видеосинф',
    nav_live_student: 'Эфир',
    nav_cabinet: 'Утоқи шахсӣ',
    nav_teacher: 'Омӯзгор',
    nav_admin: 'Админ ва Аудиостудия',
    sign_in: 'Воридшавӣ',
    settings: 'Танзимот'
  }
};

export function uiText(lang: string | undefined | null, key: UiKey): string {
  const code = (APP_LANGUAGES.some((l) => l.code === lang) ? lang : 'ru') as AppLang;
  return UI_STRINGS[code][key] || UI_STRINGS.ru[key];
}
