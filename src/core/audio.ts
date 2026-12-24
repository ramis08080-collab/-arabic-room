import type { DialogLine } from '../domain/types';
import { getCachedAudioBlob, isBrowserOnline, saveCachedAudioBlob } from './offlineManager';

// Единый аудиоплеер Arabic Room:
// 1) Воспроизводит студийные MP3 (ElevenLabs / Azure Neural TTS / чтецы Корана)
//    сначала из локального офлайн-хранилища (через Web Audio API — 100% надёжно на iOS WKWebView
//    без ошибок blob:capacitor://), а при наличии сети — по HTTPS с фоновым кэшированием.
// 2) Если MP3 ещё не сгенерирован (и fallback разрешён), использует Web Speech API.
// 3) Для аятов Корана синтез речи строго отключён — воспроизводится только запись живого чтеца.

class AudioPlayer {
  private current: HTMLAudioElement | null = null;
  private currentSource: AudioBufferSourceNode | null = null;
  private audioCtx: AudioContext | null = null;
  private currentObjectUrl: string | null = null;
  private stopTimer: number | null = null;
  private sequenceToken = 0;
  public studioRate = 1.0;
  public fallbackTtsRate = 0.9;

  private ensureAudioContext(): AudioContext | null {
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      if (!this.audioCtx || this.audioCtx.state === 'closed') {
        this.audioCtx = new Ctx();
      }
      if (this.audioCtx.state === 'suspended') {
        void this.audioCtx.resume().catch(() => {});
      }
      return this.audioCtx;
    } catch {
      return null;
    }
  }

  private revokeCurrentUrl(): void {
    if (this.currentObjectUrl) {
      URL.revokeObjectURL(this.currentObjectUrl);
      this.currentObjectUrl = null;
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
      this.current.pause();
      this.current = null;
    }
    this.revokeCurrentUrl();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  async speakArabic(
    text: string,
    voiceGender: 'm' | 'f' = 'm',
    audioUrl?: string | null,
    allowBrowserFallback = true
  ): Promise<void> {
    // Разблокируем AudioContext синхронно внутри пользовательского жеста (важно для iOS WKWebView)
    this.ensureAudioContext();
    this.stop();
    const myToken = this.sequenceToken;
    return this.playSingleInternal(text, voiceGender, audioUrl, myToken, allowBrowserFallback);
  }

  private async playBlobViaWebAudio(blob: Blob, token: number): Promise<boolean> {
    const ctx = this.ensureAudioContext();
    if (!ctx) return false;
    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      const arrBuf = await blob.arrayBuffer();
      if (token !== this.sequenceToken) return true;
      const decoded = await ctx.decodeAudioData(arrBuf.slice(0));
      if (token !== this.sequenceToken) return true;

      return await new Promise<boolean>((resolve) => {
        const src = ctx.createBufferSource();
        src.buffer = decoded;
        src.playbackRate.value = this.studioRate;
        src.connect(ctx.destination);
        this.currentSource = src;
        src.onended = () => {
          if (this.currentSource === src) {
            this.currentSource = null;
          }
          try {
            src.disconnect();
          } catch {
            // ignore
          }
          resolve(true);
        };
        src.start(0);
      });
    } catch {
      return false;
    }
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
      let cachedBlob: Blob | null = null;
      try {
        cachedBlob = await getCachedAudioBlob(audioUrl);
      } catch {
        cachedBlob = null;
      }
      if (token !== this.sequenceToken) return;

      // 1) Приоритет: локальный скачанный MP3 через Web Audio API (0 мс, 100% надёжно на iOS офлайн)
      if (cachedBlob && cachedBlob.size > 0) {
        const played = await this.playBlobViaWebAudio(cachedBlob, token);
        if (played || token !== this.sequenceToken) return;
      }

      // 2) Если интернета нет и в кэше нет — сразу fallback (если разрешён), без ожидания таймаута
      if (!cachedBlob && !isBrowserOnline()) {
        if (allowBrowserFallback) {
          return this.speakWithBrowserTts(text, voiceGender);
        }
        return;
      }

      // 3) Онлайн-воспроизведение (и тихое фоновое сохранение в офлайн-кэш на будущее)
      if (!cachedBlob && isBrowserOnline()) {
        void fetch(audioUrl)
          .then((r) => (r.ok ? r.blob() : null))
          .then((b) => {
            if (b && b.size > 0) return saveCachedAudioBlob(audioUrl, b);
          })
          .catch(() => {});
      }

      return new Promise((resolve) => {
        this.revokeCurrentUrl();
        const tempObjUrl = cachedBlob ? URL.createObjectURL(cachedBlob) : null;
        this.currentObjectUrl = tempObjUrl;
        const audio = new Audio(tempObjUrl || audioUrl);
        audio.playbackRate = this.studioRate;
        this.current = audio;
        const cleanup = () => {
          if (tempObjUrl && this.currentObjectUrl === tempObjUrl) {
            this.revokeCurrentUrl();
          }
        };
        audio.onended = () => {
          cleanup();
          resolve();
        };
        audio.onerror = () => {
          cleanup();
          if (allowBrowserFallback) {
            this.speakWithBrowserTts(text, voiceGender).then(resolve);
          } else {
            resolve();
          }
        };
        audio.play().catch(() => {
          cleanup();
          if (allowBrowserFallback) {
            this.speakWithBrowserTts(text, voiceGender).then(resolve);
          } else {
            resolve();
          }
        });
      });
    }

    if (!allowBrowserFallback) {
      return;
    }
    return this.speakWithBrowserTts(text, voiceGender);
  }

  private speakWithBrowserTts(text: string, voiceGender: 'm' | 'f'): Promise<void> {
    if (!('speechSynthesis' in window) || !text.trim()) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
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

      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    });
  }

  async playDialogSequence(
    lines: DialogLine[],
    onActiveLine: (lineId: number | null) => void
  ): Promise<void> {
    this.ensureAudioContext();
    this.stop();
    const token = this.sequenceToken;

    for (const line of lines) {
      if (token !== this.sequenceToken) break;
      onActiveLine(line.id);
      await this.playSingleInternal(line.ar_vocalized, line.voice, line.audio_url, token, true);
      if (token !== this.sequenceToken) break;
      await new Promise((r) => window.setTimeout(r, 300));
    }

    if (token === this.sequenceToken) {
      onActiveLine(null);
    }
  }
}

export const audioPlayer = new AudioPlayer();
