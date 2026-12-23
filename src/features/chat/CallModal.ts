import {
  ConnectionState,
  Participant,
  Room,
  RoomEvent,
  Track,
  type LocalVideoTrack
} from 'livekit-client';
import { esc } from '../../ui/helpers';
import {
  declineChatCall,
  fetchActiveChatCalls,
  fetchLiveKitCallToken,
  joinChatCall,
  leaveChatCall,
  startChatCall,
  subscribeChatCallsRealtime,
  type ActiveChatCall,
  type CallType
} from './chatCallApi';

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

// --- Synthesized Ringtone / Dialtone via Web Audio API (no external audio files) ---
class CallTonePlayer {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;

  start(kind: 'ringing' | 'dialing'): void {
    this.stop();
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
          // Gentle two-note chime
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
          // Soft outgoing dial beep
          osc.frequency.setValueAtTime(425, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.06, now + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.7);
        }
      } catch {
        // autoplay policy may block before user gesture
      }
    };

    playBurst();
    this.timer = window.setInterval(playBurst, kind === 'ringing' ? 2100 : 2800);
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

function initialsOf(name: string): string {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'У';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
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
  callType: CallType;
  onEnded?: () => void;
}): Promise<void> {
  if (isInActiveCall) return;
  const started = await startChatCall(params.roomId, params.callType);
  await openActiveCall({
    callId: started.id,
    roomId: params.roomId,
    roomTitle: params.roomTitle,
    isGroup: params.isGroup,
    callType: started.call_type,
    startWithVideo: params.callType === 'video' && (!params.isGroup || !started.joined_existing),
    isCaller: !started.joined_existing,
    onEnded: params.onEnded
  });
}

export async function answerAndOpenCall(call: ActiveChatCall, onEnded?: () => void): Promise<void> {
  if (isInActiveCall) return;
  await joinChatCall(call.id);
  await openActiveCall({
    callId: call.id,
    roomId: call.room_id,
    roomTitle: call.room_title,
    isGroup: call.room_kind !== 'direct',
    callType: call.call_type,
    // In group calls camera starts OFF by default for privacy; in 1-on-1 video calls it starts ON
    startWithVideo: call.call_type === 'video' && call.room_kind === 'direct',
    isCaller: false,
    onEnded
  });
}

