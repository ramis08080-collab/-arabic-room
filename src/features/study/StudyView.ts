import { type CurriculumOverview } from '../../core/api';
import { toArabicDigits } from '../../core/arabic';
import { uiText } from '../../core/i18n';
import { LESSON_PASS_PCT, type ProgressionState } from '../../core/progression';
import type { Lesson, Profile } from '../../domain/types';
import { esc } from '../../ui/helpers';
import { ICON_CHECK_SM, ICON_LOCK } from '../../ui/navIcons';
import { settingsManager } from '../settings/SettingsManager';

export interface StudyViewOptions {
  overview: CurriculumOverview | null;
  profile: Profile | null;
  progression: ProgressionState | null;
  selectedLevelId: number | null;
  activeModuleId: number | null;
  flash: string | null;
  onSelectLevel: (levelId: number) => void;
  onSelectModule: (moduleId: number | null) => void;
  onOpenLesson: (lesson: Lesson) => void;
  onPracticeChapterWords?: (chapterTitle: string, targetWordIds: number[], allChapterWordIds: number[]) => void;
  onOpenExam?: (examId: string) => void;
}

export function renderStudyView(slot: HTMLElement, opts: StudyViewOptions): void {
  const lg = settingsManager.prefs.lang;
  const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
  const ov = opts.overview;
  const prog = opts.progression;
  const lessons = ov?.lessons ?? [];
  const chapters = ov?.chapters ?? [];
  const modules = ov?.modules ?? [];
  const levels = ov?.levels ?? [];

  let currentLevelId = opts.selectedLevelId;
  if (currentLevelId === null || !levels.some((lv) => lv.id === currentLevelId)) {
    const profileLv =
      opts.profile?.current_level_id
        ? levels.find(
            (lv) => lv.id === opts.profile?.current_level_id && (!prog || prog.unlockedLevelIds.has(lv.id))
          )
        : undefined;
    const firstUnlockedWithMods = levels.find(
      (lv) => modules.some((m) => m.level_id === lv.id) && (!prog || prog.unlockedLevelIds.has(lv.id))
    );
    const firstWithMods = levels.find((lv) => modules.some((m) => m.level_id === lv.id));
    currentLevelId = (profileLv ?? firstUnlockedWithMods ?? firstWithMods ?? levels[0])?.id ?? null;
  }

  // Экран выбранного модуля (Главы, уроки и рубежи Варианта 2)
  const activeMod = opts.activeModuleId !== null ? modules.find((m) => m.id === opts.activeModuleId) : undefined;
  const activeModGate = activeMod ? prog?.modules.get(activeMod.id) : undefined;

  if (activeMod && (!activeModGate || activeModGate.unlocked)) {
    const parentLv = levels.find((lv) => lv.id === activeMod.level_id);
    const modChaps = chapters.filter((c) => c.module_id === activeMod.id);
    const modLessons = modChaps.flatMap((ch) => lessons.filter((l) => l.chapter_id === ch.id));
    const doneCount = modLessons.filter((l) => Boolean(prog?.lessons.get(l.id)?.passed)).length;
    const pct = modLessons.length > 0 ? Math.round((doneCount / modLessons.length) * 100) : 0;
    const objectives = Array.isArray(activeMod.objectives) ? activeMod.objectives : [];

    slot.innerHTML = `
      ${opts.flash ? `<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${esc(opts.flash)}</div>` : ''}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">${esc(t('study_all_modules'))}</button>
        <div class="row" style="gap:8px">
          ${parentLv ? `<span class="badge">${esc(parentLv.code)} · ${esc(parentLv.title)}</span>` : ''}
          <span class="badge ok">${esc(t('study_credited'))}: ${doneCount}/${modLessons.length} (${pct}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${esc(activeMod.title)}</h1>
        ${activeMod.title_ar ? `<div class="ar" style="font-size:24px;color:var(--brand)">${esc(activeMod.title_ar)}</div>` : ''}
        ${activeMod.description ? `<p class="small muted" style="margin:8px 0 0">${esc(activeMod.description)}</p>` : ''}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${pct}%"></div>
        </div>
        ${
          objectives.length > 0 && lg === 'ru'
            ? `
          <details class="mod-objectives">
            <summary class="small">${esc(t('study_objectives'))} (${objectives.length})</summary>
            <ul>
              ${objectives.map((obj) => `<li class="small muted">${esc(String(obj))}</li>`).join('')}
            </ul>
          </details>
        `
            : ''
        }
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${modChaps
          .map((ch) => {
            const chGate = prog?.chapters.get(ch.id);
            const chUnlocked = !chGate || chGate.unlocked;
            const chLessons = lessons.filter((l) => l.chapter_id === ch.id);
            const chDone = chLessons.filter((l) => Boolean(prog?.lessons.get(l.id)?.passed)).length;

            return `
              <section class="card chapter-group-card ${chUnlocked ? '' : 'is-locked'}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${esc(ch.title)}</div>
                      ${
                        !chUnlocked
                          ? `<span class="badge lock-badge">${ICON_LOCK} <span>${esc(t('home_in_order'))}</span></span>`
                          : chGate?.completed
                            ? `<span class="badge ok">${ICON_CHECK_SM} <span>${esc(t('study_chapter_done'))}</span></span>`
                            : ''
                      }
                    </div>
                    ${ch.theme ? `<div class="small muted">${esc(ch.theme)}</div>` : ''}
                  </div>
                  <span class="badge ${chDone === chLessons.length && chLessons.length > 0 ? 'ok' : ''}">
                    ${chDone}/${chLessons.length} ${esc(t('home_unit_les'))}
                  </span>
                </div>

                ${
                  !chUnlocked && chGate?.lockReason
                    ? `<div class="gate-lock-note">${ICON_LOCK} <span>${esc(chGate.lockReason)}</span></div>`
                    : ''
                }

                <div class="list-stack" style="margin-top:10px">
                  ${chLessons
                    .map((les) => {
                      const lg = prog?.lessons.get(les.id);
                      const lesUnlocked = !lg || lg.unlocked;
                      const typeBadge =
                        les.lesson_type === 'alphabet'
                          ? t('study_lesson_alphabet')
                          : les.lesson_type === 'reading'
                            ? t('study_lesson_reading')
                            : t('study_lesson_dialog');
                      return `
                        <button
                          type="button"
                          class="lesson-row-btn ${lesUnlocked ? '' : 'is-locked'}"
                          data-study-lesson="${les.id}"
                          ${lesUnlocked ? '' : 'disabled'}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${esc(typeBadge)}</span>
                              <span class="small muted">~${les.estimated_min} ${esc(t('study_min'))}</span>
                              ${
                                lg && lg.bestScore > 0
                                  ? lg.golden
                                    ? `<span class="badge ok">${esc(t('study_golden'))} · ${lg.bestScore}%</span>`
                                    : lg.passed
                                      ? `<span class="badge ok">${esc(t('study_passed'))} · ${lg.bestScore}%</span>`
                                      : `<span class="badge warn">${lg.bestScore}% (≥ ${LESSON_PASS_PCT}%)</span>`
                                  : !lesUnlocked
                                    ? `<span class="badge lock-badge">${ICON_LOCK} <span>${esc(t('home_locked'))}</span></span>`
                                    : ''
                              }
                            </div>
                            <div class="lesson-row-title">${esc(les.title)}</div>
                            ${les.title_ar ? `<div class="ar small muted lesson-row-ar">${esc(les.title_ar)}</div>` : ''}
                            ${
                              !lesUnlocked && chUnlocked && lg?.lockReason
                                ? `<div class="small muted" style="margin-top:3px">${esc(lg.lockReason)}</div>`
                                : ''
                            }
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${lesUnlocked ? '→' : ICON_LOCK}</span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>

                ${
                  chUnlocked && chGate
                    ? `
                  <div class="chapter-gate-box">
                    <div class="chapter-gate-title">${esc(t('study_chapter_gate'))}</div>
                    <div class="chapter-gate-steps">
                      <div class="gate-step-chip ${chGate.lessonsOk ? 'done' : ''}">
                        <span>${chGate.lessonsOk ? '✓' : '1.'} ${esc(t('gate_ch_lessons'))} (≥ ${LESSON_PASS_PCT}%): <b>${chGate.lessonsPassed}/${chGate.lessonsTotal}</b></span>
                      </div>
                      <div class="gate-step-chip ${chGate.wordsOk ? 'done' : ''}">
                        <span>${chGate.wordsOk ? '✓' : '2.'} ${esc(t('gate_ch_words'))} (≥ 70%): <b>${chGate.wordsPracticed}/${chGate.wordsTotal}</b> (${chGate.wordsPct}%)</span>
                      </div>
                      ${
                        chGate.chapterExamId
                          ? `<div class="gate-step-chip ${chGate.examPassed ? 'done' : ''}">
                               <span>${chGate.examPassed ? '✓' : '3.'} ${esc(t('gate_ch_exam'))} (≥ 80%): <b>${esc(
                                 chGate.examPassed ? t('gate_exam_passed') : chGate.examReady ? t('gate_exam_open') : t('home_in_order')
                               )}</b></span>
                             </div>`
                          : ''
                      }
                    </div>
                    <div class="row" style="margin-top:10px;gap:8px">
                      ${
                        chGate.wordsTotal > 0 && opts.onPracticeChapterWords
                          ? `<button
                               type="button"
                               class="btn ${!chGate.wordsOk && chGate.lessonsOk ? '' : 'outline'} sm"
                               data-practice-chapter="${ch.id}"
                             >
                               ${esc(
                                 chGate.wordsOk
                                   ? t('study_repeat_ch_words')
                                   : `${t('study_practice_ch_words')} (${t('gate_need_more').replace('{n}', String(Math.max(1, chGate.wordsRequired - chGate.wordsPracticed)))})`
                               )}
                             </button>`
                          : ''
                      }
                      ${
                        chGate.chapterExamId && opts.onOpenExam
                          ? chGate.examReady
                            ? `<button
                                 type="button"
                                 class="btn ${chGate.examPassed ? 'outline' : 'gold'} sm"
                                 data-open-exam="${esc(chGate.chapterExamId)}"
                               >
                                 ${esc(chGate.examPassed ? t('study_retake_ch_exam') : t('study_take_ch_exam'))}
                               </button>`
                            : `<span class="small muted">${esc(t('gate_ch_exam_hint'))}</span>`
                          : ''
                      }
                    </div>
                  </div>
                `
                    : ''
                }
              </section>
            `;
          })
          .join('')}
      </div>

      ${
        activeModGate?.moduleExamId && opts.onOpenExam
          ? `
        <section class="card module-exam-gate-card" style="margin-top:16px">
          <div class="row" style="justify-content:space-between;gap:12px">
            <div>
              <span class="badge ${activeModGate.examPassed ? 'ok' : activeModGate.examReady ? 'warn' : 'lock-badge'}">
                ${
                  activeModGate.examPassed
                    ? '✓ Итоговый рубеж модуля пройден'
                    : activeModGate.examReady
                      ? 'Рубеж модуля открыт'
                      : 'Итоговый рубеж модуля'
                }
              </span>
              <h3 style="margin:8px 0 4px">${esc(activeModGate.moduleExamTitle || 'Итоговый экзамен модуля')}</h3>
              <p class="small muted" style="margin:0">
                ${
                  activeModGate.examPassed
                    ? 'Экзамен модуля успешно сдан (80%+). Следующий модуль программы разблокирован!'
                    : activeModGate.examReady
                      ? 'Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.'
                      : `Завершите все главы модуля (${activeModGate.chaptersCompleted} из ${activeModGate.chaptersTotal}), чтобы получить допуск к итоговому экзамену модуля.`
                }
              </p>
            </div>
            ${
              activeModGate.examReady
                ? `<button type="button" class="btn ${activeModGate.examPassed ? 'outline' : 'gold'} sm" data-open-exam="${esc(
                    activeModGate.moduleExamId
                  )}">
                     ${activeModGate.examPassed ? 'Пройти ещё раз' : 'Сдать экзамен модуля →'}
                   </button>`
                : ''
            }
          </div>
        </section>
      `
          : ''
      }
    `;

    slot.querySelector('#study-back-to-modules')?.addEventListener('click', () => {
      opts.onSelectModule(null);
      window.scrollTo(0, 0);
    });

    slot.querySelectorAll<HTMLElement>('[data-study-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.studyLesson);
        const lg = prog?.lessons.get(id);
        if (lg && !lg.unlocked) return;
        const found = lessons.find((l) => l.id === id);
        if (found) opts.onOpenLesson(found);
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-practice-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chId = Number(btn.dataset.practiceChapter);
        const ch = modChaps.find((c) => c.id === chId);
        const cg = prog?.chapters.get(chId);
        if (!ch || !cg || !opts.onPracticeChapterWords) return;
        const target = cg.unpracticedWordIds.length > 0 ? cg.unpracticedWordIds : cg.wordIds;
        opts.onPracticeChapterWords(ch.title, target, cg.wordIds);
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-open-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.openExam;
        if (exId && opts.onOpenExam) opts.onOpenExam(exId);
      });
    });
    return;
  }

  // Экран выбора уровня и карточек модулей
  const activeLevel = levels.find((lv) => lv.id === currentLevelId) ?? levels[0];
  const activeLevelGate = activeLevel ? prog?.levels.get(activeLevel.id) : undefined;
  const lvMods = activeLevel ? modules.filter((m) => m.level_id === activeLevel.id) : [];
  const lvLessons = lvMods.flatMap((m) =>
    chapters.filter((c) => c.module_id === m.id).flatMap((c) => lessons.filter((l) => l.chapter_id === c.id))
  );

  slot.innerHTML = `
    ${opts.flash ? `<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${esc(opts.flash)}</div>` : ''}

    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">${esc(t('study_title'))}</h1>
        <p class="small muted" style="margin:0">${esc(t('study_sub'))}</p>
      </div>
    </div>

    ${
      levels.length > 1
        ? `
      <div class="level-switcher-wrap" style="margin-top:12px">
        <div class="level-pills" role="tablist" aria-label="Уровни программы">
          ${levels
            .map((lv) => {
              const mCount = modules.filter((m) => m.level_id === lv.id).length;
              const isSelected = activeLevel?.id === lv.id;
              const lvGate = prog?.levels.get(lv.id);
              const lvUnlocked = !lvGate || lvGate.unlocked;
              const isReady = lv.status === 'published' && mCount > 0;
              return `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${isSelected}"
                  class="level-pill ${isSelected ? 'active' : ''} ${isReady ? '' : 'soon'}"
                  data-study-level="${lv.id}"
                >
                  <span class="level-pill-code">${!lvUnlocked ? `${ICON_LOCK} ` : ''}${esc(lv.code)}</span>
                  <span class="level-pill-name">${esc(lv.title.replace(/^Уровень\s*\d+\s*·\s*/i, ''))}</span>
                  ${isReady ? `<span class="level-pill-cnt">${mCount} мод.</span>` : `<span class="level-pill-cnt">Скоро</span>`}
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `
        : ''
    }

    ${
      activeLevel
        ? `
      <div class="active-level-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ${activeLevel.status === 'published' && lvMods.length > 0 ? 'ok' : ''}">
              ${activeLevel.cefr_hint ? esc(activeLevel.cefr_hint) + ' · ' : ''}${
                activeLevel.status === 'published' && lvMods.length > 0 ? `${lvLessons.length} ${esc(t('study_lessons_in_prog'))}` : '…'
              }
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${toArabicDigits(activeLevel.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${esc(activeLevel.title)}</h2>
          ${activeLevel.description ? `<p class="small muted" style="margin:4px 0 0">${esc(activeLevel.description)}</p>` : ''}
        </div>
      </div>

      ${
        activeLevelGate && !activeLevelGate.unlocked && activeLevelGate.lockReason
          ? `<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${ICON_LOCK} <span>${esc(
              activeLevelGate.lockReason
            )}</span></div></div>`
          : ''
      }

      ${
        lvMods.length > 0
          ? `
        <div class="modules-grid">
          ${lvMods
            .map((mod) => {
              const modGate = prog?.modules.get(mod.id);
              const modUnlocked = !modGate || modGate.unlocked;
              const modChaps = chapters.filter((c) => c.module_id === mod.id);
              const modLessons = modChaps.flatMap((ch) => lessons.filter((l) => l.chapter_id === ch.id));
              const doneCount = modLessons.filter((l) => Boolean(prog?.lessons.get(l.id)?.passed)).length;
              const goldenCount = modLessons.filter((l) => Boolean(prog?.lessons.get(l.id)?.golden)).length;
              const pct = modLessons.length > 0 ? Math.round((doneCount / modLessons.length) * 100) : 0;

              return `
                <button
                  type="button"
                  class="card module-card ${modUnlocked ? '' : 'is-locked'}"
                  data-study-module="${mod.id}"
                  ${modUnlocked ? '' : 'disabled'}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${modChaps.length} ${esc(t('home_unit_ch'))} · ${modLessons.length} ${esc(t('home_unit_les'))}</span>
                    ${
                      !modUnlocked
                        ? `<span class="badge lock-badge">${ICON_LOCK} <span>${esc(t('home_in_order'))}</span></span>`
                        : modGate?.completed
                          ? `<span class="badge ok">${ICON_CHECK_SM} <span>${esc(t('home_completed'))}</span></span>`
                          : goldenCount > 0
                            ? `<span class="badge ok">${esc(t('study_golden'))}: ${goldenCount}</span>`
                            : doneCount > 0
                              ? `<span class="badge ok">${pct}%</span>`
                              : `<span class="small muted">${esc(t('study_module_word'))} ${mod.number}</span>`
                    }
                  </div>
                  <div class="module-card-title">${esc(mod.title)}</div>
                  ${mod.title_ar ? `<div class="ar module-card-ar">${esc(mod.title_ar)}</div>` : ''}
                  ${mod.description ? `<p class="small muted module-card-desc">${esc(mod.description)}</p>` : ''}

                  <div class="module-card-footer">
                    ${
                      !modUnlocked && modGate?.lockReason
                        ? `<div class="gate-lock-note" style="margin:0 0 8px">${ICON_LOCK} <span>${esc(modGate.lockReason)}</span></div>`
                        : ''
                    }
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${pct}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">${esc(t('home_passed_of'))}: <b>${doneCount}</b> / ${modLessons.length}</span>
                      <span class="module-card-cta">${esc(modUnlocked ? t('study_open_lessons') : t('home_locked'))}</span>
                    </div>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          activeLevelGate?.levelExamId && opts.onOpenExam
            ? `
          <section class="card module-exam-gate-card" style="margin-top:16px">
            <div class="row" style="justify-content:space-between;gap:12px">
              <div>
                <span class="badge ${activeLevelGate.examPassed ? 'ok' : activeLevelGate.examReady ? 'warn' : 'lock-badge'}">
                  ${esc(
                    activeLevelGate.examPassed
                      ? t('gate_level_exam_done')
                      : activeLevelGate.examReady
                        ? t('gate_level_exam_open')
                        : t('gate_level_exam_badge')
                  )}
                </span>
                <h3 style="margin:8px 0 4px">${esc(activeLevelGate.levelExamTitle || t('ex_scope_level'))}</h3>
                <p class="small muted" style="margin:0">
                  ${esc(
                    activeLevelGate.examPassed
                      ? t('gate_level_exam_done')
                      : activeLevelGate.examReady
                        ? t('gate_level_exam_open')
                        : t('gate_complete_mods')
                            .replace('{done}', String(activeLevelGate.modulesCompleted))
                            .replace('{tot}', String(activeLevelGate.modulesTotal))
                  )}
                </p>
              </div>
              ${
                activeLevelGate.examReady
                  ? `<button type="button" class="btn ${activeLevelGate.examPassed ? 'outline' : 'gold'} sm" data-open-level-exam="${esc(
                      activeLevelGate.levelExamId
                    )}">
                       ${activeLevelGate.examPassed ? 'Пройти ещё раз' : 'Сдать выпускной экзамен →'}
                     </button>`
                  : ''
              }
            </div>
          </section>
        `
            : ''
        }
      `
          : `
        <div class="card" style="margin-top:12px">
          <p class="muted" style="margin:0">
            Модули для <b>${esc(activeLevel.title)}</b> готовятся к публикации по утверждённой методической программе.
          </p>
        </div>
      `
      }
    `
        : ''
    }
  `;

  slot.querySelectorAll<HTMLElement>('[data-study-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      opts.onSelectLevel(Number(btn.dataset.studyLevel));
    });
  });

  slot.querySelectorAll<HTMLElement>('[data-study-module]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modId = Number(btn.dataset.studyModule);
      const mg = prog?.modules.get(modId);
      if (mg && !mg.unlocked) return;
      opts.onSelectModule(modId);
      window.scrollTo(0, 0);
    });
  });

  slot.querySelector('[data-open-level-exam]')?.addEventListener('click', (ev) => {
    const exId = (ev.currentTarget as HTMLElement).dataset.openLevelExam;
    if (exId && opts.onOpenExam) opts.onOpenExam(exId);
  });
}
