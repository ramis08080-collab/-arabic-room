import { formatArabic } from '../../core/arabic';
import { audioPlayer } from '../../core/audio';
import { formatTranscription, uiText } from '../../core/i18n';
import { recordLocalPracticedWords } from '../../core/progression';
import type { HarakatMode, Word } from '../../domain/types';
import { esc, ICON_VOLUME } from '../../ui/helpers';
import { WavRecorder, type RecordedClip } from '../admin/WavRecorder';
import { settingsManager } from '../settings/SettingsManager';
import {
  getDailyStepsList,
  rpcCompleteDay,
  rpcCompleteTraining,
  rpcDayStep,
  rpcMarkWordKnown,
  rpcRecordWords,
  type DailyLogRow,
  type DailyStepKey
} from './srsApi';

type QuizKind = 'ar2ru' | 'ru2ar' | 'listen';

interface SrsQuizItem {
  kind: QuizKind;
  word: Word;
  options: string[];
  correctIdx: number;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOptions(target: Word, pool: Word[], field: 'ar' | 'ru'): { options: string[]; correctIdx: number } {
  const right = field === 'ar' ? target.ar_vocalized : target.ru;
  const candidates = shuffle(
    pool
      .filter((w) => w.id !== target.id)
      .map((w) => (field === 'ar' ? w.ar_vocalized : w.ru))
      .filter((val) => val && val !== right)
  );
  const uniqueDist: string[] = [];
  for (const c of candidates) {
    if (!uniqueDist.includes(c)) uniqueDist.push(c);
    if (uniqueDist.length >= 3) break;
  }
  const mixed = shuffle([right, ...uniqueDist]);
  return {
    options: mixed,
    correctIdx: mixed.indexOf(right)
  };
}

function makeQuestion(kind: QuizKind, word: Word, pool: Word[]): SrsQuizItem {
  const actualKind: QuizKind = kind === 'listen' && !word.audio_url ? 'ar2ru' : kind;
  const { options, correctIdx } = buildOptions(word, pool, actualKind === 'ru2ar' ? 'ar' : 'ru');
  return { kind: actualKind, word, options, correctIdx };
}

export class DailySessionModal {
  private recorder = new WavRecorder();
  private clip: RecordedClip | null = null;

