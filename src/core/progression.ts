import { getLocalLessonProgressMap, type CurriculumOverview } from './api';
import { uiText } from './i18n';
import { getOfflineKv, isBrowserOnline, saveOfflineKv } from './offlineManager';
import { sb } from './supabase';
import type { HarakatMode, Profile, Word } from '../domain/types';
import { settingsManager } from '../features/settings/SettingsManager';
import { dailySessionModal } from '../features/srs/DailySessionModal';

export const LESSON_PASS_PCT = 75;
export const CHAPTER_WORDS_RATIO = 0.7;

const LOCAL_PRACTICED_WORDS_KEY = 'arabic_room_local_practiced_words_v1';
const LOCAL_PASSED_EXAMS_KEY = 'arabic_room_local_passed_exams_v1';
const LOCAL_PLACEMENT_LEVEL_KEY = 'ar_placement_level_num';

export function getLocalPracticedWordIds(): Set<number> {
  try {
    const raw = localStorage.getItem(LOCAL_PRACTICED_WORDS_KEY);
    return raw ? new Set<number>((JSON.parse(raw) as number[]).filter((x) => typeof x === 'number')) : new Set<number>();
  } catch {
    return new Set<number>();
  }
}

export function recordLocalPracticedWords(wordIds: number[]): void {
  try {
    const cur = getLocalPracticedWordIds();
    for (const id of wordIds) {
      if (typeof id === 'number' && id > 0) cur.add(id);
    }
    localStorage.setItem(LOCAL_PRACTICED_WORDS_KEY, JSON.stringify([...cur]));
  } catch {
    // ignore storage errors
  }
}

export function getLocalPassedExamIds(): Set<string> {
  try {
    const raw = localStorage.getItem(LOCAL_PASSED_EXAMS_KEY);
    return raw ? new Set<string>((JSON.parse(raw) as string[]).filter(Boolean)) : new Set<string>();
  } catch {
    return new Set<string>();
  }
}

export function recordLocalPassedExam(examId: string): void {
  if (!examId) return;
  try {
    const cur = getLocalPassedExamIds();
    cur.add(examId);
    localStorage.setItem(LOCAL_PASSED_EXAMS_KEY, JSON.stringify([...cur]));
  } catch {
    // ignore
  }
}

export function getLocalPlacementLevelNumber(): number | null {
  try {
    const raw = localStorage.getItem(LOCAL_PLACEMENT_LEVEL_KEY);
    if (raw === null || raw === '') return null;
    const num = Number(raw);
    return Number.isFinite(num) && num >= 0 ? num : null;
  } catch {
    return null;
  }
}

export function recordLocalPlacementLevelNumber(levelNumber: number): void {
  try {
    localStorage.setItem(LOCAL_PLACEMENT_LEVEL_KEY, String(levelNumber));
  } catch {
    // ignore
  }
}

export interface LessonGateInfo {
  lessonId: number;
  chapterId: number;
  unlocked: boolean;
  lockReason: string | null;
  passed: boolean;
  golden: boolean;
  bestScore: number;
}

export interface ChapterGateInfo {
  chapterId: number;
  moduleId: number;
  unlocked: boolean;
  lockReason: string | null;
  lessonsPassed: number;
  lessonsTotal: number;
  lessonsOk: boolean;
  wordIds: number[];
  unpracticedWordIds: number[];
  wordsPracticed: number;
  wordsRequired: number;
  wordsTotal: number;
  wordsPct: number;
  wordsOk: boolean;
  chapterExamId: string | null;
  chapterExamTitle: string | null;
  examReady: boolean;
  examPassed: boolean;
  completed: boolean;
}

export interface ModuleGateInfo {
  moduleId: number;
  levelId: number;
  unlocked: boolean;
  lockReason: string | null;
  chaptersCompleted: number;
  chaptersTotal: number;
  chaptersOk: boolean;
  moduleExamId: string | null;
  moduleExamTitle: string | null;
  examReady: boolean;
  examPassed: boolean;
  completed: boolean;
}

export interface LevelGateInfo {
  levelId: number;
  levelNumber: number;
  unlocked: boolean;
  lockReason: string | null;
  modulesCompleted: number;
  modulesTotal: number;
  modulesOk: boolean;
  levelExamId: string | null;
  levelExamTitle: string | null;
  examReady: boolean;
  examPassed: boolean;
  completed: boolean;
}

