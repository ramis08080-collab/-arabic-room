import './styles/main.css';
import {
  fetchCurriculumOverview,
  fetchLessonBundle,
  getLocalLessonProgressMap,
  type CurriculumOverview
} from './core/api';
import { formatArabic, toArabicDigits } from './core/arabic';
import { audioPlayer } from './core/audio';
import { uiText } from './core/i18n';
import { sb } from './core/supabase';
import type { Exercise, Lesson, LessonBundle, Profile, SkillType } from './domain/types';
import { ExerciseRunner } from './engine/ExerciseRunner';
import { AdminView } from './features/admin/AdminView';
import { ExamsView } from './features/exams/ExamsView';
import { LiveClassroomView } from './features/live/LiveClassroomView';
import { ICON_GEAR, settingsManager } from './features/settings/SettingsManager';
import { WordsSrsView } from './features/srs/WordsSrsView';
import { mountStudentCabinetDashboard } from './features/student/CabinetDashboard';
import { LessonView } from './features/student/LessonView';
import { ICON_BELL, openNotificationsModal } from './features/student/NotificationsModal';
import { TeacherView } from './features/teacher/TeacherView';
import { esc } from './ui/helpers';

type MainTab = 'program' | 'words' | 'skills' | 'exams' | 'live' | 'cabinet' | 'teacher' | 'admin';
const adminView = new AdminView();
const wordsSrsView = new WordsSrsView();
const examsView = new ExamsView();
const teacherView = new TeacherView();
const liveClassroomView = new LiveClassroomView();

interface AppState {
  loading: boolean;
  tab: MainTab;
  overview: CurriculumOverview | null;
  selectedLevelId: number | null;
  activeModuleId: number | null;
  activeLesson: LessonBundle | null;
  activeSkill: SkillType | null;
  skillExercises: Exercise[];
  userId: string | null;
  userEmail: string | null;
  profile: Profile | null;
  unreadNotifications: number;
  authMode: 'signin' | 'signup' | 'forgot';
  passwordRecoveryMode: boolean;
  flash: string | null;
}

const initialRecovery =
  window.location.hash.includes('type=recovery') ||
  new URLSearchParams(window.location.search).get('type') === 'recovery';

const state: AppState = {
  loading: true,
  tab: initialRecovery ? 'cabinet' : window.location.hash === '#live' ? 'live' : 'program',
  overview: null,
  selectedLevelId: null,
  activeModuleId: null,
  activeLesson: null,
  activeSkill: null,
  skillExercises: [],
  userId: null,
  userEmail: null,
  profile: null,
  unreadNotifications: 0,
  authMode: 'signin',
  passwordRecoveryMode: initialRecovery,
  flash: null
};

function roleLabel(role?: string): string {
  if (role === 'admin') return 'Администратор';
  if (role === 'teacher') return 'Преподаватель';
  return 'Ученик';
}

async function bootstrap(): Promise<void> {
  settingsManager.init();
  state.loading = true;
  render();

  try {
    const { data: sessionData } = await sb.auth.getSession();
    const user = sessionData.session?.user ?? null;
    state.userId = user?.id ?? null;
    state.userEmail = user?.email ?? null;

    const profRes = user
      ? await sb.from('profiles').select('*').eq('id', user.id).maybeSingle()
      : { data: null };
    state.profile = (profRes.data as Profile | null) ?? null;
    settingsManager.syncFromProfile(state.profile);
    const activeLang = settingsManager.prefs.lang;

    const [overview, unreadRes] = await Promise.all([
      fetchCurriculumOverview(activeLang),
      user
        ? sb
            .from('message_recipients')
            .select('message_id', { count: 'exact', head: true })
            .eq('student_id', user.id)
            .is('read_at', null)
        : Promise.resolve({ count: 0 })
    ]);

    state.overview = overview;
    state.unreadNotifications = unreadRes.count ?? 0;
  } catch (err) {
    state.flash = `Ошибка загрузки данных: ${(err as Error).message}`;
  } finally {
    state.loading = false;
    render();
  }
}

async function openLesson(lesson: Lesson): Promise<void> {
  if (state.overview) {
    const ch = state.overview.chapters.find((c) => c.id === lesson.chapter_id);
    if (ch) {
      state.activeModuleId = ch.module_id;
      const mod = state.overview.modules.find((m) => m.id === ch.module_id);
      if (mod) state.selectedLevelId = mod.level_id;
    }
  }
  state.loading = true;
  render();
  try {
    state.activeLesson = await fetchLessonBundle(lesson, false, settingsManager.prefs.lang);
  } catch (err) {
    state.flash = `Не удалось открыть урок: ${(err as Error).message}`;
  } finally {
    state.loading = false;
    render();
    window.scrollTo(0, 0);
  }
}

