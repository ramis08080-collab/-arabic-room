import { formatArabic, normalizeArabicForCheck } from '../core/arabic';
import { audioPlayer } from '../core/audio';
import type { Exercise, HarakatMode } from '../domain/types';
import { esc, ICON_VOLUME } from '../ui/helpers';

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
}

const ARABIC_KEYS = [
  'ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'د',
  'ش', 'س', 'ي', 'ب', 'ل', 'ا', 'أ', 'إ', 'ت', 'ن', 'م', 'ك', 'ط',
  'ئ', 'ء', 'ؤ', 'ر', 'ى', 'ة', 'و', 'ز', 'ظ', 'ذ'
];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function hasArabic(s: string): boolean {
  return /[\u0600-\u06FF]/.test(s);
}

const TYPE_LABELS: Record<string, string> = {
  ar2ru: 'Словарь: арабский → русский',
  ru2ar: 'Словарь: русский → арабский',
  listen_pick: 'Аудирование',
  build_sentence: 'Сборка предложения',
  fill_blank: 'Восстановление пропуска',
  compose_sentence: 'Составление фразы по ситуации',
  matching: 'Установление соответствий',
  grammar_choice: 'Грамматика',
  dialog_comprehension: 'Понимание диалога',
  reading_comprehension: 'Понимание текста',
  translate_sentence: 'Перевод предложения',
  writing_prompt: 'Письменная практика',
  letter_forms: 'Формы букв',
  harakat_drill: 'Огласовки (харакаты)',
  syllable_reading: 'Чтение по слогам',
  dictation: 'Аудиодиктант',
  pronunciation_repeat: 'Произношение и речь'
};

export class ExerciseRunner {
  private index = 0;
  private correctCount = 0;
  private mistakes: MistakeRecord[] = [];
  private answered: boolean | null = null;
  private lastExpected = '';