export interface ProgressionState {
  bypassLocks: boolean;
  levels: Map<number, LevelGateInfo>;
  modules: Map<number, ModuleGateInfo>;
  chapters: Map<number, ChapterGateInfo>;
  lessons: Map<number, LessonGateInfo>;
  unlockedLevelIds: Set<number>;
  unlockedModuleIds: Set<number>;
  unlockedChapterIds: Set<number>;
  unlockedLessonIds: Set<number>;
  unlockedWordIds: Set<number>;
  practicedWordIds: Set<number>;
  passedExamIds: Set<string>;
  isExamUnlocked: (exam: {
    id: string;
    scope: string;
    level_id: number | null;
    module_id: number | null;
    chapter_id: number | null;
  }) => { unlocked: boolean; reason: string | null };
}

interface RawExamLite {
  id: string;
  scope: string;
  title: string;
  level_id: number | null;
  module_id: number | null;
  chapter_id: number | null;
  status: string;
}

export async function fetchProgressionState(
  overview: CurriculumOverview | null,
  userId: string | null,
  profile: Profile | null
): Promise<ProgressionState> {
  const bypassLocks = profile?.role === 'admin' || profile?.role === 'teacher';

  const localLessons = getLocalLessonProgressMap();
  const lessonScoreMap = new Map<number, { bestScore: number; golden: boolean }>();
  for (const [lidStr, rec] of Object.entries(localLessons)) {
    const lid = Number(lidStr);
    if (Number.isFinite(lid)) {
      lessonScoreMap.set(lid, {
        bestScore: rec.best_score ?? 0,
        golden: Boolean(rec.golden)
      });
    }
  }

  const practicedWordIds = getLocalPracticedWordIds();
  const passedExamIds = getLocalPassedExamIds();

  type ProgSnap = {
    exams: RawExamLite[];
    lp: Array<{ lesson_id: number; best_score: number; golden: boolean }>;
    wp: Array<{ word_id: number; stage: number; known: boolean }>;
    att: Array<{ exam_id: string; passed: boolean | null }>;
  };

  let snap: ProgSnap = { exams: [], lp: [], wp: [], att: [] };
  const snapKey = `prog_snap:${userId || 'anon'}`;

  if (isBrowserOnline()) {
    try {
      const [exRes, lpRes, wpRes, attRes] = await Promise.all([
        sb
          .from('exams')
          .select('id, scope, title, level_id, module_id, chapter_id, status')
          .eq('status', 'published'),
        userId
          ? sb.from('lesson_progress').select('lesson_id, best_score, golden').eq('student_id', userId)
          : Promise.resolve({ data: [] }),
        userId
          ? sb.from('word_progress').select('word_id, stage, known').eq('student_id', userId)
          : Promise.resolve({ data: [] }),
        userId
          ? sb.from('exam_attempts').select('exam_id, passed').eq('student_id', userId).eq('passed', true)
          : Promise.resolve({ data: [] })
      ]);
      snap = {
        exams: (exRes.data ?? []) as RawExamLite[],
        lp: (lpRes.data ?? []) as ProgSnap['lp'],
        wp: (wpRes.data ?? []) as ProgSnap['wp'],
        att: (attRes.data ?? []) as ProgSnap['att']
      };
      void saveOfflineKv(snapKey, snap);
    } catch {
      snap = (await getOfflineKv<ProgSnap>(snapKey)) ?? snap;
    }
  } else {
    snap = (await getOfflineKv<ProgSnap>(snapKey)) ?? snap;
  }

  const exRes = { data: snap.exams };

  for (const row of snap.lp) {
    const prev = lessonScoreMap.get(row.lesson_id);
    lessonScoreMap.set(row.lesson_id, {
      bestScore: Math.max(prev?.bestScore ?? 0, row.best_score ?? 0),
      golden: Boolean(prev?.golden || row.golden)
    });
  }

  for (const row of snap.wp) {
    if (row.stage > 0 || row.known) {
      practicedWordIds.add(row.word_id);
    }
  }

  for (const row of snap.att) {
    if (row.passed) {
      passedExamIds.add(row.exam_id);
    }
  }

  const levelsMap = new Map<number, LevelGateInfo>();
  const modulesMap = new Map<number, ModuleGateInfo>();
  const chaptersMap = new Map<number, ChapterGateInfo>();
  const lessonsMap = new Map<number, LessonGateInfo>();
  const unlockedLevelIds = new Set<number>();
  const unlockedModuleIds = new Set<number>();
  const unlockedChapterIds = new Set<number>();
  const unlockedLessonIds = new Set<number>();
  const unlockedWordIds = new Set<number>(practicedWordIds);

  if (!overview) {
    return {
      bypassLocks,
      levels: levelsMap,
      modules: modulesMap,
      chapters: chaptersMap,
      lessons: lessonsMap,
      unlockedLevelIds,
      unlockedModuleIds,
      unlockedChapterIds,
      unlockedLessonIds,
      unlockedWordIds,
      practicedWordIds,
      passedExamIds,
      isExamUnlocked: () => ({ unlocked: true, reason: null })
    };
  }

  const activeLang = settingsManager.prefs.lang;
  const t = (k: Parameters<typeof uiText>[1]): string => uiText(activeLang, k);
  let allExams = (exRes.data ?? []) as RawExamLite[];
  if (activeLang !== 'ru' && allExams.length > 0) {
    const { data: trExRows } = await sb
      .from('translations')
      .select('entity_id, text')
      .eq('entity_type', 'exam')
      .eq('field', 'title')
      .eq('lang', activeLang)
      .eq('status', 'published')
      .in('entity_id', allExams.map((e) => e.id));
    if (trExRows?.length) {
      const trMap = new Map<string, string>();
      for (const r of trExRows as Array<{ entity_id: string; text: string }>) {
        if (r.text) trMap.set(r.entity_id, r.text);
      }
      allExams = allExams.map((e) => ({ ...e, title: trMap.get(e.id) ?? e.title }));
    }
  }
  const chapterExamByChapId = new Map<number, RawExamLite>();
  const moduleExamByModId = new Map<number, RawExamLite>();
  const levelExamByLvId = new Map<number, RawExamLite>();

  for (const ex of allExams) {
    if (ex.scope === 'chapter' && ex.chapter_id !== null && !chapterExamByChapId.has(ex.chapter_id)) {
      chapterExamByChapId.set(ex.chapter_id, ex);
    } else if (ex.scope === 'module' && ex.module_id !== null && !moduleExamByModId.has(ex.module_id)) {
      moduleExamByModId.set(ex.module_id, ex);
    } else if (ex.scope === 'level' && ex.level_id !== null && !levelExamByLvId.has(ex.level_id)) {
      levelExamByLvId.set(ex.level_id, ex);
    }
  }

  // Слова по урокам
  const wordsByLesson = new Map<number, number[]>();
  for (const lk of overview.lessonWordLinks) {
    const arr = wordsByLesson.get(lk.lesson_id) ?? [];
    arr.push(lk.word_id);
    wordsByLesson.set(lk.lesson_id, arr);
  }

  // Определяем стартовый уровень ученика (по профилю / Вступительному тестированию)
  let placementLevelNum: number | null = null;
  if (profile?.current_level_id) {
    const foundLv = overview.levels.find((l) => l.id === profile.current_level_id);
    if (foundLv) placementLevelNum = foundLv.number;
  }
  if (placementLevelNum === null) {
    const locPl = getLocalPlacementLevelNumber();
    if (locPl !== null) placementLevelNum = locPl;
  }

  const sortedLevels = [...overview.levels];

  for (let lvIdx = 0; lvIdx < sortedLevels.length; lvIdx++) {
    const lv = sortedLevels[lvIdx];
    const autoCompletedPriorLevel = placementLevelNum !== null && lv.number < placementLevelNum;

    let lvUnlocked = bypassLocks || lvIdx === 0 || (placementLevelNum !== null && lv.number <= placementLevelNum);
    let lvLockReason: string | null = null;

    if (!lvUnlocked && lvIdx > 0) {
      const prevLv = sortedLevels[lvIdx - 1];
      const prevLvGate = levelsMap.get(prevLv.id);
      if (prevLvGate?.completed) {
        lvUnlocked = true;
      } else {
        lvLockReason = t('gate_open_after').replace('{name}', prevLv.title);
      }
    }

    const lvModules = overview.modules.filter((m) => m.level_id === lv.id);
    let modulesCompleted = 0;

    for (let mIdx = 0; mIdx < lvModules.length; mIdx++) {
      const mod = lvModules[mIdx];
      let modUnlocked = bypassLocks || autoCompletedPriorLevel;
      let modLockReason: string | null = null;

      if (!modUnlocked) {
        if (!lvUnlocked) {
          modUnlocked = false;
          modLockReason = lvLockReason;
        } else if (mIdx === 0) {
          modUnlocked = true;
        } else {
          const prevMod = lvModules[mIdx - 1];
          const prevModGate = modulesMap.get(prevMod.id);
          if (prevModGate?.completed) {
            modUnlocked = true;
          } else if (prevModGate && !prevModGate.chaptersOk) {
            modLockReason = t('gate_open_after').replace('{name}', `${prevMod.title} (${prevModGate.chaptersCompleted}/${prevModGate.chaptersTotal})`);
          } else {
            modLockReason = t('gate_open_after').replace('{name}', prevMod.title);
          }
        }
      }

      const modChapters = overview.chapters.filter((c) => c.module_id === mod.id);
      let chaptersCompleted = 0;

      for (let cIdx = 0; cIdx < modChapters.length; cIdx++) {
        const ch = modChapters[cIdx];
        let chUnlocked = bypassLocks || autoCompletedPriorLevel;
        let chLockReason: string | null = null;

        if (!chUnlocked) {
          if (!modUnlocked) {
            chUnlocked = false;
            chLockReason = modLockReason;
          } else if (cIdx === 0) {
            chUnlocked = true;
          } else {
            const prevCh = modChapters[cIdx - 1];
            const prevChGate = chaptersMap.get(prevCh.id);
            if (prevChGate?.completed) {
              chUnlocked = true;
            } else if (prevChGate) {
              const pendingParts: string[] = [];
              if (!prevChGate.lessonsOk) {
                pendingParts.push(`${t('gate_ch_lessons')} ≥ ${LESSON_PASS_PCT}% (${prevChGate.lessonsPassed}/${prevChGate.lessonsTotal})`);
              }
              if (!prevChGate.wordsOk) {
                pendingParts.push(
                  `${t('gate_ch_words')} 70% (${prevChGate.wordsPracticed}/${prevChGate.wordsRequired})`
                );
              }
              if (!prevChGate.examPassed && prevChGate.chapterExamId) {
                pendingParts.push(`${t('gate_ch_exam')} ≥ 80%`);
              }
              chLockReason = `${prevCh.title}: ${pendingParts.join(' · ')}.`;
            }
          }
        }

        const chLessons = overview.lessons.filter((l) => l.chapter_id === ch.id);
        let lessonsPassed = 0;
        const chWordSet = new Set<number>();

        for (let lIdx = 0; lIdx < chLessons.length; lIdx++) {
          const les = chLessons[lIdx];
          const lWords = wordsByLesson.get(les.id) ?? [];
          for (const wid of lWords) chWordSet.add(wid);

          const sc = lessonScoreMap.get(les.id);
          const bestScore = sc?.bestScore ?? 0;
          const golden = Boolean(sc?.golden);
          const passed = autoCompletedPriorLevel || bestScore >= LESSON_PASS_PCT;
          if (passed) lessonsPassed++;

          let lesUnlocked = bypassLocks || autoCompletedPriorLevel;
          let lesLockReason: string | null = null;

          if (!lesUnlocked) {
            if (!chUnlocked) {
              lesUnlocked = false;
              lesLockReason = chLockReason;
            } else if (lIdx === 0) {
              lesUnlocked = true;
            } else {
              const prevLes = chLessons[lIdx - 1];
              const prevGate = lessonsMap.get(prevLes.id);
              if (prevGate?.passed) {
                lesUnlocked = true;
              } else {
                lesLockReason = t('gate_pass_lesson').replace('{name}', prevLes.title).replace('{pct}', String(LESSON_PASS_PCT));
              }
            }
          }

          if (lesUnlocked) {
            unlockedLessonIds.add(les.id);
            for (const wid of lWords) unlockedWordIds.add(wid);
          }

          lessonsMap.set(les.id, {
            lessonId: les.id,
            chapterId: ch.id,
            unlocked: lesUnlocked,
            lockReason: lesUnlocked ? null : lesLockReason,
            passed,
            golden,
            bestScore
          });
        }

        const chWordIds = [...chWordSet];
        const unpracticedWordIds = chWordIds.filter((wid) => !practicedWordIds.has(wid));
        const wordsTotal = chWordIds.length;
        const wordsPracticed = autoCompletedPriorLevel ? wordsTotal : wordsTotal - unpracticedWordIds.length;
        const wordsRequired = Math.ceil(wordsTotal * CHAPTER_WORDS_RATIO);
        const wordsPct = wordsTotal > 0 ? Math.round((wordsPracticed / wordsTotal) * 100) : 100;
        const wordsOk = autoCompletedPriorLevel || wordsTotal === 0 || wordsPracticed >= wordsRequired;

        const lessonsTotal = chLessons.length;
        const lessonsOk = autoCompletedPriorLevel || lessonsTotal === 0 || lessonsPassed >= lessonsTotal;

        const chExam = chapterExamByChapId.get(ch.id) ?? null;
        const examReady = lessonsOk && wordsOk;
        const examPassed = autoCompletedPriorLevel || !chExam || passedExamIds.has(chExam.id);
        const chCompleted = lessonsOk && wordsOk && examPassed;

        if (chUnlocked) unlockedChapterIds.add(ch.id);
        if (chCompleted) chaptersCompleted++;

        chaptersMap.set(ch.id, {
          chapterId: ch.id,
          moduleId: mod.id,
          unlocked: chUnlocked,
          lockReason: chUnlocked ? null : chLockReason,
          lessonsPassed,
          lessonsTotal,
          lessonsOk,
          wordIds: chWordIds,
          unpracticedWordIds,
          wordsPracticed,
          wordsRequired,
          wordsTotal,
          wordsPct,
          wordsOk,
          chapterExamId: chExam?.id ?? null,
          chapterExamTitle: chExam?.title ?? null,
          examReady,
          examPassed,
          completed: chCompleted
        });
      }

      const chaptersTotal = modChapters.length;
      const chaptersOk = autoCompletedPriorLevel || (chaptersTotal > 0 && chaptersCompleted >= chaptersTotal);
      const modExam = moduleExamByModId.get(mod.id) ?? null;
      const modExamReady = chaptersOk;
      const modExamPassed = autoCompletedPriorLevel || !modExam || passedExamIds.has(modExam.id);
      const modCompleted = chaptersOk && modExamPassed;

      if (modUnlocked) unlockedModuleIds.add(mod.id);
      if (modCompleted) modulesCompleted++;

      modulesMap.set(mod.id, {
        moduleId: mod.id,
        levelId: lv.id,
        unlocked: modUnlocked,
        lockReason: modUnlocked ? null : modLockReason,
        chaptersCompleted,
        chaptersTotal,
        chaptersOk,
        moduleExamId: modExam?.id ?? null,
        moduleExamTitle: modExam?.title ?? null,
        examReady: modExamReady,
        examPassed: modExamPassed,
        completed: modCompleted
      });
    }

    const modulesTotal = lvModules.length;
    const modulesOk = autoCompletedPriorLevel || (modulesTotal > 0 && modulesCompleted >= modulesTotal);
    const lvExam = levelExamByLvId.get(lv.id) ?? null;
    const lvExamReady = modulesOk;
    const lvExamPassed = autoCompletedPriorLevel || !lvExam || passedExamIds.has(lvExam.id);
    const lvCompleted = modulesOk && lvExamPassed;

    if (lvUnlocked) unlockedLevelIds.add(lv.id);

    levelsMap.set(lv.id, {
      levelId: lv.id,
      levelNumber: lv.number,
      unlocked: lvUnlocked,
      lockReason: lvUnlocked ? null : lvLockReason,
      modulesCompleted,
      modulesTotal,
      modulesOk,
      levelExamId: lvExam?.id ?? null,
      levelExamTitle: lvExam?.title ?? null,
      examReady: lvExamReady,
      examPassed: lvExamPassed,
      completed: lvCompleted
    });
  }

  const isExamUnlocked = (exam: {
    id: string;
    scope: string;
    level_id: number | null;
    module_id: number | null;
    chapter_id: number | null;
  }): { unlocked: boolean; reason: string | null } => {
    if (bypassLocks || exam.scope === 'placement' || exam.scope === 'group_custom') {
      return { unlocked: true, reason: null };
    }
    if (passedExamIds.has(exam.id)) {
      return { unlocked: true, reason: null };
    }

    if (exam.scope === 'chapter' && exam.chapter_id !== null) {
      const cg = chaptersMap.get(exam.chapter_id);
      if (!cg) return { unlocked: true, reason: null };
      if (!cg.unlocked) {
        return { unlocked: false, reason: t('gate_reach_ch') };
      }
      if (!cg.lessonsOk || !cg.wordsOk) {
        const parts: string[] = [];
        if (!cg.lessonsOk) parts.push(`${t('gate_ch_lessons')} ≥ ${LESSON_PASS_PCT}% (${cg.lessonsPassed}/${cg.lessonsTotal})`);
        if (!cg.wordsOk) parts.push(`${t('gate_ch_words')} 70% (${cg.wordsPracticed}/${cg.wordsRequired})`);
        return { unlocked: false, reason: parts.join(' · ') };
      }
      return { unlocked: true, reason: null };
    }

    if (exam.scope === 'module' && exam.module_id !== null) {
      const mg = modulesMap.get(exam.module_id);
      if (!mg) return { unlocked: true, reason: null };
      if (!mg.unlocked) {
        return { unlocked: false, reason: t('gate_reach_mod') };
      }
      if (!mg.chaptersOk) {
        return {
          unlocked: false,
          reason: `${t('gate_ch_lessons')} (${mg.chaptersCompleted}/${mg.chaptersTotal})`
        };
      }
      return { unlocked: true, reason: null };
    }

    if (exam.scope === 'level' && exam.level_id !== null) {
      const lg = levelsMap.get(exam.level_id);
      if (!lg) return { unlocked: true, reason: null };
      if (!lg.unlocked || !lg.modulesOk) {
        return {
          unlocked: false,
          reason: t('gate_complete_mods')
            .replace('{done}', String(lg.modulesCompleted))
            .replace('{tot}', String(lg.modulesTotal))
        };
      }
      return { unlocked: true, reason: null };
    }

    return { unlocked: true, reason: null };
  };

  return {
    bypassLocks,
    levels: levelsMap,
    modules: modulesMap,
    chapters: chaptersMap,
    lessons: lessonsMap,
    unlockedLevelIds,
    unlockedModuleIds,
    unlockedChapterIds,
    unlockedLessonIds,
    unlockedWordIds,
    practicedWordIds,
    passedExamIds,
    isExamUnlocked
  };
}

