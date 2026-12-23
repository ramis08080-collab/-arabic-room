package ru.darulmaarif.arabicroom;

import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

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
        // Android uses FCM data-only high-priority push via existing device_tokens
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
    public void endCall(PluginCall call) {
        Context ctx = getContext();
        if (ctx != null) {
            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) nm.cancel(IncomingCallFirebaseService.CALL_NOTIF_ID);
            Intent cancelIntent = new Intent(IncomingCallActivity.ACTION_CANCEL_CALL);
            cancelIntent.setPackage(ctx.getPackageName());
            ctx.sendBroadcast(cancelIntent);
        }
        call.resolve();
    }
}
