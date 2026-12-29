import { saveLessonCheckResult } from '../../core/api';
import { formatArabic } from '../../core/arabic';
import { audioPlayer } from '../../core/audio';
import { formatTranscription, uiText } from '../../core/i18n';
import { LESSON_PASS_PCT } from '../../core/progression';
import type { Character, DialogLine, HarakatMode, IslamicSource, LessonBundle } from '../../domain/types';
import { ExerciseRunner } from '../../engine/ExerciseRunner';
import { buildFinalCheckExercises } from '../../engine/finalCheckGenerator';
import { esc, ICON_PLAY, ICON_STOP, ICON_VOLUME, posLabel, renderMarkdownLite } from '../../ui/helpers';
import { AlphabetTrainer, type AlphabetConfig } from '../level-zero/AlphabetSection';
import { settingsManager } from '../settings/SettingsManager';
import { FlashcardsDeck, type FlashcardDirection } from '../srs/FlashcardsDeck';
import { getLocalFavorites, toggleFavoriteWord } from '../srs/srsApi';
import {
  getListeningProgressMap,
  ListeningComprehensionCard,
  parseListeningPayload,
  stopActiveListeningAudio
} from '../study/ListeningComprehensionCard';

export type LessonTab = 'main' | 'vocabulary' | 'cards' | 'grammar' | 'exercises' | 'final_check';

export interface LessonViewOptions {
  bundle: LessonBundle;
  characters: Character[];
  studentId: string | null;
  initialHarakat: HarakatMode;
  practicedWordIds?: Set<number>;
  onPracticeLessonWords?: () => void;
  onBack: () => void;
  onProgressUpdated: () => Promise<void> | void;
}

export class LessonView {
  private tab: LessonTab = 'main';
  private harakat: HarakatMode = 'full';
  private showTranslation = true;
  private readingTrMode: 'paragraph' | 'sentences' = 'paragraph';
  private rootFilter: string | null = null;
  private cardDirection: FlashcardDirection = 'ar2tr';
  private exercisesSubMode: 'regular' | 'listening' = 'regular';
  private playingSectionId: number | null = null;
  private activeLineId: number | null = null;

