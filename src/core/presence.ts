import type { RealtimeChannel } from '@supabase/supabase-js';
import { isBrowserOnline } from './offlineManager';
import { sb } from './supabase';

// Global Telegram-style Online Presence engine powered by Supabase Realtime Presence.
// Zero extra database polling: tracks online users over the existing WebSocket connection
// and updates profiles.last_seen_at on visibility changes.

const HIDE_KEY = 'ar_hide_online_status';

let channel: RealtimeChannel | null = null;
let currentUserId: string | null = null;
let hideOnline = false;
let heartbeatTimer: number | null = null;
let visibilityBound = false;
const onlineUsers = new Set<string>();
const listeners = new Set<() => void>();

export function getLocalHideOnline(): boolean {
  try {
    return localStorage.getItem(HIDE_KEY) === '1';
  } catch {
    return false;
  }
}

function saveLocalHideOnline(val: boolean): void {
  try {
    localStorage.setItem(HIDE_KEY, val ? '1' : '0');
  } catch {
    // ignore
  }
}

function emit(): void {
  listeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // ignore
    }
  });
}

function syncOnlineSetFromChannel(): void {
  onlineUsers.clear();
  if (channel) {
    const state = channel.presenceState<Record<string, unknown>>();
    for (const [key, presences] of Object.entries(state)) {
      if (key && Array.isArray(presences) && presences.length > 0) {
        onlineUsers.add(key);
      }
    }
  }
  emit();
}

function touchLastSeen(): void {
  if (!currentUserId || !isBrowserOnline()) return;
  void sb.rpc('touch_my_last_seen').then(
    () => {},
    () => {}
  );
}

async function updateTrackState(): Promise<void> {
  if (!channel || !currentUserId) return;
  const visible = document.visibilityState === 'visible';
  if (visible && !hideOnline && isBrowserOnline()) {
    try {
      await channel.track({ online_at: new Date().toISOString() });
    } catch {
      // ignore
    }
  } else {
    try {
      await channel.untrack();
    } catch {
      // ignore
    }
  }
}

function onVisibilityChange(): void {
  if (!currentUserId) return;
  touchLastSeen();
  void updateTrackState();
}

export function startPresence(userId: string, hideFromProfile?: boolean | null): void {
  if (!userId) return;
  const nextHide = typeof hideFromProfile === 'boolean' ? hideFromProfile : getLocalHideOnline();
  hideOnline = nextHide;
  saveLocalHideOnline(nextHide);

  if (currentUserId === userId && channel) {
    void updateTrackState();
    return;
  }

  stopPresence();
  currentUserId = userId;

  if (!visibilityBound) {
    visibilityBound = true;
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('online', onVisibilityChange);
  }

  touchLastSeen();
  heartbeatTimer = window.setInterval(() => {
    if (document.visibilityState === 'visible') {
      touchLastSeen();
    }
  }, 120_000);

  channel = sb.channel('ar-online-presence-v1', {
    config: { presence: { key: userId } }
  });

  channel
    .on('presence', { event: 'sync' }, () => syncOnlineSetFromChannel())
    .on('presence', { event: 'join' }, () => syncOnlineSetFromChannel())
    .on('presence', { event: 'leave' }, () => syncOnlineSetFromChannel())
    .subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        void updateTrackState();
      }
    });
}

export function setPresenceHidden(nextHide: boolean): void {
  hideOnline = nextHide;
  saveLocalHideOnline(nextHide);
  void updateTrackState();
  emit();
}

export function isPresenceHidden(): boolean {
  return hideOnline;
}

export function stopPresence(): void {
  if (heartbeatTimer !== null) {
    window.clearInterval(heartbeatTimer);
    heartbeatTimer = null;
  }
  if (channel) {
    const ch = channel;
    channel = null;
    void sb.removeChannel(ch);
  }
  currentUserId = null;
  onlineUsers.clear();
  emit();
}

export function isUserOnline(userId: string | null | undefined): boolean {
  if (!userId) return false;
  return onlineUsers.has(userId);
}

export function subscribePresence(cb: () => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
