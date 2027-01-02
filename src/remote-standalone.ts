import './styles/main.css';
import { sb } from './core/supabase';
import type { Profile } from './domain/types';
import { DEFAULT_LIVE_SERVER_URL, fetchLiveServerUrl } from './features/live/liveApi';
import { settingsManager } from './features/settings/SettingsManager';
import { esc } from './ui/helpers';

interface LiveChatMsg {
  id: number;
  cls: 'm' | 'f';
  ts: number;
  text: string;
  vis?: 'teacher' | 'class' | 'private';
  toName?: string;
  from: { id: string; name: string; role: 'teacher' | 'student' };
  re?: { name: string; text: string } | null;
}

interface LivePerson {
  identity: string;
  name: string;
  hand: number;
  speak: boolean;
  mic: boolean;
  guest?: boolean;
}

interface PeopleResponse {
  active: boolean;
  m: LivePerson[];
  f: LivePerson[];
  openMic?: { m: boolean; f: boolean };
}

type TabKey = 'all' | 'f' | 'm' | 'hands';
type SendTarget = 'both' | 'f' | 'm';

const root = document.getElementById('remote-root');
let flashMsg: string | null = null;
let liveServerUrl = DEFAULT_LIVE_SERVER_URL;
let accessToken = '';
let pollTimer: number | null = null;
let wakeLock: WakeLockSentinel | null = null;

// Remote state
let activeTab: TabKey = 'all';
let sendTo: SendTarget = 'both';
let soundOn = (() => {
  try {
    return localStorage.getItem('ar_remote_sound') !== '0';
  } catch {
    return true;
  }
})();
let wakeWanted = true;
let lessonActive = false;
let lastError: string | null = null;
let peopleEndpointAvailable = true;

let chatMode: { m: string; f: string } = { m: 'teacher', f: 'teacher' };
let msgs: LiveChatMsg[] = [];
const knownMsgIds = new Set<number>();
const freshMsgIds = new Set<number>();
let initializedMsgs = false;
const unread: { f: number; m: number } = { f: 0, m: 0 };

let people: { m: LivePerson[]; f: LivePerson[] } = { m: [], f: [] };
let knownHands = new Set<string>();
let initializedHands = false;

let replyTo: { id: number; cls: 'm' | 'f'; name: string; all: boolean } | null = null;
let audioCtx: AudioContext | null = null;

function chime(): void {
  if (!soundOn) return;
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = audioCtx || new Ctx();
    if (audioCtx.state === 'suspended') void audioCtx.resume();
    [
      [880, 0],
      [1175, 0.12]
    ].forEach(([freq, at]) => {
      if (!audioCtx) return;
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      const t = audioCtx.currentTime + at;
      o.type = 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.14, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
      o.connect(g).connect(audioCtx.destination);
      o.start(t);
      o.stop(t + 0.17);
    });
  } catch {
    // ignore audio autoplay blocks
  }
}

