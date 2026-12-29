import { formatArabic } from '../../core/arabic';
import { audioPlayer } from '../../core/audio';
import { formatTranscription, uiText } from '../../core/i18n';
import { sb } from '../../core/supabase';
import type { HarakatMode, Word, WordExample } from '../../domain/types';
import { esc, ICON_VOLUME, posLabel } from '../../ui/helpers';
import { settingsManager } from '../settings/SettingsManager';
import { getLocalFavorites, toggleFavoriteWord } from './srsApi';

export type FlashcardDirection = 'ar2tr' | 'tr2ar';
export type FlashcardRewardScope = 'lesson' | 'practice';
export type FlashcardWord = Word & { examples?: WordExample[] };

export interface FlashcardsDeckOptions {
  words: FlashcardWord[];
  harakatMode: HarakatMode;
  studentId: string | null;
  tz?: string | null;
  rewardScope?: FlashcardRewardScope;
  lessonId?: number;
  initialDirection?: FlashcardDirection;
  onDirectionChange?: (dir: FlashcardDirection) => void;
  onProfileUpdated?: () => Promise<void> | void;
}

function localDateKey(tz?: string | null): string {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'Europe/Moscow' }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function shuffleWords(items: FlashcardWord[]): FlashcardWord[] {
  if (items.length < 2) return [...items];
  const origIds = items.map((w) => w.id);
  for (let attempt = 0; attempt < 10; attempt++) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    if (copy.some((w, idx) => w.id !== origIds[idx])) return copy;
  }
  return [...items.slice(1), items[0]];
}

export class FlashcardsDeck {
  private direction: FlashcardDirection = 'ar2tr';
  private queue: FlashcardWord[] = [];
  private idx = 0;
  private knownIds: Set<number> = new Set();
  private flipped = false;
  private claimedDirs: Set<FlashcardDirection> = new Set();
  private awardedXpNow = 0;
  private completionSubmittedForDir: FlashcardDirection | null = null;

