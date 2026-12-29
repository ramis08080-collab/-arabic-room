import './styles/main.css';
import {
  fetchCurriculumOverview,
  fetchLessonBundle,
  mergeExercisePayload,
  type CurriculumOverview
} from './core/api';
import { audioPlayer } from './core/audio';
import { APP_LANGUAGES, type AppLang, uiText } from './core/i18n';
import {
  getAuthRedirectUrl,
  getNativePlatform,
  initNativeBridge,
  registerNativePush,
  startOAuthSignIn,
  unregisterNativePush,
  type PushTapPayload
} from './core/nativeBridge';
import {
  fetchProgressionState,
  launchTargetedWordsWorkout,
  type ProgressionState
} from './core/progression';
import {
  getOfflineProfile,
  isBrowserOnline,
  saveOfflineProfile,
  startOfflineSyncWatcher,
  subscribeOfflineStatus
} from './core/offlineManager';
import { startPresence, stopPresence } from './core/presence';
import { sb } from './core/supabase';
import type { Exercise, Lesson, LessonBundle, Profile, SkillType } from './domain/types';
import { AdminView } from './features/admin/AdminView';
import { fetchTotalUnreadChatCount, subscribeChatRealtime } from './features/chat/chatApi';
import { startGlobalIncomingCallWatcher } from './features/chat/CallModal';
import { unregisterNativeVoipAndApnsTokens } from './features/chat/nativeCallBridge';
import { closeChatOverlay, handleChatBackPress, openChatOverlay } from './features/chat/ChatOverlay';
import { ExamsView } from './features/exams/ExamsView';
import { mountHomeView, rememberLastOpenedLesson } from './features/home/HomeView';
import { LiveClassroomView } from './features/live/LiveClassroomView';
import { mountPracticeView, type PracticeSubTab } from './features/practice/PracticeView';
import { ICON_GEAR, settingsManager } from './features/settings/SettingsManager';
import { WordsSrsView } from './features/srs/WordsSrsView';
import { mountStudentCabinetDashboard } from './features/student/CabinetDashboard';
import { LessonView } from './features/student/LessonView';
import { ICON_BELL, openNotificationsModal } from './features/student/NotificationsModal';
import { renderStudyView } from './features/study/StudyView';
import {
  stopActiveListeningAudio,
  syncListeningProgressFromServer
} from './features/study/ListeningComprehensionCard';
import { TeacherView } from './features/teacher/TeacherView';
import { esc } from './ui/helpers';
import {
  ICON_NAV_ADMIN,
  ICON_NAV_EXAMS,
  ICON_NAV_HOME,
  ICON_NAV_LIVE,
  ICON_NAV_PRACTICE,
  ICON_NAV_PROFILE,
  ICON_NAV_STUDY,
  ICON_NAV_TEACHER
} from './ui/navIcons';

export type MainTab = 'home' | 'study' | 'practice' | 'exams' | 'profile' | 'live' | 'teacher' | 'admin';

const adminView = new AdminView();
const wordsSrsView = new WordsSrsView();
const examsView = new ExamsView();
const teacherView = new TeacherView();
const liveClassroomView = new LiveClassroomView();

let chatBadgeUnsub: (() => void) | null = null;

function updateChatBadgeDom(cnt: number): void {
  const chatBtn = document.getElementById('chat-open-btn');
  if (chatBtn) {
    chatBtn.innerHTML = `<span class="chat-pill-label">Чат</span>${cnt > 0 ? `<span class="bell-badge">${cnt > 99 ? '99+' : cnt}</span>` : ''}`;
  }
}

let incomingCallUnsub: (() => void) | null = null;

function stopChatBadgeRealtime(): void {
  stopPresence();
  if (chatBadgeUnsub) {
    chatBadgeUnsub();
    chatBadgeUnsub = null;
  }
  if (incomingCallUnsub) {
    incomingCallUnsub();
    incomingCallUnsub = null;
  }
}

function startChatBadgeRealtime(): void {
  stopChatBadgeRealtime();
  if (!state.userId) return;
  const hideOnline = (state.profile as (Profile & { hide_online_status?: boolean }) | null)?.hide_online_status;
  startPresence(state.userId, hideOnline);
  incomingCallUnsub = startGlobalIncomingCallWatcher(state.userId);
  chatBadgeUnsub = subscribeChatRealtime(async () => {
    if (!state.userId) return;
    const cnt = await fetchTotalUnreadChatCount();
    state.unreadChat = cnt;
    updateChatBadgeDom(cnt);
  }, state.userId);
}

interface AppState {
  loading: boolean;
  tab: MainTab;
  practiceSubTab: PracticeSubTab;
  overview: CurriculumOverview | null;
  progression: ProgressionState | null;
  focusExamId: string | null;
  autoStartPlacement: boolean;
  selectedLevelId: number | null;
  activeModuleId: number | null;
  activeLesson: LessonBundle | null;
  activeLessonReturnTab: MainTab;
  activeSkill: SkillType | null;
  skillExercises: Exercise[];
  listeningCompExercises: Exercise[];
  userId: string | null;
  userEmail: string | null;
  profile: Profile | null;
  unreadNotifications: number;
  unreadChat: number;
  authMode: 'signin' | 'signup' | 'forgot';
  passwordRecoveryMode: boolean;
  flash: string | null;
}

const initialRecovery =
  window.location.hash.includes('type=recovery') ||
  new URLSearchParams(window.location.search).get('type') === 'recovery';

// Совместимость со старыми и новыми хеш-маршрутами (п. 8 ТЗ)
function resolveRouteFromHash(rawHash: string): { tab: MainTab; practiceSub?: PracticeSubTab } {
  const clean = rawHash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  switch (clean) {
    case 'home':
      return { tab: 'home' };
    case 'study':
    case 'program':
      return { tab: 'study' };
    case 'practice':
      return { tab: 'practice' };
    case 'words':
      return { tab: 'practice', practiceSub: 'words' };
    case 'skills':
      return { tab: 'practice', practiceSub: 'skills' };
    case 'cards':
      return { tab: 'practice', practiceSub: 'cards' };
    case 'exams':
    case 'exam':
      return { tab: 'exams' };
    case 'profile':
    case 'cabinet':
      return { tab: 'profile' };
    case 'live':
      return { tab: 'live' };
    case 'teacher':
      return { tab: 'teacher' };
    case 'admin':
      return { tab: 'admin' };
    default:
      return { tab: 'home' };
  }
}

function syncHashForTab(tab: MainTab): void {
  if (window.location.hash.includes('type=recovery')) return;
  const targetHash = tab === 'home' ? '' : `#${tab}`;
  if (targetHash === '' && window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  } else if (targetHash && window.location.hash !== targetHash) {
    history.replaceState(null, '', targetHash);
  }
}

const initialRoute = resolveRouteFromHash(window.location.hash);

const state: AppState = {
  loading: true,
  tab: initialRecovery ? 'profile' : initialRoute.tab,
  practiceSubTab: initialRoute.practiceSub ?? 'words',
  overview: null,
  progression: null,
  focusExamId: null,
  autoStartPlacement: false,
  selectedLevelId: null,
  activeModuleId: null,
  activeLesson: null,
  activeLessonReturnTab: 'study',
  activeSkill: null,
  skillExercises: [],
  listeningCompExercises: [],
  userId: null,
  userEmail: null,
  profile: null,
  unreadNotifications: 0,
  unreadChat: 0,
  authMode: 'signin',
  passwordRecoveryMode: initialRecovery,
  flash: null
};

