import { Capacitor, registerPlugin } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { PushNotifications } from '@capacitor/push-notifications';
import { StatusBar, Style } from '@capacitor/status-bar';
import { sb } from './supabase';

export const NATIVE_APP_SCHEME = 'ru.darulmaarif.arabicroom';
export const NATIVE_OAUTH_REDIRECT = `${NATIVE_APP_SCHEME}://auth-callback`;

export function isNativeApp(): boolean {
  return Capacitor.isNativePlatform();
}

export function getAuthRedirectUrl(): string {
  if (isNativeApp()) return NATIVE_OAUTH_REDIRECT;
  return `${window.location.origin}${window.location.pathname}`;
}

export function getNativePlatform(): 'ios' | 'android' | 'web' {
  const p = Capacitor.getPlatform();
  if (p === 'ios' || p === 'android') return p;
  return 'web';
}

let deepLinkInitialized = false;
let pushRegisteredForUser: string | null = null;

/**
 * Запуск OAuth входа (Google или Apple).
 * В браузере используется стандартный редирект, на iOS/Android — системный браузер
 * (ASWebAuthenticationSession / Chrome Custom Tabs) с возвратом по Deep Link.
 */
export async function startOAuthSignIn(provider: 'google' | 'apple'): Promise<{ error: string | null }> {
  const queryParams = provider === 'google' ? { prompt: 'select_account' } : undefined;

  if (!isNativeApp()) {
    const redirectTo = `${window.location.origin}${window.location.pathname}`;
    const { error } = await sb.auth.signInWithOAuth({
      provider,
      options: { redirectTo, queryParams }
    });
    return { error: error ? error.message : null };
  }

  const { data, error } = await sb.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: NATIVE_OAUTH_REDIRECT,
      skipBrowserRedirect: true,
      queryParams
    }
  });
  if (error || !data?.url) {
    return { error: error?.message || 'Не удалось получить ссылку авторизации' };
  }

  await Browser.open({ url: data.url, presentationStyle: 'popover' });
  return { error: null };
}

export interface PushTapPayload {
  target?: 'live' | 'exams' | 'homework' | 'study' | 'practice' | 'profile' | 'notifications' | 'chat';
  lessonId?: number;
  examId?: string;
  roomId?: string;
}

const VoipCallNative = registerPlugin<{
  consumePendingPushTap(): Promise<{ data?: Record<string, unknown> }>;
  setMediaPlaybackMode(): Promise<void>;
  setAudioCaptureMode(options: { voiceChat?: boolean }): Promise<void>;
  playNativeAudio(options: { base64: string; rate?: number }): Promise<{ played?: boolean; aborted?: boolean; error?: string }>;
  stopNativeAudio(): Promise<void>;
}>('VoipCall');

/**
 * Переводит аудиосессию в режим записи+воспроизведения (.playAndRecord) ПЕРЕД
 * открытием микрофона (голосовые сообщения, звонки, упражнения говорения, диктофон).
 * Предотвращает ошибку iOS WebKit "AudioSession category is not compatible with audio capture."
 */
export async function prepareAudioCapture(voiceChat = false): Promise<void> {
  try {
    const nav = navigator as unknown as { audioSession?: { type?: string } };
    if (nav?.audioSession && nav.audioSession.type !== 'play-and-record') {
      nav.audioSession.type = 'play-and-record';
    }
  } catch {
    // ignore on browsers without Navigator.audioSession
  }
  if (getNativePlatform() === 'ios') {
    try {
      await VoipCallNative.setAudioCaptureMode({ voiceChat });
    } catch {
      // ignore if native bridge unavailable
    }
  }
}

export function ensureNativeMediaPlaybackMode(): void {
  // На iOS нативный AVAudioPlayer сам активирует .playback на время проигрывания урока,
  // поэтому не блокируем глобальную аудиосессию, чтобы микрофон и звонки всегда работали.
}

/**
 * Воспроизведение аудио на iOS через нативный AVAudioPlayer (AVFoundation):
 * 100% слышно даже при включённом бесшумном режиме (🔕) и работает офлайн без WKWebView GPUProcess.
 */
