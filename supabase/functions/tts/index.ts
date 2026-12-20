import { createClient } from "npm:@supabase/supabase-js@2";

// Озвучка слов, примеров, упражнений, реплик и слогов Уровня 0 через Azure Neural TTS,
// а также зеркалирование эталонного чтения Корана (шейх Махмуд Халиль аль-Хусари, Хафс) в Supabase Storage.
// Голоса классической литературной Фусхи: мужской ar-SA-HamedNeural, женский ar-SA-ZariyahNeural.
// Поддерживаемая разметка в tts_hint:
//   {ph:IPA|арабский текст} — точная фонетика IPA (в ar-SA используется гласная 'a'/'aː')
//   {br:250}                — пауза SSML <break time='250ms'/> без сглатывания конечной огласовки (вакфа)

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-tts-admin-token",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

const xml = (s: string) =>
  s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]!));

// Правило таджвида для имени Аллаха (لام لفظ الجلالة):
// Если перед «اللَّه» НЕ стоит кясра (ـِ) или буква ي (например, в بِسْمِ اللَّهِ / لِلَّهِ — мягкое чтение таркик),
// то после фатхи и даммы (بَارَكَ اللَّهُ, وَرَحْمَةُ اللَّهِ) или в начале речи заменяем фатху над шаддой
// на кинжальный алиф «اللّٰه» (\u0651\u0670), чтобы голосовой движок читал твёрдо (тафхым) без хамзы.
function applyTajweedAllah(text: string): string {
  return text.replace(/(^|[^\u0650\u064A\s])(\s*)الل(?:\u0651\u064E|\u064E\u0651)ه/g, (_, prev, sp) => {
    return `${prev}${sp}الل\u0651\u0670ه`;
  });
}

const toSsml = (rawInput: string) => {
  const s = applyTajweedAllah(rawInput);
  let out = "",
    last = 0;
  const tokenRe = /\{ph:([^|}]+)\|([^}]+)\}|\{br:(\d+)\}/g;
  for (const m of s.matchAll(tokenRe)) {
    out += xml(s.slice(last, m.index));
    if (m[3]) {
      out += `<break time='${m[3]}ms'/>`;
    } else {
      // В фонетическом наборе Azure ar-SA открытая гласная всегда кодируется как 'a' (не 'ɑ' U+0251)
      const cleanIpa = m[1].replace(/ɑ/g, "a");
      out += `<phoneme alphabet='ipa' ph='${xml(cleanIpa)}'>${xml(m[2])}</phoneme>`;
    }
    last = (m.index ?? 0) + m[0].length;
  }
  return out + xml(s.slice(last));
};

const VOICES = { m: "ar-SA-HamedNeural", f: "ar-SA-ZariyahNeural" };
const langOf = (v: string) => v.split("-").slice(0, 2).join("-");
const BATCH = 40;

