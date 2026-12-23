package ru.darulmaarif.arabicroom;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.os.Build;
import androidx.annotation.NonNull;
import androidx.core.app.NotificationCompat;
import com.capacitorjs.plugins.pushnotifications.PushNotificationsPlugin;
import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;
import java.util.Map;

public class IncomingCallFirebaseService extends FirebaseMessagingService {
    public static final int CALL_NOTIF_ID = 9001;
    private static final String CALL_CHANNEL_ID = "arabic_room_incoming_calls";

    @Override
    public void onNewToken(@NonNull String token) {
        super.onNewToken(token);
        PushNotificationsPlugin.onNewToken(token);
    }

    @Override
    public void onMessageReceived(@NonNull RemoteMessage remoteMessage) {
        Map<String, String> data = remoteMessage.getData();
        if ("chat_call".equals(data.get("kind"))) {
            handleIncomingCallData(data);
            return;
        }
        PushNotificationsPlugin.sendRemoteMessage(remoteMessage);
    }

    private void handleIncomingCallData(Map<String, String> data) {
        String action = data.get("action");
        String callId = data.get("call_id");
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);

        if ("cancel".equals(action)) {
            if (nm != null) nm.cancel(CALL_NOTIF_ID);
            Intent cancelIntent = new Intent(IncomingCallActivity.ACTION_CANCEL_CALL);
            cancelIntent.setPackage(getPackageName());
            if (callId != null) cancelIntent.putExtra("call_id", callId);
            sendBroadcast(cancelIntent);
            return;
        }

        ensureCallChannel(nm);

        Intent fullScreenIntent = new Intent(this, IncomingCallActivity.class);
        fullScreenIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        fullScreenIntent.putExtra("call_id", callId != null ? callId : "");
        fullScreenIntent.putExtra("room_id", data.get("room_id"));
        fullScreenIntent.putExtra("room_title", data.get("room_title"));
        fullScreenIntent.putExtra("caller_name", data.get("caller_name"));
        fullScreenIntent.putExtra("call_type", data.get("call_type"));
        fullScreenIntent.putExtra("is_group", data.get("is_group"));

        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent fullScreenPending = PendingIntent.getActivity(this, CALL_NOTIF_ID, fullScreenIntent, flags);

        String callerName = data.get("caller_name");
        if (callerName == null || callerName.isEmpty()) callerName = "Arabic Room";
        String callType = "video".equals(data.get("call_type")) ? "Входящий видеозвонок" : "Входящий звонок";

        NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CALL_CHANNEL_ID)
            .setSmallIcon(getApplicationInfo().icon)
            .setContentTitle(callerName)
            .setContentText(callType)
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setCategory(NotificationCompat.CATEGORY_CALL)
            .setAutoCancel(true)
            .setOngoing(true)
            .setTimeoutAfter(45000)
            .setFullScreenIntent(fullScreenPending, true)
            .setContentIntent(fullScreenPending);

        if (nm != null) {
            nm.notify(CALL_NOTIF_ID, builder.build());
        }
    }

    private void ensureCallChannel(NotificationManager nm) {
        if (nm == null || Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        if (nm.getNotificationChannel(CALL_CHANNEL_ID) != null) return;
        NotificationChannel ch = new NotificationChannel(
            CALL_CHANNEL_ID,
            "Входящие звонки",
            NotificationManager.IMPORTANCE_HIGH
        );
        ch.setDescription("Полноэкранные входящие звонки Arabic Room");
        ch.setLockscreenVisibility(android.app.Notification.VISIBILITY_PUBLIC);
        ch.enableVibration(true);
        ch.setSound(
            RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE),
            new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build()
        );
        nm.createNotificationChannel(ch);
    }
}
