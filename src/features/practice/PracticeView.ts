import type { CurriculumOverview } from '../../core/api';
import { formatArabic } from '../../core/arabic';
import { audioPlayer } from '../../core/audio';
import { uiText, type UiKey } from '../../core/i18n';
import type { Exercise, HarakatMode, Profile, SkillType } from '../../domain/types';
import { ExerciseRunner } from '../../engine/ExerciseRunner';
import { esc } from '../../ui/helpers';
import {
  ICON_SKILL_GRAMMAR,
  ICON_SKILL_LISTEN,
  ICON_SKILL_READ,
  ICON_SKILL_SPEAK,
  ICON_SKILL_WRITE
} from '../../ui/navIcons';
import { settingsManager } from '../settings/SettingsManager';
import { WordsSrsView } from '../srs/WordsSrsView';
import {
  getListeningProgressMap,
  getLocalizedListeningTitle,
  ListeningComprehensionCard,
  parseListeningPayload,
  stopActiveListeningAudio,
  syncListeningProgressFromServer
} from '../study/ListeningComprehensionCard';
import { PracticeFlashcardsView } from './PracticeFlashcardsView';

export type PracticeSubTab = 'words' | 'skills' | 'cards';

const practiceFlashcardsView = new PracticeFlashcardsView();

export interface PracticeViewOptions {
  subTab: PracticeSubTab;
  activeSkill: SkillType | null;
  skillExercises: Exercise[];
  listeningCompExercises: Exercise[];
  studentId: string | null;
  profile: Profile | null;
  overview: CurriculumOverview | null;
  harakatMode: HarakatMode;
  unlockedWordIds?: Set<number> | null;
  unlockedLessonsCount?: number;
  totalLessonsCount?: number;
  wordsSrsView: WordsSrsView;
  onChangeSubTab: (sub: PracticeSubTab) => void;
  onStartSkill: (skill: SkillType) => void;
  onClearActiveSkill: () => void;
  onRequireSignIn: () => void;
  onProfileUpdated: () => Promise<void> | void;
}

const SKILLS_CATALOG: Array<{ key: SkillType; icon: string; titleKey: UiKey; descKey: UiKey }> = [
  { key: 'listening', icon: ICON_SKILL_LISTEN, titleKey: 'skill_listening', descKey: 'skill_listening_desc' },
  { key: 'speaking', icon: ICON_SKILL_SPEAK, titleKey: 'skill_speaking', descKey: 'skill_speaking_desc' },
  { key: 'reading', icon: ICON_SKILL_READ, titleKey: 'skill_reading', descKey: 'skill_reading_desc' },
  { key: 'writing', icon: ICON_SKILL_WRITE, titleKey: 'skill_writing', descKey: 'skill_writing_desc' },
  { key: 'grammar_vocab', icon: ICON_SKILL_GRAMMAR, titleKey: 'skill_grammar', descKey: 'skill_grammar_desc' }
];

