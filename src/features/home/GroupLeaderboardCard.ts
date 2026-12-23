import type { AppLang } from '../../core/i18n';
import { sb } from '../../core/supabase';
import { esc } from '../../ui/helpers';
import { settingsManager } from '../settings/SettingsManager';

type LeaderboardPeriod = 'week' | 'today' | 'all';

interface StudentGroupLite {
  id: string;
  name: string;
}

interface LeaderboardRow {
  rank: number;
  student_id: string;
  full_name: string;
  xp: number;
  words_learned: number;
  is_me: boolean;
}

const LB_I18N: Record<
  AppLang,
  {
    title: string;
    week: string;
    today: string;
    all: string;
    words: string;
    you: string;
    showAll: string;
    showTop: string;
    weekNote: string;
    todayNote: string;
    allNote: string;
    empty: string;
    loading: string;
  }
> = {
  ru: {
    title: 'Рейтинг группы',
    week: 'Неделя',
    today: 'Сегодня',
    all: 'Всё время',
    words: 'выучено слов',
    you: 'Вы',
    showAll: 'Показать всю группу',
    showTop: 'Свернуть до Топ-5',
    weekNote: 'Очки с понедельника. Каждую неделю рейтинг начинается заново.',
    todayNote: 'Очки, набранные учениками группы за сегодняшний день.',
    allNote: 'Общий рейтинг группы за всё время обучения.',
    empty: 'В группе пока нет участников.',
    loading: 'Загрузка рейтинга…'
  },
  tt: {
    title: 'Төркем рейтингы',
    week: 'Атна',
    today: 'Бүген',
    all: 'Бөтен вакыт',
    words: 'өйрәнелгән сүз',
    you: 'Сез',
    showAll: 'Бөтен төркемне күрсәтү',
    showTop: 'Топ-5 кә калдыру',
    weekNote: 'Очколар дүшәмбедән санала. Һәр атна саен рейтинг яңадан башлана.',
    todayNote: 'Төркем укучылары бүген җыйган очколар.',
    allNote: 'Бөтен уку дәверендәге гомуми төркем рейтингы.',
    empty: 'Төркемдә әлегә катнашучылар юк.',
    loading: 'Рейтинг йөкләнә…'
  },
  uz: {
    title: 'Guruh reytingi',
    week: 'Hafta',
    today: 'Bugun',
    all: 'Barcha vaqt',
    words: 'oʻrganilgan soʻz',
    you: 'Siz',
    showAll: 'Butun guruhni koʻrsatish',
    showTop: 'Top-5 ga yigʻish',
    weekNote: 'Ballar dushanbadan hisoblanadi. Har hafta reyting qaytadan boshlanadi.',
    todayNote: 'Guruh oʻquvchilari bugun toʻplagan ballar.',
    allNote: 'Barcha oʻqish davridagi umumiy guruh reytingi.',
    empty: 'Guruhda hozircha ishtirokchilar yoʻq.',
    loading: 'Reyting yuklanmoqda…'
  },
  'uz-Cyrl': {
    title: 'Гуруҳ рейтинги',
    week: 'Ҳафта',
    today: 'Бугун',
    all: 'Барча вақт',
    words: 'ўрганилган сўз',
    you: 'Сиз',
    showAll: 'Бутун гуруҳни кўрсатиш',
    showTop: 'Топ-5 га йиғиш',
    weekNote: 'Баллар душанбадан ҳисобланади. Ҳар ҳафта рейтинг қайтадан бошланади.',
    todayNote: 'Гуруҳ ўқувчилари бугун тўплаган баллар.',
    allNote: 'Барча ўқиш давридаги умумий гуруҳ рейтинги.',
    empty: 'Гуруҳда ҳозирча иштирокчилар йўқ.',
    loading: 'Рейтинг юкланмоқда…'
  },
  tg: {
    title: 'Рейтинги гурӯҳ',
    week: 'Ҳафта',
    today: 'Имрӯз',
    all: 'Ҳама вақт',
    words: 'калимаи омӯхташуда',
    you: 'Шумо',
    showAll: 'Нишон додани тамоми гурӯҳ',
    showTop: 'Ҷамъ кардан то Топ-5',
    weekNote: 'Имтиёзҳо аз рӯзи душанбе ҳисоб мешаванд. Ҳар ҳафта рейтинг аз нав оғоз мешавад.',
    todayNote: 'Имтиёзҳое, ки шогирдони гурӯҳ имрӯз ба даст овардаанд.',
    allNote: 'Рейтинги умумии гурӯҳ барои тамоми давраи омӯзиш.',
    empty: 'Дар гурӯҳ ҳанӯз иштирокчиён нестанд.',
    loading: 'Боркунии рейтинг…'
  }
};

function rankBadge(rank: number): string {
  if (rank === 1) return '🥇';
  if (rank === 2) return '🥈';
  if (rank === 3) return '🥉';
  return String(rank);
}

