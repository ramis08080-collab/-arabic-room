import { sb } from '../../core/supabase';
import type {
  Chapter,
  Character,
  DialogLine,
  Exercise,
  ExerciseType,
  GrammarBlock,
  HadithGrade,
  IslamicSource,
  IslamicSourceType,
  Lesson,
  LessonSection,
  Level,
  Module,
  Profile,
  PublishStatus,
  SkillType,
  UserRole,
  Word
} from '../../domain/types';

export type AudioTargetKind = 'w' | 'we' | 'l' | 'ex' | 'source' | 'alpha';

export interface TtsVoiceOption {
  id: string;
  label: string;
  gender: 'm' | 'f';
  sampleUrl: string;
}

export const FUSHA_VOICES: TtsVoiceOption[] = [
  {
    id: 'el:TL2AdQgi37ZHBi9kafrE',
    label: 'Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)',
    gender: 'm',
    sampleUrl: './demo-el/mohammed_v4_r1.mp3'
  },
  {
    id: 'el:BrKeRgI6Ivb2zWjD6qte',
    label: 'Celil · ElevenLabs v4 (Ясир · классическая Фусха)',
    gender: 'm',
    sampleUrl: './demo-el/celil_v4_r1.mp3'
  },
  {
    id: 'el:AaPQgKx5hTECmrEMhiZn',
    label: 'Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)',
    gender: 'm',
    sampleUrl: './demo-el/mahmoud_v4_r1.mp3'
  },
  {
    id: 'el:brtiSvnurnJNVsq4iW0N',
    label: 'Farah · ElevenLabs v4 (Женский · Устаза Сальма)',
    gender: 'f',
    sampleUrl: './demo-el-f/farah_r7.mp3'
  },
  {
    id: 'el:XqBsupHsDWDlQoYIcsuE',
    label: 'Zagu · ElevenLabs v4 (Женский · Марьям)',
    gender: 'f',
    sampleUrl: './demo-el-f/zagu_r7.mp3'
  },
  {
    id: 'el:AHbaqQt1RVWdzjGu18Q4',
    label: 'Leen · ElevenLabs v4 (Женский · Амина)',
    gender: 'f',
    sampleUrl: './demo-el-f/leen_r7.mp3'
  },
  {
    id: 'ar-SA-HamedNeural',
    label: 'Хамед (Azure · Сауд. Аравия)',
    gender: 'm',
    sampleUrl: 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886'
  },
  {
    id: 'ar-QA-MoazNeural',
    label: 'Муаз (Фусха · Катар — мягкий дикторский тембр)',
    gender: 'm',
    sampleUrl: 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759'
  },
  {
    id: 'ar-JO-TaimNeural',
    label: 'Тайм (Фусха · Иордания — чёткая артикуляция)',
    gender: 'm',
    sampleUrl: 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196'
  },
  {
    id: 'ar-OM-AbdullahNeural',
    label: 'Абдуллах (Оман — глубокий баритон)',
    gender: 'm',
    sampleUrl: 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944'
  },
  {
    id: 'ar-QA-AmalNeural',
    label: 'Амаль (Женский · Фусха Катар — чистый мадд и танвин)',
    gender: 'f',
    sampleUrl: 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568'
  },
  {
    id: 'ar-SA-ZariyahNeural',
    label: 'Зария (Женский · Фусха Сауд. Аравия)',
    gender: 'f',
    sampleUrl: 'https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949'
  }
];

export interface TranslationRow {
  entity_type: 'level' | 'module' | 'chapter' | 'lesson' | 'dialog_line' | 'word' | 'word_example' | 'grammar_block' | 'exercise' | 'islamic_source';
  entity_id: string;
  field: string;
  lang: string;
  text: string;
  status: PublishStatus;
  updated_at: string;
}

export interface LanguageRow {
  code: string;
  name: string;
  native_name: string;
  is_active: boolean;
  sort: number;
}

export async function bumpLessonVersion(lessonId: number): Promise<void> {
  const { data } = await sb.from('lessons').select('content_version').eq('id', lessonId).maybeSingle();
  if (data) {
    await sb
      .from('lessons')
      .update({ content_version: Number(data.content_version || 1) + 1 })
      .eq('id', lessonId);
  }
}

