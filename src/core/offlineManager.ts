import type { LessonBundle, Profile } from '../domain/types';
import { getCachedLesson } from './cache';
import { sb } from './supabase';

// Unified Offline Engine for Arabic Room (iOS, Android & Web):
// 1) Offline snapshots (profile, curriculum overview) so app boots smoothly with zero network.
// 2) Persistent IndexedDB inline ArrayBuffer audio store (immune to iOS WKWebView Blob backing-file eviction)
//    with magic-byte & Content-Length validation, legacy Blob auto-migration, and self-healing delete/refetch.
// 3) Persistent Sync Queue (Outbox) for lesson progress, XP, and SRS reviews with automatic background sync.
// 4) Resumable, delta-aware full-course downloader (repairs corrupted audio & prunes stale URLs).

const OFFLINE_DB_NAME = 'arabic_room_offline_v1';
const OFFLINE_DB_VERSION = 1;
const STORE_KV = 'kv';
const STORE_AUDIO = 'audio_blobs';
const STORE_QUEUE = 'sync_queue';
const AUDIO_FORMAT_VERSION = 2;
const MIN_VALID_AUDIO_BYTES = 256;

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
let persistRequested = false;

export function requestPersistentStorage(): void {
  if (persistRequested) return;
  persistRequested = true;
  try {
    if (typeof navigator !== 'undefined' && navigator.storage?.persist) {
      void navigator.storage.persist().catch(() => {});
    }
  } catch {
    // ignore unsupported environments
  }
}

function resetOfflineDb(): void {
  dbPromise = null;
}

function openOfflineDb(): Promise<IDBDatabase> {
  requestPersistentStorage();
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
    req.onsuccess = () => {
      const db = req.result;
      // iOS WKWebView may close idle IDB connections after backgrounding — clear cached promise so next op reconnects cleanly
      db.onclose = () => resetOfflineDb();
      db.onversionchange = () => {
        try {
          db.close();
        } catch {
          // ignore
        }
        resetOfflineDb();
      };
      resolve(db);
    };
    req.onerror = () => {
      dbPromise = null;
      reject(req.error);
    };
  });
  return dbPromise;
}

async function withOfflineDb<T>(op: (db: IDBDatabase) => Promise<T>, fallback: T): Promise<T> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const db = await openOfflineDb();
      return await op(db);
    } catch {
      resetOfflineDb();
    }
  }
  return fallback;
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
// 2. Validated Inline ArrayBuffer Audio Store (0ms offline playback on iOS/Android/Web)
// ============================================================================
interface CachedAudioRecord {
  url: string;
  buffer?: ArrayBuffer;
  mime?: string;
  blob?: Blob; // legacy format (auto-migrated to inline ArrayBuffer on read)
  size?: number;
  formatVersion?: number;
  savedAt?: number;
}

export interface CachedAudioData {
  buffer: ArrayBuffer;
  mime: string;
}

const inFlightAudioFetches = new Map<string, Promise<CachedAudioData | null>>();

export function isValidAudioBytes(buf: ArrayBuffer | null | undefined, contentType?: string | null): boolean {
  if (!buf || !(buf instanceof ArrayBuffer) || buf.byteLength < MIN_VALID_AUDIO_BYTES) {
    return false;
  }
  const ct = (contentType || '').toLowerCase();
  if (
    ct &&
    (ct.includes('text/') ||
      ct.includes('application/json') ||
      ct.includes('application/xml') ||
      ct.includes('image/'))
  ) {
    return false;
  }

  const bytes = new Uint8Array(buf, 0, Math.min(buf.byteLength, 64));
  // Reject obvious HTML/JSON/XML error payloads even if Content-Type was omitted
  let firstNonWs = 0;
  while (firstNonWs < bytes.length && (bytes[firstNonWs] === 0x20 || bytes[firstNonWs] === 0x09 || bytes[firstNonWs] === 0x0a || bytes[firstNonWs] === 0x0d)) {
    firstNonWs++;
  }
  if (firstNonWs < bytes.length) {
    const ch = bytes[firstNonWs];
    if (ch === 0x3c /* '<' */ || ch === 0x7b /* '{' */) {
      return false;
    }
  }

  // Check standard audio file signatures:
  // 1) ID3v2 MP3 tag ("ID3")
  if (bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) return true;
  // 2) Raw MPEG/ADTS frame sync (0xFF followed by 0xE0..0xFF)
  if (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0) return true;
  // 3) RIFF / WAV ("RIFF")
  if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46) return true;
  // 4) OGG ("OggS")
  if (bytes[0] === 0x4f && bytes[1] === 0x67 && bytes[2] === 0x67 && bytes[3] === 0x53) return true;
  // 5) MP4 / M4A ("....ftyp")
  if (bytes.length >= 8 && bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70) return true;
  // 6) FLAC ("fLaC")
  if (bytes[0] === 0x66 && bytes[1] === 0x4c && bytes[2] === 0x61 && bytes[3] === 0x43) return true;
  // 7) WebM / Matroska
  if (bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) return true;

  // Some MP3 encoders prepend zero padding before the first MPEG sync frame
  for (let i = 1; i < bytes.length - 2; i++) {
    if (bytes[i] === 0x49 && bytes[i + 1] === 0x44 && bytes[i + 2] === 0x33) return true;
    if (bytes[i] === 0xff && (bytes[i + 1] & 0xe0) === 0xe0) return true;
  }

  return false;
}

