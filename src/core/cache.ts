import type { LessonBundle } from '../domain/types';

// Ленивый кэш уроков в IndexedDB с проверкой content_version (Часть 14 ТЗ: не грузить всю базу при старте)
const DB_NAME = 'arabic_room_cache_v1';
const STORE = 'lessons';

interface CachedLesson {
  key: string;
  version: number;
  savedAt: number;
  bundle: LessonBundle;
}

let cacheDbPromise: Promise<IDBDatabase> | null = null;

function openCacheDb(): Promise<IDBDatabase> {
  if (cacheDbPromise) return cacheDbPromise;
  cacheDbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => {
      const db = req.result;
      db.onclose = () => {
        cacheDbPromise = null;
      };
      db.onversionchange = () => {
        try {
          db.close();
        } catch {
          // ignore
        }
        cacheDbPromise = null;
      };
      resolve(db);
    };
    req.onerror = () => {
      cacheDbPromise = null;
      reject(req.error);
    };
  });
  return cacheDbPromise;
}

export async function getCachedLesson(
  lessonId: number,
  expectedVersion: number,
  lang = 'ru'
): Promise<LessonBundle | null> {
  try {
    const db = await openCacheDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).get(`lesson:v6:${lessonId}:${lang}`);
      req.onsuccess = () => {
        const rec = req.result as CachedLesson | undefined;
        resolve(rec && rec.version === expectedVersion ? rec.bundle : null);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function getCachedLessonAnyVersion(
  lessonId: number,
  lang = 'ru'
): Promise<LessonBundle | null> {
  try {
    const db = await openCacheDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).get(`lesson:v6:${lessonId}:${lang}`);
      req.onsuccess = () => {
        const rec = req.result as CachedLesson | undefined;
        resolve(rec?.bundle ?? null);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function setCachedLesson(bundle: LessonBundle, lang = 'ru'): Promise<void> {
  try {
    const db = await openCacheDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE, 'readwrite');
      const rec: CachedLesson = {
        key: `lesson:v6:${bundle.lesson.id}:${lang}`,
        version: bundle.lesson.content_version,
        savedAt: Date.now(),
        bundle
      };
      tx.objectStore(STORE).put(rec);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Игнорируем в приватном режиме Safari, если IndexedDB недоступна
  }
}
