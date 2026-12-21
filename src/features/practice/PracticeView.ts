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
import { WordsSrsView } from '../srs/WordsSrsView';

export type PracticeSubTab = 'words' | 'skills';

export interface PracticeViewOptions {
  subTab: PracticeSubTab;
  activeSkill: SkillType | null;
  skillExercises: Exercise[];
  studentId: string | null;
  profile: Profile | null;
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

const SKILLS_CATALOG: Array<{ key: SkillType; icon: string; title: string; desc: string }> = [
  {
    key: 'listening',
    icon: ICON_SKILL_LISTEN,
    title: 'Аудирование',
    desc: 'Восприятие живой арабской речи, диалогов, связных текстов и аудиодиктантов на слух.'
  },
  {
    key: 'speaking',
    icon: ICON_SKILL_SPEAK,
    title: 'Говорение',
    desc: 'Произношение звуков (махрадж), повторение за диктором и построение фраз по ситуации.'
  },
  {
    key: 'reading',
    icon: ICON_SKILL_READ,
    title: 'Чтение',
    desc: 'От букв, соединений и огласовок — к осмысленному пониманию диалогов и книжных текстов.'
  },
  {
    key: 'writing',
    icon: ICON_SKILL_WRITE,
    title: 'Письмо',
    desc: 'Сборка предложений, перевод на арабский язык и самостоятельная письменная практика.'
  },
  {
    key: 'grammar_vocab',
    icon: ICON_SKILL_GRAMMAR,
    title: 'Грамматика и словарь',
    desc: 'Закрепление лексики, арабских корней, падежей, идафы и грамматических моделей.'
  }
];

export function mountPracticeView(slot: HTMLElement, opts: PracticeViewOptions): void {
  // Если запущена активная тренировка одного из 5 навыков
  if (opts.subTab === 'skills' && opts.activeSkill) {
    const info = SKILLS_CATALOG.find((s) => s.key === opts.activeSkill);
    slot.innerHTML = `
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">← Все направления практики</button>
        <span class="badge ok">${esc(info?.title || '')}</span>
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
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">Практика и повторение</h1>
        <p class="small muted" style="margin:0">
          Ежедневная норма слов, интервальное повторение и тренировки 5 навыков строго по открытым вами урокам${
            typeof opts.unlockedLessonsCount === 'number' &&
            typeof opts.totalLessonsCount === 'number' &&
            opts.totalLessonsCount > 0 &&
            opts.unlockedLessonsCount < opts.totalLessonsCount
              ? ` (сейчас открыто уроков: ${opts.unlockedLessonsCount} из ${opts.totalLessonsCount})`
              : ''
          }.
        </p>
      </div>
    </div>

    <div class="practice-subnav" role="tablist" aria-label="Подразделы практики">
      <button
        type="button"
        role="tab"
        aria-selected="${opts.subTab === 'words'}"
        class="practice-subbtn ${opts.subTab === 'words' ? 'active' : ''}"
        data-practice-sub="words"
      >
        Норма дня и повторение слов
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${opts.subTab === 'skills'}"
        class="practice-subbtn ${opts.subTab === 'skills' ? 'active' : ''}"
        data-practice-sub="skills"
      >
        5 навыков и упражнения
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

  subSlot.innerHTML = `
    <div class="grid" style="margin-top:0">
      ${SKILLS_CATALOG.map(
        (s) => `
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${s.icon}</div>
          <h3>${esc(s.title)}</h3>
          <p class="small muted" style="margin:6px 0 14px">${esc(s.desc)}</p>
          <button type="button" class="btn outline sm" data-start-skill="${s.key}">Начать упражнения →</button>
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
