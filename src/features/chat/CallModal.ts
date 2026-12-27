import {
  AudioPresets,
  ConnectionState,
  Participant,
  Room,
  RoomEvent,
  Track,
  VideoPresets,
  type LocalVideoTrack
} from 'livekit-client';
import { esc } from '../../ui/helpers';
import {
  declineChatCall,
  fetchActiveChatCalls,
  fetchLiveKitCallToken,
  joinChatCall,
  leaveChatCall,
  sendCallCancelPush,
  startChatCall,
  subscribeChatCallsRealtime,
  type ActiveChatCall,
  type CallType
} from './chatCallApi';
import { prepareAudioCapture } from '../../core/nativeBridge';
import { initNativeVoipCalls, notifyNativeEndCall, setNativeSpeakerphone } from './nativeCallBridge';

export interface ActiveCallSessionOpts {
  callId: string;
  roomId: string;
  roomTitle: string;
  isGroup: boolean;
  callType: CallType;
  startWithVideo: boolean;
  isCaller: boolean;
  onEnded?: () => void;
}

const CALL_OVERLAY_ID = 'arabic-room-call-overlay';
const CALL_MINI_BAR_ID = 'arabic-room-call-minibar';
const INCOMING_OVERLAY_ID = 'arabic-room-incoming-call';

let activeCallDestroy: (() => Promise<void>) | null = null;
let isInActiveCall = false;

export function isCurrentlyInCall(): boolean {
  return isInActiveCall;
}

// --- Screen Wake Lock (KeepAwake on Capacitor + Web WakeLock) ---
let wakeSentinel: WakeLockSentinel | null = null;

async function setCallWakeLock(on: boolean): Promise<void> {
  try {
    const ka = (window as unknown as {
      Capacitor?: { Plugins?: { KeepAwake?: { keepAwake: () => Promise<void>; allowSleep: () => Promise<void> } } };
    }).Capacitor?.Plugins?.KeepAwake;
    if (ka) {
      if (on) await ka.keepAwake();
      else await ka.allowSleep();
    }
  } catch {
    // ignore
  }
  try {
    if (on) {
      if (!wakeSentinel && 'wakeLock' in navigator && navigator.wakeLock) {
        wakeSentinel = await navigator.wakeLock.request('screen');
        wakeSentinel.addEventListener('release', () => {
          wakeSentinel = null;
        });
      }
    } else if (wakeSentinel) {
      const s = wakeSentinel;
      wakeSentinel = null;
      await s.release();
    }
  } catch {
    wakeSentinel = null;
  }
}

// --- Synthesized Ringtone / Dialtone via Web Audio API ---
class CallTonePlayer {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private dialGain = 0.09;

  setDialLoud(loud: boolean): void {
    this.dialGain = loud ? 0.14 : 0.065;
  }

  start(kind: 'ringing' | 'dialing'): void {
    this.stop();
    if (localStorage.getItem('ar_chat_sound_call') === '0') return;
    const playBurst = () => {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        if (!this.ctx) this.ctx = new AudioCtx();
        if (this.ctx.state === 'suspended') {
          void this.ctx.resume().catch(() => {});
        }
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';

        if (kind === 'ringing') {
          osc.frequency.setValueAtTime(660, now);
          osc.frequency.setValueAtTime(880, now + 0.16);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.14, now + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.45);
          if ('vibrate' in navigator) {
            try {
              navigator.vibrate([320, 180, 320]);
            } catch {
              // ignore
            }
          }
        } else {
          // Classic Telegram / WhatsApp soft dual-tone ringback (440 + 480 Hz, 1.2s on / 2.2s off)
          const level = this.dialGain;
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(level, now + 0.04);
          gain.gain.setValueAtTime(level, now + 1.15);
          gain.gain.linearRampToValueAtTime(0.0001, now + 1.25);
          gain.connect(this.ctx.destination);
          osc.frequency.setValueAtTime(440, now);
          osc.connect(gain);
          osc.start(now);
          osc.stop(now + 1.28);

          const osc2 = this.ctx.createOscillator();
          osc2.type = 'sine';
          osc2.frequency.setValueAtTime(480, now);
          osc2.connect(gain);
          osc2.start(now);
          osc2.stop(now + 1.28);
        }
      } catch {
        // ignore autoplay restrictions
      }
    };

    playBurst();
    this.timer = window.setInterval(playBurst, kind === 'ringing' ? 2100 : 3400);
  }

  stop(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx) {
      const c = this.ctx;
      this.ctx = null;
      void c.close().catch(() => {});
    }
    if ('vibrate' in navigator) {
      try {
        navigator.vibrate(0);
      } catch {
        // ignore
      }
    }
  }
}

