import { sb } from './supabase';
import { getCachedLesson, setCachedLesson } from './cache';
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

// Ленивая загрузка только метаданных дерева программы (без выгрузки текстов, словарей и упражнений всех уровней)
export async function fetchCurriculumOverview(): Promise<CurriculumOverview> {
  const [lvRes, modRes, chRes, lesRes, charRes] = await Promise.all([
    sb.from('levels').select('*').order('sort').order('number'),
    sb.from('modules').select('*').order('sort').order('number'),
    sb.from('chapters').select('*').order('sort').order('number'),
    sb.from('lessons').select('*').order('sort').order('number'),
    sb.from('characters').select('*').order('id')
  ]);

  if (lvRes.error) throw lvRes.error;

  return {
    levels: (lvRes.data ?? []) as Level[],
    modules: (modRes.data ?? []) as Module[],
    chapters: (chRes.data ?? []) as Chapter[],
    lessons: (lesRes.data ?? []) as Lesson[],
    characters: (charRes.data ?? []) as Character[]
  };
}

// Ленивая загрузка полного пакета одного выбранного урока + IndexedDB кэширование по content_version
export async function fetchLessonBundle(lesson: Lesson, forceRefresh = false): Promise<LessonBundle> {
  if (!forceRefresh) {
    const cached = await getCachedLesson(lesson.id, lesson.content_version);
    if (cached) return cached;
  }

  const [secRes, lineRes, lwRes, gramRes, exRes, linkRes] = await Promise.all([
    sb.from('lesson_sections').select('*').eq('lesson_id', lesson.id).order('sort'),
    sb.from('dialog_lines').select('*').eq('lesson_id', lesson.id).order('sort'),
    sb
      .from('lesson_words')
      .select('is_new, context_note, sort, words(*)')
      .eq('lesson_id', lesson.id)
      .order('sort'),
    sb.from('grammar_blocks').select('*').eq('lesson_id', lesson.id).order('sort'),
    sb.from('exercises').select('*').eq('lesson_id', lesson.id).order('sort'),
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

  const bundle: LessonBundle = {
    lesson,
    sections: (secRes.data ?? []) as LessonSection[],
    lines: (lineRes.data ?? []) as DialogLine[],
    words,
    grammar: (gramRes.data ?? []) as GrammarBlock[],
    exercises: (exRes.data ?? []) as Exercise[],
    sources: [...sourcesMap.values()]
  };

  await setCachedLesson(bundle);
  return bundle;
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
    await sb.from('lesson_progress').upsert({
      student_id: studentId,
      lesson_id: lessonId,
      progress_pct: next.golden ? 100 : Math.max(60, next.best_score),
      best_score: next.best_score,
      golden: next.golden,
      attempts: next.attempts,
      last_mistakes: mistakes,
      completed_at: scorePct >= 70 ? new Date().toISOString() : null,
      updated_at: new Date().toISOString()
    });
  }

  return next;
}
