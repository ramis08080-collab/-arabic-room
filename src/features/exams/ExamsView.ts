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
  fetchGroupGradebook,
  fetchTeacherGroups,
  sendTeacherAnnouncement,
  type StudyGroup
} from '../teacher/teacherApi';
import {
  applyRecommendedLevel,
  countExamPoolQuestions,
  createCustomExam,
  deleteCustomExam,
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
  autoStartPlacement?: boolean;
  onClearAutoStartPlacement?: () => void;
  harakatMode: HarakatMode;
  onRequireSignIn: () => void;
  onProfileUpdated: () => Promise<void> | void;
  onPlacementApplied?: (levelId: number | null, levelTitle: string) => void;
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
      const isTeacherOrAdmin = opts.profile?.role === 'admin' || opts.profile?.role === 'teacher';
      let teacherGroups: StudyGroup[] = [];
      if (isTeacherOrAdmin && opts.studentId) {
        try {
          const gs = await fetchTeacherGroups(opts.studentId, opts.profile?.role === 'admin');
          teacherGroups = gs.filter((g) => !g.archived_at);
        } catch {
          teacherGroups = [];
        }
      }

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
          this.flash = gate.reason || t('ex_card_locked_btn');
          drawHub();
          return;
        }
        opts.onClearFocusExam?.();
        container.innerHTML = `<div class="card"><p class="muted" style="margin:0">${esc(t('ex_preparing'))}</p></div>`;
        try {
          const qs = await fetchExamQuestions(exam.id);
          if (!qs.length) {
            this.flash = t('ex_no_questions');
            drawHub();
            return;
          }
          this.activeExam = exam;
          this.activeQuestions = qs;
          this.remainingSec = exam.time_limit_min * 60;
          drawActiveExam();
        } catch (err) {
          this.flash = `${t('ex_start_err')}: ${(err as Error).message}`;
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
          ? exam.title.replace(/Уровни\s*0[–-][35]/gi, 'Уровни 1–3')
          : exam.title;

        container.innerHTML = `
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${esc(t('ex_abort'))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${esc(scopeLabel(exam.scope))}</span>
              ${
                exam.scope !== 'placement'
                  ? `<span class="badge warn">${esc(t('ex_pass_pct'))}: ${exam.pass_pct}%</span>`
                  : `<span class="badge ok">${esc(t('ex_placement_badge'))} (${hasLevel0Active ? '0' : '1'}–3)</span>`
              }
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${fmtClock(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${esc(displayExamTitle)}</h2>
            <p class="small muted" style="margin:0">
              ${esc(t('ex_active_hint').replace('{n}', String(this.activeQuestions.length)))}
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
        const handleFinished = async (
          scorePct: number,
          mistakes: MistakeRecord[],
          timedOut = false
        ): Promise<void> => {
          if (finished) return;
          finished = true;
          this.stopTimer();

          const resultSlot = container.querySelector<HTMLElement>('#exam-runner-slot');
          if (!resultSlot) return;

          if (exam.scope === 'placement') {
            if (timedOut) {
              audioPlayer.stop();
              resultSlot.innerHTML = `
                <div class="card" style="border-color:var(--danger)">
                  <span class="badge danger-badge">${esc(t('ex_diag_timeout_title'))}</span>
                  <h2 style="margin:10px 0 6px">${esc(t('ex_diag_timeout_title'))}</h2>
                  <p class="muted" style="margin:0 0 16px">${esc(t('ex_diag_timeout_desc'))}</p>
                  <div class="row" style="gap:10px;flex-wrap:wrap">
                    <button type="button" class="btn gold" id="exam-retry-placement">${esc(t('ex_diag_retry_btn'))}</button>
                    <button type="button" class="btn outline" id="exam-back-hub">${esc(t('ex_back_hub'))}</button>
                  </div>
                </div>
              `;
              resultSlot.querySelector('#exam-retry-placement')?.addEventListener('click', () => {
                void startExamSession(exam);
              });
              resultSlot.querySelector('#exam-back-hub')?.addEventListener('click', () => {
                this.activeExam = null;
                void reloadAll();
              });
              return;
            }
            try {
              localStorage.setItem('ar_placement_done', '1');
            } catch {
              // ignore storage errors
            }
            const mistakeSet = new Set<string>(mistakes.map((m) => m.prompt));
            const hasLevel0 = levels.some((l) => l.number === 0);
            const diag = evaluatePlacementDiagnostic(this.activeQuestions, mistakeSet, hasLevel0, scorePct);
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
              <span class="badge ok">${esc(t('ex_diag_result'))}</span>
              <h2 style="margin:8px 0 6px">
                ${esc(t('ex_diag_rec_start'))}: ${esc(recLv ? recLv.title : `L${diag.recommendedLevelNumber}`)}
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
                          <b>${ts.correct} ${esc(t('ex_diag_of'))} ${ts.total} (${p}%)</b>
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
                         ${esc(t('ex_diag_apply').replace('{lv}', recLv ? recLv.title : `L${diag.recommendedLevelNumber}`))}
                       </button>`
                    : `<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ${esc(t('ex_diag_guest_apply').replace('{lv}', recLv ? recLv.title : `L${diag.recommendedLevelNumber}`))}
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         ${esc(t('ex_diag_signin'))}
                       </button>`
                }
                <button type="button" class="btn outline" id="exam-back-hub">${esc(t('ex_back_hub'))}</button>
              </div>
            `;
            resultSlot.prepend(diagCard);

            diagCard.querySelector('#exam-apply-level')?.addEventListener('click', async () => {
              recordLocalPlacementLevelNumber(diag.recommendedLevelNumber);
              await applyRecommendedLevel(diag.recommendedLevelNumber);
              this.activeExam = null;
              const lvTitle = recLv ? recLv.title : `L${diag.recommendedLevelNumber}`;
              await opts.onProfileUpdated();
              if (opts.onPlacementApplied) {
                opts.onPlacementApplied(recLv?.id ?? null, lvTitle);
                return;
              }
              this.flash = `${t('ex_diag_applied')}: ${lvTitle}!`;
              await reloadAll();
            });

            diagCard.querySelector('#exam-guest-apply-level')?.addEventListener('click', async () => {
              recordLocalPlacementLevelNumber(diag.recommendedLevelNumber);
              this.activeExam = null;
              const lvTitle = recLv ? recLv.title : `L${diag.recommendedLevelNumber}`;
              if (opts.onPlacementApplied) {
                opts.onPlacementApplied(recLv?.id ?? null, lvTitle);
                return;
              }
              this.flash = `${t('ex_diag_guest_applied')}: ${lvTitle}!`;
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
                ${esc((passed ? t('ex_passed_banner') : t('ex_failed_banner')).replace('{pct}', String(exam.pass_pct)))}
              </span>
              ${savedRow ? `<span class="small muted">${esc(t('ex_attempt_saved').replace('{n}', String(savedRow.attempt_no)))}</span>` : ''}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${esc(passed ? t('ex_passed_desc') : t('ex_failed_desc'))}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">${esc(t('ex_return_list'))}</button>
          `;
          if (timedOut) {
            audioPlayer.stop();
            resultSlot.innerHTML = '';
          }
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
            handleFinished(
              0,
              [
                {
                  prompt: 'Время экзамена истекло',
                  yours: 'Таймер дошёл до 00:00',
                  expected: 'Завершить ответы до окончания отведённого времени',
                  explanation: null
                }
              ],
              true
            );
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
        const regularExams = exams.filter((e) => e.scope !== 'placement');
        const visibleExams =
          this.scopeFilter === 'all' ? regularExams : regularExams.filter((e) => e.scope === this.scopeFilter);

        const canAuthor = opts.profile?.role === 'admin' || opts.profile?.role === 'teacher';
        const sortedLevels = [...levels].sort((a, b) => a.number - b.number);
        const levelNumById = new Map(sortedLevels.map((lv) => [lv.id, lv.number]));
        const allModules = [...(opts.overview?.modules ?? [])]
          .filter((m) => m.status === 'published')
          .sort((a, b) => {
            const la = levelNumById.get(a.level_id) ?? 99;
            const lb = levelNumById.get(b.level_id) ?? 99;
            return la !== lb ? la - lb : (a.sort ?? a.number) - (b.sort ?? b.number);
          });
        const modById = new Map(allModules.map((m) => [m.id, m]));
        const allChapters = [...(opts.overview?.chapters ?? [])]
          .filter((c) => c.status === 'published')
          .sort((a, b) => {
            const ma = modById.get(a.module_id);
            const mb = modById.get(b.module_id);
            const la = ma ? (levelNumById.get(ma.level_id) ?? 99) : 99;
            const lb = mb ? (levelNumById.get(mb.level_id) ?? 99) : 99;
            if (la !== lb) return la - lb;
            const msA = ma ? (ma.sort ?? ma.number) : 99;
            const msB = mb ? (mb.sort ?? mb.number) : 99;
            if (msA !== msB) return msA - msB;
            return (a.sort ?? a.number) - (b.sort ?? b.number);
          });

        const buildModuleOptions = (lvId: number | null): string => {
          const list = lvId ? allModules.filter((m) => m.level_id === lvId) : allModules;
          return [
            `<option value="">Все модули</option>`,
            ...list.map((m) => {
              const lvNum = levelNumById.get(m.level_id);
              const prefix = !lvId && lvNum !== undefined ? `L${lvNum} · ` : '';
              return `<option value="${m.id}">${esc(prefix + m.title)}</option>`;
            })
          ].join('');
        };

        const buildChapterOptions = (lvId: number | null, modId: number | null): string => {
          const list = allChapters.filter((c) => {
            const m = modById.get(c.module_id);
            if (modId && c.module_id !== modId) return false;
            if (lvId && m?.level_id !== lvId) return false;
            return true;
          });
          return [
            `<option value="">Все главы выбранного уровня/модуля</option>`,
            ...list.map((c) => {
              const m = modById.get(c.module_id);
              const lvNum = m ? levelNumById.get(m.level_id) : undefined;
              const prefix = !lvId && lvNum !== undefined ? `L${lvNum} · ` : '';
              return `<option value="${c.id}">${esc(prefix + c.title)}</option>`;
            })
          ].join('');
        };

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
                <span class="badge ok">${esc(t('ex_ready_badge'))}</span>
                <h3 style="margin:6px 0 2px">${esc(focusedExam.title)}</h3>
                <div class="small muted">${esc(t('ex_ready_desc').replace('{min}', String(focusedExam.time_limit_min)).replace('{pct}', String(focusedExam.pass_pct)))}</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${esc(focusedExam.id)}">${esc(t('ex_start_now'))}</button>
            </div>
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
                      <option value="group_custom" selected>Авторский экзамен преподавателя</option>
                      <option value="chapter">Экзамен после главы</option>
                      <option value="module">Экзамен после модуля</option>
                      <option value="level">Итоговый экзамен уровня</option>
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к уровню</label>
                    <select name="level_id" id="ex-create-level" class="admin-select">
                      <option value="">Любой уровень</option>
                      ${sortedLevels.map((lv) => `<option value="${lv.id}">${esc(lv.title)}</option>`).join('')}
                    </select>
                  </div>
                </div>
                <div class="grid" style="margin-top:0">
                  <div class="field">
                    <label class="small">Привязка к модулю (необязательно)</label>
                    <select name="module_id" id="ex-create-module" class="admin-select">
                      ${buildModuleOptions(null)}
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к главе (необязательно)</label>
                    <select name="chapter_id" id="ex-create-chapter" class="admin-select">
                      ${buildChapterOptions(null, null)}
                    </select>
                  </div>
                </div>
                <div class="field">
                  <label class="small">Название экзамена *</label>
                  <input name="title" required placeholder="Например: Контрольный срез по Модулю 1.1" />
                </div>
                <div class="grid" style="margin-top:0">
                  <div class="field">
                    <label class="small">Кол-во случайных вопросов (до 100)</label>
                    <input name="question_count" id="ex-create-qcount" type="number" min="3" max="100" value="10" required />
                    <div id="ex-pool-hint" class="small muted" style="margin-top:4px">Подсчёт доступных вопросов…</div>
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
                ${
                  teacherGroups.length > 0
                    ? `
                  <div class="field">
                    <label class="small">Кому назначить экзамен</label>
                    <select name="group_id" id="ex-create-group" class="admin-select">
                      <option value="">Всем ученикам (общий экзамен)</option>
                      ${teacherGroups.map((g) => `<option value="${g.id}">${esc(g.name)}</option>`).join('')}
                    </select>
                  </div>
                  <div id="ex-create-students-wrap" style="display:none;margin-bottom:12px;padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--bg)">
                    <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                      <span class="small" id="ex-students-summary" style="font-weight:700">Вся группа (или отметьте конкретных учеников)</span>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" id="ex-students-clear">Вся группа</button>
                        <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" id="ex-students-all">Отметить всех</button>
                      </div>
                    </div>
                    <div id="ex-create-students-list" style="display:grid;gap:6px;max-height:200px;overflow-y:auto"></div>
                    <label class="row small" style="margin-top:10px;padding-top:8px;border-top:1px solid var(--border);cursor:pointer;gap:8px">
                      <input type="checkbox" name="notify_students" checked />
                      <span>Отправить уведомление в колокольчик выбранным ученикам / группе</span>
                    </label>
                  </div>
                `
                    : ''
                }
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
                        <div class="row" style="gap:6px">
                          ${
                            !gate.unlocked
                              ? `<span class="badge lock-badge">${ICON_LOCK} <span>${esc(t('home_in_order'))}</span></span>`
                              : isPassed
                                ? `<span class="badge ok">${esc(t('ex_passed_badge'))}${bestScore > 0 ? ` · ${bestScore}%` : ''}</span>`
                                : myAtts.length > 0
                                  ? `<span class="badge warn">${esc(t('ex_best_badge'))}: ${bestScore}%</span>`
                                  : ''
                          }
                          ${
                            canAuthor && ex.scope === 'group_custom'
                              ? `<button type="button" class="btn outline sm" style="padding:2px 8px" title="Удалить авторский экзамен" data-del-exam="${esc(ex.id)}" data-del-exam-title="${esc(ex.title)}">🗑</button>`
                              : ''
                          }
                        </div>
                      </div>
                      <h3 style="margin:10px 0 6px">${esc(ex.title)}</h3>
                      ${
                        canAuthor && ex.group_id
                          ? `<div class="small muted" style="margin:0 0 6px">👥 ${esc(
                              teacherGroups.find((g) => g.id === ex.group_id)?.name || 'Учебная группа'
                            )}${
                              ex.student_ids && ex.student_ids.length > 0
                                ? ` · лично для ${ex.student_ids.length} уч.`
                                : ' · вся группа'
                            }</div>`
                          : ''
                      }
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
                            <td><b>${esc(exObj?.title || t('ex_default_name'))}</b></td>
                            <td>#${att.attempt_no}</td>
                            <td><b>${att.score_pct ?? 0}%</b></td>
                            <td>
                              ${
                                exObj?.scope === 'placement'
                                  ? `<span class="badge ok">${esc(t('ex_rec_badge'))}: ${esc(recLvObj?.code || `L${minLvNum}`)}</span>`
                                  : att.passed
                                  ? `<span class="badge ok">${esc(t('ex_status_passed'))}</span>`
                                  : `<span class="badge danger-badge">${esc(t('ex_status_failed'))}</span>`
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

        const exLvSel = container.querySelector<HTMLSelectElement>('#ex-create-level');
        const exModSel = container.querySelector<HTMLSelectElement>('#ex-create-module');
        const exChSel = container.querySelector<HTMLSelectElement>('#ex-create-chapter');
        const exQInput = container.querySelector<HTMLInputElement>('#ex-create-qcount');
        const exPoolHint = container.querySelector<HTMLElement>('#ex-pool-hint');

        const refreshPoolHint = async (): Promise<void> => {
          if (!exPoolHint || !exQInput) return;
          const lvId = Number(exLvSel?.value || 0) || null;
          const modId = Number(exModSel?.value || 0) || null;
          const chId = Number(exChSel?.value || 0) || null;
          exPoolHint.textContent = 'Подсчёт доступных вопросов…';
          try {
            const available = await countExamPoolQuestions(lvId, modId, chId);
            const maxAllowed = Math.max(3, Math.min(100, available));
            exQInput.max = String(maxAllowed);
            if (available > 0 && Number(exQInput.value) > maxAllowed) {
              exQInput.value = String(maxAllowed);
            }
            if (available === 0) {
              exPoolHint.innerHTML = `<span style="color:var(--danger)">В выбранной области пока нет опубликованных вопросов.</span>`;
            } else if (available >= 100) {
              exPoolHint.innerHTML = `Доступно вопросов: <b style="color:var(--ok)">${available}</b> (можно задать до 100)`;
            } else {
              exPoolHint.innerHTML = `Доступно вопросов: <b style="color:var(--brand)">${available}</b> (максимум здесь: ${available})`;
            }
          } catch {
            exPoolHint.textContent = 'Можно задать от 3 до 100 вопросов.';
          }
        };

        if (canAuthor) void refreshPoolHint();

        exLvSel?.addEventListener('change', () => {
          const lvId = Number(exLvSel.value) || null;
          if (exModSel) exModSel.innerHTML = buildModuleOptions(lvId);
          if (exChSel) exChSel.innerHTML = buildChapterOptions(lvId, null);
          void refreshPoolHint();
        });

        exModSel?.addEventListener('change', () => {
          const lvId = Number(exLvSel?.value || 0) || null;
          const modId = Number(exModSel.value) || null;
          if (exChSel) exChSel.innerHTML = buildChapterOptions(lvId, modId);
          void refreshPoolHint();
        });

        exChSel?.addEventListener('change', () => {
          void refreshPoolHint();
        });

        const exGroupSel = container.querySelector<HTMLSelectElement>('#ex-create-group');
        const exStudentsWrap = container.querySelector<HTMLElement>('#ex-create-students-wrap');
        const exStudentsList = container.querySelector<HTMLElement>('#ex-create-students-list');
        const exStudentsSummary = container.querySelector<HTMLElement>('#ex-students-summary');
        const selectedStudentIds = new Set<string>();

        const updateStudentsSummary = (): void => {
          if (!exStudentsSummary) return;
          if (selectedStudentIds.size === 0) {
            exStudentsSummary.textContent = 'Вся группа (или отметьте конкретных 1, 2, 3… учеников)';
            exStudentsSummary.style.color = 'var(--ink)';
          } else {
            exStudentsSummary.textContent = `✓ Назначено лично выбранным ученикам: ${selectedStudentIds.size} чел.`;
            exStudentsSummary.style.color = 'var(--brand)';
          }
        };

        exGroupSel?.addEventListener('change', async () => {
          const gid = exGroupSel.value;
          selectedStudentIds.clear();
          updateStudentsSummary();
          if (!gid) {
            if (exStudentsWrap) exStudentsWrap.style.display = 'none';
            if (exStudentsList) exStudentsList.innerHTML = '';
            return;
          }
          if (exStudentsWrap) exStudentsWrap.style.display = '';
          if (exStudentsList) exStudentsList.innerHTML = `<span class="small muted">Загрузка списка учеников…</span>`;
          try {
            const roster = await fetchGroupGradebook(gid);
            if (!exStudentsList) return;
            if (!roster.length) {
              exStudentsList.innerHTML = `<span class="small muted">В этой группе пока нет учеников.</span>`;
              return;
            }
            exStudentsList.innerHTML = roster
              .map(
                (st) => `
                  <label class="row small" style="gap:8px;cursor:pointer">
                    <input type="checkbox" class="ex-student-cb" value="${esc(st.student_id)}" style="width:16px;height:16px;accent-color:var(--brand)" />
                    <span><b>${esc(st.full_name || 'Ученик')}</b> <span class="muted">(${esc(st.level_title || 'L0')})</span></span>
                  </label>
                `
              )
              .join('');
            exStudentsList.querySelectorAll<HTMLInputElement>('.ex-student-cb').forEach((cb) => {
              cb.addEventListener('change', () => {
                if (cb.checked) selectedStudentIds.add(cb.value);
                else selectedStudentIds.delete(cb.value);
                updateStudentsSummary();
              });
            });
          } catch (err) {
            if (exStudentsList) {
              exStudentsList.innerHTML = `<span class="small" style="color:var(--danger)">Не удалось загрузить учеников: ${esc(
                (err as Error).message
              )}</span>`;
            }
          }
        });

        container.querySelector('#ex-students-clear')?.addEventListener('click', () => {
          selectedStudentIds.clear();
          exStudentsList?.querySelectorAll<HTMLInputElement>('.ex-student-cb').forEach((cb) => {
            cb.checked = false;
          });
          updateStudentsSummary();
        });

        container.querySelector('#ex-students-all')?.addEventListener('click', () => {
          exStudentsList?.querySelectorAll<HTMLInputElement>('.ex-student-cb').forEach((cb) => {
            cb.checked = true;
            selectedStudentIds.add(cb.value);
          });
          updateStudentsSummary();
        });

        container.querySelectorAll<HTMLElement>('[data-del-exam]').forEach((btn) => {
          btn.addEventListener('click', async () => {
            const eid = btn.dataset.delExam || '';
            const etitle = btn.dataset.delExamTitle || 'экзамен';
            if (!eid) return;
            if (!window.confirm(`Удалить авторский экзамен «${etitle}»?`)) return;
            try {
              await deleteCustomExam(eid);
              this.flash = `Экзамен «${etitle}» удалён.`;
              await reloadAll();
            } catch (err) {
              this.flash = `Ошибка удаления экзамена: ${(err as Error).message}`;
              drawHub();
            }
          });
        });

        container.querySelector<HTMLFormElement>('#form-create-exam')?.addEventListener('submit', async (ev) => {
          ev.preventDefault();
          const fd = new FormData(ev.currentTarget as HTMLFormElement);
          try {
            const chId = fd.get('chapter_id') ? Number(fd.get('chapter_id')) : null;
            let modId: number | null = fd.get('module_id') ? Number(fd.get('module_id')) : null;
            let lvId: number | null = fd.get('level_id') ? Number(fd.get('level_id')) : null;
            if (chId && opts.overview) {
              const chObj = opts.overview.chapters.find((c) => c.id === chId);
              if (chObj) modId = chObj.module_id;
            }
            if (modId && !lvId && opts.overview) {
              const modObj = opts.overview.modules.find((m) => m.id === modId);
              if (modObj) lvId = modObj.level_id;
            }
            const examTitle = String(fd.get('title') || '').trim();
            const groupId = String(fd.get('group_id') || '').trim() || null;
            const studentIds = groupId && selectedStudentIds.size > 0 ? [...selectedStudentIds] : null;
            const notifyStudents = fd.get('notify_students') !== null;

            await createCustomExam({
              scope: String(fd.get('scope') || 'group_custom') as ExamScope,
              title: examTitle,
              level_id: lvId,
              module_id: modId,
              chapter_id: chId,
              group_id: groupId,
              student_ids: studentIds,
              question_count: Number(fd.get('question_count') || 10),
              time_limit_min: Number(fd.get('time_limit_min') || 15),
              pass_pct: Number(fd.get('pass_pct') || 80),
              status: 'published',
              created_by: opts.studentId
            });

            if (groupId && notifyStudents) {
              try {
                if (studentIds && studentIds.length > 0) {
                  for (const sid of studentIds) {
                    await sendTeacherAnnouncement({
                      title: `Назначен экзамен: ${examTitle}`,
                      body: `Преподаватель назначил вам экзамен «${examTitle}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,
                      audience: 'student',
                      audienceRef: sid
                    });
                  }
                } else {
                  await sendTeacherAnnouncement({
                    title: `Новый экзамен: ${examTitle}`,
                    body: `Преподаватель открыл экзамен «${examTitle}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,
                    audience: 'group',
                    audienceRef: groupId
                  });
                }
              } catch {
                // ignore notification failure so exam creation still succeeds
              }
            }
            this.flash =
              studentIds && studentIds.length > 0
                ? `✓ Экзамен назначен лично выбранным ученикам (${studentIds.length} чел.)!`
                : groupId
                  ? '✓ Экзамен опубликован для выбранной группы!'
                  : '✓ Новый экзамен создан и опубликован!';
            await reloadAll();
          } catch (err) {
            this.flash = `Ошибка создания экзамена: ${(err as Error).message}`;
            drawHub();
          }
        });
      };

      // Синхронизируем локальный кеш при входе
      void sb;
      if (opts.autoStartPlacement) {
        opts.onClearAutoStartPlacement?.();
        const placementExam = exams.find((e) => e.scope === 'placement' && e.status === 'published');
        if (placementExam) {
          await startExamSession(placementExam);
          return;
        }
      }
      drawHub();
    } catch (err) {
      container.innerHTML = `<div class="card"><p style="color:var(--danger)">${esc(t('ex_load_err'))}: ${esc(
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
