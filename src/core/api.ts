import { fetchAllRows, sb } from './supabase';
import { getCachedLesson, getCachedLessonAnyVersion, setCachedLesson } from './cache';
import {
  enqueueSyncTask,
  getOfflineKv,
  isBrowserOnline,
  saveOfflineKv
} from './offlineManager';
import type {
  Chapter,
  Character,
  DialogLine,
  Exercise,
  GrammarBlock,
  IslamicSource,
  Lesson,
  LessonBundle,
  LessonSection,
  Level,
  Module,
  Word,
  WordExample
} from '../domain/types';

export interface CurriculumOverview {
  levels: Level[];
  modules: Module[];
  chapters: Chapter[];
  lessons: Lesson[];
  characters: Character[];
  lessonWordLinks: Array<{ lesson_id: number; word_id: number }>;
}

export interface LocalLessonResult {
  best_score: number;
  golden: boolean;
  attempts: number;
  updated_at: string;
}

const LOCAL_PROGRESS_KEY = 'arabic_room_lesson_progress_v1';

export function getLocalLessonProgressMap(): Record<number, LocalLessonResult> {
  try {
    const raw = localStorage.getItem(LOCAL_PROGRESS_KEY);
    return raw ? (JSON.parse(raw) as Record<number, LocalLessonResult>) : {};
  } catch {
    return {};
  }
}

interface TranslationOverlayRow {
  entity_type: string;
  entity_id: string;
  field: string;
  text: string;
}

function buildTrLookup(rows: TranslationOverlayRow[]): (type: string, id: string | number, field?: string) => string | null {
  const map = new Map<string, string>();
  for (const r of rows) {
    if (r.text) {
      map.set(`${r.entity_type}:${r.entity_id}:${r.field}`, r.text);
    }
  }
  return (type, id, field = 'text') => map.get(`${type}:${String(id)}:${field}`) ?? null;
}

// Ленивая загрузка только метаданных дерева программы (+ наложение опубликованных переводов при lang !== 'ru')
export async function fetchCurriculumOverview(lang = 'ru'): Promise<CurriculumOverview> {
  if (!isBrowserOnline()) {
    const offlineSnap = await getOfflineKv<CurriculumOverview>(`overview:${lang}`);
    if (offlineSnap) return offlineSnap;
  }

  try {
  const [lvRes, modRes, chRes, lesRes, charRes, lwRes, trRes] = await Promise.all([
    sb.from('levels').select('*').order('sort').order('number'),
    sb.from('modules').select('*').order('sort').order('number'),
    sb.from('chapters').select('*').order('sort').order('number'),
    sb.from('lessons').select('*').order('sort').order('number'),
    sb.from('characters').select('*').order('id'),
    fetchAllRows<{ lesson_id: number; word_id: number; sort: number }>(() =>
      sb.from('lesson_words').select('lesson_id, word_id, sort').order('lesson_id').order('sort').order('word_id')
    ),
    lang !== 'ru'
      ? fetchAllRows<TranslationOverlayRow>(() =>
          sb
            .from('translations')
            .select('entity_type, entity_id, field, text')
            .eq('lang', lang)
            .eq('status', 'published')
            .in('entity_type', ['level', 'module', 'chapter', 'lesson'])
            .order('id')
        )
      : Promise.resolve({ data: [] as TranslationOverlayRow[], error: null })
  ]);

  if (lvRes.error) throw lvRes.error;

  let levels = ((lvRes.data ?? []) as Level[]).filter((lv) => lv.status === 'published');
  const pubLevelIds = new Set<number>(levels.map((lv) => lv.id));

  let modules = ((modRes.data ?? []) as Module[]).filter(
    (m) => m.status === 'published' && pubLevelIds.has(m.level_id)
  );
  const pubModuleIds = new Set<number>(modules.map((m) => m.id));

  let chapters = ((chRes.data ?? []) as Chapter[]).filter(
    (c) => c.status === 'published' && pubModuleIds.has(c.module_id)
  );
  const pubChapterIds = new Set<number>(chapters.map((c) => c.id));

  let lessons = ((lesRes.data ?? []) as Lesson[]).filter(
    (l) => l.status === 'published' && pubChapterIds.has(l.chapter_id)
  );

  if (lang !== 'ru' && trRes.data?.length) {
    const tr = buildTrLookup(trRes.data as TranslationOverlayRow[]);
    levels = levels.map((lv) => ({
      ...lv,
      title: tr('level', lv.id, 'title') ?? tr('level', lv.id, 'text') ?? lv.title,
      description: tr('level', lv.id, 'description') ?? lv.description
    }));
    modules = modules.map((m) => ({
      ...m,
      title: tr('module', m.id, 'title') ?? tr('module', m.id, 'text') ?? m.title,
      description: tr('module', m.id, 'description') ?? m.description
    }));
    chapters = chapters.map((c) => ({
      ...c,
      title: tr('chapter', c.id, 'title') ?? tr('chapter', c.id, 'text') ?? c.title,
      theme: tr('chapter', c.id, 'theme') ?? c.theme
    }));
    lessons = lessons.map((l) => ({
      ...l,
      title: tr('lesson', l.id, 'title') ?? tr('lesson', l.id, 'text') ?? l.title,
      summary: tr('lesson', l.id, 'summary') ?? l.summary
    }));
  }

  const pubLessonIds = new Set<number>(lessons.map((l) => l.id));
  const lessonWordLinks = ((lwRes.data ?? []) as Array<{ lesson_id: number; word_id: number }>).filter((lk) =>
    pubLessonIds.has(lk.lesson_id)
  );

  const result: CurriculumOverview = {
    levels,
    modules,
    chapters,
    lessons,
    characters: (charRes.data ?? []) as Character[],
    lessonWordLinks
  };

  void saveOfflineKv(`overview:${lang}`, result);
  return result;
  } catch (err) {
    const offlineSnap = await getOfflineKv<CurriculumOverview>(`overview:${lang}`);
    if (offlineSnap) return offlineSnap;
    throw err;
  }
}