interface TtsJob {
  kind: "w" | "we" | "l" | "ex" | "raw";
  id: number | string;
  text: string;
  voiceName: string;
  pitch: string;
  rate?: string;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });

  try {
    const KEY = Deno.env.get("AZURE_SPEECH_KEY");
    const REGION = Deno.env.get("AZURE_SPEECH_REGION");
    if (!KEY || !REGION) {
      return json(
        { error: "Секреты AZURE_SPEECH_KEY / AZURE_SPEECH_REGION не заданы в Supabase Edge Functions" },
        400
      );
    }

    const url = Deno.env.get("SUPABASE_URL")!;
    const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

    const cliSecret = Deno.env.get("TTS_ADMIN_TOKEN");
    const reqCliToken = req.headers.get("x-tts-admin-token");
    const isCliAuthorized = Boolean(cliSecret && reqCliToken && cliSecret === reqCliToken);

    if (!isCliAuthorized) {
      const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
        global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
      });
      const {
        data: { user },
      } = await userClient.auth.getUser();
      if (!user) return json({ error: "Необходима авторизация" }, 401);

      const { data: prof } = await admin.from("profiles").select("role").eq("id", user.id).single();
      if (prof?.role !== "admin" && prof?.role !== "teacher") {
        return json({ error: "Озвучка доступна только администратору или преподавателю" }, 403);
      }
    }

    const body = await req.json().catch(() => ({}));
    const lessonId = Number(body.lesson_id);
    const force = Boolean(body.force);
    const defaultRate = typeof body.rate === "string" ? body.rate : "-12%";

    if (Array.isArray(body.quran_sources)) {
      const qUrls: Record<string, string> = {};
      const qErrors: string[] = [];
      for (const q of body.quran_sources) {
        const sourceId = String(q.source_id);
        const ayahCode = String(q.ayah_code);
        const remoteUrl = `https://everyayah.com/data/Husary_128kbps/${ayahCode}.mp3`;
        const resp = await fetch(remoteUrl);
        if (!resp.ok) {
          qErrors.push(`${ayahCode}: HTTP ${resp.status}`);
          continue;
        }
        const bytes = new Uint8Array(await resp.arrayBuffer());
        const storagePath = `quran/${ayahCode}_husary.mp3`;
        const up = await admin.storage.from("audio").upload(storagePath, bytes, {
          contentType: "audio/mpeg",
          upsert: true,
        });
        if (up.error) {
          qErrors.push(`${ayahCode}: ${up.error.message}`);
          continue;
        }
        const pub = admin.storage.from("audio").getPublicUrl(storagePath).data.publicUrl + `?v=${Date.now()}`;
        qUrls[sourceId] = pub;
        await admin.from("islamic_sources").update({ audio_url: pub }).eq("id", sourceId);
      }
      return json({ done: Object.keys(qUrls).length, urls: qUrls, errors: qErrors });
    }

    let jobs: TtsJob[] = [];

    if (Array.isArray(body.raw_items)) {
      jobs = body.raw_items.map((x: any) => ({
        kind: "raw" as const,
        id: String(x.key),
        text: String(x.text),
        voiceName: x.voice === "f" ? VOICES.f : VOICES.m,
        pitch: typeof x.pitch === "string" ? x.pitch : "0%",
        rate: typeof x.rate === "string" ? x.rate : defaultRate,
      }));
    } else if (body.item) {
      const [kind, rawId] = String(body.item).split(":");
      const id = Number(rawId);
      if (kind === "w") {
        const { data } = await admin.from("words").select("*").eq("id", id).single();
        if (!data) return json({ error: "Слово не найдено" }, 404);
        jobs = [{ kind: "w", id, text: data.tts_hint || data.ar_vocalized, voiceName: VOICES.m, pitch: "0%" }];
      } else if (kind === "l") {
        const { data } = await admin
          .from("dialog_lines")
          .select("*, characters(tts_voice, tts_pitch)")
          .eq("id", id)
          .single();
        if (!data) return json({ error: "Реплика не найдена" }, 404);
        const ch = (data as any).characters;
        jobs = [
          {
            kind: "l",
            id,
            text: data.tts_hint || data.ar_vocalized,
            voiceName: ch?.tts_voice || (data.voice === "f" ? VOICES.f : VOICES.m),
            pitch: ch?.tts_pitch || (data.speaker_slot === "b" ? "-5%" : "0%"),
          },
        ];
      }
    } else if (lessonId) {
      const [lwRes, linesRes, exRes] = await Promise.all([
        admin.from("lesson_words").select("words(id, ar_vocalized, tts_hint, audio_url)").eq("lesson_id", lessonId),
        admin
          .from("dialog_lines")
          .select("id, ar_vocalized, tts_hint, voice, speaker_slot, audio_url, characters(tts_voice, tts_pitch)")
          .eq("lesson_id", lessonId)
          .order("sort"),
        admin
          .from("exercises")
          .select("id, type, prompt_ar, payload, audio_url")
          .eq("lesson_id", lessonId)
          .order("sort"),
      ]);

      const queryErr = lwRes.error || linesRes.error || exRes.error;
      if (queryErr) {
        return json({ error: `DB query error: ${queryErr.message}` }, 500);
      }

      const wordRows = ((lwRes.data ?? []) as any[])
        .map((r) => r.words)
        .filter((w) => w && (force || !w.audio_url));

      const allWordIds = ((lwRes.data ?? []) as any[]).map((r) => r.words?.id).filter(Boolean);
      let weRows: any[] = [];
      if (allWordIds.length > 0) {
        const weRes = await admin
          .from("word_examples")
          .select("id, ar_vocalized, tts_hint, audio_url")
          .in("word_id", allWordIds);
        weRows = (weRes.data ?? []).filter((we) => force || !we.audio_url);
      }

      const lineRows = (linesRes.data ?? []).filter((l) => force || !l.audio_url);
      const exRows = (exRes.data ?? []).filter((ex) => {
        if (!force && ex.audio_url) return false;
        const explicitTts = ex.payload?.tts_text;
        if (explicitTts) return true;
        const promptAr = String(ex.prompt_ar || "").trim();
        if (!promptAr || promptAr.includes("___") || promptAr.includes("...")) return false;
        return true;
      });

      jobs = [
        ...wordRows.map((w) => ({
          kind: "w" as const,
          id: w.id,
          text: w.tts_hint || w.ar_vocalized,
          voiceName: VOICES.m,
          pitch: "0%",
        })),
        ...weRows.map((we) => ({
          kind: "we" as const,
          id: we.id,
          text: we.tts_hint || we.ar_vocalized,
          voiceName: VOICES.m,
          pitch: "0%",
        })),
        ...lineRows.map((l: any) => {
          const ch = l.characters;
          const fallbackVoice = l.voice === "f" ? VOICES.f : VOICES.m;
          return {
            kind: "l" as const,
            id: l.id,
            text: l.tts_hint || l.ar_vocalized,
            voiceName: ch?.tts_voice || fallbackVoice,
            pitch: ch?.tts_pitch || (l.speaker_slot === "b" ? "-5%" : "0%"),
          };
        }),
        ...exRows.map((ex) => {
          const text = String(ex.payload?.tts_text || ex.prompt_ar).trim();
          const isFemale = text.includes("تَفَضَّلي") || text.includes("تَفَضَّلِي");
          return {
            kind: "ex" as const,
            id: ex.id,
            text,
            voiceName: isFemale ? VOICES.f : VOICES.m,
            pitch: "0%",
          };
        }),
      ];
    } else {
      return json({ error: "Передайте lesson_id, item, raw_items или quran_sources" }, 400);
    }

    const total = jobs.length;
    const batch = jobs.slice(0, BATCH);
    let done = 0;
    const errors: string[] = [];
    const urls: Record<string, string> = {};

    for (const it of batch) {
      const vname = it.voiceName || VOICES.m;
      const itemRate = it.rate || defaultRate;
      const ssml = `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='${langOf(
        vname
      )}'><voice name='${xml(vname)}'><prosody rate='${xml(itemRate)}' pitch='${xml(it.pitch)}'>${toSsml(
        it.text
      )}</prosody></voice></speak>`;

      const r = await fetch(`https://${REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
        method: "POST",
        headers: {
          "Ocp-Apim-Subscription-Key": KEY,
          "Content-Type": "application/ssml+xml",
          "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
          "User-Agent": "arabic-room",
        },
        body: ssml,
      });

      if (!r.ok) {
        errors.push(`${it.kind}:${it.id} — Azure ${r.status} ${(await r.text()).slice(0, 140)}`);
        if (r.status === 401 || r.status === 403) break;
        continue;
      }

      const audio = new Uint8Array(await r.arrayBuffer());
      const folder =
        it.kind === "w"
          ? "words"
          : it.kind === "we"
          ? "word_examples"
          : it.kind === "l"
          ? "lines"
          : it.kind === "ex"
          ? "exercises"
          : "alpha";
      const path = `tts/${folder}/${it.id}.mp3`;

      const up = await admin.storage.from("audio").upload(path, audio, {
        contentType: "audio/mpeg",
        upsert: true,
      });
      if (up.error) {
        errors.push(`${it.kind}:${it.id} — ${up.error.message}`);
        continue;
      }

      const pub = admin.storage.from("audio").getPublicUrl(path).data.publicUrl + `?v=${Date.now()}`;
      urls[`${it.kind}:${it.id}`] = pub;

      if (it.kind === "w") {
        await admin.from("words").update({ audio_url: pub }).eq("id", it.id);
      } else if (it.kind === "we") {
        await admin.from("word_examples").update({ audio_url: pub }).eq("id", it.id);
      } else if (it.kind === "l") {
        await admin.from("dialog_lines").update({ audio_url: pub }).eq("id", it.id);
      } else if (it.kind === "ex") {
        await admin.from("exercises").update({ audio_url: pub }).eq("id", it.id);
      }
      done++;
    }

    return json({ done, remaining: Math.max(0, total - done - errors.length), total, urls, errors });
  } catch (e: any) {
    return json({ error: String(e?.message ?? e) }, 500);
  }
});