// --- Crisp Telegram-style SVG icons ---
const SVG_SPEAKER = `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`;
const SVG_SPEAKER_LOW = `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 9v6h4l5 5V4l-5 5H7z"/></svg>`;
const SVG_VIDEO = `<svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>`;
const SVG_MIC_OFF = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`;
const SVG_MIC_ON = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21H8v2h8v-2h-3v-3.08A7 7 0 0 0 19 11h-2z"/></svg>`;
const SVG_END_X = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>`;
const SVG_FLIP_CAM = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`;

function initialsOf(name: string): string {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'У';
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export async function startAndOpenCall(params: {
  roomId: string;
  roomTitle: string;
  isGroup: boolean;
  callType?: CallType;
  onEnded?: () => void;
}): Promise<void> {
  if (isInActiveCall) return;
  isInActiveCall = true;
  try {
    const requestedType: CallType = params.callType || 'audio';
    const started = await startChatCall(params.roomId, requestedType);
    await openActiveCall({
      callId: started.id,
      roomId: params.roomId,
      roomTitle: params.roomTitle,
      isGroup: params.isGroup,
      callType: started.call_type,
      // Like Telegram: voice call starts with camera OFF; user enables video inside the call anytime
      startWithVideo: requestedType === 'video' && !params.isGroup,
      isCaller: !started.joined_existing,
      onEnded: params.onEnded
    });
  } catch (err) {
    isInActiveCall = false;
    throw err;
  }
}

export async function answerAndOpenCall(call: ActiveChatCall, onEnded?: () => void): Promise<void> {
  if (isInActiveCall) return;
  isInActiveCall = true;
  try {
    await joinChatCall(call.id);
    await openActiveCall({
      callId: call.id,
      roomId: call.room_id,
      roomTitle: call.room_title,
      isGroup: call.room_kind !== 'direct',
      callType: call.call_type,
      startWithVideo: call.call_type === 'video' && call.room_kind === 'direct',
      isCaller: false,
      onEnded
    });
  } catch (err) {
    isInActiveCall = false;
    throw err;
  }
}

export async function openActiveCall(opts: ActiveCallSessionOpts): Promise<void> {
  if (activeCallDestroy) {
    await activeCallDestroy();
  }
  document.getElementById(INCOMING_OVERLAY_ID)?.remove();
  document.getElementById(CALL_OVERLAY_ID)?.remove();
  document.getElementById(CALL_MINI_BAR_ID)?.remove();

  isInActiveCall = true;
  void setCallWakeLock(true);

  const overlay = document.createElement('div');
  overlay.id = CALL_OVERLAY_ID;
  overlay.className = 'call-overlay tg-call';
  document.body.appendChild(overlay);

  const miniBar = document.createElement('button');
  miniBar.id = CALL_MINI_BAR_ID;
  miniBar.type = 'button';
  miniBar.className = 'call-mini-bar';
  miniBar.style.display = 'none';
  document.body.appendChild(miniBar);

  const room = new Room({
    adaptiveStream: false,
    dynacast: true,
    audioCaptureDefaults: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true
    },
    videoCaptureDefaults: {
      resolution: VideoPresets.h720.resolution
    },
    publishDefaults: {
      audioPreset: { maxBitrate: Math.max(AudioPresets.speech.maxBitrate, 48_000) },
      dtx: false,
      red: true,
      simulcast: true,
      videoCodec: 'h264',
      videoEncoding: {
        maxBitrate: 1_700_000,
        maxFramerate: 30
      }
    }
  });

  const tone = new CallTonePlayer();
  let micEnabled = true;
  let camEnabled = opts.startWithVideo;
  // Like Telegram: voice call starts on earpiece (speaker OFF); video call starts on loudspeaker (speaker ON)
  let speakerOn = opts.startWithVideo;
  tone.setDialLoud(speakerOn);
  setNativeSpeakerphone(speakerOn);
  let minimized = false;
  let facingMode: 'user' | 'environment' = 'user';
  let statusText = opts.isCaller ? 'Запрос …' : 'Подключение …';
  let errorText: string | null = null;
  let connectedAt: number | null = null;
  let hasJoinedLiveKit = false;
  let timerId: number | null = null;
  let destroyed = false;

  const audioHost = document.createElement('div');
  audioHost.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden;';
  overlay.appendChild(audioHost);
  const attachedAudioEls = new Map<string, HTMLAudioElement>();
  const attachedVideoEls: Array<{ track: Track; el: HTMLVideoElement }> = [];

  const detachAllVideos = () => {
    for (const item of attachedVideoEls) {
      try {
        item.track.detach(item.el);
      } catch {
        // ignore
      }
    }
    attachedVideoEls.length = 0;
  };

  const unlockAudioPlayback = () => {
    void room.startAudio().catch(() => {});
    attachedAudioEls.forEach((el) => {
      if (el.paused) {
        void el.play().catch(() => {});
      }
    });
  };
  overlay.addEventListener('pointerdown', unlockAudioPlayback);

  const stageWrap = document.createElement('div');
  stageWrap.className = 'call-shell';
  overlay.appendChild(stageWrap);

  const setMinimized = (next: boolean) => {
    minimized = next;
    overlay.style.display = minimized ? 'none' : 'flex';
    miniBar.style.display = minimized ? 'flex' : 'none';
    updateMiniBarText();
  };

  const updateMiniBarText = () => {
    const timeStr =
      connectedAt !== null
        ? formatDuration(Math.floor((Date.now() - connectedAt) / 1000))
        : statusText;
    miniBar.innerHTML = `<span class="call-mini-dot"></span><span>${esc(opts.roomTitle)} · ${esc(timeStr)}</span><span class="call-mini-back">Вернуться</span>`;
  };

  miniBar.addEventListener('click', () => setMinimized(false));

  const cleanup = async (skipLeaveRpc = false): Promise<void> => {
    if (destroyed) return;
    destroyed = true;
    isInActiveCall = false;
    activeCallDestroy = null;
    tone.stop();
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
    window.removeEventListener('beforeunload', onBeforeUnload);
    detachAllVideos();
    try {
      await room.disconnect(true);
    } catch {
      // ignore
    }
    void setCallWakeLock(false);
    notifyNativeEndCall(opts.callId);
    overlay.remove();
    miniBar.remove();
    if (!skipLeaveRpc) {
      if (opts.isCaller && connectedAt === null) {
        sendCallCancelPush(opts.roomId, opts.callId);
      }
      try {
        await leaveChatCall(opts.callId);
      } catch {
        // ignore
      }
    }
    opts.onEnded?.();
  };

  const onBeforeUnload = () => {
    void leaveChatCall(opts.callId);
  };
  window.addEventListener('beforeunload', onBeforeUnload);

  const applySpeakerSetting = () => {
    setNativeSpeakerphone(speakerOn);
    tone.setDialLoud(speakerOn);
    attachedAudioEls.forEach((a) => {
      a.volume = speakerOn ? 1 : 0.6;
    });
  };

  const syncRemoteAudio = () => {
    const activeSids = new Set<string>();
    room.remoteParticipants.forEach((p) => {
      p.audioTrackPublications.forEach((pub) => {
        if (pub.track && pub.isSubscribed) {
          const sid = pub.trackSid;
          activeSids.add(sid);
          let el = attachedAudioEls.get(sid);
          if (!el) {
            el = pub.track.attach() as HTMLAudioElement;
            el.autoplay = true;
            el.setAttribute('autoplay', '');
            el.setAttribute('playsinline', '');
            el.volume = speakerOn ? 1 : 0.45;
            audioHost.appendChild(el);
            attachedAudioEls.set(sid, el);
            void el.play().catch(() => {});
          } else {
            el.volume = speakerOn ? 1 : 0.45;
            if (el.paused) void el.play().catch(() => {});
          }
        }
      });
    });

    // Clean up only unsubscribed tracks without disturbing active audio
    for (const [sid, el] of attachedAudioEls.entries()) {
      if (!activeSids.has(sid)) {
        el.pause();
        el.srcObject = null;
        el.remove();
        attachedAudioEls.delete(sid);
      }
    }
  };

  const attachVideoTile = (container: HTMLElement, participant: Participant, isLocal: boolean) => {
    const camPub = participant.getTrackPublication(Track.Source.Camera);
    const hasVideo = Boolean(camPub && camPub.track && !camPub.isMuted);
    const isSpeaking = participant.isSpeaking;
    const isMicMuted = !participant.isMicrophoneEnabled;
    const displayName = participant.name || (isLocal ? 'Вы' : 'Участник');

    const tile = document.createElement('div');
    tile.dataset.pid = participant.identity;
    tile.className = `call-tile ${isSpeaking ? 'speaking' : ''} ${hasVideo ? 'has-video' : 'audio-only'} ${isLocal ? 'is-local' : ''}`;

    if (hasVideo && camPub?.track) {
      const videoEl = camPub.track.attach() as HTMLVideoElement;
      attachedVideoEls.push({ track: camPub.track, el: videoEl });
      videoEl.autoplay = true;
      videoEl.playsInline = true;
      if (isLocal) {
        videoEl.muted = true;
        if (facingMode === 'user') videoEl.classList.add('mirrored');
      }
      tile.appendChild(videoEl);
    } else {
      const avatar = document.createElement('div');
      avatar.className = 'call-tile-avatar';
      avatar.textContent = initialsOf(displayName);
      tile.appendChild(avatar);
    }

    const label = document.createElement('div');
    label.className = 'call-tile-label';
    label.innerHTML = `
      <span>${esc(isLocal ? `${displayName} (Вы)` : displayName)}</span>
      ${isMicMuted ? '<span class="call-tile-muted" title="Микрофон выключен">🔇</span>' : ''}
    `;
    tile.appendChild(label);
    container.appendChild(tile);
  };

  const renderCallUi = () => {
    if (destroyed) return;
    detachAllVideos();
    const remotes = Array.from(room.remoteParticipants.values());
    const totalCount = remotes.length + (room.state === ConnectionState.Connected ? 1 : 0);

    if (remotes.length > 0 && connectedAt === null) {
      connectedAt = Date.now();
      tone.stop();
    }

    const elapsedStr =
      connectedAt !== null
        ? formatDuration(Math.floor((Date.now() - connectedAt) / 1000))
        : statusText;

    const anyVideo =
      camEnabled ||
      (room.localParticipant?.isCameraEnabled ?? false) ||
      remotes.some((r) => {
        const pub = r.getTrackPublication(Track.Source.Camera);
        return Boolean(pub && pub.track && !pub.isMuted);
      });

    overlay.classList.toggle('video-active', anyVideo);

    stageWrap.innerHTML = `
      <header class="tg-call-topbar">
        <button type="button" class="tg-call-back" id="call-btn-back" aria-label="Назад">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          <span>Назад</span>
        </button>
        ${
          anyVideo && opts.isGroup
            ? `<div class="tg-call-top-title">
                 <strong>${esc(opts.roomTitle)}</strong>
                 <small id="call-status-line">${esc(elapsedStr)} · ${totalCount} участн.</small>
               </div>`
            : anyVideo
            ? `<div class="tg-call-top-title">
                 <strong>${esc(opts.roomTitle)}</strong>
                 <small id="call-status-line">${esc(elapsedStr)}</small>
               </div>`
            : '<div></div>'
        }
        <div class="tg-call-top-right">
          ${
            camEnabled
              ? `<button type="button" class="tg-call-flip" id="call-btn-flip" title="Перевернуть камеру" aria-label="Перевернуть камеру">${SVG_FLIP_CAM}</button>`
              : ''
          }
        </div>
      </header>

      ${errorText ? `<div class="call-error-banner">${esc(errorText)}</div>` : ''}

      <div class="call-stage ${anyVideo ? 'video-mode' : 'voice-mode'}" id="call-grid-host"></div>

      <footer class="tg-call-controls">
        <button type="button" class="tg-call-btn ${speakerOn ? 'is-active' : ''}" id="call-btn-speaker" aria-label="Динамик">
          <span class="tg-call-circle">${speakerOn ? SVG_SPEAKER : SVG_SPEAKER_LOW}</span>
          <small>динамик</small>
        </button>

        <button type="button" class="tg-call-btn ${camEnabled ? 'is-active' : ''}" id="call-btn-cam" aria-label="Видео">
          <span class="tg-call-circle">${SVG_VIDEO}</span>
          <small>видео</small>
        </button>

        <button type="button" class="tg-call-btn ${!micEnabled ? 'is-active' : ''}" id="call-btn-mic" aria-label="Убрать звук">
          <span class="tg-call-circle">${micEnabled ? SVG_MIC_OFF : SVG_MIC_ON}</span>
          <small>${micEnabled ? 'убрать звук' : 'вкл. звук'}</small>
        </button>

        <button type="button" class="tg-call-btn hangup" id="call-btn-hangup" aria-label="Завершить">
          <span class="tg-call-circle">${SVG_END_X}</span>
          <small>завершить</small>
        </button>
      </footer>
    `;

    const gridHost = stageWrap.querySelector<HTMLElement>('#call-grid-host');
    if (gridHost) {
      if (!anyVideo && (!opts.isGroup || remotes.length === 0)) {
        // Exact Telegram voice call center layout: large green avatar + name + status
        const voiceView = document.createElement('div');
        voiceView.className = 'tg-voice-center';
        const peerName = remotes.length === 1 ? remotes[0].name || opts.roomTitle : opts.roomTitle;
        const speakingNow = remotes.some((r) => r.isSpeaking);
        voiceView.innerHTML = `
          <div class="tg-voice-avatar-ring ${speakingNow ? 'speaking' : ''}">
            <div class="tg-voice-avatar">${esc(initialsOf(peerName))}</div>
          </div>
          <div class="tg-voice-name">${esc(peerName)}</div>
          <div class="tg-voice-status" id="call-status-line">${esc(elapsedStr)}${opts.isGroup && totalCount > 0 ? ` · ${totalCount} участн.` : ''}</div>
        `;
        gridHost.appendChild(voiceView);
      } else if (remotes.length === 0) {
        // Waiting with local camera preview
        const waiting = document.createElement('div');
        waiting.className = 'tg-voice-center';
        waiting.innerHTML = `
          <div class="tg-voice-avatar-ring">
            <div class="tg-voice-avatar">${esc(initialsOf(opts.roomTitle))}</div>
          </div>
          <div class="tg-voice-name">${esc(opts.roomTitle)}</div>
          <div class="tg-voice-status" id="call-status-line">${esc(elapsedStr)}</div>
        `;
        gridHost.appendChild(waiting);

        if (camEnabled && room.localParticipant) {
          const pip = document.createElement('div');
          pip.className = 'call-local-pip';
          attachVideoTile(pip, room.localParticipant, true);
          gridHost.appendChild(pip);
        }
      } else if (remotes.length === 1 && !opts.isGroup && anyVideo) {
        // 1-on-1 video layout
        const mainWrap = document.createElement('div');
        mainWrap.className = 'call-remote-full';
        attachVideoTile(mainWrap, remotes[0], false);
        gridHost.appendChild(mainWrap);

        if (room.localParticipant) {
          const pip = document.createElement('div');
          pip.className = 'call-local-pip';
          attachVideoTile(pip, room.localParticipant, true);
          gridHost.appendChild(pip);
        }
      } else {
        // Group grid
        const grid = document.createElement('div');
        const count = remotes.length + (room.localParticipant ? 1 : 0);
        grid.className = `call-grid count-${Math.min(count, 6)}`;
        remotes.forEach((rp) => attachVideoTile(grid, rp, false));
        if (room.localParticipant) {
          attachVideoTile(grid, room.localParticipant, true);
        }
        gridHost.appendChild(grid);
      }
    }

    stageWrap.querySelector('#call-btn-back')?.addEventListener('click', () => {
      setMinimized(true);
    });

    stageWrap.querySelector('#call-btn-speaker')?.addEventListener('click', () => {
      speakerOn = !speakerOn;
      applySpeakerSetting();
      const spBtn = stageWrap.querySelector<HTMLElement>('#call-btn-speaker');
      if (spBtn) {
        spBtn.classList.toggle('is-active', speakerOn);
        const circle = spBtn.querySelector('.tg-call-circle');
        if (circle) circle.innerHTML = speakerOn ? SVG_SPEAKER : SVG_SPEAKER_LOW;
      }
    });

    stageWrap.querySelector('#call-btn-mic')?.addEventListener('click', async () => {
      try {
        micEnabled = !micEnabled;
        if (micEnabled) await prepareAudioCapture(true);
        await room.localParticipant.setMicrophoneEnabled(micEnabled);
        const mBtn = stageWrap.querySelector<HTMLElement>('#call-btn-mic');
        if (mBtn) {
          mBtn.classList.toggle('is-active', !micEnabled);
          const circle = mBtn.querySelector('.tg-call-circle');
          if (circle) circle.innerHTML = micEnabled ? SVG_MIC_OFF : SVG_MIC_ON;
          const lbl = mBtn.querySelector('small');
          if (lbl) lbl.textContent = micEnabled ? 'убрать звук' : 'вкл. звук';
        }
      } catch (e) {
        errorText = `Микрофон: ${(e as Error).message}`;
        renderCallUi();
      }
    });

    stageWrap.querySelector('#call-btn-cam')?.addEventListener('click', async () => {
      try {
        camEnabled = !camEnabled;
        await room.localParticipant.setCameraEnabled(camEnabled, {
          facingMode,
          resolution: VideoPresets.h720.resolution
        });
        if (camEnabled && !speakerOn) {
          speakerOn = true;
          applySpeakerSetting();
        }
        renderCallUi();
      } catch (e) {
        camEnabled = false;
        errorText = `Камера: ${(e as Error).message}`;
        renderCallUi();
      }
    });

    stageWrap.querySelector('#call-btn-flip')?.addEventListener('click', async () => {
      try {
        facingMode = facingMode === 'user' ? 'environment' : 'user';
        const camPub = room.localParticipant.getTrackPublication(Track.Source.Camera);
        const videoTrack = camPub?.track as LocalVideoTrack | undefined;
        if (videoTrack && typeof videoTrack.restartTrack === 'function') {
          await videoTrack.restartTrack({
            facingMode,
            resolution: VideoPresets.h720.resolution
          });
        } else {
          await room.localParticipant.setCameraEnabled(false);
          await room.localParticipant.setCameraEnabled(true, {
            facingMode,
            resolution: VideoPresets.h720.resolution
          });
        }
        renderCallUi();
      } catch (e) {
        errorText = `Не удалось переключить камеру: ${(e as Error).message}`;
        renderCallUi();
      }
    });

    stageWrap.querySelector('#call-btn-hangup')?.addEventListener('click', () => {
      void cleanup(false);
    });
  };

  timerId = window.setInterval(() => {
    if (connectedAt !== null) {
      const line = stageWrap.querySelector('#call-status-line');
      if (line) {
        const remotesCount = room.remoteParticipants.size;
        const total = remotesCount + 1;
        line.textContent = `${formatDuration(Math.floor((Date.now() - connectedAt) / 1000))}${opts.isGroup ? ` · ${total} участн.` : ''}`;
      }
    }
    if (minimized) updateMiniBarText();
  }, 1000);

  room.on(RoomEvent.ParticipantConnected, () => {
    tone.stop();
    if (connectedAt === null) connectedAt = Date.now();
    renderCallUi();
  });

  room.on(RoomEvent.ParticipantDisconnected, () => {
    renderCallUi();
    if (!opts.isGroup && room.remoteParticipants.size === 0 && connectedAt !== null) {
      void cleanup(false);
    }
  });

  room.on(RoomEvent.TrackSubscribed, (track) => {
    if (track.kind === Track.Kind.Audio) {
      syncRemoteAudio();
      unlockAudioPlayback();
    } else {
      renderCallUi();
    }
  });

  room.on(RoomEvent.TrackUnsubscribed, (track) => {
    if (track.kind === Track.Kind.Audio) {
      syncRemoteAudio();
    } else {
      renderCallUi();
    }
  });

  room.on(RoomEvent.TrackMuted, (pub) => {
    if (pub.kind === Track.Kind.Video) renderCallUi();
  });
  room.on(RoomEvent.TrackUnmuted, (pub) => {
    if (pub.kind === Track.Kind.Video) renderCallUi();
  });
  room.on(RoomEvent.LocalTrackPublished, (pub) => {
    if (pub.kind === Track.Kind.Video) renderCallUi();
  });
  room.on(RoomEvent.LocalTrackUnpublished, (pub) => {
    if (pub.kind === Track.Kind.Video) renderCallUi();
  });
  room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
    const speakingIds = new Set(speakers.map((s) => s.identity));
    stageWrap.querySelectorAll<HTMLElement>('.call-tile[data-pid]').forEach((tile) => {
      tile.classList.toggle('speaking', speakingIds.has(tile.dataset.pid || ''));
    });
    const voiceRing = stageWrap.querySelector<HTMLElement>('.tg-voice-avatar-ring');
    if (voiceRing) {
      const remoteSpeaking = Array.from(room.remoteParticipants.values()).some((r) =>
        speakingIds.has(r.identity)
      );
      voiceRing.classList.toggle('speaking', remoteSpeaking);
    }
  });
  room.on(RoomEvent.Disconnected, () => {
    if (hasJoinedLiveKit) {
      void cleanup(false);
    }
  });

  const unsubCallStatus = subscribeChatCallsRealtime(() => {
    if (destroyed || opts.isGroup) return;
    void fetchActiveChatCalls()
      .then((list) => {
        const stillAlive = list.some((c) => c.id === opts.callId);
        if (!stillAlive && !destroyed) {
          if (connectedAt === null && opts.isCaller) {
            statusText = 'Звонок отклонён';
            renderCallUi();
            window.setTimeout(() => void cleanup(true), 700);
          } else {
            void cleanup(true);
          }
        }
      })
      .catch(() => {});
  });

  const origCleanup = cleanup;
  activeCallDestroy = async () => {
    unsubCallStatus();
    await origCleanup(false);
  };

  renderCallUi();

  try {
    if (opts.isCaller) {
      tone.start('dialing');
    }
    const { url, token } = await fetchLiveKitCallToken(opts.roomId);
    if (destroyed) {
      unsubCallStatus();
      return;
    }

    await room.connect(url, token);
    hasJoinedLiveKit = true;
    void room.startAudio().catch(() => {});
    if (destroyed) {
      unsubCallStatus();
      await room.disconnect(true);
      return;
    }

    const enableMicWithRetry = async () => {
      try {
        await prepareAudioCapture(true);
        await room.localParticipant.setMicrophoneEnabled(true);
        micEnabled = true;
        errorText = null;
      } catch (e) {
        // On iPhone CallKit answer, AVAudioSession activates ~400-700ms after answer — retry once
        await new Promise((r) => window.setTimeout(r, 700));
        if (destroyed) return;
        try {
          await prepareAudioCapture(true);
          await room.localParticipant.setMicrophoneEnabled(true);
          micEnabled = true;
          errorText = null;
        } catch (e2) {
          micEnabled = false;
          errorText = `Нет доступа к микрофону. Разрешите микрофон в Настройках телефона → Arabic Room (${(e2 as Error).message || (e as Error).message})`;
        }
      }
    };
    await enableMicWithRetry();

    if (opts.startWithVideo) {
      try {
        await room.localParticipant.setCameraEnabled(true, {
          facingMode,
          resolution: VideoPresets.h720.resolution
        });
        camEnabled = true;
      } catch (e) {
        camEnabled = false;
        errorText = `Нет доступа к камере: ${(e as Error).message}`;
      }
    }

    if (room.remoteParticipants.size > 0) {
      connectedAt = Date.now();
      tone.stop();
      statusText = 'На связи';
    } else {
      statusText = opts.isGroup ? 'Ожидание участников …' : 'Запрос …';
    }

    syncRemoteAudio();
    renderCallUi();
  } catch (err) {
    tone.stop();
    errorText = (err as Error).message || 'Не удалось подключиться к звонку';
    statusText = 'Ошибка подключения';
    renderCallUi();
  }
}

