import { createClient } from "npm:@supabase/supabase-js@2";

// ARABIC ROOM — Выдача LiveKit-токена для аудио- и видеозвонков внутри чата
// Секреты Supabase: LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET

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

async function signLiveKitJwt(
  apiKey: string,
  apiSecret: string,
  payload: Record<string, unknown>
): Promise<string> {
  const headerB64 = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payloadB64 = base64UrlEncode(JSON.stringify(payload));
  const unsigned = `${headerB64}.${payloadB64}`;

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(apiSecret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(unsigned));
  return `${unsigned}.${base64UrlEncode(new Uint8Array(sig))}`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const livekitUrl = (Deno.env.get("LIVEKIT_URL") || "").trim();
  const apiKey = (Deno.env.get("LIVEKIT_API_KEY") || "").trim();
  const apiSecret = (Deno.env.get("LIVEKIT_API_SECRET") || "").trim();

  if (!livekitUrl || !apiKey || !apiSecret) {
    return json({ error: "LiveKit не настроен на сервере" }, 500);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
  const authHeader = req.headers.get("Authorization") || "";
  if (!authHeader.startsWith("Bearer ")) {
    return json({ error: "Необходима авторизация" }, 401);
  }

  const userClient = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: authHeader } },
  });

  const {
    data: { user },
    error: authErr,
  } = await userClient.auth.getUser();

  if (authErr || !user) {
    return json({ error: "Сессия истекла" }, 401);
  }

  let body: { room_id?: string };
  try {
    body = await req.json();
  } catch {
    return json({ error: "Неверный формат запроса" }, 400);
  }

  const roomId = (body.room_id || "").trim();
  if (!roomId || !/^[0-9a-f-]{36}$/i.test(roomId)) {
    return json({ error: "Некорректный room_id" }, 400);
  }

  // RLS on chat_rooms enforces private.can_access_chat_room(room_id)
  const { data: roomRow, error: roomErr } = await userClient
    .from("chat_rooms")
    .select("id")
    .eq("id", roomId)
    .maybeSingle();

  if (roomErr || !roomRow) {
    return json({ error: "Нет доступа к звонку в этом чате" }, 403);
  }

  const { data: prof } = await userClient
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  const displayName = (prof?.full_name || "").trim() || "Участник";
  const roomName = `chat-${roomId}`;
  const nowSec = Math.floor(Date.now() / 1000);

  const token = await signLiveKitJwt(apiKey, apiSecret, {
    iss: apiKey,
    sub: user.id,
    name: displayName,
    metadata: JSON.stringify({ role: prof?.role || "student" }),
    nbf: nowSec - 10,
    exp: nowSec + 6 * 3600,
    video: {
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    },
  });

  return json({
    url: livekitUrl,
    token,
    roomName,
  });
});
