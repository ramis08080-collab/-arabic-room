import { normalizeArabicForCheck } from '../core/arabic';
import { type AppLang, uiText } from '../core/i18n';
import type { DialogLine, Exercise, LessonBundle, Word } from '../domain/types';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Разбивает арабскую фразу на чистые слово-токены для задания «Собери фразу».
 * Убирает внешнюю пунктуацию по краям токена, чтобы ученик собирал слова, а не точки.
 */
function tokenizeArabicPhrase(ar: string): string[] {
  return (ar || '')
    .trim()
    .split(/\s+/)
    .map((tok) => tok.replace(/^[.,!?:;،؛؟«»"()[\]…–—-]+|[.,!?:;،؛؟«»"()[\]…–—-]+$/g, '').trim())
    .filter((tok) => tok.length > 0 && /[\u0600-\u06FF]/.test(tok));
}

function makeWordDistractors(
  target: Word,
  pool: Word[],
  field: 'ru' | 'ar_vocalized',
  count = 3
): string[] {
  const targetVal = field === 'ru' ? target.ru.trim().toLowerCase() : normalizeArabicForCheck(target.ar_vocalized);
  const seen = new Set<string>([targetVal]);
  const res: string[] = [];
  for (const w of shuffle(pool)) {
    const raw = (field === 'ru' ? w.ru : w.ar_vocalized).trim();
    if (!raw) continue;
    const key = field === 'ru' ? raw.toLowerCase() : normalizeArabicForCheck(raw);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    res.push(raw);
    if (res.length >= count) break;
  }
  return res;
}

function makeLineDistractors(target: DialogLine, pool: DialogLine[], count = 3): string[] {
  const targetKey = target.ru.trim().toLowerCase();
  const seen = new Set<string>([targetKey]);
  const res: string[] = [];
  for (const l of shuffle(pool)) {
    const raw = (l.ru || '').trim();
    if (!raw) continue;
    const key = raw.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    res.push(raw);
    if (res.length >= count) break;
  }
  return res;
}

/**
 * Собирает полноценную «Итоговую проверку урока» (мини-экзамен):
 * - Стандартные уроки (Уровни 1–8): 12 заданий из 4 разных навыков:
 *   3 аудирования слов + 3 обратных перевода (значение → арабский) +
 *   2 сборки живых фраз из диалога + 1 аудирование реплики диалога +
 *   3 контрольных вопроса по грамматике/пониманию из упражнений урока.
 * - Уровень 0 / уроки без диалогов: 10 заданий (базовые упражнения + аудирование и выбор слов).
 * При каждом новом запуске генерируется свежий перемешанный набор.
 */
