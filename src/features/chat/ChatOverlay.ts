import { esc } from '../../ui/helpers';
import { settingsManager } from '../settings/SettingsManager';
import {
  deleteChatMessage,
  editChatMessage,
  fetchChatContacts,
  fetchChatMessages,
  fetchMyChatRooms,
  markChatRoomRead,
  openDirectChat,
  sendChatMessage,
  setChatRoomPinned,
  setChatRoomTeacherOnly,
  subscribeChatRealtime,
  toggleChatReaction,
  type ChatContact,
  type ChatMessage,
  type ChatRoom
} from './chatApi';
import { chatText } from './chatI18n';

export const ICON_CHAT = `
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
</svg>
`;

const QUICK_REACTIONS = ['👍', '❤️', '🤲', '✅', '👏', '✨'];

const EMOJI_PALETTE = [
  '👋', '😊', '🙂', '😁', '😄', '😅', '🤗', '🤔',
  '👍', '👏', '🙌', '🤝', '🤲', '❤️', '💚', '⭐',
  '✨', '🔥', '✅', '📌', '📖', '📚', '✍️', '📝',
  '🕌', '🌙', '☀️', '🌟', '💡', '🎯', '🎓', '🏆',
  '💐', '🌹', '🙏', '👌'
];

function formatTime(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

function formatDayLabel(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'long' });
  } catch {
    return '';
  }
}

function formatShortTime(iso: string | null): string {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    const now = new Date();
    const sameDay =
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate();
    return sameDay
      ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : d.toLocaleDateString([], { day: '2-digit', month: '2-digit' });
  } catch {
    return '';
  }
}

function isArabicHeavy(text: string): boolean {
  const ar = (text.match(/[\u0600-\u06FF]/g) || []).length;
  return ar > 0 && ar >= text.trim().length * 0.35;
}

function initials(name: string): string {
  const clean = (name || '?').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase();
}

export interface OpenChatOptions {
  userId: string;
  onUnreadChanged: (totalUnread: number) => void;
}

let activeOverlayCleanup: (() => void) | null = null;

export function closeChatOverlay(): void {
  if (activeOverlayCleanup) {
    activeOverlayCleanup();
    activeOverlayCleanup = null;
  }
}

