import { setNativeMediaPlaybackMode } from './nativeCallBridge';

export const MAX_VOICE_SECONDS = 240; // 4 minutes

export interface RecordedVoice {
  blob: Blob;
  mimeType: string;
  ext: string;
  durationSec: number;
}

export interface VoiceRecorderSession {
  stop: () => Promise<RecordedVoice>;
  cancel: () => void;
}

function pickBestMime(): { mimeType: string; ext: string; bitrate: number } {
  if (typeof MediaRecorder === 'undefined') {
    return { mimeType: 'audio/mp4', ext: 'm4a', bitrate: 96000 };
  }
  // Prefer AAC/MP4 (96 kbps) for universal iOS + Android + Desktop clarity, then Opus (64 kbps)
  const candidates = [
    { mimeType: 'audio/mp4;codecs=mp4a.40.2', ext: 'm4a', bitrate: 96000 },
    { mimeType: 'audio/mp4', ext: 'm4a', bitrate: 96000 },
    { mimeType: 'audio/webm;codecs=opus', ext: 'webm', bitrate: 64000 },
    { mimeType: 'audio/webm', ext: 'webm', bitrate: 64000 },
    { mimeType: 'audio/ogg;codecs=opus', ext: 'ogg', bitrate: 64000 }
  ];
  for (const c of candidates) {
    if (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(c.mimeType)) {
      return c;
    }
  }
  return { mimeType: '', ext: 'm4a', bitrate: 96000 };
}

/**
 * Light Telegram-style speech enhancement chain:
 * - High-pass @ 85 Hz (removes wind/handling rumble)
 * - Gentle presence boost @ 3.2 kHz (crisp consonants & Arabic articulation)
 * - DynamicsCompressor + makeup gain (even, loud, clear speech without clipping)
 */
function buildEnhancedSpeechStream(rawStream: MediaStream): {
  stream: MediaStream;
  cleanup: () => void;
} {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return { stream: rawStream, cleanup: () => {} };

    const ctx = new AudioCtx({ sampleRate: 48000 });
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }

    const src = ctx.createMediaStreamSource(rawStream);

    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.value = 85;
    highpass.Q.value = 0.7;

    const presence = ctx.createBiquadFilter();
    presence.type = 'peaking';
    presence.frequency.value = 3200;
    presence.Q.value = 1.0;
    presence.gain.value = 2.5;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -22;
    compressor.knee.value = 18;
    compressor.ratio.value = 3.5;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.15;

    const makeup = ctx.createGain();
    makeup.gain.value = 1.25;

    const dest = ctx.createMediaStreamDestination();

    src.connect(highpass);
    highpass.connect(presence);
    presence.connect(compressor);
    compressor.connect(makeup);
    makeup.connect(dest);

    return {
      stream: dest.stream,
      cleanup: () => {
        try {
          src.disconnect();
          highpass.disconnect();
          presence.disconnect();
          compressor.disconnect();
          makeup.disconnect();
          void ctx.close();
        } catch {
          // ignore
        }
      }
    };
  } catch {
    return { stream: rawStream, cleanup: () => {} };
  }
}

export async function startVoiceRecording(opts: {
  onTick: (elapsedSec: number) => void;
  onAutoLimitReached: (result: RecordedVoice) => void;
}): Promise<VoiceRecorderSession> {
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    throw new Error('Запись голоса не поддерживается в этом браузере.');
  }

  // Wideband 48 kHz mono WITHOUT echoCancellation so iOS does not switch into narrowband phone-call mode
  const rawStream = await navigator.mediaDevices.getUserMedia({
    audio: {
      channelCount: { ideal: 1 },
      sampleRate: { ideal: 48000 },
      echoCancellation: false,
      noiseSuppression: true,
      autoGainControl: true
    }
  });

  const enhanced = buildEnhancedSpeechStream(rawStream);
  const picked = pickBestMime();
  const recorderOpts: MediaRecorderOptions = { audioBitsPerSecond: picked.bitrate };
  if (picked.mimeType) recorderOpts.mimeType = picked.mimeType;

  let recorder: MediaRecorder;
  try {
    recorder = new MediaRecorder(enhanced.stream, recorderOpts);
  } catch {
    try {
      recorder = new MediaRecorder(rawStream, recorderOpts);
    } catch {
      recorder = new MediaRecorder(rawStream);
    }
  }

  const chunks: BlobPart[] = [];
  const startedAt = Date.now();
  let cancelled = false;
  let finished = false;
  let resolveStop: ((r: RecordedVoice) => void) | null = null;

  const stopTracks = () => {
    enhanced.cleanup();
    rawStream.getTracks().forEach((t) => {
      try {
        t.stop();
      } catch {
        // ignore
      }
    });
    // Restore full-volume loudspeaker media playback mode on iOS after recording
    setNativeMediaPlaybackMode();
  };

  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  recorder.onstop = () => {
    window.clearInterval(timer);
    stopTracks();
    if (cancelled) return;
    const rawMime = (recorder.mimeType || picked.mimeType || 'audio/mp4').split(';')[0].trim();
    const ext = rawMime.includes('webm') ? 'webm' : rawMime.includes('ogg') ? 'ogg' : 'm4a';
    const blob = new Blob(chunks, { type: rawMime });
    const durationSec = Math.max(1, Math.min(MAX_VOICE_SECONDS, Math.round((Date.now() - startedAt) / 1000)));
    const result: RecordedVoice = { blob, mimeType: rawMime, ext, durationSec };
    if (resolveStop) {
      resolveStop(result);
      resolveStop = null;
    } else if (!finished) {
      finished = true;
      opts.onAutoLimitReached(result);
    }
  };

  const timer = window.setInterval(() => {
    const elapsed = Math.floor((Date.now() - startedAt) / 1000);
    opts.onTick(Math.min(elapsed, MAX_VOICE_SECONDS));
    if (elapsed >= MAX_VOICE_SECONDS && recorder.state === 'recording') {
      recorder.stop();
    }
  }, 250);

  recorder.start(250);
  opts.onTick(0);

  return {
    stop: () =>
      new Promise<RecordedVoice>((resolve) => {
        finished = true;
        resolveStop = resolve;
        if (recorder.state === 'recording') {
          recorder.stop();
        } else {
          window.clearInterval(timer);
          stopTracks();
          const rawMime = (recorder.mimeType || picked.mimeType || 'audio/mp4').split(';')[0].trim();
          const ext = rawMime.includes('webm') ? 'webm' : rawMime.includes('ogg') ? 'ogg' : 'm4a';
          const blob = new Blob(chunks, { type: rawMime });
          const durationSec = Math.max(1, Math.min(MAX_VOICE_SECONDS, Math.round((Date.now() - startedAt) / 1000)));
          resolve({ blob, mimeType: rawMime, ext, durationSec });
        }
      }),
    cancel: () => {
      cancelled = true;
      finished = true;
      window.clearInterval(timer);
      try {
        if (recorder.state === 'recording') recorder.stop();
      } catch {
        // ignore
      }
      stopTracks();
    }
  };
}

export function formatVoiceDuration(sec: number | null | undefined): string {
  const s = Math.max(0, Math.floor(sec ?? 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}