const NET_STATUS_I18N: Record<
  AppLang,
  { online: string; offline: string; onlineMsg: string; offlineMsg: string }
> = {
  ru: {
    online: 'Онлайн',
    offline: 'Офлайн',
    onlineMsg: 'Всё в порядке, интернет есть',
    offlineMsg: 'Работает в офлайн-режиме'
  },
  tt: {
    online: 'Онлайн',
    offline: 'Офлайн',
    onlineMsg: 'Барысы да тәртиптә, интернет бар',
    offlineMsg: 'Офлайн-режимда эшли'
  },
  uz: {
    online: 'Onlayn',
    offline: 'Oflayn',
    onlineMsg: 'Hammasi joyida, internet bor',
    offlineMsg: 'Oflayn rejimda ishlayapti'
  },
  'uz-Cyrl': {
    online: 'Онлайн',
    offline: 'Офлайн',
    onlineMsg: 'Ҳаммаси жойида, интернет бор',
    offlineMsg: 'Офлайн режимда ишлаяпти'
  },
  tg: {
    online: 'Онлайн',
    offline: 'Офлайн',
    onlineMsg: 'Ҳамааш хуб, интернет ҳаст',
    offlineMsg: 'Дар режими офлайн кор мекунад'
  }
};

let netToastTimer: number | null = null;
let netToastDismissCleanup: (() => void) | null = null;

function dismissNetStatusToast(): void {
  if (netToastTimer !== null) {
    window.clearTimeout(netToastTimer);
    netToastTimer = null;
  }
  if (netToastDismissCleanup) {
    netToastDismissCleanup();
    netToastDismissCleanup = null;
  }
  document.getElementById('ar-net-toast')?.remove();
}

function showNetStatusToast(online: boolean): void {
  dismissNetStatusToast();
  const ns = NET_STATUS_I18N[settingsManager.prefs.lang] || NET_STATUS_I18N.ru;
  const el = document.createElement('div');
  el.id = 'ar-net-toast';
  el.className = `ar-net-toast ${online ? 'online' : 'offline'}`;
  el.setAttribute('role', 'status');
  el.innerHTML = `<span class="topbar-net-dot" aria-hidden="true"></span><span>${esc(
    online ? ns.onlineMsg : ns.offlineMsg
  )}</span>`;
  document.body.appendChild(el);

  const onAnyTap = (ev: Event) => {
    const target = ev.target as HTMLElement | null;
    if (target?.closest('#ar-net-status-btn')) return;
    dismissNetStatusToast();
  };
  window.setTimeout(() => {
    document.addEventListener('pointerdown', onAnyTap, { capture: true, passive: true });
    netToastDismissCleanup = () => {
      document.removeEventListener('pointerdown', onAnyTap, { capture: true });
    };
  }, 40);

  netToastTimer = window.setTimeout(() => {
    dismissNetStatusToast();
  }, 3000);
}

function syncTopbarNetPill(online: boolean, syncing: boolean): void {
  const btn = document.getElementById('ar-net-status-btn');
  if (!btn) return;
  const ns = NET_STATUS_I18N[settingsManager.prefs.lang] || NET_STATUS_I18N.ru;
  btn.classList.toggle('online', online);
  btn.classList.toggle('offline', !online);
  btn.classList.toggle('syncing', syncing);
  const lbl = btn.querySelector<HTMLElement>('.topbar-net-label');
  if (lbl) lbl.textContent = online ? ns.online : ns.offline;
  btn.setAttribute('aria-label', online ? ns.onlineMsg : ns.offlineMsg);
}

function roleLabel(role?: string, lang?: string): string {
  if (role === 'admin') return uiText(lang, 'role_admin');
  if (role === 'teacher') return uiText(lang, 'role_teacher');
  return uiText(lang, 'role_student');
}

function navigateToTab(nextTab: MainTab, opts?: { practiceSub?: PracticeSubTab; resetModule?: boolean }): void {
  audioPlayer.stop();
  stopActiveListeningAudio();
  if (state.tab === 'live' && nextTab !== 'live') {
    liveClassroomView.unmount();
  }
  if (opts?.practiceSub) {
    state.practiceSubTab = opts.practiceSub;
  }
  if (opts?.resetModule || (nextTab === 'study' && state.tab === 'study')) {
    state.activeModuleId = null;
  }
  state.activeLesson = null;
  state.activeSkill = null;
  state.tab = nextTab;
  syncHashForTab(nextTab);
  render();
  window.scrollTo(0, 0);
}

async function refreshProgressionAndProfile(): Promise<void> {
  if (state.userId) {
    const { data } = await sb.from('profiles').select('*').eq('id', state.userId).maybeSingle();
    if (data) state.profile = data as Profile;
    void syncListeningProgressFromServer(state.userId);
  }
  state.progression = await fetchProgressionState(state.overview, state.userId, state.profile);
}

function openSettingsModal(): void {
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
      state.progression = await fetchProgressionState(state.overview, state.userId, state.profile);
      if (state.activeLesson) {
        const refreshedLesson =
          state.overview.lessons.find((l) => l.id === state.activeLesson!.lesson.id) ?? state.activeLesson.lesson;
        state.activeLesson = await fetchLessonBundle(refreshedLesson, true, newLang);
      }
      render();
    },
    onSignOut: async () => {
      if (state.userId) {
        await Promise.all([
          unregisterNativePush(state.userId),
          unregisterNativeVoipAndApnsTokens()
        ]).catch(() => {});
      }
      await sb.auth.signOut();
      state.userId = null;
      state.userEmail = null;
      state.profile = null;
      state.overview = null;
      state.progression = null;
      state.activeLesson = null;
      state.activeSkill = null;
      state.unreadNotifications = 0;
      state.unreadChat = 0;
      closeChatOverlay();
      stopChatBadgeRealtime();
      state.flash = uiText(settingsManager.prefs.lang, 'auth_signed_out');
      render();
    },
    onAccountDeleted: async () => {
      state.userId = null;
      state.userEmail = null;
      state.profile = null;
      state.overview = null;
      state.progression = null;
      state.activeLesson = null;
      state.activeSkill = null;
      state.unreadNotifications = 0;
      state.unreadChat = 0;
      closeChatOverlay();
      stopChatBadgeRealtime();
      state.flash = 'Ваш аккаунт и связанные данные безвозвратно удалены.';
      navigateToTab('home');
    }
  });
}

const PENDING_INVITE_KEY = 'arabic_room_pending_invite_v1';

function capturePendingInviteFromUrl(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    const inv = (params.get('invite') || '').trim().toUpperCase();
    if (inv && inv.length >= 4) {
      localStorage.setItem(PENDING_INVITE_KEY, inv);
      params.delete('invite');
      const qs = params.toString();
      history.replaceState(null, '', `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`);
    }
  } catch {
    // ignore
  }
}

