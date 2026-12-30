import { mergeExercisePayload } from '../../core/api';
import { type AppLang, uiText } from '../../core/i18n';
import { sb } from '../../core/supabase';
import type { Exercise } from '../../domain/types';
import { settingsManager } from '../settings/SettingsManager';

export type GroupSection = 'male' | 'female' | null;
export type HomeworkType =
  | 'written'
  | 'mix'
  | 'grammar'
  | 'translate'
  | 'ar2ru'
  | 'reading'
  | 'listen_pick'
  | 'build_sentence'
  | 'ru2ar'
  | 'cards';

export interface StudyGroup {
  id: string;
  name: string;
  teacher_id: string;
  invite_code: string;
  current_level_id: number | null;
  section: GroupSection;
  archived_at: string | null;
  created_at: string;
}

export interface GradebookStudentRow {
  student_id: string;
  full_name: string;
  joined_at: string;
  xp: number;
  streak: number;
  last_active: string | null;
  current_level_id: number | null;
  level_title: string | null;
  lessons_completed: number;
  golden_lessons: number;
  avg_lesson_score: number;
  words_learned: number;
  words_learning: number;
  exams_passed: number;
  best_exam_score: number | null;
  hw_submitted: number;
  avg_quiz_score: number | null;
  written_checked: number;
  written_pending: number;
}

export interface HomeworkAssignment {
  id: string;
  group_id: string;
  lesson_id: number | null;
  lesson_ids?: number[] | null;
  title: string;
  type: HomeworkType;
  question_count: number;
  instructions: string | null;
  due_date: string | null;
  created_at: string;
}

export interface QuizSubmissionRow {
  id: string;
  assignment_id: string;
  student_id: string;
  score: number;
  answers: unknown;
  teacher_comment: string | null;
  submitted_at: string;
  profiles?: { full_name?: string } | null;
}

export interface WrittenSubmissionRow {
  id: string;
  assignment_id: string;
  student_id: string;
  files: string[];
  note: string | null;
  status: 'accepted' | 'redo' | 'checked';
  late: boolean;
  teacher_comment: string | null;
  submitted_at: string;
  updated_at: string;
  reviewed_at: string | null;
  profiles?: { full_name?: string } | null;
}

export interface SentMessageRow {
  id: string;
  sender_id: string;
  title: string;
  body: string;
  assignment_id: string | null;
  audience: 'all' | 'section' | 'group' | 'student';
  audience_ref: string | null;
  audience_label: string | null;
  created_at: string;
}

export interface InboxNotification {
  message_id: string;
  read_at: string | null;
  title: string;
  body: string;
  audience_label: string | null;
  assignment_id: string | null;
  created_at: string;
}

export const HW_TYPE_LABELS: Record<HomeworkType, string> = {
  written: '✍️ Письменная работа / фото тетради',
  mix: '🧩 Интерактивный тест по уроку (микс)',
  grammar: '📘 Грамматика (выбор и пропуски)',
  translate: '🌍 Перевод предложений (русский → арабский)',
  ar2ru: '📖 Словарь (арабский → русский и пары)',
  reading: '📄 Чтение и понимание текста',
  listen_pick: '🎧 Аудирование (Уровни 0–2)',
  build_sentence: '🧱 Сборка предложений (Уровни 0–2)',
  ru2ar: '🌍 Перевод (русский → арабский)',
  cards: '🧩 Интерактивный тест по уроку (микс)'
};

export const HW_CREATE_TYPES: HomeworkType[] = [
  'written',
  'mix',
  'grammar',
  'translate',
  'ar2ru',
  'reading',
  'listen_pick',
  'build_sentence'
];

export function sectionLabel(sec: GroupSection): string {
  if (sec === 'male') return 'Мужская группа';
  if (sec === 'female') return 'Женская группа';
  return 'Общая группа';
}

export function sectionLabelLocalized(lang: AppLang, sec: GroupSection): string {
  if (sec === 'male') return uiText(lang, 'hw_sec_male');
  if (sec === 'female') return uiText(lang, 'hw_sec_female');
  return uiText(lang, 'hw_sec_general');
}