export function mountPracticeView(slot: HTMLElement, opts: PracticeViewOptions): void {
  stopActiveListeningAudio();
  const lg = settingsManager.prefs.lang;
  const t = (k: UiKey): string => uiText(lg, k);

  // Специальный экран навыка «Аудирование» с разделом «فَهْمُ الْمَسْمُوعِ» по открытым главам
  if (opts.subTab === 'skills' && opts.activeSkill === 'listening' && opts.listeningCompExercises.length > 0) {
    renderListeningSkillHub(slot, opts);
    return;
  }

  // Если запущена активная тренировка одного из 5 навыков
  if (opts.subTab === 'skills' && opts.activeSkill) {
    const info = SKILLS_CATALOG.find((s) => s.key === opts.activeSkill);
    slot.innerHTML = `
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${esc(t('prac_back_all'))}</button>
        <span class="badge ok">${esc(info ? t(info.titleKey) : '')}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `;

    slot.querySelector('#practice-skill-back')?.addEventListener('click', opts.onClearActiveSkill);
    const runnerBox = slot.querySelector<HTMLElement>('#practice-skill-runner');
    if (runnerBox) {
      new ExerciseRunner().mount(runnerBox, {
        exercises: opts.skillExercises,
        harakatMode: opts.harakatMode,
        finalCheckMode: false
      });
    }
    return;
  }

  slot.innerHTML = `
    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">${esc(t('prac_title'))}</h1>
        <p class="small muted" style="margin:0">
          ${esc(t('prac_sub'))}
        </p>
      </div>
    </div>

    <div class="practice-subnav" role="tablist">
      <button
        type="button"
        role="tab"
        aria-selected="${opts.subTab === 'words'}"
        class="practice-subbtn ${opts.subTab === 'words' ? 'active' : ''}"
        data-practice-sub="words"
      >
        ${esc(t('prac_sub_words'))}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${opts.subTab === 'skills'}"
        class="practice-subbtn ${opts.subTab === 'skills' ? 'active' : ''}"
        data-practice-sub="skills"
      >
        ${esc(t('prac_sub_skills'))}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${opts.subTab === 'cards'}"
        class="practice-subbtn ${opts.subTab === 'cards' ? 'active' : ''}"
        data-practice-sub="cards"
      >
        ${esc(t('prac_sub_cards'))}
      </button>
    </div>

    <div id="practice-sub-slot"></div>
  `;

  slot.querySelectorAll<HTMLElement>('[data-practice-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = (btn.dataset.practiceSub as PracticeSubTab) || 'words';
      opts.onChangeSubTab(next);
    });
  });

  const subSlot = slot.querySelector<HTMLElement>('#practice-sub-slot');
  if (!subSlot) return;

  if (opts.subTab === 'words') {
    opts.wordsSrsView.mount(subSlot, {
      studentId: opts.studentId,
      profile: opts.profile,
      harakatMode: opts.harakatMode,
      unlockedWordIds: opts.unlockedWordIds ?? null,
      onRequireSignIn: opts.onRequireSignIn,
      onProfileUpdated: opts.onProfileUpdated
    });
    return;
  }

  if (opts.subTab === 'cards') {
    practiceFlashcardsView.mount(subSlot, {
      studentId: opts.studentId,
      profile: opts.profile,
      overview: opts.overview,
      harakatMode: opts.harakatMode,
      unlockedWordIds: opts.unlockedWordIds ?? null,
      onProfileUpdated: opts.onProfileUpdated
    });
    return;
  }

  subSlot.innerHTML = `
    <div class="grid" style="margin-top:0">
      ${SKILLS_CATALOG.map(
        (s) => `
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${s.icon}</div>
          <h3>${esc(t(s.titleKey))}</h3>
          <p class="small muted" style="margin:6px 0 14px">${esc(t(s.descKey))}</p>
          <button type="button" class="btn outline sm" data-start-skill="${s.key}">${esc(t('prac_start_ex'))}</button>
        </article>
      `
      ).join('')}
    </div>
  `;

  subSlot.querySelectorAll<HTMLElement>('[data-start-skill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      opts.onStartSkill(btn.dataset.startSkill as SkillType);
    });
  });
}