export async function mountGroupLeaderboardCard(
  container: HTMLElement,
  userId: string | null
): Promise<void> {
  if (!userId) {
    container.innerHTML = '';
    return;
  }

  const { data: memData, error: memErr } = await sb
    .from('group_members')
    .select('group_id, groups(id, name, archived_at)')
    .eq('student_id', userId);

  if (memErr || !memData?.length) {
    container.innerHTML = '';
    return;
  }

  const groups: StudentGroupLite[] = [];
  for (const row of memData as unknown as Array<{
    group_id: string;
    groups?: { id: string; name: string; archived_at: string | null } | null;
  }>) {
    if (row.groups && !row.groups.archived_at) {
      groups.push({ id: row.groups.id, name: row.groups.name });
    }
  }

  if (!groups.length) {
    container.innerHTML = '';
    return;
  }

  let selectedGroupId = groups[0].id;
  let period: LeaderboardPeriod = 'week';
  let expanded = false;
  let rows: LeaderboardRow[] = [];
  let loading = true;

  const loadRows = async (): Promise<void> => {
    loading = true;
    draw();
    const { data, error } = await sb.rpc('get_group_leaderboard', {
      p_group_id: selectedGroupId,
      p_period: period
    });
    loading = false;
    rows = !error && Array.isArray(data) ? (data as LeaderboardRow[]) : [];
    draw();
  };

  const renderRow = (r: LeaderboardRow, L: (typeof LB_I18N)[AppLang], highlightMe: boolean): string => {
    const borderStyle = highlightMe
      ? 'border-color:var(--gold);background:rgba(228,173,59,.14)'
      : 'border-color:var(--border);background:var(--bg)';
    const displayName = r.is_me ? `${r.full_name} (${L.you})` : r.full_name;
    return `
      <div class="row" style="justify-content:space-between;padding:10px 14px;border-radius:14px;border:1px solid;${borderStyle}">
        <div class="row" style="gap:12px;min-width:0">
          <div style="min-width:26px;text-align:center;font-weight:800;font-size:${r.rank <= 3 ? '18px' : '15px'}">
            ${rankBadge(r.rank)}
          </div>
          <div style="min-width:0">
            <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(displayName)}</div>
            <div class="small muted">${esc(L.words)}: ${r.words_learned}</div>
          </div>
        </div>
        <div style="font-weight:800;font-size:17px;color:${highlightMe ? 'var(--gold)' : 'var(--brand)'};flex-shrink:0">
          ${r.xp}
        </div>
      </div>
    `;
  };

  const draw = (): void => {
    const L = LB_I18N[settingsManager.prefs.lang] || LB_I18N.ru;
    const curGroup = groups.find((g) => g.id === selectedGroupId) ?? groups[0];
    const topRows = expanded ? rows : rows.slice(0, 5);
    const myRow = rows.find((r) => r.is_me);
    const showMySeparate = !expanded && myRow && !topRows.some((r) => r.is_me);
    const periodNote = period === 'week' ? L.weekNote : period === 'today' ? L.todayNote : L.allNote;

    container.innerHTML = `
      <section class="card" style="margin-top:16px;margin-bottom:16px">
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <h3 style="margin:0;font-size:19px">🏆 ${esc(L.title)} «${esc(curGroup.name)}»</h3>
          ${
            groups.length > 1
              ? `<select id="lb-group-select" class="admin-select" style="width:auto;padding:4px 10px;font-size:13px">
                   ${groups
                     .map((g) => `<option value="${g.id}" ${g.id === selectedGroupId ? 'selected' : ''}>${esc(g.name)}</option>`)
                     .join('')}
                 </select>`
              : ''
          }
        </div>

        <div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap">
          <button type="button" class="seg-btn ${period === 'week' ? 'active' : ''}" data-lb-period="week">${esc(L.week)}</button>
          <button type="button" class="seg-btn ${period === 'today' ? 'active' : ''}" data-lb-period="today">${esc(L.today)}</button>
          <button type="button" class="seg-btn ${period === 'all' ? 'active' : ''}" data-lb-period="all">${esc(L.all)}</button>
        </div>

        ${
          loading
            ? `<p class="small muted" style="margin:0">${esc(L.loading)}</p>`
            : rows.length === 0
            ? `<p class="small muted" style="margin:0">${esc(L.empty)}</p>`
            : `
          <div class="list-stack" style="gap:8px">
            ${topRows.map((r) => renderRow(r, L, r.is_me)).join('')}
            ${showMySeparate && myRow ? `<div style="margin-top:4px">${renderRow(myRow, L, true)}</div>` : ''}
          </div>
          ${
            rows.length > 5
              ? `<button type="button" class="btn outline sm" id="lb-toggle-all" style="margin-top:10px;width:100%">
                   ${esc(expanded ? L.showTop : `${L.showAll} (${rows.length})`)}
                 </button>`
              : ''
          }
          <p class="small muted" style="margin:10px 0 0">${esc(periodNote)}</p>
        `
        }
      </section>
    `;

    container.querySelector<HTMLSelectElement>('#lb-group-select')?.addEventListener('change', (ev) => {
      selectedGroupId = (ev.target as HTMLSelectElement).value || groups[0].id;
      expanded = false;
      void loadRows();
    });

    container.querySelectorAll<HTMLElement>('[data-lb-period]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = (btn.dataset.lbPeriod as LeaderboardPeriod) || 'week';
        if (next === period) return;
        period = next;
        void loadRows();
      });
    });

    container.querySelector('#lb-toggle-all')?.addEventListener('click', () => {
      expanded = !expanded;
      draw();
    });
  };

  await loadRows();
}
