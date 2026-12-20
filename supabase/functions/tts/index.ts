import { createClient } from "npm:@supabase/supabase-js@2";

// Озвучка слов и реплик через Azure Neural TTS (мужской голос: Саудовская Аравия Hamed; женский: Египет Salma).
// Секреты: AZURE_SPEECH_KEY, AZURE_SPEECH_REGION (Supabase → Edge Functions → Secrets).
// Если у записи заполнено поле tts, оно читается вместо ar. В tts можно писать
// {ph:IPA|арабский текст} — этот кусок будет произнесён по фонетической записи.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
const xml = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]!));
const toSsml = (s: string) => {
  let out = "", last = 0;
  for (const m of s.matchAll(/\{ph:([^|}]+)\|([^}]+)\}/g)) {
    out += xml(s.slice(last, m.index)) + `<phoneme alphabet='ipa' ph='${xml(m[1])}'>${xml(m[2])}</phoneme>`;
    last = (m.index ?? 0) + m[0].length;
  }
  return out + xml(s.slice(last));
};

const VOICES = { m: "ar-SA-HamedNeural", f: "ar-EG-SalmaNeural" };
const langOf = (v: string) => v.split("-").slice(0, 2).join("-");
const BATCH = 25;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const KEY = Deno.env.get("AZURE_SPEECH_KEY");
    const REGION = Deno.env.get("AZURE_SPEECH_REGION");
    if (!KEY || !REGION) return json({ error: "Ключ Azure ещё не добавлен в секреты Supabase (AZURE_SPEECH_KEY, AZURE_SPEECH_REGION)" }, 400);

    const url = Deno.env.get("SUPABASE_URL")!;
    const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
    const { data: { user } } = await userClient.auth.getUser();
    if (!user) return json({ error: "Нужно войти" }, 401);
    const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: prof } = await admin.from("profiles").select("role").eq("id", user.id).single();
    if (prof?.role !== "teacher") return json({ error: "Озвучивать может только учитель" }, 403);

    const body = await req.json().catch(() => ({}));
    const chapterId = Number(body.chapter_id);
    const rate = typeof body.rate === "string" ? body.rate : "-10%";
    // Одиночная переозвучка: { item: "w:12" } или { item: "l:5" }
    let items: { t: "w" | "l"; id: number; ar: string; voice: "m" | "f"; speaker?: string }[] = [];
    if (body.item) {
      const [t, id] = String(body.item).split(":");
      const tbl = t === "w" ? "words" : "dialog_lines";
      const { data } = await admin.from(tbl).select("*").eq("id", Number(id)).single();
      if (!data) return json({ error: "Не найдено" }, 404);
      items = [{ t: t as "w" | "l", id: data.id, ar: data.tts || data.ar, voice: data.voice ?? "m", speaker: data.speaker }];
    } else {
      if (!chapterId) return json({ error: "Нет chapter_id" }, 400);
      const [w, l] = await Promise.all([
        admin.from("words").select("id,ar,tts").eq("chapter_id", chapterId).is("audio_url", null).order("sort"),
        admin.from("dialog_lines").select("id,ar,tts,voice,speaker").eq("chapter_id", chapterId).is("audio_url", null).order("sort"),
      ]);
      items = [
        ...(w.data ?? []).map((x) => ({ t: "w" as const, id: x.id, ar: x.tts || x.ar, voice: "m" as const })),
        ...(l.data ?? []).map((x) => ({ t: "l" as const, id: x.id, ar: x.tts || x.ar, voice: x.voice, speaker: x.speaker })),
      ];
    }
    const total = items.length;
    const batch = items.slice(0, BATCH);
    let done = 0;
    const errors: string[] = [];
    for (const it of batch) {
      const pitch = it.speaker === "b" ? "-8%" : it.speaker === "c" ? "+6%" : "0%";
      const vname = VOICES[it.voice] ?? VOICES.m;
      const ssml = `<speak version='1.0' xml:lang='${langOf(vname)}'><voice name='${vname}'><prosody rate='${xml(rate)}' pitch='${pitch}'>${toSsml(it.ar)}</prosody></voice></speak>`;
      const r = await fetch(`https://${REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
        method: "POST",
        headers: { "Ocp-Apim-Subscription-Key": KEY, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3", "User-Agent": "arabic-room" },
        body: ssml,
      });
      if (!r.ok) { errors.push(`${it.t}:${it.id} — Azure ${r.status} ${(await r.text()).slice(0, 120)}`); if (r.status === 401 || r.status === 403) break; continue; }
      const audio = new Uint8Array(await r.arrayBuffer());
      const path = `tts/${it.t === "w" ? "words" : "lines"}/${it.id}.mp3`;
      const up = await admin.storage.from("audio").upload(path, audio, { contentType: "audio/mpeg", upsert: true });
      if (up.error) { errors.push(`${it.t}:${it.id} — ${up.error.message}`); continue; }
      const pub = admin.storage.from("audio").getPublicUrl(path).data.publicUrl + `?v=${Date.now()}`;
      await admin.from(it.t === "w" ? "words" : "dialog_lines").update({ audio_url: pub }).eq("id", it.id);
      done++;
    }
    return json({ done, remaining: Math.max(0, total - done - errors.length), total, errors });
  } catch (e: any) {
    return json({ error: String(e?.message ?? e) }, 500);
  }
});
