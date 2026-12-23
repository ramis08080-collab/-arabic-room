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

  // Notify locked/offline iPhones (APNs VoIP -> CallKit) and Androids (FCM Data -> Full-Screen Call)
  if (!row.joined_existing) {
    void sb.functions
      .invoke('send-call-push', {
        body: {
          room_id: roomId,
          call_id: row.id,
          call_type: callType,
          action: 'incoming'
        }
      })
      .catch(() => {});
  }

  return row;
}

export function sendCallCancelPush(roomId: string, callId: string): void {
  void sb.functions
    .invoke('send-call-push', {
      body: {
        room_id: roomId,
        call_id: callId,
        action: 'cancel'
      }
    })
    .catch(() => {});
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

export async function hideCallHistoryItem(callId: string): Promise<void> {
  const { error } = await sb.rpc('hide_call_history_item', { p_call_id: callId });
  if (error) throw new Error(error.message);
}

export async function clearMyCallHistory(): Promise<void> {
  const { error } = await sb.rpc('clear_my_call_history');
  if (error) throw new Error(error.message);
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
