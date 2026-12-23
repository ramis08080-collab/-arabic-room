package ru.darulmaarif.arabicroom;

import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.media.AudioDeviceInfo;
import android.media.AudioManager;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.List;

@CapacitorPlugin(name = "VoipCall")
public class VoipCallPlugin extends Plugin {
    private static VoipCallPlugin activeInstance = null;
    private static JSObject pendingAction = null;

    @Override
    public void load() {
        activeInstance = this;
    }

    public static void deliverCallAction(JSObject payload) {
        pendingAction = payload;
        if (activeInstance != null) {
            activeInstance.notifyListeners("callAction", payload, true);
        }
    }

    @PluginMethod
    public void getVoipToken(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("token", "");
        ret.put("platform", "android");
        ret.put("sandbox", false);
        call.resolve(ret);
    }

    @PluginMethod
    public void getApnsAlertToken(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("token", "");
        ret.put("platform", "android");
        ret.put("sandbox", false);
        call.resolve(ret);
    }

    @PluginMethod
    public void consumePendingCallAction(PluginCall call) {
        JSObject ret = new JSObject();
        if (pendingAction != null) {
            ret.put("action", pendingAction);
            pendingAction = null;
        }
        call.resolve(ret);
    }

    @PluginMethod
    public void consumePendingPushTap(PluginCall call) {
        call.resolve(new JSObject());
    }

    @PluginMethod
    public void setSpeakerphone(PluginCall call) {
        boolean enabled = Boolean.TRUE.equals(call.getBoolean("enabled", false));
        Context ctx = getContext();
        if (ctx != null) {
            try {
                AudioManager am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
                if (am != null) {
                    am.setMode(AudioManager.MODE_IN_COMMUNICATION);
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                        int desiredType = enabled
                            ? AudioDeviceInfo.TYPE_BUILTIN_SPEAKER
                            : AudioDeviceInfo.TYPE_BUILTIN_EARPIECE;
                        List<AudioDeviceInfo> devices = am.getAvailableCommunicationDevices();
                        AudioDeviceInfo target = null;
                        for (AudioDeviceInfo dev : devices) {
                            if (dev.getType() == desiredType) {
                                target = dev;
                                break;
                            }
                        }
                        if (target != null) {
                            am.setCommunicationDevice(target);
                        } else {
                            am.clearCommunicationDevice();
                        }
                    } else {
                        am.setSpeakerphoneOn(enabled);
                    }
                }
            } catch (Exception ignored) {}
        }
        call.resolve();
    }

    @PluginMethod
    public void setMediaPlaybackMode(PluginCall call) {
        Context ctx = getContext();
        if (ctx != null) {
            try {
                AudioManager am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
                if (am != null) {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                        am.clearCommunicationDevice();
                    } else {
                        am.setSpeakerphoneOn(false);
                    }
                    am.setMode(AudioManager.MODE_NORMAL);
                }
            } catch (Exception ignored) {}
        }
        call.resolve();
    }

    @PluginMethod
    public void endCall(PluginCall call) {
        Context ctx = getContext();
        if (ctx != null) {
            try {
                AudioManager am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
                if (am != null) {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                        am.clearCommunicationDevice();
                    } else {
                        am.setSpeakerphoneOn(false);
                    }
                    am.setMode(AudioManager.MODE_NORMAL);
                }
            } catch (Exception ignored) {}

            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) nm.cancel(IncomingCallFirebaseService.CALL_NOTIF_ID);
            Intent cancelIntent = new Intent(IncomingCallActivity.ACTION_CANCEL_CALL);
            cancelIntent.setPackage(ctx.getPackageName());
            ctx.sendBroadcast(cancelIntent);
        }
        call.resolve();
    }
}
