import './styles/main.css';
import {
  fetchCurriculumOverview,
  fetchLessonBundle,
  getLocalLessonProgressMap,
  type CurriculumOverview
} from './core/api';
import { formatArabic, toArabicDigits } from './core/arabic';
import { audioPlayer } from './core/audio';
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
  activeLesson: LessonBundle | null;
  activeSkill: SkillType | null;
  skillExercises: Exercise[];
  userId: string | null;
  userEmail: string | null;
  profile: Profile | null;
  unreadNotifications: number;
  authMode: 'signin' | 'signup';
  flash: string | null;
}

const state: AppState = {
  loading: true,
  tab: window.location.hash === '#live' ? 'live' : 'program',
  overview: null,
  activeLesson: null,
  activeSkill: null,
  skillExercises: [],
  userId: null,
  userEmail: null,
  profile: null,
  unreadNotifications: 0,
  authMode: 'signin',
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

    const [overview, profRes, unreadRes] = await Promise.all([
      fetchCurriculumOverview(),
      user ? sb.from('profiles').select('*').eq('id', user.id).maybeSingle() : Promise.resolve({ data: null }),
      user
        ? sb
            .from('message_recipients')
            .select('message_id', { count: 'exact', head: true })
            .eq('student_id', user.id)
            .is('read_at', null)
        : Promise.resolve({ count: 0 })
    ]);

    state.overview = overview;
    state.profile = (profRes.data as Profile | null) ?? null;
    state.unreadNotifications = unreadRes.count ?? 0;
    settingsManager.syncFromProfile(state.profile);
  } catch (err) {
    state.flash = `Ошибка загрузки данных: ${(err as Error).message}`;
  } finally {
    state.loading = false;
    render();
  }
}