export function hwTypeLabel(lang: AppLang, type: HomeworkType): string {
  const keyMap: Record<HomeworkType, Parameters<typeof uiText>[1]> = {
    written: 'hw_type_written',
    mix: 'hw_type_mix',
    grammar: 'hw_type_grammar',
    translate: 'hw_type_translate',
    ar2ru: 'hw_type_ar2ru',
    reading: 'hw_type_reading',
    listen_pick: 'hw_type_listen_pick',
    build_sentence: 'hw_type_build_sentence',
    ru2ar: 'hw_type_ru2ar',
    cards: 'hw_type_mix'
  };
  return uiText(lang, keyMap[type] ?? 'hw_type_mix');
}

// ============================================================================
// ПРЕПОДАВАТЕЛЬ / АДМИНИСТРАТОР
// ============================================================================

export async function fetchTeacherGroups(userId: string, isAdmin: boolean): Promise<StudyGroup[]> {
  let q = sb.from('groups').select('*').order('created_at', { ascending: false });
  if (!isAdmin) {
    q = q.eq('teacher_id', userId);
  }
  const { data, error } = await q;
  if (error) throw error;
  return (data ?? []) as StudyGroup[];
}

export async function createStudyGroup(params: {
  teacherId: string;
  name: string;
  section: GroupSection;
  currentLevelId: number | null;
}): Promise<StudyGroup> {
  const { data, error } = await sb
    .from('groups')
    .insert({
      teacher_id: params.teacherId,
      name: params.name.trim(),
      section: params.section,
      current_level_id: params.currentLevelId
    })
    .select('*')
    .single();
  if (error) throw error;
  return data as StudyGroup;
}

export async function updateStudyGroup(
  groupId: string,
  patch: Partial<Pick<StudyGroup, 'name' | 'section' | 'current_level_id' | 'archived_at'>>
): Promise<void> {
  const { error } = await sb.from('groups').update(patch).eq('id', groupId);
  if (error) throw error;
  if (patch.name) {
    await sb.from('chat_rooms').update({ title: patch.name.trim() }).eq('group_id', groupId);
  }
}

export async function deleteStudyGroup(groupId: string): Promise<void> {
  const { error } = await sb.from('groups').delete().eq('id', groupId);
  if (error) throw error;
}

export async function regenerateInviteCode(groupId: string): Promise<string> {
  const { data, error } = await sb.rpc('regenerate_group_invite_code', { p_group_id: groupId });
  if (error) throw error;
  return String(data || '');
}

export async function removeStudentFromGroup(groupId: string, studentId: string): Promise<void> {
  const { error } = await sb
    .from('group_members')
    .delete()
    .eq('group_id', groupId)
    .eq('student_id', studentId);
  if (error) throw error;
}

export async function setStudentLevel(studentId: string, levelId: number): Promise<void> {
  const { error } = await sb.rpc('teacher_set_student_level', {
    p_student_id: studentId,
    p_level_id: levelId
  });
  if (error) throw error;
}

export async function setGroupStudentsLevel(groupId: string, levelId: number): Promise<number> {
  const { data, error } = await sb.rpc('teacher_set_group_students_level', {
    p_group_id: groupId,
    p_level_id: levelId
  });
  if (error) throw error;
  return Number(data ?? 0);
}

export async function renameStudent(studentId: string, fullName: string): Promise<string> {
  const { data, error } = await sb.rpc('teacher_rename_student', {
    p_student_id: studentId,
    p_full_name: fullName
  });
  if (error) throw error;
  return String(data ?? fullName);
}

export async function transferStudentGroup(
  studentId: string,
  fromGroupId: string,
  toGroupId: string
): Promise<void> {
  const { error } = await sb.rpc('teacher_transfer_student_group', {
    p_student_id: studentId,
    p_from_group_id: fromGroupId,
    p_to_group_id: toGroupId
  });
  if (error) throw error;
}

