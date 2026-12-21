import { sb } from '../../core/supabase';
import type { Exercise, Level } from '../../domain/types';

export type ExamScope = 'chapter' | 'module' | 'level' | 'group_custom' | 'placement';

export interface ExamRow {
  id: string;
  scope: ExamScope;
  level_id: number | null;
  module_id: number | null;
  chapter_id: number | null;
  group_id: string | null;
  created_by: string | null;
  title: string;
  config: {
    question_count?: number;
    description?: string;
  };
  time_limit_min: number;
  pass_pct: number;
  opens_at: string | null;
  closes_at: string | null;
  show_results: boolean;
  status: 'draft' | 'published';
  created_at: string;
}

export interface ExamAttemptRow {
  id: string;
  exam_id: string;
  student_id: string;
  attempt_no: number;
  started_at: string;
  finished_at: string | null;
  answers: Array<{ prompt: string; yours: string; expected: string }> | null;
  score_pct: number | null;
  passed: boolean | null;
  breakdown: Record<string, unknown> | null;
  recommended_level_id: number | null;
}

export interface PlacementDiagnostic {
  recommendedLevelNumber: number;
  tierScores: Array<{
    label: string;
    correct: number;
    total: number;
  }>;
  summaryText: string;
}

export function scopeLabel(scope: ExamScope): string {
  if (scope === 'placement') return 'Вступительный тест';
  if (scope === 'chapter') return 'Экзамен после главы';
  if (scope === 'module') return 'Экзамен после модуля';
  if (scope === 'level') return 'Итоговый экзамен уровня';
  return 'Авторский экзамен';
}

export async function fetchExamsAndAttempts(studentId: string | null): Promise<{
  exams: ExamRow[];
  attempts: ExamAttemptRow[];
  levels: Level[];
}> {
  const [exRes, lvRes, modRes, chRes, attRes] = await Promise.all([
    sb.from('exams').select('*').order('created_at', { ascending: true }),
    sb.from('levels').select('*').order('number'),
    sb.from('modules').select('id, level_id, status'),
    sb.from('chapters').select('id, module_id, status'),
    studentId
      ? sb.from('exam_attempts').select('*').eq('student_id', studentId).order('finished_at', { ascending: false })
      : Promise.resolve({ data: [] })
  ]);
  if (exRes.error) throw exRes.error;

  const publishedLevels = ((lvRes.data ?? []) as Level[]).filter((lv) => lv.status === 'published');
  const pubLevelIds = new Set<number>(publishedLevels.map((lv) => lv.id));

  const pubModuleIds = new Set<number>(
    ((modRes.data ?? []) as Array<{ id: number; level_id: number; status: string }>)
      .filter((m) => m.status === 'published' && pubLevelIds.has(m.level_id))
      .map((m) => m.id)
  );

  const pubChapterIds = new Set<number>(
    ((chRes.data ?? []) as Array<{ id: number; module_id: number; status: string }>)
      .filter((c) => c.status === 'published' && pubModuleIds.has(c.module_id))
      .map((c) => c.id)
  );

  const visibleExams = ((exRes.data ?? []) as ExamRow[]).filter(
    (ex) =>
      ex.status === 'published' &&
      (ex.level_id === null || pubLevelIds.has(ex.level_id)) &&
      (ex.module_id === null || pubModuleIds.has(ex.module_id)) &&
      (ex.chapter_id === null || pubChapterIds.has(ex.chapter_id))
  );

  return {
    exams: visibleExams,
    attempts: (attRes.data ?? []) as ExamAttemptRow[],
    levels: publishedLevels
  };
}

export async function fetchExamQuestions(examId: string): Promise<Exercise[]> {
  const { data, error } = await sb.rpc('get_exam_questions', { p_exam_id: examId });
  if (error) throw error;
  return (data ?? []) as Exercise[];
}

export async function submitExamResult(opts: {
  examId: string;
  scorePct: number;
  mistakes: Array<{ prompt: string; yours: string; expected: string }>;
  breakdown: Record<string, unknown>;
  recommendedLevelNumber?: number | null;
}): Promise<ExamAttemptRow> {
  const { data, error } = await sb.rpc('submit_exam_attempt', {
    p_exam_id: opts.examId,
    p_score_pct: opts.scorePct,
    p_answers: opts.mistakes,
    p_breakdown: opts.breakdown,
    p_recommended_level_num: opts.recommendedLevelNumber ?? null
  });
  if (error) throw error;
  return data as ExamAttemptRow;
}

