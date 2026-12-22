import type { CurriculumOverview } from '../../core/api';
import { audioPlayer } from '../../core/audio';
import { uiText } from '../../core/i18n';
import {
  recordLocalPassedExam,
  recordLocalPlacementLevelNumber,
  type ProgressionState
} from '../../core/progression';
import { sb } from '../../core/supabase';
import type { Exercise, HarakatMode, Profile } from '../../domain/types';
import { ExerciseRunner, type MistakeRecord } from '../../engine/ExerciseRunner';
import { esc } from '../../ui/helpers';
import { ICON_LOCK } from '../../ui/navIcons';
import { settingsManager } from '../settings/SettingsManager';
import {
  applyRecommendedLevel,
  createCustomExam,
  evaluatePlacementDiagnostic,
  fetchExamQuestions,
  fetchExamsAndAttempts,
  scopeLabel,
  submitExamResult,
  type ExamAttemptRow,
  type ExamRow,
  type ExamScope
} from './examsApi';

export interface ExamsViewOptions {
  studentId: string | null;
  profile: Profile | null;
  overview: CurriculumOverview | null;
  progression?: ProgressionState | null;
  focusExamId?: string | null;
  onClearFocusExam?: () => void;
  harakatMode: HarakatMode;
  onRequireSignIn: () => void;
  onProfileUpdated: () => Promise<void> | void;
}

export class ExamsView {
  private activeExam: ExamRow | null = null;
  private activeQuestions: Exercise[] = [];
  private timerHandle: number | null = null;
  private remainingSec = 0;
  private flash: string | null = null;
  private scopeFilter: 'all' | ExamScope = 'all';