  mount(container: HTMLElement, opts: FlashcardsDeckOptions): void {
    const total = opts.words.length;
    if (!total) return;

    this.direction = opts.initialDirection ?? 'ar2tr';
    this.queue = [...opts.words];
    this.idx = 0;
    this.knownIds = new Set();
    this.flipped = false;
    this.claimedDirs = new Set();
    this.awardedXpNow = 0;
    this.completionSubmittedForDir = null;

    const favSet = getLocalFavorites();

    const getRewardKey = (dir: FlashcardDirection): string | null => {
      if (!opts.rewardScope) return null;
      if (opts.rewardScope === 'lesson' && opts.lessonId) {
        return `lesson:${opts.lessonId}:${dir}`;
      }
      if (opts.rewardScope === 'practice') {
        return `practice:${localDateKey(opts.tz)}:${dir}`;
      }
      return null;
    };

    const loadClaimedRewards = async (): Promise<void> => {
      if (!opts.studentId || !opts.rewardScope) return;
      const k1 = getRewardKey('ar2tr');
      const k2 = getRewardKey('tr2ar');
      if (!k1 || !k2) return;
      try {
        const { data } = await sb
          .from('flashcard_rewards')
          .select('reward_key')
          .eq('student_id', opts.studentId)
          .in('reward_key', [k1, k2]);
        if (!data || !container.isConnected) return;
        let changed = false;
        for (const r of data as Array<{ reward_key: string }>) {
          if (r.reward_key === k1 && !this.claimedDirs.has('ar2tr')) {
            this.claimedDirs.add('ar2tr');
            changed = true;
          }
          if (r.reward_key === k2 && !this.claimedDirs.has('tr2ar')) {
            this.claimedDirs.add('tr2ar');
            changed = true;
          }
        }
        if (changed) draw();
      } catch {
        // ignore offline errors
      }
    };

    const submitCompletionReward = (): void => {
      if (!opts.studentId || !opts.rewardScope) return;
      if (this.completionSubmittedForDir === this.direction) return;
      const completedDir = this.direction;
      this.completionSubmittedForDir = completedDir;
      void sb
        .rpc('complete_flashcards', {
          p_scope: opts.rewardScope,
          p_direction: completedDir,
          p_lesson_id: opts.rewardScope === 'lesson' ? (opts.lessonId ?? null) : null,
          p_cards_count: total
        })
        .then(async ({ data, error }) => {
          if (error || !data || !container.isConnected) return;
          const res = data as {
            awarded_now?: number;
            opposite_claimed?: boolean;
          };
          this.claimedDirs.add(completedDir);
          const oppDir: FlashcardDirection = completedDir === 'ar2tr' ? 'tr2ar' : 'ar2tr';
          if (res.opposite_claimed) this.claimedDirs.add(oppDir);
          const awarded = Number(res.awarded_now ?? 0);
          if (awarded > 0) {
            this.awardedXpNow = awarded;
            await opts.onProfileUpdated?.();
          }
          if (this.queue.length === 0 && container.isConnected) {
            draw();
          }
        });
    };

    const resetDeck = (dir: FlashcardDirection, shouldShuffle = false): void => {
      audioPlayer.stop();
      this.direction = dir;
      opts.onDirectionChange?.(dir);
      this.queue = shouldShuffle ? shuffleWords(opts.words) : [...opts.words];
      this.idx = 0;
      this.knownIds = new Set();
      this.flipped = false;
      this.awardedXpNow = 0;
      this.completionSubmittedForDir = null;
      draw();
    };

    const renderActionsHtml = (): string => {
      const lg = settingsManager.prefs.lang;
      const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
      if (this.flipped) {
        return `
          <div class="fc-rate-row">
            <button type="button" class="btn outline fc-btn-repeat" id="fc-repeat">${esc(t('fc_repeat_again'))}</button>
            <button type="button" class="btn fc-btn-know" id="fc-know">${esc(t('fc_know'))}</button>
          </div>
        `;
      }
      const single = this.queue.length <= 1;
      return `
        <div class="fc-nav-row">
          <button type="button" class="btn outline fc-nav-arrow" id="fc-prev" aria-label="Previous" ${single ? 'disabled' : ''}>←</button>
          <button type="button" class="btn fc-btn-flip" id="fc-flip-btn">${esc(t('fc_show_answer'))}</button>
          <button type="button" class="btn outline fc-nav-arrow" id="fc-next" aria-label="Next" ${single ? 'disabled' : ''}>→</button>
        </div>
      `;
    };

    const bindActionButtons = (): void => {
      container.querySelector('#fc-flip-btn')?.addEventListener('click', () => {
        setFlipped(true);
      });

      container.querySelector('#fc-prev')?.addEventListener('click', () => {
        if (this.queue.length <= 1) return;
        audioPlayer.stop();
        this.idx = (this.idx - 1 + this.queue.length) % this.queue.length;
        this.flipped = false;
        draw();
      });

      container.querySelector('#fc-next')?.addEventListener('click', () => {
        if (this.queue.length <= 1) return;
        audioPlayer.stop();
        this.idx = (this.idx + 1) % this.queue.length;
        this.flipped = false;
        draw();
      });

      container.querySelector('#fc-repeat')?.addEventListener('click', () => {
        audioPlayer.stop();
        if (this.queue.length > 1) {
          const [cur] = this.queue.splice(this.idx, 1);
          this.queue.push(cur);
          if (this.idx >= this.queue.length) this.idx = 0;
        }
        this.flipped = false;
        draw();
      });

      container.querySelector('#fc-know')?.addEventListener('click', () => {
        audioPlayer.stop();
        const cur = this.queue[this.idx];
        if (cur) {
          this.knownIds.add(cur.id);
          this.queue.splice(this.idx, 1);
          if (this.idx >= this.queue.length) this.idx = 0;
        }
        this.flipped = false;
        draw();
      });
    };

    const setFlipped = (next: boolean): void => {
      if (this.flipped === next) return;
      this.flipped = next;
      const inner = container.querySelector<HTMLElement>('.fc-card-inner');
      inner?.classList.toggle('is-flipped', this.flipped);
      const slot = container.querySelector<HTMLElement>('#fc-actions-slot');
      if (slot) {
        slot.innerHTML = renderActionsHtml();
        bindActionButtons();
      }
    };

    const draw = (): void => {
      const lg = settingsManager.prefs.lang;
      const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
      const knownCount = this.knownIds.size;
      const pct = Math.round((knownCount / total) * 100);

      const ar2trTag = opts.studentId && opts.rewardScope ? (this.claimedDirs.has('ar2tr') ? ' ✓' : ' · +5 XP') : '';
      const tr2arTag = opts.studentId && opts.rewardScope ? (this.claimedDirs.has('tr2ar') ? ' ✓' : ' · +5 XP') : '';

      const topControls = `
        <div class="fc-toolbar">
          <div class="seg-group fc-dir-seg" role="group">
            <button type="button" class="seg-btn ${this.direction === 'ar2tr' ? 'active' : ''}" data-fc-dir="ar2tr">
              ${esc(t('fc_dir_ar2tr'))}${ar2trTag}
            </button>
            <button type="button" class="seg-btn ${this.direction === 'tr2ar' ? 'active' : ''}" data-fc-dir="tr2ar">
              ${esc(t('fc_dir_tr2ar'))}${tr2arTag}
            </button>
          </div>
          ${
            this.queue.length > 1
              ? `<button type="button" class="btn outline sm" id="fc-shuffle">${esc(t('fc_shuffle'))}</button>`
              : ''
          }
        </div>
      `;

      // Экран завершения колоды
      if (this.queue.length === 0) {
        submitCompletionReward();
        const nextDir: FlashcardDirection = this.direction === 'ar2tr' ? 'tr2ar' : 'ar2tr';
        const nextDirLabel = t(nextDir === 'ar2tr' ? 'fc_dir_ar2tr' : 'fc_dir_tr2ar');
        const nextUnclaimed = Boolean(opts.studentId && opts.rewardScope && !this.claimedDirs.has(nextDir));
        const bothDone = Boolean(opts.studentId && opts.rewardScope && this.claimedDirs.has('ar2tr') && this.claimedDirs.has('tr2ar'));
        container.innerHTML = `
          <div class="fc-wrap">
            ${topControls}
            <div class="card fc-done-card">
              <div class="srs-done-check">✓</div>
              <h2 style="margin:10px 0 6px">${esc(t('fc_done_title'))}</h2>
              ${
                this.awardedXpNow > 0 || bothDone
                  ? `<div class="row" style="justify-content:center;gap:8px;margin-bottom:10px;flex-wrap:wrap">
                       ${this.awardedXpNow > 0 ? `<span class="badge ok">★ ${esc(t('fc_xp_awarded'))}</span>` : ''}
                       ${bothDone ? `<span class="badge ok">${esc(t('fc_xp_both_done'))}</span>` : ''}
                     </div>`
                  : ''
              }
              <p class="small muted" style="margin:0 0 18px">
                ${esc(
                  nextUnclaimed
                    ? t('fc_xp_other_dir')
                    : t('fc_done_sub').replace('{t}', String(total))
                )}
              </p>
              <div class="list-stack">
                <button type="button" class="btn gold" id="fc-done-switch" style="width:100%">
                  ${esc(t('fc_switch_dir').replace('{dir}', nextDirLabel))}${nextUnclaimed ? ' (+5 XP)' : ''}
                </button>
                <button type="button" class="btn outline" id="fc-done-restart" style="width:100%">
                  ${esc(t('fc_restart'))}
                </button>
              </div>
            </div>
          </div>
        `;

        container.querySelectorAll<HTMLElement>('[data-fc-dir]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const d = (btn.dataset.fcDir as FlashcardDirection) || 'ar2tr';
            resetDeck(d);
          });
        });

