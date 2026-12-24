import { getLocalLessonProgressMap, type CurriculumOverview } from '../../core/api';
import { toArabicDigits } from '../../core/arabic';
import { uiText } from '../../core/i18n';
import { getOfflineKv, isBrowserOnline, saveOfflineKv } from '../../core/offlineManager';
import { LESSON_PASS_PCT, type ProgressionState } from '../../core/progression';
import { sb } from '../../core/supabase';
import type { Lesson, Profile } from '../../domain/types';
import { esc } from '../../ui/helpers';
import { ICON_CHECK_SM, ICON_LOCK } from '../../ui/navIcons';
import { settingsManager } from '../settings/SettingsManager';
import { getLocalTodayIso, isWordLearned } from '../srs/srsApi';
import { mountGroupLeaderboardCard } from './GroupLeaderboardCard';

const LAST_LESSON_STORAGE_KEY = 'ar_last_lesson_id';
const PLACEMENT_DONE_STORAGE_KEY = 'ar_placement_done';

export function rememberLastOpenedLesson(lessonId: number): void {
  try {
    localStorage.setItem(LAST_LESSON_STORAGE_KEY, String(lessonId));
  } catch {
    // ignore storage errors
  }
}

export function getLastOpenedLessonId(): number | null {
  try {
    const raw = localStorage.getItem(LAST_LESSON_STORAGE_KEY);
    const num = raw ? Number(raw) : NaN;
    return Number.isFinite(num) && num > 0 ? num : null;
  } catch {
    return null;
  }
}

export interface HomeViewOptions {
  userId: string | null;
  profile: Profile | null;
  overview: CurriculumOverview | null;
  progression?: ProgressionState | null;
  flash: string | null;
  onOpenLesson: (lesson: Lesson) => void;
  onOpenModuleInStudy: (levelId: number, moduleId: number) => void;
  onOpenStudyAll: () => void;
  onOpenDailyNorm: () => void;
  onOpenPlacement: () => void;
  onOpenExams: () => void;
  onOpenExamId?: (examId: string) => void;
  onPracticeChapterWords?: (chapterTitle: string, targetWordIds: number[], allChapterWordIds: number[]) => void;
  onOpenLive: () => void;
  onOpenTeacher?: () => void;
  onOpenAdmin?: () => void;
}

