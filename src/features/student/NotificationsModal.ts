import { isBrowserOnline } from '../../core/offlineManager';
import { esc } from '../../ui/helpers';
import {
  clearAllNotifications,
  deleteNotification,
  fetchStudentInbox,
  markAllNotificationsRead,
  markNotificationRead,
  type InboxNotification
} from '../teacher/teacherApi';

export const ICON_BELL = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`;

const ICON_TRASH = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`;

function getInboxCacheKey(studentId: string): string {
  return `ar_inbox_cache_${studentId}`;
}

function readCachedInbox(studentId: string): InboxNotification[] | null {
  try {
    const raw = localStorage.getItem(getInboxCacheKey(studentId));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as InboxNotification[]) : null;
  } catch {
    return null;
  }
}

function saveCachedInbox(studentId: string, items: InboxNotification[]): void {
  try {
    localStorage.setItem(getInboxCacheKey(studentId), JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export async function openNotificationsModal(opts: {
  studentId: string;
  onUnreadChanged: (unreadCount: number) => void;
  onOpenHomework: () => void;
  onOpenLive?: () => void;
}): Promise<void> {
  document.getElementById('ar-notif-backdrop')?.remove();

  const cachedItems = readCachedInbox(opts.studentId);
  let items: InboxNotification[] = cachedItems ? [...cachedItems] : [];

  const backdrop = document.createElement('div');
  backdrop.id = 'ar-notif-backdrop';
  backdrop.className = 'settings-backdrop';
  backdrop.innerHTML = `
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top" aria-label="Закрыть">✕</button>
      </div>
      <div id="notif-body-slot"></div>
    </div>
  `;

  const close = (): void => {
    backdrop.remove();
  };

  backdrop.addEventListener('click', (ev) => {
    if (ev.target === backdrop) close();
  });
  backdrop.querySelector('#notif-close-top')?.addEventListener('click', close);

  const bodySlot = backdrop.querySelector<HTMLElement>('#notif-body-slot');
  if (!bodySlot) return;

  const drawList = (loading = false): void => {
    const unread = items.filter((x) => !x.read_at).length;
    opts.onUnreadChanged(unread);

    if (loading && items.length === 0) {
      bodySlot.innerHTML = `
        <p class="small muted" style="margin:8px 0 16px">Загрузка уведомлений…</p>
        <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
      `;
      bodySlot.querySelector('#notif-done-btn')?.addEventListener('click', close);
      return;
    }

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
      <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px">
        <span class="small muted">Непрочитанных: <b>${unread}</b></span>
        <div class="row" style="gap:6px">
          ${
            unread > 0
              ? `<button type="button" class="btn outline sm" id="notif-read-all">Прочитать все</button>`
              : ''
          }
          <button type="button" class="btn outline sm" id="notif-clear-all" style="color:var(--danger);border-color:color-mix(in srgb, var(--danger) 35%, var(--border))">Очистить все</button>
        </div>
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
                <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
                  <div class="row" style="gap:6px;flex-wrap:wrap;min-width:0">
                    ${isUnread ? '<span class="badge ok">Новое</span>' : ''}
                    ${n.audience_label ? `<span class="badge">${esc(n.audience_label)}</span>` : ''}
                  </div>
                  <div class="row" style="gap:8px;flex-shrink:0;align-items:center">
                    <span class="small muted">${new Date(n.created_at).toLocaleString('ru-RU', {
                      day: '2-digit',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}</span>
                    <button
                      type="button"
                      class="notif-del-btn"
                      data-del-notif="${esc(n.message_id)}"
                      title="Удалить уведомление"
                      aria-label="Удалить уведомление"
                      style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--muted);cursor:pointer;padding:0"
                    >${ICON_TRASH}</button>
                  </div>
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
      const nowIso = new Date().toISOString();
      items = items.map((x) => ({ ...x, read_at: x.read_at || nowIso }));
      saveCachedInbox(opts.studentId, items);
      drawList();
      if (isBrowserOnline()) {
        await markAllNotificationsRead().catch(() => {});
      }
    });

    bodySlot.querySelector('#notif-clear-all')?.addEventListener('click', async () => {
      items = [];
      saveCachedInbox(opts.studentId, items);
      drawList();
      if (isBrowserOnline()) {
        await clearAllNotifications().catch(() => {});
      }
    });

    bodySlot.querySelectorAll<HTMLElement>('[data-del-notif]').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const mid = btn.dataset.delNotif || '';
        if (!mid) return;
        items = items.filter((x) => x.message_id !== mid);
        saveCachedInbox(opts.studentId, items);
        drawList();
        if (isBrowserOnline()) {
          await deleteNotification(mid).catch(() => {});
        }
      });
    });

    bodySlot.querySelectorAll<HTMLElement>('[data-notif-id]').forEach((card) => {
      card.addEventListener('click', async () => {
        const mid = card.dataset.notifId || '';
        const found = items.find((x) => x.message_id === mid);
        if (found && !found.read_at) {
          found.read_at = new Date().toISOString();
          saveCachedInbox(opts.studentId, items);
          drawList();
          if (isBrowserOnline()) {
            await markNotificationRead(mid).catch(() => {});
          }
        }
      });
    });

    bodySlot.querySelectorAll<HTMLElement>('[data-goto-hw]').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const mid = btn.dataset.gotoHw || '';
        const found = items.find((x) => x.message_id === mid);
        if (found && !found.read_at) {
          found.read_at = new Date().toISOString();
          saveCachedInbox(opts.studentId, items);
        }
        opts.onUnreadChanged(items.filter((x) => !x.read_at && x.message_id !== mid).length);
        close();
        if (isBrowserOnline()) void markNotificationRead(mid).catch(() => {});
        opts.onOpenHomework();
      });
    });

    bodySlot.querySelectorAll<HTMLElement>('[data-goto-live]').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const mid = btn.dataset.gotoLive || '';
        const found = items.find((x) => x.message_id === mid);
        if (found && !found.read_at) {
          found.read_at = new Date().toISOString();
          saveCachedInbox(opts.studentId, items);
        }
        opts.onUnreadChanged(items.filter((x) => !x.read_at && x.message_id !== mid).length);
        close();
        if (isBrowserOnline()) void markNotificationRead(mid).catch(() => {});
        if (opts.onOpenLive) opts.onOpenLive();
      });
    });
  };

  // Рисуем содержимое СРАЗУ до добавления в DOM — окно открывается целиком за 0 мс без скачка!
  drawList(cachedItems === null && isBrowserOnline());
  document.body.appendChild(backdrop);

  if (!isBrowserOnline()) return;

  try {
    const fresh = await fetchStudentInbox(opts.studentId);
    const prevSig = JSON.stringify(items);
    const nextSig = JSON.stringify(fresh);
    items = fresh;
    saveCachedInbox(opts.studentId, items);
    if (backdrop.isConnected && (cachedItems === null || prevSig !== nextSig)) {
      drawList(false);
    } else {
      opts.onUnreadChanged(items.filter((x) => !x.read_at).length);
    }
  } catch (err) {
    if (cachedItems === null && backdrop.isConnected) {
      const msg = String((err as Error)?.message || '').toLowerCase();
      const offline = !isBrowserOnline() || msg.includes('load failed') || msg.includes('failed to fetch');
      if (offline) {
        drawList(false);
      } else {
        bodySlot.innerHTML = `
          <p class="small muted">Не удалось загрузить уведомления: ${esc((err as Error).message)}</p>
          <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
        `;
        bodySlot.querySelector('#notif-done-btn')?.addEventListener('click', close);
      }
    }
  }
}
