import type { DialogLine } from '../domain/types';

// Единый аудиоплеер Arabic Room:
// 1) Воспроизводит студийное/Azure MP3 по audio_url (в т.ч. фрагменты по таймкодам).
// 2) Если MP3 ещё не загружен, использует встроенный арабский голос системы (Web Speech API ar-SA / ar-EG).
// 3) Поддерживает непрерывное караоке-прослушивание всего диалога с подсветкой активной реплики.

class AudioPlayer {
  private current: HTMLAudioElement | null = null;
  private stopTimer: number | null = null;
  private sequenceToken = 0;
  public rate = 0.92;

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
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  async speakArabic(text: string, voiceGender: 'm' | 'f' = 'm', audioUrl?: string | null): Promise<void> {
    this.stop();
    const myToken = this.sequenceToken;
    return this.playSingleInternal(text, voiceGender, audioUrl, myToken);
  }

  private playSingleInternal(
    text: string,
    voiceGender: 'm' | 'f',
    audioUrl: string | null | undefined,
    token: number
  ): Promise<void> {
    if (token !== this.sequenceToken) return Promise.resolve();

    if (audioUrl) {
      return new Promise((resolve) => {
        const audio = new Audio(audioUrl);
        audio.playbackRate = this.rate;
        this.current = audio;
        audio.onended = () => resolve();
        audio.onerror = () => {
          this.speakWithBrowserTts(text, voiceGender).then(resolve);
        };
        audio.play().catch(() => {
          this.speakWithBrowserTts(text, voiceGender).then(resolve);
        });
      });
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
      utter.rate = this.rate;
      utter.pitch = voiceGender === 'f' ? 1.12 : 0.96;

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
      await this.playSingleInternal(line.ar_vocalized, line.voice, line.audio_url, token);
      if (token !== this.sequenceToken) break;
      await new Promise((r) => window.setTimeout(r, 320));
    }

    if (token === this.sequenceToken) {
      onActiveLine(null);
    }
  }
}

export const audioPlayer = new AudioPlayer();
