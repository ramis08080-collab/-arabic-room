import type { CurriculumOverview } from '../../core/api';
import { audioPlayer } from '../../core/audio';
import { uiText } from '../../core/i18n';
import type { HarakatMode, Profile, Word } from '../../domain/types';
import { esc } from '../../ui/helpers';
import { settingsManager } from '../settings/SettingsManager';
import { FlashcardsDeck, type FlashcardDirection } from '../srs/FlashcardsDeck';
import { fetchSrsDashboard, isWordDifficult, isWordLearned } from '../srs/srsApi';

type PracticeCardsFilter = 'all' | 'favorites' | 'difficult' | 'learning' | 'learned';
type DeckSizeOpt = 15 | 30 | 'all';

export interface PracticeFlashcardsViewOptions {
  studentId: string | null;
  profile: Profile | null;
  overview: CurriculumOverview | null;
  harakatMode: HarakatMode;
  unlockedWordIds?: Set<number> | null;
  onProfileUpdated?: () => Promise<void> | void;
}

function sampleWords(list: Word[], limit: DeckSizeOpt): Word[] {
  if (limit === 'all' || list.length <= limit) return [...list];
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, limit);
}

/**
 * Группирует доступные ученику слова по номерам уровней (>= 1).
 * Уровень 0 (алфавит) и уровни без доступных слов автоматически исключаются.
 */
function buildLevelWordSets(
  overview: CurriculumOverview | null,
  availableWords: Word[]
): Array<{ levelNumber: number; wordIds: Set<number> }> {
  if (!overview || availableWords.length === 0) return [];
  const availableIds = new Set(availableWords.map((w) => w.id));

  const levelNumById = new Map<number, number>();
  for (const lv of overview.levels) {
    levelNumById.set(lv.id, lv.number);
  }
  const levelNumByModule = new Map<number, number>();
  for (const m of overview.modules) {
    const ln = levelNumById.get(m.level_id);
    if (ln !== undefined) levelNumByModule.set(m.id, ln);
  }
  const levelNumByChapter = new Map<number, number>();
  for (const ch of overview.chapters) {
    const ln = levelNumByModule.get(ch.module_id);
    if (ln !== undefined) levelNumByChapter.set(ch.id, ln);
  }
  const levelNumByLesson = new Map<number, number>();
  for (const les of overview.lessons) {
    const ln = levelNumByChapter.get(les.chapter_id);
    if (ln !== undefined) levelNumByLesson.set(les.id, ln);
  }

  const byLevel = new Map<number, Set<number>>();
  for (const lk of overview.lessonWordLinks) {
    if (!availableIds.has(lk.word_id)) continue;
    const ln = levelNumByLesson.get(lk.lesson_id);
    if (ln === undefined || ln < 1) continue;
    let set = byLevel.get(ln);
    if (!set) {
      set = new Set<number>();
      byLevel.set(ln, set);
    }
    set.add(lk.word_id);
  }

  return [...byLevel.entries()]
    .filter(([, set]) => set.size > 0)
    .sort((a, b) => a[0] - b[0])
    .map(([levelNumber, wordIds]) => ({ levelNumber, wordIds }));
}

export class PracticeFlashcardsView {
  private filter: PracticeCardsFilter = 'all';
  private selectedLevels: Set<number> = new Set();
  private deckSize: DeckSizeOpt = 15;
  private direction: FlashcardDirection = 'ar2tr';
  private harakat: HarakatMode | null = null;
  private mountSeq = 0;

