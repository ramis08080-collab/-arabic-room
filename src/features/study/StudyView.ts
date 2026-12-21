import { getLocalLessonProgressMap, type CurriculumOverview } from '../../core/api';
import { toArabicDigits } from '../../core/arabic';
import type { Lesson, Profile } from '../../domain/types';
import { esc } from '../../ui/helpers';

export interface StudyViewOptions {
  overview: CurriculumOverview | null;
  profile: Profile | null;
  selectedLevelId: number | null;
  activeModuleId: number | null;
  flash: string | null;
  onSelectLevel: (levelId: number) => void;
  onSelectModule: (moduleId: number | null) => void;
  onOpenLesson: (lesson: Lesson) => void;
}

export function renderStudyView(slot: HTMLElement, opts: StudyViewOptions): void {
  const ov = opts.overview;
  const lessons = ov?.lessons ?? [];
  const chapters = ov?.chapters ?? [];
  const modules = ov?.modules ?? [];
  const levels = ov?.levels ?? [];
  const progressMap = getLocalLessonProgressMap();

  let currentLevelId = opts.selectedLevelId;
  if (currentLevelId === null || !levels.some((lv) => lv.id === currentLevelId)) {
    const profileLv = opts.profile?.current_level_id
      ? levels.find((lv) => lv.id === opts.profile?.current_level_id)
      : undefined;
    const lv1 = levels.find((lv) => lv.number === 1 && modules.some((m) => m.level_id === lv.id));
    const firstWithMods = levels.find((lv) => modules.some((m) => m.level_id === lv.id));
    currentLevelId = (profileLv ?? lv1 ?? firstWithMods ?? levels[0])?.id ?? null;
  }

  // Экран выбранного модуля (Главы и уроки)
  const activeMod = opts.activeModuleId !== null ? modules.find((m) => m.id === opts.activeModuleId) : undefined;
  if (activeMod) {
    const parentLv = levels.find((lv) => lv.id === activeMod.level_id);
    const modChaps = chapters.filter((c) => c.module_id === activeMod.id);
    const modLessons = modChaps.flatMap((ch) => lessons.filter((l) => l.chapter_id === ch.id));
    const doneCount = modLessons.filter((l) => Boolean(progressMap[l.id])).length;
    const pct = modLessons.length > 0 ? Math.round((doneCount / modLessons.length) * 100) : 0;
    const objectives = Array.isArray(activeMod.objectives) ? activeMod.objectives : [];

    slot.innerHTML = `
      ${opts.flash ? `<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${esc(opts.flash)}</div>` : ''}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">← Все модули</button>
        <div class="row" style="gap:8px">
          ${parentLv ? `<span class="badge">${esc(parentLv.code)} · ${esc(parentLv.title)}</span>` : ''}
          <span class="badge ok">Пройдено: ${doneCount} из ${modLessons.length} (${pct}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${esc(activeMod.title)}</h1>
        ${activeMod.title_ar ? `<div class="ar" style="font-size:24px;color:var(--brand)">${esc(activeMod.title_ar)}</div>` : ''}
        ${activeMod.description ? `<p class="small muted" style="margin:8px 0 0">${esc(activeMod.description)}</p>` : ''}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${pct}%"></div>
        </div>
        ${
          objectives.length > 0
            ? `
          <details class="mod-objectives">
            <summary class="small">Цели обучения модуля (${objectives.length})</summary>
            <ul>
              ${objectives.map((obj) => `<li class="small muted">${esc(String(obj))}</li>`).join('')}
            </ul>
          </details>
        `
            : ''
        }
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${modChaps
          .map((ch) => {
            const chLessons = lessons.filter((l) => l.chapter_id === ch.id);
            const chDone = chLessons.filter((l) => Boolean(progressMap[l.id])).length;
            return `
              <section class="card chapter-group-card">
                <div class="chapter-group-head">
                  <div>
                    <div class="chapter-group-title">${esc(ch.title)}</div>
                    ${ch.theme ? `<div class="small muted">${esc(ch.theme)}</div>` : ''}
                  </div>
                  <span class="badge ${chDone === chLessons.length && chLessons.length > 0 ? 'ok' : ''}">
                    ${chDone}/${chLessons.length} ур.
                  </span>
                </div>

                <div class="list-stack" style="margin-top:10px">
                  ${chLessons
                    .map((les) => {
                      const pr = progressMap[les.id];
                      const typeBadge =
                        les.lesson_type === 'alphabet'
                          ? 'Пропись'
                          : les.lesson_type === 'reading'
                            ? 'Текст'
                            : 'Диалог';
                      return `
                        <button type="button" class="lesson-row-btn" data-study-lesson="${les.id}">
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${typeBadge}</span>
                              <span class="small muted">~${les.estimated_min} мин</span>
                              ${
                                pr
                                  ? pr.golden
                                    ? `<span class="badge ok">Золотой · ${pr.best_score}%</span>`
                                    : `<span class="badge">${pr.best_score}%</span>`
                                  : ''
                              }
                            </div>
                            <div class="lesson-row-title">${esc(les.title)}</div>
                            ${les.title_ar ? `<div class="ar small muted lesson-row-ar">${esc(les.title_ar)}</div>` : ''}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">→</span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </section>
            `;
          })
          .join('')}
      </div>
    `;

    slot.querySelector('#study-back-to-modules')?.addEventListener('click', () => {
      opts.onSelectModule(null);
      window.scrollTo(0, 0);
    });

    slot.querySelectorAll<HTMLElement>('[data-study-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.studyLesson);
        const found = lessons.find((l) => l.id === id);
        if (found) opts.onOpenLesson(found);
      });
    });
    return;
  }

  // Экран выбора уровня L0–L8 и карточек модулей
  const activeLevel = levels.find((lv) => lv.id === currentLevelId) ?? levels[0];
  const lvMods = activeLevel ? modules.filter((m) => m.level_id === activeLevel.id) : [];
  const lvLessons = lvMods.flatMap((m) =>
    chapters.filter((c) => c.module_id === m.id).flatMap((c) => lessons.filter((l) => l.chapter_id === c.id))
  );

  slot.innerHTML = `
    ${opts.flash ? `<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${esc(opts.flash)}</div>` : ''}

    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">Обучение и учебная программа</h1>
        <p class="small muted" style="margin:0">Выберите уровень обучения и откройте нужный модуль для прохождения уроков.</p>
      </div>
    </div>

    <div class="level-switcher-wrap" style="margin-top:12px">
      <div class="level-pills" role="tablist" aria-label="Уровни программы">
        ${levels
          .map((lv) => {
            const mCount = modules.filter((m) => m.level_id === lv.id).length;
            const isSelected = activeLevel?.id === lv.id;
            const isReady = lv.status === 'published' && mCount > 0;
            return `
              <button
                type="button"
                role="tab"
                aria-selected="${isSelected}"
                class="level-pill ${isSelected ? 'active' : ''} ${isReady ? '' : 'soon'}"
                data-study-level="${lv.id}"
              >
                <span class="level-pill-code">${esc(lv.code)}</span>
                <span class="level-pill-name">${esc(lv.title.replace(/^Уровень\s*\d+\s*·\s*/i, ''))}</span>
                ${isReady ? `<span class="level-pill-cnt">${mCount} мод.</span>` : `<span class="level-pill-cnt">Скоро</span>`}
              </button>
            `;
          })
          .join('')}
      </div>
    </div>

    ${
      activeLevel
        ? `
      <div class="active-level-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ${activeLevel.status === 'published' && lvMods.length > 0 ? 'ok' : ''}">
              ${activeLevel.cefr_hint ? esc(activeLevel.cefr_hint) + ' · ' : ''}${
                activeLevel.status === 'published' && lvMods.length > 0 ? `${lvLessons.length} уроков в программе` : 'В разработке'
              }
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${toArabicDigits(activeLevel.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${esc(activeLevel.title)}</h2>
          ${activeLevel.description ? `<p class="small muted" style="margin:4px 0 0">${esc(activeLevel.description)}</p>` : ''}
        </div>
      </div>

      ${
        lvMods.length > 0
          ? `
        <div class="modules-grid">
          ${lvMods
            .map((mod) => {
              const modChaps = chapters.filter((c) => c.module_id === mod.id);
              const modLessons = modChaps.flatMap((ch) => lessons.filter((l) => l.chapter_id === ch.id));
              const doneCount = modLessons.filter((l) => Boolean(progressMap[l.id])).length;
              const goldenCount = modLessons.filter((l) => Boolean(progressMap[l.id]?.golden)).length;
              const pct = modLessons.length > 0 ? Math.round((doneCount / modLessons.length) * 100) : 0;
              return `
                <button type="button" class="card module-card" data-study-module="${mod.id}">
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${modChaps.length} гл. · ${modLessons.length} ур.</span>
                    ${
                      goldenCount > 0
                        ? `<span class="badge ok">Золотых: ${goldenCount}</span>`
                        : doneCount > 0
                          ? `<span class="badge ok">${pct}%</span>`
                          : `<span class="small muted">Модуль ${mod.number}</span>`
                    }
                  </div>
                  <div class="module-card-title">${esc(mod.title)}</div>
                  ${mod.title_ar ? `<div class="ar module-card-ar">${esc(mod.title_ar)}</div>` : ''}
                  ${mod.description ? `<p class="small muted module-card-desc">${esc(mod.description)}</p>` : ''}

                  <div class="module-card-footer">
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${pct}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">Пройдено: <b>${doneCount}</b> из ${modLessons.length}</span>
                      <span class="module-card-cta">Открыть уроки →</span>
                    </div>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      `
          : `
        <div class="card" style="margin-top:12px">
          <p class="muted" style="margin:0">
            Модули для <b>${esc(activeLevel.title)}</b> готовятся к публикации по утверждённой методической программе. Выберите уровни <b>L0</b> или <b>L1</b> выше.
          </p>
        </div>
      `
      }
    `
        : ''
    }
  `;

  slot.querySelectorAll<HTMLElement>('[data-study-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      opts.onSelectLevel(Number(btn.dataset.studyLevel));
    });
  });

  slot.querySelectorAll<HTMLElement>('[data-study-module]').forEach((btn) => {
    btn.addEventListener('click', () => {
      opts.onSelectModule(Number(btn.dataset.studyModule));
      window.scrollTo(0, 0);
    });
  });
}
