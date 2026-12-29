// ============================================================================
// ARABIC ROOM — Строгие доменные типы платформы (Этап 2)
// ============================================================================

export type PublishStatus = 'draft' | 'reviewed' | 'published';
export type UserRole = 'admin' | 'teacher' | 'student';
export type StudyMode = 'solo' | 'group';
export type HarakatMode = 'full' | 'endings' | 'plain';

export type SkillType =
  | 'listening'
  | 'speaking'
  | 'reading'
  | 'writing'
  | 'grammar_vocab';

export type LessonType =
  | 'alphabet'
  | 'standard'
  | 'reading'
  | 'writing'
  | 'review';

export type SectionKind =
  | 'alphabet'
  | 'dialog'
  | 'text'
  | 'vocabulary'
  | 'grammar'
  | 'exercises'
  | 'final_check';

export type ExerciseType =
  | 'ar2ru'
  | 'ru2ar'
  | 'listen_pick'
  | 'build_sentence'
  | 'fill_blank'
  | 'compose_sentence'
  | 'matching'
  | 'grammar_choice'
  | 'dialog_comprehension'
  | 'reading_comprehension'
  | 'translate_sentence'
  | 'writing_prompt'
  | 'letter_forms'
  | 'harakat_drill'
  | 'syllable_reading'
  | 'dictation'
  | 'pronunciation_repeat'
  | 'listening_comprehension';

export type IslamicSourceType =
  | 'quran'
  | 'hadith'
  | 'athar'
  | 'scholar_quote'
  | 'classical_book';

export type HadithGrade = 'sahih' | 'hasan' | 'daif_warned' | 'unverified';

export interface Level {
  id: number;
  number: number;
  code: string;
  title: string;
  title_ar: string | null;
  cefr_hint: string | null;
  description: string | null;
  status: PublishStatus;
  sort: number;
}

export interface Module {
  id: number;
  level_id: number;
  number: number;
  title: string;
  title_ar: string | null;
  description: string | null;
  objectives: string[];
  status: PublishStatus;
  sort: number;
}

export interface Chapter {
  id: number;
  module_id: number;
  number: number;
  title: string;
  title_ar: string | null;
  theme: string | null;
  cover_url: string | null;
  status: PublishStatus;
  sort: number;
}

export interface Lesson {
  id: number;
  chapter_id: number;
  number: number;
  title: string;
  title_ar: string | null;
  lesson_type: LessonType;
  summary: string | null;
  full_audio_url: string | null;
  estimated_min: number;
  content_version: number;
  status: PublishStatus;
  published_at: string | null;
  sort: number;
}

export interface LessonSection {
  id: number;
  lesson_id: number;
  kind: SectionKind;
  title: string;
  title_ar: string | null;
  config: Record<string, unknown>;
  sort: number;
}

export interface Character {
  id: number;
  code: string;
  name_ar: string;
  name_ru: string;
  gender: 'm' | 'f';
  avatar_url: string | null;
  tts_voice: string;
  tts_pitch: string;
  bio: string | null;
}

export interface DialogLine {
  id: number;
  lesson_id: number;
  section_id: number | null;
  character_id: number | null;
  speaker_slot: 'a' | 'b' | 'c' | 'narrator';
  speaker_name_ar: string | null;
  voice: 'm' | 'f';
  ar_vocalized: string;
  ar_plain: string;
  ru: string;
  audio_url: string | null;
  audio_start_ms: number | null;
  audio_end_ms: number | null;
  tts_hint: string | null;
  sort: number;
}

export interface Word {
  id: number;
  ar_vocalized: string;
  ar_plain: string;
  ru: string;
  transcription: string | null;
  audio_url: string | null;
  tts_hint: string | null;
  part_of_speech:
    | 'noun'
    | 'verb'
    | 'adj'
    | 'pronoun'
    | 'preposition'
    | 'particle'
    | 'numeral'
    | 'phrase'
    | 'letter'
    | null;
  gender: 'm' | 'f' | null;
  plural_ar: string | null;
  dual_ar: string | null;
  verb_forms: Record<string, string> | null;
  root: string | null;
  grammar_notes: string | null;
  illustration_url: string | null;
  status: PublishStatus;
}

export interface WordExample {
  id: number;
  word_id: number;
  ar_vocalized: string;
  ru: string;
  audio_url: string | null;
  sort: number;
}

export interface GrammarTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GrammarExample {
  ar: string;
  ru: string;
  audio_url?: string | null;
  highlight?: string;
}

export interface GrammarBlock {
  id: number;
  lesson_id: number;
  section_id: number | null;
  title: string;
  title_ar: string | null;
  explanation_md: string;
  tables_json: GrammarTable[];
  comparisons_json: Array<{ left: string; right: string; note: string }>;
  examples_json: GrammarExample[];
  sort: number;
}

export interface Exercise {
  id: number;
  lesson_id: number | null;
  section_id: number | null;
  grammar_block_id: number | null;
  skill: SkillType;
  type: ExerciseType;
  prompt_ru: string;
  prompt_ar: string | null;
  audio_url: string | null;
  payload: Record<string, unknown>;
  explanation: string | null;
  difficulty: number;
  is_exam_pool: boolean;
  status: PublishStatus;
  sort: number;
}

export interface IslamicSource {
  id: string;
  source_type: IslamicSourceType;
  title: string;
  ar_text: string;
  ru_translation: string;
  audio_url: string | null;
  surah_number: number | null;
  surah_name_ar: string | null;
  surah_name_ru: string | null;
  ayah_from: number | null;
  ayah_to: number | null;
  collection_name: string | null;
  hadith_number: string | null;
  authenticity_grade: HadithGrade | null;
  graded_by_scholar: string | null;
  scholar_name: string | null;
  bibliography_ref: string | null;
  external_library: 'shamela' | 'turath' | 'print' | null;
  external_ref: string | null;
  aqeedah_checked: boolean;
  verification_status: 'draft' | 'verified' | 'rejected';
  reviewer_id: string | null;
  reviewed_at: string | null;
  reviewer_notes: string | null;
}

export interface Profile {
  id: string;
  full_name: string;
  role: UserRole;
  study_mode: StudyMode;
  current_level_id: number | null;
  current_module_id: number | null;
  placement_completed_at: string | null;
  onboarding_completed_at?: string | null;
  daily_goal: number | null;
  xp: number;
  streak: number;
  last_active: string | null;
  tz: string;
  lang: string;
  harakat_mode: HarakatMode;
  theme: string | null;
  theme_mode: 'auto' | 'light' | 'dark' | null;
}

export interface LessonBundle {
  lesson: Lesson;
  sections: LessonSection[];
  lines: DialogLine[];
  words: Array<Word & { is_new: boolean; context_note: string | null; examples: WordExample[] }>;
  grammar: GrammarBlock[];
  exercises: Exercise[];
  sources: IslamicSource[];
}
