import type { LessonBundle, Profile } from '../domain/types';
import { getCachedLesson } from './cache';
import { sb } from './supabase';

// Unified Offline Engine for Arabic Room (iOS, Android & Web):
// 1) Offline snapshots (profile, curriculum overview) so app boots smoothly with zero network.
// 2) Persistent IndexedDB audio blob store so downloaded MP3s play instantly at 0ms offline.
// 3) Persistent Sync Queue (Outbox) for lesson progress, XP, and SRS reviews with automatic background sync.
// 4) Resumable, delta-aware full-course downloader (skips unchanged lessons & already-downloaded audio).

const OFFLINE_DB_NAME = 'arabic_room_offline_v1';
const OFFLINE_DB_VERSION = 1;
const STORE_KV = 'kv';
const STORE_AUDIO = 'audio_blobs';
const STORE_QUEUE = 'sync_queue';

export type SyncTask =
  | {
      id?: number;
      kind: 'lesson_progress';
      createdAt: number;
      payload: {
        student_id: string;
        lesson_id: number;
        progress_pct: number;
        best_score: number;
        golden: boolean;
        attempts: number;
        last_mistakes: Array<{ prompt: string; yours: string; expected: string }>;
        completed_at: string | null;
        updated_at: string;
      };
    }
  | {
      id?: number;
      kind: 'rpc';
      createdAt: number;
      payload: {
        fn: string;
        args: Record<string, unknown>;
      };
    }
  | {
      id?: number;
      kind: 'favorite_word';
      createdAt: number;
      payload: {
        student_id: string;
        word_id: number;
        action: 'add' | 'remove';
      };
    };

export interface OfflineCourseStats {
  downloadedLessons: number;
  totalLessons: number;
  audioCount: number;
  audioBytes: number;
  updatedAt: string | null;
}

export interface CourseDownloadProgress {
  active: boolean;
  percent: number;
  doneLessons: number;
  totalLessons: number;
  doneAudio: number;
  totalAudio: number;
  downloadedBytes: number;
  error: string | null;
}

let dbPromise: Promise<IDBDatabase> | null = null;

function openOfflineDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(OFFLINE_DB_NAME, OFFLINE_DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_KV)) {
        db.createObjectStore(STORE_KV, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORE_AUDIO)) {
        db.createObjectStore(STORE_AUDIO, { keyPath: 'url' });
      }
      if (!db.objectStoreNames.contains(STORE_QUEUE)) {
        db.createObjectStore(STORE_QUEUE, { keyPath: 'id', autoIncrement: true });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => {
      dbPromise = null;
      reject(req.error);
    };
  });
  return dbPromise;
}

// ============================================================================
// 1. Key-Value Snapshots (Profile, Overview, Course Stats)
// ============================================================================
export async function saveOfflineKv<T>(key: string, value: T): Promise<void> {
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_KV, 'readwrite');
      tx.objectStore(STORE_KV).put({ key, value, savedAt: Date.now() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore in private mode
  }
}