export function openChatOverlay(opts: OpenChatOptions): void {
  closeChatOverlay();

  const overlay = document.createElement('div');
  overlay.className = 'chat-fullscreen';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  document.body.appendChild(overlay);
  const prevOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';

  let rooms: ChatRoom[] = [];
  let contacts: ChatContact[] = [];
  let messages: ChatMessage[] = [];
  let activeRoomId: string | null = null;
  let showContacts = false;
  let loadingRooms = true;
  let loadingMessages = false;
  let sending = false;
  let selectedMsgId: string | null = null;
  let replyTo: ChatMessage | null = null;
  let editingMsg: ChatMessage | null = null;
  let emojiOpen = false;
  let draftText = '';
  let errorBanner: string | null = null;
  let closed = false;

  const isDesktop = () => window.innerWidth >= 768;

  const notifyUnread = () => {
    const total = rooms.reduce((acc, r) => acc + (r.unread_count || 0), 0);
    opts.onUnreadChanged(total);
  };

  const getActiveRoom = (): ChatRoom | null =>
    rooms.find((r) => r.room_id === activeRoomId) ?? null;

  const scrollMessagesToBottom = (force = false) => {
    const feed = overlay.querySelector<HTMLElement>('#chat-feed');
    if (!feed) return;
    if (force) {
      feed.scrollTop = feed.scrollHeight;
      return;
    }
    const distFromBottom = feed.scrollHeight - feed.scrollTop - feed.clientHeight;
    if (distFromBottom < 140) {
      feed.scrollTop = feed.scrollHeight;
    }
  };

  const loadRooms = async (silent = false) => {
    if (!silent) {
      loadingRooms = true;
      render();
    }
    try {
      rooms = await fetchMyChatRooms();
      if (closed) return;
      loadingRooms = false;
      if (!activeRoomId && isDesktop() && rooms.length > 0) {
        activeRoomId = rooms[0].room_id;
        void loadMessages(activeRoomId, false, true);
      }
      notifyUnread();
      render();
    } catch (err) {
      if (closed) return;
      loadingRooms = false;
      errorBanner = (err as Error).message;
      render();
    }
  };

  const loadMessages = async (roomId: string, silent = false, forceScroll = false) => {
    if (!silent) {
      loadingMessages = true;
      render();
    }
    try {
      const prevFeed = overlay.querySelector<HTMLElement>('#chat-feed');
      const wasNearBottom =
        !prevFeed || prevFeed.scrollHeight - prevFeed.scrollTop - prevFeed.clientHeight < 140;

      const rows = await fetchChatMessages(roomId, 120);
      if (closed || activeRoomId !== roomId) return;
      messages = rows;
      loadingMessages = false;

      // Mark read in DB and zero local badge for active room
      const curRoom = rooms.find((r) => r.room_id === roomId);
      if (curRoom && curRoom.unread_count > 0) {
        curRoom.unread_count = 0;
        notifyUnread();
      }
      void markChatRoomRead(roomId);
      render();
      if (forceScroll || wasNearBottom) {
        requestAnimationFrame(() => scrollMessagesToBottom(true));
      }
    } catch (err) {
      if (closed) return;
      loadingMessages = false;
      errorBanner = (err as Error).message;
      render();
    }
  };

  const selectRoom = async (roomId: string) => {
    activeRoomId = roomId;
    showContacts = false;
    selectedMsgId = null;
    replyTo = null;
    editingMsg = null;
    emojiOpen = false;
    errorBanner = null;
    await loadMessages(roomId, false, true);
  };

  const openContactsPicker = async () => {
    showContacts = true;
    render();
    try {
      contacts = await fetchChatContacts();
      if (!closed) render();
    } catch (err) {
      errorBanner = (err as Error).message;
      if (!closed) render();
    }
  };

  const handleSend = async () => {
    const room = getActiveRoom();
    if (!room || sending) return;
    const text = draftText.trim();
    if (!text) return;

    sending = true;
    errorBanner = null;
    render();

    try {
      if (editingMsg) {
        await editChatMessage(editingMsg.id, text);
        editingMsg = null;
      } else {
        await sendChatMessage(room.room_id, text, replyTo?.id ?? null);
        replyTo = null;
      }
      draftText = '';
      emojiOpen = false;
      sending = false;
      await Promise.all([loadMessages(room.room_id, true, true), loadRooms(true)]);
    } catch (err) {
      sending = false;
      errorBanner = (err as Error).message;
      render();
    }
  };

  const renderSidebar = (): string => {
    const L = chatText(settingsManager.prefs.lang);
    const groupRooms = rooms.filter((r) => r.kind === 'group');
    const directRooms = rooms.filter((r) => r.kind === 'direct');

    const renderRoomItem = (r: ChatRoom): string => {
      const isActive = r.room_id === activeRoomId;
      const isTeacherPeer = r.peer_role === 'teacher' || r.peer_role === 'admin';
      const avatarText = r.kind === 'group' ? '👥' : initials(r.title);
      return `
        <button type="button" class="chat-room-item ${isActive ? 'active' : ''}" data-open-room="${r.room_id}">
          <div class="chat-avatar ${r.kind === 'group' ? 'is-group' : isTeacherPeer ? 'is-teacher' : ''}">
            ${esc(avatarText)}
          </div>
          <div class="chat-room-meta">
            <div class="chat-room-top">
              <span class="chat-room-title">
                ${esc(r.title)}
                ${
                  r.kind === 'direct' && isTeacherPeer
                    ? `<span class="chat-role-pill">${esc(r.peer_role === 'admin' ? L.adminBadge : L.teacherBadge)}</span>`
                    : ''
                }
              </span>
              <span class="chat-room-time">${esc(formatShortTime(r.last_message_at))}</span>
            </div>
            <div class="chat-room-bottom">
              <span class="chat-room-preview">${esc(r.last_message_preview || r.subtitle)}</span>
              ${r.unread_count > 0 ? `<span class="chat-unread-pill">${r.unread_count > 99 ? '99+' : r.unread_count}</span>` : ''}
            </div>
          </div>
        </button>
      `;
    };

    return `
      <aside class="chat-sidebar ${activeRoomId ? 'mobile-hidden' : ''}">
        <div class="chat-topbar">
          <div class="row" style="gap:8px;min-width:0">
            <span class="chat-topbar-icon">${ICON_CHAT}</span>
            <h2 class="chat-topbar-title">${esc(showContacts ? L.contactsTitle : L.chatTitle)}</h2>
          </div>
          <div class="row" style="gap:6px">
            ${
              showContacts
                ? `<button type="button" class="chat-icon-btn" id="chat-contacts-back" title="${esc(L.back)}">←</button>`
                : `<button type="button" class="btn sm" id="chat-new-dm-btn">${esc(L.newDirectBtn)}</button>`
            }
            <button type="button" class="chat-close-btn chat-close-mobile-only" id="chat-close-sidebar" title="${esc(L.close)}" aria-label="${esc(L.close)}">✕</button>
          </div>
        </div>

        ${errorBanner && !activeRoomId ? `<div class="chat-error-bar">${esc(errorBanner)}</div>` : ''}

        <div class="chat-sidebar-scroll">
          ${
            showContacts
              ? contacts.length === 0
                ? `<p class="small muted" style="padding:20px;text-align:center">${esc(L.contactsEmpty)}</p>`
                : contacts
                    .map(
                      (c) => `
                      <button type="button" class="chat-room-item" data-start-dm="${c.user_id}">
                        <div class="chat-avatar ${c.is_teacher ? 'is-teacher' : ''}">${esc(initials(c.full_name))}</div>
                        <div class="chat-room-meta">
                          <div class="chat-room-top">
                            <span class="chat-room-title">
                              ${esc(c.full_name)}
                              ${c.is_teacher ? `<span class="chat-role-pill">${esc(L.teacherBadge)}</span>` : ''}
                            </span>
                          </div>
                          <div class="chat-room-bottom">
                            <span class="chat-room-preview">${esc(c.group_name)}</span>
                          </div>
                        </div>
                      </button>
                    `
                    )
                    .join('')
              : loadingRooms
              ? `<p class="small muted" style="padding:24px;text-align:center">${esc(L.loading)}</p>`
              : rooms.length === 0
              ? `<p class="small muted" style="padding:24px;text-align:center">${esc(L.emptyRooms)}</p>`
              : `
                ${
                  groupRooms.length > 0
                    ? `<div class="chat-section-label">${esc(L.groupChats)}</div>
                       ${groupRooms.map(renderRoomItem).join('')}`
                    : ''
                }
                ${
                  directRooms.length > 0
                    ? `<div class="chat-section-label">${esc(L.directChats)}</div>
                       ${directRooms.map(renderRoomItem).join('')}`
                    : ''
                }
              `
          }
        </div>
      </aside>
    `;
  };

  const renderConversation = (): string => {
    const L = chatText(settingsManager.prefs.lang);
    const room = getActiveRoom();

    if (!room) {
      return `
        <main class="chat-main mobile-hidden">
          <div class="chat-topbar">
            <span></span>
            <button type="button" class="chat-close-btn" id="chat-close-main" title="${esc(L.close)}" aria-label="${esc(L.close)}">✕</button>
          </div>
          <div class="chat-empty-state">
            <div style="font-size:40px;margin-bottom:8px">💬</div>
            <p class="muted">${esc(L.selectChatHint)}</p>
          </div>
        </main>
      `;
    }

    const canSend = room.kind === 'direct' || !room.teacher_only || room.can_moderate;
    const isTeacherPeer = room.peer_role === 'teacher' || room.peer_role === 'admin';

    let lastDay = '';
    const msgHtml = messages
      .map((m) => {
        const dayLabel = formatDayLabel(m.created_at);
        const daySep = dayLabel && dayLabel !== lastDay ? `<div class="chat-day-sep"><span>${esc(dayLabel)}</span></div>` : '';
        lastDay = dayLabel;

        const isMine = m.sender_id === opts.userId;
        const isTeacherSender = m.sender_role === 'teacher' || m.sender_role === 'admin';
        const isSelected = selectedMsgId === m.id;
        const arDir = isArabicHeavy(m.body) ? 'rtl' : 'auto';

        const reactionEntries = Object.entries(m.reactions || {}).filter(
          ([, uids]) => Array.isArray(uids) && uids.length > 0
        );

        return `
          ${daySep}
          <div class="chat-msg-row ${isMine ? 'mine' : 'theirs'}">
            <div class="chat-bubble ${isMine ? 'mine' : 'theirs'} ${isTeacherSender && !isMine ? 'is-teacher' : ''} ${isSelected ? 'selected' : ''}" data-select-msg="${m.id}">
              ${
                !isMine && room.kind === 'group'
                  ? `<div class="chat-sender-line">
                       <span class="chat-sender-name">${esc(m.sender_name)}</span>
                       ${
                         isTeacherSender
                           ? `<span class="chat-role-pill">${esc(m.sender_role === 'admin' ? L.adminBadge : L.teacherBadge)}</span>`
                           : ''
                       }
                     </div>`
                  : ''
              }
              ${
                m.reply_body
                  ? `<div class="chat-reply-quote">
                       <div class="chat-reply-author">${esc(m.reply_sender_name || '')}</div>
                       <div class="chat-reply-text">${esc(m.reply_body.slice(0, 120))}</div>
                     </div>`
                  : ''
              }
              <div class="chat-msg-body ${arDir === 'rtl' ? 'ar-text' : ''}" dir="${arDir}">${esc(m.body)}</div>
              <div class="chat-msg-footer">
                ${m.edited_at ? `<span class="chat-msg-edited">${esc(L.edited)}</span>` : ''}
                <span class="chat-msg-time">${esc(formatTime(m.created_at))}</span>
              </div>
            </div>

            ${
              reactionEntries.length > 0
                ? `<div class="chat-reactions-bar ${isMine ? 'mine' : ''}">
                     ${reactionEntries
                       .map(([emoji, uids]) => {
                         const active = uids.includes(opts.userId);
                         return `<button type="button" class="chat-react-chip ${active ? 'active' : ''}" data-react-msg="${m.id}" data-react-emoji="${esc(emoji)}">
                                   ${esc(emoji)} <span>${uids.length}</span>
                                 </button>`;
                       })
                       .join('')}
                   </div>`
                : ''
            }

            ${
              isSelected
                ? `<div class="chat-msg-actions ${isMine ? 'mine' : ''}">
                     <div class="chat-quick-emojis">
                       ${QUICK_REACTIONS.map(
                         (em) => `<button type="button" class="chat-quick-em" data-react-msg="${m.id}" data-react-emoji="${em}">${em}</button>`
                       ).join('')}
                     </div>
                     <div class="chat-action-btns">
                       <button type="button" class="chat-act-btn" data-reply-msg="${m.id}">↩ ${esc(L.reply)}</button>
                       ${isMine ? `<button type="button" class="chat-act-btn" data-edit-msg="${m.id}">✏️ ${esc(L.edit)}</button>` : ''}
                       ${
                         room.can_moderate
                           ? `<button type="button" class="chat-act-btn" data-pin-msg="${m.id}">📌 ${esc(L.pin)}</button>`
                           : ''
                       }
                       ${
                         isMine || room.can_moderate
                           ? `<button type="button" class="chat-act-btn danger" data-del-msg="${m.id}">🗑 ${esc(L.deleteMsg)}</button>`
                           : ''
                       }
                     </div>
                   </div>`
                : ''
            }
          </div>
        `;
      })
      .join('');

    return `
      <main class="chat-main">
        <div class="chat-topbar">
          <div class="row" style="gap:8px;min-width:0;flex:1">
            <button type="button" class="chat-icon-btn chat-back-mobile" id="chat-back-list" title="${esc(L.back)}">←</button>
            <div style="min-width:0;flex:1">
              <div class="chat-conv-title">
                ${esc(room.title)}
                ${
                  room.kind === 'direct' && isTeacherPeer
                    ? `<span class="chat-role-pill">${esc(room.peer_role === 'admin' ? L.adminBadge : L.teacherBadge)}</span>`
                    : ''
                }
              </div>
              <div class="chat-conv-sub">
                ${
                  room.kind === 'group'
                    ? `${room.member_count} ${esc(L.members)} · ${esc(room.subtitle)}`
                    : esc(room.subtitle)
                }
              </div>
            </div>
          </div>
          <div class="row" style="gap:6px;flex-shrink:0">
            ${
              room.can_moderate
                ? `<button type="button" class="chat-mod-btn ${room.teacher_only ? 'locked' : ''}" id="chat-toggle-lock">
                     ${esc(room.teacher_only ? L.teacherOnlyOn : L.teacherOnlyOff)}
                   </button>`
                : ''
            }
            <button type="button" class="chat-close-btn" id="chat-close-main" title="${esc(L.close)}" aria-label="${esc(L.close)}">✕</button>
          </div>
        </div>

        ${
          room.pinned_body
            ? `<div class="chat-pinned-bar">
                 <div style="min-width:0;flex:1">
                   <span class="chat-pinned-label">📌 ${esc(L.pinnedLabel)}:</span>
                   <span class="chat-pinned-text">${esc(room.pinned_body.slice(0, 140))}</span>
                 </div>
                 ${
                   room.can_moderate
                     ? `<button type="button" class="chat-unpin-btn" id="chat-unpin-btn" title="${esc(L.unpin)}">✕</button>`
                     : ''
                 }
               </div>`
            : ''
        }

        ${errorBanner ? `<div class="chat-error-bar">${esc(errorBanner)}</div>` : ''}

        <div class="chat-feed" id="chat-feed">
          ${
            loadingMessages
              ? `<p class="small muted" style="text-align:center;margin:24px 0">${esc(L.loading)}</p>`
              : messages.length === 0
              ? `<div class="chat-empty-state"><p class="muted">${esc(L.emptyMessages)}</p></div>`
              : msgHtml
          }
        </div>

        ${
          !canSend
            ? `<div class="chat-locked-bar">${esc(L.teacherOnlyBanner)}</div>`
            : `
              ${
                replyTo || editingMsg
                  ? `<div class="chat-context-bar">
                       <div style="min-width:0;flex:1">
                         <div class="chat-context-title">
                           ${editingMsg ? `✏️ ${esc(L.editingMsg)}` : `↩ ${esc(L.replyingTo)} ${esc(replyTo!.sender_name)}`}
                         </div>
                         <div class="chat-context-preview">${esc((editingMsg ? editingMsg.body : replyTo!.body).slice(0, 100))}</div>
                       </div>
                       <button type="button" class="chat-unpin-btn" id="chat-cancel-ctx" title="${esc(L.cancel)}">✕</button>
                     </div>`
                  : ''
              }
              ${
                emojiOpen
                  ? `<div class="chat-emoji-drawer" id="chat-emoji-drawer">
                       ${EMOJI_PALETTE.map((em) => `<button type="button" class="chat-emoji-btn" data-insert-emoji="${em}">${em}</button>`).join('')}
                     </div>`
                  : ''
              }
              <form class="chat-composer" id="chat-composer-form">
                <button type="button" class="chat-icon-btn ${emojiOpen ? 'active' : ''}" id="chat-emoji-toggle" title="Emoji">😊</button>
                <textarea
                  id="chat-input"
                  class="chat-input"
                  rows="1"
                  maxlength="2000"
                  placeholder="${esc(L.placeholder)}"
                >${esc(draftText)}</textarea>
                <button type="submit" class="chat-send-btn" id="chat-send-btn" ${sending ? 'disabled' : ''} aria-label="Отправить">
                  ➤
                </button>
              </form>
            `
        }
      </main>
    `;
  };

  const render = () => {
    if (closed) return;
    const prevInput = overlay.querySelector<HTMLTextAreaElement>('#chat-input');
    const hadFocus = document.activeElement === prevInput;
    const selStart = prevInput?.selectionStart ?? draftText.length;
    const prevFeedScroll = overlay.querySelector<HTMLElement>('#chat-feed')?.scrollTop ?? null;

    overlay.innerHTML = `
      <div class="chat-shell">
        ${renderSidebar()}
        ${renderConversation()}
      </div>
    `;

    // Restore feed scroll position if not forced
    if (prevFeedScroll !== null) {
      const nextFeed = overlay.querySelector<HTMLElement>('#chat-feed');
      if (nextFeed) nextFeed.scrollTop = prevFeedScroll;
    }

    // Bind close buttons
    overlay.querySelector('#chat-close-sidebar')?.addEventListener('click', closeChatOverlay);
    overlay.querySelector('#chat-close-main')?.addEventListener('click', closeChatOverlay);

    // Sidebar actions
    overlay.querySelector('#chat-new-dm-btn')?.addEventListener('click', () => void openContactsPicker());
    overlay.querySelector('#chat-contacts-back')?.addEventListener('click', () => {
      showContacts = false;
      render();
    });
    overlay.querySelectorAll<HTMLElement>('[data-open-room]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rid = btn.dataset.openRoom;
        if (rid) void selectRoom(rid);
      });
    });
    overlay.querySelectorAll<HTMLElement>('[data-start-dm]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const targetId = btn.dataset.startDm;
        if (!targetId) return;
        try {
          const rid = await openDirectChat(targetId);
          showContacts = false;
          await loadRooms(true);
          await selectRoom(rid);
        } catch (err) {
          errorBanner = (err as Error).message;
          render();
        }
      });
    });

    // Conversation header actions
    overlay.querySelector('#chat-back-list')?.addEventListener('click', () => {
      activeRoomId = null;
      selectedMsgId = null;
      replyTo = null;
      editingMsg = null;
      emojiOpen = false;
      render();
    });

    overlay.querySelector('#chat-toggle-lock')?.addEventListener('click', async () => {
      const room = getActiveRoom();
      if (!room) return;
      try {
        await setChatRoomTeacherOnly(room.room_id, !room.teacher_only);
        await loadRooms(true);
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    });

    overlay.querySelector('#chat-unpin-btn')?.addEventListener('click', async () => {
      const room = getActiveRoom();
      if (!room) return;
      try {
        await setChatRoomPinned(room.room_id, null);
        await loadRooms(true);
      } catch (err) {
        errorBanner = (err as Error).message;
        render();
      }
    });

    // Message selection & actions
    overlay.querySelectorAll<HTMLElement>('[data-select-msg]').forEach((el) => {
      el.addEventListener('click', () => {
        const mid = el.dataset.selectMsg || null;
        selectedMsgId = selectedMsgId === mid ? null : mid;
        render();
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-react-msg]').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const mid = btn.dataset.reactMsg;
        const emoji = btn.dataset.reactEmoji;
        if (!mid || !emoji) return;
        selectedMsgId = null;
        try {
          const updated = await toggleChatReaction(mid, emoji);
          const target = messages.find((m) => m.id === mid);
          if (target) target.reactions = updated;
          render();
        } catch (err) {
          errorBanner = (err as Error).message;
          render();
        }
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-reply-msg]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const m = messages.find((x) => x.id === btn.dataset.replyMsg);
        if (!m) return;
        editingMsg = null;
        replyTo = m;
        selectedMsgId = null;
        render();
        overlay.querySelector<HTMLTextAreaElement>('#chat-input')?.focus();
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-edit-msg]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const m = messages.find((x) => x.id === btn.dataset.editMsg);
        if (!m) return;
        replyTo = null;
        editingMsg = m;
        draftText = m.body;
        selectedMsgId = null;
        render();
        overlay.querySelector<HTMLTextAreaElement>('#chat-input')?.focus();
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-pin-msg]').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const room = getActiveRoom();
        const mid = btn.dataset.pinMsg;
        if (!room || !mid) return;
        selectedMsgId = null;
        try {
          await setChatRoomPinned(room.room_id, mid);
          await loadRooms(true);
        } catch (err) {
          errorBanner = (err as Error).message;
          render();
        }
      });
    });

    overlay.querySelectorAll<HTMLElement>('[data-del-msg]').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const L = chatText(settingsManager.prefs.lang);
        const mid = btn.dataset.delMsg;
        if (!mid) return;
        if (!window.confirm(L.confirmDelete)) return;
        selectedMsgId = null;
        try {
          await deleteChatMessage(mid);
          messages = messages.filter((m) => m.id !== mid);
          render();
          void loadRooms(true);
        } catch (err) {
          errorBanner = (err as Error).message;
          render();
        }
      });
    });

    // Context cancel
    overlay.querySelector('#chat-cancel-ctx')?.addEventListener('click', () => {
      if (editingMsg) draftText = '';
      replyTo = null;
      editingMsg = null;
      render();
    });

    // Emoji picker
    overlay.querySelector('#chat-emoji-toggle')?.addEventListener('click', () => {
      emojiOpen = !emojiOpen;
      render();
    });

    overlay.querySelectorAll<HTMLElement>('[data-insert-emoji]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const em = btn.dataset.insertEmoji || '';
        draftText += em;
        const input = overlay.querySelector<HTMLTextAreaElement>('#chat-input');
        if (input) {
          input.value = draftText;
          input.focus();
        } else {
          render();
        }
      });
    });

    // Composer input & submit
    const inputEl = overlay.querySelector<HTMLTextAreaElement>('#chat-input');
    if (inputEl) {
      const autoResize = () => {
        inputEl.style.height = 'auto';
        inputEl.style.height = `${Math.min(inputEl.scrollHeight, 112)}px`;
      };
      autoResize();
      inputEl.addEventListener('input', () => {
        draftText = inputEl.value;
        autoResize();
      });
      inputEl.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' && !ev.shiftKey && isDesktop()) {
          ev.preventDefault();
          void handleSend();
        }
      });
      if (hadFocus) {
        inputEl.focus();
        try {
          inputEl.setSelectionRange(selStart, selStart);
        } catch {
          // ignore
        }
      }
    }

    overlay.querySelector('#chat-composer-form')?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      void handleSend();
    });
  };

  const onKeyDown = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape') closeChatOverlay();
  };
  window.addEventListener('keydown', onKeyDown);

  // Realtime live updates
  const unsubRealtime = subscribeChatRealtime(() => {
    if (closed) return;
    void loadRooms(true);
    if (activeRoomId) {
      void loadMessages(activeRoomId, true, false);
    }
  });

  activeOverlayCleanup = () => {
    closed = true;
    unsubRealtime();
    window.removeEventListener('keydown', onKeyDown);
    document.body.style.overflow = prevOverflow;
    overlay.remove();
  };

  render();
  void loadRooms(false);
}
