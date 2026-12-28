import type { RealtimeChannel } from '@supabase/supabase-js';
import { sb } from '../../core/supabase';

export interface ChatRoom {
  room_id: string;
  kind: 'group' | 'direct' | 'peer_group';
  group_id: string | null;
  title: string;
  subtitle: string;
  peer_id: string | null;
  peer_role: string | null;
  teacher_only: boolean;
  can_moderate: boolean;
  pinned_message_id: string | null;
  pinned_body: string | null;
  pinned_sender_name: string | null;
  last_message_at: string | null;
  last_message_preview: string | null;
  unread_count: number;
  member_count: number;
}

export interface ChatContact {
  user_id: string;
  full_name: string;
  role: string;
  group_name: string;
  is_teacher: boolean;
}

export interface ChatRoomMember {
  user_id: string;
  full_name: string;
  role: string;
  is_teacher: boolean;
  is_room_admin: boolean;
  is_me: boolean;
}

export interface FemalePeerCandidate {
  user_id: string;
  full_name: string;
  group_name: string;
}

export interface ChatMessage {
  id: string;
  room_id: string;
  sender_id: string;
  sender_name: string;
  sender_role: string;
  body: string;
  attachment_url: string | null;
  voice_url: string | null;
  voice_duration_sec: number | null;
  media_expired: boolean;
  is_read: boolean;
  reply_to_id: string | null;
  reply_body: string | null;
  reply_sender_name: string | null;
  reactions: Record<string, string[]>;
  edited_at: string | null;
  created_at: string;
}

export async function fetchMyChatRooms(): Promise<ChatRoom[]> {
  const { data, error } = await sb.rpc('get_my_chat_rooms');
  if (error) throw new Error(error.message);
  return (data ?? []) as ChatRoom[];
}

export async function fetchChatContacts(): Promise<ChatContact[]> {
  const { data, error } = await sb.rpc('get_chat_contacts');
  if (error) throw new Error(error.message);
  return (data ?? []) as ChatContact[];
}

export async function fetchChatRoomMembers(roomId: string): Promise<ChatRoomMember[]> {
  const { data, error } = await sb.rpc('get_chat_room_members', { p_room_id: roomId });
  if (error) throw new Error(error.message);
  return (data ?? []) as ChatRoomMember[];
}

export async function fetchCanCreateFemalePeerGroup(): Promise<boolean> {
  const { data, error } = await sb.rpc('can_create_female_peer_group');
  if (error) return false;
  return Boolean(data);
}

export async function fetchFemalePeerCandidates(roomId?: string | null): Promise<FemalePeerCandidate[]> {
  const { data, error } = await sb.rpc('get_female_peer_candidates', {
    p_room_id: roomId || null
  });
  if (error) throw new Error(error.message);
  return (data ?? []) as FemalePeerCandidate[];
}

export async function createFemalePeerGroup(title: string, memberIds: string[]): Promise<string> {
  const { data, error } = await sb.rpc('create_female_peer_group', {
    p_title: title,
    p_member_ids: memberIds
  });
  if (error) throw new Error(error.message);
  return String(data);
}

export async function addPeerGroupMembers(roomId: string, memberIds: string[]): Promise<number> {
  const { data, error } = await sb.rpc('add_peer_group_members', {
    p_room_id: roomId,
    p_member_ids: memberIds
  });
  if (error) throw new Error(error.message);
  return Number(data ?? 0);
}

export async function removePeerGroupMember(roomId: string, targetUserId: string): Promise<void> {
  const { error } = await sb.rpc('remove_peer_group_member', {
    p_room_id: roomId,
    p_target_user_id: targetUserId
  });
  if (error) throw new Error(error.message);
}

export async function leavePeerGroup(roomId: string): Promise<void> {
  const { error } = await sb.rpc('leave_peer_group', { p_room_id: roomId });
  if (error) throw new Error(error.message);
}

export async function openDirectChat(targetUserId: string): Promise<string> {
  const { data, error } = await sb.rpc('open_direct_chat', { p_target_user_id: targetUserId });
  if (error) throw new Error(error.message);
  return String(data);
}

export async function openSavedMessagesChat(): Promise<string> {
  const { data, error } = await sb.rpc('open_saved_messages_chat');
  if (error) throw new Error(error.message);
  return String(data);
}

export interface FamilyChatCandidate {
  user_id: string;
  full_name: string;
  group_name: string;
  section: 'male' | 'female' | string;
}

export async function fetchFamilyChatCandidates(): Promise<FamilyChatCandidate[]> {
  const { data, error } = await sb.rpc('admin_get_family_chat_candidates');
  if (error) throw new Error(error.message);
  return (data || []) as FamilyChatCandidate[];
}