export async function getOfflineKv<T>(key: string): Promise<T | null> {
  try {
    const db = await openOfflineDb();
    return await new Promise<T | null>((resolve) => {
      const tx = db.transaction(STORE_KV, 'readonly');
      const req = tx.objectStore(STORE_KV).get(key);
      req.onsuccess = () => {
        const rec = req.result as { value?: T } | undefined;
        resolve(rec?.value ?? null);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function saveOfflineProfile(userId: string, profile: Profile): Promise<void> {
  await saveOfflineKv(`profile:${userId}`, profile);
}

export async function getOfflineProfile(userId: string): Promise<Profile | null> {
  return getOfflineKv<Profile>(`profile:${userId}`);
}

// ============================================================================
// 2. Audio Blob Store (0ms offline playback on iOS/Android/Web)
// ============================================================================
export async function hasCachedAudio(url: string): Promise<boolean> {
  if (!url) return false;
  try {
    const db = await openOfflineDb();
    return await new Promise<boolean>((resolve) => {
      const tx = db.transaction(STORE_AUDIO, 'readonly');
      const req = tx.objectStore(STORE_AUDIO).getKey(url);
      req.onsuccess = () => resolve(Boolean(req.result));
      req.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}

export async function getCachedAudioBlob(url: string): Promise<Blob | null> {
  if (!url) return null;
  try {
    const db = await openOfflineDb();
    return await new Promise<Blob | null>((resolve) => {
      const tx = db.transaction(STORE_AUDIO, 'readonly');
      const req = tx.objectStore(STORE_AUDIO).get(url);
      req.onsuccess = () => {
        const rec = req.result as { blob?: Blob } | undefined;
        resolve(rec?.blob ?? null);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function saveCachedAudioBlob(url: string, blob: Blob): Promise<void> {
  if (!url || !blob || blob.size === 0) return;
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_AUDIO, 'readwrite');
      tx.objectStore(STORE_AUDIO).put({ url, blob, size: blob.size, savedAt: Date.now() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore quota errors
  }
}

export async function getOfflineCourseStats(): Promise<OfflineCourseStats> {
  const meta = await getOfflineKv<{ downloadedLessons?: number; totalLessons?: number; updatedAt?: string }>('course_meta');
  let audioCount = 0;
  let audioBytes = 0;
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_AUDIO, 'readonly');
      const req = tx.objectStore(STORE_AUDIO).openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (cursor) {
          const val = cursor.value as { size?: number; blob?: Blob };
          audioCount++;
          audioBytes += Number(val.size ?? val.blob?.size ?? 0);
          cursor.continue();
        } else {
          resolve();
        }
      };
      req.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
  return {
    downloadedLessons: meta?.downloadedLessons ?? 0,
    totalLessons: meta?.totalLessons ?? 0,
    audioCount,
    audioBytes,
    updatedAt: meta?.updatedAt ?? null
  };
}

export async function clearOfflineCourseData(): Promise<void> {
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction([STORE_AUDIO, STORE_KV], 'readwrite');
      tx.objectStore(STORE_AUDIO).clear();
      tx.objectStore(STORE_KV).delete('course_meta');
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}

// ============================================================================
// 3. Offline Sync Queue (Outbox) + Automatic Background Sync
// ============================================================================
type StatusListener = (status: { online: boolean; pendingCount: number; syncing: boolean }) => void;
const statusListeners = new Set<StatusListener>();
let isSyncingQueue = false;
let cachedPendingCount = 0;
let syncWatcherStarted = false;

export function isBrowserOnline(): boolean {
  return typeof navigator === 'undefined' ? true : navigator.onLine !== false;
}

function notifyStatusListeners(): void {
  const st = { online: isBrowserOnline(), pendingCount: cachedPendingCount, syncing: isSyncingQueue };
  statusListeners.forEach((fn) => {
    try {
      fn(st);
    } catch {
      // ignore
    }
  });
}

export function subscribeOfflineStatus(cb: StatusListener): () => void {
  statusListeners.add(cb);
  cb({ online: isBrowserOnline(), pendingCount: cachedPendingCount, syncing: isSyncingQueue });
  return () => statusListeners.delete(cb);
}

export async function getPendingSyncCount(): Promise<number> {
  try {
    const db = await openOfflineDb();
    const count = await new Promise<number>((resolve) => {
      const tx = db.transaction(STORE_QUEUE, 'readonly');
      const req = tx.objectStore(STORE_QUEUE).count();
      req.onsuccess = () => resolve(Number(req.result ?? 0));
      req.onerror = () => resolve(0);
    });
    cachedPendingCount = count;
    return count;
  } catch {
    return 0;
  }
}

export async function enqueueSyncTask(task: SyncTask): Promise<void> {
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_QUEUE, 'readwrite');
      tx.objectStore(STORE_QUEUE).add(task);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    await getPendingSyncCount();
    notifyStatusListeners();
  } catch {
    // ignore
  }
}

async function listSyncTasks(): Promise<SyncTask[]> {
  try {
    const db = await openOfflineDb();
    return await new Promise<SyncTask[]>((resolve) => {
      const tx = db.transaction(STORE_QUEUE, 'readonly');
      const req = tx.objectStore(STORE_QUEUE).getAll();
      req.onsuccess = () => resolve((req.result ?? []) as SyncTask[]);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

async function deleteSyncTask(id: number): Promise<void> {
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_QUEUE, 'readwrite');
      tx.objectStore(STORE_QUEUE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}

async function executeSyncTask(task: SyncTask): Promise<boolean> {
  try {
    if (task.kind === 'lesson_progress') {
      const p = task.payload;
      // Merge safely with server's existing best_score so multi-device study never downgrades score
      const { data: existing } = await sb
        .from('lesson_progress')
        .select('best_score, golden, attempts, progress_pct')
        .eq('student_id', p.student_id)
        .eq('lesson_id', p.lesson_id)
        .maybeSingle();

      const mergedBest = Math.max(Number(existing?.best_score ?? 0), p.best_score);
      const mergedGolden = Boolean(existing?.golden || p.golden);
      const mergedAttempts = Math.max(Number(existing?.attempts ?? 0), p.attempts);
      const mergedPct = Math.max(Number(existing?.progress_pct ?? 0), p.progress_pct);

      const { error } = await sb.from('lesson_progress').upsert({
        student_id: p.student_id,
        lesson_id: p.lesson_id,
        progress_pct: mergedGolden ? 100 : mergedPct,
        best_score: mergedBest,
        golden: mergedGolden,
        attempts: mergedAttempts,
        last_mistakes: p.last_mistakes,
        completed_at: mergedBest >= 75 ? p.completed_at || new Date().toISOString() : null,
        updated_at: new Date().toISOString()
      });
      return !error;
    }

    if (task.kind === 'rpc') {
      const { error } = await sb.rpc(task.payload.fn, task.payload.args);
      return !error;
    }

    if (task.kind === 'favorite_word') {
      const p = task.payload;
      if (p.action === 'add') {
        const { error } = await sb
          .from('favorite_words')
          .upsert({ student_id: p.student_id, word_id: p.word_id });
        return !error;
      } else {
        const { error } = await sb
          .from('favorite_words')
          .delete()
          .eq('student_id', p.student_id)
          .eq('word_id', p.word_id);
        return !error;
      }
    }

    return true;
  } catch {
    return false;
  }
}

export async function syncOfflineQueue(onSynced?: () => void): Promise<number> {
  if (isSyncingQueue || !isBrowserOnline()) return 0;
  const tasks = await listSyncTasks();
  if (!tasks.length) {
    cachedPendingCount = 0;
    notifyStatusListeners();
    return 0;
  }

  isSyncingQueue = true;
  notifyStatusListeners();
  let synced = 0;

  try {
    for (const t of tasks) {
      if (!isBrowserOnline()) break;
      const ok = await executeSyncTask(t);
      if (ok && typeof t.id === 'number') {
        await deleteSyncTask(t.id);
        synced++;
      } else {
        // Stop on network failure and retry when connection stabilizes
        break;
      }
    }
  } finally {
    isSyncingQueue = false;
    await getPendingSyncCount();
    notifyStatusListeners();
    if (synced > 0) {
      onSynced?.();
    }
  }
  return synced;
}

export function startOfflineSyncWatcher(onSynced?: () => void): void {
  if (syncWatcherStarted) return;
  syncWatcherStarted = true;

  void getPendingSyncCount().then(() => notifyStatusListeners());

  const trigger = () => {
    notifyStatusListeners();
    if (isBrowserOnline()) {
      void syncOfflineQueue(onSynced);
    }
  };

  window.addEventListener('online', trigger);
  window.addEventListener('offline', () => notifyStatusListeners());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') trigger();
  });
  window.setInterval(() => {
    if (isBrowserOnline() && cachedPendingCount > 0) {
      void syncOfflineQueue(onSynced);
    }
  }, 30000);
}

// ============================================================================
// 4. Full Course Downloader (Resumable & Delta-aware by content_version)
// ============================================================================
let activeDownloadAbort: AbortController | null = null;
let currentDownloadState: CourseDownloadProgress = {
  active: false,
  percent: 0,
  doneLessons: 0,
  totalLessons: 0,
  doneAudio: 0,
  totalAudio: 0,
  downloadedBytes: 0,
  error: null
};
const downloadListeners = new Set<(p: CourseDownloadProgress) => void>();

export function getCourseDownloadProgress(): CourseDownloadProgress {
  return { ...currentDownloadState };
}

export function subscribeCourseDownload(cb: (p: CourseDownloadProgress) => void): () => void {
  downloadListeners.add(cb);
  cb({ ...currentDownloadState });
  return () => downloadListeners.delete(cb);
}

function emitDownloadProgress(patch: Partial<CourseDownloadProgress>): void {
  currentDownloadState = { ...currentDownloadState, ...patch };
  downloadListeners.forEach((fn) => {
    try {
      fn({ ...currentDownloadState });
    } catch {
      // ignore
    }
  });
}

export function abortCourseDownload(): void {
  if (activeDownloadAbort) {
    activeDownloadAbort.abort();
    activeDownloadAbort = null;
  }
  emitDownloadProgress({ active: false });
}

function collectAudioUrlsFromBundle(bundle: LessonBundle): string[] {
  const urls = new Set<string>();
  const isAudioUrl = (s: string): boolean => {
    if (!s.startsWith('http://') && !s.startsWith('https://')) return false;
    const lower = s.toLowerCase();
    return (
      lower.includes('/audio/') ||
      lower.includes('.mp3') ||
      lower.includes('.m4a') ||
      lower.includes('.wav') ||
      lower.includes('.ogg') ||
      lower.includes('.aac')
    );
  };
  const walk = (node: unknown): void => {
    if (!node) return;
    if (typeof node === 'string') {
      if (isAudioUrl(node)) urls.add(node);
      return;
    }
    if (Array.isArray(node)) {
      for (const item of node) walk(item);
      return;
    }
    if (typeof node === 'object') {
      for (const val of Object.values(node as Record<string, unknown>)) {
        walk(val);
      }
    }
  };
  walk(bundle);
  return [...urls];
}

export async function downloadFullCourseForOffline(
  lang: string,
  fetchOverviewFn: (l: string) => Promise<{ lessons: Array<{ id: number; content_version: number }> }>,
  fetchBundleFn: (lesson: never, force: boolean, l: string) => Promise<LessonBundle>
): Promise<void> {
  if (currentDownloadState.active) return;
  if (!isBrowserOnline()) {
    emitDownloadProgress({ active: false, error: 'Нет подключения к интернету' });
    return;
  }

  const controller = new AbortController();
  activeDownloadAbort = controller;
  emitDownloadProgress({
    active: true,
    percent: 1,
    doneLessons: 0,
    totalLessons: 0,
    doneAudio: 0,
    totalAudio: 0,
    downloadedBytes: 0,
    error: null
  });

  try {
    const overview = await fetchOverviewFn(lang);
    const lessons = overview.lessons;
    const totalLessons = lessons.length;
    const allAudioUrls = new Set<string>();

    emitDownloadProgress({ totalLessons });

    // Phase 1 (0% -> 35%): Cache every lesson bundle (skips already-cached up-to-date versions)
    for (let i = 0; i < lessons.length; i++) {
      if (controller.signal.aborted) return;
      const les = lessons[i];
      let bundle = await getCachedLesson(les.id, les.content_version, lang);
      if (!bundle) {
        bundle = await fetchBundleFn(les as never, false, lang);
      }
      for (const u of collectAudioUrlsFromBundle(bundle)) {
        allAudioUrls.add(u);
      }
      const doneLessons = i + 1;
      const pct = Math.max(2, Math.round((doneLessons / Math.max(1, totalLessons)) * 35));
      emitDownloadProgress({ doneLessons, totalAudio: allAudioUrls.size, percent: pct });
    }

    // Phase 2 (35% -> 100%): Download missing MP3 audio files in parallel batches of 6
    const audioList = [...allAudioUrls];
    const totalAudio = audioList.length;
    let doneAudio = 0;
    let downloadedBytes = 0;
    const BATCH = 6;

    for (let i = 0; i < audioList.length; i += BATCH) {
      if (controller.signal.aborted) return;
      const slice = audioList.slice(i, i + BATCH);
      await Promise.all(
        slice.map(async (url) => {
          if (controller.signal.aborted) return;
          try {
            const exists = await hasCachedAudio(url);
            if (!exists) {
              const resp = await fetch(url, { signal: controller.signal });
              if (resp.ok) {
                const blob = await resp.blob();
                await saveCachedAudioBlob(url, blob);
                downloadedBytes += blob.size;
              }
            }
          } catch {
            // tolerate individual audio hiccup; user can re-tap to finish missing items
          } finally {
            doneAudio++;
          }
        })
      );
      const pct = 35 + Math.round((doneAudio / Math.max(1, totalAudio)) * 65);
      emitDownloadProgress({ doneAudio, totalAudio, downloadedBytes, percent: Math.min(99, pct) });
    }

    if (controller.signal.aborted) return;

    await saveOfflineKv('course_meta', {
      downloadedLessons: totalLessons,
      totalLessons,
      updatedAt: new Date().toISOString()
    });

    emitDownloadProgress({
      active: false,
      percent: 100,
      doneLessons: totalLessons,
      totalLessons,
      doneAudio: totalAudio,
      totalAudio,
      error: null
    });
  } catch (err) {
    if (!controller.signal.aborted) {
      emitDownloadProgress({
        active: false,
        error: (err as Error)?.message || 'Не удалось завершить загрузку. Попробуйте снова при стабильной сети.'
      });
    }
  } finally {
    if (activeDownloadAbort === controller) {
      activeDownloadAbort = null;
    }
  }
}

export function formatBytesCompact(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 МБ';
  const mb = bytes / (1024 * 1024);
  if (mb < 1) return `${Math.max(1, Math.round(bytes / 1024))} КБ`;
  return `${mb.toFixed(mb >= 10 ? 0 : 1)} МБ`;
}