// Загрузка живой записи с микрофона (.wav) или готового файла диктора (.mp3/.wav/.m4a/.ogg) в Supabase Storage
export async function uploadHumanStudioAudio(opts: {
  fileOrBlob: Blob | File;
  ext: string;
  contentType: string;
  targetKind: AudioTargetKind;
  targetId: number | string;
  lessonId?: number | null;
  alphaKey?: string;
}): Promise<string> {
  const cleanId = String(opts.targetId).replace(/[^a-zA-Z0-9_-]/g, '_');
  const storagePath = `human/${opts.targetKind}/${cleanId}.${opts.ext}`;

  const up = await sb.storage.from('audio').upload(storagePath, opts.fileOrBlob, {
    contentType: opts.contentType,
    upsert: true
  });
  if (up.error) throw up.error;

  const publicUrl = `${sb.storage.from('audio').getPublicUrl(storagePath).data.publicUrl}?v=${Date.now()}`;

  if (opts.targetKind === 'w') {
    const { error } = await sb.from('words').update({ audio_url: publicUrl }).eq('id', Number(opts.targetId));
    if (error) throw error;
  } else if (opts.targetKind === 'we') {
    const { error } = await sb.from('word_examples').update({ audio_url: publicUrl }).eq('id', Number(opts.targetId));
    if (error) throw error;
  } else if (opts.targetKind === 'l') {
    const { error } = await sb.from('dialog_lines').update({ audio_url: publicUrl }).eq('id', Number(opts.targetId));
    if (error) throw error;
  } else if (opts.targetKind === 'ex') {
    const { error } = await sb.from('exercises').update({ audio_url: publicUrl }).eq('id', Number(opts.targetId));
    if (error) throw error;
  } else if (opts.targetKind === 'source') {
    const { error } = await sb.from('islamic_sources').update({ audio_url: publicUrl }).eq('id', String(opts.targetId));
    if (error) throw error;
  } else if (opts.targetKind === 'alpha' && opts.lessonId && opts.alphaKey) {
    const { data: sec, error: secErr } = await sb
      .from('lesson_sections')
      .select('id, config')
      .eq('lesson_id', opts.lessonId)
      .eq('kind', 'alphabet')
      .maybeSingle();
    if (secErr) throw secErr;
    if (sec) {
      const cfg = (sec.config as Record<string, unknown>) || {};
      const map = { ...((cfg.audio_map as Record<string, string>) || {}), [opts.alphaKey]: publicUrl };
      const { error: uErr } = await sb
        .from('lesson_sections')
        .update({ config: { ...cfg, audio_map: map } })
        .eq('id', sec.id);
      if (uErr) throw uErr;
    }
  }

  if (opts.lessonId) {
    await bumpLessonVersion(opts.lessonId);
  }
  return publicUrl;
}

// Вызов облачной Edge Function tts для одиночной переозвучки ИИ, пакетной озвучки урока или зеркалирования чтеца Корана
export async function invokeStudioTts(body: Record<string, unknown>): Promise<{
  done: number;
  urls: Record<string, string>;
  errors: string[];
}> {
  const { data, error } = await sb.functions.invoke('tts', { body });
  if (error) throw new Error(error.message);
  if (data?.error) throw new Error(String(data.error));
  return {
    done: Number(data?.done ?? 0),
    urls: (data?.urls ?? {}) as Record<string, string>,
    errors: (data?.errors ?? []) as string[]
  };
}

// Загрузка полного дерева для админ-панели (включая черновики draft и reviewed)
export async function fetchAdminTree(): Promise<{
  levels: Level[];
  modules: Module[];
  chapters: Chapter[];
  lessons: Lesson[];
  characters: Character[];
}> {
  const [lv, mod, ch, les, chars] = await Promise.all([
    sb.from('levels').select('*').order('sort').order('number'),
    sb.from('modules').select('*').order('sort').order('number'),
    sb.from('chapters').select('*').order('sort').order('number'),
    sb.from('lessons').select('*').order('sort').order('number'),
    sb.from('characters').select('*').order('id')
  ]);
  if (lv.error) throw lv.error;
  return {
    levels: (lv.data ?? []) as Level[],
    modules: (mod.data ?? []) as Module[],
    chapters: (ch.data ?? []) as Chapter[],
    lessons: (les.data ?? []) as Lesson[],
    characters: (chars.data ?? []) as Character[]
  };
}