export async function deleteCachedAudio(url: string): Promise<void> {
  if (!url) return;
  await withOfflineDb<void>(
    (db) =>
      new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_AUDIO, 'readwrite');
        tx.objectStore(STORE_AUDIO).delete(url);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      }),
    undefined
  );
}

export async function saveCachedAudioBuffer(
  url: string,
  buffer: ArrayBuffer,
  mime = 'audio/mpeg'
): Promise<boolean> {
  if (!url || !isValidAudioBytes(buffer, mime)) return false;
  const cleanMime = mime && mime.startsWith('audio/') ? mime : 'audio/mpeg';
  // Store a clean detached copy as inline ArrayBuffer inside IndexedDB (never external Blob files)
  const copy = buffer.slice(0);
  return withOfflineDb<boolean>(
    (db) =>
      new Promise<boolean>((resolve, reject) => {
        const tx = db.transaction(STORE_AUDIO, 'readwrite');
        const rec: CachedAudioRecord = {
          url,
          buffer: copy,
          mime: cleanMime,
          size: copy.byteLength,
          formatVersion: AUDIO_FORMAT_VERSION,
          savedAt: Date.now()
        };
        tx.objectStore(STORE_AUDIO).put(rec);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      }),
    false
  );
}

export async function getCachedAudioBuffer(url: string): Promise<CachedAudioData | null> {
  if (!url) return null;
  const rec = await withOfflineDb<CachedAudioRecord | null>(
    (db) =>
      new Promise<CachedAudioRecord | null>((resolve, reject) => {
        const tx = db.transaction(STORE_AUDIO, 'readonly');
        const req = tx.objectStore(STORE_AUDIO).get(url);
        req.onsuccess = () => resolve((req.result as CachedAudioRecord | undefined) ?? null);
        req.onerror = () => reject(req.error);
      }),
    null
  );
  if (!rec) return null;

  // Fast path: validated inline ArrayBuffer (v2)
  if (rec.buffer instanceof ArrayBuffer) {
    const mime = rec.mime || 'audio/mpeg';
    if (isValidAudioBytes(rec.buffer, mime)) {
      return { buffer: rec.buffer, mime };
    }
    // Corrupted record — self-heal by removing it immediately
    void deleteCachedAudio(url);
    return null;
  }

  // Legacy migration path: Blob stored by older app versions (may fail on iOS if WebKit evicted backing file)
  if (rec.blob instanceof Blob) {
    try {
      const ab = await rec.blob.arrayBuffer();
      const mime = rec.blob.type || rec.mime || 'audio/mpeg';
      if (isValidAudioBytes(ab, mime)) {
        // Transparently upgrade to durable inline ArrayBuffer so future restarts never lose it
        void saveCachedAudioBuffer(url, ab, mime);
        return { buffer: ab, mime };
      }
    } catch {
      // Evicted or unreadable iOS WKWebView Blob backing file
    }
    void deleteCachedAudio(url);
    return null;
  }

  // Unknown/empty record — remove
  void deleteCachedAudio(url);
  return null;
}

export async function hasCachedAudio(url: string): Promise<boolean> {
  const data = await getCachedAudioBuffer(url);
  return Boolean(data && data.buffer.byteLength >= MIN_VALID_AUDIO_BYTES);
}

export async function getCachedAudioBlob(url: string): Promise<Blob | null> {
  const data = await getCachedAudioBuffer(url);
  if (!data) return null;
  return new Blob([data.buffer], { type: data.mime });
}

export async function saveCachedAudioBlob(url: string, blob: Blob): Promise<void> {
  if (!url || !blob || blob.size < MIN_VALID_AUDIO_BYTES) return;
  try {
    const ab = await blob.arrayBuffer();
    await saveCachedAudioBuffer(url, ab, blob.type || 'audio/mpeg');
  } catch {
    // ignore unreadable blob
  }
}

