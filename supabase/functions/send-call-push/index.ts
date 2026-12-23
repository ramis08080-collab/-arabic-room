import { createClient } from "npm:@supabase/supabase-js@2";

// ARABIC ROOM — Нативные входящие звонки на заблокированный экран:
// - iOS: Apple PushKit VoIP Push (APNs HTTP/2, ES256 JWT из секрета APNS_P8_B64) -> CallKit
// - Android: FCM HTTP v1 High-Priority Data-Only Push (из FCM_SERVICE_ACCOUNT_JSON) -> Full-Screen Call Activity

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });

function base64UrlEncode(input: Uint8Array | string): string {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function pemToDerBytes(pem: string): Uint8Array {
  const clean = pem
    .replace(/-----BEGIN PRIVATE KEY-----/g, "")
    .replace(/-----END PRIVATE KEY-----/g, "")
    .replace(/\s+/g, "");
  const bin = atob(clean);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

// --- Apple APNs ES256 JWT ---
async function buildApnsJwt(keyId: string, teamId: string, p8Base64: string): Promise<string> {
  const pem = atob(p8Base64.replace(/\s+/g, ""));
  const der = pemToDerBytes(pem);
  const key = await crypto.subtle.importKey(
    "pkcs8",
    der,
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"]
  );

  const header = base64UrlEncode(JSON.stringify({ alg: "ES256", kid: keyId }));
  const payload = base64UrlEncode(
    JSON.stringify({ iss: teamId, iat: Math.floor(Date.now() / 1000) })
  );
  const unsigned = `${header}.${payload}`;
  const sigBuf = await crypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" },
    key,
    new TextEncoder().encode(unsigned)
  );
  return `${unsigned}.${base64UrlEncode(new Uint8Array(sigBuf))}`;
}

// --- Google FCM OAuth2 Access Token ---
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
  const der = pemToDerBytes(sa.private_key);
  const cryptoKey = await crypto.subtle.importKey(
    "pkcs8",
    der,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", cryptoKey, new TextEncoder().encode(unsigned));
  const assertion = `${unsigned}.${base64UrlEncode(new Uint8Array(sig))}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(`FCM OAuth error: ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceRole = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const authHeader = req.headers.get("Authorization") || "";
    if (!authHeader.startsWith("Bearer ")) {
      return json({ error: "Необходима авторизация" }, 401);
    }

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const {
      data: { user },
      error: authErr,
    } = await userClient.auth.getUser();
    if (authErr || !user) return json({ error: "Сессия истекла" }, 401);

    const body = await req.json();
    const roomId = String(body.room_id || "").trim();
    const callId = String(body.call_id || "").trim();
    const callType = body.call_type === "video" ? "video" : "audio";
    const action = body.action === "cancel" ? "cancel" : "incoming";

    if (!roomId || !callId) {
      return json({ error: "room_id и call_id обязательны" }, 400);
    }

    // Strict RLS check: caller MUST have access to this chat room
    const { data: roomCheck, error: roomErr } = await userClient
      .from("chat_rooms")
      .select("id, kind, group_id, custom_title")
      .eq("id", roomId)
      .maybeSingle();

    if (roomErr || !roomCheck) {
      return json({ error: "Нет доступа к этому чату" }, 403);
    }

    const admin = createClient(supabaseUrl, serviceRole);

    const { data: callerProf } = await admin
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .maybeSingle();
    const callerName = String(callerProf?.full_name || "").trim() || "Участник";

    let recipientIds: string[] = [];
    let roomTitle = callerName;
    const isGroup = roomCheck.kind !== "direct";

    if (roomCheck.kind === "group" && roomCheck.group_id) {
      const [{ data: grp }, { data: grpMembers }] = await Promise.all([
        admin.from("groups").select("name, teacher_id").eq("id", roomCheck.group_id).maybeSingle(),
        admin.from("group_members").select("student_id").eq("group_id", roomCheck.group_id),
      ]);
      const set = new Set<string>();
      if (grp?.teacher_id) set.add(String(grp.teacher_id));
      for (const m of grpMembers ?? []) set.add(String(m.student_id));
      set.delete(user.id);
      recipientIds = [...set];
      roomTitle = grp?.name ? String(grp.name) : "Группа";
    } else {
      const { data: parts } = await admin
        .from("chat_participants")
        .select("user_id")
        .eq("room_id", roomId);
      const set = new Set<string>();
      for (const p of parts ?? []) set.add(String(p.user_id));
      set.delete(user.id);
      recipientIds = [...set];
      roomTitle =
        roomCheck.kind === "peer_group" && roomCheck.custom_title
          ? String(roomCheck.custom_title)
          : callerName;
    }

    if (!recipientIds.length) {
      return json({ voip_sent: 0, android_sent: 0, fallback_sent: 0 });
    }

    let voipSent = 0;
    let androidSent = 0;
    let fallbackSent = 0;
    const errors: string[] = [];

    // 1. iOS Native VoIP Push via APNs (wakes locked iPhone -> CallKit)
    const apnsKeyId = (Deno.env.get("APNS_KEY_ID") || "").trim();
    const apnsTeamId = (Deno.env.get("APNS_TEAM_ID") || "").trim();
    const apnsP8B64 = (Deno.env.get("APNS_P8_B64") || "").trim();
    const defaultBundleId = (Deno.env.get("APNS_BUNDLE_ID") || "ru.darulmaarif.arabicroom").trim();

    const { data: voipTokens } = await admin
      .from("user_voip_tokens")
      .select("user_id, token, sandbox, bundle_id")
      .in("user_id", recipientIds)
      .eq("platform", "ios");

    const usersWithVoip = new Set<string>();

    if (voipTokens?.length && apnsKeyId && apnsTeamId && apnsP8B64) {
      const apnsJwt = await buildApnsJwt(apnsKeyId, apnsTeamId, apnsP8B64);
      const staleVoip: string[] = [];
      const expiry = Math.floor(Date.now() / 1000) + 45;

      for (const row of voipTokens) {
        const host = row.sandbox ? "https://api.sandbox.push.apple.com" : "https://api.push.apple.com";
        const topic = `${(row.bundle_id || defaultBundleId).trim()}.voip`;
        const resp = await fetch(`${host}/3/device/${encodeURIComponent(row.token)}`, {
          method: "POST",
          headers: {
            authorization: `bearer ${apnsJwt}`,
            "apns-push-type": "voip",
            "apns-topic": topic,
            "apns-priority": "10",
            "apns-expiration": String(expiry),
            "content-type": "application/json",
          },
          body: JSON.stringify({
            aps: {},
            action,
            call_id: callId,
            room_id: roomId,
            room_title: roomTitle,
            caller_name: callerName,
            call_type: callType,
            is_group: isGroup,
          }),
        });

        if (resp.ok) {
          voipSent++;
          usersWithVoip.add(String(row.user_id));
        } else {
          const errTxt = await resp.text();
          if (resp.status === 410 || errTxt.includes("BadDeviceToken") || errTxt.includes("Unregistered")) {
            staleVoip.push(row.token);
          } else {
            errors.push(`APNs(${row.sandbox ? "sbx" : "prod"}): ${resp.status} ${errTxt.slice(0, 120)}`);
          }
        }
      }

      if (staleVoip.length) {
        await admin.from("user_voip_tokens").delete().in("token", staleVoip);
      }
    }

    // 2. Android High-Priority Data-Only FCM Push (wakes locked Android -> Full-Screen Call Activity)
    //    + Fallback standard push for non-Android devices without VoIP token
    const rawSa = Deno.env.get("FCM_SERVICE_ACCOUNT_JSON");
    if (rawSa) {
      const sa = JSON.parse(rawSa);
      const projectId = String(sa.project_id || "");
      const { data: devTokens } = await admin
        .from("device_tokens")
        .select("user_id, token, platform")
        .in("user_id", recipientIds);

      if (devTokens?.length && projectId) {
        const accessToken = await getGoogleAccessToken(sa);
        const endpoint = `https://fcm.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/messages:send`;
        const staleFcm: string[] = [];

        const dataPayload: Record<string, string> = {
          kind: "chat_call",
          action,
          call_id: callId,
          room_id: roomId,
          room_title: roomTitle,
          caller_name: callerName,
          call_type: callType,
          is_group: isGroup ? "1" : "0",
          target: "chat",
        };

        for (const row of devTokens) {
          const plat = String(row.platform || "").toLowerCase();
          if (plat === "android") {
            // Data-only high-priority push so Android calls FirebaseMessagingService.onMessageReceived even when killed/locked
            const resp = await fetch(endpoint, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                message: {
                  token: row.token,
                  data: dataPayload,
                  android: {
                    priority: "HIGH",
                    ttl: "45s",
                  },
                },
              }),
            });
            if (resp.ok) {
              androidSent++;
            } else {
              const errTxt = await resp.text();
              if (resp.status === 404 || errTxt.includes("UNREGISTERED")) {
                staleFcm.push(row.token);
              } else {
                errors.push(`FCM(android): ${resp.status} ${errTxt.slice(0, 100)}`);
              }
            }
          } else if (action === "incoming" && !usersWithVoip.has(String(row.user_id))) {
            // Fallback regular notification for iOS/Web devices without VoIP token
            const title = isGroup ? `📞 ${roomTitle}` : `📞 ${callerName}`;
            const msgBody =
              callType === "video"
                ? `${callerName} звонит по видеосвязи`
                : `${callerName} звонит…`;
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
                  data: dataPayload,
                  apns: { payload: { aps: { sound: "default" } } },
                },
              }),
            });
            if (resp.ok) {
              fallbackSent++;
            } else {
              const errTxt = await resp.text();
              if (resp.status === 404 || errTxt.includes("UNREGISTERED")) {
                staleFcm.push(row.token);
              }
            }
          }
        }

        if (staleFcm.length) {
          await admin.from("device_tokens").delete().in("token", staleFcm);
        }
      }
    }

    return json({
      voip_sent: voipSent,
      android_sent: androidSent,
      fallback_sent: fallbackSent,
      errors,
    });
  } catch (e: unknown) {
    return json({ error: String((e as Error)?.message ?? e) }, 500);
  }
});
