import { esc } from '../../ui/helpers';
import {
  fetchStudentInbox,
  markAllNotificationsRead,
  markNotificationRead,
  type InboxNotification
} from '../teacher/teacherApi';

export const ICON_BELL = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`;

export async function openNotificationsModal(opts: {
  studentId: string;
  onUnreadChanged: (unreadCount: number) => void;
  onOpenHomework: () => void;
  onOpenLive?: () => void;
}): Promise<void> {
  document.getElementById('ar-notif-backdrop')?.remove();

  const backdrop = document.createElement('div');
  backdrop.id = 'ar-notif-backdrop';
  backdrop.className = 'settings-backdrop';
  backdrop.innerHTML = `
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top">✕</button>
      </div>
      <div id="notif-body-slot">
        <p class="small muted">Загрузка уведомлений…</p>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const close = (): void => {
    backdrop.remove();
  };

  backdrop.addEventListener('click', (ev) => {
    if (ev.target === backdrop) close();
  });
  backdrop.querySelector('#notif-close-top')?.addEventListener('click', close);

  const bodySlot = backdrop.querySelector<HTMLElement>('#notif-body-slot');
  if (!bodySlot) return;

  let items: InboxNotification[] = [];

  const drawList = (): void => {
    const unread = items.filter((x) => !x.read_at).length;
    opts.onUnreadChanged(unread);

    if (!items.length) {
      bodySlot.innerHTML = `
        <p class="small muted" style="margin:8px 0 16px">
          У вас пока нет уведомлений. Здесь будут появляться сообщения от преподавателя, новые домашние задания и результаты проверки ваших письменных работ.
        </p>
        <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
      `;
      bodySlot.querySelector('#notif-done-btn')?.addEventListener('click', close);
      return;
    }

    bodySlot.innerHTML = `
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <span class="small muted">Непрочитанных: <b>${unread}</b></span>
        ${
          unread > 0
            ? `<button type="button" class="btn outline sm" id="notif-read-all">Отметить все прочитанными</button>`
            : ''
        }
      </div>
      <div class="list-stack" style="max-height:58vh;overflow-y:auto;margin-bottom:14px">
        ${items
          .map((n) => {
            const isUnread = !n.read_at;
            return `
              <div
                class="notif-card ${isUnread ? 'unread' : ''}"
                data-notif-id="${esc(n.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${
                  isUnread ? 'var(--brand)' : 'var(--border)'
                };background:${isUnread ? 'var(--brand-soft)' : 'var(--bg)'}"
              >
                <div class="row" style="justify-content:space-between;margin-bottom:4px">
                  <div class="row" style="gap:6px">
                    ${isUnread ? '<span class="badge ok">Новое</span>' : ''}
                    ${n.audience_label ? `<span class="badge">${esc(n.audience_label)}</span>` : ''}
                  </div>
                  <span class="small muted">${new Date(n.created_at).toLocaleString('ru-RU', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</span>
                </div>
                <div style="font-weight:800;margin-bottom:4px">${esc(n.title)}</div>
                ${n.body ? `<div class="small" style="white-space:pre-wrap;opacity:.92">${esc(n.body)}</div>` : ''}
                ${
                  n.assignment_id
                    ? `<div style="margin-top:8px">
                         <button type="button" class="btn sm" data-goto-hw="${esc(n.message_id)}">Открыть задание →</button>
                       </div>`
                    : (n.audience_label && n.audience_label.includes('эфир')) || n.body.includes('#live')
                    ? `<div style="margin-top:8px">
                         <button type="button" class="btn gold sm" data-goto-live="${esc(n.message_id)}">📹 Войти в прямой эфир →</button>
                       </div>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
      <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
    `;

    bodySlot.querySelector('#notif-done-btn')?.addEventListener('click', close);

    bodySlot.querySelector('#notif-read-all')?.addEventListener('click', async () => {
      await markAllNotificationsRead();
      const nowIso = new Date().toISOString();
      items = items.map((x) => ({ ...x, read_at: x.read_at || nowIso }));
      drawList();
    });

    bodySlot.querySelectorAll<HTMLElement>('[data-notif-id]').forEach((card) => {
      card.addEventListener('click', async () => {
        const mid = card.dataset.notifId || '';
        const found = items.find((x) => x.message_id === mid);
        if (found && !found.read_at) {
          found.read_at = new Date().toISOString();
          await markNotificationRead(mid);
          drawList();
        }
      });
    });

    bodySlot.querySelectorAll<HTMLElement>('[data-goto-hw]').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const mid = btn.dataset.gotoHw || '';
        await markNotificationRead(mid);
        opts.onUnreadChanged(items.filter((x) => !x.read_at && x.message_id !== mid).length);
        close();
        opts.onOpenHomework();
      });
    });

    bodySlot.querySelectorAll<HTMLElement>('[data-goto-live]').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const mid = btn.dataset.gotoLive || '';
        await markNotificationRead(mid);
        opts.onUnreadChanged(items.filter((x) => !x.read_at && x.message_id !== mid).length);
        close();
        if (opts.onOpenLive) opts.onOpenLive();
      });
    });
  };

  try {
    items = await fetchStudentInbox(opts.studentId);
    drawList();
  } catch (err) {
    bodySlot.innerHTML = `<p class="small muted">Не удалось загрузить уведомления: ${esc((err as Error).message)}</p>`;
  }
}