export async function createFamilyChat(title: string, memberIds: string[]): Promise<string> {
  const { data, error } = await sb.rpc('admin_create_family_chat', {
    p_title: title,
    p_member_ids: memberIds
  });
  if (error) throw new Error(error.message);
  return String(data);
}

export interface AdminFamilyChat {
  room_id: string;
  title: string;
  member_ids: string[];
  member_names: string[];
  created_at: string;
}

export async function fetchAdminFamilyChats(): Promise<AdminFamilyChat[]> {
  const { data, error } = await sb.rpc('admin_list_family_chats');
  if (error) throw new Error(error.message);
  return (data || []) as AdminFamilyChat[];
}

export async function addFamilyChatMembers(roomId: string, memberIds: string[]): Promise<number> {
  const { data, error } = await sb.rpc('admin_add_family_chat_members', {
    p_room_id: roomId,
    p_member_ids: memberIds
  });
  if (error) throw new Error(error.message);
  return Number(data || 0);
}

export async function fetchChatMessages(roomId: string, limit = 100): Promise<ChatMessage[]> {
  const { data, error } = await sb.rpc('get_chat_messages', { p_room_id: roomId, p_limit: limit });
  if (error) throw new Error(error.message);
  return (data ?? []) as ChatMessage[];
}

export async function sendChatMessage(
  roomId: string,
  body: string,
  replyToId?: string | null,
  attachmentUrl?: string | null,
  voiceUrl?: string | null,
  voiceDurationSec?: number | null
): Promise<string> {
  const { data, error } = await sb.rpc('send_chat_message', {
    p_room_id: roomId,
    p_body: body,
    p_reply_to_id: replyToId || null,
    p_attachment_url: attachmentUrl || null,
    p_voice_url: voiceUrl || null,
    p_voice_duration_sec: voiceDurationSec ?? null
  });
  if (error) throw new Error(error.message);

  // Fire-and-forget native lock-screen push notification (iOS/Android) to room recipients
  const preview = voiceUrl
    ? '🎤 Голосовое сообщение'
    : body.trim()
    ? attachmentUrl
      ? `📷 ${body.trim().slice(0, 110)}`
      : body.trim().slice(0, 120)
    : '📷 Фото';
  void sb.functions.invoke('send-push', {
    body: { chat_room_id: roomId, body: preview }
  });

  return String(data);
}

export async function uploadChatVoice(
  userId: string,
  roomId: string,
  blob: Blob,
  mimeType: string,
  ext: string
): Promise<string> {
  if (blob.size > 4 * 1024 * 1024) {
    throw new Error('Голосовое сообщение слишком большое (максимум 4 МБ).');
  }
  const cleanMime = (mimeType || 'audio/mp4').split(';')[0].trim();
  const path = `${userId}/${roomId}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext || 'm4a'}`;
  const { error } = await sb.storage.from('chat-voice').upload(path, blob, {
    contentType: cleanMime,
    upsert: false
  });
  if (error) throw new Error(error.message);
  const { data } = sb.storage.from('chat-voice').getPublicUrl(path);
  return data.publicUrl;
}