export function buildFinalCheckExercises(bundle: LessonBundle, lang: AppLang): Exercise[] {
  const t = (k: Parameters<typeof uiText>[1]): string => uiText(lang, k);
  const lessonId = bundle.lesson.id;
  const isLevelZeroOrNoDialog = bundle.lesson.lesson_type === 'alphabet' || bundle.lines.length < 2;
  const targetTotal = isLevelZeroOrNoDialog ? 10 : 12;

  const validWords = bundle.words.filter((w) => w.ar_vocalized?.trim() && w.ru?.trim());
  const validLines = bundle.lines.filter((l) => l.ar_vocalized?.trim() && l.ru?.trim());
  const baseExercises = bundle.exercises.filter(
    (e) => e.type !== 'pronunciation_repeat' && e.type !== 'listening_comprehension'
  );

  let synthId = -1000;
  const nextId = () => --synthId;

  const generated: Exercise[] = [];
  const usedListenWordIds = new Set<number>();
  const usedRu2ArWordIds = new Set<number>();
  const usedLineIds = new Set<number>();
  const usedBaseIds = new Set<number>();

  const makeWordListenEx = (w: Word): Exercise | null => {
    const dist = makeWordDistractors(w, validWords, 'ru', 3);
    if (dist.length < 2) return null;
    usedListenWordIds.add(w.id);
    return {
      id: nextId(),
      lesson_id: lessonId,
      section_id: null,
      grammar_block_id: null,
      skill: 'listening',
      type: 'listen_pick',
      prompt_ru: t('fc_listen_word'),
      prompt_ar: w.ar_vocalized,
      audio_url: w.audio_url,
      payload: {
        tts_text: w.ar_vocalized,
        options: [w.ru.trim(), ...dist],
        correct: 0
      },
      explanation: `${w.ar_vocalized} — ${w.ru.trim()}`,
      difficulty: 1,
      is_exam_pool: false,
      status: 'published',
      sort: 0
    };
  };

  const makeWordRu2ArEx = (w: Word): Exercise | null => {
    const dist = makeWordDistractors(w, validWords, 'ar_vocalized', 3);
    if (dist.length < 2) return null;
    usedRu2ArWordIds.add(w.id);
    return {
      id: nextId(),
      lesson_id: lessonId,
      section_id: null,
      grammar_block_id: null,
      skill: 'grammar_vocab',
      type: 'ru2ar',
      prompt_ru: t('fc_ru2ar_word').replace('{meaning}', w.ru.trim()),
      prompt_ar: null,
      audio_url: null,
      payload: {
        options: [w.ar_vocalized.trim(), ...dist],
        correct: 0
      },
      explanation: `${w.ar_vocalized} — ${w.ru.trim()}`,
      difficulty: 1,
      is_exam_pool: false,
      status: 'published',
      sort: 0
    };
  };

  const makeDialogBuildEx = (line: DialogLine): Exercise | null => {
    const tokens = tokenizeArabicPhrase(line.ar_vocalized);
    if (tokens.length < 3 || tokens.length > 8) return null;
    usedLineIds.add(line.id);
    return {
      id: nextId(),
      lesson_id: lessonId,
      section_id: null,
      grammar_block_id: null,
      skill: 'writing',
      type: 'build_sentence',
      prompt_ru: t('fc_build_phrase').replace('{meaning}', line.ru.trim()),
      prompt_ar: null,
      audio_url: null,
      payload: {
        target_tokens: tokens,
        distractors: []
      },
      explanation: `${line.ar_vocalized} — ${line.ru.trim()}`,
      difficulty: 2,
      is_exam_pool: false,
      status: 'published',
      sort: 0
    };
  };

  const makeDialogListenEx = (line: DialogLine): Exercise | null => {
    const dist = makeLineDistractors(line, validLines, 3);
    if (dist.length < 2) return null;
    usedLineIds.add(line.id);
    return {
      id: nextId(),
      lesson_id: lessonId,
      section_id: null,
      grammar_block_id: null,
      skill: 'listening',
      type: 'listen_pick',
      prompt_ru: t('fc_listen_phrase'),
      prompt_ar: line.ar_vocalized,
      audio_url: line.audio_url,
      payload: {
        tts_text: line.ar_vocalized,
        options: [line.ru.trim(), ...dist],
        correct: 0
      },
      explanation: `${line.ar_vocalized} — ${line.ru.trim()}`,
      difficulty: 2,
      is_exam_pool: false,
      status: 'published',
      sort: 0
    };
  };

  if (isLevelZeroOrNoDialog) {
    // Уровень 0: сначала 2 аудирования слов + 2 обратных перевода (если хватает слов),
    // а затем базовые упражнения урока до 10 заданий
    for (const w of shuffle(validWords)) {
      if (usedListenWordIds.size >= 2) break;
      const ex = makeWordListenEx(w);
      if (ex) generated.push(ex);
    }
    const unusedForRu2Ar = shuffle(validWords).filter((w) => !usedListenWordIds.has(w.id));
    for (const w of [...unusedForRu2Ar, ...shuffle(validWords)]) {
      if (usedRu2ArWordIds.size >= 2) break;
      if (usedRu2ArWordIds.has(w.id)) continue;
      const ex = makeWordRu2ArEx(w);
      if (ex) generated.push(ex);
    }
    for (const ex of shuffle(baseExercises)) {
      if (generated.length >= targetTotal) break;
      usedBaseIds.add(ex.id);
      generated.push(ex);
    }
  } else {
    // Стандартные уроки (Уровни 1–8): сбалансированный экзамен из 12 заданий (3 + 3 + 3 + 3)

    // 1. Аудирование слов урока (3)
    const audioFirstWords = [
      ...shuffle(validWords.filter((w) => Boolean(w.audio_url))),
      ...shuffle(validWords.filter((w) => !w.audio_url))
    ];
    for (const w of audioFirstWords) {
      if (usedListenWordIds.size >= 3) break;
      if (usedListenWordIds.has(w.id)) continue;
      const ex = makeWordListenEx(w);
      if (ex) generated.push(ex);
    }

    // 2. Перевод → арабское слово (3, приоритетно другие слова урока)
    const ru2arCandidates = [
      ...shuffle(validWords.filter((w) => !usedListenWordIds.has(w.id))),
      ...shuffle(validWords.filter((w) => usedListenWordIds.has(w.id)))
    ];
    for (const w of ru2arCandidates) {
      if (usedRu2ArWordIds.size >= 3) break;
      if (usedRu2ArWordIds.has(w.id)) continue;
      const ex = makeWordRu2ArEx(w);
      if (ex) generated.push(ex);
    }

    // 3. Диалог урока: 2 сборки фразы + 1 аудирование реплики
    let buildAdded = 0;
    const buildCandidates = shuffle(
      validLines.filter((l) => {
        const len = tokenizeArabicPhrase(l.ar_vocalized).length;
        return len >= 3 && len <= 8;
      })
    );
    for (const l of buildCandidates) {
      if (buildAdded >= 2) break;
      const ex = makeDialogBuildEx(l);
      if (ex) {
        generated.push(ex);
        buildAdded++;
      }
    }

    const listenLineCandidates = [
      ...shuffle(validLines.filter((l) => !usedLineIds.has(l.id) && Boolean(l.audio_url))),
      ...shuffle(validLines.filter((l) => !usedLineIds.has(l.id) && !l.audio_url)),
      ...shuffle(validLines.filter((l) => usedLineIds.has(l.id)))
    ];
    for (const l of listenLineCandidates) {
      const ex = makeDialogListenEx(l);
      if (ex) {
        generated.push(ex);
        break;
      }
    }

    // 4. Контрольные вопросы по грамматике и пониманию (3, приоритетно грамматика/понимание/перевод)
    const priorityTypes = new Set([
      'grammar_choice',
      'reading_comprehension',
      'dialog_comprehension',
      'fill_blank',
      'translate_sentence',
      'matching'
    ]);
    const prioritizedBase = [
      ...shuffle(baseExercises.filter((e) => priorityTypes.has(e.type))),
      ...shuffle(baseExercises.filter((e) => !priorityTypes.has(e.type)))
    ];
    let baseAdded = 0;
    for (const ex of prioritizedBase) {
      if (baseAdded >= 3 || generated.length >= targetTotal) break;
      usedBaseIds.add(ex.id);
      generated.push(ex);
      baseAdded++;
    }
  }

  // Добивка до targetTotal (12 или 10), если в каком-то уроке не хватило коротких фраз или слов:
  // 1) оставшиеся базовые упражнения урока
  for (const ex of shuffle(baseExercises)) {
    if (generated.length >= targetTotal) break;
    if (usedBaseIds.has(ex.id)) continue;
    usedBaseIds.add(ex.id);
    generated.push(ex);
  }
  // 2) дополнительные слова на аудирование / перевод (без повторов)
  for (const w of shuffle(validWords)) {
    if (generated.length >= targetTotal) break;
    if (!usedListenWordIds.has(w.id)) {
      const ex = makeWordListenEx(w);
      if (ex) generated.push(ex);
    }
    if (generated.length >= targetTotal) break;
    if (!usedRu2ArWordIds.has(w.id)) {
      const ex = makeWordRu2ArEx(w);
      if (ex) generated.push(ex);
    }
  }
  // 3) дополнительные реплики на аудирование (без повторов)
  for (const l of shuffle(validLines)) {
    if (generated.length >= targetTotal) break;
    if (usedLineIds.has(l.id)) continue;
    const ex = makeDialogListenEx(l);
    if (ex) generated.push(ex);
  }

  return shuffle(generated);
}

/**
 * Предварительно считает, сколько вопросов будет в «Итоговой проверке» для отображения на кнопке.
 */
export function estimateFinalCheckCount(bundle: LessonBundle, lang: AppLang): number {
  return buildFinalCheckExercises(bundle, lang).length;
}