export interface ListeningExerciseRow {
  id: number;
  code: string;
  lesson_id: number;
  prompt_ru: string;
  prompt_ar: string | null;
  audio_url: string;
  payload: Record<string, unknown>;
  difficulty: number;
  status: 'draft' | 'published';
  sort: number;
}

export function listeningRowToExercise(row: ListeningExerciseRow): Exercise {
  return {
    id: 900000 + Number(row.id || 0),
    lesson_id: row.lesson_id,
    section_id: null,
    grammar_block_id: null,
    skill: 'listening',
    type: 'listening_comprehension',
    prompt_ru: row.prompt_ru,
    prompt_ar: row.prompt_ar,
    audio_url: row.audio_url,
    payload: row.payload,
    explanation: null,
    difficulty: row.difficulty ?? 1,
    is_exam_pool: false,
    status: row.status,
    sort: row.sort ?? 99
  };
}

// Ленивая загрузка полного пакета одного выбранного урока + IndexedDB кэширование по (content_version, lang)
export async function fetchLessonBundle(
  lesson: Lesson,
  forceRefresh = false,
  lang = 'ru'
): Promise<LessonBundle> {
  if (!forceRefresh) {
    const cached = await getCachedLesson(lesson.id, lesson.content_version, lang);
    if (cached) return cached;
  }
  if (!isBrowserOnline()) {
    const anyCached = await getCachedLessonAnyVersion(lesson.id, lang);
    if (anyCached) return anyCached;
    throw new Error('Урок не загружен для офлайн-режима. Скачайте курс в Настройках при наличии интернета.');
  }

  try {

  const [secRes, lineRes, lwRes, gramRes, exRes, lcRes, linkRes] = await Promise.all([
    sb.from('lesson_sections').select('*').eq('lesson_id', lesson.id).order('sort'),
    sb.from('dialog_lines').select('*').eq('lesson_id', lesson.id).order('sort'),
    sb
      .from('lesson_words')
      .select('is_new, context_note, sort, words(*)')
      .eq('lesson_id', lesson.id)
      .order('sort'),
    sb.from('grammar_blocks').select('*').eq('lesson_id', lesson.id).order('sort'),
    sb.from('exercises').select('*').eq('lesson_id', lesson.id).order('sort'),
    sb.from('listening_exercises').select('*').eq('lesson_id', lesson.id).eq('status', 'published').order('sort'),
    sb
      .from('content_source_links')
      .select('source_id, islamic_sources(*)')
      .eq('lesson_id', lesson.id)
  ]);

  const rawWordLinks = (lwRes.data ?? []) as unknown as Array<{
    is_new: boolean;
    context_note: string | null;
    sort: number;
    words: Word | null;
  }>;

  const wordIds = rawWordLinks.map((x) => x.words?.id).filter((id): id is number => typeof id === 'number');
  let examplesByWord = new Map<number, WordExample[]>();

  if (wordIds.length > 0) {
    const exWRes = await sb.from('word_examples').select('*').in('word_id', wordIds).order('sort');
    for (const item of (exWRes.data ?? []) as WordExample[]) {
      const list = examplesByWord.get(item.word_id) ?? [];
      list.push(item);
      examplesByWord.set(item.word_id, list);
    }
  }

  const words = rawWordLinks
    .filter((x): x is typeof x & { words: Word } => x.words !== null)
    .map((x) => ({
      ...x.words,
      is_new: x.is_new,
      context_note: x.context_note,
      examples: examplesByWord.get(x.words.id) ?? []
    }));

  const rawSourceLinks = (linkRes.data ?? []) as unknown as Array<{
    source_id: string;
    islamic_sources: IslamicSource | null;
  }>;

  const sourcesMap = new Map<string, IslamicSource>();
  for (const sl of rawSourceLinks) {
    if (sl.islamic_sources) {
      sourcesMap.set(sl.islamic_sources.id, sl.islamic_sources);
    }
  }

  let sections = (secRes.data ?? []) as LessonSection[];
  let lines = (lineRes.data ?? []) as DialogLine[];
  let grammar = (gramRes.data ?? []) as GrammarBlock[];
  let exercises = [
    ...((exRes.data ?? []) as Exercise[]),
    ...((lcRes.data ?? []) as ListeningExerciseRow[]).map(listeningRowToExercise)
  ];
  let sources = [...sourcesMap.values()];
  let finalWords = words;

  if (lang !== 'ru') {
    const entityIds = new Set<string>();
    sections.forEach((s) => entityIds.add(String(s.id)));
    lines.forEach((dl) => entityIds.add(String(dl.id)));
    finalWords.forEach((w) => {
      entityIds.add(String(w.id));
      w.examples.forEach((ex) => entityIds.add(String(ex.id)));
    });
    grammar.forEach((gb) => entityIds.add(String(gb.id)));
    exercises.forEach((ex) => entityIds.add(String(ex.id)));
    sources.forEach((src) => entityIds.add(String(src.id)));

    const idList = [...entityIds];
    const { data: trRows } =
      idList.length > 0
        ? await sb
            .from('translations')
            .select('entity_type, entity_id, field, text')
            .eq('lang', lang)
            .eq('status', 'published')
            .in('entity_id', idList)
            .in('entity_type', [
              'section',
              'dialog_line',
              'word',
              'word_example',
              'grammar_block',
              'exercise',
              'islamic_source'
            ])
        : { data: null };

    if (trRows?.length) {
      const tr = buildTrLookup(trRows as TranslationOverlayRow[]);
      sections = sections.map((s) => {
        let nextConfig = s.config;
        const cfgStr = tr('section', s.id, 'config_json');
        if (cfgStr && s.config && typeof s.config === 'object') {
          try {
            const parsed = JSON.parse(cfgStr) as Record<string, unknown>;
            const orig = s.config as Record<string, unknown>;
            const origLetters = Array.isArray(orig.letters) ? (orig.letters as Record<string, unknown>[]) : null;
            const trLetters = Array.isArray(parsed.letters) ? (parsed.letters as Record<string, unknown>[]) : null;
            const origHarakat = Array.isArray(orig.harakat) ? (orig.harakat as Record<string, unknown>[]) : null;
            const trHarakat = Array.isArray(parsed.harakat) ? (parsed.harakat as Record<string, unknown>[]) : null;
            nextConfig = {
              ...orig,
              ...(origLetters && trLetters
                ? {
                    letters: origLetters.map((lt, idx) => ({
                      ...lt,
                      ...(trLetters[idx]
                        ? {
                            name_ru: trLetters[idx].name_ru ?? lt.name_ru,
                            sound: trLetters[idx].sound ?? lt.sound,
                            tip: trLetters[idx].tip ?? lt.tip
                          }
                        : {})
                    }))
                  }
                : {}),
              ...(origHarakat && trHarakat
                ? {
                    harakat: origHarakat.map((h, idx) => ({
                      ...h,
                      ...(trHarakat[idx]
                        ? {
                            name: trHarakat[idx].name ?? h.name,
                            desc: trHarakat[idx].desc ?? h.desc
                          }
                        : {})
                    }))
                  }
                : {})
            };
          } catch {
            // keep original config
          }
        }
        return {
          ...s,
          title: tr('section', s.id, 'title') ?? tr('section', s.id, 'text') ?? s.title,
          config: nextConfig
        };
      });
      lines = lines.map((dl) => ({
        ...dl,
        ru: tr('dialog_line', dl.id, 'text') ?? tr('dialog_line', dl.id, 'ru') ?? dl.ru
      }));
      finalWords = finalWords.map((w) => ({
        ...w,
        ru: tr('word', w.id, 'text') ?? tr('word', w.id, 'ru') ?? w.ru,
        grammar_notes: tr('word', w.id, 'grammar_notes') ?? w.grammar_notes,
        examples: w.examples.map((ex) => ({
          ...ex,
          ru: tr('word_example', ex.id, 'text') ?? tr('word_example', ex.id, 'ru') ?? ex.ru
        }))
      }));
      grammar = grammar.map((gb) => {
        const parseJson = <T>(raw: string | null, fallback: T): T => {
          if (!raw) return fallback;
          try {
            return JSON.parse(raw) as T;
          } catch {
            return fallback;
          }
        };
        const trExamples = parseJson(tr('grammar_block', gb.id, 'examples_json'), gb.examples_json);
        const mergedExamples = Array.isArray(trExamples)
          ? trExamples.map((ex, idx) => ({
              ...ex,
              audio_url: gb.examples_json?.[idx]?.audio_url || ex.audio_url
            }))
          : gb.examples_json;
        return {
          ...gb,
          title: tr('grammar_block', gb.id, 'title') ?? gb.title,
          explanation_md: tr('grammar_block', gb.id, 'text') ?? tr('grammar_block', gb.id, 'explanation_md') ?? gb.explanation_md,
          tables_json: parseJson(tr('grammar_block', gb.id, 'tables_json'), gb.tables_json),
          comparisons_json: parseJson(tr('grammar_block', gb.id, 'comparisons_json'), gb.comparisons_json),
          examples_json: mergedExamples
        };
      });
      exercises = exercises.map((ex) => ({
        ...ex,
        prompt_ru: tr('exercise', ex.id, 'prompt_ru') ?? tr('exercise', ex.id, 'text') ?? ex.prompt_ru,
        explanation: tr('exercise', ex.id, 'explanation') ?? ex.explanation,
        payload: mergeExercisePayload(ex.payload, tr('exercise', ex.id, 'payload_json'))
      }));
      sources = sources.map((src) => ({
        ...src,
        title: tr('islamic_source', src.id, 'title') ?? src.title,
        ru_translation: tr('islamic_source', src.id, 'text') ?? tr('islamic_source', src.id, 'ru_translation') ?? src.ru_translation,
        surah_name_ru: tr('islamic_source', src.id, 'surah_name_ru') ?? src.surah_name_ru,
        collection_name: tr('islamic_source', src.id, 'collection_name') ?? src.collection_name,
        bibliography_ref: tr('islamic_source', src.id, 'bibliography_ref') ?? src.bibliography_ref
      }));
    }
  }

  const bundle: LessonBundle = {
    lesson,
    sections,
    lines,
    words: finalWords,
    grammar,
    exercises,
    sources
  };

  await setCachedLesson(bundle, lang);
  return bundle;
  } catch (err) {
    const anyCached = await getCachedLessonAnyVersion(lesson.id, lang);
    if (anyCached) return anyCached;
    throw err;
  }
}

