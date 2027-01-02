import { createClient } from "npm:@supabase/supabase-js@2";

// ARABIC ROOM — Автоматическая очистка голосовых и фото в чате старше 30 дней
// Удаляет файлы из Supabase Storage (chat-voice, chat-images) и помечает сообщения как media_expired = true

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const RETENTION_DAYS = 30;
const THROTTLE_HOURS = 12;

const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

function extractStoragePath(publicUrl: string | null, bucket: string): string | null {
  if (!publicUrl) return null;
  const marker = `/storage/v1/object/public/${bucket}/`;
  const idx = publicUrl.indexOf(marker);
  if (idx === -1) return null;
  return decodeURIComponent(publicUrl.slice(idx + marker.length).split("?")[0]);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });

  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

    // Require an authenticated Supabase user JWT (reject anonymous/bot calls)
    const authHeader = req.headers.get("Authorization") ?? "";
    const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: authHeader } },
    });
    const {
      data: { user },
    } = await userClient.auth.getUser();
    if (!user) return json({ error: "Unauthorized" }, 401);

    // Check throttle in app_settings so automatic client pings run cleanup at most once every 12 hours
    const body = await req.json().catch(() => ({}));
    const force = Boolean(body?.force);

    if (force) {
      const { data: prof } = await admin.from("profiles").select("role").eq("id", user.id).single();
      if (prof?.role !== "admin") return json({ error: "Forbidden" }, 403);
    }

    if (!force) {
      const { data: setting } = await admin
        .from("app_settings")
        .select("value")
        .eq("key", "chat_media_last_cleanup_at")
        .maybeSingle();
      const lastIso = typeof setting?.value === "string" ? setting.value : null;
      if (lastIso) {
        const elapsedHours = (Date.now() - new Date(lastIso).getTime()) / (1000 * 60 * 60);
        if (Number.isFinite(elapsedHours) && elapsedHours < THROTTLE_HOURS) {
          return json({ skipped: true, reason: "recently_cleaned", last_cleanup_at: lastIso });
        }
      }
    }

    const cutoffIso = new Date(Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000).toISOString();

    const { data: expiredRows, error: fetchErr } = await admin
      .from("chat_messages")
      .select("id, voice_url, attachment_url")
      .lt("created_at", cutoffIso)
      .or("voice_url.not.is.null,attachment_url.not.is.null")
      .limit(500);

    if (fetchErr) return json({ error: fetchErr.message }, 500);

    const voicePaths: string[] = [];
    const imagePaths: string[] = [];
    const expiredIds: string[] = [];

    for (const row of expiredRows ?? []) {
      expiredIds.push(String(row.id));
      const vp = extractStoragePath(row.voice_url, "chat-voice");
      if (vp) voicePaths.push(vp);
      const ip = extractStoragePath(row.attachment_url, "chat-images");
      if (ip) imagePaths.push(ip);
    }

    let removedVoice = 0;
    let removedImages = 0;

    if (voicePaths.length > 0) {
      const { error } = await admin.storage.from("chat-voice").remove(voicePaths);
      if (!error) removedVoice = voicePaths.length;
    }

    if (imagePaths.length > 0) {
      const { error } = await admin.storage.from("chat-images").remove(imagePaths);
      if (!error) removedImages = imagePaths.length;
    }

    if (expiredIds.length > 0) {
      await admin
        .from("chat_messages")
        .update({
          voice_url: null,
          voice_duration_sec: null,
          attachment_url: null,
          media_expired: true,
        })
        .in("id", expiredIds);
    }

    // Per-room custom auto-delete timer cleanup (messages + attached storage files)
    let autoDeletedMsgs = 0;
    const { data: autoRooms } = await admin
      .from("chat_rooms")
      .select("id, auto_delete_days")
      .not("auto_delete_days", "is", null);

    for (const rm of autoRooms ?? []) {
      const days = Number(rm.auto_delete_days);
      if (!Number.isFinite(days) || days <= 0) continue;
      const roomCutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
      const { data: oldMsgs } = await admin
        .from("chat_messages")
        .select("id, voice_url, attachment_url")
        .eq("room_id", rm.id)
        .lt("created_at", roomCutoff)
        .limit(500);
      if (!oldMsgs?.length) continue;

      const rmVoice: string[] = [];
      const rmImg: string[] = [];
      const rmIds: string[] = [];
      for (const m of oldMsgs) {
        rmIds.push(String(m.id));
        const vp = extractStoragePath(m.voice_url, "chat-voice");
        if (vp) rmVoice.push(vp);
        const ip = extractStoragePath(m.attachment_url, "chat-images");
        if (ip) rmImg.push(ip);
      }
      if (rmVoice.length) await admin.storage.from("chat-voice").remove(rmVoice);
      if (rmImg.length) await admin.storage.from("chat-images").remove(rmImg);
      const { error: delErr } = await admin.from("chat_messages").delete().in("id", rmIds);
      if (!delErr) autoDeletedMsgs += rmIds.length;
    }

    const nowIso = new Date().toISOString();
    await admin
      .from("app_settings")
      .upsert({ key: "chat_media_last_cleanup_at", value: nowIso }, { onConflict: "key" });

    return json({
      cleaned_messages: expiredIds.length,
      removed_voice: removedVoice,
      removed_images: removedImages,
      cutoff: cutoffIso,
    });
  } catch (e: any) {
    return json({ error: String(e?.message ?? e) }, 500);
  }
});