function renderListeningSkillHub(slot: HTMLElement, opts: PracticeViewOptions): void {
  let mode: 'hub' | 'comp' | 'drill' = 'hub';
  let activeComp: Exercise | null = null;

  const chapterTitleByLessonId = new Map<number, string>();
  if (opts.overview) {
    const chMap = new Map(opts.overview.chapters.map((c) => [c.id, c.title]));
    for (const les of opts.overview.lessons) {
      const chTitle = chMap.get(les.chapter_id);
      if (chTitle) chapterTitleByLessonId.set(les.id, chTitle);
    }
  }

  const draw = (): void => {
    stopActiveListeningAudio();
    audioPlayer.stop();
    const lg = settingsManager.prefs.lang;
    const t = (k: UiKey): string => uiText(lg, k);

    if (mode === 'comp' && activeComp) {
      slot.innerHTML = `
        <div class="row" style="justify-content:space-between;margin-bottom:14px">
          <button type="button" class="btn outline sm" id="lc-hub-back">${esc(t('lc_back_list'))}</button>
          <span class="badge ok">🎧 ${esc(t('lc_badge'))}</span>
        </div>
        <div id="lc-hub-runner"></div>
      `;
      slot.querySelector('#lc-hub-back')?.addEventListener('click', () => {
        mode = 'hub';
        activeComp = null;
        draw();
      });
      const box = slot.querySelector<HTMLElement>('#lc-hub-runner');
      if (box) {
        new ListeningComprehensionCard().mount(box, {
          exercise: activeComp,
          harakatMode: opts.harakatMode,
          studentId: opts.studentId,
          onProfileUpdated: opts.onProfileUpdated
        });
      }
      return;
    }

    if (mode === 'drill') {
      slot.innerHTML = `
        <div class="row" style="justify-content:space-between;margin-bottom:14px">
          <button type="button" class="btn outline sm" id="lc-hub-back">${esc(t('lc_back_list'))}</button>
          <span class="badge ok">${esc(t('skill_listening'))}</span>
        </div>
        <div id="lc-hub-runner"></div>
      `;
      slot.querySelector('#lc-hub-back')?.addEventListener('click', () => {
        mode = 'hub';
        draw();
      });
      const box = slot.querySelector<HTMLElement>('#lc-hub-runner');
      if (box) {
        new ExerciseRunner().mount(box, {
          exercises: opts.skillExercises,
          harakatMode: opts.harakatMode,
          finalCheckMode: false
        });
      }
      return;
    }

    const progMap = getListeningProgressMap();
    slot.innerHTML = `
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${esc(t('prac_back_all'))}</button>
        <span class="badge ok">${esc(t('skill_listening'))}</span>
      </div>

      <div class="section-page-head" style="margin-bottom:12px">
        <div>
          <h2 style="margin:0 0 4px;font-size:21px">🎧 ${esc(t('lc_practice_title'))}</h2>
          <p class="small muted" style="margin:0">${esc(t('lc_practice_sub'))}</p>
        </div>
      </div>

      <div class="grid" style="margin-top:0">
        ${opts.listeningCompExercises
          .map((ex, idx) => {
            const p = parseListeningPayload(ex);
            if (!p) return '';
            const prog = progMap[p.code];
            const chTitle = ex.lesson_id ? chapterTitleByLessonId.get(ex.lesson_id) : undefined;
            const titleLoc = getLocalizedListeningTitle(p, lg);
            return `
              <article class="card lc-hub-card">
                <div class="row" style="justify-content:space-between;gap:6px;margin-bottom:8px;flex-wrap:wrap">
                  <span class="badge">${esc(p.mode === 'dialog' ? t('lc_mode_dialog') : t('lc_mode_monolog'))}</span>
                  ${
                    prog
                      ? `<span class="badge ok">✓ ${esc(t('lc_status_done').replace('{c}', String(prog.bestCorrect)).replace('{t}', String(prog.total)))}</span>`
                      : `<span class="badge warn">${esc(t('lc_status_new'))}</span>`
                  }
                </div>
                ${chTitle ? `<div class="small muted" style="margin-bottom:4px">${esc(chTitle)}</div>` : ''}
                <div class="ar" dir="rtl" style="font-size:22px;color:var(--brand);margin-bottom:4px">${esc(
                  formatArabic(p.title_ar, opts.harakatMode)
                )}</div>
                <div style="font-weight:700;margin-bottom:14px">${esc(titleLoc)}</div>
                <button type="button" class="btn outline sm" data-open-lc="${idx}">${esc(t('lc_open_btn'))}</button>
              </article>
            `;
          })
          .join('')}
      </div>

      ${
        opts.skillExercises.length > 0
          ? `
        <div class="card" style="margin-top:18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
          <div>
            <h3 style="margin:0 0 4px">🎯 ${esc(t('lc_short_drill_title'))}</h3>
            <p class="small muted" style="margin:0">${esc(t('lc_short_drill_sub'))}</p>
          </div>
          <button type="button" class="btn sm" id="lc-start-short-drill">
            ${esc(t('lc_short_drill_btn').replace('{n}', String(opts.skillExercises.length)))}
          </button>
        </div>
      `
          : ''
      }
    `;

    slot.querySelector('#practice-skill-back')?.addEventListener('click', () => {
      stopActiveListeningAudio();
      opts.onClearActiveSkill();
    });

    slot.querySelectorAll<HTMLElement>('[data-open-lc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.openLc);
        const picked = opts.listeningCompExercises[idx];
        if (!picked) return;
        activeComp = picked;
        mode = 'comp';
        draw();
      });
    });

    slot.querySelector('#lc-start-short-drill')?.addEventListener('click', () => {
      mode = 'drill';
      draw();
    });
  };

  draw();
  if (opts.studentId) {
    void syncListeningProgressFromServer(opts.studentId).then(() => {
      if (mode === 'hub' && slot.isConnected) draw();
    });
  }
}