async function compressChatImage(file: File): Promise<Blob> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Можно прикреплять только изображения (фото тетради, книги и т.д.).');
  }
  if (file.size <= 350 * 1024 && (file.type === 'image/jpeg' || file.type === 'image/webp')) {
    return file;
  }
  return new Promise<Blob>((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const maxDim = 1400;
      let w = img.naturalWidth || img.width;
      let h = img.naturalHeight || img.height;
      if (w > maxDim || h > maxDim) {
        if (w >= h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob(
        (blob) => {
          resolve(blob || file);
        },
        'image/jpeg',
        0.82
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });
}

export async function uploadChatPhoto(userId: string, roomId: string, file: File): Promise<string> {
  const blob = await compressChatImage(file);
  if (blob.size > 5 * 1024 * 1024) {
    throw new Error('Фотография слишком большая (максимум 5 МБ).');
  }
  const path = `${userId}/${roomId}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.jpg`;
  const { error } = await sb.storage.from('chat-images').upload(path, blob, {
    contentType: blob.type || 'image/jpeg',
    upsert: false
  });
  if (error) throw new Error(error.message);
  const { data } = sb.storage.from('chat-images').getPublicUrl(path);
  return data.publicUrl;
}

export async function markChatRoomRead(roomId: string): Promise<void> {
  await sb.rpc('mark_chat_room_read', { p_room_id: roomId });
}

export async function toggleChatReaction(messageId: string, emoji: string): Promise<Record<string, string[]>> {
  const { data, error } = await sb.rpc('toggle_chat_reaction', {
    p_message_id: messageId,
    p_emoji: emoji
  });
  if (error) throw new Error(error.message);
  return (data ?? {}) as Record<string, string[]>;
}

export async function editChatMessage(messageId: string, body: string): Promise<void> {
  const { error } = await sb.rpc('edit_chat_message', { p_message_id: messageId, p_body: body });
  if (error) throw new Error(error.message);
}

export async function deleteChatMessage(messageId: string): Promise<void> {
  const { error } = await sb.rpc('delete_chat_message', { p_message_id: messageId });
  if (error) throw new Error(error.message);
}

export async function hideChatMessageForMe(messageId: string): Promise<void> {
  const { error } = await sb.rpc('hide_chat_message_for_me', { p_message_id: messageId });
  if (error) throw new Error(error.message);
}

export async function clearChatHistory(roomId: string, forEveryone: boolean): Promise<void> {
  const { error } = await sb.rpc('clear_chat_history', {
    p_room_id: roomId,
    p_for_everyone: forEveryone
  });
  if (error) throw new Error(error.message);
}

export async function fetchRoomAutoDeleteDays(roomId: string): Promise<number | null> {
  const { data, error } = await sb.rpc('get_chat_room_auto_delete', { p_room_id: roomId });
  if (error || data === null || data === undefined) return null;
  const n = Number(data);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export async function setRoomAutoDeleteDays(roomId: string, days: number | null): Promise<void> {
  const { error } = await sb.rpc('set_chat_room_auto_delete', {
    p_room_id: roomId,
    p_days: days
  });
  if (error) throw new Error(error.message);
}

export async function setChatRoomPinned(roomId: string, messageId: string | null): Promise<void> {
  const { error } = await sb.rpc('set_chat_room_pinned', {
    p_room_id: roomId,
    p_message_id: messageId
  });
  if (error) throw new Error(error.message);
}

export async function setChatRoomTeacherOnly(roomId: string, teacherOnly: boolean): Promise<void> {
  const { error } = await sb.rpc('set_chat_room_teacher_only', {
    p_room_id: roomId,
    p_teacher_only: teacherOnly
  });
  if (error) throw new Error(error.message);
}

export async function fetchTotalUnreadChatCount(): Promise<number> {
  const { data, error } = await sb.rpc('get_total_unread_chat_count');
  if (error) return 0;
  return Number(data ?? 0);
}

async function cropSquareAvatarBlob(file: File, size = 320): Promise<Blob> {
  const objUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Не удалось прочитать изображение'));
      el.src = objUrl;
    });
    const minSide = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
    const sx = Math.max(0, Math.floor(((img.naturalWidth || img.width) - minSide) / 2));
    const sy = Math.max(0, Math.floor(((img.naturalHeight || img.height) - minSide) / 2));
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Не удалось подготовить фото');
    ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.86)
    );
    if (!blob) throw new Error('Не удалось сжать фото');
    return blob;
  } finally {
    URL.revokeObjectURL(objUrl);
  }
}

export async function uploadProfileAvatar(userId: string, file: File): Promise<string> {
  const cropped = await cropSquareAvatarBlob(file, 320);
  const path = `${userId}/avatar.jpg`;
  const { error: upErr } = await sb.storage.from('avatars').upload(path, cropped, {
    contentType: 'image/jpeg',
    cacheControl: '3600',
    upsert: true
  });
  if (upErr) throw new Error(upErr.message);
  const { data } = sb.storage.from('avatars').getPublicUrl(path);
  const publicUrl = `${data.publicUrl}?t=${Date.now()}`;
  const { error: profErr } = await sb.from('profiles').update({ avatar_url: publicUrl }).eq('id', userId);
  if (profErr) throw new Error(profErr.message);
  return publicUrl;
}

export async function removeProfileAvatar(userId: string): Promise<void> {
  const { error } = await sb.from('profiles').update({ avatar_url: null }).eq('id', userId);
  if (error) throw new Error(error.message);
  void sb.storage.from('avatars').remove([`${userId}/avatar.jpg`]).catch(() => {});
}

export async function fetchProfileAvatars(userIds: string[]): Promise<Record<string, string>> {
  const unique = [...new Set(userIds.filter(Boolean))];
  if (!unique.length) return {};
  const { data, error } = await sb.rpc('get_profiles_avatars', { p_user_ids: unique });
  if (error || !Array.isArray(data)) return {};
  const map: Record<string, string> = {};
  for (const row of data as Array<{ user_id: string; avatar_url: string }>) {
    if (row.user_id && row.avatar_url) map[row.user_id] = row.avatar_url;
  }
  return map;
}

let cleanupPingedThisSession = false;
export function triggerChatMediaCleanupIfDue(): void {
  if (cleanupPingedThisSession) return;
  cleanupPingedThisSession = true;
  void sb.functions.invoke('cleanup-chat-media', { body: {} });
}

