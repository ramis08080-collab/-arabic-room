import { sb } from '../../core/supabase';

export const DEFAULT_LIVE_SERVER_URL = 'https://live.darulmaarif.ru';

export interface LiveStudentItem {
  id: string;
  name: string;
  group: string;
  on: boolean;
}

export interface LiveSectionAudience {
  mode: 'all' | 'selected';
  students: LiveStudentItem[];
}

export interface LiveAudienceState {
  male: LiveSectionAudience;
  female: LiveSectionAudience;
}

export interface LiveWhoamiClass {
  teacher_id: string;
  section: 'male' | 'female';
  group_name?: string;
  live: boolean;
}

export interface LiveWhoamiResponse {
  id: string;
  name: string;
  role: 'teacher' | 'student';
  app_role?: 'admin' | 'teacher' | 'student';
  sections?: Array<'male' | 'female'> | null;
  classes?: LiveWhoamiClass[] | null;
}

export async function fetchLiveServerUrl(): Promise<string> {
  const { data } = await sb
    .from('app_settings')
    .select('value')
    .eq('key', 'live_server_url')
    .maybeSingle();
  const val = (data as { value?: string } | null)?.value?.trim();
  return val ? val.replace(/\/+$/, '') : DEFAULT_LIVE_SERVER_URL;
}

export async function saveLiveServerUrl(url: string): Promise<string> {
  const { data, error } = await sb.rpc('set_live_server_url', { p_url: url });
  if (error) throw error;
  return String(data || DEFAULT_LIVE_SERVER_URL);
}

export async function fetchLiveWhoami(): Promise<LiveWhoamiResponse | null> {
  const { data, error } = await sb.rpc('live_whoami');
  if (error) throw error;
  return (data as LiveWhoamiResponse | null) ?? null;
}

export async function fetchLiveAudience(): Promise<LiveAudienceState> {
  const { data, error } = await sb.rpc('live_audience_get');
  if (error) throw error;
  const raw = (data ?? {}) as Partial<LiveAudienceState>;
  return {
    male: raw.male ?? { mode: 'all', students: [] },
    female: raw.female ?? { mode: 'all', students: [] }
  };
}

export async function saveLiveAudience(
  section: 'male' | 'female',
  mode: 'all' | 'selected',
  selectedIds: string[]
): Promise<void> {
  const { error } = await sb.rpc('live_audience_set', {
    p_section: section,
    p_mode: mode,
    p_ids: mode === 'selected' ? selectedIds : []
  });
  if (error) throw error;
}

export async function sendLiveNotify(params: {
  title: string;
  body: string;
  section: 'male' | 'female' | null;
}): Promise<number> {
  const { data, error } = await sb.rpc('live_notify', {
    p_title: params.title,
    p_body: params.body,
    p_section: params.section
  });
  if (error) throw error;
  const arr = Array.isArray(data) ? (data as Array<{ count?: number }>) : [];
  const totalNotified = arr.reduce((sum, item) => sum + Number(item.count ?? 0), 0);

  // Параллельно отправляем нативный Push с переходом прямо в Видеокласс (target: 'live')
  void (async () => {
    try {
      const aud = await fetchLiveAudience();
      const collect = (sec: LiveSectionAudience): string[] =>
        sec.students.filter((s) => sec.mode === 'all' || s.on).map((s) => s.id);
      const ids = new Set<string>();
      if (params.section === 'male' || params.section === null) {
        collect(aud.male).forEach((id) => ids.add(id));
      }
      if (params.section === 'female' || params.section === null) {
        collect(aud.female).forEach((id) => ids.add(id));
      }
      const studentIds = [...ids];
      if (studentIds.length > 0) {
        await sb.functions.invoke('send-push', {
          body: {
            student_ids: studentIds,
            title: params.title,
            body: params.body,
            data: { target: 'live' }
          }
        });
      }
    } catch {
      // не блокируем уведомления
    }
  })();

  return totalNotified;
}