export async function playNativeIosAudio(
  base64: string,
  rate = 1.0
): Promise<'played' | 'aborted' | 'decode_failed' | 'unavailable'> {
  if (getNativePlatform() !== 'ios') return 'unavailable';
  try {
    const res = await VoipCallNative.playNativeAudio({ base64, rate });
    if (res?.aborted) return 'aborted';
    if (res?.played) return 'played';
    if (res?.error === 'decode_failed' || res?.error === 'invalid_base64') return 'decode_failed';
    return 'unavailable';
  } catch {
    return 'unavailable';
  }
}

export function stopNativeIosAudio(): void {
  if (getNativePlatform() !== 'ios') return;
  void VoipCallNative.stopNativeAudio().catch(() => {});
}

function parsePushPayload(raw: Record<string, unknown>): PushTapPayload {
  const rawTarget = typeof raw.target === 'string' ? raw.target.trim().toLowerCase() : '';
  const roomIdStr =
    typeof raw.room_id === 'string'
      ? raw.room_id
      : typeof raw.roomId === 'string'
      ? raw.roomId
      : typeof raw.chat_room_id === 'string'
      ? raw.chat_room_id
      : '';
  const allowedTargets = new Set(['live', 'exams', 'homework', 'study', 'practice', 'profile', 'notifications', 'chat']);
  const target: PushTapPayload['target'] = allowedTargets.has(rawTarget)
    ? (rawTarget as PushTapPayload['target'])
    : roomIdStr
    ? 'chat'
    : 'notifications';
  const lessonIdNum = Number(raw.lesson_id ?? raw.lessonId ?? 0);
  const examIdStr = typeof raw.exam_id === 'string' ? raw.exam_id : typeof raw.examId === 'string' ? raw.examId : '';
  return {
    target,
    lessonId: Number.isFinite(lessonIdNum) && lessonIdNum > 0 ? lessonIdNum : undefined,
    examId: examIdStr || undefined,
    roomId: roomIdStr || undefined
  };
}

/**
 * Инициализация нативного статус-бара, перехватчика Deep Link (OAuth + ?invite=)
 * и перехода по нажатию на Push-уведомление с заблокированного экрана.
 */