export async function fetchGroupGradebook(groupId: string): Promise<GradebookStudentRow[]> {
  const { data, error } = await sb.rpc('get_group_gradebook', { p_group_id: groupId });
  if (error) throw error;
  return Array.isArray(data) ? (data as GradebookStudentRow[]) : [];
}

export async function fetchGroupAssignments(groupId: string): Promise<HomeworkAssignment[]> {
  const { data, error } = await sb
    .from('assignments')
    .select('*')
    .eq('group_id', groupId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as HomeworkAssignment[];
}

export async function createGroupAssignment(params: {
  groupId: string;
  lessonId: number | null;
  lessonIds?: number[] | null;
  title: string;
  type: HomeworkType;
  questionCount: number;
  instructions: string;
  dueDate: string | null;
  refBody: string;
  notify: boolean;
}): Promise<HomeworkAssignment> {
  const { data, error } = await sb.rpc('create_group_assignment', {
    p_group_id: params.groupId,
    p_lesson_id: params.lessonId,
    p_title: params.title,
    p_type: params.type,
    p_question_count: params.questionCount,
    p_instructions: params.instructions || null,
    p_due_date: params.dueDate || null,
    p_ref_body: params.refBody || null,
    p_notify: params.notify,
    p_lesson_ids: params.lessonIds && params.lessonIds.length > 0 ? params.lessonIds : null
  });
  if (error) throw error;
  return data as HomeworkAssignment;
}

export async function deleteGroupAssignment(assignmentId: string): Promise<void> {
  const { error } = await sb.from('assignments').delete().eq('id', assignmentId);
  if (error) throw error;
}

export async function fetchAssignmentSubmissions(assignmentId: string): Promise<{
  quiz: QuizSubmissionRow[];
  written: WrittenSubmissionRow[];
}> {
  const [qRes, wRes] = await Promise.all([
    sb
      .from('submissions')
      .select('*, profiles(full_name)')
      .eq('assignment_id', assignmentId)
      .order('submitted_at', { ascending: false }),
    sb
      .from('written_subs')
      .select('*, profiles(full_name)')
      .eq('assignment_id', assignmentId)
      .order('updated_at', { ascending: false })
  ]);
  if (qRes.error) throw qRes.error;
  if (wRes.error) throw wRes.error;
  return {
    quiz: (qRes.data ?? []) as unknown as QuizSubmissionRow[],
    written: (wRes.data ?? []) as unknown as WrittenSubmissionRow[]
  };
}

export async function reviewWrittenHomework(params: {
  submissionId: string;
  status: 'checked' | 'redo' | 'accepted';
  comment: string;
}): Promise<WrittenSubmissionRow> {
  const { data, error } = await sb.rpc('review_written_homework', {
    p_submission_id: params.submissionId,
    p_status: params.status,
    p_comment: params.comment
  });
  if (error) throw error;
  return data as WrittenSubmissionRow;
}

export async function updateQuizSubmissionComment(submissionId: string, comment: string): Promise<void> {
  const { error } = await sb
    .from('submissions')
    .update({ teacher_comment: comment.trim() || null })
    .eq('id', submissionId);
  if (error) throw error;
}

export async function createHomeworkSignedUrls(
  paths: string[]
): Promise<Array<{ path: string; url: string; name: string }>> {
  if (!paths.length) return [];
  const results: Array<{ path: string; url: string; name: string }> = [];
  for (const p of paths) {
    const { data } = await sb.storage.from('homework').createSignedUrl(p, 3600);
    if (data?.signedUrl) {
      const parts = p.split('/');
      results.push({
        path: p,
        url: data.signedUrl,
        name: parts[parts.length - 1] || 'Файл'
      });
    }
  }
  return results;
}

export async function sendTeacherAnnouncement(params: {
  title: string;
  body: string;
  audience: 'all' | 'section' | 'group' | 'student';
  audienceRef: string | null;
}): Promise<number> {
  const { data, error } = await sb.rpc('send_teacher_message', {
    p_title: params.title,
    p_body: params.body,
    p_audience: params.audience,
    p_audience_ref: params.audienceRef,
    p_assignment_id: null
  });
  if (error) throw error;

  // Параллельная отправка Push-уведомлений на iPhone / Android устройства получателей (если настроен FCM)
  void (async () => {
    try {
      let studentIds: string[] = [];
      if (params.audience === 'student' && params.audienceRef) {
        studentIds = [params.audienceRef];
      } else if (params.audience === 'group' && params.audienceRef) {
        const { data: gm } = await sb
          .from('group_members')
          .select('student_id')
          .eq('group_id', params.audienceRef);
        studentIds = (gm ?? []).map((x: { student_id: string }) => x.student_id);
      }
      if (studentIds.length > 0) {
        await sb.functions.invoke('send-push', {
          body: {
            student_ids: studentIds,
            title: params.title,
            body: params.body,
            data: { target: 'notifications', audience: params.audience }
          }
        });
      }
    } catch {
      // Push-доставка не блокирует внутриприложенческие уведомления
    }
  })();

  return Number(data ?? 0);
}

export async function fetchSentMessages(senderId: string): Promise<SentMessageRow[]> {
  const { data, error } = await sb
    .from('messages')
    .select('*')
    .eq('sender_id', senderId)
    .order('created_at', { ascending: false })
    .limit(25);
  if (error) throw error;
  return (data ?? []) as SentMessageRow[];
}

// ============================================================================
// УЧЕНИК: УЧЕБНЫЕ ГРУППЫ, ДОМАШНИЕ ЗАДАНИЯ И УВЕДОМЛЕНИЯ (КОЛОКОЛЬЧИК)
// ============================================================================

export interface StudentGroupBundle {
  groups: StudyGroup[];
  assignments: HomeworkAssignment[];
  quizSubs: Record<string, QuizSubmissionRow>;
  writtenSubs: Record<string, WrittenSubmissionRow>;
  refs: Record<string, string>;
}

export async function fetchStudentGroupsAndHomework(studentId: string): Promise<StudentGroupBundle> {
  const { data: gmRows, error: gmErr } = await sb
    .from('group_members')
    .select('group_id, groups(*)')
    .eq('student_id', studentId);
  if (gmErr) throw gmErr;

  const groups: StudyGroup[] = [];
  for (const r of (gmRows ?? []) as unknown as Array<{ groups: StudyGroup | null }>) {
    if (r.groups && !r.groups.archived_at) {
      groups.push(r.groups);
    }
  }

  if (!groups.length) {
    return { groups: [], assignments: [], quizSubs: {}, writtenSubs: {}, refs: {} };
  }

  const groupIds = groups.map((g) => g.id);
  const [asgRes, qRes, wRes, refRes] = await Promise.all([
    sb
      .from('assignments')
      .select('*')
      .in('group_id', groupIds)
      .order('created_at', { ascending: false }),
    sb.from('submissions').select('*').eq('student_id', studentId),
    sb.from('written_subs').select('*').eq('student_id', studentId),
    sb.from('assignment_refs').select('assignment_id, body')
  ]);

  const assignments = ((asgRes.data ?? []) as HomeworkAssignment[]);
  const quizSubs: Record<string, QuizSubmissionRow> = {};
  for (const q of (qRes.data ?? []) as QuizSubmissionRow[]) {
    quizSubs[q.assignment_id] = q;
  }
  const writtenSubs: Record<string, WrittenSubmissionRow> = {};
  for (const w of (wRes.data ?? []) as WrittenSubmissionRow[]) {
    writtenSubs[w.assignment_id] = w;
  }
  const refs: Record<string, string> = {};
  for (const rf of (refRes.data ?? []) as Array<{ assignment_id: string; body: string | null }>) {
    if (rf.body) refs[rf.assignment_id] = rf.body;
  }

  return { groups, assignments, quizSubs, writtenSubs, refs };
}

export async function leaveStudyGroup(groupId: string): Promise<void> {
  const { error } = await sb.rpc('leave_group', { p_group_id: groupId });
  if (error) throw error;
}

export async function fetchHomeworkQuestions(assignmentId: string): Promise<Exercise[]> {
  const { data, error } = await sb.rpc('get_homework_questions', { p_assignment_id: assignmentId });
  if (error) throw error;
  const qs = (data ?? []) as Exercise[];
  const activeLang = settingsManager.prefs.lang;
  if (activeLang === 'ru' || !qs.length) return qs;

  const { data: trRows } = await sb
    .from('translations')
    .select('entity_id, field, text')
    .eq('entity_type', 'exercise')
    .eq('lang', activeLang)
    .eq('status', 'published')
    .in('entity_id', qs.map((q) => String(q.id)));

  if (!trRows?.length) return qs;
  const map = new Map<string, string>();
  for (const r of trRows as Array<{ entity_id: string; field: string; text: string }>) {
    if (r.text) map.set(`${r.entity_id}:${r.field}`, r.text);
  }
  return qs.map((q) => ({
    ...q,
    prompt_ru: map.get(`${q.id}:prompt_ru`) ?? map.get(`${q.id}:text`) ?? q.prompt_ru,
    explanation: map.get(`${q.id}:explanation`) ?? q.explanation,
    payload: mergeExercisePayload(q.payload, map.get(`${q.id}:payload_json`))
  }));
}

export async function submitHomeworkQuiz(
  assignmentId: string,
  score: number,
  answers: unknown
): Promise<QuizSubmissionRow> {
  const { data, error } = await sb.rpc('submit_homework_quiz', {
    p_assignment_id: assignmentId,
    p_score: Math.round(score),
    p_answers: answers ?? []
  });
  if (error) throw error;
  return data as QuizSubmissionRow;
}

export async function uploadHomeworkFiles(
  studentId: string,
  assignmentId: string,
  fileList: FileList | File[]
): Promise<string[]> {
  const files = Array.from(fileList).slice(0, 10);
  const uploadedPaths: string[] = [];

  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    const safeName = f.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storagePath = `${studentId}/${assignmentId}/${Date.now()}_${i + 1}_${safeName}`;
    const { error } = await sb.storage.from('homework').upload(storagePath, f, {
      upsert: true,
      contentType: f.type || 'image/jpeg'
    });
    if (error) throw error;
    uploadedPaths.push(storagePath);
  }
  return uploadedPaths;
}