  async mount(container: HTMLElement, opts: ExamsViewOptions): Promise<void> {
    this.stopTimer();
    const t = (k: Parameters<typeof uiText>[1]): string => uiText(settingsManager.prefs.lang, k);
    container.innerHTML = `<div class="card"><p class="muted" style="margin:0">${esc(t('ex_loading'))}</p></div>`;

    try {
      let { exams, attempts, levels } = await fetchExamsAndAttempts(opts.studentId);

      const reloadAll = async (): Promise<void> => {
        await opts.onProfileUpdated();
        const fresh = await fetchExamsAndAttempts(opts.studentId);
        exams = fresh.exams;
        attempts = fresh.attempts;
        levels = fresh.levels;
        drawHub();
      };

      const startExamSession = async (exam: ExamRow): Promise<void> => {
        const gate = opts.progression?.isExamUnlocked(exam) ?? { unlocked: true, reason: null };
        if (!gate.unlocked) {
          this.flash = gate.reason || 'Этот экзамен откроется после прохождения предыдущих этапов.';
          drawHub();
          return;
        }
        opts.onClearFocusExam?.();
        container.innerHTML = `<div class="card"><p class="muted" style="margin:0">Подготовка экзаменационного билета…</p></div>`;
        try {
          const qs = await fetchExamQuestions(exam.id);
          if (!qs.length) {
            this.flash = 'В этом экзамене пока нет опубликованных вопросов.';
            drawHub();
            return;
          }
          this.activeExam = exam;
          this.activeQuestions = qs;
          this.remainingSec = exam.time_limit_min * 60;
          drawActiveExam();
        } catch (err) {
          this.flash = `Не удалось запустить экзамен: ${(err as Error).message}`;
          drawHub();
        }
      };

      const drawActiveExam = (): void => {
        const exam = this.activeExam;
        if (!exam) return;
        this.stopTimer();

        const fmtClock = (sec: number): string => {
          const m = Math.floor(Math.max(0, sec) / 60);
          const s = Math.max(0, sec) % 60;
          return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        };

        const hasLevel0Active = levels.some((l) => l.number === 0);
        const displayExamTitle = !hasLevel0Active
          ? exam.title.replace(/Уровни\s*0[–-]5/gi, 'Уровни 1–5')
          : exam.title;

        container.innerHTML = `
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${esc(t('ex_abort'))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${esc(scopeLabel(exam.scope))}</span>
              ${
                exam.scope !== 'placement'
                  ? `<span class="badge warn">${esc(t('ex_pass_pct'))}: ${exam.pass_pct}%</span>`
                  : `<span class="badge ok">${esc(t('ex_placement_badge'))} (${hasLevel0Active ? '0' : '1'}–5)</span>`
              }
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${fmtClock(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${esc(displayExamTitle)}</h2>
            <p class="small muted" style="margin:0">
              Во время экзамена подсказки и правильные ответы скрыты. Полный результат и подробный разбор ошибок откроются сразу после ответа на все вопросы (${this.activeQuestions.length}).
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `;

        container.querySelector('#exam-abort')?.addEventListener('click', () => {
          this.stopTimer();
          audioPlayer.stop();
          this.activeExam = null;
          drawHub();
        });

        let finished = false;
        const handleFinished = async (scorePct: number, mistakes: MistakeRecord[]): Promise<void> => {
          if (finished) return;
          finished = true;
          this.stopTimer();

          const resultSlot = container.querySelector<HTMLElement>('#exam-runner-slot');
          if (!resultSlot) return;

          if (exam.scope === 'placement') {
            try {
              localStorage.setItem('ar_placement_done', '1');
            } catch {
              // ignore storage errors
            }
            const mistakeSet = new Set<string>(mistakes.map((m) => m.prompt));
            const hasLevel0 = levels.some((l) => l.number === 0);
            const diag = evaluatePlacementDiagnostic(this.activeQuestions, mistakeSet, hasLevel0);
            const recLv = levels.find((l) => l.number === diag.recommendedLevelNumber);

            if (opts.studentId) {
              try {
                await submitExamResult({
                  examId: exam.id,
                  scorePct,
                  mistakes: mistakes.map((m) => ({ prompt: m.prompt, yours: m.yours, expected: m.expected })),
                  breakdown: { tiers: diag.tierScores },
                  recommendedLevelNumber: diag.recommendedLevelNumber
                });
                await opts.onProfileUpdated();
              } catch {
                // ignore guest/save errors
              }
            }

            const diagCard = document.createElement('div');
            diagCard.className = 'card';
            diagCard.style.marginBottom = '16px';
            diagCard.style.borderColor = 'var(--brand)';
            diagCard.innerHTML = `
              <span class="badge ok">🎯 Результат вступительной диагностики</span>
              <h2 style="margin:8px 0 6px">
                Рекомендуемый старт: ${esc(recLv ? recLv.title : `Уровень ${diag.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${esc(diag.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${diag.tierScores
                  .map((ts) => {
                    const p = ts.total > 0 ? Math.round((ts.correct / ts.total) * 100) : 0;
                    return `
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${esc(ts.label)}</span>
                          <b>${ts.correct} из ${ts.total} (${p}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${p}%"></i></div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>

              <div class="row">
                ${
                  opts.studentId
                    ? `<button type="button" class="btn gold" id="exam-apply-level">
                         ✓ Установить «${esc(recLv ? recLv.title : `Уровень ${diag.recommendedLevelNumber}`)}» как мой текущий уровень
                       </button>`
                    : `<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ✓ Применить «${esc(recLv ? recLv.title : `Уровень ${diag.recommendedLevelNumber}`)}» сейчас
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         Войти и сохранить в аккаунт
                       </button>`
                }
                <button type="button" class="btn outline" id="exam-back-hub">К списку экзаменов</button>
              </div>
            `;
            resultSlot.prepend(diagCard);

            diagCard.querySelector('#exam-apply-level')?.addEventListener('click', async () => {
              recordLocalPlacementLevelNumber(diag.recommendedLevelNumber);
              await applyRecommendedLevel(diag.recommendedLevelNumber);
              this.activeExam = null;
              this.flash = `✓ Ваш текущий уровень обучения установлен: ${
                recLv ? recLv.title : `Уровень ${diag.recommendedLevelNumber}`
              }!`;
              await reloadAll();
            });

            diagCard.querySelector('#exam-guest-apply-level')?.addEventListener('click', async () => {
              recordLocalPlacementLevelNumber(diag.recommendedLevelNumber);
              this.activeExam = null;
              this.flash = `✓ На этом устройстве применён уровень: ${
                recLv ? recLv.title : `Уровень ${diag.recommendedLevelNumber}`
              }!`;
              await reloadAll();
            });

            diagCard.querySelector('#exam-signin-apply')?.addEventListener('click', () => {
              this.activeExam = null;
              opts.onRequireSignIn();
            });

            diagCard.querySelector('#exam-back-hub')?.addEventListener('click', () => {
              this.activeExam = null;
              reloadAll();
            });
            return;
          }

          // Обычный экзамен (после главы / модуля / уровня / авторский)
          const passed = scorePct >= exam.pass_pct;
          if (passed) {
            recordLocalPassedExam(exam.id);
          }
          let savedRow: ExamAttemptRow | null = null;
          if (opts.studentId) {
            try {
              savedRow = await submitExamResult({
                examId: exam.id,
                scorePct,
                mistakes: mistakes.map((m) => ({ prompt: m.prompt, yours: m.yours, expected: m.expected })),
                breakdown: { total: this.activeQuestions.length, mistakes: mistakes.length }
              });
            } catch {
              // ignore
            }
          }
          if (passed) {
            await opts.onProfileUpdated();
          }

          const banner = document.createElement('div');
          banner.className = 'card';
          banner.style.marginBottom = '16px';
          banner.style.borderColor = passed ? 'var(--ok)' : 'var(--danger)';
          banner.innerHTML = `
            <div class="row" style="justify-content:space-between">
              <span class="badge ${passed ? 'ok' : 'danger-badge'}">
                ${passed ? `✓ Экзамен успешно сдан! (порог ${exam.pass_pct}%)` : `✕ Экзамен пока не сдан (нужно от ${exam.pass_pct}%)`}
              </span>
              ${savedRow ? `<span class="small muted">Попытка № ${savedRow.attempt_no} сохранена</span>` : ''}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${
                passed
                  ? 'Поздравляем! При первой успешной сдаче экзамена начисляется +40 очков опыта.'
                  : 'Изучите разбор ошибок ниже, повторите материал урока и попробуйте пересдать экзамен.'
              }
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">← Вернуться к экзаменам</button>
          `;
          resultSlot.prepend(banner);
          banner.querySelector('#exam-return-list')?.addEventListener('click', () => {
            this.activeExam = null;
            reloadAll();
          });
        };

        // Таймер обратного отсчёта экзамена
        this.timerHandle = window.setInterval(() => {
          this.remainingSec--;
          const badge = container.querySelector<HTMLElement>('#exam-timer-badge');
          if (badge) {
            badge.textContent = `⏱ ${fmtClock(this.remainingSec)}`;
            if (this.remainingSec <= 60) {
              badge.classList.remove('ok');
              badge.classList.add('danger-badge');
            }
          }
          if (this.remainingSec <= 0) {
            this.stopTimer();
            handleFinished(0, [
              {
                prompt: 'Время экзамена истекло',
                yours: 'Таймер дошёл до 00:00',
                expected: 'Завершить ответы до окончания отведённого времени',
                explanation: null
              }
            ]);
          }
        }, 1000);

        const runnerSlot = container.querySelector<HTMLElement>('#exam-runner-slot');
        if (runnerSlot) {
          new ExerciseRunner().mount(runnerSlot, {
            exercises: this.activeQuestions,
            harakatMode: opts.harakatMode,
            finalCheckMode: true,
            onComplete: handleFinished
          });
        }
      };

      const drawHub = (): void => {
        const hasLevel0 = levels.some((l) => l.number === 0);
        const minLvNum = levels[0]?.number ?? (hasLevel0 ? 0 : 1);
        const placementExam = exams.find((e) => e.scope === 'placement' && e.status === 'published');
        const regularExams = exams.filter((e) => e.scope !== 'placement');
        const visibleExams =
          this.scopeFilter === 'all' ? regularExams : regularExams.filter((e) => e.scope === this.scopeFilter);

        const canAuthor = opts.profile?.role === 'admin' || opts.profile?.role === 'teacher';
        const currentLv = levels.find((l) => l.id === opts.profile?.current_level_id);

        const focusedExam = opts.focusExamId ? regularExams.find((e) => e.id === opts.focusExamId) : undefined;
        const focusedGate = focusedExam
          ? (opts.progression?.isExamUnlocked(focusedExam) ?? { unlocked: true, reason: null })
          : null;

        container.innerHTML = `
          ${
            this.flash
              ? `<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${esc(
                  this.flash
                )}</b></div>`
              : ''
          }

          ${
            focusedExam && focusedGate?.unlocked
              ? `
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">Рубежный контроль готов к сдаче</span>
                <h3 style="margin:6px 0 2px">${esc(focusedExam.title)}</h3>
                <div class="small muted">Лимит ${focusedExam.time_limit_min} мин. · Проходной балл ${focusedExam.pass_pct}% — после сдачи откроется следующий этап программы.</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${esc(focusedExam.id)}">Начать экзамен сейчас →</button>
            </div>
          `
              : ''
          }

          <!-- Карточка Вступительного тестирования (п. 13 ТЗ) -->
          ${
            placementExam
              ? `
            <section class="hero" style="margin-bottom:22px">
              <div>
                <span class="badge" style="background:rgba(255,255,255,.18);color:#fff">
                  ${esc(t('ex_placement_badge'))} · ${minLvNum}–5
                </span>
                <h1 style="margin:8px 0 8px;font-size:clamp(22px,3vw,32px)">
                  ${esc(t('ex_placement_title'))}
                </h1>
                <p style="margin:0 0 14px">
                  Пройдите диагностический тест (${hasLevel0 ? 'от алфавита и огласовок' : 'от базовых приветствий и именного предложения'} до глаголов, идафы, частиц إِنَّ / كَانَ и чтения текста). Система определит ваш уровень и настроит программу под вас.
                </p>
                <div class="row">
                  <button type="button" class="btn gold" id="btn-start-placement">
                    🧭 ${esc(opts.profile?.placement_completed_at ? t('ex_placement_retake') : t('ex_placement_btn'))}
                  </button>
                  ${
                    currentLv
                      ? `<span class="badge" style="background:rgba(255,255,255,.18);color:#fff">
                           Ваш текущий уровень: ${esc(currentLv.title)}
                         </span>`
                      : ''
                  }
                </div>
              </div>
              <div class="hero-ar ar">تَحْدِيدُ الْمُسْتَوَى</div>
            </section>
          `
              : ''
          }

          <!-- Фильтры экзаменов + конструктор для преподавателя/админа (Часть 8 ТЗ) -->
          <div class="row" style="justify-content:space-between;margin-bottom:14px">
            <div class="row" style="gap:6px">
              <button type="button" class="seg-btn ${this.scopeFilter === 'all' ? 'active' : ''}" data-ex-filter="all">
                ${esc(t('ex_filter_all'))} (${regularExams.length})
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter === 'chapter' ? 'active' : ''}" data-ex-filter="chapter">
                ${esc(t('ex_filter_chapter'))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter === 'module' ? 'active' : ''}" data-ex-filter="module">
                ${esc(t('ex_filter_module'))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter === 'level' ? 'active' : ''}" data-ex-filter="level">
                ${esc(t('ex_filter_level'))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter === 'group_custom' ? 'active' : ''}" data-ex-filter="group_custom">
                ${esc(t('ex_filter_custom'))}
              </button>
            </div>
          </div>

          ${
            canAuthor
              ? `
            <details class="card" style="margin-bottom:16px">
              <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
                + Создать новый экзамен (для главы, модуля, уровня или авторский срез преподавателя)
              </summary>
              <form id="form-create-exam" class="admin-form-box">
                <div class="grid" style="margin-top:0">
                  <div class="field">
                    <label class="small">Вид экзамена</label>
                    <select name="scope" class="admin-select">
                      <option value="chapter">Экзамен после главы (chapter)</option>
                      <option value="module">Экзамен после модуля (module)</option>
                      <option value="level">Итоговый экзамен уровня (level)</option>
                      <option value="group_custom">Авторский экзамен преподавателя (group_custom)</option>
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к уровню</label>
                    <select name="level_id" class="admin-select">
                      <option value="">Любой уровень</option>
                      ${levels.map((lv) => `<option value="${lv.id}">${esc(lv.title)}</option>`).join('')}
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к главе (необязательно)</label>
                    <select name="chapter_id" class="admin-select">
                      <option value="">Все главы выбранного уровня</option>
                      ${(opts.overview?.chapters ?? [])
                        .map((c) => `<option value="${c.id}">${esc(c.title)}</option>`)
                        .join('')}
                    </select>
                  </div>
                </div>
                <div class="field">
                  <label class="small">Название экзамена *</label>
                  <input name="title" required placeholder="Например: Контрольный срез по Модулю 1.1" />
                </div>
                <div class="grid" style="margin-top:0">
                  <div class="field">
                    <label class="small">Кол-во случайных вопросов</label>
                    <input name="question_count" type="number" min="3" max="40" value="10" required />
                  </div>
                  <div class="field">
                    <label class="small">Лимит времени (мин.)</label>
                    <input name="time_limit_min" type="number" min="5" max="120" value="15" required />
                  </div>
                  <div class="field">
                    <label class="small">Проходной балл (%)</label>
                    <input name="pass_pct" type="number" min="50" max="100" value="80" required />
                  </div>
                </div>
                <button type="submit" class="btn sm">Опубликовать экзамен</button>
              </form>
            </details>
          `
              : ''
          }

          <!-- Список экзаменов -->
          <div class="grid" style="margin-top:0">
            ${visibleExams
              .map((ex) => {
                const myAtts = attempts.filter((a) => a.exam_id === ex.id);
                const bestScore = myAtts.reduce((mx, a) => Math.max(mx, a.score_pct ?? 0), 0);
                const isPassed = myAtts.some((a) => a.passed) || Boolean(opts.progression?.passedExamIds.has(ex.id));
                const qCount = ex.config?.question_count ?? 10;
                const gate = opts.progression?.isExamUnlocked(ex) ?? { unlocked: true, reason: null };

                return `
                  <article class="card ${gate.unlocked ? '' : 'is-locked'}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${esc(scopeLabel(ex.scope))}</span>
                        ${
                          !gate.unlocked
                            ? `<span class="badge lock-badge">${ICON_LOCK} <span>${esc(t('home_in_order'))}</span></span>`
                            : isPassed
                              ? `<span class="badge ok">${esc(t('ex_passed_badge'))}${bestScore > 0 ? ` · ${bestScore}%` : ''}</span>`
                              : myAtts.length > 0
                                ? `<span class="badge warn">${esc(t('ex_best_badge'))}: ${bestScore}%</span>`
                                : ''
                        }
                      </div>
                      <h3 style="margin:10px 0 6px">${esc(ex.title)}</h3>
                      <p class="small muted" style="margin:0 0 12px">
                        ${esc(
                          t('ex_card_meta')
                            .replace('{q}', String(qCount))
                            .replace('{m}', String(ex.time_limit_min))
                            .replace('{p}', String(ex.pass_pct))
                        )}
                      </p>
                      ${
                        !gate.unlocked && gate.reason
                          ? `<div class="gate-lock-note" style="margin:0 0 12px">${ICON_LOCK} <span>${esc(gate.reason)}</span></div>`
                          : ''
                      }
                    </div>
                    <button
                      type="button"
                      class="btn ${!gate.unlocked ? 'outline' : isPassed ? 'outline' : ''} sm"
                      data-start-exam="${esc(ex.id)}"
                      ${gate.unlocked ? '' : 'disabled'}
                    >
                      ${esc(!gate.unlocked ? t('ex_card_locked_btn') : myAtts.length > 0 || isPassed ? t('ex_card_retake_btn') : t('ex_card_start_btn'))}
                    </button>
                  </article>
                `;
              })
              .join('')}
          </div>

          <!-- История попыток экзаменов ученика -->
          <section class="card" style="margin-top:22px">
            <h3 style="margin:0 0 10px">${esc(t('ex_history_title'))} (${attempts.length})</h3>
            ${
              !opts.studentId
                ? `<p class="small muted" style="margin:0">${esc(t('auth_desc_signin'))}</p>`
                : attempts.length === 0
                ? `<p class="small muted" style="margin:0">${esc(t('ex_history_empty'))}</p>`
                : `
              <div class="table-wrap">
                <table class="gram-table">
                  <thead>
                    <tr>
                      <th>${esc(t('ex_col_exam'))}</th>
                      <th>${esc(t('ex_col_try'))}</th>
                      <th>${esc(t('ex_col_res'))}</th>
                      <th>${esc(t('ex_col_status'))}</th>
                      <th>${esc(t('ex_col_date'))}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${attempts
                      .map((att) => {
                        const exObj = exams.find((e) => e.id === att.exam_id);
                        const recLvObj = att.recommended_level_id
                          ? levels.find((l) => l.id === att.recommended_level_id)
                          : undefined;
                        const dt = att.finished_at
                          ? new Date(att.finished_at).toLocaleString('ru-RU', {
                              day: '2-digit',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit'
                            })
                          : '—';
                        return `
                          <tr>
                            <td><b>${esc(exObj?.title || 'Экзамен')}</b></td>
                            <td>#${att.attempt_no}</td>
                            <td><b>${att.score_pct ?? 0}%</b></td>
                            <td>
                              ${
                                exObj?.scope === 'placement'
                                  ? `<span class="badge ok">Рекомендован: ${esc(recLvObj?.code || `L${minLvNum}`)}</span>`
                                  : att.passed
                                  ? `<span class="badge ok">✓ Сдан</span>`
                                  : `<span class="badge danger-badge">Не сдан</span>`
                              }
                            </td>
                            <td class="small muted">${esc(dt)}</td>
                          </tr>
                        `;
                      })
                      .join('')}
                  </tbody>
                </table>
              </div>
            `
            }
          </section>
        `;

        container.querySelector('#btn-start-placement')?.addEventListener('click', () => {
          if (placementExam) startExamSession(placementExam);
        });

        container.querySelectorAll<HTMLElement>('[data-ex-filter]').forEach((btn) => {
          btn.addEventListener('click', () => {
            this.scopeFilter = (btn.dataset.exFilter as 'all' | ExamScope) || 'all';
            drawHub();
          });
        });

        container.querySelectorAll<HTMLElement>('[data-start-exam]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const ex = exams.find((x) => x.id === btn.dataset.startExam);
            if (ex) startExamSession(ex);
          });
        });

        container.querySelector<HTMLFormElement>('#form-create-exam')?.addEventListener('submit', async (ev) => {
          ev.preventDefault();
          const fd = new FormData(ev.currentTarget as HTMLFormElement);
          try {
            const chId = fd.get('chapter_id') ? Number(fd.get('chapter_id')) : null;
            let modId: number | null = null;
            if (chId && opts.overview) {
              modId = opts.overview.chapters.find((c) => c.id === chId)?.module_id ?? null;
            }
            await createCustomExam({
              scope: String(fd.get('scope') || 'group_custom') as ExamScope,
              title: String(fd.get('title') || '').trim(),
              level_id: fd.get('level_id') ? Number(fd.get('level_id')) : null,
              module_id: modId,
              chapter_id: chId,
              question_count: Number(fd.get('question_count') || 10),
              time_limit_min: Number(fd.get('time_limit_min') || 15),
              pass_pct: Number(fd.get('pass_pct') || 80),
              status: 'published',
              created_by: opts.studentId
            });
            this.flash = '✓ Новый экзамен создан и опубликован!';
            await reloadAll();
          } catch (err) {
            this.flash = `Ошибка создания экзамена: ${(err as Error).message}`;
            drawHub();
          }
        });
      };

      // Синхронизируем локальный кеш при входе
      void sb;
      drawHub();
    } catch (err) {
      container.innerHTML = `<div class="card"><p style="color:var(--danger)">Ошибка загрузки экзаменов: ${esc(
        (err as Error).message
      )}</p></div>`;
    }
  }

  private stopTimer(): void {
    if (this.timerHandle !== null) {
      window.clearInterval(this.timerHandle);
      this.timerHandle = null;
    }
  }
}
