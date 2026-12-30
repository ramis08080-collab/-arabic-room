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
