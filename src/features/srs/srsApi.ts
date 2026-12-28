import { getLocalPracticedWordIds } from '../../core/progression';
import {
  enqueueSyncTask,
  getOfflineKv,
  isBrowserOnline,
  saveOfflineKv
} from '../../core/offlineManager';
import { fetchAllRows, sb } from '../../core/supabase';
import type { Word } from '../../domain/types';
import { settingsManager } from '../settings/SettingsManager';

export type DailyGoalTier = 3 | 5 | 7 | 10;
export type DailyStepKey = 'intro' | 'speak' | 'practice' | 'review' | 'final';

export interface WordProgressRow {
  student_id: string;
  word_id: number;
  stage: number; // 0..5
  known: boolean;
  mistakes: number;
  lapses: number;
  interval_days: number | null;
  first_seen: string | null;
  next_review: string | null;
  last_rating: number | null;
  learned_at: string | null;
  updated_at: string;
}

export interface DailyLogRow {
  student_id: string;
  day: string;
  goal: number;
  new_ids: number[];
  review_ids: number[];
  steps: Partial<Record<DailyStepKey, boolean>>;
  accuracy: number | null;
  completed_at: string | null;
}

export interface TrainingLogRow {
  student_id: string;
  day: string;
  words: number;
  accuracy: number | null;
  completed_at: string;
}

export interface ReviewHistoryItem {
  id: number;
  word_id: number | null;
  is_correct: boolean;
  rating: number | null;
  stage_before: number | null;
  stage_after: number | null;
  reviewed_at: string;
}

export interface SrsDashboardData {
  words: Word[];
  totalProgramWords: number;
  progressMap: Map<number, WordProgressRow>;
  favorites: Set<number>;
  todayStr: string;
  todayLog: DailyLogRow | null;
  todayTraining: TrainingLogRow | null;
  history: ReviewHistoryItem[];
}

export const DAILY_GOALS: Array<{ goal: DailyGoalTier; title: string; minutes: number }> = [
  { goal: 3, title: 'Начальный', minutes: 6 },
  { goal: 5, title: 'Базовый', minutes: 9 },
  { goal: 7, title: 'Продвинутый', minutes: 12 },
  { goal: 10, title: 'Интенсивный', minutes: 17 }
];

export const REVIEW_CAP: Record<DailyGoalTier, number> = {
  3: 8,
  5: 12,
  7: 15,
  10: 20
};

export const DEBT_THRESHOLD = 20;

export const STEP_LABELS: Record<DailyStepKey, string> = {
  intro: 'Знакомство',
  speak: 'Произношение',
  practice: 'Практика',
  review: 'Повторение',
  final: 'Итоговая проверка'
};

export function pluralRu(n: number, forms: [string, string, string]): string {
  const a = Math.abs(n) % 10;
  const b = Math.abs(n) % 100;
  if (a === 1 && b !== 11) return forms[0];
  if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return forms[1];
  return forms[2];
}

export function formatCourseDuration(days: number): string {
  if (days <= 0) return '0 дней';
  const months = Math.round(days / 30);
  if (days < 60) return `${days} ${pluralRu(days, ['день', 'дня', 'дней'])}`;
  if (months < 24) return `${months} мес.`;
  return `${(months / 12).toFixed(1).replace('.', ',')} года`;
}

