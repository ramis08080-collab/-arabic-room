// ============================================================================
// ARABIC ROOM — Универсальный диктофон Аудиостудии (запись в 16-bit PCM WAV)
// Конвертирует запись с микрофона в чистый 24kHz Mono WAV с мягкой обрезкой
// тишины по краям — гарантированно воспроизводится на iOS Safari, Android и Web.
// ============================================================================

import { prepareAudioCapture } from '../../core/nativeBridge';

export interface RecordedClip {
  blob: Blob;
  url: string;
  durationSec: number;
}

export class WavRecorder {
  private mediaRecorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private chunks: BlobPart[] = [];

  get isRecording(): boolean {
    return this.mediaRecorder !== null && this.mediaRecorder.state === 'recording';
  }

  async start(): Promise<void> {
    if (this.isRecording) return;
    await prepareAudioCapture(false);
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
      }
    });
    this.chunks = [];
    const mr = new MediaRecorder(this.stream);
    mr.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) {
        this.chunks.push(ev.data);
      }
    };
    this.mediaRecorder = mr;
    mr.start();
  }

  stop(): Promise<RecordedClip> {
    return new Promise((resolve, reject) => {
      const mr = this.mediaRecorder;
      if (!mr) {
        reject(new Error('Запись не была запущена'));
        return;
      }

      mr.onstop = async () => {
        const mime = mr.mimeType || 'audio/webm';
        this.cleanupStream();
        this.mediaRecorder = null;

        try {
          const rawBlob = new Blob(this.chunks, { type: mime });
          const wavBlob = await convertBlobToMonoWav(rawBlob, 24000);
          const url = URL.createObjectURL(wavBlob.blob);
          resolve({ blob: wavBlob.blob, url, durationSec: wavBlob.durationSec });
        } catch (err) {
          reject(err);
        }
      };

      mr.stop();
    });
  }

  cancel(): void {
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      this.mediaRecorder.onstop = null;
      this.mediaRecorder.stop();
    }
    this.mediaRecorder = null;
    this.cleanupStream();
  }

  private cleanupStream(): void {
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
  }
}

async function convertBlobToMonoWav(
  input: Blob,
  targetSampleRate: number
): Promise<{ blob: Blob; durationSec: number }> {
  const arrayBuf = await input.arrayBuffer();
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();
  try {
    const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
    // Сводим каналы в моно
    const ch0 = decoded.getChannelData(0);
    const ch1 = decoded.numberOfChannels > 1 ? decoded.getChannelData(1) : null;
    const mono = new Float32Array(decoded.length);
    for (let i = 0; i < decoded.length; i++) {
      mono[i] = ch1 ? (ch0[i] + ch1[i]) * 0.5 : ch0[i];
    }

    // Ресемплинг к 24000 Гц
    const ratio = decoded.sampleRate / targetSampleRate;
    const outLen = Math.max(1, Math.round(mono.length / ratio));
    const resampled = new Float32Array(outLen);
    for (let i = 0; i < outLen; i++) {
      const srcIdx = Math.min(mono.length - 1, Math.floor(i * ratio));
      resampled[i] = mono[srcIdx];
    }

    // Мягкая обрезка пустой тишины в начале и в конце (оставляем 80 мс естественного воздуха)
    const threshold = 0.012;
    const pad = Math.round(targetSampleRate * 0.08);
    let start = 0;
    let end = resampled.length - 1;
    while (start < end && Math.abs(resampled[start]) < threshold) start++;
    while (end > start && Math.abs(resampled[end]) < threshold) end--;
    start = Math.max(0, start - pad);
    end = Math.min(resampled.length - 1, end + pad);

    const trimmed = end > start + 400 ? resampled.subarray(start, end + 1) : resampled;

    // Нормализация пика до -1 dBFS (0.89), чтобы голос диктора звучал громко и ровно
    let peak = 0;
    for (let i = 0; i < trimmed.length; i++) {
      const a = Math.abs(trimmed[i]);
      if (a > peak) peak = a;
    }
    const gain = peak > 0.02 ? Math.min(3.2, 0.89 / peak) : 1.0;

    const wavBuffer = encodePcm16Wav(trimmed, targetSampleRate, gain);
    return {
      blob: new Blob([wavBuffer], { type: 'audio/wav' }),
      durationSec: Number((trimmed.length / targetSampleRate).toFixed(2))
    };
  } finally {
    await ctx.close().catch(() => {});
  }
}

function encodePcm16Wav(samples: Float32Array, sampleRate: number, gain: number): ArrayBuffer {
  const numBytes = samples.length * 2;
  const buf = new ArrayBuffer(44 + numBytes);
  const view = new DataView(buf);

  const writeAscii = (offset: number, str: string): void => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeAscii(0, 'RIFF');
  view.setUint32(4, 36 + numBytes, true);
  writeAscii(8, 'WAVE');
  writeAscii(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format = 1
  view.setUint16(22, 1, true); // Mono = 1 channel
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); // byte rate
  view.setUint16(32, 2, true); // block align
  view.setUint16(34, 16, true); // 16-bit
  writeAscii(36, 'data');
  view.setUint32(40, numBytes, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i] * gain));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return buf;
}
