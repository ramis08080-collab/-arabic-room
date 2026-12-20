import type { HarakatMode } from '../domain/types';

// Диапазон арабских огласовок (харакатов) и татвиля
const HARAKAT_RE = /[\u064B-\u065F\u0670\u0640]/g;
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
  return stripHarakat(text)
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function toArabicDigits(n: number | string): string {
  return String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)] || d);
}
