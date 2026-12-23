package ru.darulmaarif.arabicroom;

import android.app.Activity;
import android.app.KeyguardManager;
import android.app.NotificationManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.media.AudioAttributes;
import android.media.Ringtone;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.widget.LinearLayout;
import android.widget.TextView;
import com.getcapacitor.JSObject;

public class IncomingCallActivity extends Activity {
    public static final String ACTION_CANCEL_CALL = "ru.darulmaarif.arabicroom.ACTION_CANCEL_CALL";

    private Ringtone ringtone;
    private Vibrator vibrator;
    private String callId = "";
    private String roomId = "";
    private String roomTitle = "Arabic Room";
    private String callerName = "Звонок";
    private String callType = "audio";
    private boolean isGroup = false;

    private final BroadcastReceiver cancelReceiver = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            String targetId = intent.getStringExtra("call_id");
            if (targetId == null || targetId.isEmpty() || targetId.equals(callId)) {
                stopRinging();
                finish();
            }
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
        } else {
            getWindow().addFlags(
                WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
                    | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
                    | WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
            );
        }
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        Intent i = getIntent();
        callId = safeExtra(i, "call_id", "");
        roomId = safeExtra(i, "room_id", "");
        roomTitle = safeExtra(i, "room_title", "Arabic Room");
        callerName = safeExtra(i, "caller_name", roomTitle);
        callType = safeExtra(i, "call_type", "audio");
        isGroup = "1".equals(safeExtra(i, "is_group", "0"));

        setContentView(buildTelegramCallUi());
        startRinging();

        IntentFilter filter = new IntentFilter(ACTION_CANCEL_CALL);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            registerReceiver(cancelReceiver, filter, Context.RECEIVER_NOT_EXPORTED);
        } else {
            registerReceiver(cancelReceiver, filter);
        }
    }

    private String safeExtra(Intent intent, String key, String fallback) {
        if (intent == null) return fallback;
        String val = intent.getStringExtra(key);
        return (val != null && !val.trim().isEmpty()) ? val : fallback;
    }

    private int dp(int v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }

    private View buildTelegramCallUi() {
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER_HORIZONTAL);
        root.setPadding(dp(24), dp(72), dp(24), dp(48));

        GradientDrawable bg = new GradientDrawable(
            GradientDrawable.Orientation.TL_BR,
            new int[] { Color.parseColor("#8B5CF6"), Color.parseColor("#6862EC"), Color.parseColor("#4D7EF2") }
        );
        root.setBackground(bg);

        TextView subtitle = new TextView(this);
        subtitle.setText((callType.equals("video") ? "Входящий видеозвонок" : "Входящий звонок")
            + (isGroup ? " · " + roomTitle : ""));
        subtitle.setTextColor(Color.parseColor("#E6FFFFFF"));
        subtitle.setTextSize(15f);
        subtitle.setGravity(Gravity.CENTER);
        root.addView(subtitle);

        // Large green avatar circle
        TextView avatar = new TextView(this);
        String initial = callerName.isEmpty() ? "A" : callerName.substring(0, 1).toUpperCase();
        avatar.setText(initial);
        avatar.setTextColor(Color.WHITE);
        avatar.setTextSize(46f);
        avatar.setTypeface(null, Typeface.BOLD);
        avatar.setGravity(Gravity.CENTER);
        GradientDrawable avatarBg = new GradientDrawable();
        avatarBg.setShape(GradientDrawable.OVAL);
        avatarBg.setColor(Color.parseColor("#57CF57"));
        avatar.setBackground(avatarBg);
        LinearLayout.LayoutParams avLp = new LinearLayout.LayoutParams(dp(116), dp(116));
        avLp.topMargin = dp(48);
        root.addView(avatar, avLp);

        TextView nameTv = new TextView(this);
        nameTv.setText(callerName);
        nameTv.setTextColor(Color.WHITE);
        nameTv.setTextSize(28f);
        nameTv.setTypeface(null, Typeface.BOLD);
        nameTv.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams nameLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        nameLp.topMargin = dp(20);
        root.addView(nameTv, nameLp);

        View spacer = new View(this);
        LinearLayout.LayoutParams spLp = new LinearLayout.LayoutParams(1, 0, 1f);
        root.addView(spacer, spLp);

        LinearLayout actions = new LinearLayout(this);
        actions.setOrientation(LinearLayout.HORIZONTAL);
        actions.setGravity(Gravity.CENTER);

        actions.addView(buildCircleAction("✕", "Отклонить", "#FF3B30", v -> handleDecision("decline")));
        View gap = new View(this);
        actions.addView(gap, new LinearLayout.LayoutParams(dp(64), dp(1)));
        actions.addView(buildCircleAction("📞", "Принять", "#22C55E", v -> handleDecision("accept")));

        root.addView(actions);
        return root;
    }

    private View buildCircleAction(String symbol, String label, String hexColor, View.OnClickListener onClick) {
        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        col.setGravity(Gravity.CENTER_HORIZONTAL);
        col.setOnClickListener(onClick);

        TextView circle = new TextView(this);
        circle.setText(symbol);
        circle.setTextColor(Color.WHITE);
        circle.setTextSize(26f);
        circle.setTypeface(null, Typeface.BOLD);
        circle.setGravity(Gravity.CENTER);
        GradientDrawable cBg = new GradientDrawable();
        cBg.setShape(GradientDrawable.OVAL);
        cBg.setColor(Color.parseColor(hexColor));
        circle.setBackground(cBg);
        col.addView(circle, new LinearLayout.LayoutParams(dp(70), dp(70)));

        TextView lbl = new TextView(this);
        lbl.setText(label);
        lbl.setTextColor(Color.WHITE);
        lbl.setTextSize(14f);
        lbl.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams lLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.WRAP_CONTENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        lLp.topMargin = dp(10);
        col.addView(lbl, lLp);
        return col;
    }

    private void handleDecision(String decision) {
        stopRinging();
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) nm.cancel(IncomingCallFirebaseService.CALL_NOTIF_ID);

        JSObject payload = new JSObject();
        payload.put("action", decision);
        payload.put("call_id", callId);
        payload.put("room_id", roomId);
        payload.put("room_title", roomTitle);
        payload.put("caller_name", callerName);
        payload.put("call_type", callType);
        payload.put("is_group", isGroup);
        VoipCallPlugin.deliverCallAction(payload);

        if ("accept".equals(decision)) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                KeyguardManager km = (KeyguardManager) getSystemService(Context.KEYGUARD_SERVICE);
                if (km != null && km.isKeyguardLocked()) {
                    km.requestDismissKeyguard(this, null);
                }
            }
            Intent launch = new Intent(this, MainActivity.class);
            launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            startActivity(launch);
        }
        finish();
    }

    private void startRinging() {
        try {
            Uri uri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            ringtone = RingtoneManager.getRingtone(getApplicationContext(), uri);
            if (ringtone != null) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    ringtone.setLooping(true);
                }
                ringtone.setAudioAttributes(
                    new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                        .build()
                );
                ringtone.play();
            }
        } catch (Exception ignored) {}

        try {
            vibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            if (vibrator != null && vibrator.hasVibrator()) {
                long[] pattern = new long[] { 0, 500, 400, 500, 1000 };
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    vibrator.vibrate(VibrationEffect.createWaveform(pattern, 0));
                } else {
                    vibrator.vibrate(pattern, 0);
                }
            }
        } catch (Exception ignored) {}
    }

    private void stopRinging() {
        try {
            if (ringtone != null && ringtone.isPlaying()) ringtone.stop();
        } catch (Exception ignored) {}
        try {
            if (vibrator != null) vibrator.cancel();
        } catch (Exception ignored) {}
    }

    @Override
    protected void onDestroy() {
        stopRinging();
        try {
            unregisterReceiver(cancelReceiver);
        } catch (Exception ignored) {}
        super.onDestroy();
    }
}