export function subscribeChatRealtime(onChange: () => void, ignoreOwnReadUserId?: string): () => void {
  let timer: number | null = null;
  const trigger = () => {
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      timer = null;
      onChange();
    }, 180);
  };

  const channel: RealtimeChannel = sb
    .channel(`chat-live-${Math.random().toString(36).slice(2, 9)}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'chat_messages' }, trigger)
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'chat_rooms' }, trigger)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'chat_participants' }, (payload) => {
      const row = (payload.new || payload.old) as { user_id?: string } | undefined;
      if (ignoreOwnReadUserId && row?.user_id === ignoreOwnReadUserId) {
        return; // Ignore our own mark_chat_room_read updates to prevent flicker loops
      }
      trigger();
    })
    .subscribe();

  return () => {
    if (timer) window.clearTimeout(timer);
    void sb.removeChannel(channel);
  };
}

export interface TypingHandle {
  notifyTyping: () => void;
  destroy: () => void;
}

export function createTypingBroadcaster(
  roomId: string,
  myUserId: string,
  myName: string,
  onTypersChanged: (names: string[]) => void
): TypingHandle {
  const active = new Map<string, { name: string; expiresAt: number }>();
  let lastSentAt = 0;

  const emitList = () => {
    const now = Date.now();
    for (const [uid, info] of active.entries()) {
      if (info.expiresAt <= now) active.delete(uid);
    }
    onTypersChanged([...active.values()].map((v) => v.name));
  };

  const cleanupInterval = window.setInterval(emitList, 1200);

  const channel: RealtimeChannel = sb
    .channel(`chat-typing-${roomId}`, { config: { broadcast: { self: false } } })
    .on('broadcast', { event: 'typing' }, (payload) => {
      const data = payload?.payload as { uid?: string; name?: string } | undefined;
      if (!data?.uid || data.uid === myUserId) return;
      active.set(data.uid, {
        name: data.name || 'Участник',
        expiresAt: Date.now() + 3400
      });
      emitList();
    })
    .subscribe();

  return {
    notifyTyping: () => {
      const now = Date.now();
      if (now - lastSentAt < 1800) return;
      lastSentAt = now;
      void channel.send({
        type: 'broadcast',
        event: 'typing',
        payload: { uid: myUserId, name: myName || 'Участник' }
      });
    },
    destroy: () => {
      window.clearInterval(cleanupInterval);
      void sb.removeChannel(channel);
    }
  };
}

export interface MessageReadReceipt {
  user_id: string;
  full_name: string;
  avatar_url: string | null;
  read_at: string;
}

export async function fetchMessageReadReceipts(messageId: string): Promise<MessageReadReceipt[]> {
  const { data, error } = await sb.rpc('get_message_read_receipts', { p_message_id: messageId });
  if (error) throw new Error(error.message);
  return (data ?? []) as MessageReadReceipt[];
}

export interface UserPresenceRow {
  user_id: string;
  last_seen_at: string | null;
  hide_online_status: boolean;
}

export async function fetchUsersPresence(userIds: string[]): Promise<UserPresenceRow[]> {
  const clean = [...new Set(userIds.filter(Boolean))];
  if (clean.length === 0) return [];
  const { data, error } = await sb.rpc('get_users_presence', { p_user_ids: clean });
  if (error) throw new Error(error.message);
  return (data ?? []) as UserPresenceRow[];
}

export async function setHideOnlineStatus(hide: boolean): Promise<void> {
  const { error } = await sb.rpc('set_hide_online_status', { p_hide: hide });
  if (error) throw new Error(error.message);
}

export type ChatReportReason = 'spam' | 'harassment' | 'inappropriate' | 'other';

export interface BlockedChatUser {
  user_id: string;
  full_name: string;
  avatar_url: string | null;
  blocked_at: string;
}

export async function fetchMyBlockedUsers(): Promise<BlockedChatUser[]> {
  const { data, error } = await sb.rpc('get_my_blocked_users');
  if (error) throw new Error(error.message);
  return (data ?? []) as BlockedChatUser[];
}

export async function blockChatUser(targetUserId: string): Promise<void> {
  const { error } = await sb.rpc('block_chat_user', { p_target_user_id: targetUserId });
  if (error) throw new Error(error.message);
}

export async function unblockChatUser(targetUserId: string): Promise<void> {
  const { error } = await sb.rpc('unblock_chat_user', { p_target_user_id: targetUserId });
  if (error) throw new Error(error.message);
}

export async function reportChatContent(opts: {
  reportedUserId: string;
  roomId?: string | null;
  messageId?: string | null;
  reason: ChatReportReason;
  details?: string | null;
}): Promise<string> {
  const { data, error } = await sb.rpc('report_chat_content', {
    p_reported_user_id: opts.reportedUserId,
    p_room_id: opts.roomId || null,
    p_message_id: opts.messageId || null,
    p_reason: opts.reason,
    p_details: opts.details?.trim() || null
  });
  if (error) throw new Error(error.message);
  return String(data ?? '');
}
