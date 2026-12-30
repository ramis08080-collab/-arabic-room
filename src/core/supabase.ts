import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from './config';

function safeLocalGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeLocalSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore WebView storage quota / privacy errors
  }
}

function safeLocalRemove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

/**
 * Надёжное хранилище сессии Supabase для iOS/Android:
 * на мобильных платформах токен хранится в нативном UserDefaults (iOS) /
 * SharedPreferences (Android), переживающем обновления TestFlight/App Store/Google Play
 * и очистки кэша WKWebView. При первом запуске бесшовно мигрирует текущую сессию из localStorage.
 */
const resilientAuthStorage = {
  async getItem(key: string): Promise<string | null> {
    if (!Capacitor.isNativePlatform()) {
      return safeLocalGet(key);
    }
    try {
      const { value } = await Preferences.get({ key });
      if (value !== null) {
        safeLocalSet(key, value);
        return value;
      }
    } catch {
      // fallback to localStorage below
    }
    const legacy = safeLocalGet(key);
    if (legacy !== null) {
      try {
        await Preferences.set({ key, value: legacy });
      } catch {
        // ignore migration error
      }
    }
    return legacy;
  },
  async setItem(key: string, value: string): Promise<void> {
    safeLocalSet(key, value);
    if (!Capacitor.isNativePlatform()) return;
    try {
      await Preferences.set({ key, value });
    } catch {
      // ignore
    }
  },
  async removeItem(key: string): Promise<void> {
    safeLocalRemove(key);
    if (!Capacitor.isNativePlatform()) return;
    try {
      await Preferences.remove({ key });
    } catch {
      // ignore
    }
  }
};

export const sb = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    flowType: 'pkce',
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storage: resilientAuthStorage
  }
});

/**
 * Paginates any Supabase PostgREST select query past the server's default 1000-row cap.
 * Always include a deterministic `.order(...)` in `buildQuery` so pages never skip/duplicate rows.
 */
export async function fetchAllRows<T>(
  buildQuery: () => {
    range: (from: number, to: number) => PromiseLike<{ data: unknown[] | null; error: { message: string } | null }>;
  },
  pageSize = 1000
): Promise<{ data: T[]; error: { message: string } | null }> {
  const all: T[] = [];
  let from = 0;
  while (true) {
    const { data, error } = await buildQuery().range(from, from + pageSize - 1);
    if (error) return { data: all, error };
    const chunk = (data ?? []) as T[];
    all.push(...chunk);
    if (chunk.length < pageSize) break;
    from += pageSize;
  }
  return { data: all, error: null };
}
