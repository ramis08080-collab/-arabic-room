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

export function toArabicDigits(n: number | string): string {
  return String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)] || d);
}