function getPendingInviteCode(): string {
  try {
    return (localStorage.getItem(PENDING_INVITE_KEY) || '').trim().toUpperCase();
  } catch {
    return '';
  }
}

function clearPendingInviteCode(): void {
  try {
    localStorage.removeItem(PENDING_INVITE_KEY);
  } catch {
    // ignore
  }
}

let activeBootstrapSeq = 0;
let pendingPushPayload: PushTapPayload | null = null;

function handlePushNavigation(payload: PushTapPayload): void {
  if (!state.userId || !state.overview) {
    pendingPushPayload = payload;
    return;
  }
  pendingPushPayload = null;
  if (payload.lessonId) {
    const found = state.overview.lessons.find((l) => l.id === payload.lessonId);
    if (found) {
      void openLesson(found, 'study');
    } else {
      navigateToTab('study');
    }
    return;
  }
  if (payload.examId) {
    state.focusExamId = payload.examId;
    navigateToTab('exams');
    return;
  }
  switch (payload.target) {
    case 'chat':
      if (state.userId) {
        openChatOverlay({
          userId: state.userId,
          userName: state.profile?.full_name || undefined,
          userEmail: state.userEmail || undefined,
          initialRoomId: payload.roomId,
          onUnreadChanged: (cnt) => {
            state.unreadChat = cnt;
            updateChatBadgeDom(cnt);
          }
        });
      }
      return;
    case 'live':
      navigateToTab('live');
      return;
    case 'exams':
      navigateToTab('exams');
      return;
    case 'study':
      navigateToTab('study');
      return;
    case 'practice':
      navigateToTab('practice');
      return;
    case 'homework':
    case 'profile':
      navigateToTab('profile');
      return;
    case 'notifications':
    default:
      if (state.userId) {
        openNotificationsModal({
          studentId: state.userId,
          onUnreadChanged: (count) => {
            state.unreadNotifications = count;
            render();
          },
          onOpenHomework: () => navigateToTab('profile'),
          onOpenLive: () => navigateToTab('live')
        });
      }
      return;
  }
}

async function bootstrap(): Promise<void> {
  const mySeq = ++activeBootstrapSeq;
  capturePendingInviteFromUrl();
  initNativeBridge({
    onOAuthCompleted: () => {
      state.flash = null;
      void bootstrap();
    },
    onPasswordRecovery: () => {
      state.passwordRecoveryMode = true;
      state.activeLesson = null;
      state.activeSkill = null;
      state.tab = 'profile';
      render();
    },
    onInviteCodeReceived: (code) => {
      try {
        localStorage.setItem(PENDING_INVITE_KEY, code);
      } catch {
        // ignore
      }
      void bootstrap();
    },
    onPushTapped: (payload) => {
      handlePushNavigation(payload);
    },
    onBackButton: () => {
      // 1. Чат (фото, меню, переписка, настройки чата, сам чат)
      if (handleChatBackPress()) return true;

      // 2. Модальные окна (уведомления, настройки, подтверждения)
      const notifBackdrop = document.getElementById('ar-notif-backdrop');
      if (notifBackdrop) {
        notifBackdrop.remove();
        return true;
      }
      if (document.getElementById('arabic-room-settings-overlay')) {
        settingsManager.closeModal();
        return true;
      }
      const openBackdrop = document.querySelector<HTMLElement>(
        '.settings-backdrop, .modal-backdrop, .srs-modal-backdrop'
      );
      if (openBackdrop) {
        openBackdrop.remove();
        return true;
      }

      // 3. Активный урок или тренировка навыка
      if (state.activeLesson) {
        audioPlayer.stop();
        state.activeLesson = null;
        state.tab = state.activeLessonReturnTab;
        syncHashForTab(state.tab);
        render();
        return true;
      }
      if (state.activeSkill) {
        audioPlayer.stop();
        state.activeSkill = null;
        state.skillExercises = [];
        render();
        return true;
      }

      // 4. Вкладки приложения -> возврат на Главную
      if (state.tab !== 'home') {
        state.tab = 'home';
        syncHashForTab('home');
        render();
        return true;
      }

      // 5. Уже на Главной -> свернуть приложение (App.minimizeApp)
      return false;
    }
  });
  settingsManager.init();
  startOfflineSyncWatcher(() => {
    if (state.overview && state.userId) {
      void fetchProgressionState(state.overview, state.userId, state.profile).then((p) => {
        state.progression = p;
        render();
      });
    }
  });
  subscribeOfflineStatus(({ online, syncing }) => {
    syncTopbarNetPill(online, syncing);
  });
  state.loading = true;
  render();

  try {
    const { data: sessionData } = await sb.auth.getSession();
    const user = sessionData.session?.user ?? null;
    state.userId = user?.id ?? null;
    state.userEmail = user?.email ?? null;
    if (user && state.flash === uiText(settingsManager.prefs.lang, 'auth_signed_out')) {
      state.flash = null;
    }

    if (!user) {
      state.profile = null;
      state.overview = null;
      state.progression = null;
      state.activeLesson = null;
      state.activeSkill = null;
      state.unreadNotifications = 0;
      state.unreadChat = 0;
      closeChatOverlay();
      stopChatBadgeRealtime();
      const params = new URLSearchParams(window.location.search);
      const oauthErr = params.get('error_description') || params.get('error');
      if (oauthErr) {
        state.flash = `Ошибка входа через Google: ${oauthErr}`;
        history.replaceState(null, '', `${window.location.pathname}${window.location.hash}`);
      }
      return;
    }

    let loadedProfile: Profile | null = null;
    if (isBrowserOnline()) {
      try {
        const profRes = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
        if (mySeq !== activeBootstrapSeq) return;
        loadedProfile = (profRes.data as Profile | null) ?? null;
        if (loadedProfile) void saveOfflineProfile(user.id, loadedProfile);
      } catch {
        loadedProfile = await getOfflineProfile(user.id);
      }
    } else {
      loadedProfile = await getOfflineProfile(user.id);
    }
    if (mySeq !== activeBootstrapSeq) return;
    state.profile = loadedProfile;

    // Если ученик выбрал язык на стартовом экране до входа (в т.ч. через Google/Apple), сохраняем его в профиль
    try {
      const preAuthLang = localStorage.getItem('arabic_room_preauth_lang') as AppLang | null;
      if (preAuthLang && APP_LANGUAGES.some((x) => x.code === preAuthLang)) {
        settingsManager.prefs.lang = preAuthLang;
        if (state.profile) {
          if (state.profile.lang !== preAuthLang) {
            state.profile.lang = preAuthLang;
            const { error: langUpdErr } = await sb.from('profiles').update({ lang: preAuthLang }).eq('id', user.id);
            if (!langUpdErr) {
              localStorage.removeItem('arabic_room_preauth_lang');
            }
          } else {
            localStorage.removeItem('arabic_room_preauth_lang');
          }
        }
      }
    } catch {
      // ignore
    }

    if (mySeq !== activeBootstrapSeq) return;
    settingsManager.syncFromProfile(state.profile);
    const activeLang = settingsManager.prefs.lang;

    const [overview, unreadCount, unreadChatCnt] = await Promise.all([
      fetchCurriculumOverview(activeLang),
      isBrowserOnline()
        ? sb
            .from('message_recipients')
            .select('message_id', { count: 'exact', head: true })
            .eq('student_id', user.id)
            .is('read_at', null)
            .then((r) => r.count ?? 0, () => 0)
        : Promise.resolve(0),
      isBrowserOnline() ? fetchTotalUnreadChatCount().catch(() => 0) : Promise.resolve(0)
    ]);

    if (mySeq !== activeBootstrapSeq) return;
    state.overview = overview;
    state.progression = await fetchProgressionState(overview, state.userId, state.profile);
    if (mySeq !== activeBootstrapSeq) return;
    state.unreadNotifications = unreadCount;
    state.unreadChat = unreadChatCnt;
    if (isBrowserOnline()) {
      startChatBadgeRealtime();
      void registerNativePush(user.id);
    }
  } catch (err) {
    if (mySeq !== activeBootstrapSeq) return;
    state.flash = `Ошибка загрузки данных: ${(err as Error).message}`;
  } finally {
    if (mySeq === activeBootstrapSeq) {
      state.loading = false;
      render();
      if (pendingPushPayload && state.userId && state.overview) {
        const queued = pendingPushPayload;
        pendingPushPayload = null;
        handlePushNavigation(queued);
      }
    }
  }
}

