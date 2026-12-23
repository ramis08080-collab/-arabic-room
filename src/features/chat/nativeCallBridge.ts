import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';
import { sb } from '../../core/supabase';
import type { CallType } from './chatCallApi';

export interface NativeCallActionPayload {
  action: 'accept' | 'decline' | 'end';
  call_id: string;
  room_id?: string;
  room_title?: string;
  caller_name?: string;
  call_type?: CallType;
  is_group?: boolean;
}

interface VoipTokenPayload {
  token: string;
  platform: 'ios' | 'android' | 'ios_apns';
  sandbox?: boolean;
  bundleId?: string;
}

interface VoipCallPluginInterface {
  getVoipToken(): Promise<VoipTokenPayload>;
  getApnsAlertToken(): Promise<VoipTokenPayload>;
  consumePendingCallAction(): Promise<{ action?: NativeCallActionPayload }>;
  setSpeakerphone(options: { enabled: boolean }): Promise<void>;
  endCall(options: { callId?: string }): Promise<void>;
  addListener(
    eventName: 'voipToken',
    listenerFunc: (data: VoipTokenPayload) => void
  ): Promise<PluginListenerHandle>;
  addListener(
    eventName: 'apnsAlertToken',
    listenerFunc: (data: VoipTokenPayload) => void
  ): Promise<PluginListenerHandle>;
  addListener(
    eventName: 'callAction',
    listenerFunc: (data: NativeCallActionPayload) => void
  ): Promise<PluginListenerHandle>;
}

const VoipCall = registerPlugin<VoipCallPluginInterface>('VoipCall');

async function saveVoipTokenToDb(userId: string, payload: VoipTokenPayload): Promise<void> {
  const token = (payload.token || '').trim();
  if (!token || payload.platform !== 'ios') return;
  try {
    await sb.from('user_voip_tokens').upsert(
      {
        user_id: userId,
        token,
        platform: 'ios',
        sandbox: Boolean(payload.sandbox),
        bundle_id: payload.bundleId || null,
        updated_at: new Date().toISOString()
      },
      { onConflict: 'user_id,token' }
    );
  } catch {
    // ignore transient DB error
  }
}

async function saveApnsAlertTokenToDb(userId: string, payload: VoipTokenPayload): Promise<void> {
  const token = (payload.token || '').trim();
  if (!token) return;
  try {
    await sb.from('device_tokens').upsert(
      {
        token,
        user_id: userId,
        platform: 'ios_apns',
        apns_sandbox: Boolean(payload.sandbox),
        bundle_id: payload.bundleId || null,
        updated_at: new Date().toISOString()
      },
      { onConflict: 'token' }
    );
  } catch {
    // ignore transient DB error
  }
}

export function setNativeSpeakerphone(enabled: boolean): void {
  if (!Capacitor.isNativePlatform()) return;
  void VoipCall.setSpeakerphone({ enabled }).catch(() => {});
}

export function notifyNativeEndCall(callId?: string): void {
  if (!Capacitor.isNativePlatform()) return;
  void VoipCall.endCall({ callId }).catch(() => {});
}

export function initNativeVoipCalls(
  userId: string,
  onCallAction: (payload: NativeCallActionPayload) => void
): () => void {
  if (!Capacitor.isNativePlatform()) {
    return () => {};
  }

  const handles: PluginListenerHandle[] = [];
  let disposed = false;

  const setup = async () => {
    try {
      const tok = await VoipCall.getVoipToken();
      if (!disposed && tok?.token) {
        await saveVoipTokenToDb(userId, tok);
      }
    } catch {
      // plugin unavailable on this platform
    }

    try {
      const apnsTok = await VoipCall.getApnsAlertToken();
      if (!disposed && apnsTok?.token) {
        await saveApnsAlertTokenToDb(userId, apnsTok);
      }
    } catch {
      // ignore
    }

    try {
      const h1 = await VoipCall.addListener('voipToken', (data) => {
        if (!disposed) void saveVoipTokenToDb(userId, data);
      });
      if (disposed) void h1.remove();
      else handles.push(h1);
    } catch {
      // ignore
    }

    try {
      const hApns = await VoipCall.addListener('apnsAlertToken', (data) => {
        if (!disposed) void saveApnsAlertTokenToDb(userId, data);
      });
      if (disposed) void hApns.remove();
      else handles.push(hApns);
    } catch {
      // ignore
    }

    try {
      const h2 = await VoipCall.addListener('callAction', (data) => {
        if (!disposed && data?.action) {
          onCallAction(data);
        }
      });
      if (disposed) void h2.remove();
      else handles.push(h2);
    } catch {
      // ignore
    }

    try {
      const pending = await VoipCall.consumePendingCallAction();
      if (!disposed && pending?.action?.action) {
        onCallAction(pending.action);
      }
    } catch {
      // ignore
    }
  };

  void setup();

  return () => {
    disposed = true;
    handles.forEach((h) => {
      void h.remove();
    });
    handles.length = 0;
  };
}