  // Состояния интерактивных виджетов текущего вопроса
  private selectedOption: number | null = null;
  private tilesPool: string[] = [];
  private builtIndices: number[] = [];
  private matchRightPool: string[] = [];
  private matchLeftPick: number | null = null;
  private matchedPairs: Map<number, number> = new Map();
  private textAnswer = '';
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
            <span class="badge">${isFinal ? '⭐ Проверка без подсказок' : esc(TYPE_LABELS[ex.type] || ex.type)}</span>
            <span class="small muted" style="font-weight:700">${this.index + 1} из ${list.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${pct}%"></i></div>

          <h3 class="ex-prompt">${esc(ex.prompt_ru)}</h3>

          ${this.renderPromptStimulus(ex, opts)}
          ${this.renderInteractiveArea(ex, opts)}
          ${this.renderFeedbackAndActions(ex, opts, list.length)}
        </div>
      `;

      this.bindEvents(container, ex, opts, draw);
    };

    draw();
  }

  private prepareQuestion(ex: Exercise, finalCheckMode: boolean): void {
    this.answered = null;
    this.lastExpected = '';
    this.selectedOption = null;
    this.builtIndices = [];
    this.matchLeftPick = null;
    this.matchedPairs = new Map();
    this.textAnswer = '';
    this.recordedAudioUrl = null;

    const p = ex.payload;
    if (ex.type === 'build_sentence' || ex.type === 'compose_sentence') {
      const target = (p.target_tokens as string[]) || [];
      const dist = (p.distractors as string[]) || [];
      this.tilesPool = shuffle([...target, ...dist]);
    } else if (ex.type === 'dictation') {
      const tiles = (p.tiles as string[]) || [];
      this.tilesPool = finalCheckMode ? [] : shuffle(tiles);
    } else if (ex.type === 'matching') {
      const pairs = (p.pairs as Array<{ left: string; right: string }>) || [];
      this.matchRightPool = shuffle(pairs.map((x) => x.right));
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
    const p = ex.payload;
    if (ex.type === 'listen_pick' || ex.type === 'dictation') {
      const tts = String(p.tts_text || ex.prompt_ar || '');
      return `
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${esc(tts)}">
            ${ICON_VOLUME} <span>Прослушать запись</span>
          </button>
        </div>
      `;
    }

    if (ex.type === 'reading_comprehension' && ex.prompt_ar) {
      const passageRu = !opts.finalCheckMode && p.passage_ru ? String(p.passage_ru) : '';
      return `
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">Текст для чтения</span>
            ${
              ex.audio_url
                ? `<button type="button" class="btn outline sm" data-play-stimulus="${esc(ex.prompt_ar)}">${ICON_VOLUME} <span>Прослушать текст</span></button>`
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
      const options = p.options as string[];
      const correctIdx = Number(p.correct ?? 0);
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
              const content = hasArabic(opt)
                ? `<span class="ar" style="font-size:22px">${esc(formatArabic(opt, opts.harakatMode))}</span>`
                : esc(opt);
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
              : `<span class="small muted" dir="ltr">Нажимайте на слова ниже в правильном порядке…</span>`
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
                    ${hasArabic(pair.left) ? `<span class="ar" style="font-size:21px">${esc(pair.left)}</span>` : esc(pair.left)}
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
                    ${hasArabic(rText) ? `<span class="ar" style="font-size:21px">${esc(rText)}</span>` : esc(rText)}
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
      const hints = !opts.finalCheckMode && Array.isArray(p.hint_words) ? (p.hint_words as string[]) : [];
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
            this.tilesPool.length
              ? `<div class="row" style="margin-top:8px" dir="rtl">
                   ${this.tilesPool
                     .map(
                       (t) =>
                         `<button type="button" class="word-tile" data-insert-word="${esc(t)}" ${locked ? 'disabled' : ''}><span class="ar">${esc(
                           t
                         )}</span></button>`
                     )
                     .join('')}
                 </div>`
              : ''
          }

          ${
            hints.length
              ? `<div class="small muted" style="margin-top:10px">Опорные слова (нажмите для вставки):</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${hints
                     .map(
                       (hw) =>
                         `<button type="button" class="word-tile" data-insert-word="${esc(hw)} " ${locked ? 'disabled' : ''}><span class="ar">${esc(
                           hw
                         )}</span></button>`
                     )
                     .join('')}
                 </div>`
              : ''
          }

          <details style="margin-top:10px">
            <summary class="small muted" style="cursor:pointer">Экранная арабская клавиатура</summary>
            <div class="ar-kbd" dir="rtl">
              ${ARABIC_KEYS.map(
                (k) => `<button type="button" class="kbd-key ar" data-kbd="${k}" ${locked ? 'disabled' : ''}>${k}</button>`
              ).join('')}
              <button type="button" class="kbd-key" data-kbd=" " ${locked ? 'disabled' : ''}>Пробел</button>
              <button type="button" class="kbd-key" data-kbd="BACK" ${locked ? 'disabled' : ''}>⌫</button>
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
    const canCheck = this.canSubmitCurrent(ex);

    if (this.answered === null) {
      return `
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-submit" style="width:100%" ${canCheck ? '' : 'disabled'}>
            ${opts.finalCheckMode ? 'Принять ответ' : 'Проверить'}
          </button>
        </div>
      `;
    }

    // В режиме Итоговой проверки без подсказок правильность не раскрывается до конца теста!
    if (opts.finalCheckMode) {
      return `
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-next" style="width:100%">
            ${this.index + 1 < total ? 'Следующий вопрос →' : 'Завершить проверку'}
          </button>
        </div>
      `;
    }

    return `
      <div class="feedback-box ${this.answered ? 'ok' : 'bad'}">
        <b>${this.answered ? '✓ Верно!' : '✕ Обратите внимание:'}</b>
        ${
          !this.answered && this.lastExpected
            ? `<div style="margin-top:4px">Правильный ответ: <b class="${hasArabic(this.lastExpected) ? 'ar' : ''}">${esc(
                this.lastExpected
              )}</b></div>`
            : ''
        }
        ${ex.explanation ? `<div class="small" style="margin-top:6px;opacity:.92">${esc(ex.explanation)}</div>` : ''}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${this.index + 1 < total ? 'Дальше →' : 'Показать итог'}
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
      const options = p.options as string[];
      const correctIdx = Number(p.correct ?? 0);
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
    if (textarea) {
      textarea.addEventListener('input', () => {
        this.textAnswer = textarea.value;
        const submitBtn = container.querySelector<HTMLButtonElement>('#ex-submit');
        if (submitBtn) submitBtn.disabled = !this.canSubmitCurrent(ex);
      });
    }

    container.querySelectorAll<HTMLElement>('[data-insert-word]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.textAnswer += btn.dataset.insertWord || '';
        redraw();
      });
    });

    container.querySelectorAll<HTMLElement>('[data-kbd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.kbd || '';
        if (k === 'BACK') {
          this.textAnswer = Array.from(this.textAnswer).slice(0, -1).join('');
        } else {
          this.textAnswer += k;
        }
        redraw();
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

    container.innerHTML = `
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${isGolden ? 'ok' : 'warn'}">
          ${
            opts.finalCheckMode
              ? isGolden
                ? '⭐ Золотой результат урока!'
                : 'Проверка завершена'
              : 'Практика завершена'
          }
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${scorePct}%</div>
        <p class="muted" style="margin:0 0 16px">
          Правильных ответов: <b>${this.correctCount}</b> из <b>${total}</b>.
          ${
            opts.finalCheckMode && !isGolden
              ? 'Наберите 90% и выше без подсказок, чтобы закрыть урок на золото.'
              : ''
          }
        </p>
        <div class="row" style="justify-content:center">
          <button type="button" class="btn" id="ex-restart">Пройти ещё раз</button>
        </div>
      </div>

      ${
        this.mistakes.length
          ? `
        <h3 style="margin:22px 0 10px">Разбор допущенных ошибок (${this.mistakes.length})</h3>
        <div class="list-stack">
          ${this.mistakes
            .map(
              (m) => `
            <div class="card">
              <div style="font-weight:700;margin-bottom:6px">${esc(m.prompt)}</div>
              <div class="small muted">Ваш ответ: <span style="color:var(--danger)">${esc(m.yours)}</span></div>
              <div class="small">Правильно: <b class="${hasArabic(m.expected) ? 'ar' : ''}">${esc(m.expected)}</b></div>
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

    container.querySelector('#ex-restart')?.addEventListener('click', onRetry);
  }
}
