import { AR_RUN_RE, fixRtlArrowsInRun, formatArabic, hasArabic, hasLtrLetters } from '../core/arabic';
import type { HarakatMode } from '../domain/types';

export function esc(v: unknown): string {
  return String(v ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

/**
 * Оборачивает арабские фрагменты (включая корни вида «ص - د - ق», формулы и
 * пары глаголов) внутри смешанного текста в единый <span class="ar-inline" dir="rtl">,
 * чтобы они всегда отображались справа налево.
 */
export function renderMixedArabic(text: string, harakatMode: HarakatMode = 'full'): string {
  if (!hasArabic(text)) return esc(text);
  const formatted = formatArabic(text, harakatMode);
  let out = '';
  let last = 0;
  for (const m of formatted.matchAll(AR_RUN_RE)) {
    const idx = m.index ?? 0;
    let end = idx + m[0].length;
    let run = m[0];

    // Если сразу после арабской фразы стоит знак препинания (!, ?, или точка в начале строки
    // перед пояснением), включаем его в тот же RTL-блок, чтобы он отображался в конце
    // арабской фразы (слева), а не прилипал к её началу (справа).
    const nextChar = formatted[end];
    const afterNext = formatted[end + 1] ?? '';
    if (nextChar === '!' || nextChar === '?') {
      const startsWithArabic = !hasLtrLetters(formatted.slice(0, idx));
      const isQuoted = afterNext === '»' || afterNext === '"' || afterNext === "'";
      const isMultiWord = /\s/.test(run);
      const beforeParen = /^\s*\(/.test(formatted.slice(end + 1));
      if (startsWithArabic || isQuoted || isMultiWord || beforeParen) {
        run += nextChar;
        end += 1;
      }
    } else if (nextChar === '.' && afterNext !== '.') {
      const startsWithArabic = !hasLtrLetters(formatted.slice(0, idx));
      const hasTrailingExplain = /\s+\S/.test(formatted.slice(end + 1));
      if (startsWithArabic && hasTrailingExplain) {
        run += nextChar;
        end += 1;
      }
    }

    if (idx > last) out += esc(formatted.slice(last, idx));
    out += `<span class="ar-inline" dir="rtl">${esc(fixRtlArrowsInRun(run))}</span>`;
    last = end;
  }
  if (last < formatted.length) out += esc(formatted.slice(last));
  return out;
}

/**
 * Единообразный рендер текста варианта ответа:
 * - чисто арабский вариант рендерится крупным шрифтом .ar (RTL);
 * - смешанный текст (русский/узбекский/татарский/таджикский + арабские вставки)
 *   сохраняет единый обычный шрифт кнопки, оборачивая в .ar-inline только арабские фрагменты.
 */
export function renderOptionText(text: string, harakatMode: HarakatMode = 'full', pureArSizePx = 22): string {
  if (!hasArabic(text)) return esc(text);
  const formatted = formatArabic(text, harakatMode);
  if (!hasLtrLetters(formatted)) {
    return `<span class="ar" dir="rtl" style="font-size:${pureArSizePx}px">${esc(fixRtlArrowsInRun(formatted))}</span>`;
  }
  return renderMixedArabic(text, harakatMode);
}

export function renderMarkdownLite(md: string): string {
  return esc(md)
    .replace(/\\n/g, '\n')
    .split(/\n{2,}/)
    .map((p) => {
      const formatted = p
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br/>');
      return `<p>${formatted}</p>`;
    })
    .join('');
}

export function posLabel(pos: string | null): string {
  const lang = (document.documentElement.lang || 'ru') as string;
  const maps: Record<string, Record<string, string>> = {
    ru: {
      noun: 'сущ.',
      verb: 'глагол',
      adj: 'прил.',
      pronoun: 'мест.',
      preposition: 'предлог',
      particle: 'частица',
      numeral: 'числ.',
      phrase: 'выражение',
      letter: 'буква'
    },
    uz: {
      noun: 'ot',
      verb: 'feʼl',
      adj: 'sifat',
      pronoun: 'olmosh',
      preposition: 'koʻmakchi',
      particle: 'yuklama',
      numeral: 'son',
      phrase: 'ibora',
      letter: 'harf'
    },
    'uz-Cyrl': {
      noun: 'от',
      verb: 'феъл',
      adj: 'сифат',
      pronoun: 'олмош',
      preposition: 'кўмакчи',
      particle: 'юклама',
      numeral: 'сон',
      phrase: 'ибора',
      letter: 'ҳарф'
    },
    tt: {
      noun: 'исем',
      verb: 'фигыль',
      adj: 'сыйфат',
      pronoun: 'алмашлык',
      preposition: 'бәйлек',
      particle: 'кисәкчә',
      numeral: 'сан',
      phrase: 'гыйбарә',
      letter: 'хәреф'
    },
    tg: {
      noun: 'исм',
      verb: 'феъл',
      adj: 'сифат',
      pronoun: 'ҷонишин',
      preposition: 'пешоянд',
      particle: 'ҳиссача',
      numeral: 'шумора',
      phrase: 'ибора',
      letter: 'ҳарф'
    }
  };
  const map = maps[lang] || maps.ru;
  return pos ? map[pos] || pos : '';
}

export const ICON_PLAY = `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;
export const ICON_STOP = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`;
export const ICON_VOLUME = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