export async function fetchAndCacheAudioBuffer(
  url: string,
  opts: { signal?: AbortSignal; timeoutMs?: number; bypassHttpCache?: boolean } = {}
): Promise<CachedAudioData | null> {
  if (!url) return null;

  // Deduplicate concurrent network fetches for the same URL (unless bypassing HTTP cache for repair)
  if (!opts.bypassHttpCache) {
    const existing = inFlightAudioFetches.get(url);
    if (existing) return existing;
  }

  const run = (async (): Promise<CachedAudioData | null> => {
    const timeoutMs = opts.timeoutMs ?? 15000;
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), timeoutMs);
    const onOuterAbort = () => ctrl.abort();
    opts.signal?.addEventListener('abort', onOuterAbort, { once: true });

    try {
      const resp = await fetch(url, {
        signal: ctrl.signal,
        cache: opts.bypassHttpCache ? 'reload' : 'default'
      });
      if (!resp.ok) return null;

      const contentType = resp.headers.get('content-type');
      const contentLengthRaw = resp.headers.get('content-length');
      const contentEncoding = resp.headers.get('content-encoding');
      const ab = await resp.arrayBuffer();

      // Verify download wasn't truncated mid-stream
      if (contentLengthRaw && !contentEncoding) {
        const expectedLen = Number(contentLengthRaw);
        if (Number.isFinite(expectedLen) && expectedLen > 0 && ab.byteLength < expectedLen) {
          return null;
        }
      }

      if (!isValidAudioBytes(ab, contentType)) {
        return null;
      }

      const mime = contentType && contentType.toLowerCase().startsWith('audio/') ? contentType.split(';')[0].trim() : 'audio/mpeg';
      await saveCachedAudioBuffer(url, ab, mime);
      return { buffer: ab, mime };
    } catch {
      return null;
    } finally {
      window.clearTimeout(timer);
      opts.signal?.removeEventListener('abort', onOuterAbort);
    }
  })();

  if (!opts.bypassHttpCache) {
    inFlightAudioFetches.set(url, run);
    run.finally(() => {
      if (inFlightAudioFetches.get(url) === run) {
        inFlightAudioFetches.delete(url);
      }
    });
  }

  return run;
}

async function pruneStaleAudioUrls(validUrls: Set<string>): Promise<number> {
  if (validUrls.size === 0) return 0;
  return withOfflineDb<number>(
    (db) =>
      new Promise<number>((resolve, reject) => {
        let removed = 0;
        const tx = db.transaction(STORE_AUDIO, 'readwrite');
        const store = tx.objectStore(STORE_AUDIO);
        const req = store.openKeyCursor();
        req.onsuccess = () => {
          const cursor = req.result;
          if (cursor) {
            const key = String(cursor.key);
            if (!validUrls.has(key)) {
              store.delete(cursor.key);
              removed++;
            }
            cursor.continue();
          }
        };
        tx.oncomplete = () => resolve(removed);
        tx.onerror = () => reject(tx.error);
      }),
    0
  );
}

export async function getOfflineCourseStats(): Promise<OfflineCourseStats> {
  const meta = await getOfflineKv<{ downloadedLessons?: number; totalLessons?: number; updatedAt?: string }>('course_meta');
  let audioCount = 0;
  let audioBytes = 0;
  await withOfflineDb<void>(
    (db) =>
      new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_AUDIO, 'readonly');
        const req = tx.objectStore(STORE_AUDIO).openCursor();
        req.onsuccess = () => {
          const cursor = req.result;
          if (cursor) {
            const val = cursor.value as CachedAudioRecord;
            const sz = Number(val.size ?? val.buffer?.byteLength ?? val.blob?.size ?? 0);
            if (sz >= MIN_VALID_AUDIO_BYTES) {
              audioCount++;
              audioBytes += sz;
            }
            cursor.continue();
          } else {
            resolve();
          }
        };
        req.onerror = () => reject(req.error);
      }),
    undefined
  );
  return {
    downloadedLessons: meta?.downloadedLessons ?? 0,
    totalLessons: meta?.totalLessons ?? 0,
    audioCount,
    audioBytes,
    updatedAt: meta?.updatedAt ?? null
  };
}

export async function clearOfflineCourseData(): Promise<void> {
  await withOfflineDb<void>(
    (db) =>
      new Promise<void>((resolve, reject) => {
        const tx = db.transaction([STORE_AUDIO, STORE_KV], 'readwrite');
        tx.objectStore(STORE_AUDIO).clear();
        tx.objectStore(STORE_KV).delete('course_meta');
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      }),
    undefined
  );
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
              const fetched = await fetchAndCacheAudioBuffer(url, {
                signal: controller.signal,
                timeoutMs: 20000
              });
              if (fetched) {
                downloadedBytes += fetched.buffer.byteLength;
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

    // Remove outdated audio versions (?v=...) so IndexedDB never bloats or hits iOS storage quota
    await pruneStaleAudioUrls(allAudioUrls);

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