  mount(container: HTMLElement, opts: LessonViewOptions): void {
    this.harakat = opts.initialHarakat;
    this.tab = 'main';
    this.rootFilter = null;
    this.exercisesSubMode = 'regular';

    const { bundle } = opts;
    const isAlpha = bundle.lesson.lesson_type === 'alphabet';
    const hasDialogSec = bundle.sections.some((s) => s.kind === 'dialog');
    const hasTextSec = bundle.sections.some((s) => s.kind === 'text') || bundle.lesson.lesson_type === 'reading';
    const lg = settingsManager.prefs.lang;
    const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
    const mainTabLabel = isAlpha
      ? t('les_tab_alphabet')
      : hasTextSec && !hasDialogSec
        ? t('les_tab_reading')
        : hasTextSec && hasDialogSec
          ? t('les_tab_dialog_text')
          : t('les_tab_dialog');
    const charMap = new Map(opts.characters.map((c) => [c.id, c]));

    const draw = (): void => {
      audioPlayer.stop();
      stopActiveListeningAudio();
      this.playingSectionId = null;
      this.activeLineId = null;

      const tabs: Array<[LessonTab, string]> = [
        ['main', mainTabLabel],
        ['vocabulary', `${t('les_tab_vocab')} (${bundle.words.length})`],
        ...(bundle.words.length > 0 ? ([['cards', t('les_tab_cards')]] as Array<[LessonTab, string]>) : []),
        ['grammar', t('les_tab_grammar')],
        ['exercises', `${t('les_tab_exercises')} (${bundle.exercises.length})`],
        ['final_check', t('les_tab_final')]
      ];

      container.innerHTML = `
        <div class="lesson-topbar">
          <button type="button" class="btn outline sm" id="lesson-back">${esc(t('les_back'))}</button>
          <div class="row">
            <div class="seg-group" role="group">
              ${(
                [
                  ['full', t('les_harakat_full')],
                  ['endings', t('les_harakat_endings')],
                  ['plain', t('les_harakat_plain')]
                ] as Array<[HarakatMode, string]>
              )
                .map(
                  ([m, lbl]) =>
                    `<button type="button" class="seg-btn ${this.harakat === m ? 'active' : ''}" data-harakat="${m}">${esc(lbl)}</button>`
                )
                .join('')}
            </div>
            <button type="button" class="seg-btn ${this.showTranslation ? 'active' : ''}" id="toggle-tr">
              ${esc(this.showTranslation ? t('les_tr_on') : t('les_tr_off'))}
            </button>
          </div>
        </div>

        <section class="card lesson-banner">
          <div class="row" style="justify-content:space-between">
            <span class="badge ok">${esc(
              isAlpha
                ? t('les_tab_alphabet')
                : hasTextSec && !hasDialogSec
                  ? t('les_tab_reading')
                  : t('les_main_course')
            )} · ~${bundle.lesson.estimated_min} ${esc(t('study_min'))}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${esc(bundle.lesson.title)}</h1>
          ${
            bundle.lesson.title_ar
              ? `<div class="ar" style="font-size:26px;color:var(--brand)">${esc(
                  formatArabic(bundle.lesson.title_ar, this.harakat)
                )}</div>`
              : ''
          }
          ${bundle.lesson.summary ? `<p class="small muted" style="margin:8px 0 0">${esc(bundle.lesson.summary)}</p>` : ''}
        </section>

        ${bundle.sources.length ? this.renderIslamicSources(bundle.sources) : ''}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${tabs
            .map(
              ([k, label]) =>
                `<button type="button" class="ltab ${this.tab === k ? 'active' : ''}" data-ltab="${k}">${label}</button>`
            )
            .join('')}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `;

      container.querySelector('#lesson-back')?.addEventListener('click', () => {
        audioPlayer.stop();
        stopActiveListeningAudio();
        opts.onBack();
      });

      container.querySelectorAll<HTMLElement>('[data-harakat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.harakat = (btn.dataset.harakat as HarakatMode) || 'full';
          draw();
        });
      });

      container.querySelector('#toggle-tr')?.addEventListener('click', () => {
        this.showTranslation = !this.showTranslation;
        draw();
      });

      container.querySelectorAll<HTMLElement>('[data-ltab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.tab = (btn.dataset.ltab as LessonTab) || 'main';
          draw();
        });
      });

      container.querySelectorAll<HTMLElement>('[data-speak-source]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const txt = btn.dataset.speakSource || '';
          const url = btn.dataset.sourceAudio || null;
          const isQuran = btn.dataset.sourceType === 'quran';
          audioPlayer.speakArabic(txt, 'm', url, !isQuran);
        });
      });

      const body = container.querySelector<HTMLElement>('#lesson-tab-body');
      if (!body) return;

      if (this.tab === 'main') {
        if (isAlpha) {
          const alphaSec = bundle.sections.find((s) => s.kind === 'alphabet');
          new AlphabetTrainer().mount(body, (alphaSec?.config || {}) as AlphabetConfig);
        } else {
          this.renderDialogs(body, bundle, charMap);
        }
      } else if (this.tab === 'vocabulary') {
        this.renderVocabulary(body, bundle, opts.studentId, opts);
      } else if (this.tab === 'cards') {
        new FlashcardsDeck().mount(body, {
          words: bundle.words,
          harakatMode: this.harakat,
          studentId: opts.studentId,
          rewardScope: 'lesson',
          lessonId: bundle.lesson.id,
          initialDirection: this.cardDirection,
          onDirectionChange: (dir) => {
            this.cardDirection = dir;
          },
          onProfileUpdated: opts.onProgressUpdated
        });
      } else if (this.tab === 'grammar') {
        this.renderGrammar(body, bundle);
      } else if (this.tab === 'exercises') {
        const regularEx = bundle.exercises.filter((e) => e.type !== 'listening_comprehension');
        const listeningEx = bundle.exercises.filter((e) => e.type === 'listening_comprehension');
        if (listeningEx.length === 0) {
          new ExerciseRunner().mount(body, {
            exercises: regularEx,
            harakatMode: this.harakat,
            finalCheckMode: false
          });
        } else {
          this.renderExercisesWithListening(body, regularEx, listeningEx, opts);
        }
      } else if (this.tab === 'final_check') {
        this.renderFinalCheck(body, opts);
      }
    };

    draw();
  }

  private renderIslamicSources(sources: IslamicSource[]): string {
    return sources
      .map((src) => {
        let citation = src.title;
        const lg = settingsManager.prefs.lang;
        if (src.source_type === 'quran' && src.surah_name_ru && src.ayah_from) {
          const ayahRange =
            src.ayah_to && src.ayah_to !== src.ayah_from ? `${src.ayah_from}–${src.ayah_to}` : `${src.ayah_from}`;
          citation = uiText(lg, 'les_quran_cite')
            .replace('{num}', String(src.surah_number ?? ''))
            .replace('{name}', src.surah_name_ru)
            .replace('{ayah}', ayahRange);
        } else if (src.source_type === 'hadith' && src.collection_name) {
          const grade =
            src.authenticity_grade === 'sahih' ? uiText(lg, 'les_hadith_sahih') : src.authenticity_grade || '';
          citation = uiText(lg, 'les_hadith_cite')
            .replace('{col}', src.collection_name)
            .replace('{num}', src.hadith_number ? `, № ${src.hadith_number}` : '')
            .replace('{grade}', grade);
        }

        return `
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">${esc(uiText(settingsManager.prefs.lang, 'les_source_verified'))}</span>
                ${src.source_type === 'quran' ? `<span class="badge">${esc(uiText(settingsManager.prefs.lang, 'les_reciter_husary'))}</span>` : ''}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${esc(src.ar_text)}"
                data-source-audio="${esc(src.audio_url || '')}"
                data-source-type="${esc(src.source_type)}"
              >
                ${ICON_VOLUME} <span>${esc(uiText(settingsManager.prefs.lang, 'les_listen'))}</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${esc(formatArabic(src.ar_text, this.harakat))} ﴾</div>
            ${this.showTranslation ? `<div class="source-ru">«${esc(src.ru_translation)}»</div>` : ''}
            <div class="small muted" style="margin-top:6px;font-weight:600">${esc(citation)}</div>
          </aside>
        `;
      })
      .join('');
  }

  private renderDialogs(body: HTMLElement, bundle: LessonBundle, charMap: Map<number, Character>): void {
    const dialogSections = bundle.sections.filter((s) => s.kind === 'dialog' || s.kind === 'text');
    const isLessonReading = bundle.lesson.lesson_type === 'reading';
    const groups: Array<{ id: number; kind: 'dialog' | 'text'; title: string; titleAr: string | null; lines: DialogLine[] }> =
      dialogSections.length > 0
        ? dialogSections.map((sec) => ({
            id: sec.id,
            kind: sec.kind === 'text' || isLessonReading ? 'text' : 'dialog',
            title: sec.title,
            titleAr: sec.title_ar,
            lines: bundle.lines.filter((l) => l.section_id === sec.id)
          }))
        : [{ id: 0, kind: isLessonReading ? 'text' : 'dialog', title: isLessonReading ? 'Текст для чтения' : 'Диалог урока', titleAr: null, lines: bundle.lines }];

    const onlyText = groups.every((g) => g.kind === 'text');

    const drawLines = (): void => {
      const lg = settingsManager.prefs.lang;
      const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
      body.innerHTML = `
        <p class="small muted" style="margin:0 0 12px">
          ${esc(onlyText ? t('les_reading_hint') : t('les_dialog_hint'))}
        </p>
        ${groups
          .map((g) => {
            if (g.kind === 'text') {
              return `
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${esc(g.title)}</h3>
                      ${g.titleAr ? `<div class="ar small muted">${esc(formatArabic(g.titleAr, this.harakat))}</div>` : ''}
                    </div>
                    <div class="row" style="gap:8px">
                      ${
                        this.showTranslation
                          ? `
                        <div class="seg-group" role="group">
                          <button type="button" class="seg-btn ${this.readingTrMode === 'paragraph' ? 'active' : ''}" data-tr-mode="paragraph">${esc(t('les_tr_paragraph'))}</button>
                          <button type="button" class="seg-btn ${this.readingTrMode === 'sentences' ? 'active' : ''}" data-tr-mode="sentences">${esc(t('les_tr_sentences'))}</button>
                        </div>
                      `
                          : ''
                      }
                      <button type="button" class="btn sm ${this.playingSectionId === g.id ? 'gold' : ''}" data-play-scene="${g.id}">
                        ${this.playingSectionId === g.id ? `${ICON_STOP} <span>${esc(t('les_stop'))}</span>` : `${ICON_PLAY} <span>${esc(t('les_play_all_text'))}</span>`}
                      </button>
                    </div>
                  </div>

                  ${
                    this.showTranslation && this.readingTrMode === 'sentences'
                      ? `
                    <div class="reading-sentences-list">
                      ${g.lines
                        .map((l, idx) => {
                          const isActive = this.activeLineId === l.id;
                          return `
                            <div class="reading-sentence-row ${isActive ? 'speaking' : ''}" data-line-id="${l.id}">
                              <div class="reading-sentence-num">${idx + 1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${esc(formatArabic(l.ar_vocalized, this.harakat))}</div>
                                <div class="reading-ru-line">${esc(l.ru)}</div>
                              </div>
                            </div>
                          `;
                        })
                        .join('')}
                    </div>
                  `
                      : `
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${g.lines
                          .map((l) => {
                            const isActive = this.activeLineId === l.id;
                            return `<span class="reading-sentence ${isActive ? 'speaking' : ''}" data-line-id="${l.id}" title="Нажмите, чтобы прослушать это предложение">${esc(
                              formatArabic(l.ar_vocalized, this.harakat)
                            )}</span>`;
                          })
                          .join(' ')}
                      </div>
                      ${
                        this.showTranslation
                          ? `
                        <div class="reading-divider" aria-hidden="true"><span>${esc(t('les_tr_divider'))}</span></div>
                        <div class="reading-tr-prose">
                          ${g.lines
                            .map((l) => {
                              const isActive = this.activeLineId === l.id;
                              return `<span class="reading-tr-sentence ${isActive ? 'speaking' : ''}" data-line-id="${l.id}">${esc(l.ru)}</span>`;
                            })
                            .join(' ')}
                        </div>
                      `
                          : ''
                      }
                    </div>
                  `
                  }
                </article>
              `;
            }

            return `
              <div class="card" style="margin-bottom:16px">
                <div class="row" style="justify-content:space-between;margin-bottom:14px">
                  <div>
                    <h3 style="margin:0">${esc(g.title)}</h3>
                    ${g.titleAr ? `<div class="ar small muted">${esc(formatArabic(g.titleAr, this.harakat))}</div>` : ''}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId === g.id ? 'gold' : ''}" data-play-scene="${g.id}">
                    ${this.playingSectionId === g.id ? `${ICON_STOP} <span>${esc(t('les_stop'))}</span>` : `${ICON_PLAY} <span>${esc(t('les_play_all_dialog'))}</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${g.lines
                    .map((l) => {
                      const ch = l.character_id ? charMap.get(l.character_id) : undefined;
                      const speakerRu = ch?.name_ru || '';
                      const speakerAr = l.speaker_name_ar || ch?.name_ar || '';
                      const isActive = this.activeLineId === l.id;
                      return `
                        <div class="dlg-line slot-${l.speaker_slot} ${isActive ? 'speaking' : ''}" data-line-id="${l.id}">
                          <div class="dlg-avatar slot-${l.speaker_slot}">
                            <span class="ar">${esc((speakerAr || 'أ').slice(0, 1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${esc(speakerRu)}</span>
                              ${speakerAr ? `<span class="ar small muted">${esc(formatArabic(speakerAr, this.harakat))}</span>` : ''}
                            </div>
                            <div class="ar dlg-ar">${esc(formatArabic(l.ar_vocalized, this.harakat))}</div>
                            ${this.showTranslation ? `<div class="dlg-ru">${esc(l.ru)}</div>` : ''}
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `;
          })
          .join('')}
      `;

      body.querySelectorAll<HTMLElement>('[data-tr-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.readingTrMode = (btn.dataset.trMode as 'paragraph' | 'sentences') || 'paragraph';
          drawLines();
        });
      });

      body.querySelectorAll<HTMLElement>('[data-line-id]').forEach((el) => {
        el.addEventListener('click', () => {
          const id = Number(el.dataset.lineId);
          const line = bundle.lines.find((x) => x.id === id);
          if (!line) return;
          this.playingSectionId = null;
          this.activeLineId = line.id;
          drawLines();
          audioPlayer.speakArabic(line.ar_vocalized, line.voice, line.audio_url).then(() => {
            if (this.activeLineId === line.id) {
              this.activeLineId = null;
              drawLines();
            }
          });
        });
      });

      body.querySelectorAll<HTMLElement>('[data-play-scene]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const secId = Number(btn.dataset.playScene);
          if (this.playingSectionId === secId) {
            audioPlayer.stop();
            this.playingSectionId = null;
            this.activeLineId = null;
            drawLines();
            return;
          }
          const grp = groups.find((x) => x.id === secId);
          if (!grp) return;
          this.playingSectionId = secId;
          audioPlayer.playDialogSequence(grp.lines, (activeId) => {
            this.activeLineId = activeId;
            if (activeId === null) this.playingSectionId = null;
            drawLines();
          });
        });
      });
    };

    drawLines();
  }

  private renderVocabulary(
    body: HTMLElement,
    bundle: LessonBundle,
    studentId: string | null,
    opts?: LessonViewOptions
  ): void {
    const roots = [...new Set(bundle.words.map((w) => w.root).filter((r): r is string => Boolean(r)))];
    const filtered = this.rootFilter ? bundle.words.filter((w) => w.root === this.rootFilter) : bundle.words;
    const favSet = getLocalFavorites();
    const practicedSet = opts?.practicedWordIds ?? new Set<number>();
    const practicedCount = bundle.words.filter((w) => practicedSet.has(w.id)).length;

    const t = (k: Parameters<typeof uiText>[1]): string => uiText(settingsManager.prefs.lang, k);
    body.innerHTML = `
      ${
        bundle.words.length > 0 && opts?.onPracticeLessonWords
          ? `
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <b>${esc(t('les_vocab_practice_title'))}</b>
            <div class="small muted"><b>${practicedCount}</b> / <b>${bundle.words.length}</b> (≥ 70%)</div>
          </div>
          <button type="button" class="btn sm" id="lesson-practice-words">${esc(t('les_vocab_practice_btn'))}</button>
        </div>
      `
          : ''
      }
      ${
        roots.length
          ? `
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">${esc(t('les_roots_nav'))}</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter === null ? 'active' : ''}" data-root="">${esc(t('srs_filter_all'))} (${bundle.words.length})</button>
            ${roots
              .map(
                (r) =>
                  `<button type="button" class="seg-btn ${this.rootFilter === r ? 'active' : ''}" data-root="${esc(r)}"><span class="ar">${esc(
                    r
                  )}</span></button>`
              )
              .join('')}
          </div>
        </div>
      `
          : ''
      }

      <div class="vocab-grid">
        ${filtered
          .map(
            (w) => `
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${w.part_of_speech ? `<span class="badge">${esc(posLabel(w.part_of_speech))}</span>` : ''}
                ${w.gender ? `<span class="badge">${esc(uiText(settingsManager.prefs.lang, w.gender === 'm' ? 'les_gender_m' : 'les_gender_f'))}</span>` : ''}
                ${practicedSet.has(w.id) ? `<span class="badge ok">${esc(t('les_in_practice'))}</span>` : ''}
              </div>
              <div class="row" style="gap:6px">
                <button
                  type="button"
                  class="icon-btn ${favSet.has(w.id) ? 'fav-active' : ''}"
                  title="${favSet.has(w.id) ? 'Убрать из избранного' : 'В избранное'}"
                  data-fav-word="${w.id}"
                >${favSet.has(w.id) ? '★' : '☆'}</button>
                <button type="button" class="icon-btn" title="Прослушать слово" data-speak-word="${w.id}">
                  ${ICON_VOLUME}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${esc(formatArabic(w.ar_vocalized, this.harakat))}</div>
            ${w.transcription ? `<div class="small muted">[${esc(formatTranscription(w.transcription, settingsManager.prefs.lang))}]</div>` : ''}
            ${this.showTranslation ? `<div class="vocab-ru">${esc(w.ru)}</div>` : ''}

            <div class="vocab-meta">
              ${
                w.plural_ar
                  ? `<div><span class="muted">${esc(t('srs_plural'))}:</span> <span class="ar" style="font-size:18px">${esc(
                      formatArabic(w.plural_ar, this.harakat)
                    )}</span></div>`
                  : ''
              }
              ${
                w.root
                  ? `<div><span class="muted">${esc(t('srs_root'))}:</span> <button type="button" class="link-chip ar" data-root="${esc(
                      w.root
                    )}">${esc(w.root)}</button></div>`
                  : ''
              }
            </div>

            ${w.grammar_notes ? `<p class="small muted" style="margin:8px 0 0" dir="ltr">${this.renderMixedArabic(w.grammar_notes)}</p>` : ''}

            ${
              w.examples.length
                ? `
              <div class="vocab-examples">
                ${w.examples
                  .map(
                    (ex) => `
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${esc(ex.ar_vocalized)}" data-speak-we-url="${esc(ex.audio_url || '')}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${esc(formatArabic(ex.ar_vocalized, this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${ICON_VOLUME}</span>
                    </div>
                    ${this.showTranslation ? `<div class="small muted">${esc(ex.ru)}</div>` : ''}
                  </div>
                `
                  )
                  .join('')}
              </div>
            `
                : ''
            }
          </article>
        `
          )
          .join('')}
      </div>
    `;

    body.querySelector('#lesson-practice-words')?.addEventListener('click', () => {
      opts?.onPracticeLessonWords?.();
    });

    body.querySelectorAll<HTMLElement>('[data-root]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.root || '';
        this.rootFilter = val ? val : null;
        this.renderVocabulary(body, bundle, studentId, opts);
      });
    });

    body.querySelectorAll<HTMLElement>('[data-fav-word]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const wid = Number(btn.dataset.favWord);
        const next = await toggleFavoriteWord(studentId, wid, favSet.has(wid));
        if (next) favSet.add(wid);
        else favSet.delete(wid);
        btn.textContent = next ? '★' : '☆';
        btn.classList.toggle('fav-active', next);
      });
    });

    body.querySelectorAll<HTMLElement>('[data-speak-word]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.speakWord);
        const w = bundle.words.find((x) => x.id === id);
        if (w) audioPlayer.speakArabic(w.ar_vocalized, 'm', w.audio_url);
      });
    });

    body.querySelectorAll<HTMLElement>('[data-speak-we]').forEach((el) => {
      el.addEventListener('click', () => {
        const txt = el.dataset.speakWe || '';
        const url = el.dataset.speakWeUrl || null;
        audioPlayer.speakArabic(txt, 'm', url);
      });
    });
  }

  private renderGrammar(body: HTMLElement, bundle: LessonBundle): void {
    if (!bundle.grammar.length) {
      body.innerHTML = `<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>`;
      return;
    }

    body.innerHTML = bundle.grammar
      .map(
        (gb) => `
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${esc(gb.title)}</h2>
        ${gb.title_ar ? `<div class="ar muted" style="font-size:20px;margin-bottom:10px">${esc(gb.title_ar)}</div>` : ''}
        <div class="gram-prose">${renderMarkdownLite(gb.explanation_md)}</div>

        ${(gb.tables_json || [])
          .map(
            (tbl) => `
          <div class="table-wrap" style="margin-top:16px">
            ${tbl.caption ? `<div class="small muted" style="font-weight:700;margin-bottom:6px">${esc(tbl.caption)}</div>` : ''}
            <table class="gram-table">
              <thead>
                <tr>${tbl.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${tbl.rows
                  .map(
                    (row) =>
                      `<tr>${row
                        .map((cell) => {
                          const hasAr = /[\u0600-\u06FF]/.test(cell);
                          const hasLtr = /[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(cell);
                          if (hasAr && !hasLtr) {
                            return `<td class="ar" dir="rtl" style="font-size:20px">${esc(formatArabic(cell, this.harakat))}</td>`;
                          }
                          if (hasAr) {
                            return `<td dir="ltr">${this.renderMixedArabic(cell)}</td>`;
                          }
                          return `<td>${esc(cell)}</td>`;
                        })
                        .join('')}</tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        `
          )
          .join('')}

        ${
          (gb.comparisons_json || []).length
            ? `
          <h3 style="margin:18px 0 8px">${esc(uiText(settingsManager.prefs.lang, 'les_gram_compare'))}</h3>
          <div class="list-stack">
            ${gb.comparisons_json
              .map(
                (cmp) => `
              <div class="compare-box">
                <div class="compare-pair">
                  ${this.renderCompareSide(cmp.left)}
                  <div style="font-weight:800;color:var(--brand)">↔</div>
                  ${this.renderCompareSide(cmp.right)}
                </div>
                <div class="small muted" style="margin-top:6px" dir="ltr">${this.renderMixedArabic(cmp.note)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }

        ${
          (gb.examples_json || []).length
            ? `
          <h3 style="margin:18px 0 8px">${esc(uiText(settingsManager.prefs.lang, 'les_gram_examples'))}</h3>
          <div class="list-stack">
            ${gb.examples_json
              .map(
                (ex) => `
              <div class="gram-example" data-speak-gram="${esc(ex.ar)}" data-speak-gram-url="${esc(ex.audio_url || '')}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${esc(formatArabic(ex.ar, this.harakat))}</div>
                  <span class="muted">${ICON_VOLUME}</span>
                </div>
                <div class="muted small">${esc(ex.ru)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }
      </section>
    `
      )
      .join('');

    body.querySelectorAll<HTMLElement>('[data-speak-gram]').forEach((el) => {
      el.addEventListener('click', () => {
        audioPlayer.speakArabic(el.dataset.speakGram || '', 'm', el.dataset.speakGramUrl || null);
      });
    });
  }

  private renderExercisesWithListening(
    body: HTMLElement,
    regularEx: LessonBundle['exercises'],
    listeningEx: LessonBundle['exercises'],
    opts: LessonViewOptions
  ): void {
    const drawEx = (): void => {
      stopActiveListeningAudio();
      audioPlayer.stop();
      const lg = settingsManager.prefs.lang;
      const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
      const lcItem = listeningEx[0];
      const payload = parseListeningPayload(lcItem);
      const prog = payload ? getListeningProgressMap()[payload.code] : undefined;

      body.innerHTML = `
        <div class="lc-lesson-subnav">
          <button type="button" class="seg-btn ${this.exercisesSubMode === 'regular' ? 'active' : ''}" data-ex-sub="regular">
            ${esc(t('les_tab_exercises'))} (${regularEx.length})
          </button>
          <button type="button" class="seg-btn ${this.exercisesSubMode === 'listening' ? 'active' : ''}" data-ex-sub="listening">
            🎧 ${esc(t('lc_lesson_tab'))}${prog ? ` · ✓ ${prog.bestCorrect}/${prog.total}` : ''}
          </button>
        </div>
        <div id="lesson-ex-sub-slot" style="margin-top:14px"></div>
      `;

      body.querySelectorAll<HTMLElement>('[data-ex-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = btn.dataset.exSub === 'listening' ? 'listening' : 'regular';
          if (next !== this.exercisesSubMode) {
            this.exercisesSubMode = next;
            drawEx();
          }
        });
      });

      const slot = body.querySelector<HTMLElement>('#lesson-ex-sub-slot');
      if (!slot) return;

      if (this.exercisesSubMode === 'listening') {
        new ListeningComprehensionCard().mount(slot, {
          exercise: lcItem,
          harakatMode: this.harakat,
          studentId: opts.studentId,
          onProfileUpdated: opts.onProgressUpdated,
          onChecked: () => {
            const btn = body.querySelector<HTMLElement>('[data-ex-sub="listening"]');
            const updated = payload ? getListeningProgressMap()[payload.code] : undefined;
            if (btn && updated) {
              btn.textContent = `🎧 ${t('lc_lesson_tab')} · ✓ ${updated.bestCorrect}/${updated.total}`;
            }
          }
        });
      } else {
        new ExerciseRunner().mount(slot, {
          exercises: regularEx,
          harakatMode: this.harakat,
          finalCheckMode: false
        });
      }
    };

    drawEx();
  }

  private renderFinalCheck(body: HTMLElement, opts: LessonViewOptions): void {
    const lg = settingsManager.prefs.lang;
    const t = (k: Parameters<typeof uiText>[1]): string => uiText(lg, k);
    let initialPool = buildFinalCheckExercises(opts.bundle, lg);
    body.innerHTML = `
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">${esc(t('les_final_title'))}</h3>
        <p class="small muted" style="margin:0 0 6px">${esc(t('les_final_desc'))}</p>
        <p class="small muted" style="margin:0 0 12px">
          ≥ <b>${LESSON_PASS_PCT}%</b> (≥ <b>90%</b> — ${esc(t('study_golden'))})
        </p>
        <button type="button" class="btn gold" id="start-final-check">${esc(t('les_final_start'))} (${initialPool.length})</button>
      </div>
      <div id="final-runner-slot"></div>
    `;

    const launchRun = (useInitial: boolean) => {
      const slot = body.querySelector<HTMLElement>('#final-runner-slot');
      if (!slot) return;
      const runPool = useInitial ? initialPool : buildFinalCheckExercises(opts.bundle, settingsManager.prefs.lang);
      initialPool = runPool;
      new ExerciseRunner().mount(slot, {
        exercises: runPool,
        harakatMode: this.harakat,
        finalCheckMode: true,
        onRestart: () => launchRun(false),
        onComplete: async (scorePct, mistakes) => {
          await saveLessonCheckResult(
            opts.studentId,
            opts.bundle.lesson.id,
            scorePct,
            mistakes.map((m) => ({ prompt: m.prompt, yours: m.yours, expected: m.expected }))
          );
          await opts.onProgressUpdated();

          const passed = scorePct >= LESSON_PASS_PCT;
          const lg = settingsManager.prefs.lang;
          const gateBanner = document.createElement('div');
          gateBanner.className = 'card';
          gateBanner.style.marginBottom = '14px';
          gateBanner.style.borderColor = passed ? 'var(--ok)' : 'var(--danger)';
          gateBanner.innerHTML = `
            <span class="badge ${passed ? 'ok' : 'danger-badge'}">
              ${esc(
                (passed ? uiText(lg, 'les_passed_badge') : uiText(lg, 'les_failed_badge'))
                  .replace('{pct}', String(scorePct))
                  .replace('{need}', String(LESSON_PASS_PCT))
              )}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${esc(
                (passed ? uiText(lg, 'les_passed_desc') : uiText(lg, 'les_failed_desc')).replace(
                  '{need}',
                  String(LESSON_PASS_PCT)
                )
              )}
            </p>
            <div class="row" style="gap:8px">
              ${
                opts.bundle.words.length > 0 && opts.onPracticeLessonWords
                  ? `<button type="button" class="btn sm" id="final-practice-words">${esc(uiText(lg, 'les_practice_words_btn'))}</button>`
                  : ''
              }
              <button type="button" class="btn outline sm" id="final-back-module">${esc(uiText(lg, 'les_back_module_btn'))}</button>
            </div>
          `;
          slot.prepend(gateBanner);
          gateBanner.querySelector('#final-practice-words')?.addEventListener('click', () => {
            opts.onPracticeLessonWords?.();
          });
          gateBanner.querySelector('#final-back-module')?.addEventListener('click', () => {
            audioPlayer.stop();
            opts.onBack();
          });
        }
      });
    };

    let startedOnce = false;
    body.querySelector('#start-final-check')?.addEventListener('click', () => {
      launchRun(!startedOnce);
      startedOnce = true;
    });
  }

  private renderMixedArabic(text: string): string {
    const arRun = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;
    let out = '';
    let last = 0;
    for (const m of text.matchAll(arRun)) {
      const idx = m.index ?? 0;
      if (idx > last) out += esc(text.slice(last, idx));
      out += `<span class="ar-inline" dir="rtl">${esc(formatArabic(m[0], this.harakat))}</span>`;
      last = idx + m[0].length;
    }
    if (last < text.length) out += esc(text.slice(last));
    return out;
  }

  private renderCompareSide(text: string): string {
    const hasAr = /[\u0600-\u06FF]/.test(text);
    const hasLtr = /[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(text);
    if (hasAr && !hasLtr) {
      return `<div class="ar" dir="rtl" style="font-size:20px">${esc(formatArabic(text, this.harakat))}</div>`;
    }
    if (hasAr) {
      return `<div dir="ltr" style="font-size:15px;line-height:1.5">${this.renderMixedArabic(text)}</div>`;
    }
    return `<div style="font-size:15px">${esc(text)}</div>`;
  }
}
