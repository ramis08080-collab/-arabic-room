import type { DialogLine } from '../domain/types';
import { ensureNativeMediaPlaybackMode, getNativePlatform } from './nativeBridge';
import {
  deleteCachedAudio,
  fetchAndCacheAudioBuffer,
  getCachedAudioBuffer,
  isBrowserOnline
} from './offlineManager';

// Единый аудиоплеер Arabic Room (iOS WKWebView, Android WebView и Web/PWA):
// 1) Приоритет: локально сохранённый валидный ArrayBuffer в IndexedDB → Web Audio API (0 мс, без сети).
// 2) Автовосстановление: если локальный файл отсутствует, повреждён или не декодируется —
//    немедленно удаляет битую запись и заново скачивает аудио из Supabase (без зависаний и без blob:capacitor://).
// 3) Устойчивый AudioContext: корректно восстанавливается из 'suspended' и iOS-состояния 'interrupted'
//    с таймаутом и авто-пересозданием; при stop() полностью освобождает HTMLAudioElement-декодеры.
// 4) Для аятов Корана fallback-синтез речи строго отключён (allowBrowserFallback = false).

type WebAudioPlayOutcome = 'played' | 'aborted' | 'decode_failed' | 'context_unavailable';

const AUDIO_CTX_RESUME_TIMEOUT_MS = 1200;
const HTML_AUDIO_LOAD_TIMEOUT_MS = 12000;

class AudioPlayer {
  private current: HTMLAudioElement | null = null;
  private currentSource: AudioBufferSourceNode | null = null;
  private audioCtx: AudioContext | null = null;
  private currentObjectUrl: string | null = null;
  private activeCleanup: (() => void) | null = null;
  private stopTimer: number | null = null;
  private sequenceToken = 0;
  private lifecycleBound = false;
  public studioRate = 1.0;
  public fallbackTtsRate = 0.9;

  constructor() {
    this.bindLifecycleListeners();
  }

  private bindLifecycleListeners(): void {
    if (this.lifecycleBound || typeof document === 'undefined') return;
    this.lifecycleBound = true;

    const handleResume = () => {
      if (document.visibilityState === 'hidden') return;
      // На iOS после возврата из фона AudioContext может оказаться в 'interrupted' — мягко будим его
      const ctx = this.audioCtx;
      if (ctx && (ctx.state === 'suspended' || (ctx.state as string) === 'interrupted')) {
        void ctx.resume().catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleResume);
    window.addEventListener('pageshow', handleResume);
  }

  private createFreshAudioContext(): AudioContext | null {
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      if (this.audioCtx && this.audioCtx.state !== 'closed') {
        const old = this.audioCtx;
        this.audioCtx = null;
        void old.close().catch(() => {});
      }
      this.audioCtx = new Ctx();
      return this.audioCtx;
    } catch {
      this.audioCtx = null;
      return null;
    }
  }