  openDailyNorm(opts: {
    log: DailyLogRow;
    extraMode: boolean;
    allWords: Word[];
    harakatMode: HarakatMode;
    currentStreak: number;
    onFinished: () => Promise<void> | void;
    onStartExtra?: () => void;
  }): void {
    this.close();
    const backdrop = this.createBackdrop();
    const wordsMap = new Map<number, Word>(opts.allWords.map((w) => [w.id, w]));

    let curLog: DailyLogRow = {
      ...opts.log,
      new_ids: [...opts.log.new_ids],
      review_ids: [...opts.log.review_ids],
      steps: { ...opts.log.steps }
    };
    let finalAccuracy: number | null = curLog.accuracy ?? null;

    const getWords = (ids: number[]): Word[] =>
      ids.map((id) => wordsMap.get(id)).filter((w): w is Word => Boolean(w));

    const runNextPendingStep = (): void => {
      const stepsList = getDailyStepsList(curLog.new_ids, curLog.review_ids);
      const nextStep = stepsList.find((k) => !curLog.steps[k]);
      if (!nextStep) {
        finishDaily();
        return;
      }
      const stepIdx = stepsList.indexOf(nextStep) + 1;
      const stepTotal = stepsList.length;

      if (nextStep === 'intro') {
        runCardsStep('intro', stepIdx, stepTotal);
      } else if (nextStep === 'speak') {
        runCardsStep('speak', stepIdx, stepTotal);
      } else if (nextStep === 'practice') {
        const nw = getWords(curLog.new_ids);
        const partA = shuffle(nw).map((w, i) => makeQuestion(i % 2 === 0 ? 'listen' : 'ar2ru', w, opts.allWords));
        const partB = shuffle(nw).map((w) => makeQuestion('ru2ar', w, opts.allWords));
        if (partA.length > 1 && partB[0]?.word.id === partA[partA.length - 1]?.word.id) {
          partB.push(partB.shift()!);
        }
        runQuizStep('practice', [...partA, ...partB], stepIdx, stepTotal, false);
      } else if (nextStep === 'review') {
        const rw = getWords(curLog.review_ids);
        const kinds: QuizKind[] = ['ar2ru', 'ru2ar', 'listen'];
        const qs = shuffle(rw).map((w, i) => makeQuestion(kinds[i % 3], w, opts.allWords));
        runQuizStep('review', qs, stepIdx, stepTotal, true);
      } else {
        const nw = getWords(curLog.new_ids);
        const qs = shuffle(nw).map((w) => makeQuestion('ru2ar', w, opts.allWords));
        runQuizStep('final', qs, stepIdx, stepTotal, false);
      }
    };

    const markStepDone = async (step: DailyStepKey): Promise<void> => {
      if (opts.extraMode) {
        curLog.steps[step] = true;
      } else {
        curLog = await rpcDayStep(step);
      }
    };

    const renderTop = (stepIdx: number, stepTotal: number, title: string): string => {
      const pct = Math.round(((stepIdx - 1) / Math.max(1, stepTotal)) * 100);
      return `
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="${esc(t('modal_close'))}">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${pct}%"></i></div>
          <span class="small muted" style="font-weight:700">${stepIdx}/${stepTotal} · ${esc(title)}</span>
        </div>
      `;
    };

    const t = (k: Parameters<typeof uiText>[1]): string => uiText(settingsManager.prefs.lang, k);
    const stepLabel = (k: DailyStepKey): string => {
      if (k === 'intro') return t('srs_step_intro');
      if (k === 'speak') return t('srs_step_speak');
      if (k === 'practice') return t('srs_step_practice');
      if (k === 'review') return t('srs_step_review');
      return t('srs_step_final');
    };

    const runCardsStep = (kind: 'intro' | 'speak', stepIdx: number, stepTotal: number): void => {
      let idx = 0;
      const drawCard = (): void => {
        const newWords = getWords(curLog.new_ids);
        if (idx >= newWords.length) {
          markStepDone(kind).then(runNextPendingStep);
          return;
        }
        const w = newWords[idx];
        this.clearClip();

        backdrop.innerHTML = `
          <div class="card srs-modal">
            ${renderTop(stepIdx, stepTotal, stepLabel(kind))}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${esc(kind === 'intro' ? t('quiz_new_word') : t('quiz_pron_word'))} ${idx + 1} / ${newWords.length}
            </div>

            <div class="ar srs-big-word">${esc(formatArabic(w.ar_vocalized, opts.harakatMode))}</div>
            ${w.transcription ? `<div class="small muted" style="text-align:center">[${esc(formatTranscription(w.transcription, settingsManager.prefs.lang))}]</div>` : ''}
            <div class="srs-word-ru">${esc(w.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="${esc(t('les_listen'))}">
                ${ICON_VOLUME}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${w.root ? `<span class="small muted">${esc(t('srs_root'))}: <b class="ar" style="font-size:18px">${esc(w.root)}</b></span>` : ''}
              ${
                w.plural_ar
                  ? `<span class="small muted">${esc(t('srs_plural'))}: <b class="ar" style="font-size:18px">${esc(
                      formatArabic(w.plural_ar, opts.harakatMode)
                    )}</b></span>`
                  : ''
              }
            </div>

            ${
              kind === 'speak'
                ? `
              <div class="speak-box" style="margin-bottom:14px">
                <p class="small muted" style="margin:0 0 10px">
                  ${esc(t('quiz_speak_hint'))}
                </p>
                <button type="button" class="btn outline sm" id="srs-rec-btn">${esc(t('quiz_rec_self'))}</button>
                <div id="srs-rec-slot" style="margin-top:10px"></div>
              </div>
            `
                : ''
            }

            <div class="list-stack" style="margin-top:14px">
              <button type="button" class="btn" id="srs-card-next" style="width:100%">
                ${esc(
                  idx + 1 < newWords.length
                    ? t('quiz_next')
                    : kind === 'intro'
                      ? t('quiz_to_speak')
                      : t('quiz_to_practice')
                )}
              </button>
              ${
                kind === 'intro' && !opts.extraMode && newWords.length > 1
                  ? `<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       ${esc(t('quiz_know_already'))}
                     </button>`
                  : ''
              }
            </div>
          </div>
        `;

        backdrop.querySelector('#srs-close')?.addEventListener('click', () => {
          this.close();
          opts.onFinished();
        });

        backdrop.querySelector('#srs-say-word')?.addEventListener('click', () => {
          audioPlayer.speakArabic(w.ar_vocalized, 'm', w.audio_url);
        });

        if (kind === 'intro') {
          audioPlayer.speakArabic(w.ar_vocalized, 'm', w.audio_url);
        }

        const recBtn = backdrop.querySelector<HTMLButtonElement>('#srs-rec-btn');
        recBtn?.addEventListener('click', async () => {
          if (this.recorder.isRecording) {
            recBtn.disabled = true;
            recBtn.textContent = t('quiz_rec_processing');
            try {
              this.clip = await this.recorder.stop();
              const slot = backdrop.querySelector<HTMLElement>('#srs-rec-slot');
              if (slot && this.clip) {
                slot.innerHTML = `<audio controls autoplay src="${esc(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`;
              }
            } catch {
              // ignore
            }
            recBtn.disabled = false;
            recBtn.textContent = t('quiz_rec_again');
            return;
          }
          try {
            audioPlayer.stop();
            await this.recorder.start();
            recBtn.textContent = t('quiz_rec_stop');
          } catch {
            recBtn.textContent = t('quiz_rec_no_mic');
          }
        });

        backdrop.querySelector('#srs-mark-known')?.addEventListener('click', async () => {
          recordLocalPracticedWords([w.id]);
          await rpcMarkWordKnown(w.id);
          curLog.new_ids = curLog.new_ids.filter((id) => id !== w.id);
          drawCard();
        });

        backdrop.querySelector('#srs-card-next')?.addEventListener('click', () => {
          this.recorder.cancel();
          idx++;
          drawCard();
        });
      };

      drawCard();
    };

    const runQuizStep = (
      stepKey: DailyStepKey,
      questions: SrsQuizItem[],
      stepIdx: number,
      stepTotal: number,
      askSelfRating: boolean
    ): void => {
      this.mountQuizLoop({
        backdrop,
        questions,
        harakatMode: opts.harakatMode,
        headerHtml: (qAt) =>
          renderTop(
            stepIdx,
            stepTotal,
            `${stepLabel(stepKey)} (${qAt + 1}/${questions.length})`
          ),
        askSelfRating,
        onCancel: () => {
          this.close();
          opts.onFinished();
        },
        onComplete: async (resultsMap, ratingsMap) => {
          backdrop.innerHTML = `<div class="card srs-modal"><p class="muted" style="text-align:center">${esc(t('quiz_saving'))}</p></div>`;
          const total = resultsMap.size;
          const okCount = [...resultsMap.values()].filter(Boolean).length;

          if (stepKey === 'review') {
            const items = [...resultsMap.entries()].map(([id, ok]) => ({
              id,
              ok,
              r: ok ? ratingsMap.get(id) ?? 2 : 0
            }));
            await rpcRecordWords(items);
          } else if (stepKey === 'final') {
            finalAccuracy = total > 0 ? Math.round((okCount / total) * 100) : 100;
            const items = [...resultsMap.entries()].map(([id, ok]) => ({
              id,
              ok,
              new: true
            }));
            await rpcRecordWords(items);
          }

          await markStepDone(stepKey);
          runNextPendingStep();
        }
      });
    };

    const finishDaily = async (): Promise<void> => {
      backdrop.innerHTML = `<div class="card srs-modal"><p class="muted" style="text-align:center">${esc(t('srs_finishing_day'))}</p></div>`;
      recordLocalPracticedWords([...curLog.new_ids, ...curLog.review_ids]);
      let streakNow = opts.currentStreak;
      if (!opts.extraMode && !curLog.completed_at) {
        curLog = await rpcCompleteDay(finalAccuracy ?? 100);
        streakNow = Math.max(1, opts.currentStreak || 1);
      }
      const learnedToday = getWords(curLog.new_ids);

      backdrop.innerHTML = `
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${esc(opts.extraMode ? t('quiz_extra_done_title') : t('quiz_norm_done_title'))}
          </h2>
          <p class="muted" style="margin:0">
            ${
              opts.extraMode
                ? `${learnedToday.length}`
                : `${learnedToday.length} / ${curLog.review_ids.length}${
                    curLog.accuracy != null ? ` · ${curLog.accuracy}%` : ''
                  }`
            }
          </p>
          ${
            !opts.extraMode
              ? `<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${streakNow} ${esc(t('home_unit_days'))}</span>
                   <span class="badge ok">+50 XP</span>
                 </div>`
              : ''
          }

          ${
            learnedToday.length
              ? `
            <h3 style="text-align:left;margin:20px 0 8px">${esc(t('quiz_session_words'))}</h3>
            <div class="list-stack" style="text-align:left">
              ${learnedToday
                .map(
                  (w) => `
                <div class="admin-item-row" style="padding:10px 14px">
                  <div class="row">
                    <button type="button" class="icon-btn" data-done-say="${w.id}">${ICON_VOLUME}</button>
                    <b>${esc(w.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${esc(
                    formatArabic(w.ar_vocalized, opts.harakatMode)
                  )}</span>
                </div>
              `
                )
                .join('')}
            </div>
          `
              : ''
          }

          <div class="list-stack" style="margin-top:18px">
            ${
              opts.onStartExtra
                ? `<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">${esc(t('srs_extra_3'))}</button>`
                : ''
            }
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">${esc(t('set_done'))}</button>
          </div>
        </div>
      `;

      backdrop.querySelectorAll<HTMLElement>('[data-done-say]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const w = wordsMap.get(Number(btn.dataset.doneSay));
          if (w) audioPlayer.speakArabic(w.ar_vocalized, 'm', w.audio_url);
        });
      });

      backdrop.querySelector('#srs-done-extra')?.addEventListener('click', () => {
        this.close();
        opts.onStartExtra?.();
      });

      backdrop.querySelector('#srs-done-close')?.addEventListener('click', () => {
        this.close();
        opts.onFinished();
      });
    };

    runNextPendingStep();
  }

  openWorkout(opts: {
    title: string;
    targetWords: Word[];
    allWords: Word[];
    harakatMode: HarakatMode;
    isOfficialDailyTraining: boolean;
    alreadyRewardedToday: boolean;
    studentSignedIn: boolean;
    onFinished: () => Promise<void> | void;
  }): void {
    this.close();
    const backdrop = this.createBackdrop();
    const kinds: QuizKind[] = ['ar2ru', 'ru2ar', 'listen'];
    const pool = opts.allWords.length >= 4 ? opts.allWords : opts.targetWords;
    const questions = shuffle(opts.targetWords).map((w, i) => makeQuestion(kinds[i % 3], w, pool));

    this.mountQuizLoop({
      backdrop,
      questions,
      harakatMode: opts.harakatMode,
      headerHtml: (qAt) => {
        const pct = Math.round((qAt / Math.max(1, questions.length)) * 100);
        return `
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="${esc(uiText(settingsManager.prefs.lang, 'modal_close'))}">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${pct}%"></i></div>
            <span class="small muted" style="font-weight:700">${qAt + 1}/${questions.length} · ${esc(opts.title)}</span>
          </div>
        `;
      },
      askSelfRating: opts.studentSignedIn,
      onCancel: () => {
        this.close();
        opts.onFinished();
      },
      onComplete: async (resultsMap, ratingsMap) => {
        const n = resultsMap.size;
        const ok = [...resultsMap.values()].filter(Boolean).length;
        const acc = n > 0 ? Math.round((ok / n) * 100) : 100;

        // Записываем локально и на сервер все слова, отвеченные в тренировке
        const practicedNow = [...resultsMap.entries()]
          .filter(([, isOk]) => isOk)
          .map(([id]) => id);
        recordLocalPracticedWords(practicedNow.length > 0 ? practicedNow : [...resultsMap.keys()]);

        const t = (k: Parameters<typeof uiText>[1]): string => uiText(settingsManager.prefs.lang, k);
        if (opts.studentSignedIn) {
          backdrop.innerHTML = `<div class="card srs-modal"><p class="muted" style="text-align:center">${esc(t('quiz_saving'))}</p></div>`;
          const items = [...resultsMap.entries()].map(([id, isOk]) => ({
            id,
            ok: isOk,
            r: isOk ? ratingsMap.get(id) ?? 2 : 0
          }));
          await rpcRecordWords(items);
          if (opts.isOfficialDailyTraining) {
            await rpcCompleteTraining(n, acc);
          }
        }

        backdrop.innerHTML = `
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${esc(opts.title)} — ${esc(t('quiz_done'))}</h2>
            <p class="muted" style="margin:0">${esc(t('quiz_correct_of'))}: <b>${ok}</b> / <b>${n}</b> · ${esc(t('quiz_accuracy'))} <b>${acc}%</b></p>
            ${
              opts.isOfficialDailyTraining && opts.studentSignedIn && !opts.alreadyRewardedToday
                ? `<div style="margin-top:12px"><span class="badge ok">+10 XP</span></div>`
                : ''
            }
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">${esc(t('set_done'))}</button>
          </div>
        `;

        backdrop.querySelector('#srs-workout-close')?.addEventListener('click', () => {
          this.close();
          opts.onFinished();
        });
      }
    });
  }

  private mountQuizLoop(cfg: {
    backdrop: HTMLElement;
    questions: SrsQuizItem[];
    harakatMode: HarakatMode;
    headerHtml: (qAt: number) => string;
    askSelfRating: boolean;
    onCancel: () => void;
    onComplete: (results: Map<number, boolean>, ratings: Map<number, number>) => Promise<void>;
  }): void {
    let at = 0;
    let pickedIdx: number | null = null;
    const results = new Map<number, boolean>();
    const ratings = new Map<number, number>();

    const drawQ = (): void => {
      if (at >= cfg.questions.length) {
        cfg.onComplete(results, ratings);
        return;
      }

      const t = (k: Parameters<typeof uiText>[1]): string => uiText(settingsManager.prefs.lang, k);
      const q = cfg.questions[at];
      const answered = pickedIdx !== null;
      const isOk = answered && pickedIdx === q.correctIdx;

      cfg.backdrop.innerHTML = `
        <div class="card srs-modal">
          ${cfg.headerHtml(at)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${esc(
              q.kind === 'listen'
                ? t('quiz_listen_pick')
                : q.kind === 'ar2ru'
                  ? t('quiz_pick_tr')
                  : t('quiz_how_ar')
            )}
          </div>

          ${
            q.kind === 'listen'
              ? `<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${ICON_VOLUME}</button>
                 </div>`
              : q.kind === 'ar2ru'
              ? `<div class="ar srs-big-word">${esc(formatArabic(q.word.ar_vocalized, cfg.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${ICON_VOLUME} ${esc(t('les_listen'))}</button>
                 </div>`
              : `<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${esc(q.word.ru)}</div>`
          }

          <div class="options-grid">
            ${q.options
              .map((opt, idx) => {
                let cls = 'opt-btn';
                if (answered) {
                  if (idx === q.correctIdx) cls += ' correct';
                  else if (idx === pickedIdx) cls += ' wrong';
                }
                const hasAr = /[\u0600-\u06FF]/.test(opt);
                const hasLtr = /[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(opt);
                let optHtml = esc(opt);
                if (hasAr && !hasLtr) {
                  optHtml = `<span class="ar" dir="rtl" style="font-size:24px">${esc(formatArabic(opt, cfg.harakatMode))}</span>`;
                } else if (hasAr) {
                  const arRun =
                    /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;
                  const formatted = formatArabic(opt, cfg.harakatMode);
                  let out = '';
                  let last = 0;
                  for (const m of formatted.matchAll(arRun)) {
                    const i = m.index ?? 0;
                    if (i > last) out += esc(formatted.slice(last, i));
                    out += `<span class="ar-inline" dir="rtl">${esc(m[0])}</span>`;
                    last = i + m[0].length;
                  }
                  if (last < formatted.length) out += esc(formatted.slice(last));
                  optHtml = out;
                }
                return `
                  <button type="button" class="${cls}" data-srs-opt="${idx}" ${answered ? 'disabled' : ''}>
                    ${optHtml}
                  </button>
                `;
              })
              .join('')}
          </div>

          ${
            answered
              ? cfg.askSelfRating && isOk
                ? `
                <div style="margin-top:16px;text-align:center">
                  <p class="small muted" style="margin:0 0 8px">
                    ${esc(t('quiz_rate_prompt'))}
                  </p>
                  <div class="srs-rate-row">
                    <button type="button" class="btn outline sm" data-srs-rate="1">${esc(t('quiz_rate_hard'))}</button>
                    <button type="button" class="btn sm" data-srs-rate="2">${esc(t('quiz_rate_ok'))}</button>
                    <button type="button" class="btn gold sm" data-srs-rate="3">${esc(t('quiz_rate_easy'))}</button>
                  </div>
                </div>
              `
                : `
                <div class="ex-footer">
                  <button type="button" class="btn" id="srs-q-next" style="width:100%">${esc(t('quiz_next'))}</button>
                </div>
              `
              : ''
          }
        </div>
      `;

      cfg.backdrop.querySelector('#srs-close')?.addEventListener('click', cfg.onCancel);
      cfg.backdrop.querySelector('#srs-q-say')?.addEventListener('click', () => {
        audioPlayer.speakArabic(q.word.ar_vocalized, 'm', q.word.audio_url);
      });

      if (!answered && q.kind === 'listen') {
        audioPlayer.speakArabic(q.word.ar_vocalized, 'm', q.word.audio_url);
      }

      cfg.backdrop.querySelectorAll<HTMLElement>('[data-srs-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          pickedIdx = Number(btn.dataset.srsOpt);
          const right = pickedIdx === q.correctIdx;
          // Засчитываем первую попытку по слову в рамках шага
          if (!results.has(q.word.id)) {
            results.set(q.word.id, right);
          } else if (!right) {
            results.set(q.word.id, false);
          }
          audioPlayer.speakArabic(q.word.ar_vocalized, 'm', q.word.audio_url);
          drawQ();
        });
      });

      cfg.backdrop.querySelectorAll<HTMLElement>('[data-srs-rate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ratings.set(q.word.id, Number(btn.dataset.srsRate));
          pickedIdx = null;
          at++;
          drawQ();
        });
      });

      cfg.backdrop.querySelector('#srs-q-next')?.addEventListener('click', () => {
        pickedIdx = null;
        at++;
        drawQ();
      });
    };

    drawQ();
  }

  private createBackdrop(): HTMLElement {
    const el = document.createElement('div');
    el.className = 'studio-backdrop';
    el.id = 'arabic-room-srs-session';
    document.body.appendChild(el);
    return el;
  }

  private clearClip(): void {
    if (this.clip) {
      URL.revokeObjectURL(this.clip.url);
      this.clip = null;
    }
  }

  close(): void {
    this.recorder.cancel();
    this.clearClip();
    audioPlayer.stop();
    document.getElementById('arabic-room-srs-session')?.remove();
  }
}

export const dailySessionModal = new DailySessionModal();