async function startSkillTraining(skill: SkillType): Promise<void> {
  state.loading = true;
  render();
  try {
    const { data, error } = await sb
      .from('exercises')
      .select('*')
      .eq('skill', skill)
      .eq('status', 'published')
      .order('sort')
      .limit(12);
    if (error) throw error;
    state.activeSkill = skill;
    state.skillExercises = (data ?? []) as Exercise[];
  } catch (err) {
    state.flash = `Не удалось загрузить тренировку: ${(err as Error).message}`;
  } finally {
    state.loading = false;
    render();
  }
}

function render(): void {
  const root = document.getElementById('app');
  if (!root) return;

  const p = state.profile;
  const lg = settingsManager.prefs.lang;

  root.innerHTML = `
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span>Arabic Room</span>
        </div>
        ${
          state.userEmail
            ? `<span class="small muted">${esc(p?.full_name || state.userEmail)} · <b>${roleLabel(p?.role)}</b></span>`
            : `<button type="button" class="btn outline sm" data-goto-tab="cabinet">${esc(uiText(lg, 'sign_in'))}</button>`
        }
        ${
          state.userId
            ? `<button type="button" class="bell-btn" id="notif-bell-btn" title="Уведомления" aria-label="Уведомления">
                 ${ICON_BELL}
                 ${
                   state.unreadNotifications > 0
                     ? `<span class="bell-badge">${state.unreadNotifications > 9 ? '9+' : state.unreadNotifications}</span>`
                     : ''
                 }
               </button>`
            : ''
        }
        <button type="button" class="gear-btn" id="settings-btn" title="${esc(uiText(lg, 'settings'))}" aria-label="${esc(uiText(lg, 'settings'))}">
          ${ICON_GEAR}
        </button>
      </div>
      ${
        state.activeLesson
          ? ''
          : `
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${state.tab === 'program' ? 'active' : ''}" data-goto-tab="program">📚 ${esc(uiText(lg, 'nav_program'))}</button>
          <button type="button" class="nav-tab ${state.tab === 'words' ? 'active' : ''}" data-goto-tab="words">🗂 ${esc(uiText(lg, 'nav_words'))}</button>
          <button type="button" class="nav-tab ${state.tab === 'skills' ? 'active' : ''}" data-goto-tab="skills">🎯 ${esc(uiText(lg, 'nav_skills'))}</button>
          <button type="button" class="nav-tab ${state.tab === 'exams' ? 'active' : ''}" data-goto-tab="exams">🎓 ${esc(uiText(lg, 'nav_exams'))}</button>
          <button type="button" class="nav-tab ${state.tab === 'live' ? 'active' : ''}" data-goto-tab="live">📹 ${esc(
            p?.role === 'teacher' || p?.role === 'admin'
              ? uiText(lg, 'nav_live_teacher')
              : uiText(lg, 'nav_live_student')
          )}</button>
          <button type="button" class="nav-tab ${state.tab === 'cabinet' ? 'active' : ''}" data-goto-tab="cabinet">👤 ${esc(uiText(lg, 'nav_cabinet'))}</button>
          ${
            p?.role === 'teacher' || p?.role === 'admin'
              ? `<button type="button" class="nav-tab ${state.tab === 'teacher' ? 'active' : ''}" data-goto-tab="teacher">👨‍🏫 ${esc(uiText(lg, 'nav_teacher'))}</button>`
              : ''
          }
          <button type="button" class="nav-tab ${state.tab === 'admin' ? 'active' : ''}" data-goto-tab="admin">🎙 ${esc(uiText(lg, 'nav_admin'))}</button>
        </nav>
      `
      }
    </header>

    <main class="container" id="main-slot"></main>
  `;

  root.querySelector('#brand-home')?.addEventListener('click', () => {
    audioPlayer.stop();
    liveClassroomView.unmount();
    state.activeLesson = null;
    state.activeModuleId = null;
    state.activeSkill = null;
    state.tab = 'program';
    if (window.location.hash === '#live') history.replaceState(null, '', window.location.pathname);
    render();
  });

  root.querySelector('#notif-bell-btn')?.addEventListener('click', () => {
    if (!state.userId) return;
    openNotificationsModal({
      studentId: state.userId,
      onUnreadChanged: (cnt) => {
        state.unreadNotifications = cnt;
        const bellBtn = document.getElementById('notif-bell-btn');
        if (bellBtn) {
          bellBtn.innerHTML = `${ICON_BELL}${cnt > 0 ? `<span class="bell-badge">${cnt > 9 ? '9+' : cnt}</span>` : ''}`;
        }
      },
      onOpenHomework: () => {
        liveClassroomView.unmount();
        state.activeLesson = null;
        state.activeSkill = null;
        state.tab = 'cabinet';
        render();
      },
      onOpenLive: () => {
        state.activeLesson = null;
        state.activeSkill = null;
        state.tab = 'live';
        render();
      }
    });
  });

  root.querySelector('#settings-btn')?.addEventListener('click', () => {
    settingsManager.openModal({
      userId: state.userId,
      userEmail: state.userEmail,
      profile: state.profile,
      onProfileNameUpdated: (newName) => {
        if (state.profile) {
          state.profile.full_name = newName;
        }
        render();
      },
      onLanguageChanged: async (newLang) => {
        if (state.profile) state.profile.lang = newLang;
        state.overview = await fetchCurriculumOverview(newLang);
        if (state.activeLesson) {
          state.activeLesson = await fetchLessonBundle(state.activeLesson.lesson, true, newLang);
        }
        render();
      },
      onAccountDeleted: async () => {
        state.userId = null;
        state.userEmail = null;
        state.profile = null;
        state.unreadNotifications = 0;
        state.flash = 'Ваш аккаунт и связанные данные безвозвратно удалены.';
        render();
      }
    });
  });

  root.querySelectorAll<HTMLElement>('[data-goto-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      audioPlayer.stop();
      const nextTab = (btn.dataset.gotoTab as MainTab) || 'program';
      if (state.tab === 'live' && nextTab !== 'live') {
        liveClassroomView.unmount();
        if (window.location.hash === '#live') history.replaceState(null, '', window.location.pathname);
      }
      if (nextTab === 'program' && state.tab === 'program') {
        state.activeModuleId = null;
      }
      state.activeLesson = null;
      state.activeSkill = null;
      state.tab = nextTab;
      render();
    });
  });

  const slot = root.querySelector<HTMLElement>('#main-slot');
  if (!slot) return;

  if (state.loading) {
    slot.innerHTML = `<div class="card"><p class="muted" style="margin:0">Загрузка…</p></div>`;
    return;
  }

  if (state.activeLesson && state.overview) {
    new LessonView().mount(slot, {
      bundle: state.activeLesson,
      characters: state.overview.characters,
      studentId: state.userId,
      initialHarakat: state.profile?.harakat_mode || 'full',
      onBack: () => {
        state.activeLesson = null;
        render();
      },
      onProgressUpdated: () => {
        // Локальный и серверный прогресс сохранён
      }
    });
    return;
  }

  if (state.tab === 'program') {
    renderProgramTab(slot);
  } else if (state.tab === 'words') {
    wordsSrsView.mount(slot, {
      studentId: state.userId,
      profile: state.profile,
      harakatMode: state.profile?.harakat_mode || 'full',
      onRequireSignIn: () => {
        state.tab = 'cabinet';
        render();
      },
      onProfileUpdated: async () => {
        if (state.userId) {
          const { data } = await sb.from('profiles').select('*').eq('id', state.userId).maybeSingle();
          if (data) state.profile = data as Profile;
        }
      }
    });
  } else if (state.tab === 'skills') {
    renderSkillsTab(slot);
  } else if (state.tab === 'exams') {
    examsView.mount(slot, {
      studentId: state.userId,
      profile: state.profile,
      overview: state.overview,
      harakatMode: state.profile?.harakat_mode || 'full',
      onRequireSignIn: () => {
        state.tab = 'cabinet';
        render();
      },
      onProfileUpdated: async () => {
        if (state.userId) {
          const { data } = await sb.from('profiles').select('*').eq('id', state.userId).maybeSingle();
          if (data) state.profile = data as Profile;
        }
      }
    });
  } else if (state.tab === 'live') {
    liveClassroomView.mount(slot, {
      userId: state.userId,
      profile: state.profile,
      onRequireSignIn: () => {
        liveClassroomView.unmount();
        state.tab = 'cabinet';
        render();
      },
      onOpenJoinGroup: () => {
        liveClassroomView.unmount();
        state.tab = 'cabinet';
        render();
      },
      onOpenAudienceSettings: () => {
        liveClassroomView.unmount();
        teacherView.selectSubTab('live_audience');
        state.tab = 'teacher';
        render();
      }
    });
  } else if (state.tab === 'teacher') {
    if (!state.userId) {
      renderCabinetTab(slot);
    } else {
      teacherView.mount(slot, {
        userId: state.userId,
        profile: state.profile,
        overview: state.overview,
        onOpenLiveClassroom: () => {
          state.tab = 'live';
          render();
        }
      });
    }
  } else if (state.tab === 'admin') {
    renderAdminEntryTab(slot);
  } else {
    renderCabinetTab(slot);
  }
}

