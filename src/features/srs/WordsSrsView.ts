import { formatArabic } from '../../core/arabic';
import { audioPlayer } from '../../core/audio';
import { formatTranscription, uiText } from '../../core/i18n';
import type { HarakatMode, Profile, Word } from '../../domain/types';
import { esc, ICON_VOLUME, posLabel } from '../../ui/helpers';
import { settingsManager } from '../settings/SettingsManager';
import { dailySessionModal } from './DailySessionModal';
import {
  calcAdjustedNewCount,
  countRemainingWords,
  DAILY_GOALS,
  DEBT_THRESHOLD,
  fetchSrsDashboard,
  getDailyStepsList,
  getDueReviewWords,
  isWordConfirmed,
  isWordDifficult,
  isWordLearned,
  pickNewWords,
  pickTrainingOfDayWords,
  pluralRu,
  REVIEW_CAP,
  rpcSetDailyGoal,
  rpcStartDay,
  STEP_LABELS,
  toggleFavoriteWord,
  type DailyGoalTier,
  type SrsDashboardData,
  type WordProgressRow
} from './srsApi';

type DictFilter = 'all' | 'favorites' | 'difficult' | 'learning' | 'learned';
type SrsSubTab = 'dictionary' | 'stats';

export interface WordsSrsViewOptions {
  studentId: string | null;
  profile: Profile | null;
  harakatMode: HarakatMode;
  unlockedWordIds?: Set<number> | null;
  onRequireSignIn: () => void;
  onProfileUpdated: () => Promise<void> | void;
}

export class WordsSrsView {
  private choosingGoal = false;
  private subTab: SrsSubTab = 'dictionary';
  private filter: DictFilter = 'all';
  private searchQuery = '';
  private flash: string | null = null;

  async mount(container: HTMLElement, opts: WordsSrsViewOptions): Promise<void> {
    const lg = settingsManager.prefs.lang;
    const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
    container.innerHTML = `<div class="card"><p class="muted" style="margin:0">${esc(t('srs_loading'))}</p></div>`;

    try {
      let data = await fetchSrsDashboard(
        opts.studentId,
        opts.profile?.tz || 'Europe/Moscow',
        opts.unlockedWordIds ?? null
      );

      const reloadAndDraw = async (): Promise<void> => {
        await opts.onProfileUpdated();
        data = await fetchSrsDashboard(
          opts.studentId,
          opts.profile?.tz || 'Europe/Moscow',
          opts.unlockedWordIds ?? null
        );
        draw();
      };

      const draw = (): void => {
        const difficultWords = data.words.filter((w) => isWordDifficult(data.progressMap.get(w.id)));
        const favWords = data.words.filter((w) => data.favorites.has(w.id));
        const learningWords = data.words.filter((w) => {
          const p = data.progressMap.get(w.id);
          return Boolean(p && p.stage > 0 && p.stage < 3 && !p.known);
        });
        const learnedWords = data.words.filter((w) => isWordLearned(data.progressMap.get(w.id)));

        container.innerHTML = `
          ${
            this.flash
              ? `<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)"><b>${esc(
                  this.flash
                )}</b></div>`
              : ''
          }

          <!-- Верхний блок: Ежедневная норма + Тренировка дня (точно по эталону движка) -->
          <div class="srs-top-cards">
            ${this.renderDailyNormCard(data, opts)}
            ${this.renderTrainingOfDayCard(data, opts)}
          </div>

          <!-- Переключатель разделов Части 7 ТЗ: Личный словарь / Статистика и история -->
          <nav class="lesson-tabs" style="margin:22px 0 14px">
            <button type="button" class="ltab ${this.subTab === 'dictionary' ? 'active' : ''}" data-srs-sub="dictionary">
              ${esc(t('srs_dict_tab'))} (${data.words.length}${
                data.totalProgramWords > data.words.length ? ` / ${data.totalProgramWords}` : ''
              })
            </button>
            <button type="button" class="ltab ${this.subTab === 'stats' ? 'active' : ''}" data-srs-sub="stats">
              ${esc(t('srs_stats_tab'))} (${data.history.length})
            </button>
          </nav>

          ${
            this.subTab === 'dictionary'
              ? this.renderPersonalDictionary(data, opts, {
                  favWords,
                  difficultWords,
                  learningWords,
                  learnedWords
                })
              : this.renderRetentionStatsAndHistory(data, opts, {
                  favCount: favWords.length,
                  difficultCount: difficultWords.length,
                  learningCount: learningWords.length,
                  learnedCount: learnedWords.length
                })
          }
        `;

