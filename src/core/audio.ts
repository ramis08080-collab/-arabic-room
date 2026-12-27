import type { DialogLine } from '../domain/types';
import {
  ensureNativeMediaPlaybackMode,
  getNativePlatform,
  playNativeIosAudio,
  stopNativeIosAudio
} from './nativeBridge';
import {
  deleteCachedAudio,
  fetchAndCacheAudioBuffer,
  getCachedAudioBuffer,
  isBrowserOnline
} from './offlineManager';

// Единый аудиоплеер Arabic Room (iOS WKWebView, Android WebView и Web/PWA):
// 1) Главный движок — единый переиспользуемый HTMLAudioElement (AVPlayer на iOS):
//    • Воспроизводится ДАЖЕ при включённом бесшумном режиме iPhone (🔕), в отличие от Web Audio API!
//    • Локально сохранённый в IndexedDB ArrayBuffer воспроизводится через data:audio/mpeg;base64,...
//      (0 мс офлайн, без ошибок blob:capacitor:// на iOS WKWebView и без утечки декодеров).
//    • Онлайн (если файла ещё нет в кэше) играет сразу по прямому HTTPS URL из Supabase
//      с фоновым валидированным сохранением ArrayBuffer в IndexedDB.
// 2) Автовосстановление: если локальный файл повреждён или не воспроизводится —
//    немедленно удаляет битую запись и воспроизводит/перекачивает свежую из Supabase.
// 3) Дополнительно включает navigator.audioSession.type = 'playback' (iOS 17+) и нативный
//    AVAudioSession .playback (VoipCall.setMediaPlaybackMode), а Web Audio API служит резервом.
// 4) Для аятов Корана fallback-синтез речи строго отключён (allowBrowserFallback = false).

type WebAudioPlayOutcome = 'played' | 'aborted' | 'decode_failed' | 'context_unavailable';

const AUDIO_CTX_RESUME_TIMEOUT_MS = 1200;
const HTML_AUDIO_LOAD_TIMEOUT_MS = 12000;
const MAX_DATA_URI_BYTES = 1_500_000; // >1.5 МБ (редкие длинные суры) играем потоково онлайн или через Web Audio
// 44-байтный тихий WAV для синхронной разблокировки HTMLAudioElement внутри пользовательского жеста на iOS
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    binary += String.fromCharCode.apply(null, Array.from(chunk));
  }
  return btoa(binary);
}

function enableWebKitPlaybackAudioSession(): void {
  // ВАЖНО: НЕ ставим navigator.audioSession.type = 'playback'!
  // В iOS 17+/26 WebKit режим 'playback' жёстко запрещает getUserMedia (голосовые сообщения и звонки)
  // с ошибкой "AudioSession category is not compatible with audio capture."
  // На iOS озвучка уроков идёт через нативный AVAudioPlayer (обходит 🔕 без блокировки микрофона).
}