export async function openActiveCall(opts: ActiveCallSessionOpts): Promise<void> {
  if (activeCallDestroy) {
    await activeCallDestroy();
  }
  document.getElementById(INCOMING_OVERLAY_ID)?.remove();
  document.getElementById(CALL_OVERLAY_ID)?.remove();

  isInActiveCall = true;
  void setCallWakeLock(true);

  const overlay = document.createElement('div');
  overlay.id = CALL_OVERLAY_ID;
  overlay.className = 'call-overlay';
  document.body.appendChild(overlay);

  const room = new Room({
    adaptiveStream: true,
    dynacast: true
  });

  const tone = new CallTonePlayer();
  let micEnabled = true;
  let camEnabled = opts.startWithVideo;
  let facingMode: 'user' | 'environment' = 'user';
  let statusText = opts.isCaller ? 'Вызов…' : 'Подключение…';
  let errorText: string | null = null;
  let connectedAt: number | null = null;
  let timerId: number | null = null;
  let destroyed = false;

  const audioHost = document.createElement('div');
  audioHost.style.display = 'none';
  overlay.appendChild(audioHost);

  const stageWrap = document.createElement('div');
  stageWrap.className = 'call-shell';
  overlay.appendChild(stageWrap);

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
    try {
      await room.disconnect(true);
    } catch {
      // ignore
    }
    void setCallWakeLock(false);
    overlay.remove();
    if (!skipLeaveRpc) {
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
  activeCallDestroy = () => cleanup(false);

  const syncRemoteAudio = () => {
    audioHost.innerHTML = '';
    room.remoteParticipants.forEach((p) => {
      p.audioTrackPublications.forEach((pub) => {
        if (pub.track && pub.isSubscribed) {
          const el = pub.track.attach();
          el.setAttribute('autoplay', '');
          el.setAttribute('playsinline', '');
          audioHost.appendChild(el);
        }
      });
    });
  };

  const attachVideoTile = (container: HTMLElement, participant: Participant, isLocal: boolean) => {
    const camPub = participant.getTrackPublication(Track.Source.Camera);
    const hasVideo = Boolean(camPub && camPub.track && !camPub.isMuted);
    const isSpeaking = participant.isSpeaking;
    const isMicMuted = !participant.isMicrophoneEnabled;
    const displayName = participant.name || (isLocal ? 'Вы' : 'Участник');

    const tile = document.createElement('div');
    tile.className = `call-tile ${isSpeaking ? 'speaking' : ''} ${hasVideo ? 'has-video' : 'audio-only'} ${isLocal ? 'is-local' : ''}`;

    if (hasVideo && camPub?.track) {
      const videoEl = camPub.track.attach() as HTMLVideoElement;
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
      (room.localParticipant?.isCameraEnabled ?? false) ||
      remotes.some((r) => {
        const pub = r.getTrackPublication(Track.Source.Camera);
        return Boolean(pub && pub.track && !pub.isMuted);
      });

    stageWrap.innerHTML = `
      <header class="call-header">
        <div class="call-header-meta">
          <div class="call-room-title">${esc(opts.roomTitle)}</div>
          <div class="call-room-status" id="call-status-line">
            ${esc(elapsedStr)}${opts.isGroup && totalCount > 0 ? ` · ${totalCount} участн.` : ''}
          </div>
        </div>
      </header>

      ${errorText ? `<div class="call-error-banner">${esc(errorText)}</div>` : ''}

      <div class="call-stage ${anyVideo ? 'video-mode' : 'voice-mode'} ${remotes.length === 1 && !opts.isGroup ? 'direct-mode' : ''}" id="call-grid-host"></div>

      <footer class="call-controls">
        <button type="button" class="call-ctrl-btn ${micEnabled ? '' : 'off'}" id="call-btn-mic" title="Микрофон">
          <span>${micEnabled ? '🎤' : '🔇'}</span>
          <small>${micEnabled ? 'Микрофон' : 'Выкл'}</small>
        </button>

        <button type="button" class="call-ctrl-btn ${camEnabled ? 'active-cam' : 'off'}" id="call-btn-cam" title="Камера">
          <span>📹</span>
          <small>${camEnabled ? 'Камера' : 'Видео'}</small>
        </button>

        ${
          camEnabled
            ? `<button type="button" class="call-ctrl-btn" id="call-btn-flip" title="Переключить камеру">
                 <span>🔄</span>
                 <small>Камера</small>
               </button>`
            : ''
        }

        <button type="button" class="call-ctrl-btn hangup" id="call-btn-hangup" title="Завершить звонок">
          <span>📞</span>
          <small>Выйти</small>
        </button>
      </footer>
    `;

    const gridHost = stageWrap.querySelector<HTMLElement>('#call-grid-host');
    if (gridHost) {
      if (remotes.length === 0) {
        // Waiting for other participant(s)
        const waiting = document.createElement('div');
        waiting.className = 'call-waiting-view';
        waiting.innerHTML = `
          <div class="call-waiting-pulse">${esc(initialsOf(opts.roomTitle))}</div>
          <div class="call-waiting-name">${esc(opts.roomTitle)}</div>
          <div class="call-waiting-sub">${esc(statusText)}</div>
        `;
        gridHost.appendChild(waiting);

        if (camEnabled && room.localParticipant) {
          const pip = document.createElement('div');
          pip.className = 'call-local-pip';
          attachVideoTile(pip, room.localParticipant, true);
          gridHost.appendChild(pip);
        }
      } else if (remotes.length === 1 && !opts.isGroup && anyVideo) {
        // 1-on-1 video layout: full-screen remote + PiP local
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
        // Group grid or voice avatars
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

    stageWrap.querySelector('#call-btn-mic')?.addEventListener('click', async () => {
      try {
        micEnabled = !micEnabled;
        await room.localParticipant.setMicrophoneEnabled(micEnabled);
        renderCallUi();
      } catch (e) {
        errorText = `Микрофон: ${(e as Error).message}`;
        renderCallUi();
      }
    });

    stageWrap.querySelector('#call-btn-cam')?.addEventListener('click', async () => {
      try {
        camEnabled = !camEnabled;
        await room.localParticipant.setCameraEnabled(camEnabled, {
          facingMode
        });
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
          await videoTrack.restartTrack({ facingMode });
        } else {
          await room.localParticipant.setCameraEnabled(false);
          await room.localParticipant.setCameraEnabled(true, { facingMode });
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

  // Update duration text every second without rebuilding video DOM
  timerId = window.setInterval(() => {
    if (connectedAt !== null) {
      const line = stageWrap.querySelector('#call-status-line');
      if (line) {
        const remotesCount = room.remoteParticipants.size;
        const total = remotesCount + 1;
        line.textContent = `${formatDuration(Math.floor((Date.now() - connectedAt) / 1000))}${opts.isGroup ? ` · ${total} участн.` : ''}`;
      }
    }
  }, 1000);

  room.on(RoomEvent.ParticipantConnected, () => {
    tone.stop();
    if (connectedAt === null) connectedAt = Date.now();
    renderCallUi();
  });

  room.on(RoomEvent.ParticipantDisconnected, () => {
    renderCallUi();
    // Auto-close 1-on-1 call if the remote peer hangs up
    if (!opts.isGroup && room.remoteParticipants.size === 0 && connectedAt !== null) {
      void cleanup(false);
    }
  });

  room.on(RoomEvent.TrackSubscribed, () => {
    syncRemoteAudio();
    renderCallUi();
  });

  room.on(RoomEvent.TrackUnsubscribed, () => {
    syncRemoteAudio();
    renderCallUi();
  });

  room.on(RoomEvent.TrackMuted, () => renderCallUi());
  room.on(RoomEvent.TrackUnmuted, () => renderCallUi());
  room.on(RoomEvent.LocalTrackPublished, () => renderCallUi());
  room.on(RoomEvent.LocalTrackUnpublished, () => renderCallUi());
  room.on(RoomEvent.ActiveSpeakersChanged, () => renderCallUi());
  room.on(RoomEvent.Disconnected, () => {
    void cleanup(false);
  });

  // Also listen for direct call decline while ringing
  const unsubCallStatus = subscribeChatCallsRealtime(() => {
    if (destroyed || !opts.isCaller || opts.isGroup || connectedAt !== null) return;
    void fetchActiveChatCalls().then((list) => {
      const stillAlive = list.some((c) => c.id === opts.callId);
      if (!stillAlive && connectedAt === null && !destroyed) {
        statusText = 'Звонок отклонён';
        renderCallUi();
        window.setTimeout(() => void cleanup(true), 900);
      }
    }).catch(() => {});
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
    if (destroyed) {
      unsubCallStatus();
      await room.disconnect(true);
      return;
    }

    try {
      await room.localParticipant.setMicrophoneEnabled(true);
      micEnabled = true;
    } catch (e) {
      micEnabled = false;
      errorText = `Нет доступа к микрофону: ${(e as Error).message}`;
    }

    if (opts.startWithVideo) {
      try {
        await room.localParticipant.setCameraEnabled(true, { facingMode });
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
      statusText = opts.isGroup ? 'Ожидание участников…' : 'Вызов…';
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

// --- Global Incoming Call Watcher (works across the whole app & standalone chat) ---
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
          ${call.call_type === 'video' ? '📹 Входящий видеозвонок' : '📞 Входящий звонок'}
          ${call.room_kind !== 'direct' ? ` · ${esc(call.room_title)}` : ''}
        </div>
        <div class="call-incoming-name">${esc(call.caller_name)}</div>
        <div class="call-incoming-actions">
          <button type="button" class="call-inc-btn decline" id="call-inc-decline">
            <span>✕</span>
            <small>Отклонить</small>
          </button>
          <button type="button" class="call-inc-btn accept" id="call-inc-accept">
            <span>${call.call_type === 'video' ? '📹' : '📞'}</span>
            <small>Принять</small>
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
      // ignore transient network errors
    }
  };

  const unsub = subscribeChatCallsRealtime(() => {
    void checkCalls();
  });
  void checkCalls();

  const pollId = window.setInterval(() => {
    void checkCalls();
  }, 15000);

  const stop = () => {
    stopped = true;
    unsub();
    window.clearInterval(pollId);
    hideBanner();
  };

  globalWatcherStop = stop;
  return stop;
}
