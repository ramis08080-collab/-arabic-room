import { formatArabic } from '../../core/arabic';
import { audioPlayer } from '../../core/audio';
import { uiText } from '../../core/i18n';
import { sb } from '../../core/supabase';
import type { Exercise, HarakatMode } from '../../domain/types';
import { esc, ICON_PLAY, ICON_STOP } from '../../ui/helpers';
import { settingsManager } from '../settings/SettingsManager';

export interface ListeningTranscriptLine {
  speaker_ar: string;
  speaker_ru?: string;
  character_code?: string;
  ar_vocalized: string;
  ar_plain?: string;
  ru: string;
  tr_i18n?: Record<string, string>;
}

export interface ListeningQuestion {
  id: number;
  kind: 'mcq' | 'tf';
  prompt_ar: string;
  options_ar: string[];
  correct_index: number;
}

export interface ListeningPayload {
  code: string;
  title_ar: string;
  title_ru: string;
  title_i18n?: Record<string, string>;
  mode: 'dialog' | 'monolog';
  audio_url: string;
  transcript: ListeningTranscriptLine[];
  questions: ListeningQuestion[];
}

export interface ListeningProgressEntry {
  bestCorrect: number;
  total: number;
  xpAwarded?: boolean;
  updatedAt: string;
}

const LISTENING_PROGRESS_KEY = 'ar_listening_comp_progress_v1';

export function getListeningProgressMap(): Record<string, ListeningProgressEntry> {
  try {
    const raw = localStorage.getItem(LISTENING_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, ListeningProgressEntry>) : {};
  } catch {
    return {};
  }
}