export async function fetchAdminSources(): Promise<{
  sources: IslamicSource[];
  links: Array<{ id: number; source_id: string; lesson_id: number; target_type: string; target_id: number }>;
}> {
  const [sRes, lRes] = await Promise.all([
    sb.from('islamic_sources').select('*').order('created_at', { ascending: false }),
    sb.from('content_source_links').select('*').order('id', { ascending: false })
  ]);
  if (sRes.error) throw sRes.error;
  return {
    sources: (sRes.data ?? []) as IslamicSource[],
    links: (lRes.data ?? []) as Array<{ id: number; source_id: string; lesson_id: number; target_type: string; target_id: number }>
  };
}

export async function fetchAdminTranslations(): Promise<{
  languages: LanguageRow[];
  translations: TranslationRow[];
}> {
  const [langRes, trRes] = await Promise.all([
    sb.from('languages').select('*').order('sort'),
    sb.from('translations').select('*').order('updated_at', { ascending: false }).limit(150)
  ]);
  if (langRes.error) throw langRes.error;
  return {
    languages: (langRes.data ?? []) as LanguageRow[],
    translations: (trRes.data ?? []) as TranslationRow[]
  };
}

export async function fetchAdminStatsAndUsers(): Promise<{
  profiles: Profile[];
  counts: {
    levels: number;
    modules: number;
    chapters: number;
    lessons: number;
    words: number;
    exercises: number;
    verifiedSources: number;
  };
}> {
  const [profRes, lv, mod, ch, les, w, ex, src] = await Promise.all([
    sb.from('profiles').select('*').order('xp', { ascending: false }).limit(100),
    sb.from('levels').select('id', { count: 'exact', head: true }),
    sb.from('modules').select('id', { count: 'exact', head: true }),
    sb.from('chapters').select('id', { count: 'exact', head: true }),
    sb.from('lessons').select('id', { count: 'exact', head: true }),
    sb.from('words').select('id', { count: 'exact', head: true }),
    sb.from('exercises').select('id', { count: 'exact', head: true }),
    sb.from('islamic_sources').select('id', { count: 'exact', head: true }).eq('verification_status', 'verified')
  ]);
  return {
    profiles: (profRes.data ?? []) as Profile[],
    counts: {
      levels: lv.count ?? 0,
      modules: mod.count ?? 0,
      chapters: ch.count ?? 0,
      lessons: les.count ?? 0,
      words: w.count ?? 0,
      exercises: ex.count ?? 0,
      verifiedSources: src.count ?? 0
    }
  };
}

export async function updateUserRole(userId: string, role: UserRole): Promise<void> {
  const { error } = await sb.from('profiles').update({ role }).eq('id', userId);
  if (error) throw error;
}

// ----------------------------------------------------------------------------
// Массовый импорт с предварительной проверкой Dry-Run (JSON и Excel CSV) — п. 12 ТЗ
// ----------------------------------------------------------------------------
export type BulkImportKind = 'words' | 'dialog_lines' | 'exercises';

export interface DryRunRow {
  rowNum: number;
  valid: boolean;
  errors: string[];
  summaryAr: string;
  summaryRu: string;
  normalized: Record<string, unknown>;
}

export interface DryRunReport {
  kind: BulkImportKind;
  total: number;
  validCount: number;
  errorCount: number;
  rows: DryRunRow[];
}

const VALID_EX_TYPES = new Set<string>([
  'ar2ru', 'ru2ar', 'listen_pick', 'build_sentence', 'fill_blank', 'compose_sentence',
  'matching', 'grammar_choice', 'dialog_comprehension', 'reading_comprehension',
  'translate_sentence', 'writing_prompt', 'letter_forms', 'harakat_drill',
  'syllable_reading', 'dictation', 'pronunciation_repeat', 'listening_comprehension'
]);

