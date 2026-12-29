import { formatArabic, normalizeArabicForCheck } from '../core/arabic';
import { audioPlayer } from '../core/audio';
import { prepareAudioCapture } from '../core/nativeBridge';
import { uiText } from '../core/i18n';
import type { Exercise, HarakatMode } from '../domain/types';
import { settingsManager } from '../features/settings/SettingsManager';
import { esc, ICON_VOLUME } from '../ui/helpers';

function fixRtlArrows(text: string): string {
  // Unicode → (U+2192) is not bidi-mirrored in RTL, so flip → to ← in pure-Arabic sequences
  // so "ث → ب → ت" renders visually right-to-left as "ت ← ب ← ث".
  if (/[\u0600-\u06FF]/.test(text) && !/[A-Za-zА-Яа-яЁё]/.test(text) && text.includes('→')) {
    return text.replace(/→/g, '←');
  }
  return text;
}

export interface MistakeRecord {
  prompt: string;
  yours: string;
  expected: string;
  explanation: string | null;
}

export interface RunnerOptions {
  exercises: Exercise[];
  harakatMode: HarakatMode;
  finalCheckMode: boolean; // true = без подсказок и без показа ответа до завершения всех вопросов (п. 5.5 ТЗ)
  onComplete?: (scorePct: number, mistakes: MistakeRecord[]) => Promise<void> | void;
  onRestart?: () => void;
}

const ARABIC_KEYS = [
  'ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'د',
  'ش', 'س', 'ي', 'ب', 'ل', 'ا', 'أ', 'إ', 'ت', 'ن', 'م', 'ك', 'ط',
  'ئ', 'ء', 'ؤ', 'ر', 'ى', 'ة', 'و', 'ز', 'ظ', 'ذ'
];

const ARABIC_HARAKAT_KEYS: Array<{ label: string; char: string; title: string }> = [
  { label: 'ـَ', char: '\u064E', title: 'Фатха' },
  { label: 'ـِ', char: '\u0650', title: 'Кясра' },
  { label: 'ـُ', char: '\u064F', title: 'Дамма' },
  { label: 'ـْ', char: '\u0652', title: 'Сукун' },
  { label: 'ـّ', char: '\u0651', title: 'Шадда' },
  { label: 'ـً', char: '\u064B', title: 'Танвин фатх' },
  { label: 'ـٍ', char: '\u064D', title: 'Танвин кяср' },
  { label: 'ـٌ', char: '\u064C', title: 'Танвин дамм' }
];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Перемешивает элементы и гарантирует, что порядок отличается от исходного
 * (если есть хотя бы 2 различающихся элемента), чтобы короткие фразы и опорные
 * слова никогда не выпадали сразу в правильной последовательности.
 */
function shuffleDifferentOrder<T>(items: T[], getKey: (item: T) => string = (x) => String(x)): T[] {
  if (items.length < 2) return [...items];
  const origKeys = items.map(getKey);
  if (new Set(origKeys).size < 2) return [...items];

  for (let attempt = 0; attempt < 12; attempt++) {
    const mixed = shuffle(items);
    if (mixed.some((item, idx) => getKey(item) !== origKeys[idx])) {
      return mixed;
    }
  }
  return [...items.slice(1), items[0]];
}

function hasArabic(s: string): boolean {
  return /[\u0600-\u06FF]/.test(s);
}

