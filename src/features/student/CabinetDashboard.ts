import { getLocalLessonProgressMap, type CurriculumOverview } from '../../core/api';
import { sb } from '../../core/supabase';
import type { Lesson, Profile } from '../../domain/types';
import { esc } from '../../ui/helpers';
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
    flash: string | null;
    onSignOut: () => Promise<void>;
    onClaimAdmin: () => Promise<void>;
    onOpenTab: (tab: 'program' | 'words' | 'exams') => void;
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

  const completedLessonIds = new Set<number>();
  const goldenLessonIds = new Set<number>();

  for (const [lidStr, loc] of Object.entries(localProg)) {
    const lid = Number(lidStr);
    if (loc.best_score >= 70) completedLessonIds.add(lid);
    if (loc.golden) goldenLessonIds.add(lid);
  }
  for (const sl of serverLessons) {
    if (sl.best_score >= 70 || sl.completed_at) completedLessonIds.add(sl.lesson_id);
    if (sl.golden) goldenLessonIds.add(sl.lesson_id);
  }

  const allLessons = (ov?.lessons ?? []).filter((l) => l.status === 'published');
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
    ov?.levels.find((lv) => lv.number === 0) ||
    null;
  const curModule =
    ov?.modules.find((m) => m.id === p?.current_module_id) ||
    ov?.modules.find((m) => m.level_id === curLevel?.id) ||
    null;

  // Умная персональная рекомендация (п. 13 ТЗ)
  const nextUnfinishedLesson = allLessons.find((l) => !completedLessonIds.has(l.id)) || allLessons[0] || null;
  let recBadge = 'Персональная рекомендация';
  let recTitle = 'Продолжайте движение по программе';
  let recDesc = 'Выберите следующий урок или выполните тренировку слов.';
  let recBtnLabel = 'К программе →';
  let recAction: () => void = () => opts.onOpenTab('program');

  if (!p?.placement_completed_at) {
    recBadge = 'Шаг 1 · Определение уровня';
    recTitle = 'Пройдите Вступительное тестирование';
    recDesc =
      'Узнайте свой точный стартовый уровень (от письменности Уровня 0 до среднего Уровня 5), чтобы не тратить время на уже знакомые темы.';
    recBtnLabel = '🧭 Определить мой уровень →';
    recAction = () => opts.onOpenTab('exams');
  } else if (!p?.daily_goal || !normDoneToday) {
    recBadge = 'Ежедневная привычка';
    recTitle = p?.daily_goal ? 'Закройте сегодняшнюю Ежедневную норму слов' : 'Выберите комфортный темп изучения слов';
    recDesc = 'Интервальное повторение закрепляет лексику в долговременной памяти и приносит +50 очков опыта в день.';
    recBtnLabel = '🗂 Открыть Ежедневную норму →';
    recAction = () => opts.onOpenTab('words');
  } else if (nextUnfinishedLesson && !completedLessonIds.has(nextUnfinishedLesson.id)) {
    recBadge = 'Следующий урок по программе';
    recTitle = nextUnfinishedLesson.title;
    recDesc = 'Пройдите диалог, словарь, грамматику и закройте итоговую проверку на 90%+, чтобы урок стал золотым.';
    recBtnLabel = '📖 Открыть урок →';
    recAction = () => opts.onOpenLesson(nextUnfinishedLesson);
  } else {
    recBadge = 'Контроль знаний';
    recTitle = 'Проверьте себя на экзамене главы или модуля';
    recDesc = 'Все доступные уроки пройдены — закрепите успех контрольным экзаменом с таймером (+40 очков).';
    recBtnLabel = '🎓 Перейти к экзаменам →';
    recAction = () => opts.onOpenTab('exams');
  }

  const roleText = p?.role === 'admin' ? 'Администратор' : p?.role === 'teacher' ? 'Преподаватель' : 'Ученик';

  slot.innerHTML = `
    ${opts.flash ? `<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${esc(opts.flash)}</div>` : ''}

    <!-- Шапка профиля -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between">
        <div>
          <div class="row" style="gap:8px">
            <span class="badge ok">Режим: ${p?.study_mode === 'group' ? 'В группе с преподавателем' : 'Самостоятельное обучение'}</span>
            <span class="badge">${roleText}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${esc(p?.full_name || opts.userEmail)}</h1>
          <p class="small muted" style="margin:0">
            Текущий уровень: <b style="color:var(--ink)">${esc(curLevel?.title || 'Уровень 0')}</b>
            ${curModule ? ` · Изучаемый модуль: <b style="color:var(--ink)">${esc(curModule.title)}</b>` : ''}
          </p>
        </div>
        <div class="row">
          <button type="button" class="btn outline sm" id="cab-open-placement">🧭 Сменить / проверить уровень</button>
          <button type="button" class="btn outline sm" id="btn-signout">Выйти</button>
        </div>
      </div>

      <!-- Прогресс прохождения доступной программы -->
      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>Процент прохождения доступных уроков</span>
          <b>${completedLessonIds.size} из ${allLessons.length} уроков (${completionPct}%)</b>
        </div>
        <div class="progress-track"><i style="width:${completionPct}%;background:var(--ok)"></i></div>
      </div>
    </section>

    <!-- Персональная рекомендация -->
    <section class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)">
      <div class="row" style="justify-content:space-between">
        <div>
          <span class="badge ok">${esc(recBadge)}</span>
          <h3 style="margin:8px 0 4px">${esc(recTitle)}</h3>
          <p class="small muted" style="margin:0">${esc(recDesc)}</p>
        </div>
        <button type="button" class="btn gold" id="cab-rec-btn">${esc(recBtnLabel)}</button>
      </div>
    </section>

    <!-- Ключевые показатели ученика (п. 13 ТЗ) -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">Пройдено уроков</div>
        <div style="font-size:30px;font-weight:800">${completedLessonIds.size}</div>
        <div class="small muted">Золотых уроков (90%+): <b>${goldenLessonIds.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Словарный запас</div>
        <div style="font-size:30px;font-weight:800;color:var(--ok)">${learnedWordsCount}</div>
        <div class="small muted">Выучено · На закреплении: <b>${learningWordsCount}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Экзамены и зачёты</div>
        <div style="font-size:30px;font-weight:800">${passedExamsCount}</div>
        <div class="small muted">Успешно сдано · Попыток: <b>${examAttempts.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Ежедневная активность</div>
        <div style="font-size:30px;font-weight:800;color:var(--brand)">🔥 ${p?.streak ?? 0} дн.</div>
        <div class="small muted">Всего очков: <b>${p?.xp ?? 0}</b> · За сегодня: <b>+${todayXp}</b></div>
      </div>
    </div>

    <!-- Учебные группы преподавателя и домашние задания (Этап 7.4) -->
    <div id="student-groups-hw-slot"></div>

    <!-- История занятий и управление -->
    <div class="srs-top-cards">
      <section class="card">
        <h3 style="margin:0 0 10px">📅 История занятий и активности</h3>
        ${
          xpHistory.length === 0 && examAttempts.length === 0
            ? `<p class="small muted" style="margin:0">Завершите первый урок, ежедневную норму, домашнее задание или вступительный тест — здесь появится хронология ваших занятий.</p>`
            : `
          <div class="list-stack">
            ${xpHistory
              .map((item) => {
                const dt = new Date(item.created_at).toLocaleString('ru-RU', {
                  day: '2-digit',
                  month: 'short',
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

      ${
        p && p.role !== 'admin'
          ? `
        <section class="card">
          <h3 style="margin:0 0 6px">Управление платформой</h3>
          <p class="small muted" style="margin:0 0 10px">Для первого владельца проекта (пока администратор не назначен):</p>
          <button type="button" class="btn gold sm" id="btn-claim-admin">Стать Администратором</button>
        </section>
      `
          : `
        <section class="card">
          <h3 style="margin:0 0 6px">Совет по эффективному обучению</h3>
          <p class="small muted" style="margin:0">
            Сочетайте прохождение новых уроков с <b>Ежедневной нормой слов</b> и письменной практикой в тетради — моторная память руки при письме справа налево ускоряет запоминание арабских корней в 2–3 раза.
          </p>
        </section>
      `
      }
    </div>
  `;

  slot.querySelector('#btn-signout')?.addEventListener('click', opts.onSignOut);
  slot.querySelector('#btn-claim-admin')?.addEventListener('click', opts.onClaimAdmin);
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
