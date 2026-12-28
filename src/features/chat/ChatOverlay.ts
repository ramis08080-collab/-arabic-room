import { APP_LANGUAGES, type AppLang } from '../../core/i18n';
import { isBrowserOnline } from '../../core/offlineManager';
import {
  isPresenceHidden,
  isUserOnline,
  setPresenceHidden,
  startPresence,
  subscribePresence
} from '../../core/presence';
import { sb } from '../../core/supabase';
import { esc } from '../../ui/helpers';
import { settingsManager } from '../settings/SettingsManager';
import {
  addPeerGroupMembers,
  blockChatUser,
  clearChatHistory,
  createFemalePeerGroup,
  createTypingBroadcaster,
  deleteChatMessage,
  editChatMessage,
  fetchCanCreateFemalePeerGroup,
  fetchChatContacts,
  fetchChatMessages,
  fetchChatRoomMembers,
  fetchFemalePeerCandidates,
  fetchMessageReadReceipts,
  fetchMyBlockedUsers,
  fetchMyChatRooms,
  fetchProfileAvatars,
  fetchRoomAutoDeleteDays,
  fetchUsersPresence,
  hideChatMessageForMe,
  leavePeerGroup,
  markChatRoomRead,
  openDirectChat,
  openSavedMessagesChat,
  removePeerGroupMember,
  removeProfileAvatar,
  reportChatContent,
  sendChatMessage,
  setChatRoomPinned,
  setChatRoomTeacherOnly,
  setHideOnlineStatus,
  setRoomAutoDeleteDays,
  subscribeChatRealtime,
  toggleChatReaction,
  triggerChatMediaCleanupIfDue,
  unblockChatUser,
  uploadChatPhoto,
  uploadChatVoice,
  uploadProfileAvatar,
  type BlockedChatUser,
  type ChatContact,
  type ChatMessage,
  type ChatReportReason,
  type ChatRoom,
  type ChatRoomMember,
  type FemalePeerCandidate,
  type MessageReadReceipt,
  type TypingHandle
} from './chatApi';
import {
  answerAndOpenCall,
  startAndOpenCall
} from './CallModal';
import {
  clearMyCallHistory,
  fetchActiveChatCalls,
  fetchCallHistory,
  hideCallHistoryItem,
  subscribeChatCallsRealtime,
  type ActiveChatCall,
  type CallHistoryItem
} from './chatCallApi';
import { chatText } from './chatI18n';
import { CHAT_PHRASES_FEMALE, CHAT_PHRASES_MALE, detectRoomPhraseGender } from './chatPhrases';
import {
  formatVoiceDuration,
  startVoiceRecording,
  type RecordedVoice,
  type VoiceRecorderSession
} from './chatVoice';

export const ICON_CHAT = `
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
</svg>
`;

const ICON_PAPERCLIP = `
<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
</svg>
`;

const ICON_STICKER_CURL = `
<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12 22a10 10 0 1 1 10-10c0 2.5-1.2 4.5-3.2 6.2-1.7 1.5-3.8 3.8-6.8 3.8z"/>
  <path d="M21.5 13.5c-3.5 0-6 2.5-6 6"/>
</svg>
`;

const ICON_SEND_PLANE = `
<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M3.4 20.4L20.85 12.92C21.66 12.57 21.66 11.43 20.85 11.08L3.4 3.6C2.74 3.31 2.01 3.8 2.01 4.51L2 9.12C2 9.62 2.37 10.05 2.87 10.11L15 12L2.87 13.88C2.37 13.95 2 14.38 2 14.88L2.01 19.49C2.01 20.2 2.74 20.69 3.4 20.4Z" fill="currentColor"/>
</svg>
`;

const ICON_COMPOSE = `
<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
</svg>
`;

const ICON_TAB_CONTACTS = `
<svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3.6a3.1 3.1 0 1 1 0 6.2 3.1 3.1 0 0 1 0-6.2zm0 14.1a7.6 7.6 0 0 1-5.85-2.75c.03-1.95 3.9-3.02 5.85-3.02 1.94 0 5.82 1.07 5.85 3.02A7.6 7.6 0 0 1 12 19.7z"/>
</svg>
`;

const ICON_TAB_CALLS = `
<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
</svg>
`;

const ICON_TAB_CHATS = `
<svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path d="M12 3C6.92 3 2.8 6.58 2.8 11c0 2.13.96 4.06 2.53 5.5-.12 1.28-.66 2.52-1.45 3.4-.2.22-.03.57.27.54 1.67-.17 3.38-.78 4.63-1.54 1.01.28 2.09.43 3.22.43 5.08 0 9.2-3.58 9.2-8.33C21.2 6.58 17.08 3 12 3z"/>
</svg>
`;

const ICON_NEW_CALL = `
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  <line x1="17" y1="2" x2="17" y2="8"/>
  <line x1="14" y1="5" x2="20" y2="5"/>
</svg>
`;

const ICON_TAB_SETTINGS = `
<svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.04 7.04 0 0 0-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/>
</svg>
`;

let sharedSendAudioCtx: AudioContext | null = null;

function ensureSendAudioCtx(): AudioContext | null {
  try {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    if (!sharedSendAudioCtx || sharedSendAudioCtx.state === 'closed') {
      sharedSendAudioCtx = new AC();
    }
    if (sharedSendAudioCtx.state === 'suspended') {
      void sharedSendAudioCtx.resume().catch(() => {});
    }
    return sharedSendAudioCtx;
  } catch {
    return null;
  }
}

/** Variant #2: iMessage-style soft upward whoosh on outgoing message */
function playOutgoingWhoosh(enabled: boolean): void {
  if (!enabled) return;
  try {
    const ctx = ensureSendAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const bufLen = Math.floor(ctx.sampleRate * 0.12);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * 0.45;

    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 3.2;
    bp.frequency.setValueAtTime(650, now);
    bp.frequency.exponentialRampToValueAtTime(2800, now + 0.11);

    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.001, now);
    ng.gain.linearRampToValueAtTime(0.28, now + 0.035);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.115);

    noise.connect(bp);
    bp.connect(ng);
    ng.connect(ctx.destination);
    noise.start(now);

    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(1250, now + 0.095);
    og.gain.setValueAtTime(0.001, now);
    og.gain.linearRampToValueAtTime(0.16, now + 0.02);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.105);
    osc.connect(og);
    og.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  } catch {
    // ignore audio unlock/playback errors
  }
}

function isCallLogMessage(body: string | null | undefined): boolean {
  if (!body) return false;
  return (
    body === '📞 Пропущенный звонок' ||
    body === '📹 Пропущенный видеозвонок' ||
    body === '📞 Звонок отклонён' ||
    body === '📹 Видеозвонок отклонён' ||
    body.startsWith('📞 Звонок · ') ||
    body.startsWith('📹 Видеозвонок · ')
  );
}

function formatCallMessageBody(rawBody: string, isMine: boolean): string {
  if (rawBody === '📞 Пропущенный звонок') {
    return isMine ? '📞 Отменённый звонок' : '📞 Пропущенный звонок';
  }
  if (rawBody === '📹 Пропущенный видеозвонок') {
    return isMine ? '📹 Отменённый видеозвонок' : '📹 Пропущенный видеозвонок';
  }
  if (rawBody.startsWith('📞 Звонок · ')) {
    return `${isMine ? '📞 Исходящий звонок · ' : '📞 Входящий звонок · '}${rawBody.slice('📞 Звонок · '.length)}`;
  }
  if (rawBody.startsWith('📹 Видеозвонок · ')) {
    return `${isMine ? '📹 Исходящий видеозвонок · ' : '📹 Входящий видеозвонок · '}${rawBody.slice('📹 Видеозвонок · '.length)}`;
  }
  return rawBody;
}

const ICON_VOICE_PLAY = `
<svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" style="margin-left:3px" aria-hidden="true">
  <path d="M5.5 3.8a1.65 1.65 0 0 1 2.48-1.42l12.6 8.2a1.65 1.65 0 0 1 0 2.84l-12.6 8.2A1.65 1.65 0 0 1 5.5 20.2V3.8z"/>
</svg>`;

const ICON_VOICE_PAUSE = `
<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <rect x="5.5" y="4" width="4.8" height="16" rx="1.9"/>
  <rect x="13.7" y="4" width="4.8" height="16" rx="1.9"/>
</svg>`;

function buildVoiceWaveBars(seedId: string): string {
  let h = 2166136261;
  for (let i = 0; i < seedId.length; i++) {
    h ^= seedId.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const bars: string[] = [];
  for (let i = 0; i < 28; i++) {
    h = Math.imul(h ^ (i + 17), 16777619);
    const pct = 22 + ((h >>> 0) % 74);
    bars.push(`<i style="height:${pct}%"></i>`);
  }
  return bars.join('');
}

const ICON_MIC = `
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
  <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
  <line x1="12" y1="19" x2="12" y2="23"/>
  <line x1="8" y1="23" x2="16" y2="23"/>
</svg>
`;

const QUICK_REACTIONS = ['👍', '🔥', '❤️', '👎', '🥰', '👏', '😁'];
const EXTRA_REACTIONS = ['🤲', '✅', '✨', '⭐', '😢', '🎉', '🙏'];

const AUTO_DELETE_OPTIONS: Array<{ days: number | null; num: string; unit: string; label: string }> = [
  { days: null, num: 'Выкл.', unit: '', label: 'Выкл.' },
  { days: 1, num: '1', unit: 'день', label: '1 день' },
  { days: 2, num: '2', unit: 'дня', label: '2 дня' },
  { days: 3, num: '3', unit: 'дня', label: '3 дня' },
  { days: 4, num: '4', unit: 'дня', label: '4 дня' },
  { days: 5, num: '5', unit: 'дней', label: '5 дней' },
  { days: 6, num: '6', unit: 'дней', label: '6 дней' },
  { days: 7, num: '1', unit: 'неделя', label: '1 неделя' },
  { days: 14, num: '2', unit: 'недели', label: '2 недели' },
  { days: 21, num: '3', unit: 'недели', label: '3 недели' },
  { days: 30, num: '1', unit: 'месяц', label: '1 месяц' },
  { days: 60, num: '2', unit: 'месяца', label: '2 месяца' },
  { days: 90, num: '3', unit: 'месяца', label: '3 месяца' },
  { days: 120, num: '4', unit: 'месяца', label: '4 месяца' },
  { days: 150, num: '5', unit: 'месяцев', label: '5 месяцев' },
  { days: 180, num: '6', unit: 'месяцев', label: '6 месяцев' },
  { days: 365, num: '1', unit: 'год', label: '1 год' }
];

const EMOJI_PALETTE = [
  '👋', '😊', '🙂', '😁', '😄', '😅', '🤗', '🤔',
  '👍', '👏', '🙌', '🤝', '🤲', '❤️', '💚', '⭐',
  '✨', '🔥', '✅', '📌', '📖', '📚', '✍️', '📝',
  '🕌', '🌙', '☀️', '🌟', '💡', '🎯', '🎓', '🏆',
  '💐', '🌹', '🙏', '👌'
];

const CHAT_PREFS_KEY = 'arabic_room_chat_appearance_v1';

interface ChatAppearancePrefs {
  wallpaper: 'default' | 'emerald' | 'sand' | 'night' | 'graphite' | 'plain';
  fontScale: 'md' | 'lg' | 'xl';
}

function loadChatAppearance(): ChatAppearancePrefs {
  try {
    const raw = localStorage.getItem(CHAT_PREFS_KEY);
    if (raw) {
      const p = JSON.parse(raw) as Partial<ChatAppearancePrefs>;
      return {
        wallpaper: p.wallpaper || 'default',
        fontScale: p.fontScale || 'lg'
      };
    }
  } catch {
    // ignore
  }
  return { wallpaper: 'default', fontScale: 'lg' };
}

function saveChatAppearance(prefs: ChatAppearancePrefs): void {
  try {
    localStorage.setItem(CHAT_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore
  }
}

const CHAT_PALETTES: Array<{ id: 'emerald' | 'indigo' | 'sea' | 'sand' | 'garnet' | 'night'; label: string; swatch: string }> = [
  { id: 'emerald', label: 'Изумруд', swatch: 'linear-gradient(135deg,#0f6e56,#39c49e)' },
  { id: 'indigo', label: 'Индиго', swatch: 'linear-gradient(135deg,#2f2a9e,#8078ff)' },
  { id: 'sea', label: 'Синева', swatch: 'linear-gradient(135deg,#185fa5,#5aa7f0)' },
  { id: 'sand', label: 'Песок', swatch: 'linear-gradient(135deg,#993c1d,#e08b5a)' },
  { id: 'garnet', label: 'Гранат', swatch: 'linear-gradient(135deg,#8e2a4b,#d46589)' },
  { id: 'night', label: 'Ночь и золото', swatch: 'linear-gradient(135deg,#1f2433,#e3b94a)' }
];

const CHAT_WALLPAPERS: Array<{ id: ChatAppearancePrefs['wallpaper']; label: string; swatch: string }> = [
  { id: 'default', label: 'Телеграм', swatch: 'linear-gradient(135deg,#c9e4a8,#78b67b)' },
  { id: 'emerald', label: 'Изумруд', swatch: 'linear-gradient(135deg,#52b788,#0f6e56)' },
  { id: 'sand', label: 'Закат', swatch: 'linear-gradient(135deg,#f7c59f,#d97757)' },
  { id: 'night', label: 'Океан', swatch: 'linear-gradient(135deg,#60a5fa,#1d4ed8)' },
  { id: 'graphite', label: 'Индиго', swatch: 'linear-gradient(135deg,#a78bfa,#4f46e5)' },
  { id: 'plain', label: 'Графит', swatch: 'linear-gradient(135deg,#cbd5e1,#1e293b)' }
];

function syncThemeColorMeta(): void {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const surf = getComputedStyle(document.documentElement).getPropertyValue('--surface').trim() || (isDark ? '#131f1d' : '#ffffff');
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = surf;
}

const AVATAR_TONES = [
  { bg: 'rgba(15, 110, 86, 0.16)', fg: '#0f6e56' },
  { bg: 'rgba(47, 42, 158, 0.15)', fg: '#3b35b5' },
  { bg: 'rgba(24, 95, 165, 0.15)', fg: '#185fa5' },
  { bg: 'rgba(142, 42, 75, 0.15)', fg: '#a13458' },
  { bg: 'rgba(153, 60, 29, 0.15)', fg: '#b04824' },
  { bg: 'rgba(13, 128, 128, 0.16)', fg: '#0d8080' }
];

type RoomFilter = 'all' | 'group' | 'direct' | 'unread';

function avatarToneFor(id: string): { bg: string; fg: string } {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return AVATAR_TONES[h % AVATAR_TONES.length];
}

function formatTime(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

function formatDayLabel(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'long' });
  } catch {
    return '';
  }
}

function formatShortTime(iso: string | null): string {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    const now = new Date();
    const sameDay =
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate();
    return sameDay
      ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : d.toLocaleDateString([], { day: '2-digit', month: '2-digit' });
  } catch {
    return '';
  }
}

function formatMediaDaysLeft(createdAtIso: string): string {
  try {
    const createdMs = new Date(createdAtIso).getTime();
    const expiresMs = createdMs + 30 * 24 * 60 * 60 * 1000;
    const diffMs = expiresMs - Date.now();
    if (diffMs <= 0) return '<1 дн.';
    const days = Math.ceil(diffMs / (24 * 60 * 60 * 1000));
    return `${Math.min(30, days)} дн.`;
  } catch {
    return '30 дн.';
  }
}

function isArabicHeavy(text: string): boolean {
  const ar = (text.match(/[\u0600-\u06FF]/g) || []).length;
  return ar > 0 && ar >= text.trim().length * 0.35;
}

function initials(name: string): string {
  const clean = (name || '?').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase();
}

export interface OpenChatOptions {
  userId: string;
  userName?: string;
  userEmail?: string;
  initialRoomId?: string;
  standalone?: boolean;
  onSignOutStandalone?: () => void;
  onUnreadChanged: (totalUnread: number) => void;
}

let activeOverlayCleanup: (() => void) | null = null;
let activeChatBackHandler: (() => boolean) | null = null;

export function closeChatOverlay(): void {
  activeChatBackHandler = null;
  if (activeOverlayCleanup) {
    activeOverlayCleanup();
    activeOverlayCleanup = null;
  }
}

/**
 * Android hardware Back button handler for Chat overlay.
 * Returns true if the press was handled inside Chat (closing one layer at a time).
 */
export function handleChatBackPress(): boolean {
  if (!activeChatBackHandler) return false;
  return activeChatBackHandler();
}