  async mount(container: HTMLElement, opts: PracticeFlashcardsViewOptions): Promise<void> {
    const seq = ++this.mountSeq;
    const lg = settingsManager.prefs.lang;
    const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
    if (!this.harakat) this.harakat = opts.harakatMode;

    container.innerHTML = `<div class="card"><p class="muted" style="margin:0">${esc(t('srs_loading'))}</p></div>`;

    try {
      const data = await fetchSrsDashboard(
        opts.studentId,
        opts.profile?.tz || 'Europe/Moscow',
        opts.unlockedWordIds ?? null
      );
      if (seq !== this.mountSeq) return;

      const availableLevels = buildLevelWordSets(opts.overview, data.words);
      const validLevelNums = new Set(availableLevels.map((x) => x.levelNumber));
      for (const ln of [...this.selectedLevels]) {
        if (!validLevelNums.has(ln)) this.selectedLevels.delete(ln);
      }

      const levelWordSetMap = new Map<number, Set<number>>(
        availableLevels.map((x) => [x.levelNumber, x.wordIds])
      );

      const getLevelScopedWords = (): Word[] => {
        if (this.selectedLevels.size === 0 || availableLevels.length < 2) {
          return data.words;
        }
        const allowed = new Set<number>();
        for (const ln of this.selectedLevels) {
          const set = levelWordSetMap.get(ln);
          if (set) {
            for (const wid of set) allowed.add(wid);
          }
        }
        return data.words.filter((w) => allowed.has(w.id));
      };

      const draw = (): void => {
        audioPlayer.stop();
        const curLang = settingsManager.prefs.lang;
        const tr = (k: Parameters<typeof uiText>[1]): string => uiText(curLang, k);
        const curHarakat = this.harakat ?? opts.harakatMode;

        const scopedWords = getLevelScopedWords();
        const favWords = scopedWords.filter((w) => data.favorites.has(w.id));
        const difficultWords = scopedWords.filter((w) => isWordDifficult(data.progressMap.get(w.id)));
        const learningWords = scopedWords.filter((w) => {
          const p = data.progressMap.get(w.id);
          return Boolean(p && p.stage > 0 && p.stage < 3 && !p.known);
        });
        const learnedWords = scopedWords.filter((w) => isWordLearned(data.progressMap.get(w.id)));

        const filtered =
          this.filter === 'favorites'
            ? favWords
            : this.filter === 'difficult'
            ? difficultWords
            : this.filter === 'learning'
            ? learningWords
            : this.filter === 'learned'
            ? learnedWords
            : scopedWords;

        const activePack = sampleWords(filtered, this.deckSize);
        const showSizeRow = filtered.length > 15;
        const isPartial = this.deckSize !== 'all' && filtered.length > this.deckSize;

        container.innerHTML = `
          <div class="card fc-practice-filters">
            ${
              availableLevels.length >= 2
                ? `
              <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                <span class="small muted">${esc(tr('prac_cards_levels_label'))}</span>
                <button type="button" class="seg-btn ${this.selectedLevels.size === 0 ? 'active' : ''}" data-pfc-level="all">
                  ${esc(tr('prac_cards_levels_all'))}
                </button>
                ${availableLevels
                  .map(
                    ({ levelNumber }) => `
                  <button type="button" class="seg-btn ${this.selectedLevels.has(levelNumber) ? 'active' : ''}" data-pfc-level="${levelNumber}">
                    ${esc(tr('prac_cards_level_short').replace('{n}', String(levelNumber)))}
                  </button>
                `
                  )
                  .join('')}
              </div>
            `
                : ''
            }

            <div class="row" style="gap:6px;flex-wrap:wrap">
              <button type="button" class="seg-btn ${this.filter === 'all' ? 'active' : ''}" data-pfc-filter="all">
                ${esc(tr('prac_cards_open_lessons'))} (${scopedWords.length})
              </button>
              <button type="button" class="seg-btn ${this.filter === 'favorites' ? 'active' : ''}" data-pfc-filter="favorites">
                ${esc(tr('srs_filter_fav'))} (${favWords.length})
              </button>
              <button type="button" class="seg-btn ${this.filter === 'difficult' ? 'active' : ''}" data-pfc-filter="difficult">
                ${esc(tr('srs_filter_hard'))} (${difficultWords.length})
              </button>
              <button type="button" class="seg-btn ${this.filter === 'learning' ? 'active' : ''}" data-pfc-filter="learning">
                ${esc(tr('srs_filter_learning'))} (${learningWords.length})
              </button>
              <button type="button" class="seg-btn ${this.filter === 'learned' ? 'active' : ''}" data-pfc-filter="learned">
                ${esc(tr('srs_filter_learned'))} (${learnedWords.length})
              </button>
            </div>

            <div class="fc-practice-subrow">
              ${
                showSizeRow
                  ? `
                <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                  <span class="small muted">${esc(tr('prac_cards_pack'))}</span>
                  <div class="seg-group" role="group">
                    <button type="button" class="seg-btn ${this.deckSize === 15 ? 'active' : ''}" data-pfc-size="15">15</button>
                    ${
                      filtered.length > 30
                        ? `<button type="button" class="seg-btn ${this.deckSize === 30 ? 'active' : ''}" data-pfc-size="30">30</button>`
                        : ''
                    }
                    <button type="button" class="seg-btn ${this.deckSize === 'all' ? 'active' : ''}" data-pfc-size="all">${esc(tr('prac_cards_levels_all'))} (${filtered.length})</button>
                  </div>
                  ${
                    isPartial
                      ? `<button type="button" class="btn outline sm" id="pfc-new-pack">${esc(tr('prac_cards_new_pack'))}</button>`
                      : ''
                  }
                </div>
              `
                  : ''
              }

              <div class="seg-group" role="group">
                ${(
                  [
                    ['full', tr('les_harakat_full')],
                    ['endings', tr('les_harakat_endings')],
                    ['plain', tr('les_harakat_plain')]
                  ] as Array<[HarakatMode, string]>
                )
                  .map(
                    ([m, lbl]) =>
                      `<button type="button" class="seg-btn ${curHarakat === m ? 'active' : ''}" data-pfc-harakat="${m}">${esc(lbl)}</button>`
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div id="pfc-deck-slot" style="margin-top:16px"></div>
        `;

        container.querySelectorAll<HTMLElement>('[data-pfc-level]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const raw = btn.dataset.pfcLevel;
            if (raw === 'all') {
              if (this.selectedLevels.size > 0) {
                this.selectedLevels.clear();
                draw();
              }
              return;
            }
            const ln = Number(raw);
            if (!Number.isFinite(ln)) return;
            if (this.selectedLevels.has(ln)) {
              this.selectedLevels.delete(ln);
            } else {
              this.selectedLevels.add(ln);
            }
            draw();
          });
        });