export async function submitWrittenHomework(params: {
  assignmentId: string;
  note: string;
  files: string[];
}): Promise<WrittenSubmissionRow> {
  const { data, error } = await sb.rpc('submit_written_homework', {
    p_assignment_id: params.assignmentId,
    p_note: params.note,
    p_files: params.files
  });
  if (error) throw error;
  return data as WrittenSubmissionRow;
}

export async function fetchStudentInbox(studentId: string): Promise<InboxNotification[]> {
  const { data, error } = await sb
    .from('message_recipients')
    .select('message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)')
    .eq('student_id', studentId)
    .order('message_id', { ascending: false })
    .limit(30);
  if (error) throw error;

  const items: InboxNotification[] = [];
  for (const r of (data ?? []) as unknown as Array<{
    message_id: string;
    read_at: string | null;
    messages: {
      title: string;
      body: string;
      audience_label: string | null;
      assignment_id: string | null;
      created_at: string;
    } | null;
  }>) {
    if (r.messages) {
      items.push({
        message_id: r.message_id,
        read_at: r.read_at,
        title: r.messages.title,
        body: r.messages.body,
        audience_label: r.messages.audience_label,
        assignment_id: r.messages.assignment_id,
        created_at: r.messages.created_at
      });
    }
  }
  items.sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
  return items;
}

export async function markNotificationRead(messageId: string): Promise<void> {
  await sb.rpc('mark_message_read', { p_message_id: messageId });
}

export async function markAllNotificationsRead(): Promise<void> {
  await sb.rpc('mark_all_messages_read');
}

export async function deleteNotification(messageId: string): Promise<void> {
  const { error } = await sb.rpc('delete_my_notification', { p_message_id: messageId });
  if (error) throw error;
}

export async function clearAllNotifications(): Promise<void> {
  const { error } = await sb.rpc('clear_my_notifications');
  if (error) throw error;
}