const VALID_SKILLS = new Set<string>(['listening', 'speaking', 'reading', 'writing', 'grammar_vocab']);
const VALID_POS = new Set<string>(['noun', 'verb', 'adj', 'pronoun', 'preposition', 'particle', 'numeral', 'phrase', 'letter']);

function parseCsvToObjects(csvText: string): Array<Record<string, string>> {
  const lines = csvText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  if (lines.length < 2) return [];

  const firstLine = lines[0];
  const sep = firstLine.split(';').length > firstLine.split(',').length ? ';' : ',';

  const splitRow = (line: string): string[] => {
    const out: string[] = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === sep && !inQuotes) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  };

  const headers = splitRow(firstLine).map((h) => h.replace(/^\uFEFF/, '').trim());
  return lines.slice(1).map((line) => {
    const cols = splitRow(line);
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      if (h) obj[h] = cols[idx] ?? '';
    });
    return obj;
  });
}

export function runBulkImportDryRun(kind: BulkImportKind, format: 'json' | 'csv', rawText: string): DryRunReport {
  let rawItems: Array<Record<string, unknown>> = [];
  if (format === 'json') {
    const parsed = JSON.parse(rawText);
    if (!Array.isArray(parsed)) {
      throw new Error('JSON должен быть массивом объектов: [ { ... }, { ... } ]');
    }
    rawItems = parsed as Array<Record<string, unknown>>;
  } else {
    rawItems = parseCsvToObjects(rawText);
    if (!rawItems.length) {
      throw new Error('CSV пуст или не содержит строки заголовков и данных');
    }
  }

  const rows: DryRunRow[] = rawItems.map((item, idx) => {
    const errs: string[] = [];
    const rowNum = idx + 1;

    if (kind === 'words') {
      const ar = String(item.ar_vocalized ?? item.ar ?? '').trim();
      const ru = String(item.ru ?? '').trim();
      const pos = String(item.part_of_speech ?? '').trim() || null;
      const gender = String(item.gender ?? '').trim() || null;
      if (!ar) errs.push('Отсутствует арабское слово с огласовками (ar_vocalized)');
      else if (!/[\u0600-\u06FF]/.test(ar)) errs.push('Поле ar_vocalized не содержит арабских букв');
      if (!ru) errs.push('Отсутствует русский перевод (ru)');
      if (pos && !VALID_POS.has(pos)) errs.push(`Недопустимая часть речи: ${pos}`);
      if (gender && gender !== 'm' && gender !== 'f') errs.push('Пол (gender) должен быть m, f или пустым');

      return {
        rowNum,
        valid: errs.length === 0,
        errors: errs,
        summaryAr: ar || '—',
        summaryRu: ru || '—',
        normalized: {
          ar_vocalized: ar,
          ru,
          transcription: String(item.transcription ?? '').trim() || null,
          part_of_speech: pos,
          gender,
          plural_ar: String(item.plural_ar ?? '').trim() || null,
          root: String(item.root ?? '').trim() || null,
          grammar_notes: String(item.grammar_notes ?? '').trim() || null,
          tts_hint: String(item.tts_hint ?? '').trim() || null,
          status: (item.status === 'published' || item.status === 'reviewed' ? item.status : 'published') as PublishStatus
        }
      };
    }

    if (kind === 'dialog_lines') {
      const ar = String(item.ar_vocalized ?? item.ar ?? '').trim();
      const ru = String(item.ru ?? '').trim();
      const slot = String(item.speaker_slot ?? 'a').trim();
      const voice = String(item.voice ?? 'm').trim();
      if (!ar) errs.push('Отсутствует арабская реплика (ar_vocalized)');
      if (!ru) errs.push('Отсутствует русский перевод реплики (ru)');
      if (!['a', 'b', 'c', 'narrator'].includes(slot)) errs.push(`speaker_slot должен быть a, b, c или narrator`);
      if (voice !== 'm' && voice !== 'f') errs.push('voice должен быть m или f');

      return {
        rowNum,
        valid: errs.length === 0,
        errors: errs,
        summaryAr: ar || '—',
        summaryRu: ru || '—',
        normalized: {
          speaker_slot: slot,
          speaker_name_ar: String(item.speaker_name_ar ?? '').trim() || null,
          voice,
          ar_vocalized: ar,
          ru,
          tts_hint: String(item.tts_hint ?? '').trim() || null,
          sort: Number(item.sort ?? rowNum)
        }
      };
    }

    // exercises
    const exType = String(item.type ?? '').trim();
    const skill = String(item.skill ?? 'grammar_vocab').trim();
    const promptRu = String(item.prompt_ru ?? '').trim();
    const promptAr = String(item.prompt_ar ?? '').trim() || null;
    let payload: Record<string, unknown> = {};

    if (!VALID_EX_TYPES.has(exType)) errs.push(`Неизвестный тип упражнения: "${exType}"`);
    if (!VALID_SKILLS.has(skill)) errs.push(`Неизвестный навык (skill): "${skill}"`);
    if (!promptRu) errs.push('Отсутствует формулировка задания (prompt_ru)');

    if (typeof item.payload === 'object' && item.payload !== null) {
      payload = item.payload as Record<string, unknown>;
    } else if (typeof item.payload === 'string' && item.payload.trim()) {
      try {
        payload = JSON.parse(item.payload);
      } catch {
        errs.push('Поле payload содержит некорректный JSON');
      }
    } else if (typeof item.options === 'string' && item.options.trim()) {
      payload = {
        options: item.options.split('|').map((s) => s.trim()),
        correct: Number(item.correct ?? 0)
      };
    }

    return {
      rowNum,
      valid: errs.length === 0,
      errors: errs,
      summaryAr: promptAr || exType,
      summaryRu: promptRu || '—',
      normalized: {
        type: exType as ExerciseType,
        skill: skill as SkillType,
        prompt_ru: promptRu,
        prompt_ar: promptAr,
        payload,
        explanation: String(item.explanation ?? '').trim() || null,
        difficulty: Number(item.difficulty ?? 1),
        status: 'published' as PublishStatus,
        sort: Number(item.sort ?? rowNum)
      }
    };
  });

  const validCount = rows.filter((r) => r.valid).length;
  return {
    kind,
    total: rows.length,
    validCount,
    errorCount: rows.length - validCount,
    rows
  };
}

