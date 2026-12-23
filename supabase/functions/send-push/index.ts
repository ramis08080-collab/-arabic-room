import { createClient } from "npm:@supabase/supabase-js@2";

// ARABIC ROOM — Серверная отправка Push-уведомлений (Android + iOS через FCM HTTP v1 API)
// Требует секрет Supabase: FCM_SERVICE_ACCOUNT_JSON (JSON сервисного аккаунта Firebase)

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

function base64UrlEncode(input: Uint8Array | string): string {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function getGoogleAccessToken(sa: { client_email: string; private_key: string }): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64UrlEncode(
    JSON.stringify({
      iss: sa.client_email,
      scope: "https://www.googleapis.com/auth/firebase.messaging",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    })
  );
  const unsigned = `${header}.${claim}`;

  const pem = sa.private_key
    .replace(/-----BEGIN PRIVATE KEY-----/g, "")
    .replace(/-----END PRIVATE KEY-----/g, "")
    .replace(/\s+/g, "");
  const keyBuf = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const cryptoKey = await crypto.subtle.importKey(
    "pkcs8",
    keyBuf,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = new Uint8Array(
    await crypto.subtle.sign("RSASSA-PKCS1-v1_5", cryptoKey, new TextEncoder().encode(unsigned))
  );
  const jwt = `${unsigned}.${base64UrlEncode(sig)}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  if (!res.ok) throw new Error(`Google OAuth token error: ${res.status} ${(await res.text()).slice(0, 160)}`);
  const data = await res.json();
  return String(data.access_token);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });

  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
    });

    const {
      data: { user },
    } = await userClient.auth.getUser();
    if (!user) return json({ error: "Необходима авторизация" }, 401);

    const body = await req.json().catch(() => ({}));
    const chatRoomId = typeof body.chat_room_id === "string" ? body.chat_room_id.trim() : "";

    let studentIds: string[] = [];
    let title = String(body.title || "Arabic Room").trim();
    let msgBody = String(body.body || "").trim();
    const extraData: Record<string, string> = {};

    if (chatRoomId) {
      // Verify caller has access to this chat room via their own RLS-scoped client
      const { data: roomCheck, error: roomErr } = await userClient
        .from("chat_rooms")
        .select("id, kind, group_id, custom_title")
        .eq("id", chatRoomId)
        .maybeSingle();

      if (roomErr || !roomCheck) {
        return json({ error: "Нет доступа к этому чату" }, 403);
      }

      const { data: senderProf } = await admin
        .from("profiles")
        .select("full_name")
        .eq("id", user.id)
        .maybeSingle();
      const senderName = String(senderProf?.full_name || "Участник").trim();

      if (roomCheck.kind === "group" && roomCheck.group_id) {
        const [{ data: grp }, { data: grpMembers }] = await Promise.all([
          admin.from("groups").select("name, teacher_id").eq("id", roomCheck.group_id).maybeSingle(),
          admin.from("group_members").select("student_id").eq("group_id", roomCheck.group_id),
        ]);
        const recipSet = new Set<string>();
        if (grp?.teacher_id) recipSet.add(String(grp.teacher_id));
        for (const m of grpMembers ?? []) recipSet.add(String(m.student_id));
        recipSet.delete(user.id);
        studentIds = [...recipSet];
        title = grp?.name ? `${senderName} · ${grp.name}` : senderName;
      } else {
        // direct or peer_group — strictly participants in chat_participants ONLY
        const { data: parts } = await admin
          .from("chat_participants")
          .select("user_id")
          .eq("room_id", chatRoomId);
        const recipSet = new Set<string>();
        for (const p of parts ?? []) recipSet.add(String(p.user_id));
        recipSet.delete(user.id);
        studentIds = [...recipSet];
        title =
          roomCheck.kind === "peer_group" && roomCheck.custom_title
            ? `${senderName} · ${roomCheck.custom_title}`
            : senderName;
      }

      if (!msgBody) msgBody = "📷 Фото";
      if (msgBody.length > 140) msgBody = `${msgBody.slice(0, 137)}…`;
      extraData.target = "chat";
      extraData.room_id = chatRoomId;
    } else {
      const { data: prof } = await admin.from("profiles").select("role").eq("id", user.id).single();
      if (prof?.role !== "admin" && prof?.role !== "teacher") {
        return json({ error: "Отправка push-уведомлений доступна только преподавателям и администраторам" }, 403);
      }
      studentIds = Array.isArray(body.student_ids) ? body.student_ids.map(String).filter(Boolean) : [];
      if (body.data && typeof body.data === "object") {
        for (const [k, v] of Object.entries(body.data)) {
          extraData[String(k)] = String(v ?? "");
        }
      }
    }

    if (!studentIds.length || !msgBody) {
      return json({ sent: 0, skipped: "Пустой список получателей или текст" });
    }

    const rawSa = Deno.env.get("FCM_SERVICE_ACCOUNT_JSON");
    if (!rawSa) {
      return json({
        sent: 0,
        configured: false,
        message: "Секрет FCM_SERVICE_ACCOUNT_JSON ещё не добавлен в Supabase Edge Function Secrets.",
      });
    }

    const sa = JSON.parse(rawSa);
    const projectId = String(sa.project_id || "");
    if (!projectId || !sa.client_email || !sa.private_key) {
      return json({ error: "Некорректный формат FCM_SERVICE_ACCOUNT_JSON" }, 400);
    }

    const { data: tokens, error: tokErr } = await admin
      .from("device_tokens")
      .select("token, platform")
      .in("user_id", studentIds);

    if (tokErr) return json({ error: tokErr.message }, 500);
    if (!tokens?.length) return json({ sent: 0, devices: 0 });

    const accessToken = await getGoogleAccessToken(sa);
    const endpoint = `https://fcm.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/messages:send`;

    let sent = 0;
    const staleTokens: string[] = [];
    const errors: string[] = [];

    for (const row of tokens) {
      const resp = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: {
            token: row.token,
            notification: { title, body: msgBody },
            data: extraData,
            apns: { payload: { aps: { sound: "default" } } },
            android: { priority: "high" },
          },
        }),
      });
      if (resp.ok) {
        sent++;
      } else {
        const errTxt = await resp.text();
        if (resp.status === 404 || errTxt.includes("UNREGISTERED")) {
          staleTokens.push(row.token);
        } else {
          errors.push(`${row.platform}: HTTP ${resp.status} ${errTxt.slice(0, 100)}`);
        }
      }
    }

    if (staleTokens.length > 0) {
      await admin.from("device_tokens").delete().in("token", staleTokens);
    }

    return json({ sent, devices: tokens.length, cleaned_stale: staleTokens.length, errors });
  } catch (e: any) {
    return json({ error: String(e?.message ?? e) }, 500);
  }
});
