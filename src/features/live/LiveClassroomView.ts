import { isBrowserOnline } from '../../core/offlineManager';
import { sb } from '../../core/supabase';
import type { Profile } from '../../domain/types';
import { esc } from '../../ui/helpers';
import {
  DEFAULT_LIVE_SERVER_URL,
  fetchLiveServerUrl,
  fetchLiveWhoami,
  saveLiveServerUrl
} from './liveApi';

declare global {
  interface Window {
    Capacitor?: {
      getPlatform?: () => string;
      Plugins?: {
        KeepAwake?: {
          keepAwake: () => Promise<void>;
          allowSleep: () => Promise<void>;
        };
      };
    };
  }
}

function isIosPlatform(): boolean {
  const capPlat = window.Capacitor?.getPlatform?.();
  if (capPlat === 'ios') return true;
  return /iPad|iPhone|iPod/.test(navigator.userAgent);
}

export class LiveClassroomView {
  private liveFrame: HTMLIFrameElement | null = null;
  private liveOrigin = DEFAULT_LIVE_SERVER_URL;
  private wakeLock: WakeLockSentinel | null = null;
  private keepAwakeActive = false;
  private fullscreenMode = false;
  private flash: string | null = null;

  private boundOnMessage: ((e: MessageEvent) => void) | null = null;
  private boundOnVisibility: (() => void) | null = null;
  private authUnsubscribe: (() => void) | null = null;

  unmount(): void {
    if (this.boundOnMessage) {
      window.removeEventListener('message', this.boundOnMessage);
      this.boundOnMessage = null;
    }
    if (this.boundOnVisibility) {
      document.removeEventListener('visibilitychange', this.boundOnVisibility);
      this.boundOnVisibility = null;
    }
    if (this.authUnsubscribe) {
      this.authUnsubscribe();
      this.authUnsubscribe = null;
    }
    this.liveFrame = null;
    this.fullscreenMode = false;
    document.body.classList.remove('live-fullscreen-on');
    void this.setScreenAwake(false);
  }

  private async setScreenAwake(on: boolean, force = false): Promise<void> {
    if (on === this.keepAwakeActive && !force) return;
    this.keepAwakeActive = on;

    try {
      const ka = window.Capacitor?.Plugins?.KeepAwake;
      if (ka) {
        if (on) await ka.keepAwake();
        else await ka.allowSleep();
      }
    } catch {
      // ignore Capacitor plugin error on web
    }

    try {
      if (on) {
        if (!this.wakeLock && 'wakeLock' in navigator && navigator.wakeLock) {
          this.wakeLock = await navigator.wakeLock.request('screen');
          this.wakeLock.addEventListener('release', () => {
            this.wakeLock = null;
          });
        }
      } else if (this.wakeLock) {
        const wl = this.wakeLock;
        this.wakeLock = null;
        await wl.release();
      }
    } catch {
      this.wakeLock = null;
    }
  }

  private async sendVkAuthToken(): Promise<void> {
    if (!this.liveFrame?.contentWindow) return;
    try {
      const { data } = await sb.auth.getSession();
      const token = data.session?.access_token;
      if (token) {
        this.liveFrame.contentWindow.postMessage({ type: 'vk-auth', token }, this.liveOrigin);
      }
    } catch {
      // ignore transient session read errors
    }
  }