export async function commitBulkImport(
  lessonId: number,
  sectionId: number | null,
  report: DryRunReport
): Promise<number> {
  if (report.errorCount > 0) {
    throw new Error('Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре');
  }
  const cleanRows = report.rows.map((r) => r.normalized);
  if (!cleanRows.length) return 0;

  if (report.kind === 'words') {
    const { data: inserted, error } = await sb.from('words').insert(cleanRows).select('id');
    if (error) throw error;
    const links = (inserted ?? []).map((w, i) => ({
      lesson_id: lessonId,
      word_id: w.id,
      is_new: true,
      sort: i + 1
    }));
    if (links.length) {
      const { error: lErr } = await sb.from('lesson_words').insert(links);
      if (lErr) throw lErr;
    }
    await bumpLessonVersion(lessonId);
    return links.length;
  }

  if (report.kind === 'dialog_lines') {
    const payload = cleanRows.map((r) => ({ ...r, lesson_id: lessonId, section_id: sectionId }));
    const { error } = await sb.from('dialog_lines').insert(payload);
    if (error) throw error;
    await bumpLessonVersion(lessonId);
    return payload.length;
  }

  const payload = cleanRows.map((r) => ({ ...r, lesson_id: lessonId, section_id: sectionId }));
  const { error } = await sb.from('exercises').insert(payload);
  if (error) throw error;
  await bumpLessonVersion(lessonId);
  return payload.length;
}

export type {
  Level,
  Module,
  Chapter,
  Lesson,
  LessonSection,
  Character,
  DialogLine,
  Word,
  GrammarBlock,
  Exercise,
  IslamicSource,
  IslamicSourceType,
  HadithGrade
};
