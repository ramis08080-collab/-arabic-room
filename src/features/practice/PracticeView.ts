import type { CurriculumOverview } from '../../core/api';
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
import { PracticeFlashcardsView } from './PracticeFlashcardsView';

export type PracticeSubTab = 'words' | 'skills' | 'cards';

const practiceFlashcardsView = new PracticeFlashcardsView();

export interface PracticeViewOptions {
  subTab: PracticeSubTab;
  activeSkill: SkillType | null;
  skillExercises: Exercise[];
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
  const lg = settingsManager.prefs.lang;
  const t = (k: UiKey): string => uiText(lg, k);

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
      unlockedWordIds: opts.unlockedWordIds ?? null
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