// Быстрый запуск целевой тренировки слов конкретной главы или урока прямо из «Обучения» или «Урока»
export async function launchTargetedWordsWorkout(opts: {
  title: string;
  targetWordIds: number[];
  fallbackAllWordIds?: number[];
  harakatMode: HarakatMode;
  studentSignedIn: boolean;
  onFinished: () => Promise<void> | void;
}): Promise<void> {
  const idsToFetch = [
    ...new Set([
      ...opts.targetWordIds,
      ...(opts.fallbackAllWordIds ?? [])
    ])
  ];
  if (idsToFetch.length === 0) return;

  const { data } = await sb
    .from('words')
    .select('*')
    .in('id', idsToFetch)
    .eq('status', 'published');

  const fetched = (data ?? []) as Word[];
  if (fetched.length === 0) return;

  const byId = new Map<number, Word>(fetched.map((w) => [w.id, w]));
  const targetPool = opts.targetWordIds
    .map((id) => byId.get(id))
    .filter((w): w is Word => Boolean(w))
    .slice(0, 14);

  if (targetPool.length === 0) return;

  dailySessionModal.openWorkout({
    title: opts.title,
    targetWords: targetPool,
    allWords: fetched.length >= 4 ? fetched : targetPool,
    harakatMode: opts.harakatMode,
    isOfficialDailyTraining: false,
    alreadyRewardedToday: true,
    studentSignedIn: opts.studentSignedIn,
    onFinished: opts.onFinished
  });
}
