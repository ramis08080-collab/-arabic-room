import { createClient } from "npm:@supabase/supabase-js@2";

// ARABIC ROOM — Облачная аудиостудия (ElevenLabs v4 + Azure Neural TTS) + зеркалирование чтецов Корана
// Поддерживаемые классические голоса Фусхи:
//   ElevenLabs v4 (мужские, эталонный тафхым): el:TL2AdQgi37ZHBi9kafrE (Mohammed), el:BrKeRgI6Ivb2zWjD6qte (Celil), el:AaPQgKx5hTECmrEMhiZn (Mahmoud)
//   Azure Neural: ar-SA-HamedNeural, ar-QA-MoazNeural, ar-JO-TaimNeural, ar-OM-AbdullahNeural, ar-SA-ZariyahNeural, ar-QA-AmalNeural
// Разметка в tts_hint:
//   {ph:IPA|арабский текст} — точечная фонетика IPA для Azure (для ElevenLabs автоматически очищается до чистого огласованного текста)
//   {br:250}                — пауза SSML <break time='250ms'/>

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
// После фатхи, даммы или в начале фразы заменяем обычную фатху над шаддой на кинжальный алиф «اللّٰه»,
// чтобы голосовой движок читал твёрдо (тафхым) и слитно без хамзы. После кясры (بِسْمِ اللَّهِ) оставляем мягко.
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
      const cleanIpa = m[1].replace(/ɑ/g, "a");
      out += `<phoneme alphabet='ipa' ph='${xml(cleanIpa)}'>${xml(m[2])}</phoneme>`;
    }
    last = (m.index ?? 0) + m[0].length;
  }
  return out + xml(s.slice(last));
};

// Очистка разметки tts_hint для ElevenLabs v4: оставляем чистый огласованный арабский текст со стандартным «اللَّه»
function toElevenLabsText(rawInput: string): string {
  return rawInput
    .replace(/\{ph:[^|}]+\|([^}]+)\}/g, "$1")
    .replace(/\{br:\d+\}/g, "، ")
    .replace(/الل\u0651\u0670ه/g, "الل\u0651\u064Eه")
    .replace(/\s+/g, " ")
    .trim();
}

const DEFAULT_VOICES = { m: "el:TL2AdQgi37ZHBi9kafrE", f: "el:brtiSvnurnJNVsq4iW0N" };
const resolveVoice = (v: unknown, fallbackGender: "m" | "f" = "m"): string => {
  if (typeof v === "string" && (v.startsWith("el:") || v.includes("Neural"))) return v;
  if (v === "f") return DEFAULT_VOICES.f;
  if (v === "m") return DEFAULT_VOICES.m;
  return DEFAULT_VOICES[fallbackGender];
};
const langOf = (v: string) => v.split("-").slice(0, 2).join("-");
const BATCH = 40;