class AudioPlayer {
  private sharedAudio: HTMLAudioElement | null = null;
  private sharedAudioUnlocked = false;
  private currentSource: AudioBufferSourceNode | null = null;
  private audioCtx: AudioContext | null = null;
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
      enableWebKitPlaybackAudioSession();
      const ctx = this.audioCtx;
      if (ctx && (ctx.state === 'suspended' || (ctx.state as string) === 'interrupted')) {
        void ctx.resume().catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleResume);
    window.addEventListener('pageshow', handleResume);
  }

  private getSharedAudio(): HTMLAudioElement | null {
    if (typeof Audio === 'undefined') return null;
    if (!this.sharedAudio) {
      const el = new Audio();
      el.preload = 'auto';
      el.setAttribute?.('playsinline', 'true');
      this.sharedAudio = el;
    }
    return this.sharedAudio;
  }

  private unlockSharedAudioSync(): void {
    if (this.sharedAudioUnlocked) return;
    const el = this.getSharedAudio();
    if (!el) return;
    this.sharedAudioUnlocked = true;
    try {
      el.src = SILENT_WAV_DATA_URI;
      const p = el.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          // Если за это время уже начали играть реальный трек — не трогаем
          if (el.src === SILENT_WAV_DATA_URI) {
            el.pause();
          }
        }).catch(() => {
          // Если запуск был вне жеста (автовоспроизведение) — попробуем разблокировать на следующем тапе
          this.sharedAudioUnlocked = false;
        });
      }
    } catch {
      this.sharedAudioUnlocked = false;
    }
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

    ctx = this.createFreshAudioContext();
    if (!ctx) return null;
    if (await this.resumeWithTimeout(ctx)) return ctx;
    return null;
  }

  private stopSharedAudioElement(): void {
    const el = this.sharedAudio;
    if (!el) return;
    try {
      el.onended = null;
      el.onerror = null;
      el.onabort = null;
      el.oncanplay = null;
      el.pause();
    } catch {
      // ignore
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
    this.stopSharedAudioElement();
    stopNativeIosAudio();
    if (this.activeCleanup) {
      const fn = this.activeCleanup;
      this.activeCleanup = null;
      fn();
    }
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
    // Включаем режим .playback и синхронно разблокируем плеер внутри пользовательского жеста (важно для iOS Web/Safari)
    enableWebKitPlaybackAudioSession();
    ensureNativeMediaPlaybackMode();
    this.stop();
    if (getNativePlatform() !== 'ios') {
      this.unlockSharedAudioSync();
    }
    const myToken = this.sequenceToken;
    return this.playSingleInternal(text, voiceGender, audioUrl, myToken, allowBrowserFallback);
  }

  private playSrcViaHtmlAudio(src: string, token: number): Promise<'played' | 'aborted' | 'failed'> {
    if (token !== this.sequenceToken) return Promise.resolve('aborted');
    const el = this.getSharedAudio();
    if (!el) return Promise.resolve('failed');

    return new Promise<'played' | 'aborted' | 'failed'>((resolve) => {
      let settled = false;
      let loadTimer: number | null = null;

      const finish = (res: 'played' | 'aborted' | 'failed') => {
        if (settled) return;
        settled = true;
        if (loadTimer !== null) {
          window.clearTimeout(loadTimer);
          loadTimer = null;
        }
        if (this.activeCleanup === onStopAbort) {
          this.activeCleanup = null;
        }
        if (token === this.sequenceToken) {
          el.onended = null;
          el.onerror = null;
          el.oncanplay = null;
        }
        resolve(res);
      };

      const onStopAbort = () => finish('aborted');
      this.activeCleanup = onStopAbort;

      loadTimer = window.setTimeout(() => {
        this.stopSharedAudioElement();
        finish('failed');
      }, HTML_AUDIO_LOAD_TIMEOUT_MS);

      el.onended = null;
      el.onerror = null;
      el.oncanplay = null;
      try {
        el.pause();
      } catch {
        // ignore
      }

      const rate = Math.max(0.5, Math.min(2.0, this.studioRate || 1.0));
      el.src = src;
      el.playbackRate = rate;

      el.oncanplay = () => {
        if (loadTimer !== null) {
          window.clearTimeout(loadTimer);
          loadTimer = null;
        }
      };
      el.onended = () => finish('played');
      el.onerror = () => finish('failed');

      const playRes = el.play();
      if (playRes && typeof playRes.then === 'function') {
        playRes
          .then(() => {
            this.sharedAudioUnlocked = true;
            if (loadTimer !== null) {
              window.clearTimeout(loadTimer);
              loadTimer = null;
            }
          })
          .catch(() => finish('failed'));
      }
    });
  }

  private async playBufferViaWebAudio(buffer: ArrayBuffer, token: number): Promise<WebAudioPlayOutcome> {
    enableWebKitPlaybackAudioSession();
    const ctx = await this.getRunningAudioContext();
    if (token !== this.sequenceToken) return 'aborted';
    if (!ctx) return 'context_unavailable';

    let decoded: AudioBuffer;
    try {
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

      // 1) Приоритет: локально сохранённый валидный ArrayBuffer в IndexedDB (0 мс, без обращения к Supabase)
      const cached = await getCachedAudioBuffer(audioUrl);
      if (token !== this.sequenceToken) return;

      if (cached) {
        // 1a) На iOS играем через нативный AVAudioPlayer — 100% обходит бесшумный режим 🔕 и 0 мс офлайн!
        if (getNativePlatform() === 'ios') {
          const b64 = arrayBufferToBase64(cached.buffer);
          const nativeRes = await playNativeIosAudio(b64, this.studioRate);
          if (nativeRes === 'played' || nativeRes === 'aborted' || token !== this.sequenceToken) {
            return;
          }
          if (nativeRes === 'decode_failed') {
            hadCorruptedCache = true;
            await deleteCachedAudio(audioUrl);
          }
        }

        if (token !== this.sequenceToken) return;

        // 1b) На Android / Web (или если нативный AVAudioPlayer недоступен): data: URI через HTMLAudioElement
        if (!hadCorruptedCache && cached.buffer.byteLength <= MAX_DATA_URI_BYTES) {
          try {
            const dataUri = `data:${cached.mime || 'audio/mpeg'};base64,${arrayBufferToBase64(cached.buffer)}`;
            const res = await this.playSrcViaHtmlAudio(dataUri, token);
            if (res === 'played' || res === 'aborted' || token !== this.sequenceToken) {
              return;
            }
          } catch {
            // переходим к резервному Web Audio API
          }
        }

        if (token !== this.sequenceToken) return;

        // 1c) Резервный путь для локального кэша: Web Audio API
        if (!hadCorruptedCache) {
          const waOutcome = await this.playBufferViaWebAudio(cached.buffer, token);
          if (waOutcome === 'played' || waOutcome === 'aborted' || token !== this.sequenceToken) {
            return;
          }
          hadCorruptedCache = true;
          await deleteCachedAudio(audioUrl);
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

      // 3) На iOS онлайн: скачиваем валидный ArrayBuffer, сохраняем в IndexedDB и играем через нативный AVAudioPlayer (слышно даже при 🔕!)
      if (getNativePlatform() === 'ios') {
        const fetchedIos = await fetchAndCacheAudioBuffer(audioUrl, { bypassHttpCache: hadCorruptedCache });
        if (token !== this.sequenceToken) return;
        if (fetchedIos) {
          const nativeRes = await playNativeIosAudio(arrayBufferToBase64(fetchedIos.buffer), this.studioRate);
          if (nativeRes === 'played' || nativeRes === 'aborted' || token !== this.sequenceToken) {
            return;
          }
        }
      }

      if (token !== this.sequenceToken) return;

      // 4) Онлайн (Android / Web / резерв iOS): играем по прямому HTTPS URL через HTMLAudioElement
      //    и параллельно в фоне скачиваем + валидируем + сохраняем inline ArrayBuffer в IndexedDB на будущее.
      void fetchAndCacheAudioBuffer(audioUrl, { bypassHttpCache: hadCorruptedCache });

      const directRes = await this.playSrcViaHtmlAudio(audioUrl, token);
      if (directRes === 'played' || directRes === 'aborted' || token !== this.sequenceToken) {
        return;
      }

      // 4) Резерв: если HTMLAudio по HTTPS не смог — пробуем через скачанный ArrayBuffer + Web Audio API
      const fetched = await fetchAndCacheAudioBuffer(audioUrl, { bypassHttpCache: hadCorruptedCache });
      if (token !== this.sequenceToken) return;
      if (fetched) {
        const waRes = await this.playBufferViaWebAudio(fetched.buffer, token);
        if (waRes === 'played' || waRes === 'aborted' || token !== this.sequenceToken) {
          return;
        }
      }

      // 5) Финальный fallback (строго отключён для Корана и админки)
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
    enableWebKitPlaybackAudioSession();
    ensureNativeMediaPlaybackMode();
    this.stop();
    if (getNativePlatform() !== 'ios') {
      this.unlockSharedAudioSync();
    }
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