function hasLtrLetters(s: string): boolean {
  return /[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(s);
}

const AR_RUN_RE =
  /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;

/**
 * Единообразный рендер текста варианта ответа:
 * - чисто арабский вариант рендерится крупным шрифтом .ar (RTL);
 * - смешанный текст (русский/узбекский/татарский/таджикский + арабские вставки)
 *   ВСЕГДА сохраняет единый обычный шрифт кнопки, оборачивая в .ar-inline только арабские слова,
 *   чтобы вариант с арабской вставкой не выделялся жирным/крупным шрифтом среди остальных.
 */
function renderOptionText(text: string, harakatMode: HarakatMode, pureArSizePx = 22): string {
  if (!hasArabic(text)) return esc(text);
  const formatted = fixRtlArrows(formatArabic(text, harakatMode));
  if (!hasLtrLetters(formatted)) {
    return `<span class="ar" dir="rtl" style="font-size:${pureArSizePx}px">${esc(formatted)}</span>`;
  }
  let out = '';
  let last = 0;
  for (const m of formatted.matchAll(AR_RUN_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) out += esc(formatted.slice(last, idx));
    out += `<span class="ar-inline" dir="rtl">${esc(m[0])}</span>`;
    last = idx + m[0].length;
  }
  if (last < formatted.length) out += esc(formatted.slice(last));
  return out;
}

function typeLabel(type: string): string {
  const lg = settingsManager.prefs.lang;
  const map: Record<string, Parameters<typeof uiText>[1]> = {
    ar2ru: 'ex_type_ar2ru',
    ru2ar: 'ex_type_ru2ar',
    listen_pick: 'ex_type_listen',
    build_sentence: 'ex_type_build',
    fill_blank: 'ex_type_fill',
    compose_sentence: 'ex_type_compose',
    matching: 'ex_type_match',
    grammar_choice: 'ex_type_grammar',
    dialog_comprehension: 'ex_type_dlg_comp',
    reading_comprehension: 'ex_type_read_comp',
    translate_sentence: 'ex_type_translate',
    writing_prompt: 'ex_type_writing',
    pronunciation_repeat: 'ex_type_pron',
    listening_comprehension: 'lc_badge'
  };
  return map[type] ? uiText(lg, map[type]) : type;
}

export class ExerciseRunner {
  private index = 0;
  private correctCount = 0;
  private mistakes: MistakeRecord[] = [];
  private answered: boolean | null = null;
  private lastExpected = '';

  // Состояния интерактивных виджетов текущего вопроса
  private selectedOption: number | null = null;
  private shuffledOptions: string[] = [];
  private shuffledCorrectIdx = 0;
  private tilesPool: string[] = [];
  private hintWordsPool: string[] = [];
  private builtIndices: number[] = [];
  private matchRightPool: string[] = [];
  private matchLeftPick: number | null = null;
  private matchedPairs: Map<number, number> = new Map();
  private textAnswer = '';
  private keyboardOpen = false;
  private recordedAudioUrl: string | null = null;
  private mediaRecorder: MediaRecorder | null = null;

  mount(container: HTMLElement, opts: RunnerOptions): void {
    const list = opts.exercises;
    if (!list.length) {
      container.innerHTML = `<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>`;
      return;
    }

    this.index = 0;
    this.correctCount = 0;
    this.mistakes = [];
    this.prepareQuestion(list[0], opts.finalCheckMode);

    const draw = (): void => {
      if (this.index >= list.length) {
        this.renderSummary(container, list.length, opts, () => {
          this.mount(container, opts);
        });
        return;
      }

      const ex = list[this.index];
      const pct = Math.round((this.index / list.length) * 100);
      const isFinal = opts.finalCheckMode;

      container.innerHTML = `
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${isFinal ? esc(uiText(settingsManager.prefs.lang, 'ex_final_badge')) : esc(typeLabel(ex.type))}</span>
            <span class="small muted" style="font-weight:700">${this.index + 1} / ${list.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${pct}%"></i></div>

          <h3 class="ex-prompt">${esc(ex.prompt_ru)}</h3>

          ${this.renderPromptStimulus(ex, opts)}
          ${this.renderInteractiveArea(ex, opts)}
          ${this.renderFeedbackAndActions(ex, opts, list.length)}
        </div>
      `;

      this.bindEvents(container, ex, opts, draw);

      // На мобильных (iPhone) после ответа плавно подтягиваем карточку, чтобы и пояснение, и кнопка «Дальше →» были видны целиком
      if (this.answered !== null) {
        window.requestAnimationFrame(() => {
          container.querySelector('#ex-next')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
    };

    draw();
  }

  private prepareQuestion(ex: Exercise, finalCheckMode: boolean): void {
    this.answered = null;
    this.lastExpected = '';
    this.selectedOption = null;
    this.shuffledOptions = [];
    this.shuffledCorrectIdx = 0;
    this.tilesPool = [];
    this.hintWordsPool = [];
    this.builtIndices = [];
    this.matchRightPool = [];
    this.matchLeftPick = null;
    this.matchedPairs = new Map();
    this.textAnswer = '';
    this.recordedAudioUrl = null;

    const p = ex.payload;
    if (Array.isArray(p.options)) {
      const rawOptions = (p.options as unknown[]).map((o) => String(o));
      const rawCorrect = Number(p.correct ?? 0);
      const indexed = rawOptions.map((text, origIdx) => ({ text, origIdx }));
      const mixed = indexed.length > 1 ? shuffle(indexed) : indexed;
      this.shuffledOptions = mixed.map((x) => x.text);
      const newIdx = mixed.findIndex((x) => x.origIdx === rawCorrect);
      this.shuffledCorrectIdx = newIdx >= 0 ? newIdx : 0;
    }
    if (ex.type === 'build_sentence' || ex.type === 'compose_sentence') {
      const target = (p.target_tokens as string[]) || [];
      const dist = (p.distractors as string[]) || [];
      this.tilesPool = shuffleDifferentOrder([...target, ...dist]);
    } else if (ex.type === 'dictation') {
      const tiles = (p.tiles as string[]) || [];
      this.tilesPool = finalCheckMode ? [] : shuffleDifferentOrder(tiles);
    } else if (ex.type === 'matching') {
      const pairs = (p.pairs as Array<{ left: string; right: string }>) || [];
      this.matchRightPool = shuffleDifferentOrder(pairs.map((x) => x.right));
    }

    if (
      !finalCheckMode &&
      (ex.type === 'dictation' || ex.type === 'translate_sentence' || ex.type === 'writing_prompt') &&
      Array.isArray(p.hint_words)
    ) {
      const rawHints = (p.hint_words as unknown[]).map((hw) => String(hw).trim()).filter(Boolean);
      this.hintWordsPool = shuffleDifferentOrder(rawHints);
    }

    if (ex.type === 'listen_pick' || ex.type === 'dictation') {
      const tts = String(p.tts_text || ex.prompt_ar || '');
      if (tts || ex.audio_url) {
        window.setTimeout(() => {
          audioPlayer.speakArabic(tts, 'm', ex.audio_url);
        }, 220);
      }
    }
  }

  private renderPromptStimulus(ex: Exercise, opts: RunnerOptions): string {
    const t = (k: Parameters<typeof uiText>[1]): string => uiText(settingsManager.prefs.lang, k);
    const p = ex.payload;
    if (ex.type === 'listen_pick' || ex.type === 'dictation') {
      const tts = String(p.tts_text || ex.prompt_ar || '');
      return `
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${esc(tts)}">
            ${ICON_VOLUME} <span>${esc(t('ex_play_audio'))}</span>
          </button>
        </div>
      `;
    }

    if (ex.type === 'reading_comprehension' && ex.prompt_ar) {
      const passageRu = !opts.finalCheckMode && p.passage_ru ? String(p.passage_ru) : '';
      return `
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">${esc(t('ex_reading_text'))}</span>
            ${
              ex.audio_url
                ? `<button type="button" class="btn outline sm" data-play-stimulus="${esc(ex.prompt_ar)}">${ICON_VOLUME} <span>${esc(t('ex_play_text'))}</span></button>`
                : ''
            }
          </div>
          <div class="ar" style="font-size:24px">${esc(formatArabic(ex.prompt_ar, opts.harakatMode))}</div>
          ${passageRu ? `<div class="small muted" style="margin-top:8px">${esc(passageRu)}</div>` : ''}
        </div>
      `;
    }

    if (ex.prompt_ar) {
      const canSpeak = Boolean(ex.audio_url) || (!ex.prompt_ar.includes('___') && !ex.prompt_ar.includes('...'));
      return `
        <div class="stimulus-ar">
          <span class="ar">${esc(formatArabic(ex.prompt_ar, opts.harakatMode))}</span>
          ${
            canSpeak
              ? `<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${esc(ex.prompt_ar)}">
                   ${ICON_VOLUME}
                 </button>`
              : ''
          }
        </div>
      `;
    }

    return '';
  }

  private renderInteractiveArea(ex: Exercise, opts: RunnerOptions): string {
    const p = ex.payload;
    const locked = this.answered !== null;

    // 1. Тестовые вопросы с выбором варианта
    if (Array.isArray(p.options)) {
      const options = this.shuffledOptions.length ? this.shuffledOptions : (p.options as string[]);
      const correctIdx = this.shuffledOptions.length ? this.shuffledCorrectIdx : Number(p.correct ?? 0);
      return `
        <div class="options-grid">
          ${options
            .map((opt, idx) => {
              let cls = 'opt-btn';
              if (this.selectedOption === idx) cls += ' selected';
              if (locked && !opts.finalCheckMode) {
                if (idx === correctIdx) cls += ' correct';
                else if (idx === this.selectedOption) cls += ' wrong';
              }
              const content = renderOptionText(opt, opts.harakatMode, 22);
              return `<button type="button" class="${cls}" data-opt="${idx}" ${locked ? 'disabled' : ''}>${content}</button>`;
            })
            .join('')}
        </div>
      `;
    }

    // 2. Сборка предложения из плиток (build_sentence / compose_sentence)
    if (ex.type === 'build_sentence' || ex.type === 'compose_sentence') {
      return `
        <div class="sentence-builder ar" dir="rtl">
          ${
            this.builtIndices.length
              ? this.builtIndices
                  .map(
                    (poolIdx, pos) =>
                      `<button type="button" class="word-tile active" data-unpick="${pos}" ${locked ? 'disabled' : ''}>${esc(
                        formatArabic(this.tilesPool[poolIdx], opts.harakatMode)
                      )}</button>`
                  )
                  .join('')
              : `<span class="small muted" dir="ltr">${esc(uiText(settingsManager.prefs.lang, 'ex_tap_order'))}</span>`
          }
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool
            .map((word, idx) => {
              const used = this.builtIndices.includes(idx);
              return `<button type="button" class="word-tile ${used ? 'used' : ''}" data-pick-tile="${idx}" ${
                used || locked ? 'disabled' : ''
              }>${esc(formatArabic(word, opts.harakatMode))}</button>`;
            })
            .join('')}
        </div>
      `;
    }

    // 3. Соединение пар (matching)
    if (ex.type === 'matching') {
      const pairs = (p.pairs as Array<{ left: string; right: string }>) || [];
      const usedRights = new Set(this.matchedPairs.values());
      return `
        <div class="matching-grid">
          <div class="match-col">
            ${pairs
              .map((pair, li) => {
                const matched = this.matchedPairs.has(li);
                const active = this.matchLeftPick === li;
                return `
                  <button type="button" class="match-item ${active ? 'active' : ''} ${matched ? 'matched' : ''}" data-match-left="${li}" ${
                    locked ? 'disabled' : ''
                  }>
                    ${renderOptionText(pair.left, opts.harakatMode, 21)}
                    ${matched ? `<span class="match-tag">#${li + 1}</span>` : ''}
                  </button>
                `;
              })
              .join('')}
          </div>
          <div class="match-col">
            ${this.matchRightPool
              .map((rText, ri) => {
                let pairNum: number | null = null;
                for (const [k, v] of this.matchedPairs.entries()) {
                  if (v === ri) pairNum = k + 1;
                }
                return `
                  <button type="button" class="match-item ${usedRights.has(ri) ? 'matched' : ''}" data-match-right="${ri}" ${
                    locked ? 'disabled' : ''
                  }>
                    ${pairNum ? `<span class="match-tag">#${pairNum}</span>` : ''}
                    ${renderOptionText(rText, opts.harakatMode, 21)}
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    }

    // 4. Диктант, перевод предложения и письменная практика
    if (ex.type === 'dictation' || ex.type === 'translate_sentence' || ex.type === 'writing_prompt') {
      const hints = this.hintWordsPool;
      return `
        <div class="writing-area">
          <textarea
            id="ar-input"
            class="ar ar-textarea"
            dir="rtl"
            rows="2"
            placeholder="اُكْتُبْ هُنا..."
            ${locked ? 'disabled' : ''}
          >${esc(this.textAnswer)}</textarea>

          ${
            ex.type === 'dictation' && this.tilesPool.length
              ? `<div class="small muted" style="margin-top:10px">${esc(uiText(settingsManager.prefs.lang, 'ex_syllables_label'))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool
                     .map(
                       (t) =>
                         `<button type="button" class="word-tile" data-insert-syllable="${esc(t)}" ${locked ? 'disabled' : ''}><span class="ar">${esc(
                           t
                         )}</span></button>`
                     )
                     .join('')}
                 </div>`
              : ''
          }

          ${
            hints.length
              ? `<div class="small muted" style="margin-top:10px">${esc(uiText(settingsManager.prefs.lang, 'ex_hint_words_label'))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${hints
                     .map(
                       (hw) =>
                         `<button type="button" class="word-tile" data-insert-word="${esc(hw)}" ${locked ? 'disabled' : ''}><span class="ar">${esc(
                           hw
                         )}</span></button>`
                     )
                     .join('')}
                 </div>`
              : ''
          }

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen ? 'open' : ''}>
            <summary class="small muted" style="cursor:pointer;user-select:none">${esc(uiText(settingsManager.prefs.lang, 'ex_kbd'))}</summary>
            <div class="ar-kbd" dir="rtl">
              ${ARABIC_KEYS.map(
                (k) => `<button type="button" class="kbd-key ar" data-kbd="${k}" ${locked ? 'disabled' : ''}>${k}</button>`
              ).join('')}
              ${ARABIC_HARAKAT_KEYS.map(
                (hk) =>
                  `<button type="button" class="kbd-key ar" title="${esc(hk.title)}" data-kbd="${hk.char}" ${locked ? 'disabled' : ''}>${hk.label}</button>`
              ).join('')}
              <button type="button" class="kbd-key" data-kbd=" " ${locked ? 'disabled' : ''}>${esc(uiText(settingsManager.prefs.lang, 'ex_space'))}</button>
              <button type="button" class="kbd-key" data-kbd="BACK" ${locked ? 'disabled' : ''}>⌫</button>
              <button type="button" class="kbd-key" data-kbd="CLEAR" ${locked ? 'disabled' : ''}>${esc(uiText(settingsManager.prefs.lang, 'ex_clear'))}</button>
            </div>
          </details>
        </div>
      `;
    }

    // 5. Тренировка произношения с записью микрофона (pronunciation_repeat)
    if (ex.type === 'pronunciation_repeat') {
      const targetRu = String(p.target_ru || '');
      return `
        <div class="speak-box">
          ${targetRu ? `<p class="muted small" style="margin:0 0 12px">Транскрипция: <b>${esc(targetRu)}</b></p>` : ''}
          <div class="row" style="justify-content:center">
            <button type="button" class="btn outline" id="rec-toggle">🎙 Записать свой голос</button>
          </div>
          ${
            this.recordedAudioUrl
              ? `<div style="margin-top:12px"><audio controls src="${esc(this.recordedAudioUrl)}" style="width:100%;max-width:340px"></audio></div>`
              : `<p class="small muted" style="margin:10px 0 0">Послушайте образец, повторите вслух 2–3 раза и нажмите «Проверить».</p>`
          }
        </div>
      `;
    }

    return '';
  }

  private renderFeedbackAndActions(ex: Exercise, opts: RunnerOptions, total: number): string {
    const t = (k: Parameters<typeof uiText>[1]): string => uiText(settingsManager.prefs.lang, k);
    const canCheck = this.canSubmitCurrent(ex);

    if (this.answered === null) {
      return `
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-submit" style="width:100%" ${canCheck ? '' : 'disabled'}>
            ${esc(opts.finalCheckMode ? t('ex_accept') : t('ex_check'))}
          </button>
        </div>
      `;
    }

    // В режиме Итоговой проверки без подсказок правильность не раскрывается до конца теста!
    if (opts.finalCheckMode) {
      return `
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-next" style="width:100%">
            ${esc(this.index + 1 < total ? t('ex_next_q') : t('ex_finish'))}
          </button>
        </div>
      `;
    }

    return `
      <div class="feedback-box ${this.answered ? 'ok' : 'bad'}">
        <b>${esc(this.answered ? t('ex_ok') : t('ex_wrong'))}</b>
        ${
          !this.answered && this.lastExpected
            ? `<div style="margin-top:4px">${esc(t('ex_right_answer'))}: <b class="${hasArabic(this.lastExpected) ? 'ar' : ''}">${esc(
                this.lastExpected
              )}</b></div>`
            : ''
        }
        ${ex.explanation ? `<div class="small" style="margin-top:6px;opacity:.92">${esc(ex.explanation)}</div>` : ''}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${esc(this.index + 1 < total ? t('quiz_next') : t('ex_show_result'))}
        </button>
      </div>
    `;
  }

  private canSubmitCurrent(ex: Exercise): boolean {
    const p = ex.payload;
    if (Array.isArray(p.options)) return this.selectedOption !== null;
    if (ex.type === 'build_sentence' || ex.type === 'compose_sentence') return this.builtIndices.length > 0;
    if (ex.type === 'matching') {
      const pairs = (p.pairs as Array<{ left: string; right: string }>) || [];
      return this.matchedPairs.size === pairs.length;
    }
    if (ex.type === 'dictation' || ex.type === 'translate_sentence' || ex.type === 'writing_prompt') {
      return this.textAnswer.trim().length > 0;
    }
    if (ex.type === 'pronunciation_repeat') return true;
    return false;
  }

  private evaluateCurrent(ex: Exercise): void {
    const p = ex.payload;
    let isOk = false;
    let yours = '';
    let expected = '';

    if (Array.isArray(p.options)) {
      const options = this.shuffledOptions.length ? this.shuffledOptions : (p.options as string[]);
      const correctIdx = this.shuffledOptions.length ? this.shuffledCorrectIdx : Number(p.correct ?? 0);
      yours = this.selectedOption !== null ? options[this.selectedOption] : '—';
      expected = options[correctIdx] ?? '';
      isOk = this.selectedOption === correctIdx;
    } else if (ex.type === 'build_sentence' || ex.type === 'compose_sentence') {
      const target = ((p.target_tokens as string[]) || []).join(' ');
      yours = this.builtIndices.map((i) => this.tilesPool[i]).join(' ');
      expected = target;
      isOk = normalizeArabicForCheck(yours) === normalizeArabicForCheck(target);
    } else if (ex.type === 'matching') {
      const pairs = (p.pairs as Array<{ left: string; right: string }>) || [];
      isOk = pairs.every((pair, li) => {
        const ri = this.matchedPairs.get(li);
        return ri !== undefined && this.matchRightPool[ri] === pair.right;
      });
      yours = isOk ? 'Все пары верны' : 'Допущена ошибка в сопоставлении пар';
      expected = pairs.map((x) => `${x.left} → ${x.right}`).join(' · ');
    } else if (ex.type === 'dictation' || ex.type === 'translate_sentence') {
      const accepted = (p.accepted as string[]) || [];
      yours = this.textAnswer.trim();
      expected = accepted[0] || '';
      const normYours = normalizeArabicForCheck(yours);
      isOk = accepted.some((acc) => normalizeArabicForCheck(acc) === normYours);
    } else if (ex.type === 'writing_prompt') {
      const minWords = Number(p.min_words || 2);
      const reqAny = (p.required_any as string[]) || [];
      yours = this.textAnswer.trim();
      expected = String(p.sample_answer || '');
      const normYours = normalizeArabicForCheck(yours);
      const wordsCount = normYours.split(' ').filter(Boolean).length;
      const hasKeyword = reqAny.length === 0 || reqAny.some((kw) => normYours.includes(normalizeArabicForCheck(kw)));
      isOk = wordsCount >= minWords && hasKeyword;
    } else if (ex.type === 'pronunciation_repeat') {
      isOk = true;
    }

    this.answered = isOk;
    this.lastExpected = expected;
    if (isOk) {
      this.correctCount++;
    } else {
      this.mistakes.push({
        prompt: ex.prompt_ru,
        yours,
        expected,
        explanation: ex.explanation
      });
    }
  }

  private bindEvents(container: HTMLElement, ex: Exercise, opts: RunnerOptions, redraw: () => void): void {
    container.querySelectorAll<HTMLElement>('[data-play-stimulus]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioPlayer.speakArabic(btn.dataset.playStimulus || '', 'm', ex.audio_url);
      });
    });

    container.querySelectorAll<HTMLElement>('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedOption = Number(btn.dataset.opt);
        redraw();
      });
    });

    container.querySelectorAll<HTMLElement>('[data-pick-tile]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.builtIndices.push(Number(btn.dataset.pickTile));
        redraw();
      });
    });

    container.querySelectorAll<HTMLElement>('[data-unpick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.builtIndices.splice(Number(btn.dataset.unpick), 1);
        redraw();
      });
    });

    container.querySelectorAll<HTMLElement>('[data-match-left]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const li = Number(btn.dataset.matchLeft);
        if (this.matchedPairs.has(li)) {
          this.matchedPairs.delete(li);
        } else {
          this.matchLeftPick = li;
        }
        redraw();
      });
    });

    container.querySelectorAll<HTMLElement>('[data-match-right]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ri = Number(btn.dataset.matchRight);
        if (this.matchLeftPick === null) return;
        for (const [k, v] of this.matchedPairs.entries()) {
          if (v === ri) this.matchedPairs.delete(k);
        }
        this.matchedPairs.set(this.matchLeftPick, ri);
        this.matchLeftPick = null;
        redraw();
      });
    });

    const textarea = container.querySelector<HTMLTextAreaElement>('#ar-input');
    const kbdDetails = container.querySelector<HTMLDetailsElement>('#ar-kbd-details');
    if (kbdDetails) {
      kbdDetails.addEventListener('toggle', () => {
        this.keyboardOpen = kbdDetails.open;
      });
    }

    const updateTextareaInPlace = (nextVal: string, caretPos?: number): void => {
      this.textAnswer = nextVal;
      if (textarea) {
        textarea.value = nextVal;
        const pos = caretPos ?? nextVal.length;
        textarea.focus();
        try {
          textarea.setSelectionRange(pos, pos);
        } catch {
          // ignore if disabled
        }
      }
      const submitBtn = container.querySelector<HTMLButtonElement>('#ex-submit');
      if (submitBtn) submitBtn.disabled = !this.canSubmitCurrent(ex);
    };

    if (textarea) {
      textarea.addEventListener('input', () => {
        this.textAnswer = textarea.value;
        const submitBtn = container.querySelector<HTMLButtonElement>('#ex-submit');
        if (submitBtn) submitBtn.disabled = !this.canSubmitCurrent(ex);
      });
    }

    container.querySelectorAll<HTMLElement>('[data-insert-word]').forEach((btn) => {
      btn.addEventListener('mousedown', (e) => e.preventDefault());
      btn.addEventListener('click', () => {
        const word = (btn.dataset.insertWord || '').trim();
        if (!word) return;
        const cur = textarea ? textarea.value : this.textAnswer;
        const start = textarea ? (textarea.selectionStart ?? cur.length) : cur.length;
        const end = textarea ? (textarea.selectionEnd ?? cur.length) : cur.length;
        const before = cur.slice(0, start);
        const after = cur.slice(end);
        const needLeadingSpace = before.length > 0 && !/\s$/.test(before);
        const needTrailingSpace = after.length === 0 || !/^\s/.test(after);
        const piece = `${needLeadingSpace ? ' ' : ''}${word}${needTrailingSpace ? ' ' : ''}`;
        const next = before + piece + after;
        updateTextareaInPlace(next, before.length + piece.length);
      });
    });

    container.querySelectorAll<HTMLElement>('[data-insert-syllable]').forEach((btn) => {
      btn.addEventListener('mousedown', (e) => e.preventDefault());
      btn.addEventListener('click', () => {
        const syl = btn.dataset.insertSyllable || '';
        if (!syl) return;
        const cur = textarea ? textarea.value : this.textAnswer;
        const start = textarea ? (textarea.selectionStart ?? cur.length) : cur.length;
        const end = textarea ? (textarea.selectionEnd ?? cur.length) : cur.length;
        const before = cur.slice(0, start);
        const after = cur.slice(end);
        const next = before + syl + after;
        updateTextareaInPlace(next, before.length + syl.length);
      });
    });

    container.querySelectorAll<HTMLElement>('[data-kbd]').forEach((btn) => {
      btn.addEventListener('mousedown', (e) => e.preventDefault());
      btn.addEventListener('click', () => {
        const k = btn.dataset.kbd || '';
        const cur = textarea ? textarea.value : this.textAnswer;
        const start = textarea ? (textarea.selectionStart ?? cur.length) : cur.length;
        const end = textarea ? (textarea.selectionEnd ?? cur.length) : cur.length;

        if (k === 'CLEAR') {
          updateTextareaInPlace('', 0);
          return;
        }
        if (k === 'BACK') {
          if (start !== end) {
            const next = cur.slice(0, start) + cur.slice(end);
            updateTextareaInPlace(next, start);
          } else if (start > 0) {
            const charsBefore = Array.from(cur.slice(0, start));
            charsBefore.pop();
            const newBefore = charsBefore.join('');
            updateTextareaInPlace(newBefore + cur.slice(end), newBefore.length);
          }
          return;
        }

        const before = cur.slice(0, start);
        const after = cur.slice(end);
        const next = before + k + after;
        updateTextareaInPlace(next, before.length + k.length);
      });
    });

    const recBtn = container.querySelector<HTMLButtonElement>('#rec-toggle');
    if (recBtn) {
      recBtn.addEventListener('click', async () => {
        if (this.mediaRecorder) {
          this.mediaRecorder.stop();
          this.mediaRecorder = null;
          return;
        }
        try {
          await prepareAudioCapture(false);
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const mr = new MediaRecorder(stream);
          const chunks: BlobPart[] = [];
          mr.ondataavailable = (e) => chunks.push(e.data);
          mr.onstop = () => {
            stream.getTracks().forEach((t) => t.stop());
            const blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' });
            this.recordedAudioUrl = URL.createObjectURL(blob);
            redraw();
          };
          this.mediaRecorder = mr;
          mr.start();
          recBtn.textContent = '■ Остановить запись';
        } catch {
          recBtn.textContent = 'Микрофон недоступен в браузере';
        }
      });
    }

    container.querySelector('#ex-submit')?.addEventListener('click', () => {
      this.evaluateCurrent(ex);
      if (opts.finalCheckMode) {
        this.index++;
        if (this.index < opts.exercises.length) {
          this.prepareQuestion(opts.exercises[this.index], true);
        }
      }
      redraw();
    });

    container.querySelector('#ex-next')?.addEventListener('click', () => {
      this.index++;
      if (this.index < opts.exercises.length) {
        this.prepareQuestion(opts.exercises[this.index], opts.finalCheckMode);
      }
      redraw();
      window.requestAnimationFrame(() => {
        container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
  }

  private renderSummary(
    container: HTMLElement,
    total: number,
    opts: RunnerOptions,
    onRetry: () => void
  ): void {
    const scorePct = total > 0 ? Math.round((this.correctCount / total) * 100) : 100;
    const isGolden = scorePct >= 90;

    if (opts.onComplete) {
      opts.onComplete(scorePct, this.mistakes);
    }

    const lg = settingsManager.prefs.lang;
    const tr = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
    container.innerHTML = `
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${isGolden ? 'ok' : 'warn'}">
          ${esc(
            opts.finalCheckMode
              ? isGolden
                ? tr('ex_golden_badge')
                : tr('ex_check_done_badge')
              : tr('ex_practice_done_badge')
          )}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${scorePct}%</div>
        <p class="muted" style="margin:0 0 16px">
          ${esc(tr('ex_correct_of').replace('{ok}', String(this.correctCount)).replace('{tot}', String(total)))}
          ${opts.finalCheckMode && !isGolden ? ` ${esc(tr('ex_golden_hint'))}` : ''}
        </p>
        <div class="row" style="justify-content:center">
          <button type="button" class="btn" id="ex-restart">${esc(tr('srs_train_again'))}</button>
        </div>
      </div>

      ${
        this.mistakes.length
          ? `
        <h3 style="margin:22px 0 10px">${esc(tr('ex_mistakes_title').replace('{n}', String(this.mistakes.length)))}</h3>
        <div class="list-stack">
          ${this.mistakes
            .map(
              (m) => `
            <div class="card">
              <div style="font-weight:700;margin-bottom:6px">${esc(m.prompt)}</div>
              <div class="small muted">${esc(tr('ex_your_answer'))}: <span style="color:var(--danger)">${esc(m.yours)}</span></div>
              <div class="small">${esc(tr('ex_correct_answer'))}: <b class="${hasArabic(m.expected) ? 'ar' : ''}">${esc(m.expected)}</b></div>
              ${m.explanation ? `<div class="small muted" style="margin-top:6px">${esc(m.explanation)}</div>` : ''}
            </div>
          `
            )
            .join('')}
        </div>
      `
          : ''
      }
    `;

    container.querySelector('#ex-restart')?.addEventListener('click', () => {
      if (opts.onRestart) {
        opts.onRestart();
      } else {
        onRetry();
      }
    });
  }
}
