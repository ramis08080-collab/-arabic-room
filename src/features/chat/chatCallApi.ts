import type { RealtimeChannel } from '@supabase/supabase-js';
import { sb } from '../../core/supabase';

export type CallType = 'audio' | 'video';

export interface ActiveChatCall {
  id: string;
  room_id: string;
  room_kind: 'group' | 'direct' | 'peer_group';
  room_title: string;
  started_by: string;
  caller_name: string;
  call_type: CallType;
  status: 'ringing' | 'active' | 'ended' | 'missed' | 'declined';
  participant_count: number;
  is_in_call: boolean;
  started_at: string;
}

export interface StartCallResult {
  id: string;
  room_id: string;
  started_by: string;
  call_type: CallType;
  status: string;
  participant_ids: string[];
  started_at: string;
  joined_existing: boolean;
}

export interface LiveKitTokenResponse {
  url: string;
  token: string;
  roomName: string;
}

export interface CallHistoryItem {
  id: string;
  room_id: string;
  room_kind: 'group' | 'direct' | 'peer_group';
  title: string;
  peer_id: string | null;
  started_by: string;
  direction: 'outgoing' | 'incoming';
  call_type: CallType;
  status: 'ringing' | 'active' | 'ended' | 'missed' | 'declined';
  duration_sec: number;
  started_at: string;
}

export async function fetchCallHistory(limit = 50): Promise<CallHistoryItem[]> {
  const { data, error } = await sb.rpc('get_my_call_history', { p_limit: limit });
  if (error) throw new Error(error.message);
  return (data || []) as CallHistoryItem[];
}

export async function startChatCall(roomId: string, callType: CallType): Promise<StartCallResult> {
  const { data, error } = await sb.rpc('start_chat_call', {
    p_room_id: roomId,
    p_call_type: callType
  });
  if (error) throw new Error(error.message);
  const row = (Array.isArray(data) ? data[0] : data) as StartCallResult | undefined;
  if (!row) throw new Error('Не удалось начать звонок');

  // Notify offline/locked participants via push notification (non-blocking)
  if (!row.joined_existing) {
    const title = callType === 'video' ? '📹 Входящий видеозвонок' : '📞 Входящий звонок';
    const body = callType === 'video' ? 'Нажмите, чтобы присоединиться к видеозвонку' : 'Нажмите, чтобы ответить на звонок';
    void sb.functions
      .invoke('send-push', {
        body: {
          chat_room_id: roomId,
          title,
          body,
          data: {
            kind: 'chat_call',
            chat_room_id: roomId,
            call_id: row.id,
            call_type: callType
          }
        }
      })
      .catch(() => {});
  }

  return row;
}

export async function joinChatCall(callId: string): Promise<void> {
  const { error } = await sb.rpc('join_chat_call', { p_call_id: callId });
  if (error) throw new Error(error.message);
}

export async function leaveChatCall(callId: string): Promise<void> {
  const { error } = await sb.rpc('leave_chat_call', { p_call_id: callId });
  if (error) throw new Error(error.message);
}

export async function declineChatCall(callId: string): Promise<void> {
  const { error } = await sb.rpc('decline_chat_call', { p_call_id: callId });
  if (error) throw new Error(error.message);
}

export async function fetchActiveChatCalls(): Promise<ActiveChatCall[]> {
  const { data, error } = await sb.rpc('get_active_chat_calls');
  if (error) throw new Error(error.message);
  return (data || []) as ActiveChatCall[];
}

export async function fetchLiveKitCallToken(roomId: string): Promise<LiveKitTokenResponse> {
  const { data, error } = await sb.functions.invoke('livekit-call-token', {
    body: { room_id: roomId }
  });
  if (error) {
    throw new Error(error.message || 'Не удалось получить токен звонка');
  }
  const res = data as Partial<LiveKitTokenResponse> & { error?: string };
  if (res.error) throw new Error(res.error);
  if (!res.url || !res.token) {
    throw new Error('Некорректный ответ сервера звонков');
  }
  return {
    url: res.url,
    token: res.token,
    roomName: res.roomName || `chat-${roomId}`
  };
}

export function subscribeChatCallsRealtime(onChange: () => void): () => void {
  const channel: RealtimeChannel = sb
    .channel(`ar-chat-calls-${Math.random().toString(36).slice(2, 9)}`)
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'chat_calls' },
      () => {
        onChange();
      }
    )
    .subscribe();

  return () => {
    void sb.removeChannel(channel);
  };
}
