import { Capacitor } from '@capacitor/core';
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

/**
 * Инициализация нативного статус-бара и перехватчика Deep Link (OAuth callback + ?invite=).
 */
export function initNativeBridge(opts: {
  onOAuthCompleted: () => void;
  onInviteCodeReceived?: (code: string) => void;
}): void {
  if (!isNativeApp() || deepLinkInitialized) return;
  deepLinkInitialized = true;

  StatusBar.setStyle({ style: Style.Dark }).catch(() => {});

  App.addListener('appUrlOpen', async ({ url }) => {
    if (!url) return;

    // 1. Возврат после Google / Apple OAuth
    if (url.startsWith(NATIVE_OAUTH_REDIRECT)) {
      await Browser.close().catch(() => {});
      try {
        const parsed = new URL(url);
        const code = parsed.searchParams.get('code');
        if (code) {
          await sb.auth.exchangeCodeForSession(code);
          opts.onOAuthCompleted();
          return;
        }
        // Fallback на implicit fragment, если пришёл access_token
        const hashParams = new URLSearchParams(parsed.hash.replace(/^#/, ''));
        const access_token = hashParams.get('access_token');
        const refresh_token = hashParams.get('refresh_token');
        if (access_token && refresh_token) {
          await sb.auth.setSession({ access_token, refresh_token });
          opts.onOAuthCompleted();
        }
      } catch (e) {
        console.warn('Deep link OAuth error:', e);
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
  }).catch(() => {});
}

/**
 * Регистрация нативных Push-уведомлений (APNs на iOS / FCM на Android)
 * и сохранение токена устройства в таблицу public.device_tokens.
 */
export async function registerNativePush(userId: string): Promise<void> {
  if (!isNativeApp() || !userId || pushRegisteredForUser === userId) return;
  pushRegisteredForUser = userId;

  try {
    let perm = await PushNotifications.checkPermissions();
    if (perm.receive === 'prompt') {
      perm = await PushNotifications.requestPermissions();
    }
    if (perm.receive !== 'granted') return;

    await PushNotifications.addListener('registration', async (token) => {
      const platform = getNativePlatform();
      if (platform === 'web' || !token?.value) return;
      await sb.from('device_tokens').upsert(
        {
          user_id: userId,
          platform,
          token: token.value,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'user_id,token' }
      );
    });

    await PushNotifications.addListener('registrationError', (err) => {
      console.warn('Push registration skipped/error:', err);
    });

    await PushNotifications.register();
  } catch (e) {
    console.warn('PushNotifications init skipped:', e);
  }
}
