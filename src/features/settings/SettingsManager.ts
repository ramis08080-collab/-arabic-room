import { fetchCurriculumOverview, fetchLessonBundle } from '../../core/api';
import { APP_LANGUAGES, type AppLang, uiText } from '../../core/i18n';
import {
  getNativePushPermission,
  isNativeApp,
  registerNativePush,
  unregisterNativePush
} from '../../core/nativeBridge';
import {
  abortCourseDownload,
  clearOfflineCourseData,
  downloadFullCourseForOffline,
  formatBytesCompact,
  getCourseDownloadProgress,
  getOfflineCourseStats,
  getPendingSyncCount,
  isBrowserOnline,
  subscribeCourseDownload,
  syncOfflineQueue,
  type CourseDownloadProgress,
  type OfflineCourseStats
} from '../../core/offlineManager';
import { sb } from '../../core/supabase';
import type { Profile } from '../../domain/types';
import { esc } from '../../ui/helpers';

export type ThemeColor = 'indigo' | 'emerald' | 'sand' | 'sea' | 'garnet' | 'night';
export type ThemeMode = 'auto' | 'light' | 'dark';
export type LessonUiFont = 'manrope' | 'literata' | 'ptserif' | 'golos';
export type ArabicFont = 'amiri' | 'scheherazade' | 'notonaskh';
export type LessonTextScale = 'normal' | 'large' | 'xlarge';

export interface AppPreferences {
  lang: AppLang;
  color: ThemeColor;
  mode: ThemeMode;
  uiFont: LessonUiFont;
  arFont: ArabicFont;
  textScale: LessonTextScale;
  notificationsOn: boolean;
}

export const ICON_GEAR = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;

const COLOR_OPTIONS: Array<{ id: ThemeColor; label: string; c1: string; c2: string }> = [
  { id: 'indigo', label: 'Индиго', c1: '#3530b8', c2: '#ebb63f' },
  { id: 'emerald', label: 'Изумруд', c1: '#0f7a5e', c2: '#e8b84a' },
  { id: 'sand', label: 'Песок', c1: '#a8461f', c2: '#f2c14e' },
  { id: 'sea', label: 'Синева', c1: '#1868b7', c2: '#ffbf2e' },
  { id: 'garnet', label: 'Гранат', c1: '#962b50', c2: '#f0b84a' },
  { id: 'night', label: 'Ночь и золото', c1: '#1f2433', c2: '#e3b94a' }
];

const MODE_OPTIONS: Array<{ id: ThemeMode; label: string }> = [
  { id: 'auto', label: 'Как в системе' },
  { id: 'light', label: 'Светлая' },
  { id: 'dark', label: 'Тёмная' }
];

const UI_FONT_OPTIONS: Array<{ id: LessonUiFont; title: string; sub: string; cssFont: string }> = [
  { id: 'manrope', title: 'Обычный', sub: 'Manrope · по умолчанию', cssFont: "'Manrope', system-ui, sans-serif" },
  { id: 'literata', title: 'Книжный', sub: 'Literata', cssFont: "'Literata', Georgia, serif" },
  { id: 'ptserif', title: 'Академический', sub: 'PT Serif', cssFont: "'PT Serif', Georgia, serif" },
  { id: 'golos', title: 'Спокойный', sub: 'Golos Text', cssFont: "'Golos Text', system-ui, sans-serif" }
];

const AR_FONT_OPTIONS: Array<{ id: ArabicFont; label: string; cssFont: string }> = [
  { id: 'amiri', label: 'Amiri', cssFont: "'Amiri', 'Noto Naskh Arabic', serif" },
  { id: 'scheherazade', label: 'Scheherazade', cssFont: "'Scheherazade New', 'Amiri', serif" },
  { id: 'notonaskh', label: 'Noto Naskh', cssFont: "'Noto Naskh Arabic', 'Amiri', serif" }
];

const SCALE_OPTIONS: Array<{ id: LessonTextScale; label: string }> = [
  { id: 'normal', label: 'Обычный' },
  { id: 'large', label: 'Крупнее' },
  { id: 'xlarge', label: 'Большой' }
];

const STORAGE_KEY = 'arabic_room_prefs_v1';

class SettingsManager {
  public prefs: AppPreferences = this.loadLocal();
  private mediaWatcherBound = false;