export async function mountHomeView(slot: HTMLElement, opts: HomeViewOptions): Promise<void> {
  const ov = opts.overview;
  const levels = ov?.levels ?? [];
  const modules = ov?.modules ?? [];
  const chapters = ov?.chapters ?? [];
  const lessons = (ov?.lessons ?? []).filter((l) => l.status === 'published');
  const activeLessonIds = new Set<number>(lessons.map((l) => l.id));
  const p = opts.profile;

  const localProg = getLocalLessonProgressMap();
  const completedIds = new Set<number>();
  const goldenIds = new Set<number>();

  for (const [lidStr, rec] of Object.entries(localProg)) {
    const lid = Number(lidStr);
    if (!activeLessonIds.has(lid)) continue;
    if (rec.best_score >= LESSON_PASS_PCT) completedIds.add(lid);
    if (rec.golden) goldenIds.add(lid);
  }

  let learnedWords = 0;
  let passedExams = 0;
  let normDoneToday = false;

  if (opts.userId) {
    const todayIso = getLocalTodayIso(p?.tz || 'Europe/Moscow');
    const homeCacheKey = `home_stats:${opts.userId}`;
    type HomeSnap = {
      completedIds: number[];
      goldenIds: number[];
      learnedWords: number;
      passedExams: number;
      normDoneToday: boolean;
      dayIso: string;
    };

    const applyHomeSnap = (snap: HomeSnap | null) => {
      if (!snap) return;
      for (const lid of snap.completedIds) if (activeLessonIds.has(lid)) completedIds.add(lid);
      for (const lid of snap.goldenIds) if (activeLessonIds.has(lid)) goldenIds.add(lid);
      learnedWords = snap.learnedWords;
      passedExams = snap.passedExams;
      normDoneToday = snap.dayIso === todayIso ? snap.normDoneToday : false;
    };

    if (!isBrowserOnline()) {
      applyHomeSnap(await getOfflineKv<HomeSnap>(homeCacheKey));
    } else {
      try {
        const [lpRes, wpRes, exRes, dayRes] = await Promise.all([
          sb.from('lesson_progress').select('lesson_id, best_score, golden, completed_at').eq('student_id', opts.userId),
          sb.from('word_progress').select('stage, known').eq('student_id', opts.userId),
          sb.from('exam_attempts').select('passed, exams(scope)').eq('student_id', opts.userId),
          sb.from('daily_log').select('completed_at').eq('student_id', opts.userId).eq('day', todayIso).maybeSingle()
        ]);

        for (const row of (lpRes.data ?? []) as Array<{
          lesson_id: number;
          best_score: number;
          golden: boolean;
          completed_at: string | null;
        }>) {
          if (!activeLessonIds.has(row.lesson_id)) continue;
          if (row.best_score >= LESSON_PASS_PCT || row.completed_at) completedIds.add(row.lesson_id);
          if (row.golden) goldenIds.add(row.lesson_id);
        }

        const wpRows = (wpRes.data ?? []) as Array<{ stage: number; known: boolean }>;
        learnedWords = wpRows.filter((w) => isWordLearned(w as never)).length;

        const attRows = (exRes.data ?? []) as Array<{ passed: boolean | null; exams: { scope?: string } | null }>;
        passedExams = attRows.filter((a) => a.passed && a.exams?.scope !== 'placement').length;

        normDoneToday = Boolean((dayRes.data as { completed_at?: string | null } | null)?.completed_at);

        void saveOfflineKv<HomeSnap>(homeCacheKey, {
          completedIds: [...completedIds],
          goldenIds: [...goldenIds],
          learnedWords,
          passedExams,
          normDoneToday,
          dayIso: todayIso
        });
      } catch {
        applyHomeSnap(await getOfflineKv<HomeSnap>(homeCacheKey));
      }
    }
  }

  const prog = opts.progression ?? null;
  const isLessonOpen = (lid: number): boolean => !prog || prog.unlockedLessonIds.has(lid);

  // Определяем текущий уровень ученика
  const profileLv = p?.current_level_id ? levels.find((lv) => lv.id === p.current_level_id) : undefined;
  const lastOpenedId = getLastOpenedLessonId();
  const lastOpenedLesson =
    lastOpenedId && isLessonOpen(lastOpenedId) ? lessons.find((l) => l.id === lastOpenedId) : undefined;
  const lastOpenedLevel = (() => {
    if (!lastOpenedLesson) return undefined;
    const ch = chapters.find((c) => c.id === lastOpenedLesson.chapter_id);
    const mod = ch ? modules.find((m) => m.id === ch.module_id) : undefined;
    return mod ? levels.find((lv) => lv.id === mod.level_id) : undefined;
  })();

  const firstUnlockedLv = levels.find(
    (lv) => modules.some((m) => m.level_id === lv.id) && (!prog || prog.unlockedLevelIds.has(lv.id))
  );
  const firstActiveLv = levels.find((lv) => modules.some((m) => m.level_id === lv.id));
  const currentLevel =
    (profileLv && (!prog || prog.unlockedLevelIds.has(profileLv.id)) ? profileLv : undefined) ??
    lastOpenedLevel ??
    firstUnlockedLv ??
    firstActiveLv ??
    levels[0] ??
    null;

  const curLevelModules = currentLevel ? modules.filter((m) => m.level_id === currentLevel.id) : [];
  const curLevelLessons = curLevelModules.flatMap((m) =>
    chapters.filter((c) => c.module_id === m.id).flatMap((c) => lessons.filter((l) => l.chapter_id === c.id))
  );

  const curLevelDone = curLevelLessons.filter((l) => completedIds.has(l.id)).length;
  const curLevelTotal = Math.max(1, curLevelLessons.length);
  const curLevelPct = curLevelLessons.length > 0 ? Math.min(100, Math.round((curLevelDone / curLevelTotal) * 100)) : 0;

  // Умное определение урока для кнопки «Продолжить обучение» строго среди ОТКРЫТЫХ уроков:
  const unlockedLevelLessons = curLevelLessons.filter((l) => isLessonOpen(l.id));
  const unlockedAllLessons = lessons.filter((l) => isLessonOpen(l.id));

  let continueLesson: Lesson | undefined;
  if (lastOpenedLesson && !completedIds.has(lastOpenedLesson.id)) {
    continueLesson = lastOpenedLesson;
  } else if (lastOpenedLesson && completedIds.has(lastOpenedLesson.id)) {
    const idxInLevel = unlockedLevelLessons.findIndex((l) => l.id === lastOpenedLesson.id);
    if (idxInLevel >= 0) {
      continueLesson =
        unlockedLevelLessons.slice(idxInLevel + 1).find((l) => !completedIds.has(l.id)) ||
        unlockedLevelLessons.find((l) => !completedIds.has(l.id));
    }
  }
  if (!continueLesson) {
    continueLesson =
      unlockedLevelLessons.find((l) => !completedIds.has(l.id)) ||
      unlockedAllLessons.find((l) => !completedIds.has(l.id)) ||
      lastOpenedLesson ||
      unlockedLevelLessons[unlockedLevelLessons.length - 1] ||
      unlockedAllLessons[0] ||
      lessons[0];
  }

  // Следующие уроки под модулями: открытые непройденные + ближайший следующий урок со статусом замка
  const upcomingLessons = (() => {
    const pool = curLevelLessons.length > 0 ? curLevelLessons : lessons;
    const unfinishedOpen = pool.filter((l) => isLessonOpen(l.id) && !completedIds.has(l.id));
    const nextLocked = pool.find((l) => !isLessonOpen(l.id));
    const list = [...unfinishedOpen.slice(0, 3)];
    if (nextLocked && list.length < 3) {
      list.push(nextLocked);
    }
    return list.length > 0 ? list : unlockedLevelLessons.slice(0, 3);
  })();

  // Показываем кнопку «Определить уровень» только если уровень ещё не определён (п. 6 ТЗ)
  const localPlacementDone = (() => {
    try {
      return localStorage.getItem(PLACEMENT_DONE_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  })();
  const showPlacementBtn =
    !p?.placement_completed_at &&
    !localPlacementDone &&
    p?.study_mode !== 'group' &&
    completedIds.size === 0;

  // Рекомендация по следующему действию
  let recLabel = 'Следующий шаг';
  let recTitle = continueLesson ? continueLesson.title : 'Выберите модуль для старта';
  let recText = 'Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.';
  let recCta = 'Продолжить урок →';
  let recHandler: () => void = () => {
    if (continueLesson) opts.onOpenLesson(continueLesson);
    else opts.onOpenStudyAll();
  };

  // Проверяем, стоит ли ученик на рубеже текущей главы или модуля (Вариант 2)
  const curLevelChapters = curLevelModules.flatMap((m) => chapters.filter((c) => c.module_id === m.id));
  const frontierChapter = prog
    ? curLevelChapters.find((c) => {
        const cg = prog.chapters.get(c.id);
        return Boolean(cg && cg.unlocked && !cg.completed);
      })
    : undefined;
  const frontierChGate = frontierChapter ? prog?.chapters.get(frontierChapter.id) : undefined;

  const frontierModule = prog
    ? curLevelModules.find((m) => {
        const mg = prog.modules.get(m.id);
        return Boolean(mg && mg.unlocked && mg.chaptersOk && !mg.completed);
      })
    : undefined;
  const frontierModGate = frontierModule ? prog?.modules.get(frontierModule.id) : undefined;

  const lg = settingsManager.prefs.lang;
  const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);

  if (showPlacementBtn && completedIds.size === 0) {
    recLabel = t('home_rec_start_badge');
    recTitle = t('home_rec_start_title');
    recText = t('home_rec_start_desc');
    recCta = t('home_rec_start_cta');
    recHandler = opts.onOpenPlacement;
  } else if (frontierModGate?.moduleExamId && opts.onOpenExamId) {
    recLabel = 'Рубеж модуля';
    recTitle = frontierModGate.moduleExamTitle || 'Сдайте итоговый экзамен модуля';
    recText = 'Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.';
    recCta = 'Сдать экзамен модуля →';
    recHandler = () => opts.onOpenExamId?.(frontierModGate.moduleExamId!);
  } else if (frontierChapter && frontierChGate && frontierChGate.lessonsOk && !frontierChGate.wordsOk) {
    recLabel = 'Рубеж главы · Слова';
    recTitle = `Закрепите 70% слов: ${frontierChapter.title}`;
    recText = `Все уроки главы сданы! В Практике освоено ${frontierChGate.wordsPracticed} из ${frontierChGate.wordsTotal} слов (нужно минимум ${frontierChGate.wordsRequired}).`;
    recCta = 'Закрепить слова главы →';
    recHandler = () => {
      if (opts.onPracticeChapterWords) {
        const target =
          frontierChGate.unpracticedWordIds.length > 0 ? frontierChGate.unpracticedWordIds : frontierChGate.wordIds;
        opts.onPracticeChapterWords(frontierChapter.title, target, frontierChGate.wordIds);
      } else {
        opts.onOpenDailyNorm();
      }
    };
  } else if (frontierChGate && frontierChGate.examReady && !frontierChGate.examPassed && frontierChGate.chapterExamId) {
    recLabel = 'Рубеж главы · Экзамен';
    recTitle = frontierChGate.chapterExamTitle || 'Сдайте экзамен главы';
    recText = 'Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.';
    recCta = 'Сдать экзамен главы →';
    recHandler = () => {
      if (opts.onOpenExamId) opts.onOpenExamId(frontierChGate.chapterExamId!);
      else opts.onOpenExams();
    };
  } else if (opts.userId && !normDoneToday) {
    recLabel = t('home_rec_daily_badge');
    recTitle = p?.daily_goal
      ? t('home_rec_daily_title').replace('{n}', String(p.daily_goal))
      : t('home_rec_daily_setup');
    recText = t('home_rec_daily_desc');
    recCta = t('home_rec_daily_cta');
    recHandler = opts.onOpenDailyNorm;
  } else if (curLevelLessons.length > 0 && curLevelDone >= curLevelLessons.length) {
    recLabel = 'Аттестация уровня';
    recTitle = 'Все уроки текущего уровня пройдены';
    recText = 'Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.';
    recCta = 'Открыть экзамены →';
    recHandler = opts.onOpenExams;
  }

  // Последние достижения ученика
  const achievements: Array<{ label: string; value: string; accent?: boolean }> = [
    {
      label: t('home_lessons_passed'),
      value: `${completedIds.size} ${goldenIds.size > 0 ? `(${t('study_golden')}: ${goldenIds.size})` : ''}`.trim(),
      accent: completedIds.size > 0
    },
    {
      label: t('home_words_and_exams'),
      value: `${learnedWords} ${t('home_unit_words')} · ${passedExams} ${t('home_unit_exams')}`,
      accent: learnedWords > 0 || passedExams > 0
    },
    {
      label: t('home_streak_and_xp'),
      value: `${p?.streak ?? 0} ${t('home_unit_days')} · ${p?.xp ?? 0} XP`,
      accent: (p?.streak ?? 0) > 0 || (p?.xp ?? 0) > 0
    }
  ];

  const isTeacherOrAdmin = p?.role === 'teacher' || p?.role === 'admin';
  const isAdmin = p?.role === 'admin';

  if (recLabel === 'Следующий шаг') recLabel = t('home_next_step');
  if (recCta === 'Продолжить урок →') recCta = t('home_continue_lesson');

  const firstName = (opts.profile?.full_name || '').trim().split(/\s+/)[0] || '';
  const heroGreeting = `${t('home_hero_title')}${firstName ? `, ${firstName}` : ''}!`;

  slot.innerHTML = `
    ${opts.flash ? `<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${esc(opts.flash)}</div>` : ''}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${esc(t('home_badge'))}</span>
          ${
            currentLevel
              ? `<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   ${esc(t('home_cur_level'))}: ${esc(currentLevel.code)} · ${esc(currentLevel.title.replace(/^Уровень\s*\d+\s*·\s*/i, ''))}
                 </span>`
              : ''
          }
        </div>
        <h1>${esc(heroGreeting)}</h1>
        <p class="hero-sub">
          ${esc(t('home_hero_sub'))}
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>${esc(t('home_progress_level'))} (${esc(currentLevel?.code || 'L1')})</span>
            <b>${curLevelDone} / ${curLevelLessons.length} · ${curLevelPct}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${curLevelPct}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${
            continueLesson
              ? `<button type="button" class="btn gold" id="home-btn-continue" title="${esc(continueLesson.title)}">
                   ${esc(t('home_continue'))}
                 </button>`
              : `<button type="button" class="btn gold" id="home-btn-study">${esc(t('home_goto_study'))}</button>`
          }
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">${esc(t('home_daily_norm'))}</button>
          ${
            showPlacementBtn
              ? `<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">${esc(t('home_placement'))}</button>`
              : ''
          }
        </div>
        ${
          continueLesson
            ? `<div class="small" style="margin-top:10px;opacity:0.88">
                 ${esc(t('home_cur_lesson'))}: <b>${esc(continueLesson.title)}</b>
               </div>`
            : ''
        }
      </div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${normDoneToday ? 'ok' : ''}">${esc(normDoneToday ? t('home_daily_norm_done') : t('home_daily_norm'))}</span>
          <span class="small muted">${p?.daily_goal ? `${p.daily_goal} ${esc(t('home_unit_words_day'))}` : ''}</span>
        </div>
        <h3 style="margin:10px 0 4px">${esc(normDoneToday ? t('home_great_streak') : t('home_words_of_day'))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${esc(t('prac_sub'))}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">${esc(t('home_open_words_practice'))}</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${esc(recLabel)}</span>
        <h3 style="margin:10px 0 4px">${esc(recTitle)}</h3>
        <p class="small muted" style="margin:0 0 12px">${esc(recText)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${esc(recCta)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">${esc(t('home_achievements'))}</span>
        <div class="home-ach-list">
          ${achievements
            .map(
              (a) => `
            <div class="home-ach-row">
              <span class="small muted">${esc(a.label)}</span>
              <b class="small ${a.accent ? 'text-brand' : ''}">${esc(a.value)}</b>
            </div>
          `
            )
            .join('')}
        </div>
      </article>
    </div>

    <!-- Рейтинг учебной группы (виден только участникам группы) -->
    <div id="home-group-leaderboard-slot"></div>

    ${
      isTeacherOrAdmin
        ? `
      <section class="card home-staff-bar">
        <div class="row" style="justify-content:space-between;width:100%">
          <div>
            <b>${esc(isAdmin ? t('home_staff_admin') : t('home_staff_teacher'))}</b>
            <div class="small muted">${esc(isAdmin ? t('home_staff_desc_admin') : t('home_staff_desc_teacher'))}</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">${esc(t('home_btn_teacher'))}</button>
            ${isAdmin ? `<button type="button" class="btn sm" id="home-open-admin">${esc(t('home_btn_admin'))}</button>` : ''}
          </div>
        </div>
      </section>
    `
        : ''
    }

    <!-- Текущий уровень обучения и список модулей (п. 6 ТЗ) -->
    ${
      currentLevel
        ? `
      <div class="home-section-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ok">${esc(currentLevel.code)}${currentLevel.cefr_hint ? ` · ${esc(currentLevel.cefr_hint)}` : ''}</span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${toArabicDigits(currentLevel.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${esc(currentLevel.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">${esc(t('home_all_levels'))}</button>
      </div>

      <div class="modules-grid">
        ${curLevelModules
          .map((mod) => {
            const modGate = prog?.modules.get(mod.id);
            const modUnlocked = !modGate || modGate.unlocked;
            const modChaps = chapters.filter((c) => c.module_id === mod.id);
            const modLessons = modChaps.flatMap((ch) => lessons.filter((l) => l.chapter_id === ch.id));
            const doneCnt = modLessons.filter((l) => completedIds.has(l.id)).length;
            const pct = modLessons.length > 0 ? Math.round((doneCnt / modLessons.length) * 100) : 0;
            return `
              <button
                type="button"
                class="card module-card ${modUnlocked ? '' : 'is-locked'}"
                data-home-module="${mod.id}"
                ${modUnlocked ? '' : 'disabled'}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${modChaps.length} ${esc(t('home_unit_ch'))} · ${modLessons.length} ${esc(t('home_unit_les'))}</span>
                  ${
                    !modUnlocked
                      ? `<span class="badge lock-badge">${ICON_LOCK} <span>${esc(t('home_in_order'))}</span></span>`
                      : modGate?.completed
                        ? `<span class="badge ok">${ICON_CHECK_SM} <span>${esc(t('home_completed'))}</span></span>`
                        : `<span class="badge ${doneCnt > 0 ? 'ok' : ''}">${pct}%</span>`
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
                    <span class="small muted">${esc(t('home_passed_of'))}: <b>${doneCnt}</b> / ${modLessons.length}</span>
                    <span class="module-card-cta">${esc(modUnlocked ? t('home_open_module') : t('home_locked'))}</span>
                  </div>
                </div>
              </button>
            `;
          })
          .join('')}
      </div>
    `
        : ''
    }

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${
      upcomingLessons.length > 0
        ? `
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">${esc(t('home_upcoming_title'))}</h2>
          <p class="small muted" style="margin:2px 0 0">${esc(t('home_upcoming_sub'))}</p>
        </div>
      </div>
      <div class="list-stack">
        ${upcomingLessons
          .map((les) => {
            const lg = prog?.lessons.get(les.id);
            const lesUnlocked = !lg || lg.unlocked;
            const typeText =
              les.lesson_type === 'alphabet'
                ? 'Письменность'
                : les.lesson_type === 'reading'
                  ? 'Текст для чтения'
                  : 'Диалог и практика';
            return `
              <button
                type="button"
                class="lesson-row-btn ${lesUnlocked ? '' : 'is-locked'}"
                data-home-lesson="${les.id}"
                ${lesUnlocked ? '' : 'disabled'}
              >
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${typeText}</span>
                    <span class="small muted">~${les.estimated_min} мин</span>
                    ${
                      completedIds.has(les.id)
                        ? `<span class="badge ok">Пройден</span>`
                        : !lesUnlocked
                          ? `<span class="badge lock-badge">${ICON_LOCK} <span>Следующий по очереди</span></span>`
                          : ''
                    }
                  </div>
                  <div class="lesson-row-title">${esc(les.title)}</div>
                  ${les.title_ar ? `<div class="ar small muted lesson-row-ar">${esc(les.title_ar)}</div>` : ''}
                  ${
                    !lesUnlocked && lg?.lockReason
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
    `
        : ''
    }
  `;

  slot.querySelector('#home-btn-continue')?.addEventListener('click', () => {
    if (continueLesson) opts.onOpenLesson(continueLesson);
  });
  slot.querySelector('#home-btn-study')?.addEventListener('click', opts.onOpenStudyAll);
  slot.querySelector('#home-btn-norm')?.addEventListener('click', opts.onOpenDailyNorm);
  slot.querySelector('#home-btn-placement')?.addEventListener('click', opts.onOpenPlacement);
  slot.querySelector('#widget-open-norm')?.addEventListener('click', opts.onOpenDailyNorm);
  slot.querySelector('#widget-rec-action')?.addEventListener('click', recHandler);
  slot.querySelector('#home-all-levels')?.addEventListener('click', opts.onOpenStudyAll);
  slot.querySelector('#home-open-teacher')?.addEventListener('click', () => opts.onOpenTeacher?.());
  slot.querySelector('#home-open-admin')?.addEventListener('click', () => opts.onOpenAdmin?.());

  const lbSlot = slot.querySelector<HTMLElement>('#home-group-leaderboard-slot');
  if (lbSlot && opts.userId && isBrowserOnline()) {
    void mountGroupLeaderboardCard(lbSlot, opts.userId);
  }

  slot.querySelectorAll<HTMLElement>('[data-home-module]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modId = Number(btn.dataset.homeModule);
      if (prog && prog.modules.get(modId)?.unlocked === false) return;
      if (currentLevel && modId) opts.onOpenModuleInStudy(currentLevel.id, modId);
    });
  });

  slot.querySelectorAll<HTMLElement>('[data-home-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.homeLesson);
      if (prog && prog.lessons.get(id)?.unlocked === false) return;
      const found = lessons.find((l) => l.id === id);
      if (found) opts.onOpenLesson(found);
    });
  });
}