export function openChatOverlay(opts: OpenChatOptions): void {
  closeChatOverlay();

  const overlay = document.createElement('div');
  const appearance = loadChatAppearance();
  const buildRootClass = () =>
    `chat-fullscreen chat-standalone chat-wp-${appearance.wallpaper} chat-fs-${appearance.fontScale}`;
  overlay.className = buildRootClass();
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  document.body.appendChild(overlay);
  syncThemeColorMeta();

  const applyAppearanceClasses = () => {
    overlay.className = buildRootClass();
    saveChatAppearance(appearance);
    syncThemeColorMeta();
  };

  // Fully isolate underlying #app so iOS keyboard / rubber-band can never scroll or peek through
  const appEl = document.getElementById('app');
  const prevScrollY = window.scrollY || window.pageYOffset || 0;
  const prevAppDisplay = appEl ? appEl.style.display : '';
  const prevHtmlOverflow = document.documentElement.style.overflow;
  const prevBodyOverflow = document.body.style.overflow;
  const prevBodyPosition = document.body.style.position;
  const prevBodyInset = document.body.style.inset;
  const prevBodyWidth = document.body.style.width;
  const prevBodyHeight = document.body.style.height;

  if (appEl) appEl.style.display = 'none';
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
  document.body.style.position = 'fixed';
  document.body.style.inset = '0';
  document.body.style.width = '100%';
  document.body.style.height = '100%';
  window.scrollTo(0, 0);

  let baseViewportHeight = Math.max(window.innerHeight, window.visualViewport?.height || 0);

  const syncVisualViewport = () => {
    const vv = window.visualViewport;
    if (!vv) return;
    if (vv.height > baseViewportHeight) {
      baseViewportHeight = vv.height;
    }
    const keyboardOpen = vv.height < baseViewportHeight - 90;
    overlay.classList.toggle('chat-kb-open', keyboardOpen);
    if (keyboardOpen) {
      overlay.style.top = `${Math.max(0, Math.round(vv.offsetTop))}px`;
      overlay.style.bottom = 'auto';
      overlay.style.height = `${Math.round(vv.height)}px`;
      requestAnimationFrame(() => scrollMessagesToBottom(false, false));
    } else {
      overlay.style.top = '0';
      overlay.style.bottom = '0';
      overlay.style.height = '';
    }
    if (window.scrollY !== 0 || window.scrollX !== 0) {
      window.scrollTo(0, 0);
    }
  };
  syncVisualViewport();
  window.visualViewport?.addEventListener('resize', syncVisualViewport);
  window.visualViewport?.addEventListener('scroll', syncVisualViewport);

  let rooms: ChatRoom[] = [];
  let contacts: ChatContact[] = [];
  let members: ChatRoomMember[] = [];
  let messages: ChatMessage[] = [];
  let activeCalls: ActiveChatCall[] = [];
  let callHistory: CallHistoryItem[] = [];
  let loadingCallHistory = false;
  let callsFilter: 'all' | 'missed' = 'all';
  let callsEditMode = false;
  let clearCallsConfirmOpen = false;
  let pendingGroupCallConfirm: {
    roomId: string;
    roomTitle: string;
    callType: 'audio' | 'video';
    refreshHistory?: boolean;
  } | null = null;
  let showNewCallPicker = false;
  let canCreatePeerGroup = false;
  let showCreatePeerModal = false;
  let showAddMembersModal = false;
  let showAppearanceModal = false;
  let standaloneTab: 'chats' | 'contacts' | 'calls' | 'settings' = 'chats';
  let settingsSubPage: 'root' | 'profile' | 'notifications' | 'appearance' | 'language' | 'data' | 'privacy' = 'root';
  let profileNameDraft = opts.userName || '';
  let profileSaveFlash: string | null = null;
  let cacheClearFlash: string | null = null;
  let soundMsgOn = localStorage.getItem('ar_chat_sound_msg') !== '0';
  let soundCallOn = localStorage.getItem('ar_chat_sound_call') !== '0';
  let peerCandidates: FemalePeerCandidate[] = [];
  let loadingCandidates = false;
  let selectedCandidateIds = new Set<string>();
  let newPeerGroupTitle = '';
  let peerModalBusy = false;
  let activeRoomId: string | null = null;
  let roomFilter: RoomFilter = 'all';
  let searchQuery = '';
  let showContacts = false;
  let showMembers = false;
  let loadingRooms = true;
  let loadingMessages = false;
  let loadingMembers = false;
  let sending = false;
  let selectedMsgId: string | null = null;
  let replyTo: ChatMessage | null = null;
  let editingMsg: ChatMessage | null = null;
  let trayOpen = false;
  let trayTab: 'phrases' | 'emoji' = 'phrases';
  let phraseGenderOverride: 'm' | 'f' | null = null;
  let pendingPhotoFile: File | null = null;
  let pendingPhotoPreview: string | null = null;
  let lightboxUrl: string | null = null;
  let ctxReceiptsMsgId: string | null = null;
  let ctxReceipts: MessageReadReceipt[] | null = null;
  let ctxReceiptsLoading = false;
  let ctxReceiptsExpanded = false;
  let blockedUsers: BlockedChatUser[] = [];
  let blockedUserIds = new Set<string>();
  let loadingBlockedUsers = false;
  let showDirectSafetyMenu = false;
  let reportTarget: {
    userId: string;
    userName: string;
    roomId: string | null;
    messageId: string | null;
    snippet: string | null;
  } | null = null;
  let reportReason: ChatReportReason = 'inappropriate';
  let reportDetails = '';
  let reportAlsoBlock = false;
  let reportBusy = false;
  let blockConfirmTarget: { userId: string; userName: string } | null = null;
  let blockBusy = false;
  let safetyToast: string | null = null;
  let safetyToastTimer: number | null = null;

  const showSafetyToast = (msg: string) => {
    safetyToast = msg;
    if (safetyToastTimer) window.clearTimeout(safetyToastTimer);
    safetyToastTimer = window.setTimeout(() => {
      safetyToast = null;
      safetyToastTimer = null;
      if (!closed) render();
    }, 3400);
    render();
  };

  const loadBlockedUsers = async (showSpinner = false) => {
    if (!isBrowserOnline()) return;
    if (showSpinner) {
      loadingBlockedUsers = true;
      render();
    }
    try {
      const list = await fetchMyBlockedUsers();
      blockedUsers = list;
      blockedUserIds = new Set(list.map((u) => u.user_id));
      for (const u of list) {
        if (u.avatar_url) avatarCache.set(u.user_id, u.avatar_url);
      }
    } catch {
      // ignore if migration not yet applied or offline
    } finally {
      loadingBlockedUsers = false;
      if (!closed) render();
    }
  };
  const presenceMap = new Map<string, { last_seen_at: string | null; hide_online_status: boolean }>();

  const formatLastSeenStatus = (peerId: string | null | undefined): { text: string; isOnline: boolean } => {
    const L = chatText(settingsManager.prefs.lang);
    if (!peerId) return { text: '', isOnline: false };
    const rec = presenceMap.get(peerId);
    if (rec?.hide_online_status) {
      return { text: L.statusRecently, isOnline: false };
    }
    if (isUserOnline(peerId)) {
      return { text: L.statusOnline, isOnline: true };
    }
    if (!rec?.last_seen_at) {
      return { text: '', isOnline: false };
    }
    const d = new Date(rec.last_seen_at);
    if (!Number.isFinite(d.getTime())) return { text: '', isOnline: false };
    const diffMs = Date.now() - d.getTime();
    const diffMin = Math.floor(diffMs / 60_000);
    if (diffMin < 2) return { text: L.statusJustNow, isOnline: false };
    if (diffMin < 60 && settingsManager.prefs.lang === 'ru') {
      return { text: `был(а) ${diffMin} мин. назад`, isOnline: false };
    }
    const tStr = d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const now = new Date();
    if (d.toDateString() === now.toDateString()) {
      return { text: settingsManager.prefs.lang === 'ru' ? `был(а) сегодня в ${tStr}` : `${tStr}`, isOnline: false };
    }
    const yest = new Date(now);
    yest.setDate(yest.getDate() - 1);
    if (d.toDateString() === yest.toDateString()) {
      return { text: settingsManager.prefs.lang === 'ru' ? `был(а) вчера в ${tStr}` : `${tStr}`, isOnline: false };
    }
    const dStr = d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
    return { text: settingsManager.prefs.lang === 'ru' ? `был(а) ${dStr} в ${tStr}` : `${dStr}, ${tStr}`, isOnline: false };
  };

  const renderConvSubHtml = (room: ChatRoom): string => {
    const L = chatText(settingsManager.prefs.lang);
    if (typingNames.length > 0) {
      return `<span class="chat-typing-live">${esc(typingNames.slice(0, 2).join(', '))} ${esc(L.typingSuffix)}</span>`;
    }
    if (room.kind === 'group' || room.kind === 'peer_group') {
      return '';
    }
    if (room.kind === 'direct' && room.peer_id && room.peer_id !== opts.userId) {
      const st = formatLastSeenStatus(room.peer_id);
      if (st.text) {
        return `<span class="${st.isOnline ? 'chat-status-online' : 'chat-status-lastseen'}">${esc(st.text)}</span>`;
      }
      if (room.peer_role === 'admin' || room.peer_role === 'teacher') {
        return '';
      }
    }
    return esc(room.subtitle);
  };

  const syncPresenceInDom = () => {
    overlay.querySelectorAll<HTMLElement>('[data-presence-uid]').forEach((dot) => {
      const uid = dot.dataset.presenceUid || '';
      const rec = presenceMap.get(uid);
      const show = Boolean(uid && uid !== opts.userId && !rec?.hide_online_status && isUserOnline(uid));
      dot.classList.toggle('online', show);
    });
    const subEl = overlay.querySelector<HTMLElement>('#chat-conv-sub');
    const room = getActiveRoom();
    if (subEl && room) {
      subEl.innerHTML = renderConvSubHtml(room);
    }
  };

  const ensurePresenceForUsers = async (ids: Array<string | null | undefined>) => {
    if (!isBrowserOnline()) return;
    const clean = [...new Set(ids.filter((x): x is string => Boolean(x)))];
    if (clean.length === 0) return;
    try {
      const rows = await fetchUsersPresence(clean);
      if (closed) return;
      for (const row of rows) {
        presenceMap.set(row.user_id, {
          last_seen_at: row.last_seen_at,
          hide_online_status: row.hide_online_status
        });
      }
      syncPresenceInDom();
    } catch {
      // ignore offline/transient errors
    }
  };
  let deleteTargetMsg: ChatMessage | null = null;
  let multiSelectMode = false;
  let multiSelectedIds = new Set<string>();
  let bulkDeleteConfirmOpen = false;
  let clearChatConfirmOpen = false;
  let autoDeleteSheetOpen = false;
  let autoDeleteWheelIdx = 10; // default 1 month
  let autoDeleteSaving = false;
  let currentRoomAutoDeleteDays: number | null = null;
  let expandedReactions = false;
  const avatarCache = new Map<string, string>();
  const avatarRequested = new Set<string>();
  let avatarUploading = false;

  const ensureAvatars = async (ids: Array<string | null | undefined>) => {
    const missing = [...new Set(ids.filter((x): x is string => Boolean(x) && !avatarRequested.has(x!)))];
    if (!missing.length) return;
    missing.forEach((id) => avatarRequested.add(id));
    try {
      const map = await fetchProfileAvatars(missing);
      if (closed) return;
      let changed = false;
      for (const [uid, url] of Object.entries(map)) {
        if (avatarCache.get(uid) !== url) {
          avatarCache.set(uid, url);
          changed = true;
        }
      }
      if (changed) render();
    } catch {
      // ignore
    }
  };

  const avatarHtml = (userId: string | null | undefined, fallbackText: string): string => {
    const url = userId ? avatarCache.get(userId) : undefined;
    if (url) {
      return `<img src="${esc(url)}" class="chat-avatar-img" alt="" />`;
    }
    return esc(fallbackText);
  };
  let voiceSession: VoiceRecorderSession | null = null;
  let isRecordingVoice = false;
  let recordingSec = 0;
  let activeAudio: HTMLAudioElement | null = null;
  let playingMsgId: string | null = null;
  let isVoicePlaying = false;
  let playingProgress = 0;
  let playingCurrentSec = 0;
  let playbackSpeed: 1 | 1.5 | 2 = 1;
  let draftText = '';
  let errorBanner: string | null = null;
  let typingNames: string[] = [];
  let typingHandle: TypingHandle | null = null;
  let showScrollDownBtn = false;
  let stickToBottom = false;
  let lastMarkedKey = '';
  let lastMessagesSignature = '';
  let closed = false;

  const isDesktop = () => window.innerWidth >= 768;

  const notifyUnread = () => {
    const total = rooms.reduce((acc, r) => acc + (r.unread_count || 0), 0);
    opts.onUnreadChanged(total);
  };

  const getActiveRoom = (): ChatRoom | null =>
    rooms.find((r) => r.room_id === activeRoomId) ?? null;

  const teardownTyping = () => {
    if (typingHandle) {
      typingHandle.destroy();
      typingHandle = null;
    }
    typingNames = [];
  };

  const setupTypingForRoom = (roomId: string) => {
    teardownTyping();
    typingHandle = createTypingBroadcaster(
      roomId,
      opts.userId,
      opts.userName || 'Участник',
      (names) => {
        if (closed || activeRoomId !== roomId) return;
        typingNames = names;
        const subEl = overlay.querySelector<HTMLElement>('#chat-conv-sub');
        const room = getActiveRoom();
        if (subEl && room) {
          subEl.innerHTML = renderConvSubHtml(room);
        }
      }
    );
  };

  const updateScrollDownButton = () => {
    const feed = overlay.querySelector<HTMLElement>('#chat-feed');
    const btn = overlay.querySelector<HTMLElement>('#chat-scroll-down-btn');
    if (!feed) return;
    const dist = feed.scrollHeight - feed.scrollTop - feed.clientHeight;
    if (dist < 40) {
      stickToBottom = true;
    } else if (dist > 140) {
      stickToBottom = false;
    }
    showScrollDownBtn = dist > 150;
    btn?.classList.toggle('visible', showScrollDownBtn);
  };

  const scrollMessagesToBottom = (force = false, smooth = false) => {
    const feed = overlay.querySelector<HTMLElement>('#chat-feed');
    if (!feed) return;
    const distFromBottom = feed.scrollHeight - feed.scrollTop - feed.clientHeight;
    if (force || stickToBottom || distFromBottom < 150) {
      if (force) stickToBottom = true;
      if (smooth) {
        feed.scrollTo({ top: feed.scrollHeight, behavior: 'smooth' });
      } else {
        feed.scrollTop = feed.scrollHeight;
      }
      showScrollDownBtn = false;
      overlay.querySelector<HTMLElement>('#chat-scroll-down-btn')?.classList.remove('visible');
    }
  };

  const jumpToMessage = (msgId: string) => {
    const target = overlay.querySelector<HTMLElement>(`[data-msg-wrap="${msgId}"]`);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.classList.remove('chat-jump-flash');
    void target.offsetWidth;
    target.classList.add('chat-jump-flash');
    window.setTimeout(() => target.classList.remove('chat-jump-flash'), 1600);
  };

  const isOfflineErr = (err: unknown): boolean => {
    if (!isBrowserOnline()) return true;
    const msg = String((err as Error)?.message || err || '').toLowerCase();
    return msg.includes('load failed') || msg.includes('failed to fetch') || msg.includes('networkerror');
  };

  let offlineToastTimer: number | null = null;
  const dismissChatOfflineToast = () => {
    if (offlineToastTimer !== null) {
      window.clearTimeout(offlineToastTimer);
      offlineToastTimer = null;
    }
    overlay.querySelector('#chat-offline-toast')?.remove();
  };

  const showOfflineNotice = (kind: 'call' | 'send' | 'action') => {
    dismissChatOfflineToast();
    const L = chatText(settingsManager.prefs.lang);
    const body =
      kind === 'call' ? L.offlineCallMsg : kind === 'send' ? L.offlineSendMsg : L.offlineActionMsg;
    const toast = document.createElement('div');
    toast.id = 'chat-offline-toast';
    toast.className = 'chat-offline-toast';
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
      <span class="chat-offline-toast-dot" aria-hidden="true"></span>
      <div class="chat-offline-toast-copy">
        <strong>${esc(L.offlineTitle)}</strong>
        <span>${esc(body)}</span>
      </div>
    `;
    toast.addEventListener('click', dismissChatOfflineToast);
    overlay.appendChild(toast);
    offlineToastTimer = window.setTimeout(dismissChatOfflineToast, 3200);
  };

  const loadRooms = async (silent = false) => {
    if (!isBrowserOnline()) {
      loadingRooms = false;
      errorBanner = null;
      if (!silent) render();
      return;
    }
    if (!silent) {
      loadingRooms = true;
      render();
    }
    try {
      const [fetchedRooms, canCreate] = await Promise.all([
        fetchMyChatRooms(),
        silent ? Promise.resolve(canCreatePeerGroup) : fetchCanCreateFemalePeerGroup()
      ]);
      if (closed) return;
      rooms = fetchedRooms;
      canCreatePeerGroup = canCreate;
      loadingRooms = false;
      errorBanner = null;
      if (!activeRoomId && opts.initialRoomId && rooms.some((r) => r.room_id === opts.initialRoomId)) {
        activeRoomId = opts.initialRoomId;
        setupTypingForRoom(activeRoomId);
        void loadMessages(activeRoomId, false, true);
      } else if (!activeRoomId && isDesktop() && rooms.length > 0) {
        activeRoomId = rooms[0].room_id;
        setupTypingForRoom(activeRoomId);
        void loadMessages(activeRoomId, false, true);
      }
      notifyUnread();
      render();
      void ensureAvatars([opts.userId, ...rooms.map((r) => r.peer_id)]);
      void ensurePresenceForUsers(rooms.filter((r) => r.kind === 'direct').map((r) => r.peer_id));
    } catch (err) {
      if (closed) return;
      loadingRooms = false;
      errorBanner = isOfflineErr(err) ? null : (err as Error).message;
      render();
    }
  };

  const loadMessages = async (roomId: string, silent = false, forceScroll = false) => {
    if (!isBrowserOnline()) {
      loadingMessages = false;
      errorBanner = null;
      if (!silent) render();
      return;
    }
    if (!silent) {
      loadingMessages = true;
      render();
    }
    try {
      const prevFeed = overlay.querySelector<HTMLElement>('#chat-feed');
      const wasNearBottom =
        !prevFeed || prevFeed.scrollHeight - prevFeed.scrollTop - prevFeed.clientHeight < 150;

      const rows = await fetchChatMessages(roomId, 120);
      if (closed || activeRoomId !== roomId) return;

      const sig = JSON.stringify(
        rows.map((r) => [r.id, r.body, r.edited_at, r.is_read, r.reactions, r.attachment_url, r.voice_url, r.media_expired])
      );
      const changed = !silent || sig !== lastMessagesSignature;
      lastMessagesSignature = sig;
      messages = rows;
      void ensureAvatars(rows.map((m) => m.sender_id));
      loadingMessages = false;

      // Only mark read once per newest incoming message (prevents Realtime ping-pong loop!)
      const lastIncoming = [...rows].reverse().find((m) => m.sender_id !== opts.userId);
      const markKey = `${roomId}:${lastIncoming?.id ?? 'empty'}`;
      const curRoom = rooms.find((r) => r.room_id === roomId);
      const hadUnread = Boolean(curRoom && curRoom.unread_count > 0);
      if (hadUnread && curRoom) {
        curRoom.unread_count = 0;
        notifyUnread();
      }
      if (hadUnread || markKey !== lastMarkedKey) {
        lastMarkedKey = markKey;
        void markChatRoomRead(roomId);
      }

      if (changed) {
        if (forceScroll || wasNearBottom) {
          stickToBottom = true;
        }
        render();
        if (forceScroll || wasNearBottom) {
          requestAnimationFrame(() => {
            if (!closed && stickToBottom) scrollMessagesToBottom(true, false);
            requestAnimationFrame(() => {
              if (!closed && stickToBottom) scrollMessagesToBottom(true, false);
            });
          });
          window.setTimeout(() => {
            if (!closed && stickToBottom) scrollMessagesToBottom(true, false);
          }, 160);
          window.setTimeout(() => {
            if (!closed && stickToBottom) scrollMessagesToBottom(true, false);
          }, 420);
        }
      }
    } catch (err) {
      if (closed) return;
      loadingMessages = false;
      errorBanner = isOfflineErr(err) ? null : (err as Error).message;
      render();
    }
  };

  const stopVoicePlayback = () => {
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.src = '';
      } catch {
        // ignore
      }
      activeAudio = null;
    }
    playingMsgId = null;
    isVoicePlaying = false;
    playingProgress = 0;
    playingCurrentSec = 0;
  };

  const cancelVoiceRecording = () => {
    if (voiceSession) {
      voiceSession.cancel();
      voiceSession = null;
    }
    isRecordingVoice = false;
    recordingSec = 0;
  };

  const finishAndSendVoice = async (rec: RecordedVoice) => {
    const room = getActiveRoom();
    voiceSession = null;
    isRecordingVoice = false;
    recordingSec = 0;
    if (!isBrowserOnline()) {
      render();
      showOfflineNotice('send');
      return;
    }
    if (!room || !rec.blob || rec.blob.size < 200) {
      render();
      return;
    }
    if (soundMsgOn) ensureSendAudioCtx();
    sending = true;
    errorBanner = null;
    render();
    try {
      const voiceUrl = await uploadChatVoice(opts.userId, room.room_id, rec.blob, rec.mimeType, rec.ext);
      await sendChatMessage(room.room_id, '', replyTo?.id ?? null, null, voiceUrl, rec.durationSec);
      playOutgoingWhoosh(soundMsgOn);
      replyTo = null;
      sending = false;
      await Promise.all([loadMessages(room.room_id, true, true), loadRooms(true)]);
    } catch (err) {
      sending = false;
      if (isOfflineErr(err)) {
        errorBanner = null;
        render();
        showOfflineNotice('send');
      } else {
        errorBanner = (err as Error).message;
        render();
      }
    }
  };

  const syncVoiceUiInDom = () => {
    overlay.querySelectorAll<HTMLElement>('[data-voice-toggle]').forEach((btn) => {
      const mid = btn.dataset.voiceToggle || '';
      const active = playingMsgId === mid && isVoicePlaying;
      btn.classList.toggle('playing', active);
      btn.setAttribute('aria-label', active ? 'Пауза' : 'Воспроизвести');
      btn.innerHTML = active ? ICON_VOICE_PAUSE : ICON_VOICE_PLAY;
    });
    overlay.querySelectorAll<HTMLElement>('[data-voice-fill]').forEach((fillEl) => {
      const mid = fillEl.dataset.voiceFill || '';
      fillEl.style.width = `${playingMsgId === mid ? playingProgress : 0}%`;
    });
    overlay.querySelectorAll<HTMLElement>('[data-voice-time]').forEach((timeEl) => {
      const mid = timeEl.dataset.voiceTime || '';
      const m = messages.find((x) => x.id === mid);
      const shown =
        playingMsgId === mid && playingCurrentSec > 0
          ? formatVoiceDuration(playingCurrentSec)
          : formatVoiceDuration(m?.voice_duration_sec ?? 0);
      timeEl.textContent = shown;
    });
    overlay.querySelectorAll<HTMLElement>('[data-voice-speed]').forEach((spBtn) => {
      spBtn.textContent = `${playbackSpeed}×`;
    });
  };

  const toggleVoicePlay = (msg: ChatMessage) => {
    if (!msg.voice_url) return;
    if (playingMsgId === msg.id && activeAudio) {
      if (!isVoicePlaying || activeAudio.paused) {
        activeAudio.playbackRate = playbackSpeed;
        isVoicePlaying = true;
        syncVoiceUiInDom();
        void activeAudio.play().catch(() => {
          if (closed) return;
          isVoicePlaying = false;
          syncVoiceUiInDom();
        });
      } else {
        activeAudio.pause();
        isVoicePlaying = false;
        syncVoiceUiInDom();
      }
      return;
    }
    stopVoicePlayback();
    const audio = new Audio(msg.voice_url);
    audio.playbackRate = playbackSpeed;
    activeAudio = audio;
    playingMsgId = msg.id;
    isVoicePlaying = true;
    playingProgress = 0;
    playingCurrentSec = 0;
    syncVoiceUiInDom();

    audio.addEventListener('timeupdate', () => {
      if (activeAudio !== audio || closed) return;
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : msg.voice_duration_sec || 1;
      playingCurrentSec = Math.floor(audio.currentTime);
      playingProgress = Math.min(100, (audio.currentTime / dur) * 100);
      const fillEl = overlay.querySelector<HTMLElement>(`[data-voice-fill="${msg.id}"]`);
      const timeEl = overlay.querySelector<HTMLElement>(`[data-voice-time="${msg.id}"]`);
      if (fillEl) fillEl.style.width = `${playingProgress}%`;
      if (timeEl) timeEl.textContent = formatVoiceDuration(playingCurrentSec);
    });
    audio.addEventListener('ended', () => {
      if (activeAudio !== audio || closed) return;
      stopVoicePlayback();
      syncVoiceUiInDom();
    });
    audio.addEventListener('error', () => {
      if (activeAudio !== audio || closed) return;
      stopVoicePlayback();
      errorBanner = 'Не удалось воспроизвести голосовое сообщение.';
      render();
    });
    audio.play().catch(() => {
      stopVoicePlayback();
      syncVoiceUiInDom();
    });
  };

  const clearPendingPhoto = () => {
    if (pendingPhotoPreview) {
      URL.revokeObjectURL(pendingPhotoPreview);
      pendingPhotoPreview = null;
    }
    pendingPhotoFile = null;
  };

  const formatReadAtLabel = (iso: string): string => {
    const d = new Date(iso);
    if (!Number.isFinite(d.getTime())) return '';
    const now = new Date();
    const tStr = d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    if (d.toDateString() === now.toDateString()) return `сегодня, ${tStr}`;
    const yest = new Date(now);
    yest.setDate(yest.getDate() - 1);
    if (d.toDateString() === yest.toDateString()) return `вчера, ${tStr}`;
    const dStr = d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
    return `${dStr}, ${tStr}`;
  };

  const formatViewsLabel = (n: number, lang: AppLang): string => {
    if (lang !== 'ru') return `${n} · ${chatText(lang).viewedByTitle}`;
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} просмотр`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} просмотра`;
    return `${n} просмотров`;
  };

  const openContextMenuFor = (mid: string) => {
    selectedMsgId = mid;
    expandedReactions = false;
    ctxReceiptsExpanded = false;
    const sm = messages.find((x) => x.id === mid);
    const shouldFetchReceipts = Boolean(
      sm && sm.sender_id === opts.userId && !isCallLogMessage(sm.body) && isBrowserOnline()
    );
    if (shouldFetchReceipts && sm) {
      if (ctxReceiptsMsgId !== mid) {
        ctxReceiptsMsgId = mid;
        ctxReceipts = null;
      }
      ctxReceiptsLoading = true;
      render();
      void fetchMessageReadReceipts(mid)
        .then((rows) => {
          if (closed || selectedMsgId !== mid) return;
          ctxReceipts = rows;
          ctxReceiptsLoading = false;
          for (const r of rows) {
            if (r.avatar_url) avatarCache.set(r.user_id, r.avatar_url);
          }
          render();
        })
        .catch(() => {
          if (closed || selectedMsgId !== mid) return;
          ctxReceiptsLoading = false;
          render();
        });
    } else {
      ctxReceiptsMsgId = null;
      ctxReceipts = null;
      ctxReceiptsLoading = false;
      render();
    }
  };

  const savePhotoToDevice = async (url: string) => {
    if (!url) return;
    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error('fetch failed');
      const blob = await resp.blob();
      const ext = blob.type.includes('png') ? 'png' : blob.type.includes('webp') ? 'webp' : 'jpg';
      const fileName = `arabic-room-photo-${Date.now()}.${ext}`;
      const file = new File([blob], fileName, { type: blob.type || 'image/jpeg' });
      const nav = navigator as Navigator & {
        canShare?: (data: { files?: File[] }) => boolean;
        share?: (data: { files?: File[]; title?: string }) => Promise<void>;
      };
      if (nav.canShare && nav.share && nav.canShare({ files: [file] })) {
        await nav.share({ files: [file], title: 'Фото' });
        return;
      }
      const objUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = objUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(objUrl), 4000);
    } catch {
      window.open(url, '_blank', 'noopener');
    }
  };

  const selectRoom = async (roomId: string) => {
    cancelVoiceRecording();
    stopVoicePlayback();
    activeRoomId = roomId;
    stickToBottom = true;
    lastMessagesSignature = '';
    showContacts = false;
    showMembers = false;
    selectedMsgId = null;
    multiSelectMode = false;
    multiSelectedIds.clear();
    bulkDeleteConfirmOpen = false;
    clearChatConfirmOpen = false;
    autoDeleteSheetOpen = false;
    currentRoomAutoDeleteDays = null;
    expandedReactions = false;
    replyTo = null;
    editingMsg = null;
    trayOpen = false;
    phraseGenderOverride = null;
    clearPendingPhoto();
    errorBanner = null;
    setupTypingForRoom(roomId);
    void fetchRoomAutoDeleteDays(roomId).then((d) => {
      if (!closed && activeRoomId === roomId) {
        currentRoomAutoDeleteDays = d;
      }
    });
    await loadMessages(roomId, false, true);
  };

  const openContactsPicker = async () => {
    showContacts = true;
    searchQuery = '';
    render();
    if (!isBrowserOnline()) return;
    try {
      contacts = await fetchChatContacts();
      void ensureAvatars(contacts.map((c) => c.user_id));
      void ensurePresenceForUsers(contacts.map((c) => c.user_id));
      if (!closed) render();
    } catch (err) {
      errorBanner = isOfflineErr(err) ? null : (err as Error).message;
      if (!closed) render();
    }
  };

  const openMembersDrawer = async () => {
    const room = getActiveRoom();
    if (!room || (room.kind !== 'group' && room.kind !== 'peer_group')) return;
    if (!isBrowserOnline()) {
      showOfflineNotice('action');
      return;
    }
    showMembers = true;
    loadingMembers = true;
    render();
    try {
      members = await fetchChatRoomMembers(room.room_id);
      loadingMembers = false;
      if (!closed) render();
    } catch (err) {
      loadingMembers = false;
      errorBanner = isOfflineErr(err) ? null : (err as Error).message;
      if (!closed) render();
    }
  };

  const openCreatePeerGroupModal = async () => {
    if (!isBrowserOnline()) {
      showOfflineNotice('action');
      return;
    }
    showCreatePeerModal = true;
    showAddMembersModal = false;
    newPeerGroupTitle = '';
    selectedCandidateIds = new Set<string>();
    loadingCandidates = true;
    errorBanner = null;
    render();
    try {
      peerCandidates = await fetchFemalePeerCandidates(null);
      loadingCandidates = false;
      if (!closed) render();
    } catch (err) {
      loadingCandidates = false;
      errorBanner = isOfflineErr(err) ? null : (err as Error).message;
      if (!closed) render();
    }
  };

  const openAddPeerMembersModal = async () => {
    const room = getActiveRoom();
    if (!room || room.kind !== 'peer_group') return;
    if (!isBrowserOnline()) {
      showOfflineNotice('action');
      return;
    }
    showAddMembersModal = true;
    showCreatePeerModal = false;
    selectedCandidateIds = new Set<string>();
    loadingCandidates = true;
    errorBanner = null;
    render();
    try {
      peerCandidates = await fetchFemalePeerCandidates(room.room_id);
      loadingCandidates = false;
      if (!closed) render();
    } catch (err) {
      loadingCandidates = false;
      errorBanner = isOfflineErr(err) ? null : (err as Error).message;
      if (!closed) render();
    }
  };

  const handleSend = async (overrideText?: string) => {
    const room = getActiveRoom();
    if (!room || sending) return;
    const text = (overrideText ?? draftText).trim();
    const photoToUpload = overrideText ? null : pendingPhotoFile;
    if (!text && !photoToUpload) return;

    if (!isBrowserOnline()) {
      showOfflineNotice('send');
      return;
    }

    if (soundMsgOn && !(editingMsg && !overrideText)) {
      ensureSendAudioCtx();
    }
    sending = true;
    errorBanner = null;
    render();

    try {
      if (editingMsg && !overrideText) {
        await editChatMessage(editingMsg.id, text);
        editingMsg = null;
      } else {
        let uploadedUrl: string | null = null;
        if (photoToUpload) {
          uploadedUrl = await uploadChatPhoto(opts.userId, room.room_id, photoToUpload);
        }
        await sendChatMessage(room.room_id, text, overrideText ? null : replyTo?.id ?? null, uploadedUrl);
        playOutgoingWhoosh(soundMsgOn);
        replyTo = null;
        if (!overrideText) clearPendingPhoto();
      }
      if (!overrideText) draftText = '';
      trayOpen = false;
      sending = false;
      await Promise.all([loadMessages(room.room_id, true, true), loadRooms(true)]);
    } catch (err) {
      sending = false;
      if (isOfflineErr(err)) {
        errorBanner = null;
        render();
        showOfflineNotice('send');
      } else {
        errorBanner = (err as Error).message;
        render();
      }
    }
  };

  const renderSidebar = (): string => {
    const L = chatText(settingsManager.prefs.lang);
    const q = searchQuery.trim().toLowerCase();

    const unreadTotalRooms = rooms.filter((r) => r.unread_count > 0).length;

    const filteredRooms = rooms.filter((r) => {
      if (roomFilter === 'group' && r.kind !== 'group' && r.kind !== 'peer_group') return false;
      if (roomFilter === 'direct' && r.kind !== 'direct') return false;
      if (roomFilter === 'unread' && r.unread_count <= 0) return false;
      if (q) {
        const hay = `${r.title} ${r.subtitle} ${r.last_message_preview || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const filteredContacts = contacts.filter((c) => {
      if (!q) return true;
      return `${c.full_name} ${c.group_name}`.toLowerCase().includes(q);
    });

    const renderRoomItem = (r: ChatRoom): string => {
      const isActive = r.room_id === activeRoomId;
      const isTeacherPeer = r.peer_role === 'teacher' || r.peer_role === 'admin';
      const isAnyGroup = r.kind === 'group' || r.kind === 'peer_group';
      const avatarText =
        r.kind === 'peer_group'
          ? r.subtitle?.toLowerCase().includes('муж')
            ? '🤝'
            : '🌸'
          : r.kind === 'group'
          ? '👥'
          : initials(r.title);
      const tone = avatarToneFor(r.peer_id || r.room_id);
      const avatarStyle =
        isAnyGroup || isTeacherPeer
          ? ''
          : `background:${tone.bg};color:${tone.fg};border-color:transparent`;
      const avatarContent = isAnyGroup ? esc(avatarText) : avatarHtml(r.peer_id, avatarText);
      const hasPhoto = !isAnyGroup && Boolean(r.peer_id && avatarCache.has(r.peer_id));
      const peerOnline =
        r.kind === 'direct' &&
        Boolean(r.peer_id && r.peer_id !== opts.userId && !presenceMap.get(r.peer_id)?.hide_online_status && isUserOnline(r.peer_id));
      return `
        <button type="button" class="chat-room-item ${isActive ? 'active' : ''}" data-open-room="${r.room_id}">
          <div class="chat-avatar-wrap">
            <div class="chat-avatar ${isAnyGroup ? 'is-group' : isTeacherPeer ? 'is-teacher' : ''} ${hasPhoto ? 'has-photo' : ''}" style="${avatarStyle}">
              ${avatarContent}
            </div>
            ${
              r.kind === 'direct' && r.peer_id && r.peer_id !== opts.userId
                ? `<span class="tg-online-dot ${peerOnline ? 'online' : ''}" data-presence-uid="${esc(r.peer_id)}" aria-hidden="true"></span>`
                : ''
            }
          </div>
          <div class="chat-room-meta">
            <div class="chat-room-top">
              <span class="chat-room-title">
                ${esc(r.title)}
                ${
                  r.kind === 'direct' && isTeacherPeer
                    ? `<span class="chat-role-pill">${esc(r.peer_role === 'admin' ? L.adminBadge : L.teacherBadge)}</span>`
                    : ''
                }
              </span>
              <span class="chat-room-time">${esc(formatShortTime(r.last_message_at))}</span>
            </div>
            <div class="chat-room-bottom">
              <span class="chat-room-preview">${esc(r.last_message_preview || r.subtitle)}</span>
              ${r.unread_count > 0 ? `<span class="chat-unread-pill">${r.unread_count > 99 ? '99+' : r.unread_count}</span>` : ''}
            </div>
          </div>
        </button>
      `;
    };

    const groupRooms = filteredRooms.filter((r) => r.kind === 'group');
    const peerRooms = filteredRooms.filter((r) => r.kind === 'peer_group');
    const directRooms = filteredRooms.filter((r) => r.kind === 'direct');
    const totalUnreadAll = rooms.reduce((acc, r) => acc + (r.unread_count || 0), 0);

    const curTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const curPalette = settingsManager.prefs.color || 'emerald';
    const curLangObj = APP_LANGUAGES.find((x) => x.code === settingsManager.prefs.lang) || APP_LANGUAGES[0];
    const isContactsTab = standaloneTab === 'contacts' || showContacts;
    const isCallsTab = standaloneTab === 'calls';
    const isSettingsTab = standaloneTab === 'settings';
    const settingsSubTitle =
      settingsSubPage === 'profile'
        ? L.myProfile
        : settingsSubPage === 'notifications'
        ? L.notifAndSounds
        : settingsSubPage === 'appearance'
        ? L.appearance
        : settingsSubPage === 'language'
        ? L.language
        : settingsSubPage === 'data'
        ? L.dataAndStorage
        : settingsSubPage === 'privacy'
        ? L.privacy
        : profileNameDraft || opts.userName || L.dockSettings;
    const headerTitle = isSettingsTab
      ? settingsSubTitle
      : isContactsTab
      ? L.dockContacts
      : isCallsTab
      ? L.dockCalls
      : L.dockChats;
    const filteredCallHistory =
      callsFilter === 'missed'
        ? callHistory.filter((c) => c.direction === 'incoming' && c.status === 'missed')
        : callHistory;

    const formatCallMeta = (c: CallHistoryItem): string => {
      if (c.status === 'missed') {
        return c.direction === 'outgoing' ? L.callCancelled : L.callMissed;
      }
      if (c.status === 'declined') return L.callDeclined;
      const dir = c.direction === 'outgoing' ? L.callOutgoing : L.callIncoming;
      if (c.duration_sec > 0) {
        const mins = Math.max(1, Math.round(c.duration_sec / 60));
        return `${dir} (${mins} мин.)`;
      }
      return dir;
    };

    return `
      <aside class="chat-sidebar tg-standalone-sidebar ${activeRoomId ? 'mobile-hidden' : ''}">
        <div class="chat-topbar tg-list-topbar">
          <div style="min-width:44px;display:flex;align-items:center">
            ${
              isCallsTab
                ? callsEditMode
                  ? `<button type="button" class="tg-calls-done-btn" id="tg-calls-done-btn" title="Готово" aria-label="Готово">
                       <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                     </button>`
                  : `<button type="button" class="tg-header-pill-btn" id="tg-calls-edit-btn">${esc(L.callsEdit)}</button>`
                : isSettingsTab || isContactsTab
                ? `<button type="button" class="chat-icon-btn" id="chat-subtab-back" title="${esc(L.back)}" aria-label="${esc(L.back)}"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>`
                : canCreatePeerGroup
                ? `<button type="button" class="tg-header-pill-btn" id="chat-create-peer-btn" title="${esc(L.createPeerGroupTitle)}">${esc(L.createGroupShort)}</button>`
                : ''
            }
          </div>
          ${
            isCallsTab
              ? `<div class="tg-calls-segment" role="tablist">
                   <button type="button" class="tg-calls-seg-btn ${callsFilter === 'all' ? 'active' : ''}" data-calls-filter="all">${esc(L.callsAll)}</button>
                   <button type="button" class="tg-calls-seg-btn ${callsFilter === 'missed' ? 'active' : ''}" data-calls-filter="missed">${esc(L.callsMissed)}</button>
                 </div>`
              : `<h2 class="tg-list-title">${esc(headerTitle)}</h2>`
          }
          <div style="min-width:44px;display:flex;align-items:center;justify-content:flex-end;gap:6px">
            ${
              isCallsTab
                ? callsEditMode
                  ? `<button type="button" class="tg-header-pill-btn" id="tg-calls-clear-all-btn" ${callHistory.length === 0 ? 'disabled' : ''}>${esc(L.callsDeleteAll)}</button>`
                  : `<button type="button" class="tg-compose-fab" id="chat-new-call-fab" title="${esc(L.newCall)}" aria-label="${esc(L.newCall)}">${ICON_NEW_CALL}</button>`
                : !isSettingsTab
                ? `<button type="button" class="tg-compose-fab" id="chat-new-dm-btn" title="${esc(L.newDirectBtn)}" aria-label="${esc(L.newDirectBtn)}">${ICON_COMPOSE}</button>`
                : ''
            }
            ${
              opts.standalone || (isCallsTab && callsEditMode)
                ? ''
                : `<button type="button" class="chat-close-pill chat-close-mobile-only" id="chat-close-sidebar" title="${esc(L.close)}" aria-label="${esc(L.close)}">${esc(L.close)}</button>`
            }
          </div>
        </div>

        ${
          !isSettingsTab && !isCallsTab
            ? `<div class="chat-search-wrap tg-search-wrap">
                 <input
                   type="search"
                   id="chat-search-input"
                   class="chat-search-input tg-search-pill"
                   value="${esc(searchQuery)}"
                   placeholder="🔍 ${esc(L.searchShort)}"
                   autocomplete="off"
                 />
               </div>`
            : ''
        }

        ${
          !isContactsTab && !isSettingsTab && !isCallsTab
            ? `<div class="tg-folder-track-wrap">
                 <div class="tg-folder-track" role="tablist">
                   <button type="button" class="tg-folder-pill ${roomFilter === 'all' ? 'active' : ''}" data-chat-filter="all">
                     ${esc(L.tabAll)}
                   </button>
                   <button type="button" class="tg-folder-pill ${roomFilter === 'group' ? 'active' : ''}" data-chat-filter="group">
                     ${esc(L.tabGroups)}
                   </button>
                   <button type="button" class="tg-folder-pill ${roomFilter === 'direct' ? 'active' : ''}" data-chat-filter="direct">
                     ${esc(L.tabDirect)}
                   </button>
                   <button type="button" class="tg-folder-pill ${roomFilter === 'unread' ? 'active' : ''}" data-chat-filter="unread">
                     ${esc(L.tabUnread)}${unreadTotalRooms > 0 ? ` <span class="tg-tab-badge">${unreadTotalRooms}</span>` : ''}
                   </button>
                 </div>
               </div>`
            : ''
        }

        ${!isBrowserOnline() ? `<div class="chat-offline-bar"><span class="chat-offline-dot" aria-hidden="true"></span><span>${esc(L.offlineBanner)}</span></div>` : ''}
        ${errorBanner && !activeRoomId ? `<div class="chat-error-bar">${esc(errorBanner)}</div>` : ''}

        <div class="chat-sidebar-scroll tg-standalone-scroll">
          ${
            isSettingsTab
              ? settingsSubPage === 'root'
                ? `<div class="tg-settings-pane tg-settings-hub">
                     <div class="tg-menu-group">
                       <button type="button" class="tg-menu-row" data-settings-sub="profile">
                         <span class="tg-menu-ic ic-red">👤</span>
                         <span class="tg-menu-text">
                           <strong>${esc(L.myProfile)}</strong>
                           ${opts.userEmail ? `<small>${esc(opts.userEmail)}</small>` : ''}
                         </span>
                         <span class="tg-menu-chev">›</span>
                       </button>
                     </div>

                     <div class="tg-menu-group">
                       <button type="button" class="tg-menu-row" id="chat-open-saved-btn">
                         <span class="tg-menu-ic ic-blue">🔖</span>
                         <span class="tg-menu-text"><strong>${esc(L.savedMessages)}</strong></span>
                         <span class="tg-menu-chev">›</span>
                       </button>
                       <button type="button" class="tg-menu-row" id="chat-goto-calls-btn">
                         <span class="tg-menu-ic ic-green">📞</span>
                         <span class="tg-menu-text"><strong>${esc(L.recentCalls)}</strong></span>
                         <span class="tg-menu-chev">›</span>
                       </button>
                     </div>

                     <div class="tg-menu-group">
                       <button type="button" class="tg-menu-row" data-settings-sub="notifications">
                         <span class="tg-menu-ic ic-red">🔔</span>
                         <span class="tg-menu-text"><strong>${esc(L.notifAndSounds)}</strong></span>
                         <span class="tg-menu-chev">›</span>
                       </button>
                       <button type="button" class="tg-menu-row" data-settings-sub="privacy">
                         <span class="tg-menu-ic ic-gray">🔒</span>
                         <span class="tg-menu-text"><strong>${esc(L.privacy)}</strong></span>
                         <span class="tg-menu-chev">›</span>
                       </button>
                       <button type="button" class="tg-menu-row" data-settings-sub="data">
                         <span class="tg-menu-ic ic-green">💾</span>
                         <span class="tg-menu-text"><strong>${esc(L.dataAndStorage)}</strong></span>
                         <span class="tg-menu-chev">›</span>
                       </button>
                       <button type="button" class="tg-menu-row" data-settings-sub="appearance">
                         <span class="tg-menu-ic ic-cyan">🎨</span>
                         <span class="tg-menu-text"><strong>${esc(L.appearance)}</strong></span>
                         <span class="tg-menu-chev">›</span>
                       </button>
                       <button type="button" class="tg-menu-row" data-settings-sub="language">
                         <span class="tg-menu-ic ic-purple">🌐</span>
                         <span class="tg-menu-text"><strong>${esc(L.language)}</strong></span>
                         <span class="tg-menu-val">${esc(curLangObj.native)}</span>
                         <span class="tg-menu-chev">›</span>
                       </button>
                     </div>

                     ${
                       opts.standalone
                         ? `<div class="tg-menu-group">
                              <button type="button" class="tg-menu-row tg-menu-danger" id="chat-standalone-signout">
                                <span class="tg-menu-text" style="text-align:center"><strong>${esc(L.signOut)}</strong></span>
                              </button>
                            </div>`
                         : ''
                     }
                   </div>`
                : settingsSubPage === 'profile'
                ? (() => {
                    const myAvatarUrl = avatarCache.get(opts.userId);
                    return `<div class="tg-settings-pane">
                     <div class="tg-settings-card" style="text-align:center">
                       <input type="file" id="chat-avatar-file" accept="image/*" hidden />
                       <button type="button" class="tg-profile-avatar-btn" id="chat-avatar-pick-circle" ${avatarUploading ? 'disabled' : ''} title="Выбрать фото профиля" aria-label="Выбрать фото профиля">
                         <div class="chat-avatar tg-avatar-lg ${myAvatarUrl ? 'has-photo' : ''}" style="width:86px;height:86px;font-size:28px;background:var(--brand);color:#fff;border-color:transparent">
                           ${myAvatarUrl ? `<img src="${esc(myAvatarUrl)}" class="chat-avatar-img" alt="" />` : esc(initials(profileNameDraft || opts.userName || 'У'))}
                         </div>
                         <span class="tg-profile-cam-badge" aria-hidden="true">📷</span>
                       </button>
                       <div style="font-size:18px;font-weight:800;margin-top:8px">${esc(profileNameDraft || opts.userName || 'Пользователь')}</div>
                       ${opts.userEmail ? `<div class="small muted" style="margin-top:2px">${esc(opts.userEmail)}</div>` : ''}
                       <div class="row" style="justify-content:center;gap:8px;margin-top:12px">
                         <button type="button" class="btn sm ghost" id="chat-avatar-pick-btn" ${avatarUploading ? 'disabled' : ''}>
                           ${esc(avatarUploading ? L.uploadingPhoto : myAvatarUrl ? L.changePhoto : L.choosePhoto)}
                         </button>
                         ${
                           myAvatarUrl && !avatarUploading
                             ? `<button type="button" class="btn sm ghost" id="chat-avatar-remove-btn" style="color:var(--danger)">${esc(L.removePhoto)}</button>`
                             : ''
                         }
                       </div>
                     </div>

                     <div class="tg-settings-card">
                       <div class="tg-settings-label">${esc(L.yourName)}</div>
                       <div class="row" style="gap:8px">
                         <input type="text" id="chat-profile-name-input" class="chat-search-input" style="flex:1;font-size:16px" value="${esc(profileNameDraft)}" maxlength="80" placeholder="${esc(L.yourName)}" />
                         <button type="button" class="btn sm" id="chat-profile-name-save">${esc(L.save)}</button>
                       </div>
                       ${profileSaveFlash ? `<div class="small" style="color:var(--brand);margin-top:8px;font-weight:700">${esc(profileSaveFlash)}</div>` : ''}
                     </div>
                   </div>`;
                  })()
                : settingsSubPage === 'notifications'
                ? `<div class="tg-settings-pane">
                     <div class="tg-menu-group">
                       <button type="button" class="tg-menu-row" id="chat-toggle-notif-pref">
                         <span class="tg-menu-text">
                           <strong>${esc(L.pushNotifications)}</strong>
                           <small>${esc(L.pushSub)}</small>
                         </span>
                         <span class="tg-switch ${settingsManager.prefs.notificationsOn ? 'on' : ''}"></span>
                       </button>
                       <button type="button" class="tg-menu-row" id="chat-toggle-sound-msg">
                         <span class="tg-menu-text">
                           <strong>${esc(L.msgSound)}</strong>
                           <small>${esc(L.msgSoundSub)}</small>
                         </span>
                         <span class="tg-switch ${soundMsgOn ? 'on' : ''}"></span>
                       </button>
                       <button type="button" class="tg-menu-row" id="chat-toggle-sound-call">
                         <span class="tg-menu-text">
                           <strong>${esc(L.callRingtone)}</strong>
                           <small>${esc(L.callRingtoneSub)}</small>
                         </span>
                         <span class="tg-switch ${soundCallOn ? 'on' : ''}"></span>
                       </button>
                     </div>
                   </div>`
                : settingsSubPage === 'language'
                ? `<div class="tg-settings-pane">
                     <div class="tg-menu-group">
                       ${APP_LANGUAGES.map(
                         (langItem) => `
                           <button type="button" class="tg-menu-row" data-chat-lang="${langItem.code}">
                             <span class="tg-menu-text">
                               <strong>${esc(langItem.native)}</strong>
                               <small>${esc(langItem.label)}</small>
                             </span>
                             ${settingsManager.prefs.lang === langItem.code ? '<span class="tg-menu-check">✓</span>' : ''}
                           </button>
                         `
                       ).join('')}
                     </div>
                   </div>`
                : settingsSubPage === 'data'
                ? `<div class="tg-settings-pane">
                     <div class="tg-settings-card">
                       <div class="tg-settings-label">Автоудаление медиа</div>
                       <p class="small" style="margin:0;line-height:1.5;color:var(--ink-soft)">
                         Фотографии и голосовые сообщения в чате автоматически удаляются через <b>30 дней</b>, чтобы не занимать лишнюю память на телефоне и сервере. Текстовая переписка сохраняется.
                       </p>
                     </div>
                     <div class="tg-settings-card">
                       <div class="tg-settings-label">Кэш приложения</div>
                       <button type="button" class="chat-modal-btn" id="chat-clear-cache-btn">🧹 Очистить кэш и обновить</button>
                       ${cacheClearFlash ? `<div class="small" style="color:var(--brand);margin-top:8px;font-weight:700">${esc(cacheClearFlash)}</div>` : ''}
                     </div>
                   </div>`
                : settingsSubPage === 'privacy'
                ? `<div class="tg-settings-pane">
                     <div class="tg-menu-group" style="margin-bottom:14px">
                       <button type="button" class="tg-menu-row" id="chat-toggle-online-status">
                         <span class="tg-menu-text">
                           <strong>${esc(L.showOnlineStatus)}</strong>
                           <small>${esc(L.showOnlineStatusSub)}</small>
                         </span>
                         <span class="tg-switch ${!isPresenceHidden() ? 'on' : ''}"></span>
                       </button>
                     </div>
                     <div class="tg-settings-card" style="margin-bottom:14px">
                       <div class="tg-settings-label">🚫 ${esc(L.blockedUsersTitle)} (${blockedUsers.length})</div>
                       ${
                         loadingBlockedUsers
                           ? `<p class="small muted" style="margin:6px 0">${esc(L.loading)}</p>`
                           : blockedUsers.length === 0
                           ? `<p class="small muted" style="margin:4px 0">${esc(L.noBlockedUsers)}</p>`
                           : `<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">
                                ${blockedUsers
                                  .map((bu) => {
                                    const tone = avatarToneFor(bu.user_id);
                                    return `
                                      <div class="row" style="justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border)">
                                        <div class="row" style="gap:10px;min-width:0;align-items:center">
                                          <div class="chat-avatar" style="width:34px;height:34px;font-size:12px;background:${tone.bg};color:${tone.fg};border-color:transparent">
                                            ${avatarHtml(bu.user_id, initials(bu.full_name))}
                                          </div>
                                          <strong style="font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(bu.full_name)}</strong>
                                        </div>
                                        <button type="button" class="btn outline sm" data-unblock-uid="${bu.user_id}">${esc(L.unblockUser)}</button>
                                      </div>
                                    `;
                                  })
                                  .join('')}
                              </div>`
                       }
                     </div>
                     <div class="tg-settings-card">
                       <div class="tg-settings-label">Безопасность и приватность</div>
                       <p class="small" style="margin:0 0 8px;line-height:1.5;color:var(--ink-soft)">
                         • <b>Разделение групп:</b> мужские и женские учебные и закрытые чаты строго изолированы на уровне базы данных.
                       </p>
                       <p class="small" style="margin:0 0 8px;line-height:1.5;color:var(--ink-soft)">
                         • <b>Шифрование звонков:</b> все аудио- и видеозвонки защищены TLS и WebRTC DTLS-SRTP на вашем сервере и нигде не записываются.
                       </p>
                       <a href="./privacy.html" target="_blank" rel="noopener" class="small" style="color:var(--brand);text-decoration:underline;font-weight:700">
                         Открыть политику конфиденциальности →
                       </a>
                     </div>
                   </div>`
                : `<div class="tg-settings-pane">
                     <div class="tg-settings-card">
                       <div class="tg-settings-label">${esc(L.themeMode)}</div>
                       <div class="row" style="gap:8px">
                         <button type="button" class="chat-modal-btn ${curTheme === 'light' ? 'active-choice' : ''}" data-chat-theme="light">☀️ ${esc(L.lightTheme)}</button>
                         <button type="button" class="chat-modal-btn ${curTheme === 'dark' ? 'active-choice' : ''}" data-chat-theme="dark">🌙 ${esc(L.darkTheme)}</button>
                       </div>
                     </div>

                     <div class="tg-settings-card">
                       <div class="tg-settings-label">${esc(L.interfaceColor)}</div>
                       <div class="chat-wp-grid">
                         ${CHAT_PALETTES.map(
                           (pl) => `
                             <button type="button" class="chat-wp-card ${curPalette === pl.id ? 'active' : ''}" data-chat-palette="${pl.id}">
                               <span class="chat-wp-swatch" style="background:${pl.swatch}"></span>
                               <span>${esc(pl.label)}</span>
                             </button>
                           `
                         ).join('')}
                       </div>
                     </div>

                     <div class="tg-settings-card">
                       <div class="tg-settings-label">${esc(L.chatWallpaper)}</div>
                       <div class="chat-wp-grid">
                         ${CHAT_WALLPAPERS.map(
                           (wp) => `
                             <button type="button" class="chat-wp-card ${appearance.wallpaper === wp.id ? 'active' : ''}" data-chat-wp="${wp.id}">
                               <span class="chat-wp-swatch" style="background:${wp.swatch}"></span>
                               <span>${esc(wp.label)}</span>
                             </button>
                           `
                         ).join('')}
                       </div>
                     </div>

                     <div class="tg-settings-card">
                       <div class="tg-settings-label">${esc(L.fontSize)}</div>
                       <div class="row" style="gap:6px">
                         <button type="button" class="chat-modal-btn ${appearance.fontScale === 'md' ? 'active-choice' : ''}" data-chat-fs="md">${esc(L.fontNormal)}</button>
                         <button type="button" class="chat-modal-btn ${appearance.fontScale === 'lg' ? 'active-choice' : ''}" data-chat-fs="lg">${esc(L.fontLarge)}</button>
                         <button type="button" class="chat-modal-btn ${appearance.fontScale === 'xl' ? 'active-choice' : ''}" data-chat-fs="xl">${esc(L.fontXlarge)}</button>
                       </div>
                     </div>
                   </div>`
              : isCallsTab
              ? `<div class="tg-calls-view">
                   <button type="button" class="tg-new-call-row" id="chat-new-call-row">
                     <span class="tg-new-call-ic">${ICON_NEW_CALL}</span>
                     <span>${esc(showNewCallPicker ? L.hideList : L.newCall)}</span>
                   </button>
                   ${
                     showNewCallPicker
                       ? `<div class="tg-new-call-picker">
                            <div class="tg-calls-section-label">ВЫБЕРИТЕ ГРУППУ ИЛИ СОБЕСЕДНИКА</div>
                            ${rooms
                              .filter((r) => r.kind === 'group' || r.kind === 'peer_group')
                              .map((r) => {
                                const tone = avatarToneFor(r.room_id);
                                return `
                                  <button type="button" class="tg-call-row" data-call-room="${r.room_id}">
                                    <div class="chat-avatar" style="background:${tone.bg};color:${tone.fg};border-color:transparent">👥</div>
                                    <div class="tg-call-row-meta">
                                      <div class="tg-call-row-name">${esc(r.title)}</div>
                                      <div class="tg-call-row-sub">Групповой звонок · ${r.member_count} участн.</div>
                                    </div>
                                    <span class="tg-call-row-action">${ICON_TAB_CALLS}</span>
                                  </button>
                                `;
                              })
                              .join('')}
                            ${contacts
                              .map((c) => {
                                const tone = avatarToneFor(c.user_id);
                                return `
                                  <button type="button" class="tg-call-row" data-call-contact="${c.user_id}" data-call-contact-name="${esc(c.full_name)}">
                                    <div class="chat-avatar ${c.is_teacher ? 'is-teacher' : ''}" style="${c.is_teacher ? '' : `background:${tone.bg};color:${tone.fg};border-color:transparent`}">${esc(initials(c.full_name))}</div>
                                    <div class="tg-call-row-meta">
                                      <div class="tg-call-row-name">${esc(c.full_name)}</div>
                                      <div class="tg-call-row-sub">${esc(c.group_name)}</div>
                                    </div>
                                    <span class="tg-call-row-action">${ICON_TAB_CALLS}</span>
                                  </button>
                                `;
                              })
                              .join('')}
                          </div>`
                       : ''
                   }
                   <div class="tg-calls-section-label">${esc(L.recentCallsHeader)}</div>
                   ${
                     loadingCallHistory
                       ? `<p class="small muted" style="padding:24px;text-align:center">${esc(L.loading)}</p>`
                       : filteredCallHistory.length === 0
                       ? `<p class="small muted" style="padding:24px;text-align:center">${esc(callsFilter === 'missed' ? L.noMissedCalls : L.noRecentCalls)}</p>`
                       : filteredCallHistory
                           .map((c) => {
                             const tone = avatarToneFor(c.peer_id || c.room_id);
                             const isMissed = c.direction === 'incoming' && c.status === 'missed';
                             const isGrp = c.room_kind !== 'direct';
                             return `
                               <div class="tg-call-row ${callsEditMode ? 'editing' : ''}" ${callsEditMode ? '' : `data-call-room="${c.room_id}" data-call-title="${esc(c.title)}" data-call-group="${isGrp ? '1' : '0'}"`} role="button" tabindex="0">
                                 ${
                                   callsEditMode
                                     ? `<button type="button" class="tg-call-del-minus" data-del-call="${c.id}" title="Удалить запись" aria-label="Удалить запись">−</button>`
                                     : ''
                                 }
                                 <span class="tg-call-dir-ic ${isMissed ? 'missed' : ''}" aria-hidden="true">${c.direction === 'outgoing' ? '↗' : '↙'}</span>
                                 <div class="chat-avatar ${!isGrp && c.peer_id && avatarCache.has(c.peer_id) ? 'has-photo' : ''}" style="background:${tone.bg};color:${tone.fg};border-color:transparent">${isGrp ? '👥' : avatarHtml(c.peer_id, initials(c.title))}</div>
                                 <div class="tg-call-row-meta">
                                   <div class="tg-call-row-name ${isMissed ? 'is-missed' : ''}">${esc(c.title)}</div>
                                   <div class="tg-call-row-sub">${esc(formatCallMeta(c))}</div>
                                 </div>
                                 <span class="tg-call-row-time">${esc(formatShortTime(c.started_at))}</span>
                               </div>
                             `;
                           })
                           .join('')
                   }
                 </div>`
              : isContactsTab
              ? filteredContacts.length === 0
                ? `<p class="small muted" style="padding:28px;text-align:center">${esc(q ? L.noSearchResults : L.contactsEmpty)}</p>`
                : filteredContacts
                    .map((c) => {
                      const tone = avatarToneFor(c.user_id);
                      const cOnline = Boolean(
                        c.user_id !== opts.userId &&
                          !presenceMap.get(c.user_id)?.hide_online_status &&
                          isUserOnline(c.user_id)
                      );
                      return `
                        <button type="button" class="chat-room-item tg-room-row" data-start-dm="${c.user_id}">
                          <div class="chat-avatar-wrap">
                            <div class="chat-avatar tg-avatar-lg ${c.is_teacher ? 'is-teacher' : ''} ${avatarCache.has(c.user_id) ? 'has-photo' : ''}" style="${c.is_teacher ? '' : `background:${tone.bg};color:${tone.fg};border-color:transparent`}">${avatarHtml(c.user_id, initials(c.full_name))}</div>
                            ${
                              c.user_id !== opts.userId
                                ? `<span class="tg-online-dot ${cOnline ? 'online' : ''}" data-presence-uid="${esc(c.user_id)}" aria-hidden="true"></span>`
                                : ''
                            }
                          </div>
                          <div class="chat-room-meta">
                            <div class="chat-room-top">
                              <span class="chat-room-title">
                                ${esc(c.full_name)}
                                ${c.is_teacher ? `<span class="chat-role-pill">${esc(L.teacherBadge)}</span>` : ''}
                              </span>
                            </div>
                            <div class="chat-room-bottom">
                              <span class="chat-room-preview">${esc(c.group_name)}</span>
                            </div>
                          </div>
                        </button>
                      `;
                    })
                    .join('')
              : loadingRooms
              ? `<p class="small muted" style="padding:28px;text-align:center">${esc(L.loading)}</p>`
              : rooms.length === 0
              ? `<p class="small muted" style="padding:28px;text-align:center">${esc(L.emptyRooms)}</p>`
              : filteredRooms.length === 0
              ? `<p class="small muted" style="padding:28px;text-align:center">${esc(L.noSearchResults)}</p>`
              : `
                ${groupRooms.map(renderRoomItem).join('')}
                ${peerRooms.map(renderRoomItem).join('')}
                ${directRooms.map(renderRoomItem).join('')}
              `
          }
        </div>

        <nav class="tg-floating-dock" aria-label="Навигация чата">
          <button type="button" class="tg-dock-btn ${isContactsTab && !isSettingsTab && !isCallsTab ? 'active' : ''}" data-sa-tab="contacts">
            ${ICON_TAB_CONTACTS}
            <span>${esc(L.dockContacts)}</span>
          </button>
          <button type="button" class="tg-dock-btn ${isCallsTab ? 'active' : ''}" data-sa-tab="calls">
            ${ICON_TAB_CALLS}
            <span>${esc(L.dockCalls)}</span>
          </button>
          <button type="button" class="tg-dock-btn ${!isContactsTab && !isSettingsTab && !isCallsTab ? 'active' : ''}" data-sa-tab="chats">
            <span class="tg-dock-icon-wrap">
              ${ICON_TAB_CHATS}
              ${totalUnreadAll > 0 ? `<span class="tg-dock-badge">${totalUnreadAll > 99 ? '99+' : totalUnreadAll}</span>` : ''}
            </span>
            <span>${esc(L.dockChats)}</span>
          </button>
          <button type="button" class="tg-dock-btn ${isSettingsTab ? 'active' : ''}" data-sa-tab="settings">
            ${ICON_TAB_SETTINGS}
            <span>${esc(L.dockSettings)}</span>
          </button>
        </nav>
        ${
          clearCallsConfirmOpen
            ? `<div class="tg-ctx-backdrop" id="tg-clear-calls-backdrop">
                 <div class="tg-clear-card">
                   <h3 class="tg-clear-title">Удалить историю звонков?</h3>
                   <p class="tg-clear-sub">Все недавние звонки будут удалены из вашего списка.</p>
                   <div class="tg-clear-actions">
                     <button type="button" class="tg-clear-btn danger" id="tg-clear-calls-confirm">Удалить все</button>
                     <button type="button" class="tg-clear-btn" id="tg-clear-calls-cancel">${esc(L.cancel)}</button>
                   </div>
                 </div>
               </div>`
            : ''
        }
      </aside>
    `;
  };

  const renderConversation = (): string => {
    const L = chatText(settingsManager.prefs.lang);
    const room = getActiveRoom();

    if (!room) {
      return `
        <main class="chat-main mobile-hidden">
          <div class="chat-topbar">
            <span></span>
            ${
              opts.standalone
                ? ''
                : `<button type="button" class="chat-close-pill" id="chat-close-main" title="${esc(L.close)}" aria-label="${esc(L.close)}">${esc(L.close)}</button>`
            }
          </div>
          <div class="chat-feed chat-wallpaper">
            <div class="chat-empty-state">
              <div class="chat-empty-card">
                <div style="font-size:40px;margin-bottom:8px">💬</div>
                <p class="muted" style="margin:0">${esc(L.selectChatHint)}</p>
              </div>
            </div>
          </div>
        </main>
      `;
    }

    const isAnyGroup = room.kind === 'group' || room.kind === 'peer_group';
    const isOtherDirectPeer = room.kind === 'direct' && Boolean(room.peer_id) && room.peer_id !== opts.userId;
    const isDirectPeerBlocked = isOtherDirectPeer && Boolean(room.peer_id && blockedUserIds.has(room.peer_id));
    const canSend = (room.kind !== 'group' || !room.teacher_only || room.can_moderate) && !isDirectPeerBlocked;
    const isTeacherPeer = room.peer_role === 'teacher' || room.peer_role === 'admin';

    let lastDay = '';
    const msgHtml = messages
      .map((m, idx) => {
        const dayLabel = formatDayLabel(m.created_at);
        const isNewDay = Boolean(dayLabel && dayLabel !== lastDay);
        const daySep = isNewDay ? `<div class="chat-day-sep"><span>${esc(dayLabel)}</span></div>` : '';
        lastDay = dayLabel;

        const prev = idx > 0 ? messages[idx - 1] : null;
        const next = idx < messages.length - 1 ? messages[idx + 1] : null;
        const samePrev =
          !isNewDay &&
          prev &&
          prev.sender_id === m.sender_id &&
          new Date(m.created_at).getTime() - new Date(prev.created_at).getTime() < 5 * 60 * 1000;
        const sameNext =
          next &&
          next.sender_id === m.sender_id &&
          formatDayLabel(next.created_at) === dayLabel &&
          new Date(next.created_at).getTime() - new Date(m.created_at).getTime() < 5 * 60 * 1000;

        const isMine = m.sender_id === opts.userId;
        const isTeacherSender = m.sender_role === 'teacher' || m.sender_role === 'admin';
        const isSelected = selectedMsgId === m.id;
        const isMultiChecked = multiSelectMode && multiSelectedIds.has(m.id);
        const arDir = isArabicHeavy(m.body) ? 'rtl' : 'auto';
        const tone = avatarToneFor(m.sender_id);

        const reactionEntries = Object.entries(m.reactions || {}).filter(
          ([, uids]) => Array.isArray(uids) && uids.length > 0
        );

        const showAvatarSlot = !isMine && isAnyGroup;
        const showAvatarBadge = showAvatarSlot && !sameNext;

        return `
          ${daySep}
          <div class="chat-msg-row ${isMine ? 'mine' : 'theirs'} ${samePrev ? 'grouped-prev' : ''} ${sameNext ? 'grouped-next' : ''} ${multiSelectMode ? 'select-mode' : ''} ${isMultiChecked ? 'is-multi-checked' : ''}" data-msg-wrap="${m.id}" data-swipe-msg="${m.id}">
            ${
              multiSelectMode
                ? `<button type="button" class="tg-select-circle ${isMultiChecked ? 'checked' : ''}" data-toggle-multi="${m.id}" aria-label="Выбрать сообщение">
                     ${
                       isMultiChecked
                         ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`
                         : ''
                     }
                   </button>`
                : ''
            }
            <div class="chat-swipe-reply-badge" aria-hidden="true">↩</div>
            <div class="chat-msg-line ${isMine ? 'mine' : 'theirs'}">
              ${
                showAvatarSlot
                  ? showAvatarBadge
                    ? `<div class="chat-msg-avatar ${isTeacherSender ? 'is-teacher' : ''} ${avatarCache.has(m.sender_id) ? 'has-photo' : ''}" style="${isTeacherSender ? '' : `background:${tone.bg};color:${tone.fg}`}" title="${esc(m.sender_name)}">${avatarHtml(m.sender_id, initials(m.sender_name))}</div>`
                    : `<div class="chat-msg-avatar-spacer"></div>`
                  : ''
              }
              <div class="chat-msg-col ${isMine ? 'mine' : 'theirs'}">
                ${(() => {
                  const hasPhoto = Boolean(m.attachment_url);
                  const hasGroupHeader = !isMine && isAnyGroup && !samePrev;
                  const hasReply = Boolean(m.reply_body && m.reply_to_id);
                  const isPhotoOnly = hasPhoto && !m.body && !m.voice_url && !hasReply && !hasGroupHeader;
                  return `
                <div class="chat-bubble ${isMine ? 'mine' : 'theirs'} ${isTeacherSender && !isMine ? 'is-teacher' : ''} ${isSelected ? 'selected' : ''} ${hasPhoto ? 'has-photo' : ''} ${isPhotoOnly ? 'is-photo-only' : ''}" data-select-msg="${m.id}">
                  ${
                    hasGroupHeader
                      ? `<div class="chat-sender-line">
                           <span class="chat-sender-name" style="${isTeacherSender ? '' : `color:${tone.fg}`}">${esc(m.sender_name)}</span>
                           ${
                             isTeacherSender
                               ? `<span class="chat-role-pill">${esc(m.sender_role === 'admin' ? L.adminBadge : L.teacherBadge)}</span>`
                               : ''
                           }
                         </div>`
                      : ''
                  }
                  ${
                    hasReply
                      ? `<div class="chat-reply-quote" data-jump-msg="${m.reply_to_id}">
                           <div class="chat-reply-author">${esc(m.reply_sender_name || '')}</div>
                           <div class="chat-reply-text">${esc((m.reply_body || '').slice(0, 120))}</div>
                         </div>`
                      : ''
                  }
                  ${
                    m.attachment_url
                      ? `<div class="chat-photo-wrap ${isPhotoOnly ? 'is-fullbleed' : ''}">
                           <img src="${esc(m.attachment_url)}" alt="Фото" class="chat-msg-photo" data-open-photo="${esc(m.attachment_url)}" ${idx >= messages.length - 15 ? '' : 'loading="lazy"'} />
                           ${
                             !m.body && !m.voice_url
                               ? `<span class="chat-photo-time-pill">
                                    ${m.edited_at ? `<span>${esc(L.edited)}</span>` : ''}
                                    <span>${esc(formatTime(m.created_at))}</span>
                                    ${
                                      isMine
                                        ? `<span class="chat-msg-check ${m.is_read ? 'is-read' : ''}">${m.is_read ? '✓✓' : '✓'}</span>`
                                        : ''
                                    }
                                  </span>`
                               : ''
                           }
                         </div>`
                      : ''
                  }
                  ${
                    m.voice_url
                      ? (() => {
                          const isPlaying = playingMsgId === m.id && isVoicePlaying;
                          const pct = playingMsgId === m.id ? playingProgress : 0;
                          const shownTime =
                            playingMsgId === m.id && playingCurrentSec > 0
                              ? formatVoiceDuration(playingCurrentSec)
                              : formatVoiceDuration(m.voice_duration_sec);
                          const waveBars = buildVoiceWaveBars(m.id);
                          return `
                            <div class="chat-voice-player ${isMine ? 'mine' : 'theirs'}" data-voice-wrap="${m.id}">
                              <button type="button" class="chat-voice-play ${isPlaying ? 'playing' : ''}" data-voice-toggle="${m.id}" aria-label="${isPlaying ? 'Пауза' : 'Воспроизвести'}">
                                ${isPlaying ? ICON_VOICE_PAUSE : ICON_VOICE_PLAY}
                              </button>
                              <div class="chat-voice-track-col">
                                <div class="chat-voice-track" data-voice-seek="${m.id}">
                                  <div class="chat-voice-wave-base">${waveBars}</div>
                                  <div class="chat-voice-fill" data-voice-fill="${m.id}" style="width:${pct}%">
                                    <div class="chat-voice-wave-active">${waveBars}</div>
                                  </div>
                                </div>
                                <div class="chat-voice-meta">
                                  <span data-voice-time="${m.id}">${esc(shownTime)}</span>
                                  <div class="row" style="gap:5px">
                                    <span class="chat-voice-ttl" title="Автоудаление через 30 дней">⏳ ${esc(formatMediaDaysLeft(m.created_at))}</span>
                                    <button type="button" class="chat-voice-speed" data-voice-speed="${m.id}">${playbackSpeed}×</button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          `;
                        })()
                      : ''
                  }
                  ${
                    m.media_expired && !m.voice_url && !m.attachment_url
                      ? `<div class="chat-media-expired">⏳ Медиафайл удалён (срок хранения 30 дн.)</div>`
                      : ''
                  }
                  ${
                    m.body
                      ? `<div class="chat-msg-body ${arDir === 'rtl' ? 'ar-text' : ''}" dir="${arDir}">${esc(formatCallMessageBody(m.body, isMine))}</div>`
                      : ''
                  }
                  ${
                    !(hasPhoto && !m.body && !m.voice_url)
                      ? `<div class="chat-msg-footer">
                           ${m.edited_at ? `<span class="chat-msg-edited">${esc(L.edited)}</span>` : ''}
                           <span class="chat-msg-time">${esc(formatTime(m.created_at))}</span>
                           ${
                             isMine
                               ? `<span class="chat-msg-check ${m.is_read ? 'is-read' : ''}" title="${m.is_read ? 'Прочитано' : 'Отправлено'}" aria-label="${m.is_read ? 'Прочитано' : 'Отправлено'}">${m.is_read ? '✓✓' : '✓'}</span>`
                               : ''
                           }
                         </div>`
                      : ''
                  }
                </div>
                  `;
                })()}

                ${
                  reactionEntries.length > 0
                    ? `<div class="chat-reactions-bar ${isMine ? 'mine' : ''}">
                         ${reactionEntries
                           .map(([emoji, uids]) => {
                             const active = uids.includes(opts.userId);
                             return `<button type="button" class="chat-react-chip ${active ? 'active' : ''}" data-react-msg="${m.id}" data-react-emoji="${esc(emoji)}">
                                       ${esc(emoji)} <span>${uids.length}</span>
                                     </button>`;
                           })
                           .join('')}
                       </div>`
                    : ''
                }
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const subTextHtml = renderConvSubHtml(room);

    return `
      <main class="chat-main chat-wallpaper">
        ${
          multiSelectMode
            ? `<div class="chat-topbar tg-select-topbar">
                 <button type="button" class="tg-select-clear-pill" id="tg-clear-chat-btn">${esc(L.clearChatBtn)}</button>
                 <div class="tg-select-count-pill">${esc(L.selectedCount)} ${multiSelectedIds.size}</div>
                 <button type="button" class="tg-select-cancel-pill" id="tg-select-cancel">${esc(L.cancel)}</button>
               </div>`
            : `<div class="chat-topbar">
          <div class="row" style="gap:8px;min-width:0;flex:1">
            <button type="button" class="chat-icon-btn chat-back-mobile" id="chat-back-list" title="${esc(L.back)}" aria-label="${esc(L.back)}">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
            </button>
            <div class="chat-header-info ${isAnyGroup ? 'clickable' : ''}" id="chat-header-info" style="min-width:0;flex:1">
              <div class="chat-conv-title">
                ${esc(room.title)}
                ${
                  room.kind === 'direct' && isTeacherPeer
                    ? `<span class="chat-role-pill">${esc(room.peer_role === 'admin' ? L.adminBadge : L.teacherBadge)}</span>`
                    : ''
                }
              </div>
              <div class="chat-conv-sub" id="chat-conv-sub">${subTextHtml}</div>
            </div>
          </div>
          <div class="row" style="gap:6px;flex-shrink:0">
            <button type="button" class="chat-icon-btn chat-call-btn" id="chat-call-audio" title="Позвонить" aria-label="Позвонить">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </button>
            ${
              isOtherDirectPeer
                ? `<button type="button" class="chat-icon-btn" id="chat-direct-safety-btn" title="${esc(L.reportUser)} / ${esc(L.blockUser)}" aria-label="${esc(L.reportUser)}">
                     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                       <circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>
                     </svg>
                   </button>`
                : ''
            }
            ${
              isAnyGroup
                ? `<button type="button" class="chat-icon-btn ${showMembers ? 'active' : ''}" id="chat-members-btn" title="${esc(L.membersTitle)}">👥</button>`
                : ''
            }
            ${
              room.kind === 'group' && room.can_moderate
                ? `<button type="button" class="chat-mod-btn ${room.teacher_only ? 'locked' : ''}" id="chat-toggle-lock">
                     ${esc(room.teacher_only ? L.teacherOnlyOn : L.teacherOnlyOff)}
                   </button>`
                : ''
            }
            ${
              opts.standalone
                ? ''
                : `<button type="button" class="chat-close-pill" id="chat-close-main" title="${esc(L.close)}" aria-label="${esc(L.close)}">${esc(L.close)}</button>`
            }
          </div>
        </div>`
        }

        ${(() => {
          if (room.kind === 'direct') return '';
          const liveCall = activeCalls.find((c) => c.room_id === room.room_id);
          if (!liveCall) return '';
          return `
            <div class="chat-live-call-banner">
              <div class="chat-live-call-info">
                <span class="chat-live-call-dot"></span>
                <strong>${liveCall.call_type === 'video' ? '📹 Идёт видеозвонок' : '📞 Идёт звонок'}</strong>
                <span>· ${liveCall.participant_count} участн.</span>
              </div>
              <button type="button" class="chat-live-call-join" id="chat-join-live-call">Присоединиться</button>
            </div>
          `;
        })()}

        ${
          room.pinned_body
            ? `<div class="chat-pinned-bar" ${room.pinned_message_id ? `data-jump-msg="${room.pinned_message_id}"` : ''}>
                 <div style="min-width:0;flex:1">
                   <span class="chat-pinned-label">📌 ${esc(L.pinnedLabel)}:</span>
                   <span class="chat-pinned-text">${esc(room.pinned_body.slice(0, 140))}</span>
                 </div>
                 ${
                   room.can_moderate
                     ? `<button type="button" class="chat-unpin-btn" id="chat-unpin-btn" title="${esc(L.unpin)}">✕</button>`
                     : ''
                 }
               </div>`
            : ''
        }

        ${!isBrowserOnline() ? `<div class="chat-offline-bar"><span class="chat-offline-dot" aria-hidden="true"></span><span>${esc(L.offlineBanner)}</span></div>` : ''}
        ${errorBanner ? `<div class="chat-error-bar">${esc(errorBanner)}</div>` : ''}
        ${safetyToast ? `<div class="chat-error-bar" style="background:rgba(15,92,74,0.14);color:var(--brand);border-bottom:1px solid rgba(15,92,74,0.22)">${esc(safetyToast)}</div>` : ''}

        <div class="chat-feed-stage">
          <div class="chat-feed chat-wallpaper" id="chat-feed">
            ${
              loadingMessages
                ? `<p class="small muted" style="text-align:center;margin:24px 0">${esc(L.loading)}</p>`
                : messages.length === 0
                ? `<div class="chat-empty-state">
                     <div class="chat-empty-card">
                       <p class="muted" style="margin:0">${esc(L.emptyMessages)}</p>
                     </div>
                   </div>`
                : msgHtml
            }
          </div>

          <button type="button" class="chat-scroll-down ${showScrollDownBtn ? 'visible' : ''}" id="chat-scroll-down-btn" title="Вниз" aria-label="Вниз">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>

          ${
            showMembers && isAnyGroup
              ? `<div class="chat-members-drawer" id="chat-members-drawer">
                   <div class="chat-members-head">
                     <strong>👥 ${esc(L.membersTitle)} (${members.length})</strong>
                     <button type="button" class="chat-unpin-btn" id="chat-members-close">✕</button>
                   </div>
                   ${
                     room.kind === 'peer_group' && room.can_moderate
                       ? `<div style="padding:10px 12px 2px">
                            <button type="button" class="btn sm" id="chat-add-peer-members-btn" style="width:100%">
                              ${esc(L.addMembersBtn)}
                            </button>
                          </div>`
                       : ''
                   }
                   <div class="chat-members-list">
                     ${
                       loadingMembers
                         ? `<p class="small muted" style="padding:16px;text-align:center">${esc(L.loading)}</p>`
                         : members
                             .map((mb) => {
                               const tone = avatarToneFor(mb.user_id);
                               return `
                                 <div class="chat-member-row">
                                   <div class="row" style="gap:10px;min-width:0">
                                     <div class="chat-avatar ${mb.is_teacher || mb.is_room_admin ? 'is-teacher' : ''}" style="width:36px;height:36px;font-size:13px;${mb.is_teacher || mb.is_room_admin ? '' : `background:${tone.bg};color:${tone.fg};border-color:transparent`}">${esc(initials(mb.full_name))}</div>
                                     <div style="min-width:0">
                                       <div class="chat-room-title">
                                         ${esc(mb.full_name)}
                                         ${
                                           mb.is_teacher
                                             ? `<span class="chat-role-pill">${esc(L.teacherBadge)}</span>`
                                             : mb.is_room_admin && room.kind === 'peer_group'
                                             ? `<span class="chat-role-pill">${esc(L.adminBadge)}</span>`
                                             : ''
                                         }
                                         ${mb.is_me ? `<span class="small muted">(${esc(L.youBadge)})</span>` : ''}
                                       </div>
                                     </div>
                                   </div>
                                   <div class="row" style="gap:4px;flex-shrink:0">
                                     ${
                                       !mb.is_me
                                         ? `<button type="button" class="btn outline sm" data-start-dm="${mb.user_id}" title="${esc(L.writeDm)}">💬</button>
                                            <button type="button" class="btn outline sm" data-report-member="${mb.user_id}" data-report-member-name="${esc(mb.full_name)}" title="${esc(L.reportUser)}">🚩</button>
                                            ${
                                              blockedUserIds.has(mb.user_id)
                                                ? `<button type="button" class="btn outline sm" data-unblock-uid="${mb.user_id}" title="${esc(L.unblockUser)}">✓</button>`
                                                : `<button type="button" class="btn outline sm" data-block-member="${mb.user_id}" data-block-member-name="${esc(mb.full_name)}" title="${esc(L.blockUser)}">🚫</button>`
                                            }`
                                         : ''
                                     }
                                     ${
                                       room.kind === 'peer_group' && room.can_moderate && !mb.is_me
                                         ? `<button type="button" class="chat-act-btn danger" data-remove-peer="${mb.user_id}" title="Исключить">✕</button>`
                                         : ''
                                     }
                                   </div>
                                 </div>
                               `;
                             })
                             .join('')
                     }
                   </div>
                   ${
                     room.kind === 'peer_group'
                       ? `<div style="padding:10px 12px;border-top:1px solid var(--border)">
                            <button type="button" class="chat-modal-btn danger" id="chat-leave-peer-btn">
                              🚪 ${esc(L.leaveGroupBtn)}
                            </button>
                          </div>`
                       : ''
                   }
                 </div>`
              : ''
          }
        </div>

        ${
          isDirectPeerBlocked && room.peer_id
            ? `<div class="chat-locked-bar" style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap">
                 <span>🚫 ${esc(L.blockedBanner)}</span>
                 <button type="button" class="btn outline sm" data-unblock-uid="${room.peer_id}">${esc(L.unblockUser)}</button>
               </div>`
            : !canSend
            ? `<div class="chat-locked-bar">${esc(L.teacherOnlyBanner)}</div>`
            : (() => {
                const autoGender =
                  room.kind === 'peer_group'
                    ? room.subtitle?.toLowerCase().includes('муж')
                      ? 'm'
                      : 'f'
                    : detectRoomPhraseGender(
                        room.title,
                        rooms.filter((r) => r.kind === 'group').map((r) => r.title)
                      );
                const activeGender = room.kind === 'group' && room.can_moderate && phraseGenderOverride ? phraseGenderOverride : autoGender;
                const phrases = activeGender === 'f' ? CHAT_PHRASES_FEMALE : CHAT_PHRASES_MALE;
                return `
                  ${
                    replyTo || editingMsg
                      ? `<div class="chat-context-bar">
                           <div style="min-width:0;flex:1">
                             <div class="chat-context-title">
                               ${editingMsg ? `✏️ ${esc(L.editingMsg)}` : `↩ ${esc(L.replyingTo)} ${esc(replyTo!.sender_name)}`}
                             </div>
                             <div class="chat-context-preview">${esc((editingMsg ? editingMsg.body : replyTo!.body || '📷 Фото').slice(0, 100))}</div>
                           </div>
                           <button type="button" class="chat-unpin-btn" id="chat-cancel-ctx" title="${esc(L.cancel)}">✕</button>
                         </div>`
                      : ''
                  }
                  ${
                    pendingPhotoPreview
                      ? `<div class="chat-photo-preview-bar">
                           <img src="${pendingPhotoPreview}" alt="Фото" class="chat-photo-thumb" />
                           <div style="flex:1;min-width:0">
                             <div class="chat-context-title">📷 Фото готово к отправке</div>
                             <div class="chat-context-preview">${esc(pendingPhotoFile?.name || 'Изображение')}</div>
                           </div>
                           <button type="button" class="chat-unpin-btn" id="chat-cancel-photo" title="${esc(L.cancel)}">✕</button>
                         </div>`
                      : ''
                  }
                  ${
                    trayOpen
                      ? `<div class="chat-tray" id="chat-tray">
                           <div class="chat-tray-head">
                             <div class="row" style="gap:6px">
                               <button type="button" class="chat-folder-tab ${trayTab === 'phrases' ? 'active' : ''}" data-tray-tab="phrases">
                                 Фразы
                               </button>
                               <button type="button" class="chat-folder-tab ${trayTab === 'emoji' ? 'active' : ''}" data-tray-tab="emoji">
                                 😊 Эмодзи
                               </button>
                             </div>
                             ${
                               trayTab === 'phrases' && room.kind === 'group' && room.can_moderate
                                 ? `<div class="row" style="gap:4px">
                                      <button type="button" class="chat-gender-pill ${activeGender === 'm' ? 'active' : ''}" data-phrase-gender="m">Муж.</button>
                                      <button type="button" class="chat-gender-pill ${activeGender === 'f' ? 'active' : ''}" data-phrase-gender="f">Жен.</button>
                                    </div>`
                                 : ''
                             }
                           </div>
                           ${
                             trayTab === 'phrases'
                               ? `<div class="chat-phrases-grid">
                                    ${phrases
                                      .map(
                                        (ph) => `
                                          <button type="button" class="chat-phrase-card" data-send-phrase="${esc(ph.ar)}">
                                            <div class="chat-phrase-ar" dir="rtl">${esc(ph.ar)}</div>
                                            <div class="chat-phrase-ru">${esc(ph.ru)}</div>
                                          </button>
                                        `
                                      )
                                      .join('')}
                                  </div>`
                               : `<div class="chat-emoji-drawer" id="chat-emoji-drawer">
                                    ${EMOJI_PALETTE.map((em) => `<button type="button" class="chat-emoji-btn" data-insert-emoji="${em}">${em}</button>`).join('')}
                                  </div>`
                           }
                         </div>`
                      : ''
                  }
                  ${
                    multiSelectMode
                      ? `<div class="chat-composer tg-select-bottom-bar">
                           <button type="button" class="tg-circle-btn tg-bulk-trash-btn" id="tg-bulk-delete-btn" ${multiSelectedIds.size === 0 ? 'disabled' : ''} title="Удалить выбранные" aria-label="Удалить выбранные">
                             <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                               <polyline points="3 6 5 6 21 6"/>
                               <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                               <path d="M10 11v6"/>
                               <path d="M14 11v6"/>
                               <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                             </svg>
                           </button>
                           <span class="tg-select-bottom-hint">${multiSelectedIds.size > 0 ? `Выбрано: ${multiSelectedIds.size}` : 'Выберите сообщения'}</span>
                         </div>`
                      : isRecordingVoice
                      ? `<div class="chat-composer chat-rec-bar">
                           <button type="button" class="tg-circle-btn" id="chat-rec-cancel" title="Отмена" aria-label="Отмена">✕</button>
                           <div class="chat-rec-status">
                             <span class="chat-rec-dot"></span>
                             <span class="chat-rec-timer" id="chat-rec-timer">${esc(formatVoiceDuration(recordingSec))} / 4:00</span>
                           </div>
                           <button type="button" class="chat-send-btn" id="chat-rec-send" aria-label="Отправить голосовое">
                             ${ICON_SEND_PLANE}
                           </button>
                         </div>`
                      : (() => {
                          const hasContent = draftText.trim().length > 0 || Boolean(pendingPhotoFile);
                          return `
                            <form class="chat-composer tg-composer" id="chat-composer-form">
                              <input type="file" id="chat-photo-input" accept="image/*" hidden />
                              <button type="button" class="tg-circle-btn ${pendingPhotoFile ? 'active' : ''}" id="chat-attach-btn" title="Прикрепить фото" aria-label="Прикрепить фото">
                                ${ICON_PAPERCLIP}
                              </button>
                              <div class="tg-input-pill">
                                <textarea
                                  id="chat-input"
                                  class="tg-textarea"
                                  rows="1"
                                  maxlength="2000"
                                  placeholder="${esc(L.placeholder)}"
                                >${esc(draftText)}</textarea>
                                <button type="button" class="tg-sticker-btn ${trayOpen ? 'active' : ''}" id="chat-tray-toggle" title="Готовые фразы и эмодзи" aria-label="Готовые фразы">
                                  ${ICON_STICKER_CURL}
                                </button>
                              </div>
                              <span id="chat-action-slot" style="display:inline-flex;flex-shrink:0">
                                ${
                                  hasContent
                                    ? `<button type="submit" class="chat-send-btn" id="chat-send-btn" ${sending ? 'disabled' : ''} aria-label="Отправить">
                                         ${ICON_SEND_PLANE}
                                       </button>`
                                    : `<button type="button" class="tg-circle-btn chat-mic-btn" id="chat-mic-btn" ${sending ? 'disabled' : ''} title="Голосовое сообщение (до 4 мин)" aria-label="Голосовое сообщение">
                                         ${ICON_MIC}
                                       </button>`
                                }
                              </span>
                            </form>
                          `;
                        })()
                  }
                `;
              })()
        }
        ${
          lightboxUrl
            ? `<div class="chat-lightbox" id="chat-lightbox">
                 <div class="chat-lightbox-topbar">
                   <div class="chat-lightbox-zoom-btns">
                     <button type="button" class="chat-lb-btn" id="chat-lb-zoom-out" aria-label="Уменьшить">−</button>
                     <span class="chat-lb-pct" id="chat-lb-pct">100%</span>
                     <button type="button" class="chat-lb-btn" id="chat-lb-zoom-in" aria-label="Увеличить">+</button>
                   </div>
                   <div class="chat-lightbox-right-btns">
                     <button type="button" class="chat-lb-btn" id="chat-lb-save" title="${esc(L.savePhoto)}" aria-label="${esc(L.savePhoto)}">
                       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                     </button>
                     <button type="button" class="chat-lb-btn" id="chat-lightbox-close" aria-label="Закрыть">✕</button>
                   </div>
                 </div>
                 <div class="chat-lightbox-stage" id="chat-lightbox-stage">
                   <img src="${esc(lightboxUrl)}" alt="Фото" class="chat-lightbox-img" id="chat-lightbox-img" draggable="false" />
                 </div>
               </div>`
            : ''
        }
        ${
          selectedMsgId && !multiSelectMode
            ? (() => {
                const sm = messages.find((x) => x.id === selectedMsgId);
                if (!sm) return '';
                const smIsMine = sm.sender_id === opts.userId;
                const smIsCallLog = isCallLogMessage(sm.body);
                const smPreview = sm.body
                  ? formatCallMessageBody(sm.body, smIsMine)
                  : sm.voice_url
                  ? '🎤 Голосовое сообщение'
                  : '';
                const shownReactions = expandedReactions ? [...QUICK_REACTIONS, ...EXTRA_REACTIONS] : QUICK_REACTIONS;
                const receiptsList = ctxReceiptsMsgId === sm.id ? ctxReceipts : null;
                return `
                  <div class="tg-ctx-backdrop" id="tg-ctx-backdrop">
                    <div class="tg-ctx-sheet ${smIsMine ? 'mine' : 'theirs'}" id="tg-ctx-sheet">
                      <div class="tg-ctx-emoji-pill ${expandedReactions ? 'expanded' : ''}">
                        ${shownReactions
                          .map(
                            (em) =>
                              `<button type="button" class="tg-ctx-em" data-react-msg="${sm.id}" data-react-emoji="${em}">${em}</button>`
                          )
                          .join('')}
                        <button type="button" class="tg-ctx-em-more ${expandedReactions ? 'open' : ''}" id="tg-ctx-more-emoji" aria-label="Ещё эмодзи">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
                        </button>
                      </div>
                      ${
                        sm.attachment_url
                          ? `<div class="tg-ctx-photo-preview ${smIsMine ? 'mine' : 'theirs'}">
                               <img src="${esc(sm.attachment_url)}" alt="Фото" />
                               ${sm.body ? `<div class="tg-ctx-photo-cap">${esc(sm.body.slice(0, 120))}</div>` : ''}
                             </div>`
                          : smPreview
                          ? `<div class="tg-ctx-preview ${smIsMine ? 'mine' : 'theirs'}">${esc(smPreview.slice(0, 140))}</div>`
                          : ''
                      }
                      <div class="tg-ctx-menu">
                        ${
                          !smIsCallLog && smIsMine
                            ? (() => {
                                if (isAnyGroup) {
                                  const cnt = receiptsList ? receiptsList.length : sm.is_read ? 1 : 0;
                                  const miniAvatars = (receiptsList || []).slice(0, 3);
                                  return `
                                    <button type="button" class="tg-ctx-views-row ${ctxReceiptsExpanded ? 'open' : ''}" id="tg-ctx-toggle-views">
                                      <span class="tg-ctx-views-left">
                                        <span class="tg-ctx-views-check">✓✓</span>
                                        <span>${
                                          ctxReceiptsLoading && !receiptsList
                                            ? esc(L.loading)
                                            : cnt > 0
                                            ? esc(formatViewsLabel(cnt, settingsManager.prefs.lang))
                                            : esc(L.noViewsYet)
                                        }</span>
                                      </span>
                                      ${
                                        miniAvatars.length > 0
                                          ? `<span class="tg-ctx-mini-avatars">
                                               ${miniAvatars
                                                 .map((r) => {
                                                   const t = avatarToneFor(r.user_id);
                                                   return r.avatar_url
                                                     ? `<img src="${esc(r.avatar_url)}" class="tg-ctx-mini-av" alt="" />`
                                                     : `<span class="tg-ctx-mini-av" style="background:${t.bg};color:${t.fg}">${esc(initials(r.full_name))}</span>`;
                                                 })
                                                 .join('')}
                                             </span>`
                                          : ''
                                      }
                                    </button>
                                    ${
                                      ctxReceiptsExpanded && receiptsList
                                        ? `<div class="tg-ctx-viewers-list">
                                             ${
                                               receiptsList.length === 0
                                                 ? `<div class="tg-ctx-viewer-empty">${esc(L.noViewsYet)}</div>`
                                                 : receiptsList
                                                     .map((r) => {
                                                       const t = avatarToneFor(r.user_id);
                                                       return `
                                                         <div class="tg-ctx-viewer-row">
                                                           ${
                                                             r.avatar_url
                                                               ? `<img src="${esc(r.avatar_url)}" class="tg-ctx-viewer-av" alt="" />`
                                                               : `<span class="tg-ctx-viewer-av" style="background:${t.bg};color:${t.fg}">${esc(initials(r.full_name))}</span>`
                                                           }
                                                           <div class="tg-ctx-viewer-info">
                                                             <div class="tg-ctx-viewer-name">${esc(r.full_name)}</div>
                                                             <div class="tg-ctx-viewer-time">✓✓ ${esc(formatReadAtLabel(r.read_at))}</div>
                                                           </div>
                                                         </div>
                                                       `;
                                                     })
                                                     .join('')
                                             }
                                           </div>`
                                        : ''
                                    }
                                    <div class="tg-ctx-sep"></div>
                                  `;
                                }
                                // Direct chat: show who & exact read time
                                const directReceipt = receiptsList && receiptsList[0] ? receiptsList[0] : null;
                                if (directReceipt) {
                                  return `
                                    <div class="tg-ctx-read-row">
                                      <span>✓✓</span>
                                      <span>${esc(L.viewedAtPrefix)} · ${esc(formatReadAtLabel(directReceipt.read_at))}</span>
                                    </div>
                                    <div class="tg-ctx-sep"></div>
                                  `;
                                }
                                if (sm.is_read) {
                                  return `
                                    <div class="tg-ctx-read-row"><span>✓✓</span><span>${esc(L.readLabel)}</span></div>
                                    <div class="tg-ctx-sep"></div>
                                  `;
                                }
                                return '';
                              })()
                            : ''
                        }
                        <button type="button" class="tg-ctx-item" data-reply-msg="${sm.id}">
                          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>
                          <span>${esc(L.reply)}</span>
                        </button>
                        ${
                          !smIsCallLog && sm.body
                            ? `<button type="button" class="tg-ctx-item" data-copy-msg="${sm.id}">
                                 <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                                 <span>${esc(L.copyText)}</span>
                               </button>`
                            : ''
                        }
                        ${
                          !smIsCallLog && sm.attachment_url
                            ? `<button type="button" class="tg-ctx-item" data-save-photo="${esc(sm.attachment_url)}">
                                 <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                                 <span>${esc(L.savePhoto)}</span>
                               </button>`
                            : ''
                        }
                        ${
                          !smIsCallLog && smIsMine && sm.body
                            ? `<button type="button" class="tg-ctx-item" data-edit-msg="${sm.id}">
                                 <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                                 <span>${esc(L.edit)}</span>
                               </button>`
                            : ''
                        }
                        ${
                          !smIsCallLog && room.can_moderate
                            ? `<button type="button" class="tg-ctx-item" data-pin-msg="${sm.id}">
                                 <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>
                                 <span>${esc(L.pin)}</span>
                               </button>`
                            : ''
                        }
                        <button type="button" class="tg-ctx-item danger" data-del-msg="${sm.id}">
                          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                          <span>${esc(L.deleteMsg)}</span>
                        </button>
                        ${
                          !smIsMine && !smIsCallLog
                            ? `<div class="tg-ctx-sep"></div>
                               <button type="button" class="tg-ctx-item danger" data-report-msg="${sm.id}">
                                 <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
                                 <span>${esc(L.reportMsg)}</span>
                               </button>
                               ${
                                 blockedUserIds.has(sm.sender_id)
                                   ? `<button type="button" class="tg-ctx-item" data-unblock-uid="${sm.sender_id}">
                                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11.5 14.5 15.5 9.5"/></svg>
                                        <span>${esc(L.unblockUser)}</span>
                                      </button>`
                                   : `<button type="button" class="tg-ctx-item danger" data-block-msg-user="${sm.sender_id}" data-block-msg-name="${esc(sm.sender_name)}">
                                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>
                                        <span>${esc(L.blockUser)}</span>
                                      </button>`
                               }`
                            : ''
                        }
                        ${
                          !smIsCallLog
                            ? `<div class="tg-ctx-sep"></div>
                               <button type="button" class="tg-ctx-item" data-start-select="${sm.id}">
                                 <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="8.5 12.5 11 15 16 9.5"/></svg>
                                 <span>${esc(L.selectBtn)}</span>
                               </button>`
                            : ''
                        }
                      </div>
                    </div>
                  </div>
                `;
              })()
            : ''
        }
        ${
          clearChatConfirmOpen
            ? (() => {
                const canClearEveryone = room.kind === 'direct' || room.can_moderate;
                const clearAllLabel =
                  room.kind === 'direct'
                    ? `Удалить у меня и ${room.title}`
                    : 'Удалить у всех участников';
                const tone = avatarToneFor(room.peer_id || room.room_id);
                const hasPhoto = !isAnyGroup && Boolean(room.peer_id && avatarCache.has(room.peer_id));
                const avHtml = isAnyGroup ? '👥' : avatarHtml(room.peer_id, initials(room.title));
                return `
                  <div class="tg-ctx-backdrop" id="chat-clear-backdrop">
                    <div class="tg-clear-card">
                      <div class="chat-avatar tg-avatar-lg ${hasPhoto ? 'has-photo' : ''}" style="width:68px;height:68px;font-size:24px;margin:0 auto 14px;background:${tone.bg};color:${tone.fg};border-color:transparent">
                        ${avHtml}
                      </div>
                      <h3 class="tg-clear-title">${esc(L.clearHistoryTitle)}</h3>
                      <p class="tg-clear-sub">Вы точно хотите удалить все сообщения в чате ${room.kind === 'direct' ? `с <strong>${esc(room.title)}</strong>` : `«<strong>${esc(room.title)}</strong>»`}?</p>
                      <div class="tg-clear-actions">
                        ${
                          canClearEveryone
                            ? `<button type="button" class="tg-clear-btn danger" id="chat-clear-all-btn">${esc(clearAllLabel)}</button>`
                            : ''
                        }
                        <button type="button" class="tg-clear-btn danger" id="chat-clear-me-btn">${esc(L.clearForMeOnly)}</button>
                        ${
                          canClearEveryone
                            ? `<button type="button" class="tg-clear-btn" id="chat-open-autodel-btn">${esc(L.setupAutoDelete)}${
                                currentRoomAutoDeleteDays
                                  ? ` (${esc(AUTO_DELETE_OPTIONS.find((o) => o.days === currentRoomAutoDeleteDays)?.label || `${currentRoomAutoDeleteDays} дн.`)})`
                                  : ''
                              }</button>`
                            : ''
                        }
                        <button type="button" class="tg-clear-btn" id="chat-clear-cancel-btn">${esc(L.cancel)}</button>
                      </div>
                    </div>
                  </div>
                `;
              })()
            : ''
        }
        ${
          autoDeleteSheetOpen
            ? (() => {
                const pickedOpt = AUTO_DELETE_OPTIONS[autoDeleteWheelIdx] || AUTO_DELETE_OPTIONS[0];
                return `
                  <div class="tg-ctx-backdrop tg-wheel-backdrop" id="chat-autodel-backdrop">
                    <div class="tg-wheel-sheet">
                      <div class="tg-wheel-header">
                        <button type="button" class="tg-wheel-close" id="chat-autodel-close" aria-label="Закрыть">✕</button>
                        <h3 class="tg-wheel-title">${esc(L.autoDeleteThrough)}</h3>
                        <span style="width:36px"></span>
                      </div>
                      <div class="tg-wheel-stage">
                        <div class="tg-wheel-highlight" aria-hidden="true"></div>
                        <div class="tg-wheel-list" id="tg-autodel-wheel">
                          <div class="tg-wheel-spacer"></div>
                          <div class="tg-wheel-spacer"></div>
                          ${AUTO_DELETE_OPTIONS.map(
                            (opt, idx) => `
                              <button type="button" class="tg-wheel-item ${idx === autoDeleteWheelIdx ? 'active' : ''}" data-wheel-idx="${idx}">
                                <span class="tg-wheel-num">${esc(opt.num)}</span>
                                ${opt.unit ? `<span class="tg-wheel-unit">${esc(opt.unit)}</span>` : ''}
                              </button>
                            `
                          ).join('')}
                          <div class="tg-wheel-spacer"></div>
                          <div class="tg-wheel-spacer"></div>
                        </div>
                      </div>
                      <button type="button" class="tg-wheel-save-btn" id="chat-autodel-save" ${autoDeleteSaving ? 'disabled' : ''}>
                        ${
                          autoDeleteSaving
                            ? 'Сохранение…'
                            : pickedOpt.days === null
                            ? esc(L.disableAutoDelete)
                            : esc(L.enableAutoDelete)
                        }
                      </button>
                    </div>
                  </div>
                `;
              })()
            : ''
        }
        ${
          bulkDeleteConfirmOpen && multiSelectedIds.size > 0
            ? (() => {
                const pickedMsgs = messages.filter((m) => multiSelectedIds.has(m.id));
                const count = pickedMsgs.length;
                const canDeleteAll =
                  count > 0 && pickedMsgs.every((m) => m.sender_id === opts.userId || room.can_moderate);
                return `
                  <div class="chat-modal-backdrop" id="chat-bulk-del-backdrop">
                    <div class="chat-modal-card">
                      <h3 class="chat-modal-title">Удалить сообщения (${count})?</h3>
                      <p class="chat-modal-snippet">Выбрано сообщений: ${count}</p>
                      <div class="chat-modal-actions">
                        ${
                          canDeleteAll
                            ? `<button type="button" class="chat-modal-btn danger" id="chat-bulk-del-all">🗑 ${esc(L.deleteForAll)} (${count})</button>`
                            : ''
                        }
                        <button type="button" class="chat-modal-btn" id="chat-bulk-del-me">🙈 ${esc(L.deleteForMe)} (${count})</button>
                        <button type="button" class="chat-modal-btn muted" id="chat-bulk-del-cancel">${esc(L.cancel)}</button>
                      </div>
                    </div>
                  </div>
                `;
              })()
            : ''
        }
        ${
          deleteTargetMsg
            ? (() => {
                const canDeleteAll = deleteTargetMsg.sender_id === opts.userId || room.can_moderate;
                const snippet = (deleteTargetMsg.body || '📷 Фото').slice(0, 90);
                return `
                  <div class="chat-modal-backdrop" id="chat-delete-backdrop">
                    <div class="chat-modal-card" id="chat-delete-card">
                      <h3 class="chat-modal-title">${esc(L.deleteModalTitle)}</h3>
                      <p class="chat-modal-snippet">${esc(snippet)}</p>
                      <div class="chat-modal-actions">
                        ${
                          canDeleteAll
                            ? `<button type="button" class="chat-modal-btn danger" id="chat-del-all-btn">🗑 ${esc(L.deleteForAll)}</button>`
                            : ''
                        }
                        <button type="button" class="chat-modal-btn" id="chat-del-me-btn">🙈 ${esc(L.deleteForMe)}</button>
                        <button type="button" class="chat-modal-btn muted" id="chat-del-cancel-btn">${esc(L.cancel)}</button>
                      </div>
                    </div>
                  </div>
                `;
              })()
            : ''
        }
      </main>
    `;
  };

  const render = () => {
    if (closed) return;
    const prevInput = overlay.querySelector<HTMLTextAreaElement>('#chat-input');
    const prevSearch = overlay.querySelector<HTMLInputElement>('#chat-search-input');
    const hadInputFocus = document.activeElement === prevInput;
    const hadSearchFocus = document.activeElement === prevSearch;
    const inputSel = prevInput?.selectionStart ?? draftText.length;
    const searchSel = prevSearch?.selectionStart ?? searchQuery.length;
    const prevFeedScroll = overlay.querySelector<HTMLElement>('#chat-feed')?.scrollTop ?? null;

    overlay.innerHTML = `
      <div class="chat-shell">
        ${renderSidebar()}
        ${renderConversation()}
      </div>
      ${
        pendingGroupCallConfirm
          ? `<div class="tg-ctx-backdrop" id="tg-group-call-backdrop">
               <div class="tg-clear-card">
                 <div class="chat-avatar tg-avatar-lg" style="width:64px;height:64px;font-size:26px;margin:0 auto 14px;background:var(--brand);color:#fff;border-color:transparent">👥</div>
                 <h3 class="tg-clear-title">${esc(chatText(settingsManager.prefs.lang).confirmGroupCallTitle)}</h3>
                 <p class="tg-clear-sub">«<strong>${esc(pendingGroupCallConfirm.roomTitle)}</strong>»</p>
                 <div class="tg-clear-actions">
                   <button type="button" class="tg-wheel-save-btn" style="height:46px" id="tg-confirm-group-call">${esc(chatText(settingsManager.prefs.lang).confirmGroupCallBtn)}</button>
                   <button type="button" class="tg-clear-btn" id="tg-cancel-group-call">${esc(chatText(settingsManager.prefs.lang).cancel)}</button>
                 </div>
               </div>
             </div>`
          : ''
      }
      ${
        showDirectSafetyMenu
          ? (() => {
              const room = getActiveRoom();
              const L = chatText(settingsManager.prefs.lang);
              if (!room || room.kind !== 'direct' || !room.peer_id || room.peer_id === opts.userId) return '';
              const isBlocked = blockedUserIds.has(room.peer_id);
              return `
                <div class="chat-modal-backdrop" id="chat-direct-safety-backdrop">
                  <div class="chat-modal-card">
                    <h3 class="chat-modal-title">${esc(room.title)}</h3>
                    <div class="chat-modal-actions">
                      <button type="button" class="chat-modal-btn danger" id="chat-direct-report-btn">🚩 ${esc(L.reportUser)}</button>
                      ${
                        isBlocked
                          ? `<button type="button" class="chat-modal-btn" id="chat-direct-unblock-btn">✅ ${esc(L.unblockUser)}</button>`
                          : `<button type="button" class="chat-modal-btn danger" id="chat-direct-block-btn">🚫 ${esc(L.blockUser)}</button>`
                      }
                      <button type="button" class="chat-modal-btn muted" id="chat-direct-safety-cancel">${esc(L.cancel)}</button>
                    </div>
                  </div>
                </div>
              `;
            })()
          : ''
      }
      ${
        reportTarget
          ? (() => {
              const L = chatText(settingsManager.prefs.lang);
              const reasons: Array<{ id: ChatReportReason; label: string }> = [
                { id: 'harassment', label: L.reportReasonHarassment },
                { id: 'spam', label: L.reportReasonSpam },
                { id: 'inappropriate', label: L.reportReasonInappropriate },
                { id: 'other', label: L.reportReasonOther }
              ];
              return `
                <div class="chat-modal-backdrop" id="chat-report-backdrop">
                  <div class="chat-modal-card" style="max-width:400px;text-align:left">
                    <h3 class="chat-modal-title" style="text-align:center">🚩 ${esc(L.reportModalTitle)}</h3>
                    <p class="chat-modal-snippet" style="text-align:center">
                      <strong>${esc(reportTarget.userName)}</strong>${reportTarget.snippet ? ` · «${esc(reportTarget.snippet.slice(0, 80))}»` : ''}
                    </p>
                    <div style="display:flex;flex-direction:column;gap:6px;margin:10px 0">
                      ${reasons
                        .map(
                          (r) => `
                            <button type="button" class="chat-modal-btn ${reportReason === r.id ? 'active-choice' : ''}" data-report-reason="${r.id}" style="text-align:left;justify-content:flex-start">
                              ${reportReason === r.id ? '● ' : '○ '}${esc(r.label)}
                            </button>
                          `
                        )
                        .join('')}
                    </div>
                    <textarea id="chat-report-details" rows="2" maxlength="1000" placeholder="${esc(L.reportDetailsPlaceholder)}" style="width:100%;box-sizing:border-box;border:1px solid var(--border);border-radius:10px;padding:8px 10px;background:var(--surface);color:var(--ink);font:inherit;font-size:13px;resize:none;margin-bottom:10px">${esc(reportDetails)}</textarea>
                    ${
                      !blockedUserIds.has(reportTarget.userId)
                        ? `<label style="display:flex;align-items:flex-start;gap:8px;font-size:13px;color:var(--ink-soft);margin-bottom:12px;cursor:pointer">
                             <input type="checkbox" id="chat-report-also-block" ${reportAlsoBlock ? 'checked' : ''} style="margin-top:2px" />
                             <span>${esc(L.reportAlsoBlock)}</span>
                           </label>`
                        : ''
                    }
                    <div class="chat-modal-actions">
                      <button type="button" class="chat-modal-btn danger" id="chat-report-submit" ${reportBusy ? 'disabled' : ''}>
                        ${reportBusy ? esc(L.loading) : `🚩 ${esc(L.reportSubmit)}`}
                      </button>
                      <button type="button" class="chat-modal-btn muted" id="chat-report-cancel" ${reportBusy ? 'disabled' : ''}>${esc(L.cancel)}</button>
                    </div>
                  </div>
                </div>
              `;
            })()
          : ''
      }
      ${
        blockConfirmTarget
          ? (() => {
              const L = chatText(settingsManager.prefs.lang);
              return `
                <div class="chat-modal-backdrop" id="chat-block-backdrop">
                  <div class="chat-modal-card" style="max-width:380px">
                    <h3 class="chat-modal-title">🚫 ${esc(L.blockModalTitle)}</h3>
                    <p class="chat-modal-snippet"><strong>${esc(blockConfirmTarget.userName)}</strong></p>
                    <p class="small muted" style="margin:0 0 14px;line-height:1.45">${esc(L.blockModalDesc)}</p>
                    <div class="chat-modal-actions">
                      <button type="button" class="chat-modal-btn danger" id="chat-block-confirm" ${blockBusy ? 'disabled' : ''}>
                        ${blockBusy ? esc(L.loading) : `🚫 ${esc(L.blockUser)}`}
                      </button>
                      <button type="button" class="chat-modal-btn muted" id="chat-block-cancel" ${blockBusy ? 'disabled' : ''}>${esc(L.cancel)}</button>
                    </div>
                  </div>
                </div>
              `;
            })()
          : ''
      }
      ${
        showAppearanceModal
          ? (() => {
              const curTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
              const curPalette = settingsManager.prefs.color || 'emerald';
              return `
                <div class="chat-modal-backdrop" id="chat-app-backdrop">
                  <div class="chat-modal-card chat-peer-modal-card" style="max-height:86dvh;overflow-y:auto">
                    <div class="row" style="justify-content:space-between;margin-bottom:12px">
                      <h3 class="chat-modal-title" style="margin:0">🎨 Оформление чата</h3>
                      <button type="button" class="chat-unpin-btn" id="chat-app-close">✕</button>
                    </div>

                    <div class="small muted" style="margin-bottom:6px;font-weight:700">Тема экрана</div>
                    <div class="row" style="gap:8px;margin-bottom:14px">
                      <button type="button" class="chat-modal-btn ${curTheme === 'light' ? 'active-choice' : ''}" data-chat-theme="light">☀️ Светлая</button>
                      <button type="button" class="chat-modal-btn ${curTheme === 'dark' ? 'active-choice' : ''}" data-chat-theme="dark">🌙 Тёмная</button>
                    </div>

                    <div class="small muted" style="margin-bottom:6px;font-weight:700">Цвет интерфейса</div>
                    <div class="chat-wp-grid" style="margin-bottom:14px">
                      ${CHAT_PALETTES.map(
                        (pl) => `
                          <button type="button" class="chat-wp-card ${curPalette === pl.id ? 'active' : ''}" data-chat-palette="${pl.id}">
                            <span class="chat-wp-swatch" style="background:${pl.swatch}"></span>
                            <span>${esc(pl.label)}</span>
                          </button>
                        `
                      ).join('')}
                    </div>

                    <div class="small muted" style="margin-bottom:6px;font-weight:700">Фон переписки</div>
                    <div class="chat-wp-grid" style="margin-bottom:14px">
                      ${CHAT_WALLPAPERS.map(
                        (wp) => `
                          <button type="button" class="chat-wp-card ${appearance.wallpaper === wp.id ? 'active' : ''}" data-chat-wp="${wp.id}">
                            <span class="chat-wp-swatch" style="background:${wp.swatch}"></span>
                            <span>${esc(wp.label)}</span>
                          </button>
                        `
                      ).join('')}
                    </div>

                    <div class="small muted" style="margin-bottom:6px;font-weight:700">Размер шрифта</div>
                    <div class="row" style="gap:6px">
                      <button type="button" class="chat-modal-btn ${appearance.fontScale === 'md' ? 'active-choice' : ''}" data-chat-fs="md">Обычный</button>
                      <button type="button" class="chat-modal-btn ${appearance.fontScale === 'lg' ? 'active-choice' : ''}" data-chat-fs="lg">Крупный</button>
                      <button type="button" class="chat-modal-btn ${appearance.fontScale === 'xl' ? 'active-choice' : ''}" data-chat-fs="xl">Большой</button>
                    </div>
                  </div>
                </div>
              `;
            })()
          : ''
      }
      ${
        showCreatePeerModal || showAddMembersModal
          ? (() => {
              const L = chatText(settingsManager.prefs.lang);
              const isCreate = showCreatePeerModal;
              return `
                <div class="chat-modal-backdrop" id="chat-peer-modal-backdrop">
                  <div class="chat-modal-card chat-peer-modal-card">
                    <div class="row" style="justify-content:space-between;margin-bottom:10px">
                      <h3 class="chat-modal-title" style="margin:0">
                        👥 ${esc(isCreate ? L.createPeerGroupTitle : L.addMembersBtn)}
                      </h3>
                      <button type="button" class="chat-unpin-btn" id="chat-peer-modal-close">✕</button>
                    </div>
                    ${
                      isCreate
                        ? `<input
                             type="text"
                             id="chat-peer-title-input"
                             class="chat-search-input"
                             maxlength="80"
                             value="${esc(newPeerGroupTitle)}"
                             placeholder="${esc(L.peerGroupNamePlaceholder)}"
                             style="margin-bottom:10px"
                           />`
                        : ''
                    }
                    <p class="small muted" style="margin:0 0 8px">${esc(L.selectSistersLabel)}</p>
                    <div class="chat-peer-candidates-list">
                      ${
                        loadingCandidates
                          ? `<p class="small muted" style="text-align:center;padding:12px">${esc(L.loading)}</p>`
                          : peerCandidates.length === 0
                          ? `<p class="small muted" style="text-align:center;padding:12px">${esc(L.noCandidates)}</p>`
                          : peerCandidates
                              .map((c) => {
                                const checked = selectedCandidateIds.has(c.user_id);
                                return `
                                  <label class="chat-candidate-row">
                                    <input type="checkbox" data-peer-cand="${c.user_id}" ${checked ? 'checked' : ''} />
                                    <span style="flex:1;font-weight:600">${esc(c.full_name)}</span>
                                    <span class="small muted">${esc(c.group_name)}</span>
                                  </label>
                                `;
                              })
                              .join('')
                      }
                    </div>
                    <div class="row" style="gap:8px;margin-top:12px">
                      <button type="button" class="btn" id="chat-peer-modal-submit" style="flex:1" ${peerModalBusy ? 'disabled' : ''}>
                        ${esc(isCreate ? L.createGroupSubmit : L.addSelectedSubmit)}
                      </button>
                      <button type="button" class="btn outline" id="chat-peer-modal-cancel">
                        ${esc(L.cancel)}
                      </button>
                    </div>
                  </div>
                </div>
              `;
            })()
          : ''
      }
    `;

    const feedEl = overlay.querySelector<HTMLElement>('#chat-feed');
    if (feedEl) {
      if (stickToBottom) {
        feedEl.scrollTop = feedEl.scrollHeight;
      } else if (prevFeedScroll !== null) {
        feedEl.scrollTop = prevFeedScroll;
      }
      feedEl.addEventListener('scroll', updateScrollDownButton, { passive: true });
      feedEl.addEventListener(
        'touchstart',
        () => {
          const dist = feedEl.scrollHeight - feedEl.scrollTop - feedEl.clientHeight;
          if (dist > 60) stickToBottom = false;
        },
        { passive: true }
      );
      feedEl.querySelectorAll<HTMLImageElement>('img').forEach((img) => {
        if (!img.complete) {
          img.addEventListener(
            'load',
            () => {
              if (!closed && stickToBottom) {
                feedEl.scrollTop = feedEl.scrollHeight;
              }
            },
            { once: true }
          );
        }
      });
      updateScrollDownButton();
    }

    // Close buttons (or standalone sign-out & appearance)
    overlay.querySelector('#chat-close-sidebar')?.addEventListener('click', closeChatOverlay);
    overlay.querySelector('#chat-close-main')?.addEventListener('click', closeChatOverlay);
    overlay.querySelector('#chat-appearance-btn')?.addEventListener('click', () => {
      showAppearanceModal = true;
      render();
    });
    overlay.querySelector('#chat-app-close')?.addEventListener('click', () => {
      showAppearanceModal = false;
      render();
    });
    overlay.querySelector('#chat-app-backdrop')?.addEventListener('click', (ev) => {
      if (ev.target === overlay.querySelector('#chat-app-backdrop')) {
        showAppearanceModal = false;
        render();
      }
    });
    overlay.querySelectorAll<HTMLElement>('[data-chat-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTheme = btn.dataset.chatTheme === 'dark' ? 'dark' : 'light';
        settingsManager.prefs.mode = nextTheme;
        document.documentElement.setAttribute('data-theme', nextTheme);
        try {
          localStorage.setItem('arabic_room_prefs_v1', JSON.stringify(settingsManager.prefs));
        } catch {
          // ignore
        }
        syncThemeColorMeta();
        render();
      });
    });
    overlay.querySelectorAll<HTMLElement>('[data-chat-palette]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextPal = (btn.dataset.chatPalette || 'emerald') as typeof settingsManager.prefs.color;
        settingsManager.prefs.color = nextPal;
        if (nextPal === 'emerald') {
          document.documentElement.removeAttribute('data-palette');
        } else {
          document.documentElement.setAttribute('data-palette', nextPal);
        }
        try {
          localStorage.setItem('arabic_room_prefs_v1', JSON.stringify(settingsManager.prefs));
        } catch {
          // ignore
        }
        syncThemeColorMeta();
        render();
      });
    });
    overlay.querySelectorAll<HTMLElement>('[data-chat-wp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appearance.wallpaper = (btn.dataset.chatWp as ChatAppearancePrefs['wallpaper']) || 'default';
        applyAppearanceClasses();
        render();
      });
    });
    overlay.querySelectorAll<HTMLElement>('[data-chat-fs]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appearance.fontScale = (btn.dataset.chatFs as ChatAppearancePrefs['fontScale']) || 'lg';
        applyAppearanceClasses();
        render();
      });
    });
    overlay.querySelector('#chat-standalone-signout')?.addEventListener('click', () => {
      if (window.confirm('Выйти из аккаунта?')) {
        opts.onSignOutStandalone?.();
      }
    });

    // Search & folder filters
    const searchEl = overlay.querySelector<HTMLInputElement>('#chat-search-input');
    if (searchEl) {
      searchEl.addEventListener('input', () => {
        searchQuery = searchEl.value;
        render();
      });
      if (hadSearchFocus) {
        searchEl.focus();
        try {
          searchEl.setSelectionRange(searchSel, searchSel);
        } catch {
          // ignore
        }
      }
    }

    overlay.querySelectorAll<HTMLElement>('[data-chat-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        roomFilter = (btn.dataset.chatFilter as RoomFilter) || 'all';
        render();
      });
    });

    // Back arrow from Settings sub-pages / Contacts / Calls
    overlay.querySelector('#chat-subtab-back')?.addEventListener('click', () => {
      if (standaloneTab === 'settings' && settingsSubPage !== 'root') {
        settingsSubPage = 'root';
        profileSaveFlash = null;
        cacheClearFlash = null;
        render();
        return;
      }
      standaloneTab = 'chats';
      settingsSubPage = 'root';
      showContacts = false;
      searchQuery = '';
      render();
    });

    // Settings hub navigation
    overlay.querySelectorAll<HTMLElement>('[data-settings-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        settingsSubPage = (btn.dataset.settingsSub as typeof settingsSubPage) || 'root';
        profileSaveFlash = null;
        cacheClearFlash = null;
        if (settingsSubPage === 'privacy') {
          void loadBlockedUsers(true);
        } else {
          render();
        }
      });
    });

    overlay.querySelector('#chat-open-saved-btn')?.addEventListener('click', async () => {
      try {
        const rid = await openSavedMessagesChat();
        standaloneTab = 'chats';
        settingsSubPage = 'root';
        await loadRooms(true);
        await selectRoom(rid);
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    });

    overlay.querySelector('#chat-goto-calls-btn')?.addEventListener('click', () => {
      standaloneTab = 'calls';
      settingsSubPage = 'root';
      void loadCallHistory();
    });

    const triggerAvatarPicker = () => {
      if (avatarUploading) return;
      overlay.querySelector<HTMLInputElement>('#chat-avatar-file')?.click();
    };
    overlay.querySelector('#chat-avatar-pick-circle')?.addEventListener('click', triggerAvatarPicker);
    overlay.querySelector('#chat-avatar-pick-btn')?.addEventListener('click', triggerAvatarPicker);
    overlay.querySelector<HTMLInputElement>('#chat-avatar-file')?.addEventListener('change', async (ev) => {
      const input = ev.currentTarget as HTMLInputElement;
      const file = input.files?.[0];
      input.value = '';
      if (!file) return;
      avatarUploading = true;
      profileSaveFlash = null;
      render();
      try {
        const url = await uploadProfileAvatar(opts.userId, file);
        avatarCache.set(opts.userId, url);
        avatarRequested.add(opts.userId);
        avatarUploading = false;
        profileSaveFlash = 'Фото профиля обновлено ✓';
        render();
      } catch (err) {
        avatarUploading = false;
        profileSaveFlash = `Ошибка: ${(err as Error).message}`;
        render();
      }
    });
    overlay.querySelector('#chat-avatar-remove-btn')?.addEventListener('click', async () => {
      if (avatarUploading) return;
      avatarUploading = true;
      profileSaveFlash = null;
      render();
      try {
        await removeProfileAvatar(opts.userId);
        avatarCache.delete(opts.userId);
        avatarUploading = false;
        profileSaveFlash = 'Фото удалено ✓';
        render();
      } catch (err) {
        avatarUploading = false;
        profileSaveFlash = `Ошибка: ${(err as Error).message}`;
        render();
      }
    });

    overlay.querySelector('#chat-profile-name-save')?.addEventListener('click', async () => {
      const inp = overlay.querySelector<HTMLInputElement>('#chat-profile-name-input');
      const nextName = (inp?.value || '').trim();
      if (!nextName) return;
      profileNameDraft = nextName;
      const { error } = await sb.from('profiles').update({ full_name: nextName }).eq('id', opts.userId);
      profileSaveFlash = error ? `Ошибка: ${error.message}` : 'Имя сохранено ✓';
      render();
    });

    overlay.querySelector('#chat-toggle-notif-pref')?.addEventListener('click', () => {
      settingsManager.prefs.notificationsOn = !settingsManager.prefs.notificationsOn;
      try {
        localStorage.setItem('arabic_room_prefs_v1', JSON.stringify(settingsManager.prefs));
      } catch {
        // ignore
      }
      render();
    });

    overlay.querySelector('#chat-toggle-sound-msg')?.addEventListener('click', () => {
      soundMsgOn = !soundMsgOn;
      try {
        localStorage.setItem('ar_chat_sound_msg', soundMsgOn ? '1' : '0');
      } catch {
        // ignore
      }
      render();
    });

    overlay.querySelector('#chat-toggle-sound-call')?.addEventListener('click', () => {
      soundCallOn = !soundCallOn;
      try {
        localStorage.setItem('ar_chat_sound_call', soundCallOn ? '1' : '0');
      } catch {
        // ignore
      }
      render();
    });

    overlay.querySelector('#chat-toggle-online-status')?.addEventListener('click', () => {
      const nextHide = !isPresenceHidden();
      setPresenceHidden(nextHide);
      render();
      if (isBrowserOnline()) {
        void setHideOnlineStatus(nextHide).catch(() => {});
      }
    });

    overlay.querySelectorAll<HTMLElement>('[data-chat-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.chatLang as AppLang;
        if (!nextLang) return;
        settingsManager.prefs.lang = nextLang;
        try {
          localStorage.setItem('arabic_room_prefs_v1', JSON.stringify(settingsManager.prefs));
        } catch {
          // ignore
        }
        void sb.from('profiles').update({ lang: nextLang }).eq('id', opts.userId);
        render();
      });
    });

    overlay.querySelector('#chat-clear-cache-btn')?.addEventListener('click', async () => {
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        cacheClearFlash = 'Кэш очищен! Перезагрузка…';
        render();
        window.setTimeout(() => window.location.reload(), 600);
      } catch {
        cacheClearFlash = 'Не удалось очистить кэш';
        render();
      }
    });

    // Standalone floating bottom dock tabs (Contacts / Calls / Chats / Settings)
    const loadCallHistory = async () => {
      if (!isBrowserOnline()) {
        loadingCallHistory = false;
        render();
        return;
      }
      loadingCallHistory = true;
      render();
      try {
        callHistory = await fetchCallHistory(50);
        void ensureAvatars(callHistory.map((c) => c.peer_id));
      } catch {
        // ignore
      } finally {
        loadingCallHistory = false;
        if (!closed) render();
      }
    };

    overlay.querySelectorAll<HTMLElement>('[data-sa-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = (btn.dataset.saTab as 'chats' | 'contacts' | 'calls' | 'settings') || 'chats';
        standaloneTab = next;
        showContacts = next === 'contacts';
        showNewCallPicker = false;
        searchQuery = '';
        if (next === 'contacts') {
          void openContactsPicker();
        } else if (next === 'calls') {
          void loadCallHistory();
          if (contacts.length === 0) {
            void fetchChatContacts().then((c) => {
              contacts = c;
              if (!closed && showNewCallPicker) render();
            }).catch(() => {});
          }
        } else {
          render();
        }
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-calls-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        callsFilter = btn.dataset.callsFilter === 'missed' ? 'missed' : 'all';
        render();
      });
    });

    const toggleNewCallPicker = () => {
      showNewCallPicker = !showNewCallPicker;
      if (showNewCallPicker && contacts.length === 0) {
        void fetchChatContacts().then((c) => {
          contacts = c;
          if (!closed) render();
        }).catch(() => {});
      }
      render();
    };
    overlay.querySelector('#chat-new-call-row')?.addEventListener('click', toggleNewCallPicker);
    overlay.querySelector('#chat-new-call-fab')?.addEventListener('click', toggleNewCallPicker);

    overlay.querySelector('#tg-calls-edit-btn')?.addEventListener('click', () => {
      callsEditMode = true;
      showNewCallPicker = false;
      render();
    });
    overlay.querySelector('#tg-calls-done-btn')?.addEventListener('click', () => {
      callsEditMode = false;
      clearCallsConfirmOpen = false;
      render();
    });
    overlay.querySelector('#tg-calls-clear-all-btn')?.addEventListener('click', () => {
      if (callHistory.length === 0) return;
      clearCallsConfirmOpen = true;
      render();
    });
    overlay.querySelector('#tg-clear-calls-backdrop')?.addEventListener('click', (ev) => {
      if (ev.target === ev.currentTarget) {
        clearCallsConfirmOpen = false;
        render();
      }
    });
    overlay.querySelector('#tg-clear-calls-cancel')?.addEventListener('click', () => {
      clearCallsConfirmOpen = false;
      render();
    });
    overlay.querySelector('#tg-clear-calls-confirm')?.addEventListener('click', async () => {
      clearCallsConfirmOpen = false;
      callsEditMode = false;
      try {
        await clearMyCallHistory();
        callHistory = [];
        render();
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    });
    overlay.querySelectorAll<HTMLElement>('[data-del-call]').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const cid = btn.dataset.delCall;
        if (!cid) return;
        callHistory = callHistory.filter((c) => c.id !== cid);
        render();
        try {
          await hideCallHistoryItem(cid);
        } catch (err) {
          errorBanner = (err as Error).message;
          render();
        }
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-call-room]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!isBrowserOnline()) {
          showOfflineNotice('call');
          return;
        }
        const rid = btn.dataset.callRoom;
        if (!rid) return;
        const foundRoom = rooms.find((r) => r.room_id === rid);
        const title = foundRoom?.title || btn.dataset.callTitle || 'Звонок';
        const isGrp = foundRoom ? foundRoom.kind !== 'direct' : btn.dataset.callGroup === '1';
        showNewCallPicker = false;
        if (isGrp) {
          pendingGroupCallConfirm = { roomId: rid, roomTitle: title, callType: 'audio', refreshHistory: true };
          render();
          return;
        }
        void startAndOpenCall({
          roomId: rid,
          roomTitle: title,
          isGroup: false,
          callType: 'audio',
          onEnded: () => {
            void refreshActiveCalls();
            void loadCallHistory();
          }
        }).catch((err) => {
          errorBanner = (err as Error).message;
          render();
        });
      });
    });

    overlay.querySelector('#tg-group-call-backdrop')?.addEventListener('click', (ev) => {
      if (ev.target === ev.currentTarget) {
        pendingGroupCallConfirm = null;
        render();
      }
    });
    overlay.querySelector('#tg-cancel-group-call')?.addEventListener('click', () => {
      pendingGroupCallConfirm = null;
      render();
    });
    overlay.querySelector('#tg-confirm-group-call')?.addEventListener('click', () => {
      const target = pendingGroupCallConfirm;
      if (!target) return;
      pendingGroupCallConfirm = null;
      render();
      if (!isBrowserOnline()) {
        showOfflineNotice('call');
        return;
      }
      void startAndOpenCall({
        roomId: target.roomId,
        roomTitle: target.roomTitle,
        isGroup: true,
        callType: target.callType,
        onEnded: () => {
          void refreshActiveCalls();
          if (target.refreshHistory) void loadCallHistory();
          if (activeRoomId) void loadMessages(activeRoomId, true, false);
        }
      }).catch((err) => {
        errorBanner = (err as Error).message;
        render();
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-call-contact]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!isBrowserOnline()) {
          showOfflineNotice('call');
          return;
        }
        const uid = btn.dataset.callContact;
        const cname = btn.dataset.callContactName || 'Звонок';
        if (!uid) return;
        try {
          const rid = await openDirectChat(uid);
          showNewCallPicker = false;
          await loadRooms(true);
          await startAndOpenCall({
            roomId: rid,
            roomTitle: cname,
            isGroup: false,
            callType: 'audio',
            onEnded: () => {
              void refreshActiveCalls();
              void loadCallHistory();
            }
          });
        } catch (err) {
          errorBanner = (err as Error).message;
          render();
        }
      });
    });

    // Sidebar actions
    overlay.querySelector('#chat-create-peer-btn')?.addEventListener('click', () => void openCreatePeerGroupModal());
    overlay.querySelector('#chat-new-dm-btn')?.addEventListener('click', () => {
      standaloneTab = 'contacts';
      void openContactsPicker();
    });
    overlay.querySelector('#chat-contacts-back')?.addEventListener('click', () => {
      showContacts = false;
      searchQuery = '';
      render();
    });
    overlay.querySelectorAll<HTMLElement>('[data-open-room]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rid = btn.dataset.openRoom;
        if (rid) void selectRoom(rid);
      });
    });
    overlay.querySelectorAll<HTMLElement>('[data-start-dm]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const targetId = btn.dataset.startDm;
        if (!targetId) return;
        try {
          const rid = await openDirectChat(targetId);
          showContacts = false;
          showMembers = false;
          searchQuery = '';
          await loadRooms(true);
          await selectRoom(rid);
        } catch (err) {
          errorBanner = (err as Error).message;
          render();
        }
      });
    });

    // Conversation header actions
    overlay.querySelector('#chat-back-list')?.addEventListener('click', () => {
      teardownTyping();
      activeRoomId = null;
      showMembers = false;
      selectedMsgId = null;
      replyTo = null;
      editingMsg = null;
      trayOpen = false;
      clearPendingPhoto();
      render();
    });

    const toggleMembers = () => {
      if (showMembers) {
        showMembers = false;
        render();
      } else {
        void openMembersDrawer();
      }
    };
    overlay.querySelector('#chat-call-audio')?.addEventListener('click', () => {
      if (!isBrowserOnline()) {
        showOfflineNotice('call');
        return;
      }
      const room = getActiveRoom();
      if (!room) return;
      if (room.kind !== 'direct') {
        pendingGroupCallConfirm = { roomId: room.room_id, roomTitle: room.title, callType: 'audio' };
        render();
        return;
      }
      void startAndOpenCall({
        roomId: room.room_id,
        roomTitle: room.title,
        isGroup: false,
        callType: 'audio',
        onEnded: () => {
          void refreshActiveCalls();
          if (activeRoomId) void loadMessages(activeRoomId, true, false);
        }
      }).catch((err) => {
        errorBanner = (err as Error).message;
        render();
      });
    });

    overlay.querySelector('#chat-call-video')?.addEventListener('click', () => {
      if (!isBrowserOnline()) {
        showOfflineNotice('call');
        return;
      }
      const room = getActiveRoom();
      if (!room) return;
      if (room.kind !== 'direct') {
        pendingGroupCallConfirm = { roomId: room.room_id, roomTitle: room.title, callType: 'video' };
        render();
        return;
      }
      void startAndOpenCall({
        roomId: room.room_id,
        roomTitle: room.title,
        isGroup: false,
        callType: 'video',
        onEnded: () => {
          void refreshActiveCalls();
          if (activeRoomId) void loadMessages(activeRoomId, true, false);
        }
      }).catch((err) => {
        errorBanner = (err as Error).message;
        render();
      });
    });

    overlay.querySelector('#chat-join-live-call')?.addEventListener('click', () => {
      if (!isBrowserOnline()) {
        showOfflineNotice('call');
        return;
      }
      const room = getActiveRoom();
      if (!room) return;
      const liveCall = activeCalls.find((c) => c.room_id === room.room_id);
      if (!liveCall) return;
      void answerAndOpenCall(liveCall, () => {
        void refreshActiveCalls();
        if (activeRoomId) void loadMessages(activeRoomId, true, false);
      }).catch((err) => {
        errorBanner = (err as Error).message;
        render();
      });
    });

    overlay.querySelector('#chat-members-btn')?.addEventListener('click', toggleMembers);
    overlay.querySelector('#chat-header-info.clickable')?.addEventListener('click', toggleMembers);
    overlay.querySelector('#chat-members-close')?.addEventListener('click', () => {
      showMembers = false;
      render();
    });

    overlay.querySelector('#chat-add-peer-members-btn')?.addEventListener('click', () => {
      void openAddPeerMembersModal();
    });

    overlay.querySelectorAll<HTMLElement>('[data-remove-peer]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const room = getActiveRoom();
        const uid = btn.dataset.removePeer;
        if (!room || !uid) return;
        const L = chatText(settingsManager.prefs.lang);
        if (!window.confirm(L.confirmRemoveMember)) return;
        try {
          await removePeerGroupMember(room.room_id, uid);
          await Promise.all([openMembersDrawer(), loadRooms(true)]);
        } catch (err) {
          errorBanner = (err as Error).message;
          render();
        }
      });
    });

    overlay.querySelector('#chat-leave-peer-btn')?.addEventListener('click', async () => {
      const room = getActiveRoom();
      if (!room || room.kind !== 'peer_group') return;
      const L = chatText(settingsManager.prefs.lang);
      if (!window.confirm(L.confirmLeaveGroup)) return;
      try {
        await leavePeerGroup(room.room_id);
        teardownTyping();
        activeRoomId = null;
        showMembers = false;
        await loadRooms(true);
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    });

    // Create / Add members modal bindings
    const closePeerModals = () => {
      showCreatePeerModal = false;
      showAddMembersModal = false;
      peerModalBusy = false;
      render();
    };
    overlay.querySelector('#chat-peer-modal-close')?.addEventListener('click', closePeerModals);
    overlay.querySelector('#chat-peer-modal-cancel')?.addEventListener('click', closePeerModals);
    overlay.querySelector('#chat-peer-modal-backdrop')?.addEventListener('click', (ev) => {
      if (ev.target === overlay.querySelector('#chat-peer-modal-backdrop')) closePeerModals();
    });
    const peerTitleInput = overlay.querySelector<HTMLInputElement>('#chat-peer-title-input');
    peerTitleInput?.addEventListener('input', () => {
      newPeerGroupTitle = peerTitleInput.value;
    });
    overlay.querySelectorAll<HTMLInputElement>('[data-peer-cand]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const id = cb.dataset.peerCand;
        if (!id) return;
        if (cb.checked) selectedCandidateIds.add(id);
        else selectedCandidateIds.delete(id);
      });
    });
    overlay.querySelector('#chat-peer-modal-submit')?.addEventListener('click', async () => {
      if (peerModalBusy) return;
      if (showCreatePeerModal) {
        const cleanTitle = newPeerGroupTitle.trim();
        if (cleanTitle.length < 2) {
          errorBanner = 'Введите название группы (минимум 2 символа).';
          render();
          return;
        }
        peerModalBusy = true;
        render();
        try {
          const rid = await createFemalePeerGroup(cleanTitle, [...selectedCandidateIds]);
          showCreatePeerModal = false;
          peerModalBusy = false;
          await loadRooms(true);
          await selectRoom(rid);
        } catch (err) {
          peerModalBusy = false;
          errorBanner = (err as Error).message;
          render();
        }
      } else if (showAddMembersModal) {
        const room = getActiveRoom();
        if (!room) return;
        if (selectedCandidateIds.size === 0) {
          closePeerModals();
          return;
        }
        peerModalBusy = true;
        render();
        try {
          await addPeerGroupMembers(room.room_id, [...selectedCandidateIds]);
          showAddMembersModal = false;
          peerModalBusy = false;
          await Promise.all([openMembersDrawer(), loadRooms(true)]);
        } catch (err) {
          peerModalBusy = false;
          errorBanner = (err as Error).message;
          render();
        }
      }
    });

    overlay.querySelector('#chat-toggle-lock')?.addEventListener('click', async () => {
      const room = getActiveRoom();
      if (!room) return;
      try {
        await setChatRoomTeacherOnly(room.room_id, !room.teacher_only);
        await loadRooms(true);
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    });

    overlay.querySelector('#chat-unpin-btn')?.addEventListener('click', async (ev) => {
      ev.stopPropagation();
      const room = getActiveRoom();
      if (!room) return;
      try {
        await setChatRoomPinned(room.room_id, null);
        await loadRooms(true);
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    });

    // Jump to message (pinned bar or reply quote)
    overlay.querySelectorAll<HTMLElement>('[data-jump-msg]').forEach((el) => {
      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const mid = el.dataset.jumpMsg;
        if (mid) jumpToMessage(mid);
      });
    });

    // Scroll-to-bottom floating button
    overlay.querySelector('#chat-scroll-down-btn')?.addEventListener('click', () => {
      scrollMessagesToBottom(true, true);
    });

    // Message selection, swipe-left-to-reply (mobile) & double-click-to-reply (desktop)
    const triggerReplyFor = (mid: string) => {
      const m = messages.find((x) => x.id === mid);
      if (!m) return;
      editingMsg = null;
      replyTo = m;
      selectedMsgId = null;
      render();
      overlay.querySelector<HTMLTextAreaElement>('#chat-input')?.focus();
    };

    overlay.querySelectorAll<HTMLElement>('[data-swipe-msg]').forEach((row) => {
      const mid = row.dataset.swipeMsg;
      if (!mid) return;
      const lineEl = row.querySelector<HTMLElement>('.chat-msg-line');
      const badgeEl = row.querySelector<HTMLElement>('.chat-swipe-reply-badge');
      if (!lineEl) return;

      let startX = 0;
      let startY = 0;
      let dx = 0;
      let swiping = false;
      let lockedVertical = false;
      let buzzed = false;
      const THRESHOLD = 52;
      const MAX_SHIFT = 72;

      row.addEventListener(
        'touchstart',
        (ev) => {
          if (ev.touches.length !== 1) return;
          startX = ev.touches[0].clientX;
          startY = ev.touches[0].clientY;
          dx = 0;
          swiping = false;
          lockedVertical = false;
          buzzed = false;
          lineEl.style.transition = 'none';
        },
        { passive: true }
      );

      row.addEventListener(
        'touchmove',
        (ev) => {
          if (lockedVertical || ev.touches.length !== 1) return;
          const curX = ev.touches[0].clientX;
          const curY = ev.touches[0].clientY;
          const diffX = curX - startX;
          const diffY = curY - startY;

          if (!swiping) {
            if (Math.abs(diffY) > 12 && Math.abs(diffY) > Math.abs(diffX)) {
              lockedVertical = true;
              return;
            }
            if (diffX < -10 && Math.abs(diffX) > Math.abs(diffY)) {
              swiping = true;
            }
          }

          if (swiping) {
            dx = Math.max(-MAX_SHIFT, Math.min(0, diffX));
            lineEl.style.transform = `translateX(${dx}px)`;
            if (badgeEl) {
              const progress = Math.min(1, Math.abs(dx) / THRESHOLD);
              badgeEl.style.opacity = String(progress);
              badgeEl.style.transform = `translateY(-50%) scale(${0.65 + progress * 0.35})`;
              badgeEl.classList.toggle('ready', Math.abs(dx) >= THRESHOLD);
            }
            if (!buzzed && Math.abs(dx) >= THRESHOLD) {
              buzzed = true;
              try {
                navigator.vibrate?.(12);
              } catch {
                // ignore
              }
            }
          }
        },
        { passive: true }
      );

      const finishSwipe = () => {
        if (!swiping) return;
        const triggered = Math.abs(dx) >= THRESHOLD;
        lineEl.style.transition = 'transform 0.18s ease-out';
        lineEl.style.transform = 'translateX(0)';
        if (badgeEl) {
          badgeEl.style.opacity = '0';
          badgeEl.classList.remove('ready');
        }
        swiping = false;
        if (triggered) {
          window.setTimeout(() => triggerReplyFor(mid), 110);
        }
      };

      row.addEventListener('touchend', finishSwipe, { passive: true });
      row.addEventListener('touchcancel', finishSwipe, { passive: true });
    });

    if (multiSelectMode) {
      overlay.querySelectorAll<HTMLElement>('[data-msg-wrap]').forEach((row) => {
        row.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const mid = row.dataset.msgWrap;
          if (!mid) return;
          if (multiSelectedIds.has(mid)) multiSelectedIds.delete(mid);
          else multiSelectedIds.add(mid);
          render();
        });
      });
    } else {
      const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
      overlay.querySelectorAll<HTMLElement>('[data-select-msg]').forEach((el) => {
        const mid = el.dataset.selectMsg || null;
        if (!mid) return;

        // Long-press (~350ms) on touchscreens (like Telegram) so light tap/scroll never triggers menu
        let lpTimer: number | null = null;
        let lpStartX = 0;
        let lpStartY = 0;
        let lpTriggered = false;

        const cancelLp = () => {
          if (lpTimer !== null) {
            window.clearTimeout(lpTimer);
            lpTimer = null;
          }
        };

        el.addEventListener(
          'touchstart',
          (ev) => {
            if (ev.touches.length !== 1) return;
            const target = ev.target as HTMLElement | null;
            if (target?.closest('button, a, audio, input')) return;
            lpStartX = ev.touches[0].clientX;
            lpStartY = ev.touches[0].clientY;
            lpTriggered = false;
            cancelLp();
            lpTimer = window.setTimeout(() => {
              lpTimer = null;
              lpTriggered = true;
              try {
                window.getSelection()?.removeAllRanges();
                if (navigator.vibrate) navigator.vibrate(14);
              } catch {
                // ignore
              }
              openContextMenuFor(mid);
            }, 350);
          },
          { passive: true }
        );

        el.addEventListener(
          'touchmove',
          (ev) => {
            if (lpTimer === null || ev.touches.length !== 1) return;
            const dx = Math.abs(ev.touches[0].clientX - lpStartX);
            const dy = Math.abs(ev.touches[0].clientY - lpStartY);
            if (dx > 10 || dy > 10) cancelLp();
          },
          { passive: true }
        );

        el.addEventListener('touchend', cancelLp, { passive: true });
        el.addEventListener('touchcancel', cancelLp, { passive: true });

        el.addEventListener('contextmenu', (ev) => {
          ev.preventDefault();
          openContextMenuFor(mid);
        });

        el.addEventListener('click', (ev) => {
          if (lpTriggered) {
            ev.preventDefault();
            lpTriggered = false;
            return;
          }
          // On desktop (mouse), allow click to open menu; on phones, only long-press opens it
          if (!isTouchDevice) {
            if (selectedMsgId === mid) {
              selectedMsgId = null;
              expandedReactions = false;
              render();
            } else {
              openContextMenuFor(mid);
            }
          }
        });

        el.addEventListener('dblclick', (ev) => {
          ev.stopPropagation();
          triggerReplyFor(mid);
        });
      });
    }

    overlay.querySelector('#tg-ctx-backdrop')?.addEventListener('click', (ev) => {
      if (ev.target === ev.currentTarget) {
        selectedMsgId = null;
        expandedReactions = false;
        render();
      }
    });

    overlay.querySelector('#tg-ctx-more-emoji')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      expandedReactions = !expandedReactions;
      render();
    });

    overlay.querySelector('#tg-ctx-toggle-views')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      ctxReceiptsExpanded = !ctxReceiptsExpanded;
      render();
    });

    overlay.querySelectorAll<HTMLElement>('[data-save-photo]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const url = btn.dataset.savePhoto || '';
        selectedMsgId = null;
        render();
        if (url) void savePhotoToDevice(url);
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-start-select]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const mid = btn.dataset.startSelect;
        selectedMsgId = null;
        expandedReactions = false;
        multiSelectMode = true;
        multiSelectedIds.clear();
        if (mid) multiSelectedIds.add(mid);
        render();
      });
    });

    overlay.querySelector('#tg-select-cancel')?.addEventListener('click', () => {
      multiSelectMode = false;
      multiSelectedIds.clear();
      bulkDeleteConfirmOpen = false;
      clearChatConfirmOpen = false;
      render();
    });

    overlay.querySelector('#tg-clear-chat-btn')?.addEventListener('click', () => {
      clearChatConfirmOpen = true;
      render();
    });

    overlay.querySelector('#chat-clear-backdrop')?.addEventListener('click', (ev) => {
      if (ev.target === ev.currentTarget) {
        clearChatConfirmOpen = false;
        render();
      }
    });
    overlay.querySelector('#chat-clear-cancel-btn')?.addEventListener('click', () => {
      clearChatConfirmOpen = false;
      render();
    });
    overlay.querySelector('#chat-open-autodel-btn')?.addEventListener('click', () => {
      clearChatConfirmOpen = false;
      const foundIdx = AUTO_DELETE_OPTIONS.findIndex((o) => o.days === currentRoomAutoDeleteDays);
      autoDeleteWheelIdx = foundIdx >= 0 ? foundIdx : 10; // default 1 month
      autoDeleteSheetOpen = true;
      render();
    });

    // iOS Wheel Picker for Auto-Delete
    const wheelEl = overlay.querySelector<HTMLElement>('#tg-autodel-wheel');
    if (wheelEl && autoDeleteSheetOpen) {
      const ITEM_H = 44;
      wheelEl.scrollTop = autoDeleteWheelIdx * ITEM_H;
      const syncWheelVisual = () => {
        const idx = Math.max(0, Math.min(AUTO_DELETE_OPTIONS.length - 1, Math.round(wheelEl.scrollTop / ITEM_H)));
        autoDeleteWheelIdx = idx;
        wheelEl.querySelectorAll<HTMLElement>('.tg-wheel-item').forEach((el) => {
          const i = Number(el.dataset.wheelIdx);
          const dist = Math.abs(i - idx);
          el.classList.toggle('active', dist === 0);
          el.classList.toggle('near', dist === 1);
          el.classList.toggle('far', dist >= 2);
        });
        const saveBtn = overlay.querySelector<HTMLButtonElement>('#chat-autodel-save');
        if (saveBtn && !autoDeleteSaving) {
          const opt = AUTO_DELETE_OPTIONS[idx];
          saveBtn.textContent = opt?.days === null ? 'Отключить автоудаление' : 'Включить автоудаление';
        }
      };
      syncWheelVisual();
      wheelEl.addEventListener('scroll', syncWheelVisual, { passive: true });
      wheelEl.querySelectorAll<HTMLElement>('[data-wheel-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.wheelIdx);
          if (!Number.isFinite(i)) return;
          wheelEl.scrollTo({ top: i * ITEM_H, behavior: 'smooth' });
        });
      });
    }

    overlay.querySelector('#chat-autodel-backdrop')?.addEventListener('click', (ev) => {
      if (ev.target === ev.currentTarget && !autoDeleteSaving) {
        autoDeleteSheetOpen = false;
        render();
      }
    });
    overlay.querySelector('#chat-autodel-close')?.addEventListener('click', () => {
      if (autoDeleteSaving) return;
      autoDeleteSheetOpen = false;
      render();
    });
    overlay.querySelector('#chat-autodel-save')?.addEventListener('click', async () => {
      const room = getActiveRoom();
      if (!room || autoDeleteSaving) return;
      const pickedOpt = AUTO_DELETE_OPTIONS[autoDeleteWheelIdx] || AUTO_DELETE_OPTIONS[0];
      autoDeleteSaving = true;
      render();
      try {
        await setRoomAutoDeleteDays(room.room_id, pickedOpt.days);
        currentRoomAutoDeleteDays = pickedOpt.days;
        autoDeleteSaving = false;
        autoDeleteSheetOpen = false;
        multiSelectMode = false;
        multiSelectedIds.clear();
        await loadMessages(room.room_id, true, true);
        void loadRooms(true);
      } catch (err) {
        autoDeleteSaving = false;
        errorBanner = (err as Error).message;
        render();
      }
    });
    overlay.querySelector('#chat-clear-me-btn')?.addEventListener('click', async () => {
      const room = getActiveRoom();
      if (!room) return;
      clearChatConfirmOpen = false;
      multiSelectMode = false;
      multiSelectedIds.clear();
      try {
        await clearChatHistory(room.room_id, false);
        messages = [];
        render();
        void loadRooms(true);
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    });
    overlay.querySelector('#chat-clear-all-btn')?.addEventListener('click', async () => {
      const room = getActiveRoom();
      if (!room) return;
      clearChatConfirmOpen = false;
      multiSelectMode = false;
      multiSelectedIds.clear();
      try {
        await clearChatHistory(room.room_id, true);
        messages = [];
        render();
        void loadRooms(true);
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    });

    overlay.querySelector('#tg-bulk-delete-btn')?.addEventListener('click', () => {
      if (multiSelectedIds.size === 0) return;
      bulkDeleteConfirmOpen = true;
      render();
    });

    overlay.querySelector('#chat-bulk-del-backdrop')?.addEventListener('click', (ev) => {
      if (ev.target === ev.currentTarget) {
        bulkDeleteConfirmOpen = false;
        render();
      }
    });
    overlay.querySelector('#chat-bulk-del-cancel')?.addEventListener('click', () => {
      bulkDeleteConfirmOpen = false;
      render();
    });
    overlay.querySelector('#chat-bulk-del-me')?.addEventListener('click', async () => {
      const ids = [...multiSelectedIds];
      if (!ids.length) return;
      bulkDeleteConfirmOpen = false;
      multiSelectMode = false;
      multiSelectedIds.clear();
      try {
        await Promise.all(ids.map((id) => hideChatMessageForMe(id)));
        const idSet = new Set(ids);
        messages = messages.filter((m) => !idSet.has(m.id));
        render();
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    });
    overlay.querySelector('#chat-bulk-del-all')?.addEventListener('click', async () => {
      const ids = [...multiSelectedIds];
      if (!ids.length) return;
      bulkDeleteConfirmOpen = false;
      multiSelectMode = false;
      multiSelectedIds.clear();
      try {
        await Promise.all(ids.map((id) => deleteChatMessage(id)));
        const idSet = new Set(ids);
        messages = messages.filter((m) => !idSet.has(m.id));
        render();
        void loadRooms(true);
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    });

    overlay.querySelectorAll<HTMLElement>('[data-react-msg]').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const mid = btn.dataset.reactMsg;
        const emoji = btn.dataset.reactEmoji;
        if (!mid || !emoji) return;
        selectedMsgId = null;
        try {
          const updated = await toggleChatReaction(mid, emoji);
          const target = messages.find((m) => m.id === mid);
          if (target) target.reactions = updated;
          render();
        } catch (err) {
          errorBanner = (err as Error).message;
          render();
        }
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-reply-msg]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const m = messages.find((x) => x.id === btn.dataset.replyMsg);
        if (!m) return;
        editingMsg = null;
        replyTo = m;
        selectedMsgId = null;
        render();
        overlay.querySelector<HTMLTextAreaElement>('#chat-input')?.focus();
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-edit-msg]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const m = messages.find((x) => x.id === btn.dataset.editMsg);
        if (!m) return;
        replyTo = null;
        editingMsg = m;
        draftText = m.body;
        selectedMsgId = null;
        render();
        overlay.querySelector<HTMLTextAreaElement>('#chat-input')?.focus();
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-pin-msg]').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const room = getActiveRoom();
        const mid = btn.dataset.pinMsg;
        if (!room || !mid) return;
        selectedMsgId = null;
        try {
          await setChatRoomPinned(room.room_id, mid);
          await loadRooms(true);
        } catch (err) {
          errorBanner = (err as Error).message;
          render();
        }
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-copy-msg]').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const m = messages.find((x) => x.id === btn.dataset.copyMsg);
        if (!m?.body) return;
        try {
          await navigator.clipboard.writeText(m.body);
        } catch {
          // ignore
        }
        selectedMsgId = null;
        render();
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-del-msg]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const m = messages.find((x) => x.id === btn.dataset.delMsg);
        if (!m) return;
        selectedMsgId = null;
        deleteTargetMsg = m;
        render();
      });
    });

    // Report / Block triggers (message menu, direct chat topbar, group members drawer, privacy list)
    const openReportModalFor = (target: {
      userId: string;
      userName: string;
      roomId: string | null;
      messageId: string | null;
      snippet: string | null;
    }) => {
      selectedMsgId = null;
      showDirectSafetyMenu = false;
      reportTarget = target;
      reportReason = 'inappropriate';
      reportDetails = '';
      reportAlsoBlock = false;
      reportBusy = false;
      render();
    };

    const openBlockModalFor = (userId: string, userName: string) => {
      selectedMsgId = null;
      showDirectSafetyMenu = false;
      blockConfirmTarget = { userId, userName };
      blockBusy = false;
      render();
    };

    const doUnblockUser = async (uid: string) => {
      if (!uid) return;
      if (!isBrowserOnline()) {
        showOfflineNotice('action');
        return;
      }
      selectedMsgId = null;
      showDirectSafetyMenu = false;
      try {
        await unblockChatUser(uid);
        blockedUsers = blockedUsers.filter((u) => u.user_id !== uid);
        blockedUserIds.delete(uid);
        if (activeRoomId) {
          void loadMessages(activeRoomId, true, false);
        }
        showSafetyToast(chatText(settingsManager.prefs.lang).userUnblockedToast);
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    };

    overlay.querySelectorAll<HTMLElement>('[data-report-msg]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const m = messages.find((x) => x.id === btn.dataset.reportMsg);
        if (!m) return;
        openReportModalFor({
          userId: m.sender_id,
          userName: m.sender_name,
          roomId: m.room_id,
          messageId: m.id,
          snippet: m.body || (m.voice_url ? '🎤 Голосовое сообщение' : m.attachment_url ? '📷 Фото' : null)
        });
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-block-msg-user]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const uid = btn.dataset.blockMsgUser;
        if (!uid) return;
        openBlockModalFor(uid, btn.dataset.blockMsgName || 'Участник');
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-report-member]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const uid = btn.dataset.reportMember;
        if (!uid) return;
        openReportModalFor({
          userId: uid,
          userName: btn.dataset.reportMemberName || 'Участник',
          roomId: activeRoomId,
          messageId: null,
          snippet: null
        });
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-block-member]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const uid = btn.dataset.blockMember;
        if (!uid) return;
        openBlockModalFor(uid, btn.dataset.blockMemberName || 'Участник');
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-unblock-uid]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const uid = btn.dataset.unblockUid;
        if (uid) void doUnblockUser(uid);
      });
    });

    overlay.querySelector('#chat-direct-safety-btn')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      showDirectSafetyMenu = true;
      render();
    });

    overlay.querySelector('#chat-direct-safety-backdrop')?.addEventListener('click', (ev) => {
      if (ev.target === overlay.querySelector('#chat-direct-safety-backdrop')) {
        showDirectSafetyMenu = false;
        render();
      }
    });
    overlay.querySelector('#chat-direct-safety-cancel')?.addEventListener('click', () => {
      showDirectSafetyMenu = false;
      render();
    });
    overlay.querySelector('#chat-direct-report-btn')?.addEventListener('click', () => {
      const room = getActiveRoom();
      if (!room || !room.peer_id) return;
      openReportModalFor({
        userId: room.peer_id,
        userName: room.title,
        roomId: room.room_id,
        messageId: null,
        snippet: null
      });
    });
    overlay.querySelector('#chat-direct-block-btn')?.addEventListener('click', () => {
      const room = getActiveRoom();
      if (!room || !room.peer_id) return;
      openBlockModalFor(room.peer_id, room.title);
    });
    overlay.querySelector('#chat-direct-unblock-btn')?.addEventListener('click', () => {
      const room = getActiveRoom();
      if (!room || !room.peer_id) return;
      void doUnblockUser(room.peer_id);
    });

    // Report modal handlers
    overlay.querySelector('#chat-report-backdrop')?.addEventListener('click', (ev) => {
      if (!reportBusy && ev.target === overlay.querySelector('#chat-report-backdrop')) {
        reportTarget = null;
        render();
      }
    });
    overlay.querySelector('#chat-report-cancel')?.addEventListener('click', () => {
      if (reportBusy) return;
      reportTarget = null;
      render();
    });
    overlay.querySelectorAll<HTMLElement>('[data-report-reason]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const r = btn.dataset.reportReason as ChatReportReason;
        if (!r) return;
        const ta = overlay.querySelector<HTMLTextAreaElement>('#chat-report-details');
        if (ta) reportDetails = ta.value;
        reportReason = r;
        render();
      });
    });
    overlay.querySelector<HTMLInputElement>('#chat-report-also-block')?.addEventListener('change', (ev) => {
      reportAlsoBlock = (ev.target as HTMLInputElement).checked;
    });
    overlay.querySelector('#chat-report-submit')?.addEventListener('click', async () => {
      const target = reportTarget;
      if (!target || reportBusy) return;
      if (!isBrowserOnline()) {
        showOfflineNotice('action');
        return;
      }
      const ta = overlay.querySelector<HTMLTextAreaElement>('#chat-report-details');
      reportDetails = ta ? ta.value : reportDetails;
      reportBusy = true;
      render();
      try {
        await reportChatContent({
          reportedUserId: target.userId,
          roomId: target.roomId,
          messageId: target.messageId,
          reason: reportReason,
          details: reportDetails
        });
        if (reportAlsoBlock && !blockedUserIds.has(target.userId)) {
          await blockChatUser(target.userId);
          blockedUserIds.add(target.userId);
          messages = messages.filter((m) => m.sender_id !== target.userId);
          void loadBlockedUsers(false);
        }
        reportTarget = null;
        reportBusy = false;
        showSafetyToast(chatText(settingsManager.prefs.lang).reportSentToast);
      } catch (err) {
        reportBusy = false;
        errorBanner = (err as Error).message;
        render();
      }
    });

    // Block modal handlers
    overlay.querySelector('#chat-block-backdrop')?.addEventListener('click', (ev) => {
      if (!blockBusy && ev.target === overlay.querySelector('#chat-block-backdrop')) {
        blockConfirmTarget = null;
        render();
      }
    });
    overlay.querySelector('#chat-block-cancel')?.addEventListener('click', () => {
      if (blockBusy) return;
      blockConfirmTarget = null;
      render();
    });
    overlay.querySelector('#chat-block-confirm')?.addEventListener('click', async () => {
      const target = blockConfirmTarget;
      if (!target || blockBusy) return;
      if (!isBrowserOnline()) {
        showOfflineNotice('action');
        return;
      }
      blockBusy = true;
      render();
      try {
        await blockChatUser(target.userId);
        blockedUserIds.add(target.userId);
        messages = messages.filter((m) => m.sender_id !== target.userId);
        blockConfirmTarget = null;
        blockBusy = false;
        void loadBlockedUsers(false);
        showSafetyToast(chatText(settingsManager.prefs.lang).userBlockedToast);
      } catch (err) {
        blockBusy = false;
        errorBanner = (err as Error).message;
        render();
      }
    });

    // Delete confirmation modal handlers (For Everyone / For Me / Cancel)
    overlay.querySelector('#chat-delete-backdrop')?.addEventListener('click', (ev) => {
      if (ev.target === overlay.querySelector('#chat-delete-backdrop')) {
        deleteTargetMsg = null;
        render();
      }
    });
    overlay.querySelector('#chat-del-cancel-btn')?.addEventListener('click', () => {
      deleteTargetMsg = null;
      render();
    });
    overlay.querySelector('#chat-del-me-btn')?.addEventListener('click', async () => {
      const target = deleteTargetMsg;
      if (!target) return;
      deleteTargetMsg = null;
      try {
        await hideChatMessageForMe(target.id);
        messages = messages.filter((m) => m.id !== target.id);
        render();
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    });
    overlay.querySelector('#chat-del-all-btn')?.addEventListener('click', async () => {
      const target = deleteTargetMsg;
      if (!target) return;
      deleteTargetMsg = null;
      try {
        await deleteChatMessage(target.id);
        messages = messages.filter((m) => m.id !== target.id);
        render();
        void loadRooms(true);
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    });

    // Context cancel & photo cancel
    overlay.querySelector('#chat-cancel-ctx')?.addEventListener('click', () => {
      if (editingMsg) draftText = '';
      replyTo = null;
      editingMsg = null;
      render();
    });

    overlay.querySelector('#chat-cancel-photo')?.addEventListener('click', () => {
      clearPendingPhoto();
      render();
    });

    // Paperclip photo picker
    const photoInput = overlay.querySelector<HTMLInputElement>('#chat-photo-input');
    overlay.querySelector('#chat-attach-btn')?.addEventListener('click', () => {
      photoInput?.click();
    });
    photoInput?.addEventListener('change', () => {
      const f = photoInput.files?.[0];
      if (!f) return;
      if (!f.type.startsWith('image/')) {
        errorBanner = 'Можно прикреплять только изображения (фото тетради, книги).';
        render();
        return;
      }
      clearPendingPhoto();
      pendingPhotoFile = f;
      pendingPhotoPreview = URL.createObjectURL(f);
      errorBanner = null;
      render();
    });

    // Photo lightbox with pinch-to-zoom, double-tap zoom, pan, wheel zoom & swipe-down dismiss
    overlay.querySelectorAll<HTMLElement>('[data-open-photo]').forEach((img) => {
      img.addEventListener('click', (ev) => {
        if (multiSelectMode) return;
        ev.stopPropagation();
        lightboxUrl = img.dataset.openPhoto || null;
        render();
      });
    });

    const lbEl = overlay.querySelector<HTMLElement>('#chat-lightbox');
    const lbStage = overlay.querySelector<HTMLElement>('#chat-lightbox-stage');
    const lbImg = overlay.querySelector<HTMLImageElement>('#chat-lightbox-img');
    const lbPct = overlay.querySelector<HTMLElement>('#chat-lb-pct');
    if (lbEl && lbStage && lbImg && lightboxUrl) {
      let scale = 1;
      let tx = 0;
      let ty = 0;
      let startDist = 0;
      let startScale = 1;
      let panStartX = 0;
      let panStartY = 0;
      let panOrigX = 0;
      let panOrigY = 0;
      let isDragging = false;
      let swipeStartY = 0;
      let lastTapTime = 0;

      const clampPan = () => {
        if (scale <= 1.01) {
          tx = 0;
          ty = 0;
          return;
        }
        const rect = lbImg.getBoundingClientRect();
        const maxX = Math.max(0, (rect.width - window.innerWidth) / 2 + 40);
        const maxY = Math.max(0, (rect.height - window.innerHeight) / 2 + 40);
        tx = Math.max(-maxX, Math.min(maxX, tx));
        ty = Math.max(-maxY, Math.min(maxY, ty));
      };

      const applyTransform = (animate = false) => {
        lbImg.style.transition = animate ? 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
        lbImg.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
        if (lbPct) lbPct.textContent = `${Math.round(scale * 100)}%`;
      };

      const setZoom = (next: number, animate = true) => {
        scale = Math.max(1, Math.min(4.5, next));
        if (scale <= 1.02) {
          scale = 1;
          tx = 0;
          ty = 0;
        } else {
          clampPan();
        }
        applyTransform(animate);
      };

      const closeLb = () => {
        lightboxUrl = null;
        render();
      };

      overlay.querySelector('#chat-lightbox-close')?.addEventListener('click', (ev) => {
        ev.stopPropagation();
        closeLb();
      });
      overlay.querySelector('#chat-lb-zoom-in')?.addEventListener('click', (ev) => {
        ev.stopPropagation();
        setZoom(scale + 0.6);
      });
      overlay.querySelector('#chat-lb-zoom-out')?.addEventListener('click', (ev) => {
        ev.stopPropagation();
        setZoom(scale - 0.6);
      });
      overlay.querySelector('#chat-lb-save')?.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (lightboxUrl) void savePhotoToDevice(lightboxUrl);
      });

      lbStage.addEventListener('click', (ev) => {
        if (ev.target === lbStage && scale <= 1.02) {
          closeLb();
        }
      });

      // Touch pinch-to-zoom, 1-finger pan, double-tap zoom, swipe-down close
      lbStage.addEventListener(
        'touchstart',
        (ev) => {
          if (ev.touches.length === 2) {
            ev.preventDefault();
            const dx = ev.touches[0].clientX - ev.touches[1].clientX;
            const dy = ev.touches[0].clientY - ev.touches[1].clientY;
            startDist = Math.hypot(dx, dy) || 1;
            startScale = scale;
            isDragging = false;
          } else if (ev.touches.length === 1) {
            const now = Date.now();
            if (now - lastTapTime < 280) {
              ev.preventDefault();
              lastTapTime = 0;
              setZoom(scale > 1.2 ? 1 : 2.5, true);
              return;
            }
            lastTapTime = now;
            isDragging = true;
            panStartX = ev.touches[0].clientX;
            panStartY = ev.touches[0].clientY;
            panOrigX = tx;
            panOrigY = ty;
            swipeStartY = ev.touches[0].clientY;
          }
        },
        { passive: false }
      );

      lbStage.addEventListener(
        'touchmove',
        (ev) => {
          if (ev.touches.length === 2) {
            ev.preventDefault();
            const dx = ev.touches[0].clientX - ev.touches[1].clientX;
            const dy = ev.touches[0].clientY - ev.touches[1].clientY;
            const dist = Math.hypot(dx, dy) || 1;
            scale = Math.max(1, Math.min(4.5, startScale * (dist / startDist)));
            clampPan();
            applyTransform(false);
          } else if (ev.touches.length === 1 && isDragging) {
            ev.preventDefault();
            const dx = ev.touches[0].clientX - panStartX;
            const dy = ev.touches[0].clientY - panStartY;
            if (scale > 1.02) {
              tx = panOrigX + dx;
              ty = panOrigY + dy;
              clampPan();
              applyTransform(false);
            } else if (dy > 0) {
              ty = dy * 0.65;
              applyTransform(false);
            }
          }
        },
        { passive: false }
      );

      lbStage.addEventListener('touchend', (ev) => {
        if (ev.touches.length === 0) {
          if (scale <= 1.02 && ty > 75) {
            closeLb();
            return;
          }
          if (scale <= 1.02 && swipeStartY > 0) {
            ty = 0;
            applyTransform(true);
          }
          isDragging = false;
          swipeStartY = 0;
        }
      });

      // Desktop wheel zoom + mouse drag pan
      lbStage.addEventListener(
        'wheel',
        (ev) => {
          ev.preventDefault();
          const delta = ev.deltaY < 0 ? 0.35 : -0.35;
          setZoom(scale + delta, false);
        },
        { passive: false }
      );
      lbImg.addEventListener('dblclick', (ev) => {
        ev.stopPropagation();
        setZoom(scale > 1.2 ? 1 : 2.5, true);
      });
      lbImg.addEventListener('mousedown', (ev) => {
        if (scale <= 1.02) return;
        ev.preventDefault();
        isDragging = true;
        panStartX = ev.clientX;
        panStartY = ev.clientY;
        panOrigX = tx;
        panOrigY = ty;
        const onMove = (me: MouseEvent) => {
          if (!isDragging) return;
          tx = panOrigX + (me.clientX - panStartX);
          ty = panOrigY + (me.clientY - panStartY);
          clampPan();
          applyTransform(false);
        };
        const onUp = () => {
          isDragging = false;
          window.removeEventListener('mousemove', onMove);
          window.removeEventListener('mouseup', onUp);
        };
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
      });
    }

    // Sticker-curl tray (Phrases & Emoji)
    overlay.querySelector('#chat-tray-toggle')?.addEventListener('click', () => {
      trayOpen = !trayOpen;
      render();
    });

    overlay.querySelectorAll<HTMLElement>('[data-tray-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        trayTab = (btn.dataset.trayTab as 'phrases' | 'emoji') || 'phrases';
        render();
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-phrase-gender]').forEach((btn) => {
      btn.addEventListener('click', () => {
        phraseGenderOverride = (btn.dataset.phraseGender as 'm' | 'f') || 'm';
        render();
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-send-phrase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const phrase = btn.dataset.sendPhrase;
        if (phrase) void handleSend(phrase);
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-insert-emoji]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const em = btn.dataset.insertEmoji || '';
        draftText += em;
        const input = overlay.querySelector<HTMLTextAreaElement>('#chat-input');
        if (input) {
          input.value = draftText;
          input.focus();
        } else {
          render();
        }
      });
    });

    const bindMicButton = () => {
      overlay.querySelector('#chat-mic-btn')?.addEventListener('click', async () => {
        if (isRecordingVoice || sending) return;
        if (!isBrowserOnline()) {
          showOfflineNotice('send');
          return;
        }
        stopVoicePlayback();
        errorBanner = null;
        try {
          voiceSession = await startVoiceRecording({
            onTick: (sec) => {
              recordingSec = sec;
              const tEl = overlay.querySelector<HTMLElement>('#chat-rec-timer');
              if (tEl) tEl.textContent = `${formatVoiceDuration(sec)} / 4:00`;
            },
            onAutoLimitReached: (rec) => {
              void finishAndSendVoice(rec);
            }
          });
          isRecordingVoice = true;
          trayOpen = false;
          render();
        } catch (err) {
          errorBanner = (err as Error).message || 'Не удалось получить доступ к микрофону.';
          render();
        }
      });
    };

    // Composer input & submit (in-place mic <-> send swap so typing NEVER rebuilds the DOM!)
    const inputEl = overlay.querySelector<HTMLTextAreaElement>('#chat-input');
    if (inputEl) {
      const autoResize = () => {
        inputEl.style.height = 'auto';
        inputEl.style.height = `${Math.min(inputEl.scrollHeight, 112)}px`;
      };
      autoResize();
      inputEl.addEventListener('input', () => {
        const hadContent = draftText.trim().length > 0 || Boolean(pendingPhotoFile);
        draftText = inputEl.value;
        autoResize();
        if (draftText.trim().length > 0) {
          typingHandle?.notifyTyping();
        }
        const nowHasContent = draftText.trim().length > 0 || Boolean(pendingPhotoFile);
        if (hadContent !== nowHasContent) {
          const slot = overlay.querySelector<HTMLElement>('#chat-action-slot');
          if (slot) {
            slot.innerHTML = nowHasContent
              ? `<button type="submit" class="chat-send-btn" id="chat-send-btn" ${sending ? 'disabled' : ''} aria-label="Отправить">${ICON_SEND_PLANE}</button>`
              : `<button type="button" class="tg-circle-btn chat-mic-btn" id="chat-mic-btn" ${sending ? 'disabled' : ''} title="Голосовое сообщение (до 4 мин)" aria-label="Голосовое сообщение">${ICON_MIC}</button>`;
            if (!nowHasContent) bindMicButton();
          }
        }
      });
      inputEl.addEventListener('focus', () => {
        syncVisualViewport();
        window.setTimeout(syncVisualViewport, 100);
        window.setTimeout(syncVisualViewport, 280);
        window.setTimeout(syncVisualViewport, 450);
      });
      inputEl.addEventListener('blur', () => {
        window.setTimeout(syncVisualViewport, 120);
        window.setTimeout(syncVisualViewport, 300);
      });
      inputEl.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' && !ev.shiftKey && isDesktop()) {
          ev.preventDefault();
          void handleSend();
        }
      });
      if (hadInputFocus) {
        inputEl.focus();
        try {
          inputEl.setSelectionRange(inputSel, inputSel);
        } catch {
          // ignore
        }
      }
    }

    overlay.querySelector('#chat-composer-form')?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      void handleSend();
    });

    // Voice recording controls
    bindMicButton();

    overlay.querySelector('#chat-rec-cancel')?.addEventListener('click', () => {
      cancelVoiceRecording();
      render();
    });

    overlay.querySelector('#chat-rec-send')?.addEventListener('click', async () => {
      if (!voiceSession) return;
      const rec = await voiceSession.stop();
      await finishAndSendVoice(rec);
    });

    // Voice playback controls inside message bubbles
    overlay.querySelectorAll<HTMLElement>('[data-voice-toggle]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const m = messages.find((x) => x.id === btn.dataset.voiceToggle);
        if (m) toggleVoicePlay(m);
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-voice-speed]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        playbackSpeed = playbackSpeed === 1 ? 1.5 : playbackSpeed === 1.5 ? 2 : 1;
        if (activeAudio) activeAudio.playbackRate = playbackSpeed;
        syncVoiceUiInDom();
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-voice-seek]').forEach((track) => {
      track.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const mid = track.dataset.voiceSeek;
        if (!mid || playingMsgId !== mid || !activeAudio) return;
        const rect = track.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
        if (Number.isFinite(activeAudio.duration) && activeAudio.duration > 0) {
          activeAudio.currentTime = ratio * activeAudio.duration;
        }
      });
    });
  };

  const onKeyDown = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape') {
      if (showMembers) {
        showMembers = false;
        render();
      } else if (!opts.standalone) {
        closeChatOverlay();
      }
    }
  };
  window.addEventListener('keydown', onKeyDown);

  const refreshActiveCalls = async (): Promise<void> => {
    if (!isBrowserOnline()) return;
    try {
      const next = await fetchActiveChatCalls();
      if (closed) return;
      const sig = next.map((c) => `${c.id}:${c.status}:${c.participant_count}`).join('|');
      const prevSig = activeCalls.map((c) => `${c.id}:${c.status}:${c.participant_count}`).join('|');
      activeCalls = next;
      if (sig !== prevSig) render();
    } catch {
      // ignore transient errors
    }
  };

  const onChatNetOffline = () => {
    if (closed) return;
    errorBanner = null;
    render();
  };
  const onChatNetOnline = () => {
    if (closed) return;
    if (safetyToastTimer) window.clearTimeout(safetyToastTimer);
    dismissChatOfflineToast();
    errorBanner = null;
    render();
    void loadRooms(true);
    void refreshActiveCalls();
    if (activeRoomId) void loadMessages(activeRoomId, true, false);
  };
  window.addEventListener('offline', onChatNetOffline);
  window.addEventListener('online', onChatNetOnline);

  startPresence(opts.userId);
  const unsubPresence = subscribePresence(() => {
    if (closed) return;
    syncPresenceInDom();
  });

  const unsubCalls = subscribeChatCallsRealtime(() => {
    if (closed) return;
    void refreshActiveCalls();
  });

  const unsubRealtime = subscribeChatRealtime(() => {
    if (closed) return;
    void loadRooms(true);
    if (activeRoomId) {
      void loadMessages(activeRoomId, true, false);
    }
  }, opts.userId);

  activeChatBackHandler = () => {
    if (closed) return false;
    if (lightboxUrl) {
      lightboxUrl = null;
      render();
      return true;
    }
    if (pendingGroupCallConfirm) {
      pendingGroupCallConfirm = null;
      render();
      return true;
    }
    if (autoDeleteSheetOpen) {
      autoDeleteSheetOpen = false;
      render();
      return true;
    }
    if (clearChatConfirmOpen) {
      clearChatConfirmOpen = false;
      render();
      return true;
    }
    if (bulkDeleteConfirmOpen) {
      bulkDeleteConfirmOpen = false;
      render();
      return true;
    }
    if (multiSelectMode) {
      multiSelectMode = false;
      multiSelectedIds.clear();
      render();
      return true;
    }
    if (selectedMsgId) {
      selectedMsgId = null;
      expandedReactions = false;
      ctxReceiptsExpanded = false;
      render();
      return true;
    }
    if (showCreatePeerModal || showAddMembersModal) {
      showCreatePeerModal = false;
      showAddMembersModal = false;
      render();
      return true;
    }
    if (showMembers) {
      showMembers = false;
      render();
      return true;
    }
    if (trayOpen) {
      trayOpen = false;
      render();
      return true;
    }
    if (activeRoomId) {
      cancelVoiceRecording();
      stopVoicePlayback();
      teardownTyping();
      activeRoomId = null;
      replyTo = null;
      editingMsg = null;
      clearPendingPhoto();
      render();
      return true;
    }
    if (standaloneTab === 'settings' && settingsSubPage !== 'root') {
      settingsSubPage = 'root';
      render();
      return true;
    }
    if (showNewCallPicker) {
      showNewCallPicker = false;
      render();
      return true;
    }
    if (callsEditMode) {
      callsEditMode = false;
      render();
      return true;
    }
    if (standaloneTab !== 'chats') {
      standaloneTab = 'chats';
      showContacts = false;
      searchQuery = '';
      render();
      return true;
    }
    closeChatOverlay();
    return true;
  };

  activeOverlayCleanup = () => {
    closed = true;
    activeChatBackHandler = null;
    if (safetyToastTimer) window.clearTimeout(safetyToastTimer);
    dismissChatOfflineToast();
    cancelVoiceRecording();
    stopVoicePlayback();
    clearPendingPhoto();
    teardownTyping();
    unsubPresence();
    unsubCalls();
    unsubRealtime();
    window.removeEventListener('offline', onChatNetOffline);
    window.removeEventListener('online', onChatNetOnline);
    window.removeEventListener('keydown', onKeyDown);
    window.visualViewport?.removeEventListener('resize', syncVisualViewport);
    window.visualViewport?.removeEventListener('scroll', syncVisualViewport);
    overlay.remove();
    document.documentElement.style.overflow = prevHtmlOverflow;
    document.body.style.overflow = prevBodyOverflow;
    document.body.style.position = prevBodyPosition;
    document.body.style.inset = prevBodyInset;
    document.body.style.width = prevBodyWidth;
    document.body.style.height = prevBodyHeight;
    if (appEl) appEl.style.display = prevAppDisplay;
    window.scrollTo(0, prevScrollY);
  };

  render();
  void loadRooms(false);
  void loadBlockedUsers(false);
  void refreshActiveCalls();
  triggerChatMediaCleanupIfDue();
}