export function saveListeningProgress(code: string, correct: number, total: number, xpAwarded?: boolean): void {
  if (!code || total <= 0) return;
  try {
    const map = getListeningProgressMap();
    const prev = map[code];
    map[code] = {
      bestCorrect: Math.max(prev?.bestCorrect ?? 0, correct),
      total,
      xpAwarded: Boolean(prev?.xpAwarded || xpAwarded),
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(LISTENING_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

export async function syncListeningProgressFromServer(studentId: string | null): Promise<void> {
  if (!studentId) return;
  try {
    const { data, error } = await sb
      .from('listening_progress')
      .select('code, best_correct, total, xp_awarded, updated_at')
      .eq('student_id', studentId);
    if (error || !data) return;
    const map = getListeningProgressMap();
    for (const row of data as Array<{
      code: string;
      best_correct: number;
      total: number;
      xp_awarded: boolean;
      updated_at: string;
    }>) {
      const prev = map[row.code];
      map[row.code] = {
        bestCorrect: Math.max(prev?.bestCorrect ?? 0, Number(row.best_correct || 0)),
        total: Number(row.total || 4),
        xpAwarded: Boolean(prev?.xpAwarded || row.xp_awarded),
        updatedAt: row.updated_at || prev?.updatedAt || new Date().toISOString()
      };
    }
    localStorage.setItem(LISTENING_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // ignore offline/network errors
  }
}

export function parseListeningPayload(ex: Exercise): ListeningPayload | null {
  const p = ex.payload as Record<string, unknown> | null;
  if (!p || !Array.isArray(p.questions) || !Array.isArray(p.transcript)) return null;
  const audioUrl = String(p.audio_url || ex.audio_url || '').trim();
  if (!audioUrl) return null;
  return {
    code: String(p.code || `ex_${ex.id}`),
    title_ar: String(p.title_ar || ex.prompt_ar || ''),
    title_ru: String(p.title_ru || ex.prompt_ru || ''),
    title_i18n: (p.title_i18n as Record<string, string> | undefined) ?? undefined,
    mode: p.mode === 'monolog' ? 'monolog' : 'dialog',
    audio_url: audioUrl,
    transcript: p.transcript as ListeningTranscriptLine[],
    questions: p.questions as ListeningQuestion[]
  };
}

export function getLocalizedListeningTitle(payload: ListeningPayload, lang: string): string {
  return payload.title_i18n?.[lang] || payload.title_ru || payload.title_ar;
}

function getLocalizedLineTr(line: ListeningTranscriptLine, lang: string): string {
  return line.tr_i18n?.[lang] || line.ru || '';
}

function shuffleWithIndex(options: string[], correctIdx: number): { options: string[]; correctIdx: number } {
  if (options.length < 2) return { options: [...options], correctIdx };
  const indexed = options.map((text, origIdx) => ({ text, origIdx }));
  for (let attempt = 0; attempt < 8; attempt++) {
    const copy = [...indexed];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    if (copy.some((x, idx) => x.origIdx !== idx) || attempt === 7) {
      return {
        options: copy.map((x) => x.text),
        correctIdx: copy.findIndex((x) => x.origIdx === correctIdx)
      };
    }
  }
  return { options: [...options], correctIdx };
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const s = Math.floor(sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r < 10 ? '0' : ''}${r}`;
}

export interface ListeningCardOptions {
  exercise: Exercise;
  harakatMode: HarakatMode;
  studentId?: string | null;
  onChecked?: (correct: number, total: number) => void;
  onProfileUpdated?: () => Promise<void> | void;
}

interface PreparedQ {
  id: number;
  kind: 'mcq' | 'tf';
  prompt_ar: string;
  options: string[];
  correctIdx: number;
}

let activeListeningAudio: HTMLAudioElement | null = null;

export function stopActiveListeningAudio(): void {
  if (activeListeningAudio) {
    try {
      activeListeningAudio.pause();
      activeListeningAudio.currentTime = 0;
    } catch {
      // ignore
    }
    activeListeningAudio = null;
  }
}

export class ListeningComprehensionCard {
  private audio: HTMLAudioElement | null = null;
  private speed: 1 | 0.85 = 1;
  private answers: Map<number, number> = new Map();
  private checked = false;
  private awardedXpNow = 0;
  private prepared: PreparedQ[] = [];

  unmount(): void {
    if (this.audio) {
      try {
        this.audio.pause();
      } catch {
        // ignore
      }
      if (activeListeningAudio === this.audio) {
        activeListeningAudio = null;
      }
      this.audio = null;
    }
  }

  mount(container: HTMLElement, opts: ListeningCardOptions): void {
    stopActiveListeningAudio();
    this.unmount();

    const payload = parseListeningPayload(opts.exercise);
    if (!payload) {
      container.innerHTML = `<div class="card"><p class="muted" style="margin:0">Аудирование недоступно.</p></div>`;
      return;
    }

    const prepareQuestions = (): void => {
      this.answers = new Map();
      this.checked = false;
      this.awardedXpNow = 0;
      this.prepared = payload.questions.map((q) => {
        if (q.kind === 'tf') {
          return {
            id: q.id,
            kind: 'tf',
            prompt_ar: q.prompt_ar,
            options: [...q.options_ar],
            correctIdx: q.correct_index
          };
        }
        const mixed = shuffleWithIndex(q.options_ar, q.correct_index);
        return {
          id: q.id,
          kind: 'mcq',
          prompt_ar: q.prompt_ar,
          options: mixed.options,
          correctIdx: mixed.correctIdx
        };
      });
    };

    prepareQuestions();

    const audio = new Audio(payload.audio_url);
    audio.preload = 'metadata';
    this.audio = audio;
    activeListeningAudio = audio;

    const syncPlayerUi = (): void => {
      if (!container.isConnected) {
        this.unmount();
        return;
      }
      const playBtn = container.querySelector<HTMLButtonElement>('#lc-play');
      const seek = container.querySelector<HTMLInputElement>('#lc-seek');
      const timeEl = container.querySelector<HTMLElement>('#lc-time');
      const playing = !audio.paused && !audio.ended;
      const lg = settingsManager.prefs.lang;
      if (playBtn) {
        playBtn.innerHTML = playing
          ? `${ICON_STOP} <span>${esc(uiText(lg, 'lc_pause'))}</span>`
          : `${ICON_PLAY} <span>${esc(uiText(lg, 'lc_play'))}</span>`;
        playBtn.classList.toggle('gold', playing);
      }
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
      const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
      if (seek) {
        seek.max = String(dur > 0 ? Math.round(dur * 10) : 100);
        seek.value = String(dur > 0 ? Math.round(cur * 10) : 0);
      }
      if (timeEl) {
        timeEl.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
      }
    };

    audio.addEventListener('play', () => {
      audio.playbackRate = this.speed;
      syncPlayerUi();
    });
    audio.addEventListener('pause', syncPlayerUi);
    audio.addEventListener('ended', syncPlayerUi);
    audio.addEventListener('loadedmetadata', syncPlayerUi);
    audio.addEventListener('timeupdate', syncPlayerUi);

    const draw = (): void => {
      const lg = settingsManager.prefs.lang;
      const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
      const localizedTitle = getLocalizedListeningTitle(payload, lg);
      const totalQ = this.prepared.length;
      const answeredCount = this.answers.size;
      const allAnswered = answeredCount >= totalQ && totalQ > 0;
      const correctCount = this.checked
        ? this.prepared.filter((q) => this.answers.get(q.id) === q.correctIdx).length
        : 0;
      const playing = !audio.paused && !audio.ended;
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
      const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
      // Для Уровня 1 сохраняем полные огласовки по умолчанию (или уважаем выбранный режим в уроке)
      const qHarakat: HarakatMode = opts.harakatMode;

      container.innerHTML = `
        <div class="card lc-card">
          <div class="lc-head">
            <div>
              <div class="row" style="gap:6px;flex-wrap:wrap">
                <span class="badge ok">🎧 ${esc(t('lc_badge'))}</span>
                <span class="badge">${esc(payload.mode === 'dialog' ? t('lc_mode_dialog') : t('lc_mode_monolog'))}</span>
              </div>
              <div class="ar lc-title-ar" dir="rtl">${esc(formatArabic(payload.title_ar, qHarakat))}</div>
              <div class="small muted">${esc(localizedTitle)}</div>
            </div>
          </div>

          <div class="lc-player">
            <div class="lc-player-top">
              <button type="button" class="btn sm ${playing ? 'gold' : ''}" id="lc-play">
                ${playing ? `${ICON_STOP} <span>${esc(t('lc_pause'))}</span>` : `${ICON_PLAY} <span>${esc(t('lc_play'))}</span>`}
              </button>
              <button type="button" class="btn outline sm" id="lc-restart">↺ ${esc(t('lc_from_start'))}</button>
              <div class="seg-group lc-speed-seg" role="group" aria-label="Playback speed">
                <button type="button" class="seg-btn ${this.speed === 1 ? 'active' : ''}" data-lc-speed="1">1.0×</button>
                <button type="button" class="seg-btn ${this.speed === 0.85 ? 'active' : ''}" data-lc-speed="0.85">0.85×</button>
              </div>
            </div>
            <div class="lc-seek-row">
              <input
                type="range"
                id="lc-seek"
                class="lc-seek"
                min="0"
                max="${dur > 0 ? Math.round(dur * 10) : 100}"
                value="${dur > 0 ? Math.round(cur * 10) : 0}"
                step="1"
              />
              <span class="small muted lc-time" id="lc-time">${formatTime(cur)} / ${formatTime(dur)}</span>
            </div>
            <p class="small muted" style="margin:8px 0 0">${esc(t('lc_hint'))}</p>
          </div>

          ${
            this.checked
              ? `
            <div class="feedback-box ${correctCount === totalQ ? 'ok' : correctCount >= Math.ceil(totalQ * 0.75) ? 'ok' : 'bad'}" style="margin-bottom:16px">
              <div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
                <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">
                  <b>${esc(t('lc_result').replace('{c}', String(correctCount)).replace('{t}', String(totalQ)))}</b>
                  ${
                    this.awardedXpNow > 0
                      ? `<span class="badge ok">★ ${esc(t('lc_xp_awarded'))}</span>`
                      : ''
                  }
                </div>
                <button type="button" class="btn outline sm" id="lc-retry">↻ ${esc(t('lc_retry'))}</button>
              </div>
              ${
                correctCount * 100 < totalQ * 75 && !getListeningProgressMap()[payload.code]?.xpAwarded
                  ? `<div class="small muted" style="margin-top:6px">${esc(t('lc_xp_need_pass'))}</div>`
                  : ''
              }
            </div>
          `
              : ''
          }

          <div class="lc-questions">
            ${this.prepared
              .map((q, qIdx) => {
                const picked = this.answers.get(q.id);
                return `
                  <div class="lc-q-box">
                    <div class="lc-q-prompt" dir="rtl">
                      <span class="lc-q-num">${qIdx + 1}.</span>
                      <span class="ar">${esc(formatArabic(q.prompt_ar, qHarakat))}</span>
                    </div>
                    <div class="lc-q-opts ${q.kind === 'tf' ? 'is-tf' : ''}" dir="rtl">
                      ${q.options
                        .map((opt, oi) => {
                          let cls = 'opt-btn lc-opt-btn';
                          if (picked === oi) cls += ' selected';
                          if (this.checked) {
                            if (oi === q.correctIdx) cls += ' correct';
                            else if (picked === oi) cls += ' wrong';
                          }
                          return `
                            <button
                              type="button"
                              class="${cls}"
                              data-lc-q="${q.id}"
                              data-lc-opt="${oi}"
                              ${this.checked ? 'disabled' : ''}
                            >
                              <span class="ar" dir="rtl">${esc(formatArabic(opt, qHarakat))}</span>
                            </button>
                          `;
                        })
                        .join('')}
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>

          ${
            !this.checked
              ? `
            <div class="ex-footer" style="margin-top:18px">
              <button type="button" class="btn" id="lc-check" style="width:100%" ${allAnswered ? '' : 'disabled'}>
                ${esc(t('lc_check_answers'))} (${answeredCount} / ${totalQ})
              </button>
            </div>
          `
              : `
            <div class="lc-transcript-box">
              <div class="lc-transcript-head">
                <span class="ar" dir="rtl" style="font-size:21px;color:var(--brand)">النَّصُّ الْمَسْمُوعُ</span>
                <span class="small muted">${esc(t('lc_transcript_title'))}</span>
              </div>
              <div class="lc-transcript-lines">
                ${payload.transcript
                  .map(
                    (line) => `
                  <div class="lc-t-line" dir="rtl">
                    ${
                      payload.mode === 'dialog' && line.speaker_ar
                        ? `<span class="lc-t-speaker ar">${esc(formatArabic(line.speaker_ar, qHarakat))}:</span> `
                        : ''
                    }
                    <span class="ar lc-t-ar">${esc(formatArabic(line.ar_vocalized, qHarakat))}</span>
                  </div>
                `
                  )
                  .join('')}
              </div>

              <details class="lc-tr-details">
                <summary class="btn outline sm lc-tr-summary">${esc(t('lc_show_translation'))}</summary>
                <div class="lc-tr-list">
                  ${payload.transcript
                    .map(
                      (line) => `
                    <div class="lc-tr-line">
                      ${
                        payload.mode === 'dialog' && line.speaker_ru
                          ? `<b>${esc(line.speaker_ru)}:</b> `
                          : ''
                      }
                      <span>${esc(getLocalizedLineTr(line, lg))}</span>
                    </div>
                  `
                    )
                    .join('')}
                </div>
              </details>
            </div>
          `
          }
        </div>
      `;

      // Плеер
      container.querySelector('#lc-play')?.addEventListener('click', () => {
        if (audio.paused || audio.ended) {
          audioPlayer.stop();
          audio.playbackRate = this.speed;
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
      });

      container.querySelector('#lc-restart')?.addEventListener('click', () => {
        audioPlayer.stop();
        audio.currentTime = 0;
        audio.playbackRate = this.speed;
        audio.play().catch(() => {});
      });

      container.querySelectorAll<HTMLElement>('[data-lc-speed]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const sp = Number(btn.dataset.lcSpeed) === 0.85 ? 0.85 : 1;
          this.speed = sp;
          audio.playbackRate = sp;
          container.querySelectorAll<HTMLElement>('[data-lc-speed]').forEach((b) => {
            b.classList.toggle('active', Number(b.dataset.lcSpeed) === sp);
          });
        });
      });

      const seekEl = container.querySelector<HTMLInputElement>('#lc-seek');
      seekEl?.addEventListener('input', () => {
        const val = Number(seekEl.value) / 10;
        if (Number.isFinite(val)) {
          audio.currentTime = val;
        }
      });

      // Ответы на 4 вопроса
      container.querySelectorAll<HTMLElement>('[data-lc-q]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (this.checked) return;
          const qid = Number(btn.dataset.lcQ);
          const oi = Number(btn.dataset.lcOpt);
          this.answers.set(qid, oi);
          draw();
        });
      });

      // Проверка ответов
      container.querySelector('#lc-check')?.addEventListener('click', () => {
        if (!allAnswered) return;
        this.checked = true;
        const ok = this.prepared.filter((q) => this.answers.get(q.id) === q.correctIdx).length;
        saveListeningProgress(payload.code, ok, totalQ);
        opts.onChecked?.(ok, totalQ);
        draw();
        window.requestAnimationFrame(() => {
          container.querySelector('.lc-transcript-box')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });

        if (opts.studentId) {
          void sb
            .rpc('complete_listening_comprehension', {
              p_code: payload.code,
              p_correct: ok,
              p_total: totalQ
            })
            .then(async ({ data, error }) => {
              if (error || !data) return;
              const res = data as {
                best_correct?: number;
                total?: number;
                xp_awarded?: boolean;
                awarded_now?: number;
              };
              saveListeningProgress(
                payload.code,
                Number(res.best_correct ?? ok),
                Number(res.total ?? totalQ),
                Boolean(res.xp_awarded)
              );
              const awarded = Number(res.awarded_now ?? 0);
              if (awarded > 0) {
                this.awardedXpNow = awarded;
                draw();
                await opts.onProfileUpdated?.();
              }
            });
        }
      });

      // Повторить заново
      container.querySelector('#lc-retry')?.addEventListener('click', () => {
        audio.pause();
        audio.currentTime = 0;
        prepareQuestions();
        draw();
      });
    };

    draw();
  }
}