export async function applyRecommendedLevel(levelNumber: number): Promise<void> {
  const { error } = await sb.rpc('apply_placement_level', { p_level_number: levelNumber });
  if (error) throw error;
}

export async function createCustomExam(input: {
  scope: ExamScope;
  title: string;
  level_id: number | null;
  module_id: number | null;
  chapter_id: number | null;
  question_count: number;
  time_limit_min: number;
  pass_pct: number;
  status: 'draft' | 'published';
  created_by: string | null;
}): Promise<void> {
  const { error } = await sb.from('exams').insert({
    scope: input.scope,
    title: input.title,
    level_id: input.level_id,
    module_id: input.module_id,
    chapter_id: input.chapter_id,
    config: { question_count: input.question_count },
    time_limit_min: input.time_limit_min,
    pass_pct: input.pass_pct,
    status: input.status,
    created_by: input.created_by,
    show_results: true
  });
  if (error) throw error;
}

// Ступенчатый расчёт рекомендованного уровня (0..5 или 1..5, если Уровень 0 отключён)
export function evaluatePlacementDiagnostic(
  questions: Exercise[],
  mistakePrompts: Set<string>,
  hasLevel0 = true
): PlacementDiagnostic {
  const buckets: Record<string, { label: string; correct: number; total: number }> = {
    t0: { label: 'Уровень 0 · Письменность и чтение огласовок', correct: 0, total: 0 },
    t1: { label: 'Уровень 1 · Приветствие, именное предложение и род', correct: 0, total: 0 },
    t2: { label: 'Уровень 2 · Глагол настоящего времени, предлоги и идафа', correct: 0, total: 0 },
    t35: { label: 'Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста', correct: 0, total: 0 }
  };

  let t0Ok = 0,
    t0Tot = 0,
    t1Ok = 0,
    t1Tot = 0,
    t2Ok = 0,
    t2Tot = 0,
    t35Ok = 0,
    t35Tot = 0;

  for (const q of questions) {
    const tier = Number(q.payload?.placement_tier ?? 0);
    const ok = !mistakePrompts.has(q.prompt_ru);
    if (tier === 0) {
      t0Tot++;
      if (ok) t0Ok++;
      buckets.t0.total++;
      if (ok) buckets.t0.correct++;
    } else if (tier === 1) {
      t1Tot++;
      if (ok) t1Ok++;
      buckets.t1.total++;
      if (ok) buckets.t1.correct++;
    } else if (tier === 2) {
      t2Tot++;
      if (ok) t2Ok++;
      buckets.t2.total++;
      if (ok) buckets.t2.correct++;
    } else {
      t35Tot++;
      if (ok) t35Ok++;
      buckets.t35.total++;
      if (ok) buckets.t35.correct++;
    }
  }

  let rec = hasLevel0 ? 0 : 1;
  let summary = hasLevel0
    ? 'Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.'
    : 'Рекомендуем начать с Уровня 1 (Начальный I), чтобы последовательно освоить приветствия, именное предложение, базовые диалоги и словарь.';

  const passedTier0 = !hasLevel0 || t0Tot === 0 || t0Ok >= Math.ceil(t0Tot * 0.75);

  if (passedTier0) {
    if (hasLevel0 && t0Tot > 0) {
      rec = 1;
      summary =
        'Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I).';
    }

    if (t1Tot > 0 && t1Ok >= Math.ceil(t1Tot * 0.75)) {
      rec = 2;
      summary =
        'Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).';

      if (t2Tot > 0 && t2Ok >= Math.ceil(t2Tot * 0.66)) {
        rec = 3;
        summary =
          'Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).';

        if (t35Tot > 0 && t35Ok >= 3) {
          rec = t35Ok === t35Tot ? 5 : 4;
          summary =
            rec === 5
              ? 'Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).'
              : 'Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II).';
        }
      }
    }
  }

  const tierScores = hasLevel0 && t0Tot > 0
    ? [buckets.t0, buckets.t1, buckets.t2, buckets.t35]
    : [buckets.t1, buckets.t2, buckets.t35];

  return {
    recommendedLevelNumber: rec,
    tierScores,
    summaryText: summary
  };
}