async function openLesson(lesson: Lesson): Promise<void> {
  state.loading = true;
  render();
  try {
    state.activeLesson = await fetchLessonBundle(lesson);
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
            : `<button type="button" class="btn outline sm" data-goto-tab="cabinet">Войти</button>`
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
        <button type="button" class="gear-btn" id="settings-btn" title="Настройки" aria-label="Настройки">
          ${ICON_GEAR}
        </button>
      </div>
      ${
        state.activeLesson
          ? ''
          : `
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${state.tab === 'program' ? 'active' : ''}" data-goto-tab="program">📚 Программа и уроки</button>
          <button type="button" class="nav-tab ${state.tab === 'words' ? 'active' : ''}" data-goto-tab="words">🗂 Слова и норма дня</button>
          <button type="button" class="nav-tab ${state.tab === 'skills' ? 'active' : ''}" data-goto-tab="skills">🎯 5 Навыков</button>
          <button type="button" class="nav-tab ${state.tab === 'exams' ? 'active' : ''}" data-goto-tab="exams">🎓 Экзамены и уровень</button>
          <button type="button" class="nav-tab ${state.tab === 'live' ? 'active' : ''}" data-goto-tab="live">📹 ${
            p?.role === 'teacher' || p?.role === 'admin' ? 'Видеокласс' : 'Эфир'
          }</button>
          <button type="button" class="nav-tab ${state.tab === 'cabinet' ? 'active' : ''}" data-goto-tab="cabinet">👤 Личный кабинет</button>
          ${
            p?.role === 'teacher' || p?.role === 'admin'
              ? `<button type="button" class="nav-tab ${state.tab === 'teacher' ? 'active' : ''}" data-goto-tab="teacher">👨‍🏫 Преподаватель</button>`
              : ''
          }
          <button type="button" class="nav-tab ${state.tab === 'admin' ? 'active' : ''}" data-goto-tab="admin">🎙 Админ и Аудиостудия</button>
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

  const l0Lesson = lessons.find((l) => l.lesson_type === 'alphabet');
  const l1Lesson = lessons.find((l) => l.lesson_type === 'standard');

  slot.innerHTML = `
    ${state.flash ? `<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${esc(state.flash)}</div>` : ''}

    <section class="hero">
      <div>
        <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">Arabic Room · Интерактивная платформа</span>
        <h1>Изучайте арабский язык системно — от первой буквы до первоисточников</h1>
        <p>Собственная 9-уровневая программа, живые диалоги, прописи, наглядная грамматика, 12 видов упражнений и выверенное исламское содержание.</p>
        <div class="row" style="margin-top:18px">
          ${
            l0Lesson
              ? `<button type="button" class="btn gold" data-open-lesson="${l0Lesson.id}">✍️ Открыть Уровень 0 (Письменность)</button>`
              : ''
          }
          ${
            l1Lesson
              ? `<button type="button" class="btn" style="background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4)" data-open-lesson="${l1Lesson.id}">📖 Открыть Уровень 1 (Урок 1)</button>`
              : ''
          }
          <button type="button" class="btn" style="background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4)" id="hero-open-norm">🗂 Ежедневная норма слов</button>
          <button type="button" class="btn" style="background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4)" id="hero-open-placement">🧭 Определить уровень</button>
        </div>
      </div>
      <div class="hero-ar ar">${formatArabic('بِسْمِ اللَّهِ نَبْدَأُ طَريقَ العَرَبِيَّةِ')}</div>
    </section>

    <h2 style="margin:28px 0 6px">Доступные уровни и уроки</h2>
    <p class="small muted" style="margin:0 0 16px">Выберите урок, чтобы пройти диалог, прописи, словарь, грамматику, упражнения и итоговую проверку без подсказок.</p>

    <div class="list-stack">
      ${levels
        .map((lv) => {
          const lvMods = modules.filter((m) => m.level_id === lv.id);
          return `
            <section class="card">
              <div class="row" style="justify-content:space-between">
                <span class="badge ${lv.status === 'published' ? 'ok' : ''}">
                  ${lv.cefr_hint ? esc(lv.cefr_hint) + ' · ' : ''}${lv.status === 'published' ? 'Открыт' : 'Черновик'}
                </span>
                <span class="ar" style="font-size:22px;color:var(--brand)">${toArabicDigits(lv.number)}</span>
              </div>
              <h3 style="margin:8px 0 2px;font-size:20px">${esc(lv.title)}</h3>
              ${lv.title_ar ? `<div class="ar muted" style="font-size:20px">${esc(lv.title_ar)}</div>` : ''}
              <p class="small muted" style="margin:6px 0 14px">${esc(lv.description || '')}</p>

              ${lvMods
                .map((mod) => {
                  const modChaps = chapters.filter((c) => c.module_id === mod.id);
                  return `
                    <div style="padding-top:12px;border-top:1px solid var(--border);margin-top:12px">
                      <div style="font-weight:800">${esc(mod.title)}</div>
                      ${modChaps
                        .map((ch) => {
                          const chLessons = lessons.filter((l) => l.chapter_id === ch.id);
                          return `
                            <div class="small muted" style="margin:6px 0 10px">${esc(ch.title)}</div>
                            <div class="list-stack">
                              ${chLessons
                                .map((les) => {
                                  const pr = progressMap[les.id];
                                  return `
                                    <div class="row" style="justify-content:space-between;padding:12px 14px;border-radius:14px;background:var(--bg);border:1px solid var(--border)">
                                      <div>
                                        <div style="font-weight:700">${esc(les.title)}</div>
                                        ${
                                          les.title_ar
                                            ? `<div class="ar small muted" style="font-size:18px">${esc(les.title_ar)}</div>`
                                            : ''
                                        }
                                        ${
                                          pr
                                            ? `<div class="small" style="margin-top:4px">
                                                 ${pr.golden ? '<span class="badge ok">⭐ Золотой урок</span>' : `<span class="badge">Лучший результат: ${pr.best_score}%</span>`}
                                               </div>`
                                            : ''
                                        }
                                      </div>
                                      <button type="button" class="btn sm" data-open-lesson="${les.id}">Открыть урок →</button>
                                    </div>
                                  `;
                                })
                                .join('')}
                            </div>
                          `;
                        })
                        .join('')}
                    </div>
                  `;
                })
                .join('')}
            </section>
          `;
        })
        .join('')}
    </div>
  `;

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
  if (!state.userEmail || !state.userId) {
    const isUp = state.authMode === 'signup';
    slot.innerHTML = `
      ${state.flash ? `<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${esc(state.flash)}</div>` : ''}
      <section class="card" style="max-width:520px;margin:0 auto">
        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <h3 style="margin:0">${isUp ? 'Регистрация в Arabic Room' : 'Вход в личный кабинет'}</h3>
          <button class="btn outline sm" type="button" id="toggle-auth">
            ${isUp ? 'Уже есть аккаунт' : 'Создать аккаунт'}
          </button>
        </div>
        <p class="small muted" style="margin:0 0 14px">
          Войдите, чтобы сохранять прогресс в облаке Supabase, проходить экзамены, синхронизировать устройства, вступить в группу преподавателя или управлять платформой.
        </p>
        <form id="auth-form">
          ${
            isUp
              ? `<div class="field"><label class="small">Имя и фамилия</label><input name="full_name" required minlength="2" placeholder="Например: Ясир Ахмадов" /></div>`
              : ''
          }
          <div class="field"><label class="small">Электронная почта</label><input name="email" type="email" required placeholder="name@example.com" /></div>
          <div class="field"><label class="small">Пароль</label><input name="password" type="password" required minlength="6" placeholder="Не менее 6 символов" /></div>
          <button class="btn" type="submit" style="width:100%">${isUp ? 'Зарегистрироваться' : 'Войти'}</button>
        </form>
      </section>
    `;

    slot.querySelector('#toggle-auth')?.addEventListener('click', () => {
      state.authMode = state.authMode === 'signin' ? 'signup' : 'signin';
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
      await window.addEventListener('hashchange', () => {
  if (window.location.hash === '#live' && state.tab !== 'live') {
    state.activeLesson = null;
    state.activeSkill = null;
    state.tab = 'live';
    render();
  }
});

bootstrap();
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
        state.overview = await fetchCurriculumOverview();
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
    await window.addEventListener('hashchange', () => {
  if (window.location.hash === '#live' && state.tab !== 'live') {
    state.activeLesson = null;
    state.activeSkill = null;
    state.tab = 'live';
    render();
  }
});

bootstrap();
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

    if (state.authMode === 'signup') {
      const { error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } }
      });
      state.flash = error
        ? `Ошибка регистрации: ${error.message}`
        : 'Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли.';
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      state.flash = error ? `Ошибка входа: ${error.message}` : null;
    }
    await window.addEventListener('hashchange', () => {
  if (window.location.hash === '#live' && state.tab !== 'live') {
    state.activeLesson = null;
    state.activeSkill = null;
    state.tab = 'live';
    render();
  }
});

bootstrap();
  } else if (form.id === 'join-group-form') {
    ev.preventDefault();
    const fd = new FormData(form);
    const code = String(fd.get('code') || '').trim();
    if (!code) return;
    const { error } = await sb.rpc('join_group', { p_code: code });
    state.flash = error ? `Ошибка: ${error.message}` : 'Вы успешно присоединились к учебной группе!';
    await window.addEventListener('hashchange', () => {
  if (window.location.hash === '#live' && state.tab !== 'live') {
    state.activeLesson = null;
    state.activeSkill = null;
    state.tab = 'live';
    render();
  }
});

bootstrap();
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

bootstrap();