        container.querySelectorAll<HTMLElement>('[data-pfc-filter]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const next = (btn.dataset.pfcFilter as PracticeCardsFilter) || 'all';
            if (next !== this.filter) {
              this.filter = next;
              draw();
            }
          });
        });

        container.querySelectorAll<HTMLElement>('[data-pfc-size]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const raw = btn.dataset.pfcSize;
            const next: DeckSizeOpt = raw === 'all' ? 'all' : raw === '30' ? 30 : 15;
            if (next !== this.deckSize) {
              this.deckSize = next;
              draw();
            }
          });
        });

        container.querySelector('#pfc-new-pack')?.addEventListener('click', () => {
          draw();
        });

        container.querySelectorAll<HTMLElement>('[data-pfc-harakat]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const next = (btn.dataset.pfcHarakat as HarakatMode) || 'full';
            if (next !== this.harakat) {
              this.harakat = next;
              draw();
            }
          });
        });

        const deckSlot = container.querySelector<HTMLElement>('#pfc-deck-slot');
        if (!deckSlot) return;

        if (activePack.length === 0) {
          deckSlot.innerHTML = `<div class="card"><p class="muted" style="margin:0">${esc(tr('srs_empty_cat'))}</p></div>`;
          return;
        }

        new FlashcardsDeck().mount(deckSlot, {
          words: activePack,
          harakatMode: curHarakat,
          studentId: opts.studentId,
          tz: opts.profile?.tz ?? null,
          rewardScope: 'practice',
          initialDirection: this.direction,
          onDirectionChange: (dir) => {
            this.direction = dir;
          },
          onProfileUpdated: opts.onProfileUpdated
        });
      };

      draw();
    } catch (err) {
      if (seq !== this.mountSeq) return;
      container.innerHTML = `<div class="card"><p style="color:var(--danger);margin:0">${esc((err as Error).message)}</p></div>`;
    }
  }
}
