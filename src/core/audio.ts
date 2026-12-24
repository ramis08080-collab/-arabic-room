import type { DialogLine } from '../domain/types';
import { getCachedAudioBlob } from './offlineManager';

// Единый аудиоплеер Arabic Room:
// 1) Воспроизводит студийные MP3 из Supabase Storage (Azure Neural TTS с IPA-разметкой / чтецы Корана)
//    на естественной скорости 1.0 без браузерного искажения тембра.
// 2) Если для чернового элемента MP3 ещё не сгенерирован (и fallback разрешён), использует Web Speech API.
// 3) Для аятов Корана синтез речи строго отключён — воспроизводится только запись живого чтеца.

class AudioPlayer {
  private current: HTMLAudioElement | null = null;
  private currentObjectUrl: string | null = null;
  private stopTimer: number | null = null;
  private sequenceToken = 0;
  public studioRate = 1.0;
  public fallbackTtsRate = 0.9;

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
    this.stop();
    const myToken = this.sequenceToken;
    return this.playSingleInternal(text, voiceGender, audioUrl, myToken, allowBrowserFallback);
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
      let srcToPlay = audioUrl;
      let tempObjUrl: string | null = null;
      try {
        const cachedBlob = await getCachedAudioBlob(audioUrl);
        if (token !== this.sequenceToken) return;
        if (cachedBlob) {
          tempObjUrl = URL.createObjectURL(cachedBlob);
          srcToPlay = tempObjUrl;
        }
      } catch {
        // fallback to network URL
      }

      return new Promise((resolve) => {
        this.revokeCurrentUrl();
        this.currentObjectUrl = tempObjUrl;
        const audio = new Audio(srcToPlay);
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
