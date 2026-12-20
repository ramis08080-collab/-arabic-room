// Единый аудиоплеер для слов, отдельных реплик и непрерывного прослушивания диалога

class AudioPlayer {
  private current: HTMLAudioElement | null = null;
  private stopTimer: number | null = null;
  public rate = 1.0;

  stop(): void {
    if (this.stopTimer !== null) {
      window.clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }
    if (this.current) {
      this.current.pause();
      this.current = null;
    }
  }

  async playUrl(url: string, startMs?: number | null, endMs?: number | null): Promise<void> {
    this.stop();
    const audio = new Audio(url);
    audio.playbackRate = this.rate;
    this.current = audio;

    if (startMs && startMs > 0) {
      audio.currentTime = startMs / 1000;
    }
    await audio.play();

    if (endMs && startMs != null && endMs > startMs) {
      const durationMs = (endMs - startMs) / this.rate;
      this.stopTimer = window.setTimeout(() => this.stop(), durationMs);
    }
  }
}

export const audioPlayer = new AudioPlayer();