export function initNativeBridge(opts: {
  onOAuthCompleted: () => void;
  onPasswordRecovery?: () => void;
  onInviteCodeReceived?: (code: string) => void;
  onPushTapped?: (payload: PushTapPayload) => void;
  onBackButton?: () => boolean;
}): void {
  if (!isNativeApp() || deepLinkInitialized) return;
  deepLinkInitialized = true;

  StatusBar.setStyle({ style: Style.Dark }).catch(() => {});

  // Cold-start push tap captured by iOS AppDelegate.didFinishLaunchingWithOptions
  void VoipCallNative.consumePendingPushTap()
    .then((res) => {
      if (res?.data && Object.keys(res.data).length > 0) {
        opts.onPushTapped?.(parsePushPayload(res.data));
      }
    })
    .catch(() => {});

  PushNotifications.addListener('pushNotificationActionPerformed', (action) => {
    PushNotifications.removeAllDeliveredNotifications().catch(() => {});
    const raw = (action?.notification?.data ?? {}) as Record<string, unknown>;
    opts.onPushTapped?.(parsePushPayload(raw));
  }).catch(() => {});

  // Системная кнопка «Назад» (◀) и жест возврата на Android
  App.addListener('backButton', () => {
    const handled = opts.onBackButton?.();
    if (!handled) {
      void App.minimizeApp().catch(() => {});
    }
  }).catch(() => {});

  let lastHandledDeepLink = '';
  const handleIncomingUrl = async (url: string) => {
    if (!url || url === lastHandledDeepLink) return;
    lastHandledDeepLink = url;

    // 1. Возврат после Google/Apple OAuth, подтверждения email или сброса пароля
    if (url.startsWith(NATIVE_OAUTH_REDIRECT)) {
      await Browser.close().catch(() => {});
      try {
        const parsed = new URL(url);
        const hashParams = new URLSearchParams(parsed.hash.replace(/^#/, ''));
        const typeParam = hashParams.get('type') || parsed.searchParams.get('type') || '';
        const isRecovery = typeParam === 'recovery';
        const finish = () => {
          if (isRecovery && opts.onPasswordRecovery) {
            opts.onPasswordRecovery();
          } else {
            opts.onOAuthCompleted();
          }
        };

        const code = parsed.searchParams.get('code');
        if (code) {
          await sb.auth.exchangeCodeForSession(code);
          finish();
          return;
        }
        // Implicit fragment: access_token + refresh_token (стандартный редирект подтверждения email)
        const access_token = hashParams.get('access_token') || parsed.searchParams.get('access_token');
        const refresh_token = hashParams.get('refresh_token') || parsed.searchParams.get('refresh_token');
        if (access_token && refresh_token) {
          await sb.auth.setSession({ access_token, refresh_token });
          finish();
          return;
        }
        // Fallback: token_hash + type (OTP / email link)
        const token_hash = parsed.searchParams.get('token_hash') || hashParams.get('token_hash');
        if (token_hash && (typeParam === 'signup' || typeParam === 'email' || typeParam === 'recovery' || typeParam === 'magiclink')) {
          await sb.auth.verifyOtp({
            token_hash,
            type: typeParam as 'signup' | 'email' | 'recovery' | 'magiclink'
          });
          finish();
        }
      } catch (e) {
        console.warn('Deep link auth error:', e);
      }
      return;
    }

    // 2. Ссылка-приглашение в группу преподавателя (?invite=CODE)
    try {
      const parsed = new URL(url);
      const inv = (parsed.searchParams.get('invite') || parsed.searchParams.get('code') || '').trim().toUpperCase();
      if (inv && inv.length >= 4 && opts.onInviteCodeReceived) {
        opts.onInviteCodeReceived(inv);
      }
    } catch {
      // ignore malformed URL
    }
  };

  // Холодный старт приложения по ссылке из письма или приглашения
  void App.getLaunchUrl()
    .then((res) => {
      if (res?.url) void handleIncomingUrl(res.url);
    })
    .catch(() => {});

  App.addListener('appUrlOpen', ({ url }) => {
    if (url) void handleIncomingUrl(url);
  }).catch(() => {});
}

let pushListenersAttached = false;
let activePushUserId: string | null = null;
let lastSavedPushToken: string | null = null;

async function ensurePushListeners(): Promise<void> {
  if (pushListenersAttached || !isNativeApp()) return;
  pushListenersAttached = true;

  await PushNotifications.addListener('registration', async (token) => {
    const platform = getNativePlatform();
    if (platform === 'web' || !token?.value || !activePushUserId) return;
    lastSavedPushToken = token.value;
    const { error } = await sb.rpc('register_device_token', {
      p_token: token.value,
      p_platform: platform,
      p_apns_sandbox: false,
      p_bundle_id: null
    });
    if (error) {
      console.warn('device_tokens register error:', error.message);
    }
  });

  await PushNotifications.addListener('registrationError', (err) => {
    console.warn('Push registration skipped/error:', err);
  });
}

export async function getNativePushPermission(): Promise<'granted' | 'denied' | 'prompt'> {
  if (!isNativeApp()) return 'denied';
  try {
    const perm = await PushNotifications.checkPermissions();
    if (perm.receive === 'granted') return 'granted';
    if (perm.receive === 'denied') return 'denied';
    return 'prompt';
  } catch {
    return 'denied';
  }
}

/**
 * Регистрация нативных Push-уведомлений (APNs/FCM на iOS и Android)
 * и сохранение токена устройства в таблицу public.device_tokens.
 */
export async function registerNativePush(userId: string, force = false): Promise<'granted' | 'denied' | 'prompt'> {
  if (!isNativeApp() || !userId) return 'denied';
  activePushUserId = userId;
  if (!force && pushRegisteredForUser === userId) {
    return getNativePushPermission();
  }
  pushRegisteredForUser = userId;

  try {
    let perm = await PushNotifications.checkPermissions();
    if (perm.receive === 'prompt' || perm.receive === 'prompt-with-rationale') {
      perm = await PushNotifications.requestPermissions();
    }
    if (perm.receive !== 'granted') {
      return perm.receive === 'denied' ? 'denied' : 'prompt';
    }

    await ensurePushListeners();
    await PushNotifications.register();
    return 'granted';
  } catch (e) {
    console.warn('PushNotifications init skipped:', e);
    return 'denied';
  }
}

export async function unregisterNativePush(userId: string): Promise<void> {
  if (!isNativeApp() || !userId) return;
  pushRegisteredForUser = null;
  activePushUserId = null;
  try {
    if (lastSavedPushToken) {
      await sb.rpc('unregister_device_tokens', { p_tokens: [lastSavedPushToken] });
    }
  } catch {
    // ignore
  }
}