  async mount(
    container: HTMLElement,
    opts: {
      userId: string | null;
      profile: Profile | null;
      onRequireSignIn: () => void;
      onOpenJoinGroup: () => void;
      onOpenAudienceSettings: () => void;
    }
  ): Promise<void> {
    this.unmount();

    if (!opts.userId || !opts.profile) {
      container.innerHTML = `
        <section class="card" style="max-width:580px;margin:0 auto;text-align:center">
          <div style="font-size:38px;margin-bottom:6px">📹</div>
          <h2 style="margin:0 0 8px">Онлайн-уроки и Видеокласс</h2>
          <p class="small muted" style="margin:0 0 16px">
            Войдите в свой аккаунт Arabic Room, чтобы подключаться к живым онлайн-урокам с преподавателем.
          </p>
          <button type="button" class="btn" id="live-signin-btn">Войти в аккаунт</button>
        </section>
      `;
      container.querySelector('#live-signin-btn')?.addEventListener('click', opts.onRequireSignIn);
      return;
    }

    if (!isBrowserOnline()) {
      container.innerHTML = `
        <section class="card" style="max-width:560px;margin:0 auto;text-align:center;padding:28px 20px">
          <div style="font-size:38px;margin-bottom:8px">📡</div>
          <h2 style="margin:0 0 8px">Нет подключения к интернету</h2>
          <p class="small muted" style="margin:0 0 16px;line-height:1.5">
            Прямой эфир (Видеокласс) работает только при наличии интернета. Подключитесь к сети и обновите страницу.
          </p>
          <button type="button" class="btn" id="live-offline-retry">Повторить</button>
        </section>
      `;
      container.querySelector('#live-offline-retry')?.addEventListener('click', () => {
        void this.mount(container, opts);
      });
      return;
    }

    container.innerHTML = `<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>`;

    const isAdmin = opts.profile.role === 'admin';
    const isTeacher = isAdmin || opts.profile.role === 'teacher';

    let serverUrl = DEFAULT_LIVE_SERVER_URL;
    let whoami: Awaited<ReturnType<typeof fetchLiveWhoami>> = null;

    try {
      [serverUrl, whoami] = await Promise.all([fetchLiveServerUrl(), fetchLiveWhoami()]);
    } catch (err) {
      const msg = String((err as Error)?.message || '').toLowerCase();
      const offline = !isBrowserOnline() || msg.includes('load failed') || msg.includes('failed to fetch');
      container.innerHTML = offline
        ? `
          <section class="card" style="max-width:560px;margin:0 auto;text-align:center;padding:28px 20px">
            <div style="font-size:38px;margin-bottom:8px">📡</div>
            <h2 style="margin:0 0 8px">Нет подключения к интернету</h2>
            <p class="small muted" style="margin:0 0 16px;line-height:1.5">
              Прямой эфир (Видеокласс) работает только при наличии интернета. Подключитесь к сети и повторите попытку.
            </p>
            <button type="button" class="btn" id="live-offline-retry">Повторить</button>
          </section>
        `
        : `
          <div class="card">
            <h3 style="margin:0 0 6px">Не удалось загрузить данные Видеокласса</h3>
            <p class="small muted" style="margin:0">${esc((err as Error).message)}</p>
          </div>
        `;
      container.querySelector('#live-offline-retry')?.addEventListener('click', () => {
        void this.mount(container, opts);
      });
      return;
    }

    // Проверка допуска ученика к эфиру
    if (!isTeacher) {
      const studentClasses = whoami?.classes ?? [];
      if (studentClasses.length === 0) {
        container.innerHTML = `
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">👨‍🏫</div>
            <h2 style="margin:0 0 8px">Прямой эфир доступен участникам учебных групп</h2>
            <p class="small muted" style="margin:0 0 16px">
              Чтобы заходить на живые онлайн-трансляции уроков, введите 6-значный код приглашения вашей мужской или женской группы в Личном кабинете.
            </p>
            <button type="button" class="btn gold" id="live-join-grp-btn">Ввести код группы в Личном кабинете →</button>
          </section>
        `;
        container
          .querySelector('#live-join-grp-btn')
          ?.addEventListener('click', opts.onOpenJoinGroup);
        return;
      }

      const hasAllowedClass = studentClasses.some((c) => c.live);
      if (!hasAllowedClass) {
        container.innerHTML = `
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px">Эфир сейчас закрыт или идёт для отдельной подгруппы</h2>
            <p class="small muted" style="margin:0">
              Преподаватель включил выборочный доступ к текущему эфиру. Когда начнётся урок для вашей группы, вам придёт уведомление в колокольчик 🔔.
            </p>
          </section>
        `;
        return;
      }
    }

    try {
      this.liveOrigin = new URL(serverUrl).origin;
    } catch {
      this.liveOrigin = DEFAULT_LIVE_SERVER_URL;
    }

    const allowAttr = isIosPlatform()
      ? 'camera; microphone; autoplay; fullscreen; screen-wake-lock'
      : 'camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock';

    container.innerHTML = `
      ${
        this.flash
          ? `<div class="card" style="margin-bottom:12px;border-color:var(--brand);background:var(--brand-soft)"><b>${esc(
              this.flash
            )}</b></div>`
          : ''
      }

      <div class="live-toolbar card" id="live-toolbar-card">
        <div class="row" style="justify-content:space-between;width:100%">
          <div class="row" style="gap:8px">
            <span class="badge ok">🔴 ${isTeacher ? 'Видеокласс преподавателя' : 'Прямой эфир урока'}</span>
            <span class="small muted">Экран защищён от гашения во время эфира</span>
          </div>
          <div class="row" style="gap:8px">
            ${
              isTeacher
                ? `<button type="button" class="btn outline sm" id="live-open-audience">
                     👥 Допуск учеников и рассылка ссылки
                   </button>`
                : ''
            }
            <button type="button" class="btn outline sm" id="live-reload-frame" title="Переподключить окно эфира">
              ↻ Обновить
            </button>
            <a href="${esc(serverUrl)}/" target="_blank" rel="noopener" class="btn outline sm">
              ↗ В новом окне
            </a>
            <button type="button" class="btn sm" id="live-toggle-fs">
              ⛶ На весь экран
            </button>
          </div>
        </div>

        ${
          isAdmin
            ? `
          <details style="margin-top:10px;width:100%">
            <summary class="small muted" style="cursor:pointer;font-weight:700">
              🌐 Настройка адреса видеосервера (текущий: ${esc(serverUrl)})
            </summary>
            <form id="form-live-url" class="row" style="margin-top:8px">
              <input
                name="url"
                value="${esc(serverUrl)}"
                required
                placeholder="https://live.darulmaarif.ru"
                style="flex:1;min-width:240px;padding:8px 12px;border-radius:10px;border:1px solid var(--border);background:var(--bg)"
              />
              <button type="submit" class="btn sm">Сохранить адрес</button>
            </form>
            <div class="small muted" style="margin-top:6px">
              Сервер проверяет токен сессии через функцию <code>public.live_whoami()</code> в базе Arabic Room.
            </div>
          </details>
        `
            : ''
        }
      </div>

      <div class="live-stage" id="live-stage-wrap">
        <button type="button" class="live-exit-fs-btn" id="live-exit-fs" hidden>✕ Свернуть из полного экрана</button>
        <div id="live-iframe-host" class="live-iframe-host"></div>
      </div>
    `;

    const iframeHost = container.querySelector<HTMLElement>('#live-iframe-host');
    if (iframeHost) {
      const frame = document.createElement('iframe');
      frame.title = isTeacher ? 'Видеокласс' : 'Прямой эфир';
      frame.allow = allowAttr;
      frame.allowFullscreen = true;
      frame.src = `${serverUrl}/`;
      iframeHost.appendChild(frame);
      this.liveFrame = frame;
      frame.addEventListener('load', () => {
        void this.sendVkAuthToken();
      });
    }

    const stageWrap = container.querySelector<HTMLElement>('#live-stage-wrap');
    const exitFsBtn = container.querySelector<HTMLButtonElement>('#live-exit-fs');

    const applyFsState = (on: boolean): void => {
      this.fullscreenMode = on;
      stageWrap?.classList.toggle('fullscreen', on);
      document.body.classList.toggle('live-fullscreen-on', on);
      if (exitFsBtn) exitFsBtn.hidden = !on;
    };

    // Протокол бесшовной авторизации vk-ready / vk-need-auth / vk-auth и синхронизации полного экрана vk-fullscreen
    this.boundOnMessage = (e: MessageEvent): void => {
      if (
        e.origin !== this.liveOrigin ||
        !this.liveFrame ||
        e.source !== this.liveFrame.contentWindow ||
        !e.data
      ) {
        return;
      }
      const msg = e.data as { type?: string; on?: boolean };
      if (msg.type === 'vk-ready') {
        void this.sendVkAuthToken();
      } else if (msg.type === 'vk-need-auth') {
        sb.auth.refreshSession().then(
          () => this.sendVkAuthToken(),
          () => this.sendVkAuthToken()
        );
      } else if (msg.type === 'vk-fullscreen') {
        applyFsState(typeof msg.on === 'boolean' ? msg.on : !this.fullscreenMode);
      }
    };
    window.addEventListener('message', this.boundOnMessage);

    const { data: sub } = sb.auth.onAuthStateChange((ev) => {
      if (ev === 'TOKEN_REFRESHED' || ev === 'SIGNED_IN') {
        void this.sendVkAuthToken();
      }
    });
    this.authUnsubscribe = () => sub.subscription.unsubscribe();

    // Удержание экрана включённым во время живого урока
    void this.setScreenAwake(true);
    this.boundOnVisibility = (): void => {
      if (document.visibilityState === 'visible' && this.keepAwakeActive) {
        void this.setScreenAwake(true, true);
      }
    };
    document.addEventListener('visibilitychange', this.boundOnVisibility);

    // Обработчики кнопок панели Видеокласса
    container
      .querySelector('#live-open-audience')
      ?.addEventListener('click', opts.onOpenAudienceSettings);

    container.querySelector('#live-reload-frame')?.addEventListener('click', () => {
      if (this.liveFrame) {
        this.liveFrame.src = `${serverUrl}/`;
      }
    });

    container.querySelector('#live-toggle-fs')?.addEventListener('click', () => {
      applyFsState(!this.fullscreenMode);
    });
    exitFsBtn?.addEventListener('click', () => applyFsState(false));

    container.querySelector('#form-live-url')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target as HTMLFormElement);
      const rawUrl = String(fd.get('url') || '').trim();
      if (!rawUrl) return;
      try {
        const saved = await saveLiveServerUrl(rawUrl);
        this.flash = `✓ Адрес видеосервера обновлён: ${saved}`;
        await this.mount(container, opts);
      } catch (err) {
        this.flash = `Ошибка сохранения адреса: ${(err as Error).message}`;
        await this.mount(container, opts);
      }
    });
  }
}
