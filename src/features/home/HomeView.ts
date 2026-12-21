import { getLocalLessonProgressMap, type CurriculumOverview } from '../../core/api';
import { formatArabic, toArabicDigits } from '../../core/arabic';
import { sb } from '../../core/supabase';
import type { Lesson, Profile } from '../../domain/types';
import { esc } from '../../ui/helpers';
import { ICON_NAV_LIVE } from '../../ui/navIcons';
import { getLocalTodayIso, isWordLearned } from '../srs/srsApi';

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
  flash: string | null;
  onOpenLesson: (lesson: Lesson) => void;
  onOpenModuleInStudy: (levelId: number, moduleId: number) => void;
  onOpenStudyAll: () => void;
  onOpenDailyNorm: () => void;
  onOpenPlacement: () => void;
  onOpenExams: () => void;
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
    if (rec.best_score >= 70) completedIds.add(lid);
    if (rec.golden) goldenIds.add(lid);
  }

  let learnedWords = 0;
  let passedExams = 0;
  let normDoneToday = false;

  if (opts.userId) {
    const todayIso = getLocalTodayIso(p?.tz || 'Europe/Moscow');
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
        if (row.best_score >= 70 || row.completed_at) completedIds.add(row.lesson_id);
        if (row.golden) goldenIds.add(row.lesson_id);
      }

      const wpRows = (wpRes.data ?? []) as Array<{ stage: number; known: boolean }>;
      learnedWords = wpRows.filter((w) => isWordLearned(w as never)).length;

      const attRows = (exRes.data ?? []) as Array<{ passed: boolean | null; exams: { scope?: string } | null }>;
      passedExams = attRows.filter((a) => a.passed && a.exams?.scope !== 'placement').length;

      normDoneToday = Boolean((dayRes.data as { completed_at?: string | null } | null)?.completed_at);
    } catch {
      // fallback to local progress silently
    }
  }

  // Определяем текущий уровень ученика
  const profileLv = p?.current_level_id ? levels.find((lv) => lv.id === p.current_level_id) : undefined;
  const lastOpenedId = getLastOpenedLessonId();
  const lastOpenedLesson = lastOpenedId ? lessons.find((l) => l.id === lastOpenedId) : undefined;
  const lastOpenedLevel = (() => {
    if (!lastOpenedLesson) return undefined;
    const ch = chapters.find((c) => c.id === lastOpenedLesson.chapter_id);
    const mod = ch ? modules.find((m) => m.id === ch.module_id) : undefined;
    return mod ? levels.find((lv) => lv.id === mod.level_id) : undefined;
  })();

  const lv1 = levels.find((lv) => lv.number === 1 && modules.some((m) => m.level_id === lv.id));
  const firstActiveLv = levels.find((lv) => modules.some((m) => m.level_id === lv.id));
  const currentLevel = profileLv ?? lastOpenedLevel ?? lv1 ?? firstActiveLv ?? levels[0] ?? null;

  const curLevelModules = currentLevel ? modules.filter((m) => m.level_id === currentLevel.id) : [];
  const curLevelLessons = curLevelModules.flatMap((m) =>
    chapters.filter((c) => c.module_id === m.id).flatMap((c) => lessons.filter((l) => l.chapter_id === c.id))
  );

  const curLevelDone = curLevelLessons.filter((l) => completedIds.has(l.id)).length;
  const curLevelTotal = Math.max(1, curLevelLessons.length);
  const curLevelPct = curLevelLessons.length > 0 ? Math.min(100, Math.round((curLevelDone / curLevelTotal) * 100)) : 0;

  // Умное определение урока для кнопки «Продолжить обучение» (п. 6 ТЗ):
  // 1) Последний открытый учеником урок, если он ещё не закрыт на золото (или если все уроки уже пройдены);
  // 2) Иначе следующий непройденный урок после последнего пройденного в текущем уровне;
  // 3) Иначе первый непройденный урок в доступной программе.
  let continueLesson: Lesson | undefined;
  if (lastOpenedLesson && !completedIds.has(lastOpenedLesson.id)) {
    continueLesson = lastOpenedLesson;
  } else if (lastOpenedLesson && completedIds.has(lastOpenedLesson.id)) {
    const idxInLevel = curLevelLessons.findIndex((l) => l.id === lastOpenedLesson.id);
    if (idxInLevel >= 0) {
      continueLesson =
        curLevelLessons.slice(idxInLevel + 1).find((l) => !completedIds.has(l.id)) ||
        curLevelLessons.find((l) => !completedIds.has(l.id));
    }
  }
  if (!continueLesson) {
    // Находим урок сразу после последнего пройденного в текущем уровне
    let lastCompletedIdx = -1;
    curLevelLessons.forEach((l, idx) => {
      if (completedIds.has(l.id)) lastCompletedIdx = idx;
    });
    if (lastCompletedIdx >= 0 && lastCompletedIdx + 1 < curLevelLessons.length) {
      continueLesson = curLevelLessons[lastCompletedIdx + 1];
    } else {
      continueLesson =
        curLevelLessons.find((l) => !completedIds.has(l.id)) ||
        lessons.find((l) => !completedIds.has(l.id)) ||
        lastOpenedLesson ||
        curLevelLessons[0] ||
        lessons[0];
    }
  }

  // Следующие 3 доступных урока для быстрого старта под модулями (п. 6 ТЗ)
  const upcomingLessons = (() => {
    const pool = curLevelLessons.length > 0 ? curLevelLessons : lessons;
    const unfinished = pool.filter((l) => !completedIds.has(l.id));
    return (unfinished.length > 0 ? unfinished : pool).slice(0, 3);
  })();

  // Показываем кнопку «Определить уровень» только если уровень ещё не определён (п. 6 ТЗ)
  const localPlacementDone = (() => {
    try {
      return localStorage.getItem(PLACEMENT_DONE_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  })();
  const showPlacementBtn = !p?.placement_completed_at && !localPlacementDone;

  // Рекомендация по следующему действию
  let recLabel = 'Следующий шаг';
  let recTitle = continueLesson ? continueLesson.title : 'Выберите модуль для старта';
  let recText = 'Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.';
  let recCta = 'Продолжить урок →';
  let recHandler: () => void = () => {
    if (continueLesson) opts.onOpenLesson(continueLesson);
    else opts.onOpenStudyAll();
  };

  if (showPlacementBtn && completedIds.size === 0) {
    recLabel = 'Старт обучения';
    recTitle = 'Определите свой точный уровень за 5 минут';
    recText = 'Вступительная диагностика проверит чтение и базовую грамматику, чтобы начать с подходящего уровня.';
    recCta = 'Пройти тест уровня →';
    recHandler = opts.onOpenPlacement;
  } else if (opts.userId && !normDoneToday) {
    recLabel = 'Ежедневный ритм';
    recTitle = p?.daily_goal ? `Норма дня: ${p.daily_goal} новых слов и повторение` : 'Настройте ежедневную норму слов';
    recText = 'Регулярное интервальное повторение удерживает арабскую лексику и корни в активной памяти.';
    recCta = 'Выполнить норму →';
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
      label: 'Пройдено уроков',
      value: `${completedIds.size} ${goldenIds.size > 0 ? `(золотых: ${goldenIds.size})` : ''}`.trim(),
      accent: completedIds.size > 0
    },
    {
      label: 'Слова и экзамены',
      value: `${learnedWords} слов · ${passedExams} экз.`,
      accent: learnedWords > 0 || passedExams > 0
    },
    {
      label: 'Серия и опыт',
      value: `${p?.streak ?? 0} дн. · ${p?.xp ?? 0} XP`,
      accent: (p?.streak ?? 0) > 0 || (p?.xp ?? 0) > 0
    }
  ];

  const isTeacherOrAdmin = p?.role === 'teacher' || p?.role === 'admin';
  const isAdmin = p?.role === 'admin';

  slot.innerHTML = `
    ${opts.flash ? `<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${esc(opts.flash)}</div>` : ''}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">Arabic Room · Образовательная программа</span>
          ${
            currentLevel
              ? `<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   Текущий уровень: ${esc(currentLevel.code)} · ${esc(currentLevel.title.replace(/^Уровень\s*\d+\s*·\s*/i, ''))}
                 </span>`
              : ''
          }
        </div>
        <h1>Системный путь от первой буквы до первоисточников</h1>
        <p class="hero-sub">
          Последовательное освоение арабского языка: живые диалоги, связные книжные тексты, грамматика, интервальное повторение слов и проверенные исламские источники.
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>Прогресс текущего уровня (${esc(currentLevel?.code || 'L1')})</span>
            <b>${curLevelDone} из ${curLevelLessons.length} уроков · ${curLevelPct}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${curLevelPct}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${
            continueLesson
              ? `<button type="button" class="btn gold" id="home-btn-continue" title="${esc(continueLesson.title)}">
                   Продолжить обучение
                 </button>`
              : `<button type="button" class="btn gold" id="home-btn-study">Перейти к обучению</button>`
          }
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">Норма дня</button>
          ${
            showPlacementBtn
              ? `<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">Определить уровень</button>`
              : ''
          }
        </div>
        ${
          continueLesson
            ? `<div class="small" style="margin-top:10px;opacity:0.88">
                 Текущий урок: <b>${esc(continueLesson.title)}</b>
               </div>`
            : ''
        }
      </div>
      <div class="hero-ar ar">${formatArabic('بِسْمِ اللَّهِ نَبْدَأُ طَريقَ العَرَبِيَّةِ')}</div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${normDoneToday ? 'ok' : ''}">${normDoneToday ? 'Норма дня выполнена' : 'Норма дня'}</span>
          <span class="small muted">${p?.daily_goal ? `${p.daily_goal} сл./день` : 'Темп не выбран'}</span>
        </div>
        <h3 style="margin:10px 0 4px">${normDoneToday ? 'Отличная регулярность!' : 'Слова дня и повторение'}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${
            normDoneToday
              ? 'Сегодняшний план закрыт. Можете пройти дополнительную тренировку дня или повторить сложные слова.'
              : 'Закрепите новые арабские слова и повторите карточки по расписанию интервальной памяти.'
          }
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">Открыть практику слов →</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${esc(recLabel)}</span>
        <h3 style="margin:10px 0 4px">${esc(recTitle)}</h3>
        <p class="small muted" style="margin:0 0 12px">${esc(recText)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${esc(recCta)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">Последние достижения</span>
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

      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge">${ICON_NAV_LIVE} <span>Прямой эфир</span></span>
          <span class="small muted">${isTeacherOrAdmin ? 'Видеокласс устаза' : 'Онлайн-уроки'}</span>
        </div>
        <h3 style="margin:10px 0 4px">${isTeacherOrAdmin ? 'Проведение эфира' : 'Эфир и живые занятия'}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${
            isTeacherOrAdmin
              ? 'Запустите онлайн-трансляцию урока и управляйте доступом учебных групп.'
              : 'Подключайтесь к живым онлайн-урокам и аудиоэфирам вашего преподавателя.'
          }
        </p>
        <button type="button" class="btn outline sm" id="widget-open-live">Перейти в Эфир →</button>
      </article>
    </div>

    ${
      isTeacherOrAdmin
        ? `
      <section class="card home-staff-bar">
        <div class="row" style="justify-content:space-between;width:100%">
          <div>
            <b>Рабочие инструменты ${isAdmin ? 'администратора и преподавателя' : 'преподавателя'}</b>
            <div class="small muted">Быстрый доступ к управлению группами, проверке заданий${
              isAdmin ? ', редактору курсов и Аудиостудии' : ''
            }.</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">Кабинет преподавателя</button>
            ${isAdmin ? `<button type="button" class="btn sm" id="home-open-admin">Администрирование</button>` : ''}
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
        <button type="button" class="btn outline sm" id="home-all-levels">Все уровни →</button>
      </div>

      <div class="modules-grid">
        ${curLevelModules
          .map((mod) => {
            const modChaps = chapters.filter((c) => c.module_id === mod.id);
            const modLessons = modChaps.flatMap((ch) => lessons.filter((l) => l.chapter_id === ch.id));
            const doneCnt = modLessons.filter((l) => completedIds.has(l.id)).length;
            const pct = modLessons.length > 0 ? Math.round((doneCnt / modLessons.length) * 100) : 0;
            return `
              <button type="button" class="card module-card" data-home-module="${mod.id}">
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${modChaps.length} гл. · ${modLessons.length} ур.</span>
                  <span class="badge ${doneCnt > 0 ? 'ok' : ''}">${pct}%</span>
                </div>
                <div class="module-card-title">${esc(mod.title)}</div>
                ${mod.title_ar ? `<div class="ar module-card-ar">${esc(mod.title_ar)}</div>` : ''}
                ${mod.description ? `<p class="small muted module-card-desc">${esc(mod.description)}</p>` : ''}
                <div class="module-card-footer">
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${pct}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">Пройдено: <b>${doneCnt}</b> из ${modLessons.length}</span>
                    <span class="module-card-cta">Открыть модуль →</span>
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
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">Следующие доступные уроки</h2>
          <p class="small muted" style="margin:2px 0 0">Продолжите с ближайшего урока вашей текущей программы</p>
        </div>
      </div>
      <div class="list-stack">
        ${upcomingLessons
          .map((les) => {
            const typeText =
              les.lesson_type === 'alphabet'
                ? 'Письменность'
                : les.lesson_type === 'reading'
                  ? 'Текст для чтения'
                  : 'Диалог и практика';
            return `
              <button type="button" class="lesson-row-btn" data-home-lesson="${les.id}">
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${typeText}</span>
                    <span class="small muted">~${les.estimated_min} мин</span>
                    ${completedIds.has(les.id) ? `<span class="badge ok">Пройден</span>` : ''}
                  </div>
                  <div class="lesson-row-title">${esc(les.title)}</div>
                  ${les.title_ar ? `<div class="ar small muted lesson-row-ar">${esc(les.title_ar)}</div>` : ''}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">→</span>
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
  slot.querySelector('#widget-open-live')?.addEventListener('click', opts.onOpenLive);
  slot.querySelector('#home-all-levels')?.addEventListener('click', opts.onOpenStudyAll);
  slot.querySelector('#home-open-teacher')?.addEventListener('click', () => opts.onOpenTeacher?.());
  slot.querySelector('#home-open-admin')?.addEventListener('click', () => opts.onOpenAdmin?.());

  slot.querySelectorAll<HTMLElement>('[data-home-module]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modId = Number(btn.dataset.homeModule);
      if (currentLevel && modId) opts.onOpenModuleInStudy(currentLevel.id, modId);
    });
  });

  slot.querySelectorAll<HTMLElement>('[data-home-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.homeLesson);
      const found = lessons.find((l) => l.id === id);
      if (found) opts.onOpenLesson(found);
    });
  });
}