async function openLesson(lesson: Lesson, returnTab?: MainTab): Promise<void> {
  if (state.progression && !state.progression.bypassLocks) {
    const gate = state.progression.lessons.get(lesson.id);
    if (gate && !gate.unlocked) {
      state.flash = gate.lockReason || 'Этот урок откроется после прохождения предыдущего этапа.';
      render();
      return;
    }
  }
  rememberLastOpenedLesson(lesson.id);
  state.activeLessonReturnTab = returnTab ?? (state.tab === 'home' ? 'home' : 'study');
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
    const allActiveIds = (state.overview?.lessons ?? []).map((l) => l.id);
    const allowedLessonIds =
      state.progression && !state.progression.bypassLocks
        ? allActiveIds.filter((id) => state.progression!.unlockedLessonIds.has(id))
        : allActiveIds;

    let query = sb
      .from('exercises')
      .select('*')
      .eq('skill', skill)
      .neq('type', 'listening_comprehension')
      .eq('status', 'published')
      .eq('is_exam_pool', false);
    if (allowedLessonIds.length > 0) {
      query = query.in('lesson_id', allowedLessonIds);
    }

    let lcRows: Exercise[] = [];
    if (skill === 'listening') {
      let lcQuery = sb
        .from('exercises')
        .select('*')
        .eq('type', 'listening_comprehension')
        .eq('status', 'published');
      if (allowedLessonIds.length > 0) {
        lcQuery = lcQuery.in('lesson_id', allowedLessonIds);
      }
      const { data: lcData } = await lcQuery;
      const sortByLesson = new Map((state.overview?.lessons ?? []).map((l) => [l.id, l.sort]));
      lcRows = [...((lcData ?? []) as Exercise[])].sort(
        (a, b) => (sortByLesson.get(a.lesson_id ?? 0) ?? 999) - (sortByLesson.get(b.lesson_id ?? 0) ?? 999)
      );
    }

    const { data, error } = await query.order('sort').limit(48);
    if (error) throw error;
    const pool = [...((data ?? []) as Exercise[])];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const picked = pool.slice(0, 12);
    const activeLang = settingsManager.prefs.lang;
    let localizedPicked = picked;
    if (activeLang !== 'ru' && picked.length > 0) {
      const { data: trRows } = await sb
        .from('translations')
        .select('entity_id, field, text')
        .eq('entity_type', 'exercise')
        .eq('lang', activeLang)
        .eq('status', 'published')
        .in('entity_id', picked.map((ex) => String(ex.id)));
      if (trRows?.length) {
        const trMap = new Map<string, string>();
        for (const r of trRows as Array<{ entity_id: string; field: string; text: string }>) {
          if (r.text) trMap.set(`${r.entity_id}:${r.field}`, r.text);
        }
        localizedPicked = picked.map((ex) => ({
          ...ex,
          prompt_ru: trMap.get(`${ex.id}:prompt_ru`) ?? trMap.get(`${ex.id}:text`) ?? ex.prompt_ru,
          explanation: trMap.get(`${ex.id}:explanation`) ?? ex.explanation,
          payload: mergeExercisePayload(ex.payload, trMap.get(`${ex.id}:payload_json`))
        }));
      }
    }
    if (localizedPicked.length === 0 && lcRows.length === 0) {
      state.flash = 'В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».';
      state.activeSkill = null;
      state.skillExercises = [];
      state.listeningCompExercises = [];
    } else {
      state.flash = null;
      state.activeSkill = skill;
      state.skillExercises = localizedPicked;
      state.listeningCompExercises = lcRows;
    }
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
  const isTeacherOrAdmin = p?.role === 'teacher' || p?.role === 'admin';
  const isAdmin = p?.role === 'admin';
  const hasGroupFeatures = isTeacherOrAdmin || p?.study_mode === 'group';
  const isAuthGate = !state.userId || state.passwordRecoveryMode;
  const hasCompletedOnboarding = Boolean(
    state.profile?.onboarding_completed_at ||
      state.profile?.study_mode === 'group' ||
      (state.profile?.xp ?? 0) > 0
  );
  const isOnboardingGate = Boolean(
    !isAuthGate &&
      state.profile &&
      state.profile.role === 'student' &&
      (!hasCompletedOnboarding || Boolean(getPendingInviteCode()))
  );
  const hideAppChrome = isAuthGate || isOnboardingGate;

  // Подсветка активного пункта среди 5 основных разделов ученика
  const activeBottomTab: MainTab =
    state.tab === 'teacher' || state.tab === 'admin' ? 'profile' : state.tab;

  root.innerHTML = `
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        ${
          hideAppChrome
            ? ''
            : (() => {
                const onlineNow = isBrowserOnline();
                const ns = NET_STATUS_I18N[lg] || NET_STATUS_I18N.ru;
                return `<button
                  type="button"
                  class="topbar-net-pill ${onlineNow ? 'online' : 'offline'}"
                  id="ar-net-status-btn"
                  aria-label="${esc(onlineNow ? ns.onlineMsg : ns.offlineMsg)}"
                >
                  <span class="topbar-net-dot" aria-hidden="true"></span>
                  <span class="topbar-net-label">${esc(onlineNow ? ns.online : ns.offline)}</span>
                </button>`;
              })()
        }

        ${
          hideAppChrome || !hasGroupFeatures
            ? ''
            : `<button
                 type="button"
                 class="topbar-live-pill ${state.tab === 'live' ? 'active' : ''}"
                 data-goto-tab="live"
                 title="${esc(isTeacherOrAdmin ? uiText(lg, 'nav_live_teacher') : uiText(lg, 'nav_live_student'))}"
               >
                 ${ICON_NAV_LIVE}
                 <span>${esc(isTeacherOrAdmin ? uiText(lg, 'nav_live_teacher') : uiText(lg, 'nav_live_student'))}</span>
               </button>`
        }

        ${
          state.userEmail && !hideAppChrome
            ? `<span class="topbar-user-meta small muted">${esc(p?.full_name || state.userEmail)} · <b>${esc(roleLabel(p?.role, lg))}</b></span>`
            : ''
        }

        ${
          state.userId && !hideAppChrome && hasGroupFeatures
            ? `<button type="button" class="bell-btn" id="chat-open-btn" title="Чат" aria-label="Чат">
                 <span class="chat-pill-label">Чат</span>
                 ${
                   state.unreadChat > 0
                     ? `<span class="bell-badge">${state.unreadChat > 99 ? '99+' : state.unreadChat}</span>`
                     : ''
                 }
               </button>
               <button type="button" class="bell-btn" id="notif-bell-btn" title="${esc(uiText(lg, 'notifications'))}" aria-label="${esc(uiText(lg, 'notifications'))}">
                 ${ICON_BELL}
                 ${
                   state.unreadNotifications > 0
                     ? `<span class="bell-badge">${state.unreadNotifications > 99 ? '99+' : state.unreadNotifications}</span>`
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
        state.activeLesson || hideAppChrome
          ? ''
          : `
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${state.tab === 'home' ? 'active' : ''}" data-goto-tab="home">
            ${ICON_NAV_HOME}<span>${esc(uiText(lg, 'nav_home'))}</span>
          </button>
          <button type="button" class="nav-tab ${state.tab === 'study' ? 'active' : ''}" data-goto-tab="study">
            ${ICON_NAV_STUDY}<span>${esc(uiText(lg, 'nav_study'))}</span>
          </button>
          <button type="button" class="nav-tab ${state.tab === 'practice' ? 'active' : ''}" data-goto-tab="practice">
            ${ICON_NAV_PRACTICE}<span>${esc(uiText(lg, 'nav_practice'))}</span>
          </button>
          <button type="button" class="nav-tab ${state.tab === 'exams' ? 'active' : ''}" data-goto-tab="exams">
            ${ICON_NAV_EXAMS}<span>${esc(uiText(lg, 'nav_exams'))}</span>
          </button>
          <button type="button" class="nav-tab ${state.tab === 'profile' ? 'active' : ''}" data-goto-tab="profile">
            ${ICON_NAV_PROFILE}<span>${esc(uiText(lg, 'nav_profile'))}</span>
          </button>
          ${
            isTeacherOrAdmin
              ? `<button type="button" class="nav-tab ${state.tab === 'teacher' ? 'active' : ''}" data-goto-tab="teacher">
                   ${ICON_NAV_TEACHER}<span>${esc(uiText(lg, 'nav_teacher'))}</span>
                 </button>`
              : ''
          }
          ${
            isAdmin
              ? `<button type="button" class="nav-tab ${state.tab === 'admin' ? 'active' : ''}" data-goto-tab="admin">
                   ${ICON_NAV_ADMIN}<span>${esc(uiText(lg, 'nav_admin'))}</span>
                 </button>`
              : ''
          }
        </nav>
      `
      }
    </header>

    <main class="container ${state.activeLesson ? 'container-lesson' : ''} ${hideAppChrome ? 'container-auth-gate' : ''}" id="main-slot"></main>

    ${
      state.activeLesson || hideAppChrome
        ? ''
        : `
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${activeBottomTab === 'home' ? 'active' : ''}" data-goto-tab="home">
          ${ICON_NAV_HOME}
          <span>${esc(uiText(lg, 'nav_home'))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${activeBottomTab === 'study' ? 'active' : ''}" data-goto-tab="study">
          ${ICON_NAV_STUDY}
          <span>${esc(uiText(lg, 'nav_study_mobile'))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${activeBottomTab === 'practice' ? 'active' : ''}" data-goto-tab="practice">
          ${ICON_NAV_PRACTICE}
          <span>${esc(uiText(lg, 'nav_practice'))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${activeBottomTab === 'exams' ? 'active' : ''}" data-goto-tab="exams">
          ${ICON_NAV_EXAMS}
          <span>${esc(uiText(lg, 'nav_exams_mobile'))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${activeBottomTab === 'profile' ? 'active' : ''}" data-goto-tab="profile">
          ${ICON_NAV_PROFILE}
          <span>${esc(uiText(lg, 'nav_profile'))}</span>
        </button>
      </nav>
    `
    }
  `;

  root.querySelector('#brand-home')?.addEventListener('click', () => {
    navigateToTab('home', { resetModule: true });
  });

  root.querySelector('#ar-net-status-btn')?.addEventListener('click', (ev) => {
    ev.stopPropagation();
    showNetStatusToast(isBrowserOnline());
  });

  root.querySelector('#chat-open-btn')?.addEventListener('click', () => {
    if (!state.userId) return;
    openChatOverlay({
      userId: state.userId,
      userName: state.profile?.full_name || undefined,
      userEmail: state.userEmail || undefined,
      onUnreadChanged: (cnt) => {
        state.unreadChat = cnt;
        updateChatBadgeDom(cnt);
      }
    });
  });

  root.querySelector('#notif-bell-btn')?.addEventListener('click', () => {
    if (!state.userId) return;
    openNotificationsModal({
      studentId: state.userId,
      onUnreadChanged: (cnt) => {
        state.unreadNotifications = cnt;
        const bellBtn = document.getElementById('notif-bell-btn');
        if (bellBtn) {
          bellBtn.innerHTML = `${ICON_BELL}${cnt > 0 ? `<span class="bell-badge">${cnt > 99 ? '99+' : cnt}</span>` : ''}`;
        }
      },
      onOpenHomework: () => {
        navigateToTab('profile');
      },
      onOpenLive: () => {
        navigateToTab('live');
      }
    });
  });

  root.querySelector('#settings-btn')?.addEventListener('click', openSettingsModal);

  root.querySelectorAll<HTMLElement>('[data-goto-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextTab = (btn.dataset.gotoTab as MainTab) || 'home';
      navigateToTab(nextTab);
    });
  });

  const slot = root.querySelector<HTMLElement>('#main-slot');
  if (!slot) return;

  if (state.loading) {
    slot.innerHTML = `<div class="card"><p class="muted" style="margin:0">${esc(uiText(lg, 'loading'))}</p></div>`;
    return;
  }

  if (isAuthGate) {
    renderProfileTab(slot);
    return;
  }

  if (isOnboardingGate) {
    renderStudyModeOnboarding(slot);
    return;
  }

  if (state.activeLesson && state.overview) {
    const curBundle = state.activeLesson;
    new LessonView().mount(slot, {
      bundle: curBundle,
      characters: state.overview.characters,
      studentId: state.userId,
      initialHarakat: state.profile?.harakat_mode || 'full',
      practicedWordIds: state.progression?.practicedWordIds,
      onPracticeLessonWords: () => {
        const wids = curBundle.words.map((w) => w.id);
        launchTargetedWordsWorkout({
          title: `Слова урока: ${curBundle.lesson.title}`,
          targetWordIds: wids,
          fallbackAllWordIds: [...(state.progression?.unlockedWordIds ?? wids)],
          harakatMode: state.profile?.harakat_mode || 'full',
          studentSignedIn: Boolean(state.userId),
          onFinished: async () => {
            await refreshProgressionAndProfile();
            render();
          }
        });
      },
      onBack: () => {
        state.activeLesson = null;
        state.tab = state.activeLessonReturnTab;
        syncHashForTab(state.tab);
        render();
      },
      onProgressUpdated: async () => {
        await refreshProgressionAndProfile();
      }
    });
    return;
  }

  const handlePracticeChapterWords = (
    chapterTitle: string,
    targetWordIds: number[],
    allChapterWordIds: number[]
  ): void => {
    launchTargetedWordsWorkout({
      title: `Слова главы: ${chapterTitle}`,
      targetWordIds,
      fallbackAllWordIds: allChapterWordIds,
      harakatMode: state.profile?.harakat_mode || 'full',
      studentSignedIn: Boolean(state.userId),
      onFinished: async () => {
        await refreshProgressionAndProfile();
        render();
      }
    });
  };

  const handleOpenExamById = (examId: string): void => {
    state.focusExamId = examId;
    navigateToTab('exams');
  };

  if (state.tab === 'home') {
    mountHomeView(slot, {
      userId: state.userId,
      profile: state.profile,
      overview: state.overview,
      progression: state.progression,
      flash: state.flash,
      onOpenLesson: (les) => openLesson(les, 'home'),
      onOpenModuleInStudy: (levelId, moduleId) => {
        if (state.progression && !state.progression.bypassLocks && state.progression.modules.get(moduleId)?.unlocked === false) {
          return;
        }
        state.selectedLevelId = levelId;
        state.activeModuleId = moduleId;
        navigateToTab('study');
      },
      onOpenStudyAll: () => navigateToTab('study', { resetModule: true }),
      onOpenDailyNorm: () => navigateToTab('practice', { practiceSub: 'words' }),
      onOpenPlacement: () => {
        state.autoStartPlacement = true;
        navigateToTab('exams');
      },
      onOpenExams: () => navigateToTab('exams'),
      onOpenExamId: handleOpenExamById,
      onPracticeChapterWords: handlePracticeChapterWords,
      onOpenLive: () => navigateToTab('live'),
      onOpenTeacher: () => navigateToTab('teacher'),
      onOpenAdmin: () => navigateToTab('admin')
    });
  } else if (state.tab === 'study') {
    renderStudyView(slot, {
      overview: state.overview,
      profile: state.profile,
      progression: state.progression,
      selectedLevelId: state.selectedLevelId,
      activeModuleId: state.activeModuleId,
      flash: state.flash,
      onSelectLevel: (levelId) => {
        state.selectedLevelId = levelId;
        state.activeModuleId = null;
        render();
      },
      onSelectModule: (moduleId) => {
        if (
          moduleId !== null &&
          state.progression &&
          !state.progression.bypassLocks &&
          state.progression.modules.get(moduleId)?.unlocked === false
        ) {
          return;
        }
        state.activeModuleId = moduleId;
        render();
      },
      onOpenLesson: (les) => openLesson(les, 'study'),
      onPracticeChapterWords: handlePracticeChapterWords,
      onOpenExam: handleOpenExamById
    });
  } else if (state.tab === 'practice') {
    const enforceLocks = Boolean(state.progression && !state.progression.bypassLocks);
    mountPracticeView(slot, {
      subTab: state.practiceSubTab,
      activeSkill: state.activeSkill,
      skillExercises: state.skillExercises,
      listeningCompExercises: state.listeningCompExercises,
      studentId: state.userId,
      profile: state.profile,
      overview: state.overview,
      harakatMode: state.profile?.harakat_mode || 'full',
      unlockedWordIds: enforceLocks ? state.progression!.unlockedWordIds : null,
      unlockedLessonsCount: enforceLocks ? state.progression!.unlockedLessonIds.size : undefined,
      totalLessonsCount: state.overview?.lessons.length,
      wordsSrsView,
      onChangeSubTab: (sub) => {
        state.practiceSubTab = sub;
        state.activeSkill = null;
        render();
      },
      onStartSkill: (skill) => startSkillTraining(skill),
      onClearActiveSkill: () => {
        state.activeSkill = null;
        render();
      },
      onRequireSignIn: () => navigateToTab('profile'),
      onProfileUpdated: async () => {
        await refreshProgressionAndProfile();
      }
    });
  } else if (state.tab === 'exams') {
    examsView.mount(slot, {
      studentId: state.userId,
      profile: state.profile,
      overview: state.overview,
      progression: state.progression,
      focusExamId: state.focusExamId,
      onClearFocusExam: () => {
        state.focusExamId = null;
      },
      autoStartPlacement: state.autoStartPlacement,
      onClearAutoStartPlacement: () => {
        state.autoStartPlacement = false;
      },
      harakatMode: state.profile?.harakat_mode || 'full',
      onRequireSignIn: () => navigateToTab('profile'),
      onProfileUpdated: async () => {
        await refreshProgressionAndProfile();
      },
      onPlacementApplied: (levelId, levelTitle) => {
        if (levelId) {
          state.selectedLevelId = levelId;
          state.activeModuleId = null;
        }
        state.flash = `${uiText(settingsManager.prefs.lang, 'ex_diag_applied')}: ${levelTitle}!`;
        navigateToTab('study');
      }
    });
  } else if (state.tab === 'live') {
    if (!hasGroupFeatures) {
      slot.innerHTML = `
        <section class="card" style="max-width:560px;margin:0 auto;text-align:center;padding:28px 22px">
          <h2 style="margin:0 0 8px">Прямые эфиры с преподавателем</h2>
          <p class="small muted" style="margin:0 0 18px">
            Онлайн-эфиры доступны ученикам, которые занимаются в учебной группе с устазом. Если у вас появился код приглашения, введите его в разделе «Профиль».
          </p>
          <div class="row" style="justify-content:center;gap:10px">
            <button type="button" class="btn" id="solo-live-goto-profile">Ввести код в Профиле</button>
            <button type="button" class="btn outline" id="solo-live-goto-home">На главную</button>
          </div>
        </section>
      `;
      slot.querySelector('#solo-live-goto-profile')?.addEventListener('click', () => navigateToTab('profile'));
      slot.querySelector('#solo-live-goto-home')?.addEventListener('click', () => navigateToTab('home'));
      return;
    }
    liveClassroomView.mount(slot, {
      userId: state.userId,
      profile: state.profile,
      onRequireSignIn: () => {
        liveClassroomView.unmount();
        navigateToTab('profile');
      },
      onOpenJoinGroup: () => {
        liveClassroomView.unmount();
        navigateToTab('profile');
      },
      onOpenAudienceSettings: () => {
        liveClassroomView.unmount();
        teacherView.selectSubTab('live_audience');
        navigateToTab('teacher');
      }
    });
  } else if (state.tab === 'teacher') {
    // Проверка прав на уровне маршрута (п. 5 ТЗ) + серверные RLS-политики Supabase
    if (!state.userId) {
      renderProfileTab(slot);
    } else if (!isTeacherOrAdmin) {
      renderAccessDenied(slot, 'Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор».');
    } else {
      teacherView.mount(slot, {
        userId: state.userId,
        profile: state.profile,
        overview: state.overview,
        onOpenLiveClassroom: () => navigateToTab('live'),
        onOpenCourses: () => navigateToTab('study', { resetModule: true }),
        onOpenExams: () => navigateToTab('exams')
      });
    }
  } else if (state.tab === 'admin') {
    // Проверка прав на уровне маршрута (п. 5 ТЗ) + серверные RLS-политики Supabase
    renderAdminRoute(slot);
  } else {
    renderProfileTab(slot);
  }
}

function renderAccessDenied(slot: HTMLElement, message: string): void {
  slot.innerHTML = `
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${esc(message)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `;
  slot.querySelector('#denied-go-home')?.addEventListener('click', () => navigateToTab('home'));
}

function renderStudyModeOnboarding(slot: HTMLElement): void {
  const lg = settingsManager.prefs.lang;
  const pendingInvite = getPendingInviteCode();

  slot.innerHTML = `
    ${state.flash ? `<div class="card" style="margin:0 auto 16px;max-width:720px;border-color:var(--brand)">${esc(state.flash)}</div>` : ''}
    <div class="onboarding-wrap">
      <div class="auth-gate-hero">
        <div class="auth-gate-emblem">ض</div>
        <h1 class="auth-gate-title">${esc(uiText(lg, 'ob_title'))}</h1>
        <p class="auth-gate-subtitle">${esc(uiText(lg, 'ob_subtitle'))}</p>
      </div>

      ${
        pendingInvite
          ? `<div class="card" style="border-color:var(--brand);text-align:center;padding:12px 16px">
               <b>${esc(uiText(lg, 'ob_invite_detected'))}</b>
             </div>`
          : ''
      }

      <div class="onboarding-grid">
        <section class="card onboarding-card ${pendingInvite ? '' : 'onboarding-card-featured'}">
          <div class="onboarding-icon">🧭</div>
          <h3 style="margin:0 0 8px">${esc(uiText(lg, 'ob_solo_title'))}</h3>
          <p class="small muted" style="margin:0 0 18px;flex:1">${esc(uiText(lg, 'ob_solo_desc'))}</p>
          <button type="button" class="btn ${pendingInvite ? 'outline' : ''}" id="ob-choose-solo" style="width:100%">
            ${esc(uiText(lg, 'ob_solo_cta'))}
          </button>
        </section>

        <section class="card onboarding-card ${pendingInvite ? 'onboarding-card-featured' : ''}">
          <div class="onboarding-icon">🎓</div>
          <h3 style="margin:0 0 8px">${esc(uiText(lg, 'ob_group_title'))}</h3>
          <p class="small muted" style="margin:0 0 14px;flex:1">${esc(uiText(lg, 'ob_group_desc'))}</p>
          <form id="ob-group-form" style="display:flex;flex-direction:column;gap:10px">
            <input
              name="invite_code"
              value="${esc(pendingInvite)}"
              maxlength="12"
              required
              autocomplete="off"
              style="text-transform:uppercase;letter-spacing:2px;font-weight:700;text-align:center"
              placeholder="${esc(uiText(lg, 'ob_code_placeholder'))}"
            />
            <button type="submit" class="btn ${pendingInvite ? '' : 'outline'}" style="width:100%">
              ${esc(uiText(lg, 'ob_code_submit'))}
            </button>
          </form>
        </section>
      </div>

      <p class="small muted" style="text-align:center;margin:0">${esc(uiText(lg, 'ob_footer_note'))}</p>
    </div>
  `;

  slot.querySelector('#ob-choose-solo')?.addEventListener('click', async (ev) => {
    const btn = ev.currentTarget as HTMLButtonElement;
    btn.disabled = true;
    clearPendingInviteCode();
    const nowIso = new Date().toISOString();
    if (state.userId) {
      const { error } = await sb.rpc('complete_onboarding', { p_mode: 'solo' });
      if (error) {
        btn.disabled = false;
        state.flash = `Не удалось сохранить выбор: ${error.message}`;
        render();
        return;
      }
      if (state.profile) {
        state.profile.study_mode = 'solo';
        state.profile.onboarding_completed_at = nowIso;
      }
    }
    state.flash = null;
    navigateToTab('home');
  });

  slot.querySelector('#ob-group-form')?.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const form = ev.currentTarget as HTMLFormElement;
    const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const fd = new FormData(form);
    const code = String(fd.get('invite_code') || '').trim().toUpperCase();
    if (!code) return;
    if (submitBtn) submitBtn.disabled = true;
    const { error } = await sb.rpc('join_group', { p_code: code });
    if (error) {
      if (submitBtn) submitBtn.disabled = false;
      state.flash = `Не удалось присоединиться к группе: ${error.message}`;
      render();
      return;
    }
    clearPendingInviteCode();
    const nowIso = new Date().toISOString();
    if (state.userId) {
      await sb.rpc('complete_onboarding', { p_mode: 'group' });
      if (state.profile) {
        state.profile.study_mode = 'group';
        state.profile.onboarding_completed_at = nowIso;
      }
    }
    state.flash = '✓ Вы успешно присоединились к учебной группе преподавателя!';
    navigateToTab('home');
  });
}

function renderProfileTab(slot: HTMLElement): void {
  if (state.passwordRecoveryMode) {
    slot.innerHTML = `
      ${state.flash ? `<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${esc(state.flash)}</div>` : ''}
      <section class="card" style="max-width:520px;margin:0 auto">
        <h3 style="margin:0 0 8px">Установка нового пароля</h3>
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
    const lg = settingsManager.prefs.lang;
    slot.innerHTML = `
      ${state.flash ? `<div class="auth-flash">${esc(state.flash)}</div>` : ''}
      <div class="auth-gate-wrap">
        <div class="auth-gate-left">
          <div class="auth-gate-hero">
            <div class="auth-gate-emblem">ض</div>
            <h1 class="auth-gate-title">Arabic Room</h1>
            <p class="auth-gate-subtitle">${esc(uiText(lg, 'auth_subtitle'))}</p>
          </div>

          <div class="auth-lang-box">
            <div class="auth-lang-label">${esc(uiText(lg, 'auth_choose_lang'))}</div>
            <div class="auth-lang-bar" role="group" aria-label="${esc(uiText(lg, 'auth_choose_lang'))}">
              ${APP_LANGUAGES.map(
                (item) => `<button type="button" class="auth-lang-pill ${lg === item.code ? 'active' : ''}" data-auth-lang="${item.code}">${esc(item.native)}</button>`
              ).join('')}
            </div>
          </div>
        </div>

        <section class="card auth-gate-card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">
              ${
                isForgot
                  ? esc(uiText(lg, 'auth_title_forgot'))
                  : isUp
                    ? esc(uiText(lg, 'auth_title_signup'))
                    : esc(uiText(lg, 'auth_title_signin'))
              }
            </h3>
            ${
              isForgot
                ? `<button class="btn outline sm" type="button" id="back-to-signin">${esc(uiText(lg, 'auth_back_signin'))}</button>`
                : `<button class="btn outline sm" type="button" id="toggle-auth">
                     ${isUp ? esc(uiText(lg, 'auth_toggle_signin')) : esc(uiText(lg, 'auth_toggle_signup'))}
                   </button>`
            }
          </div>
          <p class="small muted" style="margin:0 0 14px">
            ${isForgot ? esc(uiText(lg, 'auth_desc_forgot')) : esc(uiText(lg, 'auth_desc_signin'))}
          </p>
          ${
            !isForgot
              ? `<button class="btn-google" type="button" id="google-auth-btn">
                   <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                     <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                     <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                     <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                     <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                   </svg>
                   <span>${esc(uiText(lg, 'auth_btn_google'))}</span>
                 </button>
                 ${
                   getNativePlatform() === 'ios'
                     ? `<button class="btn-apple" type="button" id="apple-auth-btn" style="margin-top:8px">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                          </svg>
                          <span>Sign in with Apple</span>
                        </button>`
                     : ''
                 }
                 <div class="auth-divider"><span>${esc(uiText(lg, 'auth_or_email'))}</span></div>`
              : ''
          }
          <form id="auth-form">
            ${
              isUp
                ? `<div class="field"><label class="small">${esc(uiText(lg, 'auth_label_name'))}</label><input name="full_name" required minlength="2" placeholder="Ясир Ахмадов" /></div>`
                : ''
            }
            <div class="field"><label class="small">${esc(uiText(lg, 'auth_label_email'))}</label><input name="email" type="email" required placeholder="name@example.com" /></div>
            ${
              isForgot
                ? ''
                : `<div class="field"><label class="small">${esc(uiText(lg, 'auth_label_pass'))}</label><input name="password" type="password" required minlength="6" placeholder="••••••••" /></div>`
            }
            <button class="btn" type="submit" style="width:100%">
              ${isForgot ? esc(uiText(lg, 'auth_btn_forgot')) : isUp ? esc(uiText(lg, 'auth_btn_signup')) : esc(uiText(lg, 'auth_btn_signin'))}
            </button>
            ${
              !isUp && !isForgot
                ? `<div class="row" style="justify-content:space-between;margin-top:12px">
                     <button type="button" class="btn outline sm" id="goto-forgot">${esc(uiText(lg, 'auth_forgot_link'))}</button>
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${esc(uiText(lg, 'auth_privacy'))}</a>
                   </div>`
                : `<div style="text-align:center;margin-top:12px">
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${esc(uiText(lg, 'auth_privacy'))}</a>
                   </div>`
            }
          </form>
        </section>
      </div>
    `;

    slot.querySelectorAll<HTMLElement>('[data-auth-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.authLang as AppLang;
        if (!nextLang) return;
        settingsManager.prefs.lang = nextLang;
        try {
          localStorage.setItem('arabic_room_prefs_v1', JSON.stringify(settingsManager.prefs));
          localStorage.setItem('arabic_room_preauth_lang', nextLang);
        } catch {
          // ignore
        }
        document.documentElement.lang = nextLang;
        render();
      });
    });

    slot.querySelector('#google-auth-btn')?.addEventListener('click', async (ev) => {
      const btn = ev.currentTarget as HTMLButtonElement;
      btn.disabled = true;
      try {
        localStorage.setItem('arabic_room_preauth_lang', settingsManager.prefs.lang);
      } catch {
        // ignore
      }
      const { error } = await startOAuthSignIn('google');
      if (error) {
        btn.disabled = false;
        state.flash = `Не удалось войти через Google: ${error}`;
        render();
      }
    });
    slot.querySelector('#apple-auth-btn')?.addEventListener('click', async (ev) => {
      const btn = ev.currentTarget as HTMLButtonElement;
      btn.disabled = true;
      try {
        localStorage.setItem('arabic_room_preauth_lang', settingsManager.prefs.lang);
      } catch {
        // ignore
      }
      const { error } = await startOAuthSignIn('apple');
      if (error) {
        btn.disabled = false;
        state.flash = `Не удалось войти через Apple: ${error}`;
        render();
      }
    });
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
    slot.querySelector('#guest-open-settings')?.addEventListener('click', openSettingsModal);
    slot.querySelector('#guest-open-live')?.addEventListener('click', () => navigateToTab('live'));
    return;
  }

  slot.innerHTML = `<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>`;
  mountStudentCabinetDashboard(slot, {
    userId: state.userId,
    userEmail: state.userEmail,
    profile: state.profile,
    overview: state.overview,
    progression: state.progression,
    flash: state.flash,
    onSignOut: async () => {
      if (state.userId) {
        await Promise.all([
          unregisterNativePush(state.userId),
          unregisterNativeVoipAndApnsTokens()
        ]).catch(() => {});
      }
      await sb.auth.signOut();
      state.userId = null;
      state.userEmail = null;
      state.profile = null;
      state.overview = null;
      state.progression = null;
      state.activeLesson = null;
      state.activeSkill = null;
      state.unreadNotifications = 0;
      state.unreadChat = 0;
      closeChatOverlay();
      stopChatBadgeRealtime();
      state.flash = uiText(settingsManager.prefs.lang, 'auth_signed_out');
      render();
    },
    onOpenSettings: openSettingsModal,
    onOpenLive: () => navigateToTab('live'),
    onOpenTeacher: () => navigateToTab('teacher'),
    onOpenAdmin: () => navigateToTab('admin'),
    onOpenTab: (t) => {
      state.flash = null;
      navigateToTab(t);
    },
    onOpenLesson: (les) => {
      state.flash = null;
      openLesson(les, 'profile');
    },
    onProfileRefresh: async () => {
      await refreshProgressionAndProfile();
    }
  });
}