  private ensureAudioContextSync(): AudioContext | null {
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      if (!this.audioCtx || this.audioCtx.state === 'closed') {
        this.audioCtx = new Ctx();
      }
      const st = this.audioCtx.state as string;
      if (st === 'suspended' || st === 'interrupted') {
        void this.audioCtx.resume().catch(() => {});
      }
      return this.audioCtx;
    } catch {
      return null;
    }
  }

  private async resumeWithTimeout(ctx: AudioContext): Promise<boolean> {
    const st = ctx.state as string;
    if (st === 'running') return true;
    if (st === 'closed') return false;
    try {
      const resumed = await Promise.race<boolean>([
        ctx.resume().then(() => (ctx.state as string) === 'running'),
        new Promise<boolean>((resolve) =>
          window.setTimeout(() => resolve((ctx.state as string) === 'running'), AUDIO_CTX_RESUME_TIMEOUT_MS)
        )
      ]);
      return resumed;
    } catch {
      return false;
    }
  }

  private async getRunningAudioContext(): Promise<AudioContext | null> {
    let ctx = this.ensureAudioContextSync();
    if (!ctx) return null;
    if (await this.resumeWithTimeout(ctx)) return ctx;

    // Если старый AudioContext застрял в 'interrupted'/'suspended' после звонка или фона на iOS — пересоздаём
    ctx = this.createFreshAudioContext();
    if (!ctx) return null;
    if (await this.resumeWithTimeout(ctx)) return ctx;
    return null;
  }

  private revokeCurrentUrl(): void {
    if (this.currentObjectUrl) {
      URL.revokeObjectURL(this.currentObjectUrl);
      this.currentObjectUrl = null;
    }
  }

  private releaseHtmlAudio(audio: HTMLAudioElement | null): void {
    if (!audio) return;
    try {
      audio.onended = null;
      audio.onerror = null;
      audio.onabort = null;
      audio.oncanplay = null;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    } catch {
      // ignore cleanup errors
    }
  }

  stop(): void {
    this.sequenceToken++;
    if (this.stopTimer !== null) {
      window.clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }
    if (this.currentSource) {
      try {
        this.currentSource.onended = null;
        this.currentSource.stop();
        this.currentSource.disconnect();
      } catch {
        // already stopped
      }
      this.currentSource = null;
    }
    if (this.current) {
      const prev = this.current;
      this.current = null;
      this.releaseHtmlAudio(prev);
    }
    if (this.activeCleanup) {
      const fn = this.activeCleanup;
      this.activeCleanup = null;
      fn();
    }
    this.revokeCurrentUrl();
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  async speakArabic(
    text: string,
    voiceGender: 'm' | 'f' = 'm',
    audioUrl?: string | null,
    allowBrowserFallback = true
  ): Promise<void> {
    // Разблокируем AudioContext синхронно внутри пользовательского жеста (критично для iOS WKWebView)
    ensureNativeMediaPlaybackMode();
    this.ensureAudioContextSync();
    this.stop();
    const myToken = this.sequenceToken;
    return this.playSingleInternal(text, voiceGender, audioUrl, myToken, allowBrowserFallback);
  }

  private async playBufferViaWebAudio(buffer: ArrayBuffer, token: number): Promise<WebAudioPlayOutcome> {
    const ctx = await this.getRunningAudioContext();
    if (token !== this.sequenceToken) return 'aborted';
    if (!ctx) return 'context_unavailable';

    let decoded: AudioBuffer;
    try {
      // Передаём свежую копию slice(0), т.к. decodeAudioData отсоединяет переданный ArrayBuffer
      decoded = await ctx.decodeAudioData(buffer.slice(0));
    } catch {
      return 'decode_failed';
    }
    if (token !== this.sequenceToken) return 'aborted';
    if (!decoded || decoded.duration <= 0) return 'decode_failed';

    return new Promise<WebAudioPlayOutcome>((resolve) => {
      let settled = false;
      const finish = (outcome: WebAudioPlayOutcome) => {
        if (settled) return;
        settled = true;
        if (this.activeCleanup === onStopAbort) {
          this.activeCleanup = null;
        }
        if (safetyTimer !== null) {
          window.clearTimeout(safetyTimer);
          safetyTimer = null;
        }
        if (this.currentSource === src) {
          this.currentSource = null;
        }
        try {
          src.onended = null;
          src.disconnect();
        } catch {
          // ignore
        }
        resolve(outcome);
      };

      const onStopAbort = () => finish('aborted');
      this.activeCleanup = onStopAbort;

      const src = ctx.createBufferSource();
      src.buffer = decoded;
      const rate = Math.max(0.5, Math.min(2.0, this.studioRate || 1.0));
      src.playbackRate.value = rate;
      src.connect(ctx.destination);
      this.currentSource = src;

      // Защита от редкого бага iOS, когда onended не приходит при прерывании AudioContext
      const expectedMs = Math.ceil((decoded.duration / rate) * 1000) + 2500;
      let safetyTimer: number | null = window.setTimeout(() => finish('played'), expectedMs);

      src.onended = () => finish('played');

      try {
        src.start(0);
      } catch {
        finish('context_unavailable');
      }
    });
  }

  private playDirectUrlViaHtmlAudio(url: string, token: number, blobFallback?: Blob | null): Promise<boolean> {
    if (token !== this.sequenceToken) return Promise.resolve(true);

    return new Promise<boolean>((resolve) => {
      let settled = false;
      let loadTimer: number | null = null;
      this.revokeCurrentUrl();

      // На iOS WKWebView (capacitor://) blob-URL в HTMLAudioElement ненадёжен — используем его только на Web/Android
      const allowBlobUrl = Boolean(blobFallback && getNativePlatform() !== 'ios');
      const tempObjUrl = allowBlobUrl && blobFallback ? URL.createObjectURL(blobFallback) : null;
      this.currentObjectUrl = tempObjUrl;

      const audio = new Audio();
      audio.preload = 'auto';
      audio.playbackRate = this.studioRate;
      audio.src = tempObjUrl || url;
      this.current = audio;

      const finish = (ok: boolean) => {
        if (settled) return;
        settled = true;
        if (loadTimer !== null) {
          window.clearTimeout(loadTimer);
          loadTimer = null;
        }
        if (this.activeCleanup === onStopAbort) {
          this.activeCleanup = null;
        }
        if (this.current === audio) {
          this.current = null;
        }
        this.releaseHtmlAudio(audio);
        if (tempObjUrl && this.currentObjectUrl === tempObjUrl) {
          this.revokeCurrentUrl();
        }
        resolve(ok);
      };

      const onStopAbort = () => finish(true);
      this.activeCleanup = onStopAbort;

      loadTimer = window.setTimeout(() => finish(false), HTML_AUDIO_LOAD_TIMEOUT_MS);

      audio.oncanplay = () => {
        if (loadTimer !== null) {
          window.clearTimeout(loadTimer);
          loadTimer = null;
        }
      };
      audio.onended = () => finish(true);
      audio.onerror = () => finish(false);

      audio.play().catch(() => finish(false));
    });
  }

  private async playSingleInternal(
    text: string,
    voiceGender: 'm' | 'f',
    audioUrl: string | null | undefined,
    token: number,
    allowBrowserFallback = true
  ): Promise<void> {
    if (token !== this.sequenceToken) return;

    if (audioUrl) {
      let hadCorruptedCache = false;

      // 1) Приоритет: локально сохранённый валидный ArrayBuffer (0 мс, без обращения к Supabase)
      const cached = await getCachedAudioBuffer(audioUrl);
      if (token !== this.sequenceToken) return;

      if (cached) {
        const outcome = await this.playBufferViaWebAudio(cached.buffer, token);
        if (outcome === 'played' || outcome === 'aborted' || token !== this.sequenceToken) {
          return;
        }
        if (outcome === 'decode_failed') {
          // Файл в кэше повреждён — удаляем его и перекачиваем заново из Supabase
          hadCorruptedCache = true;
          await deleteCachedAudio(audioUrl);
        } else if (outcome === 'context_unavailable') {
          // Web Audio недоступен, но данные валидны — пробуем HTMLAudio (на iOS по HTTPS при наличии сети)
          const blob = new Blob([cached.buffer], { type: cached.mime });
          if (getNativePlatform() !== 'ios') {
            const ok = await this.playDirectUrlViaHtmlAudio(audioUrl, token, blob);
            if (ok || token !== this.sequenceToken) return;
          }
        }
      }

      if (token !== this.sequenceToken) return;

      // 2) Если интернета нет и локального валидного файла нет — сразу fallback (если разрешён)
      if (!isBrowserOnline()) {
        if (allowBrowserFallback) {
          return this.speakWithBrowserTts(text, voiceGender, token);
        }
        return;
      }

      // 3) Онлайн: единый fetch из Supabase → валидация → сохранение в IndexedDB → воспроизведение
      const fetched = await fetchAndCacheAudioBuffer(audioUrl, {
        bypassHttpCache: hadCorruptedCache
      });
      if (token !== this.sequenceToken) return;

      if (fetched) {
        const outcome = await this.playBufferViaWebAudio(fetched.buffer, token);
        if (outcome === 'played' || outcome === 'aborted' || token !== this.sequenceToken) {
          return;
        }
        if (outcome === 'decode_failed') {
          await deleteCachedAudio(audioUrl);
        }
      }

      if (token !== this.sequenceToken) return;

      // 4) Резерв: прямое HTTPS-воспроизведение из Supabase через HTMLAudioElement (никогда не битый blob!)
      const playedDirect = await this.playDirectUrlViaHtmlAudio(audioUrl, token, null);
      if (playedDirect || token !== this.sequenceToken) return;

      // 5) Финальный fallback (отключён для Корана и админки)
      if (allowBrowserFallback) {
        return this.speakWithBrowserTts(text, voiceGender, token);
      }
      return;
    }

    if (!allowBrowserFallback) {
      return;
    }
    return this.speakWithBrowserTts(text, voiceGender, token);
  }

  private speakWithBrowserTts(text: string, voiceGender: 'm' | 'f', token: number): Promise<void> {
    if (token !== this.sequenceToken || !('speechSynthesis' in window) || !text.trim()) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        if (this.activeCleanup === finish) {
          this.activeCleanup = null;
        }
        resolve();
      };
      this.activeCleanup = finish;

      try {
        window.speechSynthesis.cancel();
        const clean = text.replace(/___/g, ' ').trim();
        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = 'ar-SA';
        utter.rate = this.fallbackTtsRate;
        utter.pitch = voiceGender === 'f' ? 1.08 : 0.98;

        const voices = window.speechSynthesis.getVoices();
        const arVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ar'));
        if (arVoices.length > 0) {
          utter.voice = arVoices[0];
        }

        utter.onend = finish;
        utter.onerror = finish;
        window.speechSynthesis.speak(utter);
      } catch {
        finish();
      }
    });
  }

  async playDialogSequence(
    lines: DialogLine[],
    onActiveLine: (lineId: number | null) => void
  ): Promise<void> {
    ensureNativeMediaPlaybackMode();
    this.ensureAudioContextSync();
    this.stop();
    const token = this.sequenceToken;

    for (const line of lines) {
      if (token !== this.sequenceToken) break;
      onActiveLine(line.id);
      await this.playSingleInternal(line.ar_vocalized, line.voice, line.audio_url, token, true);
      if (token !== this.sequenceToken) break;
      await new Promise<void>((r) => {
        let done = false;
        const finishPause = () => {
          if (done) return;
          done = true;
          if (this.stopTimer !== null) {
            window.clearTimeout(this.stopTimer);
            this.stopTimer = null;
          }
          if (this.activeCleanup === finishPause) {
            this.activeCleanup = null;
          }
          r();
        };
        this.activeCleanup = finishPause;
        this.stopTimer = window.setTimeout(finishPause, 300);
      });
    }

    if (token === this.sequenceToken) {
      onActiveLine(null);
    }
  }
}

export const audioPlayer = new AudioPlayer();
