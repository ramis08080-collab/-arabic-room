import { getLocalLessonProgressMap, type CurriculumOverview } from '../../core/api';
import { uiText } from '../../core/i18n';
import { LESSON_PASS_PCT, type ProgressionState } from '../../core/progression';
import { sb } from '../../core/supabase';
import type { Lesson, Profile } from '../../domain/types';
import { esc } from '../../ui/helpers';
import { ICON_NAV_ADMIN, ICON_NAV_LIVE, ICON_NAV_TEACHER } from '../../ui/navIcons';
import { ICON_GEAR, settingsManager } from '../settings/SettingsManager';
import { getLocalTodayIso, isWordLearned } from '../srs/srsApi';
import { mountStudentHomeworkSection } from './StudentHomeworkSection';

interface XpEntry {
  id: number;
  day: string;
  source: string;
  amount: number;
  created_at: string;
}

const SOURCE_LABELS: Record<string, string> = {
  norm: 'Ежедневная норма слов',
  training: 'Тренировка дня',
  lesson_check: 'Проверка урока',
  skill: 'Тренировка навыка',
  exam: 'Успешная сдача экзамена',
  hw: 'Домашнее задание'
};

export async function mountStudentCabinetDashboard(
  slot: HTMLElement,
  opts: {
    userId: string;
    userEmail: string;
    profile: Profile | null;
    overview: CurriculumOverview | null;
    progression?: ProgressionState | null;
    flash: string | null;
    onSignOut: () => Promise<void>;
    onOpenSettings: () => void;
    onOpenLive: () => void;
    onOpenTeacher?: () => void;
    onOpenAdmin?: () => void;
    onOpenTab: (tab: 'study' | 'practice' | 'exams') => void;
    onOpenLesson: (lesson: Lesson) => void;
    onProfileRefresh?: () => Promise<void> | void;
  }
): Promise<void> {
  const p = opts.profile;
  const ov = opts.overview;
  const todayStr = getLocalTodayIso(p?.tz || 'Europe/Moscow');

  const [lpRes, wpRes, attRes, xpRes, dayRes] = await Promise.all([
    sb.from('lesson_progress').select('*').eq('student_id', opts.userId),
    sb.from('word_progress').select('*').eq('student_id', opts.userId),
    sb
      .from('exam_attempts')
      .select('id, exam_id, score_pct, passed, finished_at, exams(title, scope)')
      .eq('student_id', opts.userId)
      .order('finished_at', { ascending: false })
      .limit(10),
    sb.from('xp_log').select('*').eq('student_id', opts.userId).order('created_at', { ascending: false }).limit(12),
    sb.from('daily_log').select('completed_at, accuracy').eq('student_id', opts.userId).eq('day', todayStr).maybeSingle()
  ]);

  const localProg = getLocalLessonProgressMap();
  const serverLessons = (lpRes.data ?? []) as Array<{
    lesson_id: number;
    best_score: number;
    golden: boolean;
    completed_at: string | null;
  }>;

  const allLessons = (ov?.lessons ?? []).filter((l) => l.status === 'published');
  const activeLessonIds = new Set<number>(allLessons.map((l) => l.id));

  const completedLessonIds = new Set<number>();
  const goldenLessonIds = new Set<number>();

  for (const [lidStr, loc] of Object.entries(localProg)) {
    const lid = Number(lidStr);
    if (!activeLessonIds.has(lid)) continue;
    if (loc.best_score >= LESSON_PASS_PCT) completedLessonIds.add(lid);
    if (loc.golden) goldenLessonIds.add(lid);
  }
  for (const sl of serverLessons) {
    if (!activeLessonIds.has(sl.lesson_id)) continue;
    if (sl.best_score >= LESSON_PASS_PCT || sl.completed_at) completedLessonIds.add(sl.lesson_id);
    if (sl.golden) goldenLessonIds.add(sl.lesson_id);
  }

  const totalPublishedLessons = Math.max(1, allLessons.length);
  const completionPct = Math.min(100, Math.round((completedLessonIds.size / totalPublishedLessons) * 100));

  const wordsProg = (wpRes.data ?? []) as Array<{ stage: number; known: boolean }>;
  const learnedWordsCount = wordsProg.filter((w) => isWordLearned(w as never)).length;
  const learningWordsCount = wordsProg.filter((w) => w.stage > 0 && w.stage < 3 && !w.known).length;

  const examAttempts = (attRes.data ?? []) as unknown as Array<{
    id: string;
    score_pct: number | null;
    passed: boolean | null;
    finished_at: string | null;
    exams: { title?: string; scope?: string } | null;
  }>;
  const passedExamsCount = examAttempts.filter((a) => a.passed && a.exams?.scope !== 'placement').length;

  const xpHistory = (xpRes.data ?? []) as XpEntry[];
  const todayXp = xpHistory.filter((x) => x.day === todayStr).reduce((acc, x) => acc + x.amount, 0);
  const normDoneToday = Boolean((dayRes.data as { completed_at?: string | null } | null)?.completed_at);

  const curLevel =
    ov?.levels.find((lv) => lv.id === p?.current_level_id) ||
    ov?.levels.find((lv) => lv.number === 1) ||
    ov?.levels.find((lv) => lv.number === 0) ||
    null;
  const curModule =
    ov?.modules.find((m) => m.id === p?.current_module_id) ||
    ov?.modules.find((m) => m.level_id === curLevel?.id) ||
    null;

  // Персональная рекомендация (строго среди открытых уроков)
  const prog = opts.progression ?? null;
  const openLessons = prog ? allLessons.filter((l) => prog.unlockedLessonIds.has(l.id)) : allLessons;
  const nextUnfinishedLesson = openLessons.find((l) => !completedLessonIds.has(l.id)) || openLessons[0] || null;
  let recBadge = 'Рекомендация';
  let recTitle = 'Продолжайте движение по программе';
  let recDesc = 'Выберите следующий урок или выполните тренировку слов.';
  let recBtnLabel = 'К обучению →';
  let recAction: () => void = () => opts.onOpenTab('study');

  if (!p?.placement_completed_at) {
    recBadge = 'Определение уровня';
    recTitle = 'Пройдите Вступительное тестирование';
    recDesc = `Узнайте свой точный стартовый уровень (от Уровня ${ov?.levels[0]?.number ?? 1} до Уровня 5), чтобы не повторять знакомые темы.`;
    recBtnLabel = 'Определить уровень →';
    recAction = () => opts.onOpenTab('exams');
  } else if (!p?.daily_goal || !normDoneToday) {
    recBadge = 'Ежедневная норма';
    recTitle = p?.daily_goal ? 'Закройте сегодняшнюю норму слов' : 'Выберите комфортный темп изучения слов';
    recDesc = 'Интервальное повторение закрепляет лексику в долговременной памяти и приносит +50 XP в день.';
    recBtnLabel = 'Перейти к практике →';
    recAction = () => opts.onOpenTab('practice');
  } else if (nextUnfinishedLesson && !completedLessonIds.has(nextUnfinishedLesson.id)) {
    recBadge = 'Следующий урок';
    recTitle = nextUnfinishedLesson.title;
    recDesc = 'Пройдите урок и закройте итоговую проверку на 90%+, чтобы получить золотую отметку.';
    recBtnLabel = 'Открыть урок →';
    recAction = () => opts.onOpenLesson(nextUnfinishedLesson);
  } else {
    recBadge = 'Контроль знаний';
    recTitle = 'Проверьте себя на экзамене главы или модуля';
    recDesc = 'Закрепите изученный материал контрольным экзаменом с таймером (+40 XP).';
    recBtnLabel = 'Перейти к экзаменам →';
    recAction = () => opts.onOpenTab('exams');
  }

  // Система достижений ученика (п. 2 ТЗ — Профиль: Достижения)
  const milestones: Array<{ title: string; sub: string; unlocked: boolean }> = [
    {
      title: 'Первый шаг',
      sub: 'Завершён первый урок программы',
      unlocked: completedLessonIds.size >= 1
    },
    {
      title: 'Золотой стандарт',
      sub: 'Урок сдан на 90%+ без подсказок',
      unlocked: goldenLessonIds.size >= 1
    },
    {
      title: 'Постоянство',
      sub: 'Серия занятий от 3 дней подряд',
      unlocked: (p?.streak ?? 0) >= 3
    },
    {
      title: 'Крепкий словарь',
      sub: 'Закреплено 25+ арабских слов',
      unlocked: learnedWordsCount >= 25
    },
    {
      title: 'Испытание пройдено',
      sub: 'Успешно сдан контрольный экзамен',
      unlocked: passedExamsCount >= 1
    },
    {
      title: 'Модуль освоен',
      sub: 'Пройдено 12+ уроков курса',
      unlocked: completedLessonIds.size >= 12
    }
  ];

  const lg = settingsManager.prefs.lang;
  const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
  const isTeacherOrAdmin = p?.role === 'teacher' || p?.role === 'admin';
  const isAdmin = p?.role === 'admin';
  const roleText = isAdmin ? t('role_admin') : p?.role === 'teacher' ? t('role_teacher') : t('role_student');

  slot.innerHTML = `
    ${opts.flash ? `<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${esc(opts.flash)}</div>` : ''}

    <!-- Шапка профиля и настройки -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px">
        <div>
          <div class="row" style="gap:8px">
            <span class="badge ok">${esc(p?.study_mode === 'group' ? t('prof_mode_group') : t('prof_mode_solo'))}</span>
            <span class="badge">${esc(roleText)}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${esc(p?.full_name || opts.userEmail)}</h1>
          <p class="small muted" style="margin:0">${esc(opts.userEmail)}</p>
          <p class="small muted" style="margin:4px 0 0">
            ${esc(t('home_cur_level'))}: <b style="color:var(--ink)">${esc(curLevel?.title || 'L1')}</b>
            ${curModule ? ` · ${esc(t('study_module_word'))}: <b style="color:var(--ink)">${esc(curModule.title)}</b>` : ''}
          </p>
        </div>

        <div class="row" style="gap:8px">
          <button type="button" class="btn outline sm" id="prof-open-settings">
            ${ICON_GEAR} <span>${esc(t('prof_btn_settings'))}</span>
          </button>
          ${
            p?.role === 'admin' || p?.role === 'teacher' || p?.study_mode === 'group'
              ? `<button type="button" class="btn outline sm" id="prof-open-live">
                   ${ICON_NAV_LIVE} <span>${esc(t('nav_live_student'))}</span>
                 </button>`
              : ''
          }
          <button type="button" class="btn outline sm" id="btn-signout">${esc(t('prof_sign_out'))}</button>
        </div>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>${esc(t('prof_total_prog'))}</span>
          <b>${completedLessonIds.size} / ${allLessons.length} (${completionPct}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${completionPct}%"></div></div>
      </div>
    </section>

    ${
      isTeacherOrAdmin
        ? `
      <!-- Ролевая панель управления (отображается ТОЛЬКО преподавателю и администратору — п. 5 ТЗ) -->
      <section class="card" style="margin-bottom:16px;border-color:var(--brand)">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div>
            <span class="badge ok">Управление и преподавание</span>
            <h3 style="margin:8px 0 4px">${isAdmin ? 'Панель администратора и преподавателя' : 'Кабинет преподавателя'}</h3>
            <p class="small muted" style="margin:0">
              ${
                isAdmin
                  ? 'Управление курсами, уроками, исламскими источниками, переводами, Аудиостудией, учениками и эфирами.'
                  : 'Управление учебными группами, проверка домашних заданий, назначение экзаменов и проведение эфиров.'
              }
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${ICON_NAV_TEACHER} <span>Кабинет преподавателя</span>
            </button>
            ${
              isAdmin
                ? `<button type="button" class="btn sm" id="prof-open-admin">
                     ${ICON_NAV_ADMIN} <span>Администрирование</span>
                   </button>`
                : ''
            }
          </div>
        </div>
      </section>
    `
        : ''
    }

    <!-- Статистика обучения -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">${esc(t('home_lessons_passed'))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${completedLessonIds.size}</div>
        <div class="small muted">${esc(t('prof_golden_lessons'))}: <b>${goldenLessonIds.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${esc(t('prof_vocab_title'))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--ok);margin:4px 0">${learnedWordsCount}</div>
        <div class="small muted">${esc(t('prof_vocab_sub'))}: <b>${learningWordsCount}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${esc(t('prof_exams_title'))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${passedExamsCount}</div>
        <div class="small muted">${esc(t('prof_exams_sub'))}: <b>${examAttempts.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${esc(t('prof_activity_title'))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${p?.streak ?? 0} ${esc(t('home_unit_days'))}</div>
        <div class="small muted">${esc(t('prof_activity_sub').replace('{x}', String(p?.xp ?? 0)).replace('{t}', String(todayXp)))}</div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">${esc(t('prof_achievements'))}</h3>
        <span class="badge ok">${esc(t('prof_opened_of'))}: ${milestones.filter((m) => m.unlocked).length} / ${milestones.length}</span>
      </div>
      <div class="ach-grid">
        ${milestones
          .map(
            (m) => `
          <div class="ach-chip ${m.unlocked ? 'unlocked' : ''}">
            <div class="ach-dot">${m.unlocked ? '✓' : '•'}</div>
            <div>
              <div class="ach-title">${esc(m.title)}</div>
              <div class="small muted">${esc(m.sub)}</div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </section>

    <!-- Персональная рекомендация -->
    <section class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)">
      <div class="row" style="justify-content:space-between;gap:12px">
        <div>
          <span class="badge ok">${esc(recBadge)}</span>
          <h3 style="margin:8px 0 4px">${esc(recTitle)}</h3>
          <p class="small muted" style="margin:0">${esc(recDesc)}</p>
        </div>
        <button type="button" class="btn gold sm" id="cab-rec-btn">${esc(recBtnLabel)}</button>
      </div>
    </section>

    <!-- Учебные группы преподавателя и домашние задания -->
    <div id="student-groups-hw-slot"></div>

    <!-- История занятий и настройки уровня -->
    <div class="srs-top-cards">
      <section class="card">
        <h3 style="margin:0 0 10px">${esc(t('prof_history_title'))}</h3>
        ${
          xpHistory.length === 0 && examAttempts.length === 0
            ? `<p class="small muted" style="margin:0">${esc(t('prof_history_empty'))}</p>`
            : `
          <div class="list-stack">
            ${xpHistory
              .map((item) => {
                const dt = new Date(item.created_at).toLocaleString('ru-RU', {
                  day: '2-digit',
                  month: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit'
                });
                return `
                  <div class="admin-item-row" style="padding:10px 12px">
                    <div>
                      <b>${esc(SOURCE_LABELS[item.source] || item.source)}</b>
                      <div class="small muted">${esc(dt)}</div>
                    </div>
                    <span class="badge ok">+${item.amount} XP</span>
                  </div>
                `;
              })
              .join('')}
          </div>
        `
        }
      </section>

      <section class="card">
        <h3 style="margin:0 0 6px">${esc(t('prof_params_title'))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${esc(t('prof_params_desc'))}
        </p>
        <div class="row" style="gap:8px">
          <button type="button" class="btn outline sm" id="cab-open-settings-card">${esc(t('prof_open_settings'))}</button>
          <button type="button" class="btn outline sm" id="cab-open-placement">${esc(t('prof_check_level'))}</button>
        </div>
      </section>
    </div>
  `;

  slot.querySelector('#btn-signout')?.addEventListener('click', opts.onSignOut);
  slot.querySelector('#prof-open-settings')?.addEventListener('click', opts.onOpenSettings);
  slot.querySelector('#cab-open-settings-card')?.addEventListener('click', opts.onOpenSettings);
  slot.querySelector('#prof-open-live')?.addEventListener('click', opts.onOpenLive);
  slot.querySelector('#prof-open-teacher')?.addEventListener('click', () => opts.onOpenTeacher?.());
  slot.querySelector('#prof-open-admin')?.addEventListener('click', () => opts.onOpenAdmin?.());
  slot.querySelector('#cab-open-placement')?.addEventListener('click', () => opts.onOpenTab('exams'));
  slot.querySelector('#cab-rec-btn')?.addEventListener('click', recAction);

  const hwSlot = slot.querySelector<HTMLElement>('#student-groups-hw-slot');
  if (hwSlot) {
    await mountStudentHomeworkSection(hwSlot, {
      studentId: opts.userId,
      harakatMode: p?.harakat_mode || 'full',
      onChanged: async () => {
        if (opts.onProfileRefresh) await opts.onProfileRefresh();
      }
    });
  }
}