function renderAdminRoute(slot: HTMLElement): void {
  const role = state.profile?.role;
  if (role === 'admin') {
    adminView.mount(slot, {
      profile: state.profile,
      onCurriculumChanged: async () => {
        state.overview = await fetchCurriculumOverview(settingsManager.prefs.lang);
        state.progression = await fetchProgressionState(state.overview, state.userId, state.profile);
      },
      onOpenExamsManager: () => navigateToTab('exams'),
      onOpenLiveConfig: () => navigateToTab('live'),
      onOpenPlatformSettings: openSettingsModal
    });
    return;
  }

  if (!state.userId) {
    renderProfileTab(slot);
    return;
  }

  renderAccessDenied(
    slot,
    'Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.'
  );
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
      const redirectTo = getAuthRedirectUrl();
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
        options: {
          emailRedirectTo: getAuthRedirectUrl(),
          data: { full_name: fullName, lang: settingsManager.prefs.lang }
        }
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
  if (window.location.hash.includes('type=recovery')) return;
  const resolved = resolveRouteFromHash(window.location.hash);
  if (resolved.practiceSub) state.practiceSubTab = resolved.practiceSub;
  if (state.tab !== resolved.tab) {
    if (state.tab === 'live' && resolved.tab !== 'live') {
      liveClassroomView.unmount();
    }
    state.activeLesson = null;
    state.activeSkill = null;
    state.tab = resolved.tab;
    render();
  }
});

sb.auth.onAuthStateChange((event, session) => {
  if (event === 'PASSWORD_RECOVERY') {
    state.passwordRecoveryMode = true;
    state.activeLesson = null;
    state.activeSkill = null;
    state.tab = 'profile';
    render();
    return;
  }
  if (event === 'SIGNED_IN' && session?.user) {
    state.flash = null;
    if (window.location.search.includes('code=')) {
      history.replaceState(null, '', `${window.location.pathname}${window.location.hash}`);
    }
    if (state.userId !== session.user.id) {
      void bootstrap();
    }
  }
});

bootstrap();