        container.querySelector('#fc-done-switch')?.addEventListener('click', () => {
          resetDeck(nextDir);
        });

        container.querySelector('#fc-done-restart')?.addEventListener('click', () => {
          resetDeck(this.direction, true);
        });
        return;
      }

      const w = this.queue[this.idx];
      const isFav = favSet.has(w.id);
      const formattedAr = formatArabic(w.ar_vocalized, opts.harakatMode);
      const transcription = w.transcription ? formatTranscription(w.transcription, lg) : '';
      const firstEx = w.examples?.[0] ?? null;
      const metaBadges = `
        <div class="row" style="gap:6px">
          ${w.part_of_speech ? `<span class="badge">${esc(posLabel(w.part_of_speech))}</span>` : ''}
          ${w.gender ? `<span class="badge">${esc(uiText(lg, w.gender === 'm' ? 'les_gender_m' : 'les_gender_f'))}</span>` : ''}
        </div>
      `;

      const frontBody =
        this.direction === 'ar2tr'
          ? `
            <div class="fc-face-top">
              ${metaBadges}
              <button type="button" class="icon-btn ${isFav ? 'fav-active' : ''}" data-fc-fav="${w.id}" data-no-flip="1" aria-label="Favorite">
                ${isFav ? '★' : '☆'}
              </button>
            </div>
            <div class="fc-face-center">
              <div class="ar fc-ar-main" dir="rtl">${esc(formattedAr)}</div>
              <button type="button" class="btn outline sm fc-say-btn" data-fc-say="word" data-no-flip="1">
                ${ICON_VOLUME} <span>${esc(t('les_listen'))}</span>
              </button>
            </div>
            <div class="fc-tap-hint small muted">${esc(t('fc_tap_flip'))}</div>
          `
          : `
            <div class="fc-face-top">
              ${metaBadges}
              <button type="button" class="icon-btn ${isFav ? 'fav-active' : ''}" data-fc-fav="${w.id}" data-no-flip="1" aria-label="Favorite">
                ${isFav ? '★' : '☆'}
              </button>
            </div>
            <div class="fc-face-center">
              <div class="fc-tr-main">${esc(w.ru)}</div>
            </div>
            <div class="fc-tap-hint small muted">${esc(t('fc_tap_flip'))}</div>
          `;

      const backBody = `
        <div class="fc-face-top">
          ${metaBadges}
          <button type="button" class="icon-btn ${isFav ? 'fav-active' : ''}" data-fc-fav="${w.id}" data-no-flip="1" aria-label="Favorite">
            ${isFav ? '★' : '☆'}
          </button>
        </div>
        <div class="fc-face-center">
          ${
            this.direction === 'ar2tr'
              ? `
                <div class="fc-tr-answer">${esc(w.ru)}</div>
                <div class="ar fc-ar-sub" dir="rtl">${esc(formattedAr)}</div>
              `
              : `
                <div class="ar fc-ar-main" dir="rtl">${esc(formattedAr)}</div>
                <div class="fc-tr-sub muted">${esc(w.ru)}</div>
              `
          }
          ${transcription ? `<div class="small muted">[${esc(transcription)}]</div>` : ''}
          <button type="button" class="btn outline sm fc-say-btn" data-fc-say="word" data-no-flip="1">
            ${ICON_VOLUME} <span>${esc(t('les_listen'))}</span>
          </button>
          ${
            w.root || w.plural_ar
              ? `
                <div class="fc-meta-row small">
                  ${w.root ? `<span><span class="muted">${esc(t('srs_root'))}:</span> <b class="ar">${esc(w.root)}</b></span>` : ''}
                  ${
                    w.plural_ar
                      ? `<span><span class="muted">${esc(t('srs_plural'))}:</span> <b class="ar">${esc(
                          formatArabic(w.plural_ar, opts.harakatMode)
                        )}</b></span>`
                      : ''
                  }
                </div>
              `
              : ''
          }
          ${
            firstEx
              ? `
                <div class="fc-example-box" data-fc-say="example" data-no-flip="1" role="button" tabindex="0">
                  <div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px">
                    <div class="ar" dir="rtl" style="font-size:19px">${esc(formatArabic(firstEx.ar_vocalized, opts.harakatMode))}</div>
                    <span class="muted" style="opacity:.75;flex-shrink:0">${ICON_VOLUME}</span>
                  </div>
                  <div class="small muted" style="margin-top:3px">${esc(firstEx.ru)}</div>
                </div>
              `
              : ''
          }
        </div>
      `;

      container.innerHTML = `
        <div class="fc-wrap">
          ${topControls}

          <div class="fc-progress-meta small muted">
            <span>${esc(t('fc_known_stat').replace('{k}', String(knownCount)).replace('{t}', String(total)))}</span>
            <b>${this.idx + 1} / ${this.queue.length}</b>
          </div>
          <div class="progress-track" style="margin:6px 0 16px"><i style="width:${pct}%"></i></div>

          <div class="fc-card" id="fc-card">
            <div class="fc-card-inner ${this.flipped ? 'is-flipped' : ''}">
              <div class="card fc-face fc-face-front">${frontBody}</div>
              <div class="card fc-face fc-face-back">${backBody}</div>
            </div>
          </div>

          <div id="fc-actions-slot" style="margin-top:16px">
            ${renderActionsHtml()}
          </div>
        </div>
      `;

      // Переключение направления
      container.querySelectorAll<HTMLElement>('[data-fc-dir]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const d = (btn.dataset.fcDir as FlashcardDirection) || 'ar2tr';
          if (d !== this.direction) resetDeck(d);
        });
      });

      // Перемешать оставшиеся карточки
      container.querySelector('#fc-shuffle')?.addEventListener('click', () => {
        audioPlayer.stop();
        this.queue = shuffleWords(this.queue);
        this.idx = 0;
        this.flipped = false;
        draw();
      });

      // Озвучка строго по нажатию кнопки
      container.querySelectorAll<HTMLElement>('[data-fc-say="word"]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          audioPlayer.speakArabic(w.ar_vocalized, 'm', w.audio_url);
        });
      });

      container.querySelectorAll<HTMLElement>('[data-fc-say="example"]').forEach((el) => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          if (firstEx) audioPlayer.speakArabic(firstEx.ar_vocalized, 'm', firstEx.audio_url);
        });
      });

      // Избранное (синхронизирует обе стороны карточки)
      container.querySelectorAll<HTMLElement>('[data-fc-fav]').forEach((btn) => {
        btn.addEventListener('click', async (e) => {
          e.stopPropagation();
          const wid = Number(btn.dataset.fcFav);
          const next = await toggleFavoriteWord(opts.studentId, wid, favSet.has(wid));
          if (next) favSet.add(wid);
          else favSet.delete(wid);
          container.querySelectorAll<HTMLElement>(`[data-fc-fav="${wid}"]`).forEach((b) => {
            b.textContent = next ? '★' : '☆';
            b.classList.toggle('fav-active', next);
          });
        });
      });

      // Переворот по клику + свайп влево/вправо на телефоне
      const cardEl = container.querySelector<HTMLElement>('#fc-card');
      if (cardEl) {
        let touchStartX = 0;
        let touchStartY = 0;
        let swiped = false;

        cardEl.addEventListener(
          'touchstart',
          (e) => {
            if (e.touches.length !== 1) return;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            swiped = false;
          },
          { passive: true }
        );

        cardEl.addEventListener(
          'touchend',
          (e) => {
            if (e.changedTouches.length !== 1 || this.queue.length <= 1) return;
            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
              swiped = true;
              audioPlayer.stop();
              this.idx =
                dx < 0
                  ? (this.idx + 1) % this.queue.length
                  : (this.idx - 1 + this.queue.length) % this.queue.length;
              this.flipped = false;
              draw();
            }
          },
          { passive: true }
        );

        cardEl.addEventListener('click', (e) => {
          if (swiped) {
            swiped = false;
            return;
          }
          const target = e.target as HTMLElement | null;
          if (target?.closest('[data-no-flip], button, a')) return;
          setFlipped(!this.flipped);
        });
      }

      bindActionButtons();
    };

    draw();
    void loadClaimedRewards();
  }
}
