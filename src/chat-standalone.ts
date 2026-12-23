import './styles/main.css';
import { sb } from './core/supabase';
import type { Profile } from './domain/types';
import { startGlobalIncomingCallWatcher } from './features/chat/CallModal';
import { unregisterNativeVoipAndApnsTokens } from './features/chat/nativeCallBridge';
import { unregisterNativePush } from './core/nativeBridge';
import { closeChatOverlay, openChatOverlay } from './features/chat/ChatOverlay';
import { settingsManager } from './features/settings/SettingsManager';
import { esc } from './ui/helpers';

const root = document.getElementById('chat-standalone-root');

let flashMsg: string | null = null;

function renderAuthScreen(): void {
  if (!root) return;
  closeChatOverlay();
  root.innerHTML = `
    <div style="min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:24px 16px;background:var(--bg)">
      <section class="card" style="width:min(400px,100%);padding:24px 20px">
        <div style="text-align:center;margin-bottom:18px">
          <div class="auth-gate-emblem" style="margin:0 auto 10px">ض</div>
          <h1 style="margin:0 0 4px;font-size:24px">Chat</h1>
          <p class="small muted" style="margin:0">Войдите в свой аккаунт Arabic Room</p>
        </div>

        ${flashMsg ? `<div class="chat-error-bar" style="border-radius:10px;margin-bottom:12px">${esc(flashMsg)}</div>` : ''}

        <button class="btn-google" type="button" id="chat-google-btn" style="margin-bottom:12px">
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          <span>Войти через Google</span>
        </button>

        <div class="auth-divider"><span>или по email</span></div>

        <form id="chat-login-form">
          <div class="field">
            <label class="small">Email</label>
            <input name="email" type="email" required autocomplete="email" placeholder="name@example.com" style="font-size:16px" />
          </div>
          <div class="field">
            <label class="small">Пароль</label>
            <input name="password" type="password" required minlength="6" autocomplete="current-password" placeholder="••••••••" style="font-size:16px" />
          </div>
          <button type="submit" class="btn" style="width:100%">Войти в чат</button>
        </form>
      </section>
    </div>
  `;

  root.querySelector('#chat-google-btn')?.addEventListener('click', async () => {
    const redirectTo = `${window.location.origin}${window.location.pathname}`;
    const { error } = await sb.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo, queryParams: { prompt: 'select_account' } }
    });
    if (error) {
      flashMsg = error.message;
      renderAuthScreen();
    }
  });

  root.querySelector('#chat-login-form')?.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const form = ev.currentTarget as HTMLFormElement;
    const fd = new FormData(form);
    const email = String(fd.get('email') || '').trim();
    const password = String(fd.get('password') || '');
    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (btn) btn.disabled = true;
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) {
      flashMsg = error.message;
      renderAuthScreen();
      return;
    }
    flashMsg = null;
    await bootStandaloneChat();
  });
}

async function bootStandaloneChat(): Promise<void> {
  settingsManager.init();
  const { data } = await sb.auth.getSession();
  const user = data.session?.user ?? null;
  if (!user) {
    renderAuthScreen();
    return;
  }

  const { data: profData } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  const profile = (profData as Profile | null) ?? null;
  settingsManager.syncFromProfile(profile);

  if (root) root.innerHTML = '';
  startGlobalIncomingCallWatcher(user.id);

  openChatOverlay({
    userId: user.id,
    userName: profile?.full_name || user.email || undefined,
    userEmail: user.email || undefined,
    standalone: true,
    onSignOutStandalone: async () => {
      await Promise.all([
        unregisterNativePush(user.id),
        unregisterNativeVoipAndApnsTokens()
      ]).catch(() => {});
      await sb.auth.signOut();
      renderAuthScreen();
    },
    onUnreadChanged: (cnt) => {
      document.title = cnt > 0 ? `(${cnt}) Chat` : 'Chat';
    }
  });
}

sb.auth.onAuthStateChange((event) => {
  if (event === 'SIGNED_IN') {
    void bootStandaloneChat();
  } else if (event === 'SIGNED_OUT') {
    renderAuthScreen();
  }
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

void bootStandaloneChat();