        this.bindEvents(container, data, opts, draw, reloadAndDraw, {
          favWords,
          difficultWords,
          learningWords,
          learnedWords
        });
      };

      draw();
    } catch (err) {
      container.innerHTML = `<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${esc(
        (err as Error).message
      )}</p></div>`;
    }
  }

  // ==========================================================================
  // 1. КАРТОЧКА «ЕЖЕДНЕВНАЯ НОРМА» (4 уровня: 3 / 5 / 7 / 10 слов в день)
  // ==========================================================================
  private renderDailyNormCard(data: SrsDashboardData, opts: WordsSrsViewOptions): string {
    const curGoal = (opts.profile?.daily_goal as DailyGoalTier | null) || null;
    const leftWords = Math.max(1, countRemainingWords(data.words, data.progressMap));

    // Экран выбора уровня (если уровень ещё не задан или нажали «Изменить уровень»)
    if (!curGoal || this.choosingGoal) {
      const lg = settingsManager.prefs.lang;
      const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
      return `
        <section class="card srs-norm-card">
          <span class="badge warn">${esc(t('home_daily_norm'))}</span>
          <h2 style="margin:10px 0 6px;font-size:22px">${esc(t('srs_how_many_words'))}</h2>
          <p class="muted small" style="margin:0 0 14px">
            ${esc(t('srs_pick_tier_sub'))}
          </p>

          <div class="srs-goals-grid">
            ${DAILY_GOALS.map((tier) => {
              const tierName =
                tier.goal === 3 ? t('srs_tier_3') : tier.goal === 5 ? t('srs_tier_5') : tier.goal === 7 ? t('srs_tier_7') : t('srs_tier_10');
              return `
              <button
                type="button"
                class="srs-goal-card ${curGoal === tier.goal ? 'active' : ''}"
                data-pick-goal="${tier.goal}"
              >
                <b style="font-size:18px">${esc(tierName)}</b>
                <span style="font-weight:600">${tier.goal} ${esc(t('home_unit_words_day'))}</span>
                <span class="small muted">
                  ${esc(t('srs_approx_min').replace('{m}', String(tier.minutes)))} · ${Math.ceil(leftWords / tier.goal)} ${esc(t('home_unit_days'))}
                </span>
              </button>
            `;
            }).join('')}
          </div>

          ${
            curGoal
              ? `<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">${esc(t('srs_cancel'))}</button></div>`
              : ''
          }
        </section>
      `;
    }

    const lg = settingsManager.prefs.lang;
    const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
    const tierTitle = (g: DailyGoalTier): string =>
      g === 3 ? t('srs_tier_3') : g === 5 ? t('srs_tier_5') : g === 7 ? t('srs_tier_7') : t('srs_tier_10');
    const stepLabel = (k: string): string => {
      if (k === 'intro') return t('srs_step_intro');
      if (k === 'speak') return t('srs_step_speak');
      if (k === 'practice') return t('srs_step_practice');
      if (k === 'review') return t('srs_step_review');
      if (k === 'final') return t('srs_step_final');
      return STEP_LABELS[k as keyof typeof STEP_LABELS] || k;
    };

    const learnedCount = data.words.filter((w) => isWordLearned(data.progressMap.get(w.id))).length;
    const confirmedCount = data.words.filter((w) => isWordConfirmed(data.progressMap.get(w.id))).length;
    const dueAll = getDueReviewWords(data.words, data.progressMap, data.todayStr, 999).length;
    const todayLog = data.todayLog;

    const headerHtml = `
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${esc(tierTitle(curGoal))} · ${curGoal} ${esc(t('home_unit_words_day'))}</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">${esc(t('srs_change_goal'))}</button>
      </div>
    `;

    const statsInfoHtml = `
      <p class="muted small" style="margin:12px 0 0">
        ${esc(t('srs_total_learned'))}: <b style="color:var(--ink)">${learnedCount}</b> / ${data.words.length} · ${esc(t('srs_due_today'))}: <b style="color:var(--ink)">${dueAll}</b><br />
        ${esc(t('srs_confirmed'))}: <b style="color:var(--ink)">${confirmedCount}</b>
      </p>
      <div style="margin-top:8px">
        ${
          dueAll > 0
            ? `<span class="badge ${dueAll > DEBT_THRESHOLD ? 'danger-badge' : 'warn'}">${esc(t('srs_waiting_review'))}: <b>${dueAll}</b></span>`
            : `<span class="badge ok">${esc(t('srs_no_reviews'))}</span>`
        }
      </div>
      ${
        dueAll > DEBT_THRESHOLD
          ? `<p class="muted small" style="margin:8px 0 0">
               ${esc(t('srs_waiting_review'))}: ${dueAll}
             </p>`
          : ''
      }
    `;

    // Если норма на сегодня уже выполнена
    if (todayLog?.completed_at) {
      const canTakeExtra = countRemainingWords(data.words, data.progressMap) > 0 && dueAll <= DEBT_THRESHOLD;
      return `
        <section class="card srs-norm-card">
          ${headerHtml}
          <div style="margin-top:12px">
            <span class="badge ok">${esc(t('srs_norm_done_badge'))}</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            ${todayLog.new_ids.length} / ${todayLog.review_ids.length}${
              todayLog.accuracy != null ? ` · ${todayLog.accuracy}%` : ''
            }
          </h3>
          ${statsInfoHtml}
          ${
            canTakeExtra
              ? `<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">${esc(t('srs_extra_3'))}</button>
                 </div>`
              : ''
          }
        </section>
      `;
    }

    // Расчёт плана на сегодня
    let nNew = 0;
    let nRev = 0;
    let stepPairs: Array<[string, boolean]> = [];

    if (todayLog) {
      nNew = todayLog.new_ids.length;
      nRev = todayLog.review_ids.length;
      stepPairs = getDailyStepsList(todayLog.new_ids, todayLog.review_ids).map((k) => [
        stepLabel(k),
        Boolean(todayLog.steps[k])
      ]);
    } else {
      nNew = pickNewWords(data.words, data.progressMap, calcAdjustedNewCount(curGoal, dueAll)).length;
      nRev = getDueReviewWords(data.words, data.progressMap, data.todayStr, REVIEW_CAP[curGoal]).length;
      stepPairs = getDailyStepsList(
        Array.from({ length: nNew }, (_, i) => i),
        Array.from({ length: nRev }, (_, i) => i)
      ).map((k) => [stepLabel(k), false]);
    }

    if (nNew === 0 && nRev === 0) {
      const hasLockedFutureWords = data.totalProgramWords > data.words.length;
      return `
        <section class="card srs-norm-card">
          ${headerHtml}
          <h3 style="margin:14px 0 4px">${
            hasLockedFutureWords
              ? 'Все слова открытых уроков уже взяты в изучение!'
              : 'Все доступные слова программы освоены!'
          }</h3>
          <p class="muted small" style="margin:0">${
            hasLockedFutureWords
              ? 'Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.'
              : 'Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра.'
          }</p>
          ${statsInfoHtml}
        </section>
      `;
    }

    const doneSteps = stepPairs.filter(([, ok]) => ok).length;
    const totalSteps = Math.max(1, stepPairs.length);
    const circ = 2 * Math.PI * 34;

    return `
      <section class="card srs-norm-card">
        ${headerHtml}

        <div class="srs-ring-row">
          <div class="srs-ring">
            <svg width="84" height="84" viewBox="0 0 84 84">
              <circle cx="42" cy="42" r="34" fill="none" stroke="var(--border)" stroke-width="8" />
              <circle
                cx="42"
                cy="42"
                r="34"
                fill="none"
                stroke="var(--ok)"
                stroke-width="8"
                stroke-linecap="round"
                stroke-dasharray="${(circ * doneSteps) / totalSteps} ${circ}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${doneSteps}/${totalSteps}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              ${esc(
                nRev > 0
                  ? t('srs_today_plan_rev').replace('{n}', String(nNew)).replace('{r}', String(nRev))
                  : t('srs_today_plan').replace('{n}', String(nNew))
              )}
            </h3>
            <p class="muted small" style="margin:0">${esc(t('srs_pass_steps_hint'))}</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${stepPairs
            .map(
              ([lbl, ok]) => `
            <span class="srs-step-chip ${ok ? 'done' : ''}">
              <i>${ok ? '✓' : '•'}</i> ${esc(lbl)}
            </span>
          `
            )
            .join('')}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${esc(doneSteps > 0 ? t('srs_continue_norm') : t('srs_start_norm'))}
        </button>

        ${statsInfoHtml}
      </section>
    `;
  }

  // ==========================================================================
  // 2. КАРТОЧКА «ТРЕНИРОВКА ДНЯ» (+10 очков за свежие и трудные слова)
  // ==========================================================================
  private renderTrainingOfDayCard(data: SrsDashboardData, opts: WordsSrsViewOptions): string {
    const t = (k: Parameters<typeof uiText>[1]): string => uiText(settingsManager.prefs.lang, k);
    const trainWords = pickTrainingOfDayWords(data);
    const doneToday = Boolean(data.todayTraining);
    const count = trainWords.length;

    return `
      <section class="card srs-train-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge warn">${esc(t('srs_train_badge'))}</span>
          ${doneToday ? `<span class="badge ok">${esc(t('srs_train_done'))}</span>` : ''}
        </div>

        ${
          !opts.studentId
            ? `<p class="muted small" style="margin:12px 0 14px">
                 ${esc(t('auth_desc_signin'))}
               </p>
               <button type="button" class="btn outline sm" id="srs-goto-signin">${esc(t('sign_in'))}</button>`
            : count === 0 && !doneToday
            ? `<p class="muted small" style="margin:12px 0 0">
                 ${esc(t('srs_empty_cat'))}
               </p>`
            : `<p class="muted small" style="margin:12px 0 16px">
                 ${
                   count > 0
                     ? esc(t('srs_train_desc').replace('{n}', String(count)))
                     : esc(t('srs_no_reviews'))
                 }
               </p>
               ${
                 count > 0
                   ? `<button type="button" class="btn ${doneToday ? 'outline' : ''}" id="srs-start-training">
                        ${esc(doneToday ? t('srs_train_again') : t('srs_train_btn'))}
                      </button>`
                   : ''
               }`
        }
      </section>
    `;
  }

  // ==========================================================================
  // 3. ЛИЧНЫЙ СЛОВАРЬ, ИЗБРАННЫЕ И СЛОЖНЫЕ СЛОВА (Часть 7 ТЗ)
  // ==========================================================================
  private renderPersonalDictionary(
    data: SrsDashboardData,
    opts: WordsSrsViewOptions,
    buckets: {
      favWords: Word[];
      difficultWords: Word[];
      learningWords: Word[];
      learnedWords: Word[];
    }
  ): string {
    const baseList =
      this.filter === 'favorites'
        ? buckets.favWords
        : this.filter === 'difficult'
        ? buckets.difficultWords
        : this.filter === 'learning'
        ? buckets.learningWords
        : this.filter === 'learned'
        ? buckets.learnedWords
        : data.words;

    const q = this.searchQuery.trim().toLowerCase();
    const filtered = q
      ? baseList.filter(
          (w) =>
            w.ru.toLowerCase().includes(q) ||
            w.ar_vocalized.includes(q) ||
            w.ar_plain.includes(q) ||
            (w.root && w.root.includes(q)) ||
            (w.transcription && w.transcription.toLowerCase().includes(q))
        )
      : baseList;

    const t = (k: Parameters<typeof uiText>[1]): string => uiText(settingsManager.prefs.lang, k);
    return `
      <div class="card" style="margin-bottom:14px">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div class="row" style="gap:6px">
            <button type="button" class="seg-btn ${this.filter === 'all' ? 'active' : ''}" data-dict-filter="all">
              ${esc(t('srs_filter_all'))} (${data.words.length})
            </button>
            <button type="button" class="seg-btn ${this.filter === 'favorites' ? 'active' : ''}" data-dict-filter="favorites">
              ${esc(t('srs_filter_fav'))} (${buckets.favWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter === 'difficult' ? 'active' : ''}" data-dict-filter="difficult">
              ${esc(t('srs_filter_hard'))} (${buckets.difficultWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter === 'learning' ? 'active' : ''}" data-dict-filter="learning">
              ${esc(t('srs_filter_learning'))} (${buckets.learningWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter === 'learned' ? 'active' : ''}" data-dict-filter="learned">
              ${esc(t('srs_filter_learned'))} (${buckets.learnedWords.length})
            </button>
          </div>

          ${
            filtered.length >= 2
              ? `<button type="button" class="btn gold sm" id="srs-custom-drill">
                   ${esc(t('srs_drill_list'))} (${Math.min(12, filtered.length)})
                 </button>`
              : ''
          }
        </div>

        <div style="margin-top:12px">
          <input
            type="search"
            id="srs-dict-search"
            class="admin-select"
            placeholder="${esc(t('srs_search_ph'))}"
            value="${esc(this.searchQuery)}"
          />
        </div>
      </div>

      ${
        filtered.length === 0
          ? `<div class="card"><p class="muted" style="margin:0">${esc(t('srs_empty_cat'))}</p></div>`
          : `
        <div class="vocab-grid">
          ${filtered
            .map((w) => {
              const p = data.progressMap.get(w.id);
              const isFav = data.favorites.has(w.id);
              return this.renderWordCard(w, p, isFav, opts.harakatMode);
            })
            .join('')}
        </div>
      `
      }
    `;
  }

  private renderWordCard(
    w: Word,
    p: WordProgressRow | undefined,
    isFav: boolean,
    harakat: HarakatMode
  ): string {
    const t = (k: Parameters<typeof uiText>[1]): string => uiText(settingsManager.prefs.lang, k);
    let statusBadge = `<span class="badge">${esc(t('srs_badge_new'))}</span>`;
    if (p?.known || (p && p.stage >= 3)) {
      statusBadge = `<span class="badge ok">${esc(t('srs_badge_learned'))}${p.interval_days ? ` · ${p.interval_days} ${esc(t('home_unit_days'))}` : ''}</span>`;
    } else if (p && p.stage > 0) {
      statusBadge = `<span class="badge warn">${esc(t('srs_badge_stage'))} ${p.stage}/5${
        p.next_review ? ` · ${esc(t('srs_badge_rev'))} ${p.next_review.slice(5)}` : ''
      }</span>`;
    }

    const hardBadge = isWordDifficult(p)
      ? `<span class="badge danger-badge">${esc(t('srs_badge_hard'))}</span>`
      : '';

    return `
      <article class="card vocab-card">
        <div class="row" style="justify-content:space-between">
          <div class="row" style="gap:6px">
            ${statusBadge}
            ${hardBadge}
          </div>
          <div class="row" style="gap:6px">
            <button
              type="button"
              class="icon-btn ${isFav ? 'fav-active' : ''}"
              title="${isFav ? 'Убрать из избранного' : 'В избранное'}"
              data-toggle-fav="${w.id}"
            >${isFav ? '★' : '☆'}</button>
            <button type="button" class="icon-btn" title="Прослушать" data-dict-say="${w.id}">
              ${ICON_VOLUME}
            </button>
          </div>
        </div>

        <div class="ar vocab-ar">${esc(formatArabic(w.ar_vocalized, harakat))}</div>
        ${w.transcription ? `<div class="small muted">[${esc(formatTranscription(w.transcription, settingsManager.prefs.lang))}]</div>` : ''}
        <div class="vocab-ru">${esc(w.ru)}</div>

        <div class="vocab-meta">
          ${w.part_of_speech ? `<span>${esc(posLabel(w.part_of_speech))}</span>` : ''}
          ${w.root ? `<span>${esc(t('srs_root'))}: <b class="ar">${esc(w.root)}</b></span>` : ''}
          ${
            w.plural_ar
              ? `<span>${esc(t('srs_plural'))}: <b class="ar">${esc(formatArabic(w.plural_ar, harakat))}</b></span>`
              : ''
          }
        </div>
      </article>
    `;
  }

  // ==========================================================================
  // 4. СТАТИСТИКА ЗАПОМИНАНИЯ И ИСТОРИЯ ПОВТОРЕНИЙ (Часть 7 ТЗ)
  // ==========================================================================
  private renderRetentionStatsAndHistory(
    data: SrsDashboardData,
    opts: WordsSrsViewOptions,
    counts: {
      favCount: number;
      difficultCount: number;
      learningCount: number;
      learnedCount: number;
    }
  ): string {
    const t = (k: Parameters<typeof uiText>[1]): string => uiText(settingsManager.prefs.lang, k);
    const total = Math.max(1, data.words.length);
    const unseenCount = Math.max(0, data.words.length - counts.learningCount - counts.learnedCount);
    const histOk = data.history.filter((h) => h.is_correct).length;
    const histAcc = data.history.length > 0 ? Math.round((histOk / data.history.length) * 100) : 100;
    const wordsMap = new Map<number, Word>(data.words.map((w) => [w.id, w]));

    return `
      <div class="grid" style="margin-top:0;margin-bottom:16px">
        <div class="card">
          <div class="small muted">${esc(t('stat_mastered'))}</div>
          <div style="font-size:30px;font-weight:800;color:var(--ok)">${counts.learnedCount}</div>
          <div class="small muted">${esc(t('stat_of_avail').replace('{n}', String(data.words.length)))}</div>
        </div>
        <div class="card">
          <div class="small muted">${esc(t('stat_interval'))}</div>
          <div style="font-size:30px;font-weight:800">${counts.learningCount}</div>
          <div class="small muted">${esc(
            t('stat_hard_fav').replace('{h}', String(counts.difficultCount)).replace('{f}', String(counts.favCount))
          )}</div>
        </div>
        <div class="card">
          <div class="small muted">${esc(t('stat_accuracy'))}</div>
          <div style="font-size:30px;font-weight:800;color:var(--brand)">${histAcc}%</div>
          <div class="small muted">${esc(
            t('stat_streak_xp')
              .replace('{s}', String(opts.profile?.streak ?? 0))
              .replace('{x}', String(opts.profile?.xp ?? 0))
          )}</div>
        </div>
      </div>

      <section class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 10px">${esc(t('stat_memory_dist'))}</h3>
        <div class="list-stack" style="gap:10px">
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${esc(t('stat_mem_long'))}</span>
              <b>${counts.learnedCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round((counts.learnedCount / total) * 100)}%;background:var(--ok)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${esc(t('stat_mem_short'))}</span>
              <b>${counts.learningCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round((counts.learningCount / total) * 100)}%;background:var(--gold)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${esc(t('stat_mem_new'))}</span>
              <b>${unseenCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round((unseenCount / total) * 100)}%"></i></div>
          </div>
        </div>
      </section>

      <section class="card">
        <h3 style="margin:0 0 10px">${esc(t('stat_history_title'))} (${data.history.length})</h3>
        ${
          data.history.length === 0
            ? `<p class="small muted" style="margin:0">${esc(t('stat_history_empty'))}</p>`
            : `
          <div class="table-wrap">
            <table class="gram-table">
              <thead>
                <tr>
                  <th>${esc(t('stat_col_word'))}</th>
                  <th>${esc(t('stat_col_tr'))}</th>
                  <th>${esc(t('stat_col_res'))}</th>
                  <th>${esc(t('stat_col_stage'))}</th>
                  <th>${esc(t('stat_col_date'))}</th>
                </tr>
              </thead>
              <tbody>
                ${data.history
                  .map((h) => {
                    const w = h.word_id ? wordsMap.get(h.word_id) : undefined;
                    const dt = new Date(h.reviewed_at).toLocaleString('ru-RU', {
                      day: '2-digit',
                      month: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit'
                    });
                    return `
                      <tr>
                        <td class="ar" style="font-size:21px">${esc(
                          w ? formatArabic(w.ar_vocalized, opts.harakatMode) : '—'
                        )}</td>
                        <td>${esc(w?.ru || '—')}</td>
                        <td>${
                          h.is_correct
                            ? `<span class="badge ok">${esc(t('stat_res_ok'))}${
                                h.rating === 3 ? ` · ${esc(t('quiz_rate_easy'))}` : h.rating === 1 ? ` · ${esc(t('quiz_rate_hard'))}` : ''
                              }</span>`
                            : `<span class="badge danger-badge">${esc(t('stat_res_err'))}</span>`
                        }</td>
                        <td class="small muted">${h.stage_before ?? 0} → <b>${h.stage_after ?? 0}</b></td>
                        <td class="small muted">${esc(dt)}</td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        `
        }
      </section>
    `;
  }

  private bindEvents(
    container: HTMLElement,
    data: SrsDashboardData,
    opts: WordsSrsViewOptions,
    redrawLocal: () => void,
    reloadAndDraw: () => Promise<void>,
    buckets: {
      favWords: Word[];
      difficultWords: Word[];
      learningWords: Word[];
      learnedWords: Word[];
    }
  ): void {
    container.querySelectorAll<HTMLElement>('[data-srs-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.subTab = (btn.dataset.srsSub as SrsSubTab) || 'dictionary';
        redrawLocal();
      });
    });

    container.querySelector('#srs-goto-signin')?.addEventListener('click', opts.onRequireSignIn);

    container.querySelector('#srs-change-goal')?.addEventListener('click', () => {
      this.choosingGoal = true;
      redrawLocal();
    });

    container.querySelector('#srs-cancel-goal')?.addEventListener('click', () => {
      this.choosingGoal = false;
      redrawLocal();
    });

    container.querySelectorAll<HTMLElement>('[data-pick-goal]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!opts.studentId) {
          this.flash = 'Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.';
          opts.onRequireSignIn();
          return;
        }
        const g = Number(btn.dataset.pickGoal) as DailyGoalTier;
        try {
          await rpcSetDailyGoal(g);
          this.choosingGoal = false;
          this.flash = data.todayLog
            ? 'Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.'
            : `✓ Выбран уровень: ${g} ${pluralRu(g, ['новое слово', 'новых слова', 'новых слов'])} в день!`;
          await reloadAndDraw();
        } catch (err) {
          this.flash = `Ошибка сохранения уровня: ${(err as Error).message}`;
          await reloadAndDraw();
        }
      });
    });

    const launchExtraWords = (): void => {
      const extraNew = pickNewWords(data.words, data.progressMap, 3, data.todayLog?.new_ids ?? []);
      if (!extraNew.length) {
        this.flash = 'Новых слов в доступных уроках пока больше нет.';
        this.mount(container, opts);
        return;
      }
      dailySessionModal.openDailyNorm({
        log: {
          student_id: opts.studentId || '',
          day: data.todayStr,
          goal: 3,
          new_ids: extraNew.map((w) => w.id),
          review_ids: [],
          steps: {},
          accuracy: null,
          completed_at: null
        },
        extraMode: true,
        allWords: data.words,
        harakatMode: opts.harakatMode,
        currentStreak: opts.profile?.streak ?? 0,
        onFinished: reloadAndDraw
      });
    };

    container.querySelector('#srs-start-extra')?.addEventListener('click', launchExtraWords);

    container.querySelector('#srs-start-norm')?.addEventListener('click', async () => {
      if (!opts.studentId || !opts.profile?.daily_goal) {
        opts.onRequireSignIn();
        return;
      }
      try {
        let logRow = data.todayLog;
        if (!logRow) {
          const g = opts.profile.daily_goal as DailyGoalTier;
          const dueAll = getDueReviewWords(data.words, data.progressMap, data.todayStr, 999).length;
          const newWords = pickNewWords(data.words, data.progressMap, calcAdjustedNewCount(g, dueAll));
          const revWords = getDueReviewWords(data.words, data.progressMap, data.todayStr, REVIEW_CAP[g]);
          logRow = await rpcStartDay(
            newWords.map((w) => w.id),
            revWords.map((w) => w.id)
          );
        }
        dailySessionModal.openDailyNorm({
          log: logRow,
          extraMode: false,
          allWords: data.words,
          harakatMode: opts.harakatMode,
          currentStreak: opts.profile.streak,
          onFinished: reloadAndDraw,
          onStartExtra:
            countRemainingWords(data.words, data.progressMap) > logRow.new_ids.length
              ? launchExtraWords
              : undefined
        });
      } catch (err) {
        this.flash = `Не удалось запустить норму: ${(err as Error).message}`;
        await reloadAndDraw();
      }
    });

    container.querySelector('#srs-start-training')?.addEventListener('click', () => {
      const tw = pickTrainingOfDayWords(data);
      if (!tw.length) return;
      dailySessionModal.openWorkout({
        title: uiText(settingsManager.prefs.lang, 'srs_train_badge'),
        targetWords: tw,
        allWords: data.words,
        harakatMode: opts.harakatMode,
        isOfficialDailyTraining: true,
        alreadyRewardedToday: Boolean(data.todayTraining),
        studentSignedIn: Boolean(opts.studentId),
        onFinished: reloadAndDraw
      });
    });

    container.querySelectorAll<HTMLElement>('[data-dict-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.filter = (btn.dataset.dictFilter as DictFilter) || 'all';
        redrawLocal();
      });
    });

    const searchInput = container.querySelector<HTMLInputElement>('#srs-dict-search');
    searchInput?.addEventListener('input', () => {
      this.searchQuery = searchInput.value;
      const cursorPos = searchInput.selectionStart ?? this.searchQuery.length;
      redrawLocal();
      const nextInp = container.querySelector<HTMLInputElement>('#srs-dict-search');
      if (nextInp) {
        nextInp.focus();
        nextInp.setSelectionRange(cursorPos, cursorPos);
      }
    });

    container.querySelector('#srs-custom-drill')?.addEventListener('click', () => {
      const list =
        this.filter === 'favorites'
          ? buckets.favWords
          : this.filter === 'difficult'
          ? buckets.difficultWords
          : this.filter === 'learning'
          ? buckets.learningWords
          : this.filter === 'learned'
          ? buckets.learnedWords
          : data.words;
      const slice = list.slice(0, 12);
      if (slice.length < 2) return;
      dailySessionModal.openWorkout({
        title:
          this.filter === 'favorites'
            ? 'Тренировка избранных слов'
            : this.filter === 'difficult'
            ? 'Отработка сложных слов'
            : 'Индивидуальная тренировка',
        targetWords: slice,
        allWords: data.words,
        harakatMode: opts.harakatMode,
        isOfficialDailyTraining: false,
        alreadyRewardedToday: true,
        studentSignedIn: Boolean(opts.studentId),
        onFinished: reloadAndDraw
      });
    });

    container.querySelectorAll<HTMLElement>('[data-dict-say]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = data.words.find((x) => x.id === Number(btn.dataset.dictSay));
        if (w) audioPlayer.speakArabic(w.ar_vocalized, 'm', w.audio_url);
      });
    });

    container.querySelectorAll<HTMLElement>('[data-toggle-fav]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const wid = Number(btn.dataset.toggleFav);
        const cur = data.favorites.has(wid);
        const next = await toggleFavoriteWord(opts.studentId, wid, cur);
        if (next) data.favorites.add(wid);
        else data.favorites.delete(wid);
        btn.textContent = next ? '★' : '☆';
        btn.classList.toggle('fav-active', next);
      });
    });
  }
}