// --- Global Incoming Call Watcher ---
let globalWatcherStop: (() => void) | null = null;

export function startGlobalIncomingCallWatcher(userId: string): () => void {
  if (globalWatcherStop) {
    globalWatcherStop();
    globalWatcherStop = null;
  }

  const tone = new CallTonePlayer();
  let shownCallId: string | null = null;
  const dismissedIds = new Set<string>();
  let stopped = false;

  const hideBanner = () => {
    tone.stop();
    shownCallId = null;
    document.getElementById(INCOMING_OVERLAY_ID)?.remove();
  };

  const showBanner = (call: ActiveChatCall) => {
    if (shownCallId === call.id || isInActiveCall) return;
    hideBanner();
    shownCallId = call.id;
    tone.start('ringing');

    const el = document.createElement('div');
    el.id = INCOMING_OVERLAY_ID;
    el.className = 'call-incoming-backdrop';
    el.innerHTML = `
      <div class="call-incoming-card" role="dialog" aria-modal="true" aria-label="Входящий звонок">
        <div class="call-incoming-pulse">${esc(initialsOf(call.caller_name))}</div>
        <div class="call-incoming-kind">
          ${call.call_type === 'video' ? 'Входящий видеозвонок' : 'Входящий звонок'}
          ${call.room_kind !== 'direct' ? ` · ${esc(call.room_title)}` : ''}
        </div>
        <div class="call-incoming-name">${esc(call.caller_name)}</div>
        <div class="call-incoming-actions">
          <button type="button" class="call-inc-btn decline" id="call-inc-decline">
            <span>${SVG_END_X}</span>
            <small>отклонить</small>
          </button>
          <button type="button" class="call-inc-btn accept" id="call-inc-accept">
            <span><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg></span>
            <small>принять</small>
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(el);

    el.querySelector('#call-inc-decline')?.addEventListener('click', () => {
      dismissedIds.add(call.id);
      hideBanner();
      void declineChatCall(call.id).catch(() => {});
    });

    el.querySelector('#call-inc-accept')?.addEventListener('click', () => {
      dismissedIds.add(call.id);
      hideBanner();
      void answerAndOpenCall(call).catch((e) => {
        window.alert(`Не удалось принять звонок: ${(e as Error).message}`);
      });
    });
  };

  const checkCalls = async () => {
    if (stopped) return;
    if (isInActiveCall) {
      if (shownCallId) hideBanner();
      return;
    }
    try {
      const calls = await fetchActiveChatCalls();
      const incoming = calls.find(
        (c) =>
          c.status === 'ringing' &&
          c.started_by !== userId &&
          !c.is_in_call &&
          !dismissedIds.has(c.id)
      );
      if (incoming) {
        showBanner(incoming);
      } else if (shownCallId) {
        hideBanner();
      }
    } catch {
      // ignore transient errors
    }
  };

  const unsub = subscribeChatCallsRealtime(() => {
    void checkCalls();
  });
  void checkCalls();

  // Register native iOS PushKit/CallKit + Android Full-Screen Call bridge
  const unsubNative = initNativeVoipCalls(userId, (payload) => {
    if (payload.action === 'accept' && payload.call_id && payload.room_id) {
      dismissedIds.add(payload.call_id);
      hideBanner();
      const syntheticCall: ActiveChatCall = {
        id: payload.call_id,
        room_id: payload.room_id,
        room_kind: payload.is_group ? 'group' : 'direct',
        room_title: payload.room_title || payload.caller_name || 'Звонок',
        started_by: '',
        caller_name: payload.caller_name || 'Собеседник',
        call_type: payload.call_type === 'video' ? 'video' : 'audio',
        status: 'ringing',
        participant_count: 1,
        is_in_call: false,
        started_at: new Date().toISOString()
      };
      void answerAndOpenCall(syntheticCall).catch(() => {});
    } else if (payload.action === 'decline' && payload.call_id) {
      dismissedIds.add(payload.call_id);
      hideBanner();
      void declineChatCall(payload.call_id).catch(() => {});
    } else if (payload.action === 'end' && activeCallDestroy) {
      void activeCallDestroy();
    }
  });

  const pollId = window.setInterval(() => {
    void checkCalls();
  }, 15000);

  const stop = () => {
    stopped = true;
    unsub();
    unsubNative();
    window.clearInterval(pollId);
    hideBanner();
  };

  globalWatcherStop = stop;
  return stop;
}