export function mergeExercisePayload(
  payload: Record<string, unknown> | undefined,
  translatedJson: string | null | undefined
): Record<string, unknown> {
  if (!payload || !translatedJson) return payload ?? {};
  try {
    const patch = JSON.parse(translatedJson) as Record<string, unknown>;
    if (!patch || typeof patch !== 'object') return payload;
    const next: Record<string, unknown> = { ...payload };
    if (
      Array.isArray(patch.options) &&
      Array.isArray(payload.options) &&
      patch.options.length === payload.options.length
    ) {
      next.options = patch.options;
    }
    if (
      Array.isArray(patch.pairs) &&
      Array.isArray(payload.pairs) &&
      patch.pairs.length === payload.pairs.length
    ) {
      next.pairs = patch.pairs;
    }
    if (typeof patch.passage_ru === 'string') {
      next.passage_ru = patch.passage_ru;
    }
    if (typeof patch.target_ru === 'string') {
      next.target_ru = patch.target_ru;
    }
    return next;
  } catch {
    return payload;
  }
}

export async function saveLessonCheckResult(
  studentId: string | null,
  lessonId: number,
  scorePct: number,
  mistakes: Array<{ prompt: string; yours: string; expected: string }>
): Promise<LocalLessonResult> {
  const map = getLocalLessonProgressMap();
  const prev = map[lessonId];
  const next: LocalLessonResult = {
    best_score: Math.max(prev?.best_score ?? 0, scorePct),
    golden: Boolean(prev?.golden || scorePct >= 90),
    attempts: (prev?.attempts ?? 0) + 1,
    updated_at: new Date().toISOString()
  };
  map[lessonId] = next;
  try {
    localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }

  if (studentId) {
    const payload = {
      student_id: studentId,
      lesson_id: lessonId,
      progress_pct: next.golden ? 100 : Math.max(60, next.best_score),
      best_score: next.best_score,
      golden: next.golden,
      attempts: next.attempts,
      last_mistakes: mistakes,
      completed_at: next.best_score >= 75 ? new Date().toISOString() : null,
      updated_at: new Date().toISOString()
    };
    if (!isBrowserOnline()) {
      await enqueueSyncTask({ kind: 'lesson_progress', createdAt: Date.now(), payload });
    } else {
      try {
        const { error } = await sb.from('lesson_progress').upsert(payload);
        if (error) {
          await enqueueSyncTask({ kind: 'lesson_progress', createdAt: Date.now(), payload });
        }
      } catch {
        await enqueueSyncTask({ kind: 'lesson_progress', createdAt: Date.now(), payload });
      }
    }
  }

  return next;
}