interface TtsJob {
  kind: "w" | "we" | "l" | "ex" | "raw";
  id: number | string;
  text: string;
  voiceName: string;
  pitch: string;
  rate?: string;
  lessonIdToBump?: number | null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });

  try {
    const KEY = Deno.env.get("AZURE_SPEECH_KEY");
    const REGION = Deno.env.get("AZURE_SPEECH_REGION");
    const EL_KEY = Deno.env.get("ELEVENLABS_API_KEY");
    if (!KEY && !EL_KEY) {
      return json(
        { error: "Не заданы ключи озвучки AZURE_SPEECH_KEY / ELEVENLABS_API_KEY в секретах Supabase" },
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

    // Синтез одной реплики через ElevenLabs v4 без записи промежуточного файла в Storage (для сборки «فَهْمُ الْمَسْمُوعِ»)
    if (body.synth_line && typeof body.synth_line.text === "string") {
      if (!EL_KEY) return json({ error: "Не задан секрет ELEVENLABS_API_KEY" }, 400);
      const vname = resolveVoice(body.synth_line.voice, "m");
      const voiceId = vname.startsWith("el:") ? vname.slice(3).trim() : DEFAULT_VOICES.m.slice(3);
      const elText = toElevenLabsText(body.synth_line.text);
      const r = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`,
        {
          method: "POST",
          headers: {
            "xi-api-key": EL_KEY,
            "Content-Type": "application/json",
            Accept: "audio/mpeg",
          },
          body: JSON.stringify({
            text: elText,
            model_id: "eleven_v4",
            language_code: "ar",
            voice_settings: {
              stability: 0.65,
              similarity_boost: 0.8,
            },
          }),
        }
      );
      if (!r.ok) {
        return json({ error: `ElevenLabs ${r.status}: ${(await r.text()).slice(0, 200)}` }, 502);
      }
      const bytes = new Uint8Array(await r.arrayBuffer());
      return new Response(bytes, {
        status: 200,
        headers: { ...CORS, "Content-Type": "audio/mpeg" },
      });
    }

    // Загрузка готового склеенного MP3 для раздела «فَهْمُ الْمَسْمُوعِ» в audio/listening/<code>.mp3
    if (body.upload_listening && typeof body.upload_listening.code === "string" && typeof body.upload_listening.mp3_base64 === "string") {
      const code = body.upload_listening.code.trim();
      if (!/^[a-z0-9_]+$/.test(code)) {
        return json({ error: "Недопустимый code для audio/listening" }, 400);
      }
      const binStr = atob(body.upload_listening.mp3_base64);
      const bytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
      const storagePath = `listening/${code}.mp3`;
      const up = await admin.storage.from("audio").upload(storagePath, bytes, {
        contentType: "audio/mpeg",
        upsert: true,
      });
      if (up.error) return json({ error: up.error.message }, 500);
      const pub = admin.storage.from("audio").getPublicUrl(storagePath).data.publicUrl;
      return json({ ok: true, path: storagePath, url: pub });
    }

    const lessonId = Number(body.lesson_id);
    const force = Boolean(body.force);
    const defaultRate = typeof body.rate === "string" ? body.rate : "-12%";
    const voiceOverride = typeof body.voice_override === "string" ? body.voice_override : null;

    // Зеркалирование подлинного чтения аятов Корана (шейх Махмуд Халиль аль-Хусари)
    // Поддерживает один аят ("017078") или несколько через запятую ("103001,103002,103003")
    if (Array.isArray(body.quran_sources)) {
      const qUrls: Record<string, string> = {};
      const qErrors: string[] = [];
      for (const q of body.quran_sources) {
        const sourceId = String(q.source_id);
        const codes = String(q.ayah_code)
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean);
        if (!codes.length) continue;

        const chunks: Uint8Array[] = [];
        let fetchFailed = false;
        for (let idx = 0; idx < codes.length; idx++) {
          const code = codes[idx];
          const remoteUrl = `https://everyayah.com/data/Husary_128kbps/${code}.mp3`;
          const resp = await fetch(remoteUrl);
          if (!resp.ok) {
            qErrors.push(`${code}: HTTP ${resp.status}`);
            fetchFailed = true;
            break;
          }
          let chunk = new Uint8Array(await resp.arrayBuffer());
          // Для последующих аятов в склейке убираем заголовок ID3v2, если он есть
          if (idx > 0 && chunk.length > 10 && chunk[0] === 0x49 && chunk[1] === 0x44 && chunk[2] === 0x33) {
            const id3Size =
              ((chunk[6] & 0x7f) << 21) |
              ((chunk[7] & 0x7f) << 14) |
              ((chunk[8] & 0x7f) << 7) |
              (chunk[9] & 0x7f);
            chunk = chunk.subarray(Math.min(chunk.length, 10 + id3Size));
          }
          chunks.push(chunk);
        }
        if (fetchFailed) continue;

        const totalLen = chunks.reduce((s, c) => s + c.length, 0);
        const bytes = new Uint8Array(totalLen);
        let off = 0;
        for (const c of chunks) {
          bytes.set(c, off);
          off += c.length;
        }

        const fileKey = codes.length > 1 ? `${codes[0]}_${codes[codes.length - 1]}` : codes[0];
        const storagePath = `quran/${fileKey}_husary.mp3`;
        const up = await admin.storage.from("audio").upload(storagePath, bytes, {
          contentType: "audio/mpeg",
          upsert: true,
        });
        if (up.error) {
          qErrors.push(`${fileKey}: ${up.error.message}`);
          continue;
        }
        const pub = admin.storage.from("audio").getPublicUrl(storagePath).data.publicUrl + `?v=${Date.now()}`;
        qUrls[sourceId] = pub;
        await admin.from("islamic_sources").update({ audio_url: pub }).eq("id", sourceId);
      }
      return json({ done: Object.keys(qUrls).length, urls: qUrls, errors: qErrors });
    }

    let jobs: TtsJob[] = [];
    const lessonsToBump = new Set<number>();

    if (Array.isArray(body.raw_items)) {
      jobs = body.raw_items.map((x: any) => ({
        kind: "raw" as const,
        id: String(x.key),
        text: String(x.text),
        voiceName: resolveVoice(x.voice, "m"),
        pitch: typeof x.pitch === "string" ? x.pitch : "0%",
        rate: typeof x.rate === "string" ? x.rate : defaultRate,
      }));
    } else if (body.item) {
      const [kind, rawId] = String(body.item).split(":");
      const id = Number(rawId);
      const hintOverride = typeof body.tts_hint === "string" ? body.tts_hint.trim() : undefined;

      if (kind === "w") {
        if (hintOverride !== undefined) {
          await admin.from("words").update({ tts_hint: hintOverride || null }).eq("id", id);
        }
        const { data } = await admin.from("words").select("*").eq("id", id).single();
        if (!data) return json({ error: "Слово не найдено" }, 404);
        jobs = [
          {
            kind: "w",
            id,
            text: data.tts_hint || data.ar_vocalized,
            voiceName: voiceOverride ? resolveVoice(voiceOverride, "m") : DEFAULT_VOICES.m,
            pitch: typeof body.pitch === "string" ? body.pitch : "0%",
          },
        ];
        const { data: lw } = await admin.from("lesson_words").select("lesson_id").eq("word_id", id);
        (lw ?? []).forEach((r: any) => lessonsToBump.add(r.lesson_id));
      } else if (kind === "we") {
        if (hintOverride !== undefined) {
          await admin.from("word_examples").update({ tts_hint: hintOverride || null }).eq("id", id);
        }
        const { data } = await admin.from("word_examples").select("*").eq("id", id).single();
        if (!data) return json({ error: "Пример не найден" }, 404);
        jobs = [
          {
            kind: "we",
            id,
            text: data.tts_hint || data.ar_vocalized,
            voiceName: voiceOverride ? resolveVoice(voiceOverride, "m") : DEFAULT_VOICES.m,
            pitch: "0%",
          },
        ];
      } else if (kind === "l") {
        if (hintOverride !== undefined) {
          await admin.from("dialog_lines").update({ tts_hint: hintOverride || null }).eq("id", id);
        }
        const { data } = await admin
          .from("dialog_lines")
          .select("*, characters(tts_voice, tts_pitch)")
          .eq("id", id)
          .single();
        if (!data) return json({ error: "Реплика не найдена" }, 404);
        const ch = (data as any).characters;
        lessonsToBump.add(data.lesson_id);
        jobs = [
          {
            kind: "l",
            id,
            text: data.tts_hint || data.ar_vocalized,
            voiceName: voiceOverride
              ? resolveVoice(voiceOverride, data.voice === "f" ? "f" : "m")
              : ch?.tts_voice || resolveVoice(data.voice, "m"),
            pitch: typeof body.pitch === "string" ? body.pitch : ch?.tts_pitch || (data.speaker_slot === "b" ? "-5%" : "0%"),
          },
        ];
      } else if (kind === "ex") {
        const { data } = await admin.from("exercises").select("*").eq("id", id).single();
        if (!data) return json({ error: "Упражнение не найдено" }, 404);
        let payload = data.payload ?? {};
        if (hintOverride !== undefined) {
          payload = { ...payload, tts_text: hintOverride || undefined };
          await admin.from("exercises").update({ payload }).eq("id", id);
        }
        if (data.lesson_id) lessonsToBump.add(data.lesson_id);
        const text = String(payload.tts_text || data.prompt_ar || "").trim();
        jobs = [
          {
            kind: "ex",
            id,
            text,
            voiceName: voiceOverride ? resolveVoice(voiceOverride, "m") : DEFAULT_VOICES.m,
            pitch: "0%",
          },
        ];
      }
    } else if (lessonId) {
      lessonsToBump.add(lessonId);
      const [lwRes, linesRes, exRes] = await Promise.all([
        admin.from("lesson_words").select("words(id, ar_vocalized, tts_hint, audio_url)").eq("lesson_id", lessonId),
        admin
          .from("dialog_lines")
          .select("id, ar_vocalized, tts_hint, voice, speaker_slot, audio_url, characters(tts_voice, tts_pitch)")
          .eq("lesson_id", lessonId)
          .order("sort"),
        admin
          .from("exercises")
          .select("id, type, prompt_ru, prompt_ar, payload, audio_url")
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

      const maleVoice = voiceOverride ? resolveVoice(voiceOverride, "m") : DEFAULT_VOICES.m;

      const normAr = (s: string) =>
        s.replace(/[\u064B-\u065F\u0670\u0640.,!?:;«»"()[\]…–—\-؟،؛\s]+/g, "");
      const femaleLineVoiceByNorm = new Map<string, string>();
      for (const l of (linesRes.data ?? []) as any[]) {
        if (l.voice === "f" && l.ar_vocalized) {
          const k = normAr(String(l.ar_vocalized));
          if (k.length >= 8) {
            femaleLineVoiceByNorm.set(k, l.characters?.tts_voice || DEFAULT_VOICES.f);
          }
        }
      }
      const femaleCueRe =
        /(?:تَفَضَّلي|تَفَضَّلِي|(?:اِسْمِي|اسْمِي)\s+(?:آمِنَة|مَرْيَم|فَاطِمَة|فاطِمَة|خَدِيجَة|سَلْمَى|زَيْنَب)|(?:أَنَا|أَنا)\s+(?:طَالِبَة|طالِبَة|مُعَلِّمَة|طَبِيبَة|مُهَنْدِسَة|مُتَعَلِّمَة))/;
      const femalePromptRe =
        /(?:реплик\S*\s+(?:из\s+женского\s+диалога|Амин|Марьям|Умм\s+Марьям|Зайнаб|Сальм|Хадидж|устаз[ые]|доктора\s+Хадидж)|(?:слова|совет|ответ|объяснение|высказывание|наблюдение|рекомендацию|фразу)\s+(?:Амин|Марьям|Умм\s+Марьям|устаз[ые]|доктора\s+Хадидж|учениц))/i;

      jobs = [
        ...wordRows.map((w) => ({
          kind: "w" as const,
          id: w.id,
          text: w.tts_hint || w.ar_vocalized,
          voiceName: maleVoice,
          pitch: "0%",
        })),
        ...weRows.map((we) => ({
          kind: "we" as const,
          id: we.id,
          text: we.tts_hint || we.ar_vocalized,
          voiceName: maleVoice,
          pitch: "0%",
        })),
        ...lineRows.map((l: any) => {
          const ch = l.characters;
          const fallbackVoice = resolveVoice(l.voice, "m");
          return {
            kind: "l" as const,
            id: l.id,
            text: l.tts_hint || l.ar_vocalized,
            voiceName: voiceOverride && l.voice !== "f" ? maleVoice : ch?.tts_voice || fallbackVoice,
            pitch: ch?.tts_pitch || (l.speaker_slot === "b" ? "-5%" : "0%"),
          };
        }),
        ...exRows.map((ex: any) => {
          const text = String(ex.payload?.tts_text || ex.prompt_ar).trim();
          const matchedFemaleVoice = femaleLineVoiceByNorm.get(normAr(text));
          const isFemale =
            Boolean(matchedFemaleVoice) ||
            femaleCueRe.test(text) ||
            femalePromptRe.test(String(ex.prompt_ru || ""));
          return {
            kind: "ex" as const,
            id: ex.id,
            text,
            voiceName: matchedFemaleVoice || (isFemale ? DEFAULT_VOICES.f : maleVoice),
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
      const vname = it.voiceName || DEFAULT_VOICES.m;
      const itemRate = it.rate || defaultRate;
      const isElevenLabs = vname.startsWith("el:");
      let audio: Uint8Array;

      if (isElevenLabs) {
        if (!EL_KEY) {
          errors.push(`${it.kind}:${it.id} — не задан секрет ELEVENLABS_API_KEY`);
          continue;
        }
        const voiceId = vname.slice(3).trim();
        const elText = toElevenLabsText(it.text);
        const r = await fetch(
          `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`,
          {
            method: "POST",
            headers: {
              "xi-api-key": EL_KEY,
              "Content-Type": "application/json",
              Accept: "audio/mpeg",
            },
            body: JSON.stringify({
              text: elText,
              model_id: "eleven_v4",
              language_code: "ar",
              voice_settings: {
                stability: 0.65,
                similarity_boost: 0.8,
              },
            }),
          }
        );

        if (!r.ok) {
          errors.push(`${it.kind}:${it.id} — ElevenLabs ${r.status} ${(await r.text()).slice(0, 140)}`);
          if (r.status === 401 || r.status === 403) break;
          continue;
        }
        audio = new Uint8Array(await r.arrayBuffer());
      } else {
        if (!KEY || !REGION) {
          errors.push(`${it.kind}:${it.id} — не заданы AZURE_SPEECH_KEY / AZURE_SPEECH_REGION`);
          continue;
        }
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
        audio = new Uint8Array(await r.arrayBuffer());
      }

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
      const path = isElevenLabs ? `tts/el/${folder}/${it.id}.mp3` : `tts/${folder}/${it.id}.mp3`;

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

    // Автоматический инкремент content_version затронутых уроков для сброса IndexedDB кеша учеников
    for (const lid of lessonsToBump) {
      const { data: les } = await admin.from("lessons").select("content_version").eq("id", lid).single();
      if (les) {
        await admin
          .from("lessons")
          .update({ content_version: Number(les.content_version || 1) + 1 })
          .eq("id", lid);
      }
    }

    return json({ done, remaining: Math.max(0, total - done - errors.length), total, urls, errors });
  } catch (e: any) {
    return json({ error: String(e?.message ?? e) }, 500);
  }
});