  private loadLocal(): AppPreferences {
    const legacyTheme = localStorage.getItem('ar_theme');
    const fallback: AppPreferences = {
      lang: 'ru',
      color: 'emerald',
      mode: legacyTheme === 'light' ? 'light' : 'dark',
      uiFont: 'manrope',
      arFont: 'notonaskh',
      textScale: 'normal',
      notificationsOn: false
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw) as Partial<AppPreferences>;
      return {
        lang: APP_LANGUAGES.some((x) => x.code === parsed.lang) ? (parsed.lang as AppLang) : fallback.lang,
        color: COLOR_OPTIONS.some((x) => x.id === parsed.color) ? (parsed.color as ThemeColor) : fallback.color,
        mode: MODE_OPTIONS.some((x) => x.id === parsed.mode) ? (parsed.mode as ThemeMode) : fallback.mode,
        uiFont: UI_FONT_OPTIONS.some((x) => x.id === parsed.uiFont) ? (parsed.uiFont as LessonUiFont) : fallback.uiFont,
        arFont: AR_FONT_OPTIONS.some((x) => x.id === parsed.arFont) ? (parsed.arFont as ArabicFont) : fallback.arFont,
        textScale: SCALE_OPTIONS.some((x) => x.id === parsed.textScale)
          ? (parsed.textScale as LessonTextScale)
          : fallback.textScale,
        notificationsOn: Boolean(parsed.notificationsOn)
      };
    } catch {
      return fallback;
    }
  }

  private saveLocal(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.prefs));
    } catch {
      // ignore
    }
  }

  init(): void {
    this.applyToDocument();
    if (!this.mediaWatcherBound && typeof window.matchMedia === 'function') {
      this.mediaWatcherBound = true;
      window
        .matchMedia('(prefers-color-scheme: dark)')
        .addEventListener?.('change', () => this.applyToDocument());
    }
  }

  syncFromProfile(profile: Profile | null): void {
    if (!profile) return;
    let changed = false;
    if (profile.lang && APP_LANGUAGES.some((x) => x.code === profile.lang) && profile.lang !== this.prefs.lang) {
      this.prefs.lang = profile.lang as AppLang;
      changed = true;
    }
    if (profile.theme && COLOR_OPTIONS.some((x) => x.id === profile.theme) && profile.theme !== this.prefs.color) {
      this.prefs.color = profile.theme as ThemeColor;
      changed = true;
    }
    if (
      profile.theme_mode &&
      MODE_OPTIONS.some((x) => x.id === profile.theme_mode) &&
      profile.theme_mode !== this.prefs.mode
    ) {
      this.prefs.mode = profile.theme_mode;
      changed = true;
    }
    if (changed) {
      this.saveLocal();
      this.applyToDocument();
    }
  }

  applyToDocument(): void {
    const html = document.documentElement;
    const prefersDark =
      typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const effectiveDark = this.prefs.mode === 'dark' || (this.prefs.mode === 'auto' && prefersDark);

    html.lang = this.prefs.lang;
    document.title = uiText(this.prefs.lang, 'page_title');
    html.setAttribute('data-palette', this.prefs.color);
    if (effectiveDark) {
      html.setAttribute('data-theme', 'dark');
    } else {
      html.removeAttribute('data-theme');
    }

    const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.content = effectiveDark ? '#0c1413' : '#0f6e56';
    }

    const uiFontCss =
      UI_FONT_OPTIONS.find((f) => f.id === this.prefs.uiFont)?.cssFont || UI_FONT_OPTIONS[0].cssFont;
    const arFontCss =
      AR_FONT_OPTIONS.find((f) => f.id === this.prefs.arFont)?.cssFont || AR_FONT_OPTIONS[2].cssFont;
    const scaleNum =
      this.prefs.textScale === 'xlarge' ? '1.36' : this.prefs.textScale === 'large' ? '1.18' : '1';
    const arBoost =
      this.prefs.arFont === 'scheherazade' ? '1.18' : this.prefs.arFont === 'amiri' ? '1.1' : '1';
    const arLineHeight =
      this.prefs.arFont === 'scheherazade' ? '2.15' : this.prefs.arFont === 'amiri' ? '2.0' : '1.85';

    html.style.setProperty('--font-lesson', uiFontCss);
    html.style.setProperty('--font-ar', arFontCss);
    html.style.setProperty('--lesson-scale', scaleNum);
    html.style.setProperty('--ar-font-boost', arBoost);
    html.style.setProperty('--ar-line-height', arLineHeight);

    // Обновляем цвет системной строки браузера / мобильного WebView
    requestAnimationFrame(() => {
      if (!document.body) return;
      const bg = getComputedStyle(document.body).backgroundColor;
      const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (meta && bg) meta.content = bg;
    });
  }

  private async persistThemeToProfile(userId: string | null): Promise<void> {
    if (!userId || !isBrowserOnline()) return;
    try {
      await sb
        .from('profiles')
        .update({
          lang: this.prefs.lang,
          theme: this.prefs.color,
          theme_mode: this.prefs.mode
        })
        .eq('id', userId);
    } catch {
      // ignore offline/network errors
    }
  }

  async openModal(opts: {
    userId: string | null;
    userEmail: string | null;
    profile: Profile | null;
    onProfileNameUpdated: (newName: string) => void;
    onLanguageChanged?: (newLang: AppLang) => Promise<void> | void;
    onSignOut?: () => Promise<void> | void;
    onAccountDeleted?: () => Promise<void> | void;
  }): Promise<void> {
    this.closeModal();

    const groupCacheKey = opts.userId ? `ar_group_label_${opts.userId}` : null;
    let cachedGroup: string | null = null;
    if (groupCacheKey) {
      try {
        cachedGroup = localStorage.getItem(groupCacheKey);
      } catch {
        cachedGroup = null;
      }
    }
    let groupLabel =
      cachedGroup ||
      (opts.profile?.role === 'admin'
        ? 'Администратор'
        : opts.profile?.role === 'teacher'
          ? 'Преподаватель'
          : opts.profile?.study_mode === 'group'
            ? 'Учебная группа'
            : 'Самостоятельно');

    const backdrop = document.createElement('div');
    backdrop.className = 'settings-backdrop';
    backdrop.id = 'arabic-room-settings-overlay';

    let nameValue = opts.profile?.full_name || '';
    let statusFlash = '';
    let nativePushPerm: 'granted' | 'denied' | 'prompt' = 'prompt';
    let offlineStats: OfflineCourseStats = {
      downloadedLessons: 0,
      totalLessons: 0,
      audioCount: 0,
      audioBytes: 0,
      updatedAt: null
    };
    let offlineProgress: CourseDownloadProgress = getCourseDownloadProgress();
    let offlinePendingSync = 0;

    const offlineLabels: Record<
      AppLang,
      {
        title: string;
        hint: string;
        downloadAll: string;
        updateBtn: string;
        stopBtn: string;
        clearBtn: string;
        readyPrefix: string;
        lessonsUnit: string;
        audioUnit: string;
        pendingPrefix: string;
        clearedMsg: string;
      }
    > = {
      ru: {
        title: 'Офлайн-режим',
        hint: 'Скачайте уроки и озвучку один раз — и учитесь даже без интернета. Очки и прогресс синхронизируются автоматически.',
        downloadAll: '⬇ Скачать весь курс',
        updateBtn: '↻ Проверить обновления',
        stopBtn: 'Пауза',
        clearBtn: 'Очистить',
        readyPrefix: '✓ Готово к работе без интернета:',
        lessonsUnit: 'ур.',
        audioUnit: 'аудио',
        pendingPrefix: '⏳ Ожидает синхронизации:',
        clearedMsg: 'Скачанные офлайн-файлы удалены.'
      },
      tt: {
        title: 'Офлайн-режим',
        hint: 'Дәресләрне һәм тавышны бер тапкыр йөкләгез — интернетсыз да укыгыз. Баллар автоматик синхронлаша.',
        downloadAll: '⬇ Бөтен курсны йөкләү',
        updateBtn: '↻ Яңартуларны тикшерү',
        stopBtn: 'Туктату',
        clearBtn: 'Чистарту',
        readyPrefix: '✓ Интернетсыз эшләүгә әзер:',
        lessonsUnit: 'дәрес',
        audioUnit: 'аудио',
        pendingPrefix: '⏳ Синхронлашуны көтә:',
        clearedMsg: 'Офлайн-файллар бетерелде.'
      },
      uz: {
        title: 'Oflayn rejim',
        hint: 'Darslar va audioni bir marta yuklab oling — internetsiz ham oʻqing. Ballar avtomatik sinxronlanadi.',
        downloadAll: '⬇ Butun kursni yuklash',
        updateBtn: '↻ Yangilanishlarni tekshirish',
        stopBtn: 'Toʻxtatish',
        clearBtn: 'Tozalash',
        readyPrefix: '✓ Internetsiz ishlashga tayyor:',
        lessonsUnit: 'dars',
        audioUnit: 'audio',
        pendingPrefix: '⏳ Sinxronlash kutilmoqda:',
        clearedMsg: 'Oflayn fayllar oʻchirildi.'
      },
      'uz-Cyrl': {
        title: 'Офлайн режим',
        hint: 'Дарслар ва аудиони бир марта юклаб олинг — интернетсиз ҳам ўқинг. Баллар автоматик синхронланади.',
        downloadAll: '⬇ Бутун курсни юклаш',
        updateBtn: '↻ Янгиланишларни текшириш',
        stopBtn: 'Тўхтатиш',
        clearBtn: 'Тозалаш',
        readyPrefix: '✓ Интернетсиз ишлашга тайёр:',
        lessonsUnit: 'дарс',
        audioUnit: 'аудио',
        pendingPrefix: '⏳ Синхронлаш кутилмоқда:',
        clearedMsg: 'Офлайн файллар ўчирилди.'
      },
      tg: {
        title: 'Режими офлайн',
        hint: 'Дарсҳо ва садоро як бор боргирӣ кунед — бе интернет ҳам омӯзед. Холҳо худкор ҳамоҳанг мешаванд.',
        downloadAll: '⬇ Боргирии тамоми курс',
        updateBtn: '↻ Санҷиши навсозиҳо',
        stopBtn: 'Таваққуф',
        clearBtn: 'Тоза кардан',
        readyPrefix: '✓ Барои кори бе интернет омода:',
        lessonsUnit: 'дарс',
        audioUnit: 'садо',
        pendingPrefix: '⏳ Дар интизори ҳамоҳангӣ:',
        clearedMsg: 'Файлҳои офлайн нест карда шуданд.'
      }
    };

    const getNotificationStatusText = (): string => {
      const lg = this.prefs.lang;
      if (isNativeApp()) {
        if (nativePushPerm === 'denied') return uiText(lg, 'set_notif_status_denied');
        if (nativePushPerm === 'granted' && this.prefs.notificationsOn) return uiText(lg, 'set_notif_status_on');
        return uiText(lg, 'set_notif_status_off');
      }
      if (!('Notification' in window)) {
        return uiText(lg, 'set_notif_status_unsup');
      }
      if (Notification.permission === 'denied') {
        return uiText(lg, 'set_notif_status_denied');
      }
      if (Notification.permission === 'granted' && this.prefs.notificationsOn) {
        return uiText(lg, 'set_notif_status_on');
      }
      return uiText(lg, 'set_notif_status_off');
    };

    const draw = (): void => {
      const prevSheetScroll = backdrop.querySelector<HTMLElement>('.settings-sheet')?.scrollTop ?? 0;
      const lg = this.prefs.lang;
      const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
      const notifActive = isNativeApp()
        ? nativePushPerm === 'granted' && this.prefs.notificationsOn
        : 'Notification' in window && Notification.permission === 'granted' && this.prefs.notificationsOn;

      const colorLabel = (id: ThemeColor): string =>
        id === 'indigo'
          ? t('set_c_indigo')
          : id === 'emerald'
            ? t('set_c_emerald')
            : id === 'sand'
              ? t('set_c_sand')
              : id === 'sea'
                ? t('set_c_sea')
                : id === 'garnet'
                  ? t('set_c_garnet')
                  : t('set_c_night');
      const fontTitle = (id: LessonUiFont): string =>
        id === 'manrope' ? t('set_f_normal') : id === 'literata' ? t('set_f_book') : id === 'ptserif' ? t('set_f_acad') : t('set_f_calm');
      const fontSub = (f: { id: LessonUiFont; sub: string }): string =>
        f.id === 'manrope' ? `Manrope · ${t('set_f_default')}` : f.sub;
      const modeLabel = (id: ThemeMode): string =>
        id === 'auto' ? t('set_mode_auto') : id === 'light' ? t('set_mode_light') : t('set_mode_dark');
      const scaleLabel = (id: LessonTextScale): string =>
        id === 'normal' ? t('set_scale_normal') : id === 'large' ? t('set_scale_large') : t('set_scale_xlarge');

      backdrop.innerHTML = `
        <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="${esc(t('settings'))}">
          <div class="settings-sheet-head">
            <h2 class="settings-title">${esc(t('settings'))}</h2>
            <button type="button" class="settings-close-btn" id="settings-close-top" aria-label="${esc(t('set_done'))}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                <line x1="6" y1="6" x2="18" y2="18"></line>
                <line x1="18" y1="6" x2="6" y2="18"></line>
              </svg>
            </button>
          </div>

          <div class="settings-section-label">${esc(t('set_color'))}</div>
          <div class="settings-color-grid">
            ${COLOR_OPTIONS.map(
              (c) => `
              <button
                type="button"
                class="settings-color-card ${this.prefs.color === c.id ? 'active' : ''}"
                data-set-color="${c.id}"
                aria-pressed="${this.prefs.color === c.id}"
              >
                <i class="settings-swatch" style="background:linear-gradient(135deg, ${c.c1} 0 52%, ${c.c2} 52% 100%)"></i>
                <span>${esc(colorLabel(c.id))}</span>
              </button>
            `
            ).join('')}
          </div>

          <div class="settings-section-label">${esc(t('set_mode'))}</div>
          <div class="settings-pills">
            ${MODE_OPTIONS.map(
              (m) => `
              <button
                type="button"
                class="settings-pill ${this.prefs.mode === m.id ? 'active' : ''}"
                data-set-mode="${m.id}"
              >${esc(modeLabel(m.id))}</button>
            `
            ).join('')}
          </div>

          <div class="settings-section-label">${esc(t('set_lesson_font'))}</div>
          <div class="settings-font-grid">
            ${UI_FONT_OPTIONS.map(
              (f) => `
              <button
                type="button"
                class="settings-font-card ${this.prefs.uiFont === f.id ? 'active' : ''}"
                style="font-family:${f.cssFont}"
                data-set-uifont="${f.id}"
              >
                <b>${esc(fontTitle(f.id))}</b>
                <span class="small muted">${esc(fontSub(f))}</span>
              </button>
            `
            ).join('')}
          </div>

          <div class="settings-section-label">${esc(t('set_ar_font'))}</div>
          <div class="settings-pills">
            ${AR_FONT_OPTIONS.map(
              (af) => `
              <button
                type="button"
                class="settings-pill ar-font-pill ${this.prefs.arFont === af.id ? 'active' : ''}"
                data-set-arfont="${af.id}"
              >
                <span class="ar" style="font-family:${af.cssFont};font-size:21px;line-height:1.2">الْحُسْنَى</span>
                <span>${esc(af.label)}</span>
              </button>
            `
            ).join('')}
          </div>

          <div class="settings-section-label">${esc(t('set_text_scale'))}</div>
          <div class="settings-pills">
            ${SCALE_OPTIONS.map(
              (sc) => `
              <button
                type="button"
                class="settings-pill ${this.prefs.textScale === sc.id ? 'active' : ''}"
                data-set-scale="${sc.id}"
              >${esc(scaleLabel(sc.id))}</button>
            `
            ).join('')}
          </div>

          <div class="settings-font-preview" aria-label="Пример текста урока">
            <div class="settings-preview-ar ar" dir="rtl">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ</div>
            <div class="settings-preview-ru">Мир вам и милость Аллаха. Так будет выглядеть текст в уроках.</div>
          </div>

          <div class="settings-section-label">${esc(t('set_lang_label'))}</div>
          <div class="settings-pills">
            ${APP_LANGUAGES.map(
              (langItem) => `
              <button
                type="button"
                class="settings-pill ${this.prefs.lang === langItem.code ? 'active' : ''}"
                data-set-lang="${langItem.code}"
                title="${esc(langItem.label)}"
              >${esc(langItem.native)}</button>
            `
            ).join('')}
          </div>

          ${
            opts.userId && opts.userEmail
              ? `
            <div class="settings-section-label">${esc(t('set_name'))}</div>
            <div class="settings-name-row">
              <input
                type="text"
                id="settings-name-input"
                class="settings-input"
                value="${esc(nameValue)}"
                maxlength="80"
                placeholder="${esc(t('set_name_placeholder'))}"
              />
              <button type="button" class="settings-outline-gold" id="settings-save-name">${esc(t('set_save'))}</button>
            </div>
            <div class="small muted" style="margin:6px 0 14px">
              ${esc(t('set_group'))}: <b id="settings-group-label" style="color:var(--ink)">${esc(groupLabel)}</b> · ${esc(opts.userEmail)}
            </div>
          `
              : ''
          }

          <div class="settings-section-label">${esc(t('notifications'))}</div>
          <div class="settings-notif-row">
            <div style="font-weight:700">${esc(getNotificationStatusText())}</div>
            <button type="button" class="settings-outline-gold" id="settings-toggle-notif">
              ${notifActive ? esc(t('set_notif_off')) : esc(t('set_notif_on'))}
            </button>
          </div>
          <p class="small muted" style="margin:6px 0 14px">
            ${esc(t('set_notif_hint'))}
          </p>

          ${(() => {
            const ol = offlineLabels[lg] || offlineLabels.ru;
            const hasDownloaded = offlineStats.downloadedLessons > 0 || offlineStats.audioCount > 0;
            return `
              <div class="settings-section-label">${esc(ol.title)}</div>
              <div class="settings-offline-card">
                ${
                  offlineProgress.active
                    ? `
                      <div class="settings-offline-bar-wrap">
                        <div class="settings-offline-bar" id="settings-offline-bar" style="width:${offlineProgress.percent}%"></div>
                      </div>
                      <div class="small muted" id="settings-offline-progress-text" style="margin:6px 0 10px">
                        ${offlineProgress.percent}% · ${offlineProgress.doneLessons}/${offlineProgress.totalLessons} ${esc(ol.lessonsUnit)} · ${offlineProgress.doneAudio}/${offlineProgress.totalAudio} ${esc(ol.audioUnit)}
                      </div>
                      <button type="button" class="settings-outline-gold" id="settings-offline-stop" style="width:100%">${esc(ol.stopBtn)}</button>
                    `
                    : hasDownloaded
                    ? `
                      <div class="small" style="font-weight:700;color:var(--brand);margin-bottom:4px">
                        ${esc(ol.readyPrefix)} ${offlineStats.downloadedLessons} ${esc(ol.lessonsUnit)}, ${offlineStats.audioCount} ${esc(ol.audioUnit)} (${esc(formatBytesCompact(offlineStats.audioBytes))})
                      </div>
                      ${
                        offlinePendingSync > 0
                          ? `<div class="small muted" style="margin-bottom:8px">${esc(ol.pendingPrefix)} ${offlinePendingSync}</div>`
                          : ''
                      }
                      <div class="row" style="gap:8px;margin-top:8px">
                        <button type="button" class="settings-outline-gold" id="settings-offline-download" style="flex:1">${esc(ol.updateBtn)}</button>
                        <button type="button" class="btn outline sm" id="settings-offline-clear" style="border-color:var(--border);color:var(--danger)">${esc(ol.clearBtn)}</button>
                      </div>
                    `
                    : `
                      <p class="small muted" style="margin:0 0 10px;line-height:1.45">${esc(ol.hint)}</p>
                      ${
                        offlinePendingSync > 0
                          ? `<div class="small muted" style="margin-bottom:8px">${esc(ol.pendingPrefix)} ${offlinePendingSync}</div>`
                          : ''
                      }
                      <button type="button" class="settings-outline-gold" id="settings-offline-download" style="width:100%">${esc(ol.downloadAll)}</button>
                    `
                }
                ${
                  offlineProgress.error
                    ? `<div class="small" style="color:var(--danger);margin-top:8px;font-weight:600">${esc(offlineProgress.error)}</div>`
                    : ''
                }
              </div>
            `;
          })()}

          ${statusFlash ? `<div class="settings-flash">${esc(statusFlash)}</div>` : ''}

          <button type="button" class="btn gold settings-done-btn" id="settings-done">${esc(t('set_done'))}</button>
          ${
            opts.userId && opts.onSignOut
              ? `<button type="button" class="btn outline sm" id="settings-signout" style="width:100%;margin-top:10px;border-color:var(--border);color:var(--ink-soft)">${esc(t('prof_sign_out'))}</button>`
              : ''
          }
          <div style="display:flex;justify-content:center;gap:16px;flex-wrap:wrap;margin-top:12px">
            <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">
              ${esc(t('auth_privacy'))}
            </a>
            ${
              opts.userId && opts.profile?.role !== 'admin'
                ? `<button type="button" id="settings-delete-account" class="small" style="border:0;background:none;padding:0;color:var(--danger);text-decoration:underline;cursor:pointer">
                     ${esc(t('set_delete_account'))}
                   </button>`
                : ''
            }
          </div>
        </div>
      `;

      backdrop.querySelectorAll<HTMLElement>('[data-set-color]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.prefs.color = btn.dataset.setColor as ThemeColor;
          this.saveLocal();
          this.applyToDocument();
          this.persistThemeToProfile(opts.userId);
          draw();
        });
      });

      backdrop.querySelectorAll<HTMLElement>('[data-set-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.prefs.mode = btn.dataset.setMode as ThemeMode;
          this.saveLocal();
          this.applyToDocument();
          this.persistThemeToProfile(opts.userId);
          draw();
        });
      });

      backdrop.querySelectorAll<HTMLElement>('[data-set-uifont]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.prefs.uiFont = btn.dataset.setUifont as LessonUiFont;
          this.saveLocal();
          this.applyToDocument();
          draw();
        });
      });

      backdrop.querySelectorAll<HTMLElement>('[data-set-arfont]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.prefs.arFont = btn.dataset.setArfont as ArabicFont;
          this.saveLocal();
          this.applyToDocument();
          draw();
        });
      });

      backdrop.querySelectorAll<HTMLElement>('[data-set-scale]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.prefs.textScale = btn.dataset.setScale as LessonTextScale;
          this.saveLocal();
          this.applyToDocument();
          draw();
        });
      });

      backdrop.querySelectorAll<HTMLElement>('[data-set-lang]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const nextLang = btn.dataset.setLang as AppLang;
          if (!nextLang || nextLang === this.prefs.lang) return;
          this.prefs.lang = nextLang;
          this.saveLocal();
          this.applyToDocument();
          void this.persistThemeToProfile(opts.userId);
          statusFlash = `✓ ${uiText(nextLang, 'set_lang_changed')} (${APP_LANGUAGES.find((l) => l.code === nextLang)?.native || nextLang}).`;
          draw();
          if (opts.onLanguageChanged) {
            await opts.onLanguageChanged(nextLang);
          }
        });
      });

      const nameInput = backdrop.querySelector<HTMLInputElement>('#settings-name-input');
      nameInput?.addEventListener('input', () => {
        nameValue = nameInput.value;
      });

      backdrop.querySelector('#settings-save-name')?.addEventListener('click', async () => {
        if (!opts.userId) return;
        const clean = nameValue.trim();
        if (clean.length < 2) {
          statusFlash = 'Введите имя длиной не менее 2 символов.';
          draw();
          return;
        }
        const { error } = await sb.from('profiles').update({ full_name: clean }).eq('id', opts.userId);
        if (error) {
          statusFlash = `Ошибка сохранения имени: ${error.message}`;
        } else {
          statusFlash = `✓ ${uiText(this.prefs.lang, 'set_name_saved')}`;
          opts.onProfileNameUpdated(clean);
        }
        draw();
      });

      backdrop.querySelector('#settings-toggle-notif')?.addEventListener('click', async () => {
        if (isNativeApp()) {
          if (this.prefs.notificationsOn && nativePushPerm === 'granted') {
            this.prefs.notificationsOn = false;
            this.saveLocal();
            if (opts.userId) await unregisterNativePush(opts.userId);
            statusFlash = uiText(this.prefs.lang, 'set_notif_status_off');
            draw();
            return;
          }
          if (!opts.userId) {
            draw();
            return;
          }
          nativePushPerm = await registerNativePush(opts.userId, true);
          if (nativePushPerm === 'granted') {
            this.prefs.notificationsOn = true;
            this.saveLocal();
            statusFlash = `✓ ${uiText(this.prefs.lang, 'set_notif_status_on')}`;
          } else {
            this.prefs.notificationsOn = false;
            this.saveLocal();
            statusFlash = uiText(this.prefs.lang, 'set_notif_status_denied');
          }
          draw();
          return;
        }
        if (!('Notification' in window)) {
          statusFlash = uiText(this.prefs.lang, 'set_notif_status_unsup');
          draw();
          return;
        }
        if (this.prefs.notificationsOn && Notification.permission === 'granted') {
          this.prefs.notificationsOn = false;
          this.saveLocal();
          statusFlash = uiText(this.prefs.lang, 'set_notif_status_off');
          draw();
          return;
        }
        const perm = await Notification.requestPermission();
        if (perm === 'granted') {
          this.prefs.notificationsOn = true;
          this.saveLocal();
          statusFlash = `✓ ${uiText(this.prefs.lang, 'set_notif_status_on')}`;
        } else {
          this.prefs.notificationsOn = false;
          this.saveLocal();
          statusFlash = uiText(this.prefs.lang, 'set_notif_status_denied');
        }
        draw();
      });

      backdrop.querySelector('#settings-delete-account')?.addEventListener('click', async () => {
        if (!opts.userId) return;
        const ok = window.confirm(
          'Безвозвратно удалить ваш аккаунт Arabic Room, весь прогресс обучения, результаты экзаменов и файлы домашних заданий?'
        );
        if (!ok) return;
        const { error } = await sb.rpc('delete_own_account');
        if (error) {
          statusFlash = `Не удалось удалить аккаунт: ${error.message}`;
          draw();
          return;
        }
        await sb.auth.signOut().catch(() => {});
        this.closeModal();
        if (opts.onAccountDeleted) {
          await opts.onAccountDeleted();
        }
      });

      backdrop.querySelector('#settings-signout')?.addEventListener('click', async () => {
        if (!opts.onSignOut) return;
        const confirmByLang: Record<AppLang, string> = {
          ru: 'Вы уверены, что хотите выйти из аккаунта?',
          tt: 'Аккаунттан чыгарга телисезме?',
          uz: 'Hisobingizdan chiqishga ishonchingiz komilmi?',
          'uz-Cyrl': 'Ҳисобингиздан чиқишга ишончингиз комилми?',
          tg: 'Оё мутмаинед, ки аз ҳисоб баромадан мехоҳед?'
        };
        const msg = confirmByLang[this.prefs.lang] || confirmByLang.ru;
        if (!window.confirm(msg)) return;
        this.closeModal();
        await opts.onSignOut();
      });

      backdrop.querySelector('#settings-offline-download')?.addEventListener('click', () => {
        if (!isBrowserOnline()) {
          statusFlash = 'Нет интернета. Подключитесь к сети, чтобы скачать курс.';
          draw();
          return;
        }
        void downloadFullCourseForOffline(
          this.prefs.lang,
          (l) => fetchCurriculumOverview(l),
          (les, force, l) => fetchLessonBundle(les, force, l)
        );
      });
      backdrop.querySelector('#settings-offline-stop')?.addEventListener('click', () => {
        abortCourseDownload();
      });
      backdrop.querySelector('#settings-offline-clear')?.addEventListener('click', async () => {
        await clearOfflineCourseData();
        offlineStats = await getOfflineCourseStats();
        statusFlash = (offlineLabels[this.prefs.lang] || offlineLabels.ru).clearedMsg;
        draw();
      });

      backdrop.querySelector('#settings-close-top')?.addEventListener('click', () => this.closeModal());
      backdrop.querySelector('#settings-done')?.addEventListener('click', () => this.closeModal());

      const nextSheet = backdrop.querySelector<HTMLElement>('.settings-sheet');
      if (nextSheet && prevSheetScroll > 0) {
        nextSheet.scrollTop = prevSheetScroll;
      }
    };

    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) this.closeModal();
    });

    const onEsc = (ev: KeyboardEvent): void => {
      if (ev.key === 'Escape') {
        window.removeEventListener('keydown', onEsc);
        this.closeModal();
      }
    };
    window.addEventListener('keydown', onEsc);

    document.body.appendChild(backdrop);
    draw();

    let unsubDownload: (() => void) | null = null;
    let lastActiveState = offlineProgress.active;
    unsubDownload = subscribeCourseDownload((p) => {
      const overlayEl = document.getElementById('arabic-room-settings-overlay');
      if (!overlayEl) {
        unsubDownload?.();
        return;
      }
      offlineProgress = p;
      const barEl = overlayEl.querySelector<HTMLElement>('#settings-offline-bar');
      const txtEl = overlayEl.querySelector<HTMLElement>('#settings-offline-progress-text');

      // Update progress bar & numbers in-place without rebuilding DOM (keeps 120 FPS smooth scrolling on iOS!)
      if (p.active && lastActiveState && barEl && txtEl) {
        const ol = offlineLabels[this.prefs.lang] || offlineLabels.ru;
        barEl.style.width = `${p.percent}%`;
        txtEl.textContent = `${p.percent}% · ${p.doneLessons}/${p.totalLessons} ${ol.lessonsUnit} · ${p.doneAudio}/${p.totalAudio} ${ol.audioUnit}`;
        return;
      }

      lastActiveState = p.active;
      if (!p.active) {
        void getOfflineCourseStats().then((st) => {
          offlineStats = st;
          if (document.getElementById('arabic-room-settings-overlay')) draw();
        });
      } else {
        draw();
      }
    });

    void Promise.all([getOfflineCourseStats(), getPendingSyncCount()]).then(([st, pend]) => {
      offlineStats = st;
      offlinePendingSync = pend;
      if (pend > 0 && isBrowserOnline()) void syncOfflineQueue();
      if (backdrop.isConnected) draw();
    });
    if (opts.userId && isBrowserOnline()) {
      void (async () => {
        try {
          const { data: gm } = await sb
            .from('group_members')
            .select('groups(name)')
            .eq('student_id', opts.userId!)
            .limit(1);
          const firstGroup = (gm as unknown as Array<{ groups?: { name?: string } | null }> | null)?.[0]?.groups?.name;
          if (firstGroup && firstGroup !== groupLabel) {
            groupLabel = firstGroup;
            if (groupCacheKey) {
              try {
                localStorage.setItem(groupCacheKey, firstGroup);
              } catch {
                // ignore
              }
            }
            const labelEl = backdrop.querySelector<HTMLElement>('#settings-group-label');
            if (labelEl) labelEl.textContent = firstGroup;
          }
        } catch {
          // ignore offline/network errors
        }
      })();
    }
    if (isNativeApp()) {
      void getNativePushPermission().then((perm) => {
        nativePushPerm = perm;
        if (perm === 'granted') {
          this.prefs.notificationsOn = true;
          this.saveLocal();
        }
        if (backdrop.isConnected) draw();
      });
    }
  }

  closeModal(): void {
    document.querySelectorAll('#arabic-room-settings-overlay, .settings-backdrop').forEach((el) => el.remove());
  }
}

export const settingsManager = new SettingsManager();