function renderProgramTab(slot: HTMLElement): void {
  const ov = state.overview;
  const lessons = ov?.lessons ?? [];
  const chapters = ov?.chapters ?? [];
  const modules = ov?.modules ?? [];
  const levels = ov?.levels ?? [];
  const progressMap = getLocalLessonProgressMap();

  // Определяем выбранный уровень по умолчанию (уровень профиля ученика или Уровень 1)
  if (state.selectedLevelId === null || !levels.some((lv) => lv.id === state.selectedLevelId)) {
    const profileLv = state.profile?.current_level_id
      ? levels.find((lv) => lv.id === state.profile?.current_level_id)
      : undefined;
    const lv1 = levels.find((lv) => lv.number === 1 && modules.some((m) => m.level_id === lv.id));
    const firstWithMods = levels.find((lv) => modules.some((m) => m.level_id === lv.id));
    state.selectedLevelId = (profileLv ?? lv1 ?? firstWithMods ?? levels[0])?.id ?? null;
  }

  // ==========================================================================
  // ЭКРАН ВНУТРИ ВЫБРАННОГО МОДУЛЯ (Вариант 1 — чистый список глав и уроков)
  // ==========================================================================
  const activeMod = state.activeModuleId !== null ? modules.find((m) => m.id === state.activeModuleId) : undefined;
  if (activeMod) {
    const parentLv = levels.find((lv) => lv.id === activeMod.level_id);
    const modChaps = chapters.filter((c) => c.module_id === activeMod.id);
    const modLessons = modChaps.flatMap((ch) => lessons.filter((l) => l.chapter_id === ch.id));
    const doneCount = modLessons.filter((l) => Boolean(progressMap[l.id])).length;
    const pct = modLessons.length > 0 ? Math.round((doneCount / modLessons.length) * 100) : 0;
    const objectives = Array.isArray(activeMod.objectives) ? activeMod.objectives : [];

    slot.innerHTML = `
      ${state.flash ? `<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${esc(state.flash)}</div>` : ''}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="back-to-modules">← Все модули</button>
        <div class="row" style="gap:8px">
          ${parentLv ? `<span class="badge">${esc(parentLv.code)} · ${esc(parentLv.title)}</span>` : ''}
          <span class="badge ok">Пройдено: ${doneCount} из ${modLessons.length} (${pct}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px">
          <div style="flex:1;min-width:220px">
            <h1 class="module-detail-title">${esc(activeMod.title)}</h1>
            ${activeMod.title_ar ? `<div class="ar" style="font-size:24px;color:var(--brand)">${esc(activeMod.title_ar)}</div>` : ''}
            ${activeMod.description ? `<p class="small muted" style="margin:8px 0 0">${esc(activeMod.description)}</p>` : ''}
          </div>
        </div>
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${pct}%"></div>
        </div>
        ${
          objectives.length > 0
            ? `
          <details class="mod-objectives">
            <summary class="small">🎯 Чему вы научитесь в этом модуле (${objectives.length})</summary>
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
            const chLessons = lessons.filter((l) => l.chapter_id === ch.id);
            const chDone = chLessons.filter((l) => Boolean(progressMap[l.id])).length;
            return `
              <section class="card chapter-group-card">
                <div class="chapter-group-head">
                  <div>
                    <div class="chapter-group-title">${esc(ch.title)}</div>
                    ${ch.theme ? `<div class="small muted">${esc(ch.theme)}</div>` : ''}
                  </div>
                  <span class="badge ${chDone === chLessons.length && chLessons.length > 0 ? 'ok' : ''}">
                    ${chDone}/${chLessons.length} ур.
                  </span>
                </div>

                <div class="list-stack" style="margin-top:10px">
                  ${chLessons
                    .map((les) => {
                      const pr = progressMap[les.id];
                      const typeBadge =
                        les.lesson_type === 'alphabet'
                          ? '✍️ Пропись'
                          : les.lesson_type === 'reading'
                            ? '📜 Текст'
                            : '📖 Диалог';
                      return `
                        <button type="button" class="lesson-row-btn" data-open-lesson="${les.id}">
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${typeBadge}</span>
                              <span class="small muted">~${les.estimated_min} мин</span>
                              ${
                                pr
                                  ? pr.golden
                                    ? `<span class="badge ok">⭐ ${pr.best_score}%</span>`
                                    : `<span class="badge">${pr.best_score}%</span>`
                                  : ''
                              }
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
              </section>
            `;
          })
          .join('')}
      </div>
    `;

    slot.querySelector('#back-to-modules')?.addEventListener('click', () => {
      state.activeModuleId = null;
      render();
      window.scrollTo(0, 0);
    });

    slot.querySelectorAll<HTMLElement>('[data-open-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.openLesson);
        const found = lessons.find((l) => l.id === id);
        if (found) openLesson(found);
      });
    });
    return;
  }

  // ==========================================================================
  // ГЛАВНЫЙ ЭКРАН ПРОГРАММЫ: КОМПАКТНЫЙ БАННЕР + ВЫБОР УРОВНЯ + КАРТОЧКИ МОДУЛЕЙ
  // ==========================================================================
  const activeLevel = levels.find((lv) => lv.id === state.selectedLevelId) ?? levels[0];
  const lvMods = activeLevel ? modules.filter((m) => m.level_id === activeLevel.id) : [];

  // Находим следующий непройденный урок выбранного уровня для кнопки «Продолжить»
  const lvLessons = lvMods.flatMap((m) =>
    chapters.filter((c) => c.module_id === m.id).flatMap((c) => lessons.filter((l) => l.chapter_id === c.id))
  );
  const nextLesson = lvLessons.find((l) => !progressMap[l.id]) ?? lvLessons[0];

  slot.innerHTML = `
    ${state.flash ? `<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${esc(state.flash)}</div>` : ''}

    <section class="hero hero-compact">
      <div>
        <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">Arabic Room · Образовательная система</span>
        <h1>Системный путь от первой буквы до первоисточников</h1>
        <p class="hero-sub">Выберите уровень и откройте нужный модуль — все уроки, диалоги, книжные тексты и проверки аккуратно собраны внутри модулей.</p>
        <div class="row hero-actions">
          ${
            nextLesson
              ? `<button type="button" class="btn gold sm" data-open-lesson="${nextLesson.id}">▶ ${
                  progressMap[nextLesson.id] ? 'Повторить' : 'Начать'
                }: ${esc(nextLesson.title.split('·')[0].trim())}</button>`
              : ''
          }
          <button type="button" class="btn sm" style="background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.38)" id="hero-open-norm">🗂 Норма дня</button>
          <button type="button" class="btn sm" style="background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.38)" id="hero-open-placement">🧭 Определить уровень</button>
        </div>
      </div>
      <div class="hero-ar ar">${formatArabic('بِسْمِ اللَّهِ نَبْدَأُ طَريقَ العَرَبِيَّةِ')}</div>
    </section>

    <div class="level-switcher-wrap">
      <div class="small muted" style="font-weight:700;margin-bottom:8px">Выберите уровень обучения:</div>
      <div class="level-pills" role="tablist" aria-label="Уровни программы">
        ${levels
          .map((lv) => {
            const mCount = modules.filter((m) => m.level_id === lv.id).length;
            const isSelected = activeLevel?.id === lv.id;
            const isReady = lv.status === 'published' && mCount > 0;
            return `
              <button
                type="button"
                role="tab"
                aria-selected="${isSelected}"
                class="level-pill ${isSelected ? 'active' : ''} ${isReady ? '' : 'soon'}"
                data-select-level="${lv.id}"
              >
                <span class="level-pill-code">${esc(lv.code)}</span>
                <span class="level-pill-name">${esc(lv.title.replace(/^Уровень\s*\d+\s*·\s*/i, ''))}</span>
                ${isReady ? `<span class="level-pill-cnt">${mCount} мод.</span>` : `<span class="level-pill-cnt">Скоро</span>`}
              </button>
            `;
          })
          .join('')}
      </div>
    </div>

    ${
      activeLevel
        ? `
      <div class="active-level-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ${activeLevel.status === 'published' && lvMods.length > 0 ? 'ok' : ''}">
              ${activeLevel.cefr_hint ? esc(activeLevel.cefr_hint) + ' · ' : ''}${
                activeLevel.status === 'published' && lvMods.length > 0 ? `${lvLessons.length} уроков доступно` : 'В разработке'
              }
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${toArabicDigits(activeLevel.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${esc(activeLevel.title)}</h2>
          ${activeLevel.description ? `<p class="small muted" style="margin:4px 0 0">${esc(activeLevel.description)}</p>` : ''}
        </div>
      </div>

      ${
        lvMods.length > 0
          ? `
        <div class="modules-grid">
          ${lvMods
            .map((mod) => {
              const modChaps = chapters.filter((c) => c.module_id === mod.id);
              const modLessons = modChaps.flatMap((ch) => lessons.filter((l) => l.chapter_id === ch.id));
              const doneCount = modLessons.filter((l) => Boolean(progressMap[l.id])).length;
              const goldenCount = modLessons.filter((l) => Boolean(progressMap[l.id]?.golden)).length;
              const pct = modLessons.length > 0 ? Math.round((doneCount / modLessons.length) * 100) : 0;
              return `
                <button type="button" class="card module-card" data-open-module="${mod.id}">
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${modChaps.length} гл. · ${modLessons.length} ур.</span>
                    ${
                      goldenCount > 0
                        ? `<span class="badge ok">⭐ ${goldenCount}</span>`
                        : doneCount > 0
                          ? `<span class="badge ok">${pct}%</span>`
                          : `<span class="small muted">Модуль ${mod.number}</span>`
                    }
                  </div>
                  <div class="module-card-title">${esc(mod.title)}</div>
                  ${mod.title_ar ? `<div class="ar module-card-ar">${esc(mod.title_ar)}</div>` : ''}
                  ${mod.description ? `<p class="small muted module-card-desc">${esc(mod.description)}</p>` : ''}

                  <div class="module-card-footer">
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${pct}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">Пройдено: <b>${doneCount}</b> из ${modLessons.length}</span>
                      <span class="module-card-cta">Открыть уроки →</span>
                    </div>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      `
          : `
        <div class="card" style="margin-top:12px">
          <p class="muted" style="margin:0">
            Модули для <b>${esc(activeLevel.title)}</b> готовятся к публикации по утверждённой методической программе. Пока выберите открытые уровни <b>L0</b> или <b>L1</b> выше.
          </p>
        </div>
      `
      }
    `
        : ''
    }
  `;

  slot.querySelectorAll<HTMLElement>('[data-select-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedLevelId = Number(btn.dataset.selectLevel);
      state.activeModuleId = null;
      render();
    });
  });

  slot.querySelectorAll<HTMLElement>('[data-open-module]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeModuleId = Number(btn.dataset.openModule);
      render();
      window.scrollTo(0, 0);
    });
  });

  slot.querySelectorAll<HTMLElement>('[data-open-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.openLesson);
      const found = lessons.find((l) => l.id === id);
      if (found) openLesson(found);
    });
  });

  slot.querySelector('#hero-open-norm')?.addEventListener('click', () => {
    state.tab = 'words';
    render();
  });

  slot.querySelector('#hero-open-placement')?.addEventListener('click', () => {
    state.tab = 'exams';
    render();
  });
}

function renderSkillsTab(slot: HTMLElement): void {
  const skills: Array<{ key: SkillType; icon: string; title: string; desc: string }> = [
    { key: 'listening', icon: '🎧', title: 'Аудирование', desc: 'Восприятие живой арабской речи, диалогов и аудиодиктантов на слух.' },
    { key: 'speaking', icon: '🎙', title: 'Говорение', desc: 'Произношение звуков (махрадж), повторение за диктором и построение фраз по ситуации.' },
    { key: 'reading', icon: '📖', title: 'Чтение', desc: 'От букв, соединений и огласовок — к осмысленному чтению текстов.' },
    { key: 'writing', icon: '✍️', title: 'Письмо', desc: 'Сопоставление букв, перевод предложений и самостоятельная письменная практика.' },
    { key: 'grammar_vocab', icon: '📐', title: 'Грамматика и словарь', desc: 'Закрепление лексики, корней, согласования рода и грамматических моделей.' }
  ];

  if (state.activeSkill) {
    const info = skills.find((s) => s.key === state.activeSkill);
    slot.innerHTML = `
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="skill-back">← Все 5 направлений</button>
        <span class="badge ok">${info?.icon || ''} ${esc(info?.title || '')}</span>
      </div>
      <div id="skill-runner"></div>
    `;
    slot.querySelector('#skill-back')?.addEventListener('click', () => {
      state.activeSkill = null;
      render();
    });
    const runnerBox = slot.querySelector<HTMLElement>('#skill-runner');
    if (runnerBox) {
      new ExerciseRunner().mount(runnerBox, {
        exercises: state.skillExercises,
        harakatMode: state.profile?.harakat_mode || 'full',
        finalCheckMode: false
      });
    }
    return;
  }

  slot.innerHTML = `
    <h1 style="margin:0 0 6px">Пять направлений обучения</h1>
    <p class="muted small" style="margin:0 0 18px">Выберите отдельное направление для целевой тренировки конкретного языкового навыка.</p>
    <div class="grid">
      ${skills
        .map(
          (s) => `
        <article class="card">
          <div style="font-size:30px">${s.icon}</div>
          <h3>${esc(s.title)}</h3>
          <p class="small muted" style="margin:6px 0 14px">${esc(s.desc)}</p>
          <button type="button" class="btn outline sm" data-start-skill="${s.key}">Тренировать →</button>
        </article>
      `
        )
        .join('')}
    </div>
  `;

  slot.querySelectorAll<HTMLElement>('[data-start-skill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      startSkillTraining(btn.dataset.startSkill as SkillType);
    });
  });
}

function renderCabinetTab(slot: HTMLElement): void {
  if (state.passwordRecoveryMode) {
    slot.innerHTML = `
      ${state.flash ? `<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${esc(state.flash)}</div>` : ''}
      <section class="card" style="max-width:520px;margin:0 auto">
        <h3 style="margin:0 0 8px">🔑 Установка нового пароля</h3>
        <p class="small muted" style="margin:0 0 14px">
          Придумайте новый надёжный пароль для вашего аккаунта Arabic Room (не менее 6 символов).
        </p>
        <form id="new-password-form">
          <div class="field">
            <label class="small">Новый пароль</label>
            <input name="new_password" type="password" required minlength="6" autocomplete="new-password" placeholder="Не менее 6 символов" />
          </div>
          <div class="field">
            <label class="small">Повторите новый пароль</label>
            <input name="confirm_password" type="password" required minlength="6" autocomplete="new-password" placeholder="Повторите пароль" />
          </div>
          <div class="row" style="gap:8px">
            <button class="btn" type="submit" style="flex:1">Сохранить новый пароль</button>
            <button class="btn outline" type="button" id="cancel-recovery">Отмена</button>
          </div>
        </form>
      </section>
    `;

    slot.querySelector('#cancel-recovery')?.addEventListener('click', () => {
      state.passwordRecoveryMode = false;
      state.flash = null;
      if (window.location.hash.includes('type=recovery')) {
        history.replaceState(null, '', window.location.pathname);
      }
      render();
    });
    return;
  }

  if (!state.userEmail || !state.userId) {
    const isUp = state.authMode === 'signup';
    const isForgot = state.authMode === 'forgot';
    slot.innerHTML = `
      ${state.flash ? `<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${esc(state.flash)}</div>` : ''}
      <section class="card" style="max-width:520px;margin:0 auto">
        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <h3 style="margin:0">
            ${
              isForgot
                ? 'Восстановление пароля'
                : isUp
                ? 'Регистрация в Arabic Room'
                : 'Вход в личный кабинет'
            }
          </h3>
          ${
            isForgot
              ? `<button class="btn outline sm" type="button" id="back-to-signin">← Назад ко входу</button>`
              : `<button class="btn outline sm" type="button" id="toggle-auth">
                   ${isUp ? 'Уже есть аккаунт' : 'Создать аккаунт'}
                 </button>`
          }
        </div>
        <p class="small muted" style="margin:0 0 14px">
          ${
            isForgot
              ? 'Укажите адрес электронной почты вашего аккаунта — мы отправим ссылку для установки нового пароля.'
              : 'Войдите, чтобы сохранять прогресс в облаке Supabase, проходить экзамены, синхронизировать устройства, вступить в группу преподавателя или подключиться к Видеоклассу.'
          }
        </p>
        <form id="auth-form">
          ${
            isUp
              ? `<div class="field"><label class="small">Имя и фамилия</label><input name="full_name" required minlength="2" placeholder="Например: Ясир Ахмадов" /></div>`
              : ''
          }
          <div class="field"><label class="small">Электронная почта</label><input name="email" type="email" required placeholder="name@example.com" /></div>
          ${
            isForgot
              ? ''
              : `<div class="field"><label class="small">Пароль</label><input name="password" type="password" required minlength="6" placeholder="Не менее 6 символов" /></div>`
          }
          <button class="btn" type="submit" style="width:100%">
            ${isForgot ? 'Отправить ссылку для сброса пароля' : isUp ? 'Зарегистрироваться' : 'Войти'}
          </button>
          ${
            !isUp && !isForgot
              ? `<div class="row" style="justify-content:space-between;margin-top:12px">
                   <button type="button" class="btn outline sm" id="goto-forgot">Забыли пароль?</button>
                   <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">Политика конфиденциальности</a>
                 </div>`
              : `<div style="text-align:center;margin-top:12px">
                   <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">Политика конфиденциальности</a>
                 </div>`
          }
        </form>
      </section>
    `;

    slot.querySelector('#toggle-auth')?.addEventListener('click', () => {
      state.authMode = state.authMode === 'signin' ? 'signup' : 'signin';
      state.flash = null;
      render();
    });
    slot.querySelector('#goto-forgot')?.addEventListener('click', () => {
      state.authMode = 'forgot';
      state.flash = null;
      render();
    });
    slot.querySelector('#back-to-signin')?.addEventListener('click', () => {
      state.authMode = 'signin';
      state.flash = null;
      render();
    });
    return;
  }

  slot.innerHTML = `<div class="card"><p class="muted" style="margin:0">Загрузка личного кабинета…</p></div>`;
  mountStudentCabinetDashboard(slot, {
    userId: state.userId,
    userEmail: state.userEmail,
    profile: state.profile,
    overview: state.overview,
    flash: state.flash,
    onSignOut: async () => {
      await sb.auth.signOut();
      state.userId = null;
      state.userEmail = null;
      state.profile = null;
      state.flash = 'Вы вышли из аккаунта.';
      render();
    },
    onClaimAdmin: async () => {
      const { error } = await sb.rpc('claim_initial_admin');
      state.flash = error
        ? `Не удалось назначить администратора: ${error.message}`
        : 'Роль Администратора успешно назначена вашему аккаунту!';
      await bootstrap();
    },
    onOpenTab: (t) => {
      state.tab = t;
      state.flash = null;
      render();
    },
    onOpenLesson: (les) => {
      state.flash = null;
      openLesson(les);
    },
    onProfileRefresh: async () => {
      if (state.userId) {
        const { data } = await sb.from('profiles').select('*').eq('id', state.userId).maybeSingle();
        if (data) state.profile = data as Profile;
      }
    }
  });
}

function renderAdminEntryTab(slot: HTMLElement): void {
  const role = state.profile?.role;
  if (role === 'admin' || role === 'teacher') {
    adminView.mount(slot, {
      profile: state.profile,
      onCurriculumChanged: async () => {
        state.overview = await fetchCurriculumOverview(settingsManager.prefs.lang);
      }
    });
    return;
  }

  if (!state.userEmail) {
    slot.innerHTML = `
      <div class="card" style="max-width:560px;margin:0 auto 16px;border-color:var(--brand)">
        <h3 style="margin:0 0 6px">🎙 Вход в Админ-панель и Аудиостудию</h3>
        <p class="small muted" style="margin:0">
          Зарегистрируйтесь или войдите ниже (займёт 10 секунд), затем нажмите кнопку <b>«Стать Администратором»</b>, чтобы записывать живой голос с микрофона, управлять уроками, проверять исламские источники и импортировать материалы.
        </p>
      </div>
      <div id="admin-auth-slot"></div>
    `;
    const authSlot = slot.querySelector<HTMLElement>('#admin-auth-slot');
    if (authSlot) renderCabinetTab(authSlot);
    return;
  }

  slot.innerHTML = `
    <div class="card" style="max-width:560px;margin:0 auto">
      <h3 style="margin:0 0 8px">Активация прав Администратора</h3>
      <p class="small muted" style="margin:0 0 14px">
        Вы вошли как <b>${esc(state.profile?.full_name || state.userEmail)}</b> (текущая роль: <b>${roleLabel(role)}</b>).
        Если вы владелец проекта и первый администратор ещё не назначен, нажмите кнопку ниже:
      </p>
      <button type="button" class="btn gold" id="adm-claim-now">Стать Администратором и открыть Аудиостудию</button>
    </div>
  `;

  slot.querySelector('#adm-claim-now')?.addEventListener('click', async () => {
    const { error } = await sb.rpc('claim_initial_admin');
    state.flash = error
      ? `Не удалось назначить администратора: ${error.message}`
      : '✓ Права Администратора активированы!';
    await bootstrap();
  });
}

document.addEventListener('submit', async (ev) => {
  const form = ev.target as HTMLFormElement;
  if (form.id === 'auth-form') {
    ev.preventDefault();
    const fd = new FormData(form);
    const email = String(fd.get('email') || '').trim();
    const password = String(fd.get('password') || '');
    const fullName = String(fd.get('full_name') || '').trim();

    if (state.authMode === 'forgot') {
      const redirectTo = `${window.location.origin}${window.location.pathname}`;
      const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo });
      state.flash = error
        ? `Не удалось отправить письмо: ${error.message}`
        : '✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).';
      state.authMode = 'signin';
      render();
      return;
    }

    if (state.authMode === 'signup') {
      const { error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName, lang: settingsManager.prefs.lang } }
      });
      state.flash = error
        ? `Ошибка регистрации: ${error.message}`
        : 'Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли.';
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      state.flash = error ? `Ошибка входа: ${error.message}` : null;
    }
    await bootstrap();
  } else if (form.id === 'new-password-form') {
    ev.preventDefault();
    const fd = new FormData(form);
    const p1 = String(fd.get('new_password') || '');
    const p2 = String(fd.get('confirm_password') || '');
    if (p1.length < 6) {
      state.flash = 'Пароль должен содержать не менее 6 символов.';
      render();
      return;
    }
    if (p1 !== p2) {
      state.flash = 'Введённые пароли не совпадают.';
      render();
      return;
    }
    const { error } = await sb.auth.updateUser({ password: p1 });
    if (error) {
      state.flash = `Ошибка обновления пароля: ${error.message}`;
      render();
      return;
    }
    state.passwordRecoveryMode = false;
    state.flash = '✓ Новый пароль успешно сохранён!';
    if (window.location.hash.includes('type=recovery')) {
      history.replaceState(null, '', window.location.pathname);
    }
    await bootstrap();
  } else if (form.id === 'join-group-form') {
    ev.preventDefault();
    const fd = new FormData(form);
    const code = String(fd.get('code') || '').trim();
    if (!code) return;
    const { error } = await sb.rpc('join_group', { p_code: code });
    state.flash = error ? `Ошибка: ${error.message}` : 'Вы успешно присоединились к учебной группе!';
    await bootstrap();
  }
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

window.addEventListener('hashchange', () => {
  if (window.location.hash === '#live' && state.tab !== 'live') {
    state.activeLesson = null;
    state.activeSkill = null;
    state.tab = 'live';
    render();
  }
});

sb.auth.onAuthStateChange((event) => {
  if (event === 'PASSWORD_RECOVERY') {
    state.passwordRecoveryMode = true;
    state.activeLesson = null;
    state.activeSkill = null;
    state.tab = 'cabinet';
    render();
  }
});

bootstrap();