async function syncWakeLock(): Promise<void> {
  try {
    if (wakeWanted && 'wakeLock' in navigator && document.visibilityState === 'visible') {
      if (!wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => {
          wakeLock = null;
        });
      }
    } else if (!wakeWanted && wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch {
    // ignore wake lock denial
  }
}

async function refreshToken(): Promise<boolean> {
  const { data } = await sb.auth.refreshSession();
  const tok = data.session?.access_token;
  if (tok) {
    accessToken = tok;
    return true;
  }
  const cur = await sb.auth.getSession();
  if (cur.data.session?.access_token) {
    accessToken = cur.data.session.access_token;
    return true;
  }
  return false;
}

async function liveApi<T>(path: string, body?: Record<string, unknown>, retried = false): Promise<T> {
  const res = await fetch(`${liveServerUrl}${path}`, {
    method: body ? 'POST' : 'GET',
    headers: {
      authorization: `Bearer ${accessToken}`,
      ...(body ? { 'content-type': 'application/json' } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });
  if (res.status === 401 && !retried) {
    if (await refreshToken()) {
      return liveApi<T>(path, body, true);
    }
  }
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const err = new Error(String(json.error || res.statusText || `HTTP ${res.status}`)) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  return json as T;
}

function hhmm(ts: number): string {
  try {
    return new Date(ts).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

function renderAuthScreen(): void {
  if (!root) return;
  if (pollTimer) {
    window.clearInterval(pollTimer);
    pollTimer = null;
  }
  root.innerHTML = `
    <div style="min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:24px 16px;background:var(--bg)">
      <section class="card" style="width:min(400px,100%);padding:24px 20px">
        <div style="text-align:center;margin-bottom:18px">
          <div class="auth-gate-emblem" style="margin:0 auto 10px">ض</div>
          <h1 style="margin:0 0 4px;font-size:22px">Пульт эфира</h1>
          <p class="small muted" style="margin:0">Вход для преподавателя Arabic Room</p>
        </div>
        ${flashMsg ? `<div class="chat-error-bar" style="border-radius:10px;margin-bottom:12px">${esc(flashMsg)}</div>` : ''}
        <button class="btn-google" type="button" id="rm-google-btn" style="margin-bottom:12px">
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          <span>Войти через Google</span>
        </button>
        <div class="auth-divider"><span>или по email</span></div>
        <form id="rm-login-form">
          <div class="field">
            <label class="small">Email</label>
            <input name="email" type="email" required autocomplete="email" placeholder="name@example.com" style="font-size:16px" />
          </div>
          <div class="field">
            <label class="small">Пароль</label>
            <input name="password" type="password" required minlength="6" autocomplete="current-password" placeholder="••••••••" style="font-size:16px" />
          </div>
          <button type="submit" class="btn" style="width:100%">Войти в пульт</button>
        </form>
      </section>
    </div>
  `;

  root.querySelector('#rm-google-btn')?.addEventListener('click', async () => {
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

  root.querySelector('#rm-login-form')?.addEventListener('submit', async (ev) => {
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
    await bootRemote();
  });
}

function renderForbidden(name: string): void {
  if (!root) return;
  root.innerHTML = `
    <div style="min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:24px 16px;background:var(--bg)">
      <section class="card" style="width:min(420px,100%);text-align:center;padding:24px">
        <div style="font-size:36px;margin-bottom:8px">🔒</div>
        <h2 style="margin:0 0 8px">Только для преподавателя</h2>
        <p class="small muted" style="margin:0 0 16px">Вы вошли как ${esc(name || 'ученик')}. Пульт эфира доступен только преподавателям и администратору.</p>
        <div class="row" style="justify-content:center;gap:8px">
          <a href="./" class="btn sm">На главную</a>
          <button type="button" class="btn outline sm" id="rm-logout-btn">Сменить аккаунт</button>
        </div>
      </section>
    </div>
  `;
  root.querySelector('#rm-logout-btn')?.addEventListener('click', async () => {
    await sb.auth.signOut();
    renderAuthScreen();
  });
}

function renderShell(): void {
  if (!root) return;
  root.innerHTML = `
    <div class="rm-shell">
      <header class="rm-head">
        <div class="rm-row">
          <span style="font-size:15px;font-weight:800">🎥 Пульт эфира</span>
          <div style="display:flex;align-items:center;gap:6px">
            <button type="button" class="rm-pill ok" id="rm-wake">☀️ Не гаснет</button>
            <button type="button" class="rm-pill" id="rm-sound">${soundOn ? '🔔 Вкл' : '🔕 Выкл'}</button>
            <button type="button" class="rm-pill" id="rm-signout" title="Выйти">Выйти</button>
          </div>
        </div>
        <div class="rm-status" id="rm-status-bar">
          <span id="rm-live-state">Подключение…</span>
          <span class="muted" id="rm-counts">Ж: 0 · М: 0</span>
        </div>
        <div class="rm-tabs" id="rm-tabs">
          <button type="button" class="rm-tab" data-tab="all">Все</button>
          <button type="button" class="rm-tab" data-tab="f">Жен <span class="rm-bdg" id="rm-bdg-f" hidden>0</span></button>
          <button type="button" class="rm-tab" data-tab="m">Муж <span class="rm-bdg" id="rm-bdg-m" hidden>0</span></button>
          <button type="button" class="rm-tab" data-tab="hands">✋ <span id="rm-bdg-h">0</span></button>
        </div>
      </header>

      <div id="rm-err" class="rm-err" hidden></div>

      <div class="rm-modebar" id="rm-modebar" hidden>
        <select id="rm-mode-sel">
          <option value="teacher">🔒 Сообщения учеников вижу только я</option>
          <option value="class">👥 Ученики видят сообщения друг друга</option>
          <option value="closed">🚫 Чат закрыт — писать нельзя</option>
        </select>
      </div>

      <main class="rm-feed" id="rm-feed"></main>

      <footer class="rm-foot" id="rm-foot">
        <div class="rm-replybar" id="rm-replybar" hidden>
          <span id="rm-reply-text" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></span>
          <button type="button" class="rm-btn-sm" id="rm-reply-cancel">✕</button>
        </div>
        <div class="rm-targets" id="rm-targets">
          <span class="muted">Кому:</span>
          <button type="button" class="rm-to" data-to="both">Обоим</button>
          <button type="button" class="rm-to" data-to="f">Женский</button>
          <button type="button" class="rm-to" data-to="m">Мужской</button>
        </div>
        <form class="rm-inputrow" id="rm-form">
          <input id="rm-input" type="text" maxlength="500" autocomplete="off" placeholder="Объявление обоим классам…" />
          <button type="submit" class="rm-send">➤</button>
        </form>
      </footer>
    </div>
  `;

  root.querySelector('#rm-wake')?.addEventListener('click', () => {
    wakeWanted = !wakeWanted;
    void syncWakeLock();
    const b = root.querySelector<HTMLButtonElement>('#rm-wake');
    if (b) {
      b.textContent = wakeWanted ? '☀️ Не гаснет' : '🌙 Обычный';
      b.classList.toggle('ok', wakeWanted);
    }
  });

  root.querySelector('#rm-sound')?.addEventListener('click', () => {
    soundOn = !soundOn;
    try {
      localStorage.setItem('ar_remote_sound', soundOn ? '1' : '0');
    } catch {
      // ignore
    }
    const b = root.querySelector<HTMLButtonElement>('#rm-sound');
    if (b) b.textContent = soundOn ? '🔔 Вкл' : '🔕 Выкл';
    if (soundOn) chime();
  });

  root.querySelector('#rm-signout')?.addEventListener('click', async () => {
    if (!confirm('Выйти из аккаунта на этом телефоне?')) return;
    await sb.auth.signOut();
    renderAuthScreen();
  });

  root.querySelectorAll<HTMLButtonElement>('#rm-tabs .rm-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = (btn.dataset.tab as TabKey) || 'all';
      if (activeTab === 'f') {
        unread.f = 0;
        sendTo = 'f';
        msgs.forEach((m) => {
          if (m.cls === 'f') freshMsgIds.delete(m.id);
        });
      } else if (activeTab === 'm') {
        unread.m = 0;
        sendTo = 'm';
        msgs.forEach((m) => {
          if (m.cls === 'm') freshMsgIds.delete(m.id);
        });
      } else if (activeTab === 'all') {
        unread.f = 0;
        unread.m = 0;
        sendTo = 'both';
        freshMsgIds.clear();
      }
      renderState(true);
    });
  });

  root.querySelectorAll<HTMLButtonElement>('#rm-targets .rm-to').forEach((btn) => {
    btn.addEventListener('click', () => {
      sendTo = (btn.dataset.to as SendTarget) || 'both';
      renderControls();
    });
  });

  root.querySelector('#rm-reply-cancel')?.addEventListener('click', () => {
    replyTo = null;
    renderControls();
  });

  root.querySelector<HTMLSelectElement>('#rm-mode-sel')?.addEventListener('change', async (ev) => {
    if (activeTab !== 'f' && activeTab !== 'm') return;
    const val = (ev.currentTarget as HTMLSelectElement).value;
    try {
      const res = await liveApi<{ mode: { m: string; f: string } }>('/api/live/chat/mode', {
        cls: activeTab,
        mode: val
      });
      if (res.mode) chatMode = res.mode;
      lastError = null;
    } catch (err) {
      lastError = (err as Error).message;
    }
    renderState(false);
  });

  root.querySelector<HTMLFormElement>('#rm-form')?.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const inp = root.querySelector<HTMLInputElement>('#rm-input');
    const text = (inp?.value || '').trim();
    if (!text) return;
    try {
      if (replyTo) {
        await liveApi('/api/live/chat/reply', { id: replyTo.id, text, all: replyTo.all });
        replyTo = null;
      } else {
        await liveApi('/api/live/chat/announce', { cls: sendTo, text });
      }
      if (inp) inp.value = '';
      lastError = null;
      await pollOnce(true);
    } catch (err) {
      lastError = (err as Error).message;
      renderControls();
    }
  });

  root.querySelector('#rm-feed')?.addEventListener('click', async (ev) => {
    const target = (ev.target as HTMLElement).closest<HTMLButtonElement>('button[data-act]');
    if (!target) return;
    const act = target.dataset.act;

    if (act === 'reply-priv' || act === 'reply-all') {
      const id = Number(target.dataset.id);
      const m = msgs.find((x) => x.id === id);
      if (!m) return;
      replyTo = { id: m.id, cls: m.cls, name: m.from.name, all: act === 'reply-all' };
      freshMsgIds.delete(m.id);
      renderControls();
      root.querySelector<HTMLInputElement>('#rm-input')?.focus();
      return;
    }

    target.disabled = true;
    try {
      if (act === 'del-msg') {
        if (!confirm('Удалить сообщение у всех?')) {
          target.disabled = false;
          return;
        }
        await liveApi('/api/live/chat/delete', { id: Number(target.dataset.id) });
      } else if (act === 'mic-on' || act === 'mic-off') {
        await liveApi('/api/live/mic', {
          cls: target.dataset.cls,
          identity: target.dataset.id,
          allow: act === 'mic-on'
        });
      } else if (act === 'lower-hand') {
        await liveApi('/api/live/lower-hand', {
          cls: target.dataset.cls,
          identity: target.dataset.id
        });
      } else if (act === 'lower-all') {
        await Promise.all([
          liveApi('/api/live/lower-all', { cls: 'f' }).catch(() => null),
          liveApi('/api/live/lower-all', { cls: 'm' }).catch(() => null)
        ]);
      } else if (act === 'mute-all') {
        await liveApi('/api/live/mute-all', {});
      }
      lastError = null;
      await pollOnce(false);
    } catch (err) {
      lastError = (err as Error).message;
      target.disabled = false;
      renderControls();
    }
  });
}

function renderControls(): void {
  if (!root) return;
  const errEl = root.querySelector<HTMLElement>('#rm-err');
  if (errEl) {
    errEl.hidden = !lastError;
    errEl.textContent = lastError || '';
  }

  const stateEl = root.querySelector<HTMLElement>('#rm-live-state');
  if (stateEl) {
    stateEl.innerHTML = lessonActive
      ? '<span style="color:var(--ok,#10b981);font-weight:700">● Эфир идёт на ПК</span>'
      : '<span class="muted">○ Эфир сейчас не запущен</span>';
  }
  const cntEl = root.querySelector<HTMLElement>('#rm-counts');
  if (cntEl) {
    cntEl.textContent = peopleEndpointAvailable
      ? `Ж: ${people.f.length} · М: ${people.m.length}`
      : 'только чат';
  }

  root.querySelectorAll<HTMLButtonElement>('#rm-tabs .rm-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === activeTab);
  });

  const bf = root.querySelector<HTMLElement>('#rm-bdg-f');
  if (bf) {
    bf.hidden = unread.f === 0;
    bf.textContent = String(unread.f);
  }
  const bm = root.querySelector<HTMLElement>('#rm-bdg-m');
  if (bm) {
    bm.hidden = unread.m === 0;
    bm.textContent = String(unread.m);
  }
  const totalHands =
    people.f.filter((p) => p.hand > 0).length + people.m.filter((p) => p.hand > 0).length;
  const bh = root.querySelector<HTMLElement>('#rm-bdg-h');
  if (bh) bh.textContent = String(totalHands);

  const modeBar = root.querySelector<HTMLElement>('#rm-modebar');
  const modeSel = root.querySelector<HTMLSelectElement>('#rm-mode-sel');
  if (modeBar && modeSel) {
    const showMode = lessonActive && (activeTab === 'f' || activeTab === 'm');
    modeBar.hidden = !showMode;
    if (showMode) modeSel.value = chatMode[activeTab as 'f' | 'm'] || 'teacher';
  }

  const foot = root.querySelector<HTMLElement>('#rm-foot');
  const replyBar = root.querySelector<HTMLElement>('#rm-replybar');
  const replyText = root.querySelector<HTMLElement>('#rm-reply-text');
  const targets = root.querySelector<HTMLElement>('#rm-targets');
  const inp = root.querySelector<HTMLInputElement>('#rm-input');

  if (foot) foot.hidden = activeTab === 'hands';
  if (replyBar && replyText && targets && inp) {
    if (replyTo) {
      replyBar.hidden = false;
      targets.hidden = true;
      replyText.textContent = `${replyTo.all ? '📢 Ответ классу' : '🔒 Личный ответ'} → ${replyTo.name}`;
      inp.placeholder = replyTo.all
        ? 'Ответ увидит весь класс…'
        : 'Личный ответ (увидит только ученик)…';
    } else {
      replyBar.hidden = true;
      targets.hidden = false;
      root.querySelectorAll<HTMLButtonElement>('#rm-targets .rm-to').forEach((b) => {
        b.classList.toggle('active', b.dataset.to === sendTo);
      });
      inp.placeholder =
        sendTo === 'both'
          ? 'Объявление обоим классам…'
          : sendTo === 'f'
          ? 'Объявление Женскому классу…'
          : 'Объявление Мужскому классу…';
    }
  }
}

function renderState(forceScroll: boolean): void {
  renderControls();
  if (!root) return;
  const feed = root.querySelector<HTMLElement>('#rm-feed');
  if (!feed) return;

  if (activeTab === 'hands') {
    if (!peopleEndpointAvailable) {
      feed.innerHTML = `<div class="rm-empty">Список поднятых рук появится после обновления сервера <code>live.darulmaarif.ru</code> (эндпоинт <code>/api/live/people</code>).<br><br><button type="button" class="rm-btn-sm bad" data-act="mute-all">🔇 Выкл. микрофоны всем</button></div>`;
      return;
    }
    const allPeople = [
      ...people.f.map((p) => ({ ...p, cls: 'f' as const })),
      ...people.m.map((p) => ({ ...p, cls: 'm' as const }))
    ].sort(
      (a, b) =>
        (b.hand > 0 ? 1 : 0) - (a.hand > 0 ? 1 : 0) ||
        (a.hand || 9e15) - (b.hand || 9e15) ||
        (b.speak ? 1 : 0) - (a.speak ? 1 : 0) ||
        a.name.localeCompare(b.name, 'ru')
    );
    const handsCount = allPeople.filter((p) => p.hand > 0).length;
    feed.innerHTML = `
      <div class="rm-row" style="margin-bottom:2px">
        <span class="small muted" style="font-weight:700">В классе: ${allPeople.length} · ✋ Рук: ${handsCount}</span>
        <div style="display:flex;gap:6px">
          ${handsCount > 0 ? `<button type="button" class="rm-btn-sm" data-act="lower-all">↓ Опустить все</button>` : ''}
          <button type="button" class="rm-btn-sm bad" data-act="mute-all">🔇 Выкл. всем</button>
        </div>
      </div>
      ${
        allPeople.length === 0
          ? `<div class="rm-empty">${lessonActive ? 'Ученики ещё подключаются…' : 'Когда вы начнёте эфир на компьютере, здесь появятся поднятые руки и список учеников.'}</div>`
          : allPeople
              .map(
                (p) => `
              <div class="rm-person ${p.hand > 0 ? 'hand' : ''}">
                <div style="min-width:0">
                  <div style="display:flex;align-items:center;gap:6px">
                    <span class="rm-cls ${p.cls}">${p.cls === 'f' ? 'Ж' : 'М'}</span>
                    <b style="font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(p.name)}</b>
                    ${p.hand > 0 ? '<span>✋</span>' : ''}
                    ${p.mic ? '<span>🎤</span>' : ''}
                  </div>
                  <div class="small muted" style="margin-top:2px">
                    ${p.speak ? 'Микрофон разрешён' : p.hand > 0 ? 'Поднял(а) руку — ждёт слова' : 'Слушает'}
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
                  <button type="button" class="rm-btn-sm ${p.speak ? 'bad' : 'ok'}" data-act="${p.speak ? 'mic-off' : 'mic-on'}" data-cls="${p.cls}" data-id="${esc(p.identity)}">
                    ${p.speak ? 'Забрать 🎤' : 'Дать 🎤'}
                  </button>
                  ${
                    p.hand > 0
                      ? `<button type="button" class="rm-btn-sm" title="Опустить руку" data-act="lower-hand" data-cls="${p.cls}" data-id="${esc(p.identity)}">↓</button>`
                      : ''
                  }
                </div>
              </div>
            `
              )
              .join('')
      }
    `;
    return;
  }

  const nearBottom = feed.scrollHeight - feed.scrollTop - feed.clientHeight < 80;
  const list = (activeTab === 'all' ? msgs : msgs.filter((m) => m.cls === activeTab)).sort((a, b) => a.id - b.id);

  if (list.length === 0) {
    feed.innerHTML = `<div class="rm-empty">${lessonActive ? 'Сообщений пока нет.' : 'Эфир ещё не запущен на компьютере. Как только начнёте урок, сообщения появятся здесь автоматически.'}</div>`;
    return;
  }

  feed.innerHTML = list
    .map((m) => {
      const isT = m.from.role === 'teacher';
      const isFresh = freshMsgIds.has(m.id);
      const visLabel = isT
        ? m.vis === 'private'
          ? `лично: ${m.toName || ''}`
          : 'всему классу'
        : m.vis === 'teacher'
        ? 'видите только вы'
        : 'видит весь класс';

      return `
        <article class="rm-msg ${isT ? 'teacher' : ''} ${isFresh ? 'fresh' : ''}">
          <div class="rm-mhead">
            <div style="display:flex;align-items:center;gap:6px;min-width:0;flex-wrap:wrap">
              <span class="rm-cls ${m.cls}">${m.cls === 'f' ? 'Ж' : 'М'}</span>
              <b style="color:${isT ? 'var(--brand,#0f7a5e)' : 'var(--ink)'}">${esc(isT ? 'Преподаватель' : m.from.name)}</b>
              <span class="muted">· ${esc(visLabel)}</span>
            </div>
            <span class="muted" style="flex-shrink:0">${esc(hhmm(m.ts))}</span>
          </div>
          ${m.re ? `<div class="rm-quote">${esc(m.re.name)}: ${esc(m.re.text)}</div>` : ''}
          <div class="rm-text">${esc(m.text)}</div>
          <div class="rm-acts">
            ${
              !isT
                ? `<button type="button" data-act="reply-priv" data-id="${m.id}">🔒 Лично</button>
                   <button type="button" data-act="reply-all" data-id="${m.id}">📢 В класс</button>`
                : ''
            }
            <button type="button" class="del" data-act="del-msg" data-id="${m.id}">Удалить</button>
          </div>
        </article>
      `;
    })
    .join('');

  if (forceScroll || nearBottom) {
    feed.scrollTop = feed.scrollHeight;
  }
}

async function pollOnce(forceScroll = false): Promise<void> {
  try {
    const [chatRes, peopleRes] = await Promise.all([
      liveApi<{ mode: { m: string; f: string } | null; msgs: LiveChatMsg[] }>('/api/live/chat'),
      liveApi<PeopleResponse>('/api/live/people').catch((err: Error & { status?: number }) => {
        if (err.status === 404) {
          peopleEndpointAvailable = false;
          return null;
        }
        throw err;
      })
    ]);

    if (peopleRes) {
      peopleEndpointAvailable = true;
      lessonActive = Boolean(peopleRes.active);
      people = { m: peopleRes.m || [], f: peopleRes.f || [] };
      const nowHands = new Set<string>();
      for (const p of [...people.f, ...people.m]) {
        if (p.hand > 0) nowHands.add(p.identity);
      }
      if (initializedHands && [...nowHands].some((id) => !knownHands.has(id))) {
        chime();
      }
      knownHands = nowHands;
      initializedHands = true;
    } else {
      lessonActive = Boolean(chatRes.mode);
    }

    if (chatRes.mode) chatMode = chatRes.mode;
    const incoming = Array.isArray(chatRes.msgs) ? chatRes.msgs : [];
    let gotNewStudentMsg = false;
    for (const m of incoming) {
      if (!knownMsgIds.has(m.id)) {
        knownMsgIds.add(m.id);
        if (initializedMsgs && m.from.role === 'student') {
          gotNewStudentMsg = true;
          freshMsgIds.add(m.id);
          if (activeTab !== 'all' && activeTab !== m.cls) {
            unread[m.cls]++;
          }
        }
      }
    }
    if (!initializedMsgs) initializedMsgs = true;
    msgs = incoming;
    if (gotNewStudentMsg) chime();
    lastError = null;
  } catch (err) {
    lastError = `Нет связи с видеоклассом: ${(err as Error).message}`;
  }
  renderState(forceScroll);
}

async function bootRemote(): Promise<void> {
  settingsManager.init();
  const { data } = await sb.auth.getSession();
  const session = data.session;
  if (!session?.user) {
    renderAuthScreen();
    return;
  }
  accessToken = session.access_token;

  const { data: profData } = await sb.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
  const profile = (profData as Profile | null) ?? null;
  settingsManager.syncFromProfile(profile);

  if (!profile || (profile.role !== 'teacher' && profile.role !== 'admin')) {
    renderForbidden(profile?.full_name || session.user.email || 'ученик');
    return;
  }

  liveServerUrl = await fetchLiveServerUrl();
  renderShell();
  void syncWakeLock();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      void syncWakeLock();
      void pollOnce(false);
    }
  });

  sb.auth.onAuthStateChange((ev, sess) => {
    if (sess?.access_token) accessToken = sess.access_token;
    if (ev === 'SIGNED_OUT') renderAuthScreen();
  });

  await pollOnce(true);
  if (pollTimer) window.clearInterval(pollTimer);
  pollTimer = window.setInterval(() => {
    if (document.visibilityState === 'visible') void pollOnce(false);
  }, 1800);
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

void bootRemote();
