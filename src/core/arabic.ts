import type { HarakatMode } from '../domain/types';

// Невидимые управляющие символы направления текста (RLM, LRM, ALM, ZWSP, ZWNJ, ZWJ, BOM и др.),
// которые автоматически вставляют клавиатуры iOS/Android и голосовой ввод
const INVISIBLE_BIDI_RE = /[\u061C\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;

// Диапазон арабских огласовок (харакатов), коранических знаков и татвиля
const HARAKAT_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
// Внутренние харакаты слова (сохраняет только огласовку на последней букве перед пробелом/знаком)
const INNER_HARAKAT_RE = /([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;

export function stripHarakat(text: string): string {
  return (text || '').replace(HARAKAT_RE, '');
}

export function formatArabic(text: string, mode: HarakatMode = 'full'): string {
  if (!text) return '';
  if (mode === 'plain') return stripHarakat(text);
  if (mode === 'endings') return text.replace(INNER_HARAKAT_RE, '');
  return text;
}

export function normalizeArabicForCheck(text: string): string {
  return stripHarakat((text || '').normalize('NFKC').replace(INVISIBLE_BIDI_RE, ''))
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ىی]/g, 'ي')
    .replace(/ک/g, 'ك')
    .replace(/[ةھہە]/g, 'ه')
    .replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const VOWEL_MARKS_RE = /[\u064B-\u0652\u0670]/;
const DIACRITIC_SINGLE_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/;

/**
 * Разбивает нормализованный арабский текст на массив [базовый_символ, гласные_огласовки]
 * для точной проверки падежных и словарных огласовок без ложных срабатываний на шадду/татвиль.
 */
function tokenizeArabicWithVowels(text: string): Array<{ base: string; vowels: string }> {
  const cleaned = (text || '')
    .normalize('NFKC')
    .replace(INVISIBLE_BIDI_RE, '')
    .replace(/\u0640/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ىی]/g, 'ي')
    .replace(/ک/g, 'ك')
    .replace(/[ةھہە]/g, 'ه')
    .replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const out: Array<{ base: string; vowels: string }> = [];
  for (const ch of cleaned) {
    if (DIACRITIC_SINGLE_RE.test(ch)) {
      if (out.length > 0 && VOWEL_MARKS_RE.test(ch)) {
        out[out.length - 1].vowels += ch;
      }
    } else {
      out.push({ base: ch, vowels: '' });
    }
  }
  return out;
}

/**
 * Проверяет, что все огласовки, явно указанные учеником, совпадают с огласованным эталоном.
 * Если ученик не ставил огласовку над конкретной буквой — она не считается ошибкой;
 * если же поставил неверную (например, дамму الطَّالِبُ вместо кясры الطَّالِبِ) — возвращает false.
 */
function areHarakatCompatible(yours: string, expected: string, strictAll: boolean): boolean {
  const a = tokenizeArabicWithVowels(yours);
  const b = tokenizeArabicWithVowels(expected);
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i].base !== b[i].base) return false;
    if (strictAll) {
      if (a[i].vowels !== b[i].vowels) return false;
    } else if (a[i].vowels && b[i].vowels && a[i].vowels !== b[i].vowels) {
      return false;
    }
  }
  return true;
}

/**
 * Проверка сборки предложения из готовых плиток (build_sentence / compose_sentence):
 * учитывает точные огласовки, чтобы дистрактор с другим падежом (الْمُعَلِّمُ vs الْمُعَلِّمِ)
 * не засчитывался как правильный ответ.
 */
export function matchesArabicTiles(yours: string, expected: string): boolean {
  if (normalizeArabicForCheck(yours) !== normalizeArabicForCheck(expected)) return false;
  if (!VOWEL_MARKS_RE.test(expected)) return true;
  return areHarakatCompatible(yours, expected, true);
}

/**
 * Проверка письменного перевода / диктанта (translate_sentence / dictation):
 * - ввод с клавиатуры БЕЗ огласовок засчитывается (как раньше);
 * - если ученик ввёл или вставил из опорных слов текст С огласовками,
 *   проверяется их совпадение с огласованными эталонами из accepted.
 */
export function matchesAnyAcceptedArabic(yours: string, accepted: string[]): boolean {
  const normYours = normalizeArabicForCheck(yours);
  if (!normYours) return false;
  const matchedBase = accepted.filter((acc) => normalizeArabicForCheck(acc) === normYours);
  if (matchedBase.length === 0) return false;
  if (!VOWEL_MARKS_RE.test(yours)) return true;
  const vocalizedRefs = matchedBase.filter((acc) => VOWEL_MARKS_RE.test(acc));
  if (vocalizedRefs.length === 0) return true;
  return vocalizedRefs.some((ref) => areHarakatCompatible(yours, ref, false));
}

// Непрерывный арабский фрагмент внутри смешанного текста (включая разделители
// корней «ص - د - ق», «ص-د-ق», слогов «بَدْ-رٌ», формул «بَيْتِ + هِ»,
// «بِ + نْ = بِنْ», перечислений «ا · ب · ت», «ا / ب / ت», глагольных пар
// «رَاجَعَ — يُرَاجِعُ», шаблонов «تَـ ... ـِينَ» и стрелок «تَتَفَرَّقُوا → تَفَرَّقُوا»).
// Благодаря единому прогону <span dir="rtl"> буквы корней и арабские выражения
// всегда идут справа налево, а не разбиваются на изолированные LTR-блоки.
export const AR_RUN_RE =
  /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:(?:\s+|\s*(?:[-–—+=·/→←↔…]|\.{3})\s*)[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;

export function hasArabic(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

export function hasLtrLetters(text: string): boolean {
  return /[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(text);
}

/**
 * В Unicode стрелка → (U+2192) не зеркалируется автоматически в RTL,
 * поэтому внутри арабского RTL-фрагмента заменяем → на ←,
 * чтобы «ث → ب → ت» отображалось справа налево как «ت ← ب ← ث».
 */
export function fixRtlArrowsInRun(arabicRun: string): string {
  return arabicRun.includes('→') ? arabicRun.replace(/→/g, '←') : arabicRun;
}

export function toArabicDigits(n: number | string): string {
  return String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)] || d);
}