export function getLocalTodayIso(tz = 'Europe/Moscow'): string {
  try {
    return new Date().toLocaleDateString('sv-SE', { timeZone: tz });
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

const LOCAL_FAV_KEY = 'arabic_room_fav_words_v1';

export function getLocalFavorites(): Set<number> {
  try {
    const raw = localStorage.getItem(LOCAL_FAV_KEY);
    return raw ? new Set<number>(JSON.parse(raw) as number[]) : new Set<number>();
  } catch {
    return new Set<number>();
  }
}

function saveLocalFavorites(set: Set<number>): void {
  try {
    localStorage.setItem(LOCAL_FAV_KEY, JSON.stringify([...set]));
  } catch {
    // ignore
  }
}

export async function toggleFavoriteWord(
  studentId: string | null,
  wordId: number,
  currentlyFav: boolean
): Promise<boolean> {
  const next = !currentlyFav;
  const local = getLocalFavorites();
  if (next) local.add(wordId);
  else local.delete(wordId);
  saveLocalFavorites(local);

  if (studentId) {
    if (next) {
      await sb.from('favorite_words').upsert({ student_id: studentId, word_id: wordId });
    } else {
      await sb.from('favorite_words').delete().eq('student_id', studentId).eq('word_id', wordId);
    }
  }
  return next;
}

// Загрузка упорядоченного словаря открытых уроков программы и личных данных SRS ученика
export async function fetchSrsDashboard(
  studentId: string | null,
  tz = 'Europe/Moscow',
  unlockedWordIds: Set<number> | null = null
): Promise<SrsDashboardData> {
  const todayStr = getLocalTodayIso(tz);

  const activeLang = settingsManager.prefs.lang;
  const srsCacheKey = `srs_snap_v2:${studentId || 'anon'}:${activeLang}`;
  type SerializedSrsSnap = {
    words: Word[];
    totalProgramWords: number;
    progressEntries: Array<[number, WordProgressRow]>;
    favorites: number[];
    todayStr: string;
    todayLog: DailyLogRow | null;
    todayTraining: TrainingLogRow | null;
    history: ReviewHistoryItem[];
  };
  const restoreSrsSnap = (snap: SerializedSrsSnap): SrsDashboardData => ({
    words: snap.words,
    totalProgramWords: snap.totalProgramWords,
    progressMap: new Map(snap.progressEntries),
    favorites: new Set(snap.favorites),
    todayStr,
    todayLog: snap.todayStr === todayStr ? snap.todayLog : null,
    todayTraining: snap.todayStr === todayStr ? snap.todayTraining : null,
    history: snap.history
  });

  if (!isBrowserOnline()) {
    const cached = await getOfflineKv<SerializedSrsSnap>(srsCacheKey);
    if (cached) return restoreSrsSnap(cached);
    return {
      words: [],
      totalProgramWords: 0,
      progressMap: new Map(),
      favorites: getLocalFavorites(),
      todayStr,
      todayLog: null,
      todayTraining: null,
      history: []
    };
  }

  try {
  const [wordsRes, lwRes, lessonsRes, chRes, modRes, lvRes, wordTrRes] = await Promise.all([
    fetchAllRows<Word>(() => sb.from('words').select('*').eq('status', 'published').order('id')),
    fetchAllRows<{ lesson_id: number; word_id: number; sort: number }>(() =>
      sb.from('lesson_words').select('lesson_id, word_id, sort').order('lesson_id').order('sort').order('word_id')
    ),
    sb.from('lessons').select('id, chapter_id, number, sort').eq('status', 'published').order('sort').order('number'),
    sb.from('chapters').select('id, module_id').eq('status', 'published'),
    sb.from('modules').select('id, level_id').eq('status', 'published'),
    sb.from('levels').select('id').eq('status', 'published'),
    activeLang !== 'ru'
      ? fetchAllRows<{ entity_id: string; field: string; text: string }>(() =>
          sb
            .from('translations')
            .select('entity_id, field, text')
            .eq('entity_type', 'word')
            .eq('lang', activeLang)
            .eq('status', 'published')
            .in('field', ['ru', 'text'])
            .order('id')
        )
      : Promise.resolve({ data: [] as Array<{ entity_id: string; field: string; text: string }>, error: null })
  ]);

  if (wordsRes.error) throw wordsRes.error;
  const wordTrMap = new Map<string, string>();
  for (const r of (wordTrRes.data ?? []) as Array<{ entity_id: string; field: string; text: string }>) {
    if (r.text && (r.field === 'text' || r.field === 'ru')) {
      wordTrMap.set(r.entity_id, r.text);
    }
  }
  const allWordsMap = new Map<number, Word>(
    ((wordsRes.data ?? []) as Word[]).map((w) => [
      w.id,
      wordTrMap.has(String(w.id)) ? { ...w, ru: wordTrMap.get(String(w.id))! } : w
    ])
  );

  const pubLevelIds = new Set<number>(((lvRes.data ?? []) as Array<{ id: number }>).map((x) => x.id));
  const pubModuleIds = new Set<number>(
    ((modRes.data ?? []) as Array<{ id: number; level_id: number }>)
      .filter((m) => pubLevelIds.has(m.level_id))
      .map((m) => m.id)
  );
  const pubChapterIds = new Set<number>(
    ((chRes.data ?? []) as Array<{ id: number; module_id: number }>)
      .filter((c) => pubModuleIds.has(c.module_id))
      .map((c) => c.id)
  );
  const activeLessons = ((lessonsRes.data ?? []) as Array<{ id: number; chapter_id: number }>).filter((l) =>
    pubChapterIds.has(l.chapter_id)
  );
  const activeLessonIds = new Set<number>(activeLessons.map((l) => l.id));

  // Упорядочиваем слова строго по урокам активных опубликованных уровней
  const orderedWords: Word[] = [];
  const seen = new Set<number>();
  const lessonRank = new Map<number, number>();
  activeLessons.forEach((l, idx) => lessonRank.set(l.id, idx));

  const rawLinks = (lwRes.data ?? []) as Array<{ lesson_id: number; word_id: number; sort: number }>;
  const sortedLinks = rawLinks
    .filter((lk) => activeLessonIds.has(lk.lesson_id))
    .sort((a, b) => (lessonRank.get(a.lesson_id) ?? 9999) - (lessonRank.get(b.lesson_id) ?? 9999) || a.sort - b.sort);

  for (const lk of sortedLinks) {
    const w = allWordsMap.get(lk.word_id);
    if (w && !seen.has(w.id)) {
      seen.add(w.id);
      orderedWords.push(w);
    }
  }

  const totalProgramWords = orderedWords.length;
  const localPracticed = getLocalPracticedWordIds();

  if (!studentId) {
    const guestProg = new Map<number, WordProgressRow>();
    for (const wid of localPracticed) {
      guestProg.set(wid, {
        student_id: 'guest',
        word_id: wid,
        stage: 1,
        known: false,
        mistakes: 0,
        lapses: 0,
        interval_days: 1,
        first_seen: todayStr,
        next_review: null,
        last_rating: 2,
        learned_at: todayStr,
        updated_at: todayStr
      });
    }
    const visibleGuestWords = unlockedWordIds
      ? orderedWords.filter((w) => unlockedWordIds.has(w.id) || localPracticed.has(w.id))
      : orderedWords;

    return {
      words: visibleGuestWords,
      totalProgramWords,
      progressMap: guestProg,
      favorites: getLocalFavorites(),
      todayStr,
      todayLog: null,
      todayTraining: null,
      history: []
    };
  }

  const [progRes, favRes, dayRes, trRes, histRes] = await Promise.all([
    fetchAllRows<WordProgressRow>(() =>
      sb.from('word_progress').select('*').eq('student_id', studentId).order('word_id')
    ),
    fetchAllRows<{ word_id: number }>(() =>
      sb.from('favorite_words').select('word_id').eq('student_id', studentId).order('word_id')
    ),
    sb.from('daily_log').select('*').eq('student_id', studentId).eq('day', todayStr).maybeSingle(),
    sb.from('training_log').select('*').eq('student_id', studentId).eq('day', todayStr).maybeSingle(),
    sb
      .from('review_history')
      .select('id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at')
      .eq('student_id', studentId)
      .order('reviewed_at', { ascending: false })
      .limit(40)
  ]);

  const progressMap = new Map<number, WordProgressRow>(
    ((progRes.data ?? []) as WordProgressRow[]).map((p) => [p.word_id, p])
  );
  const favorites = new Set<number>(((favRes.data ?? []) as Array<{ word_id: number }>).map((f) => f.word_id));
  saveLocalFavorites(favorites);

  const visibleWords = unlockedWordIds
    ? orderedWords.filter((w) => {
        if (unlockedWordIds.has(w.id)) return true;
        const p = progressMap.get(w.id);
        return Boolean(p && (p.stage > 0 || p.known));
      })
    : orderedWords;

  const result: SrsDashboardData = {
    words: visibleWords,
    totalProgramWords,
    progressMap,
    favorites,
    todayStr,
    todayLog: (dayRes.data as DailyLogRow | null) ?? null,
    todayTraining: (trRes.data as TrainingLogRow | null) ?? null,
    history: (histRes.data ?? []) as ReviewHistoryItem[]
  };
  void saveOfflineKv<SerializedSrsSnap>(srsCacheKey, {
    words: visibleWords,
    totalProgramWords,
    progressEntries: [...progressMap.entries()],
    favorites: [...favorites],
    todayStr,
    todayLog: result.todayLog,
    todayTraining: result.todayTraining,
    history: result.history
  });
  return result;
  } catch (err) {
    const cached = await getOfflineKv<SerializedSrsSnap>(srsCacheKey);
    if (cached) return restoreSrsSnap(cached);
    throw err;
  }
}

export function isWordTaken(p: WordProgressRow | undefined): boolean {
  return Boolean(p && (p.stage > 0 || p.known));
}

export function isWordLearned(p: WordProgressRow | undefined): boolean {
  return Boolean(p && (p.stage >= 3 || p.known));
}

export function isWordConfirmed(p: WordProgressRow | undefined): boolean {
  return Boolean(p && p.stage >= 3);
}

export function isWordDifficult(p: WordProgressRow | undefined): boolean {
  return Boolean(p && p.stage > 0 && (p.mistakes >= 2 || p.lapses >= 1));
}

export function getDueReviewWords(
  words: Word[],
  progressMap: Map<number, WordProgressRow>,
  todayStr: string,
  cap = 999
): Word[] {
  return words
    .filter((w) => {
      const p = progressMap.get(w.id);
      return Boolean(p && p.stage > 0 && p.next_review && p.next_review <= todayStr);
    })
    .sort((a, b) => {
      const pa = progressMap.get(a.id)!;
      const pb = progressMap.get(b.id)!;
      const cmpDate = (pa.next_review || '').localeCompare(pb.next_review || '');
      if (cmpDate !== 0) return cmpDate;
      return (pb.mistakes || 0) - (pa.mistakes || 0);
    })
    .slice(0, cap);
}

export function pickNewWords(
  words: Word[],
  progressMap: Map<number, WordProgressRow>,
  count: number,
  skipIds: number[] = []
): Word[] {
  const skip = new Set<number>(skipIds);
  const takenKeys = new Set<string>();
  for (const w of words) {
    if (isWordTaken(progressMap.get(w.id))) {
      takenKeys.add(`${w.ar_plain}|${w.ru}`);
    }
  }
  const out: Word[] = [];
  for (const w of words) {
    if (out.length >= count) break;
    if (skip.has(w.id) || isWordTaken(progressMap.get(w.id))) continue;
    const key = `${w.ar_plain}|${w.ru}`;
    if (takenKeys.has(key)) continue;
    takenKeys.add(key);
    out.push(w);
  }
  return out;
}

export function countRemainingWords(words: Word[], progressMap: Map<number, WordProgressRow>): number {
  return pickNewWords(words, progressMap, 99999).length;
}

export function calcAdjustedNewCount(goal: DailyGoalTier, dueCount: number): number {
  return dueCount > DEBT_THRESHOLD ? Math.max(3, Math.ceil(goal / 2)) : goal;
}

export function getDailyStepsList(newIds: number[], reviewIds: number[]): DailyStepKey[] {
  const list: DailyStepKey[] = [];
  if (newIds.length > 0) list.push('intro', 'speak', 'practice');
  if (reviewIds.length > 0) list.push('review');
  if (newIds.length > 0) list.push('final');
  return list;
}

// Подбор до 10 слов для «Тренировки дня» (свежие слова + просроченные + трудные слова)
export function pickTrainingOfDayWords(data: SrsDashboardData): Word[] {
  const { words, progressMap, todayStr, todayLog } = data;
  const inTodayReview = new Set<number>(todayLog?.review_ids ?? []);
  const out: Word[] = [];
  const seen = new Set<number>();

  const push = (w: Word): void => {
    if (out.length >= 10 || seen.has(w.id)) return;
    seen.add(w.id);
    out.push(w);
  };

  // 1. Слова, выученные сегодня (через 4 часа после урока, либо сразу, если норма на сегодня уже закрыта)
  const normCompleted = Boolean(todayLog?.completed_at);
  for (const w of words) {
    const p = progressMap.get(w.id);
    if (!p || p.stage <= 0 || p.first_seen !== todayStr) continue;
    const elapsedMs = p.learned_at ? Date.now() - Date.parse(p.learned_at) : 0;
    if (normCompleted || elapsedMs >= 4 * 3600 * 1000) {
      push(w);
    }
  }

  // 2. Слова, ждущие повторения, не вошедшие в сегодняшний план
  for (const w of getDueReviewWords(words, progressMap, todayStr, 30)) {
    if (!inTodayReview.has(w.id)) push(w);
  }

  // 3. Сложные слова (2+ ошибок или срыв интервала)
  for (const w of words) {
    if (isWordDifficult(progressMap.get(w.id))) push(w);
  }

  // 4. Избранные слова ученика, которые уже взяты в изучение
  for (const w of words) {
    if (data.favorites.has(w.id) && (progressMap.get(w.id)?.stage ?? 0) > 0) push(w);
  }

  return out;
}

// Вызовы серверных RPC (с автоматической очередью синхронизации при офлайне)
export async function rpcSetDailyGoal(goal: DailyGoalTier): Promise<void> {
  if (!isBrowserOnline()) {
    await enqueueSyncTask({ kind: 'rpc', createdAt: Date.now(), payload: { fn: 'set_daily_goal', args: { g: goal } } });
    return;
  }
  try {
    const { error } = await sb.rpc('set_daily_goal', { g: goal });
    if (error) throw error;
  } catch {
    await enqueueSyncTask({ kind: 'rpc', createdAt: Date.now(), payload: { fn: 'set_daily_goal', args: { g: goal } } });
  }
}

export async function rpcStartDay(newIds: number[], reviewIds: number[]): Promise<DailyLogRow> {
  const { data, error } = await sb.rpc('start_day', { p_new: newIds, p_review: reviewIds });
  if (error) throw error;
  return data as DailyLogRow;
}

export async function rpcDayStep(step: DailyStepKey): Promise<DailyLogRow> {
  const { data, error } = await sb.rpc('day_step', { p_step: step });
  if (error) throw error;
  return data as DailyLogRow;
}

export async function rpcMarkWordKnown(wordId: number): Promise<void> {
  if (!isBrowserOnline()) {
    await enqueueSyncTask({ kind: 'rpc', createdAt: Date.now(), payload: { fn: 'mark_word_known', args: { p_word_id: wordId } } });
    return;
  }
  try {
    const { error } = await sb.rpc('mark_word_known', { p_word_id: wordId });
    if (error) throw error;
  } catch {
    await enqueueSyncTask({ kind: 'rpc', createdAt: Date.now(), payload: { fn: 'mark_word_known', args: { p_word_id: wordId } } });
  }
}

export async function rpcRecordWords(
  items: Array<{ id: number; ok: boolean; new?: boolean; r?: number }>
): Promise<void> {
  if (!items.length) return;
  if (!isBrowserOnline()) {
    await enqueueSyncTask({ kind: 'rpc', createdAt: Date.now(), payload: { fn: 'record_words', args: { items } } });
    return;
  }
  try {
    const { error } = await sb.rpc('record_words', { items });
    if (error) throw error;
  } catch {
    await enqueueSyncTask({ kind: 'rpc', createdAt: Date.now(), payload: { fn: 'record_words', args: { items } } });
  }
}

export async function rpcCompleteDay(accuracy: number): Promise<DailyLogRow> {
  if (!isBrowserOnline()) {
    await enqueueSyncTask({ kind: 'rpc', createdAt: Date.now(), payload: { fn: 'complete_day', args: { p_accuracy: accuracy } } });
    return {
      day_date: new Date().toISOString().slice(0, 10),
      completed_at: new Date().toISOString(),
      accuracy_pct: accuracy
    } as unknown as DailyLogRow;
  }
  try {
    const { data, error } = await sb.rpc('complete_day', { p_accuracy: accuracy });
    if (error) throw error;
    return data as DailyLogRow;
  } catch {
    await enqueueSyncTask({ kind: 'rpc', createdAt: Date.now(), payload: { fn: 'complete_day', args: { p_accuracy: accuracy } } });
    return {
      day_date: new Date().toISOString().slice(0, 10),
      completed_at: new Date().toISOString(),
      accuracy_pct: accuracy
    } as unknown as DailyLogRow;
  }
}

export async function rpcCompleteTraining(wordsCount: number, accuracy: number): Promise<TrainingLogRow> {
  if (!isBrowserOnline()) {
    await enqueueSyncTask({
      kind: 'rpc',
      createdAt: Date.now(),
      payload: { fn: 'complete_training', args: { p_words: wordsCount, p_accuracy: accuracy } }
    });
    return { words_count: wordsCount, accuracy_pct: accuracy } as unknown as TrainingLogRow;
  }
  try {
    const { data, error } = await sb.rpc('complete_training', { p_words: wordsCount, p_accuracy: accuracy });
    if (error) throw error;
    return data as TrainingLogRow;
  } catch {
    await enqueueSyncTask({
      kind: 'rpc',
      createdAt: Date.now(),
      payload: { fn: 'complete_training', args: { p_words: wordsCount, p_accuracy: accuracy } }
    });
    return { words_count: wordsCount, accuracy_pct: accuracy } as unknown as TrainingLogRow;
  }
}
