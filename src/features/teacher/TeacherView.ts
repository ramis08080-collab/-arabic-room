import type { CurriculumOverview } from '../../core/api';
import type { Profile } from '../../domain/types';
import { esc } from '../../ui/helpers';
import {
  addFamilyChatMembers,
  createFamilyChat,
  fetchAdminFamilyChats,
  fetchFamilyChatCandidates,
  type AdminFamilyChat,
  type FamilyChatCandidate
} from '../chat/chatApi';
import { mountLiveAudiencePanel } from '../live/LiveAudiencePanel';
import {
  createGroupAssignment,
  createHomeworkSignedUrls,
  createStudyGroup,
  deleteGroupAssignment,
  deleteStudyGroup,
  fetchAssignmentSubmissions,
  fetchGroupAssignments,
  fetchGroupGradebook,
  fetchSentMessages,
  fetchTeacherGroups,
  HW_TYPE_LABELS,
  HW_CREATE_TYPES,
  regenerateInviteCode,
  removeStudentFromGroup,
  renameStudent,
  reviewWrittenHomework,
  sectionLabel,
  sendTeacherAnnouncement,
  setGroupStudentsLevel,
  setStudentLevel,
  transferStudentGroup,
  updateQuizSubmissionComment,
  updateStudyGroup,
  type GradebookStudentRow,
  type GroupSection,
  type HomeworkAssignment,
  type HomeworkType,
  type QuizSubmissionRow,
  type SentMessageRow,
  type StudyGroup,
  type WrittenSubmissionRow
} from './teacherApi';

type TeacherSubTab = 'groups' | 'gradebook' | 'homework' | 'messages' | 'live_audience';

export class TeacherView {
  private subTab: TeacherSubTab = 'groups';

  selectSubTab(tab: TeacherSubTab): void {
    this.subTab = tab;
  }
  private selectedGroupId: string | null = null;
  private selectedAssignmentId: string | null = null;
  private dmTargetStudent: { id: string; name: string } | null = null;
  private flash: string | null = null;

  async mount(
    container: HTMLElement,
    opts: {
      userId: string;
      profile: Profile | null;
      overview: CurriculumOverview | null;
      onOpenLiveClassroom?: () => void;
      onOpenCourses?: () => void;
      onOpenExams?: () => void;
    }
  ): Promise<void> {
    const isAdmin = opts.profile?.role === 'admin';
    const isTeacher = isAdmin || opts.profile?.role === 'teacher';

    if (!isTeacher) {
      container.innerHTML = `
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;
      return;
    }

    container.innerHTML = `<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>`;

    let groups: StudyGroup[] = [];
    let gradebook: GradebookStudentRow[] = [];
    let assignments: HomeworkAssignment[] = [];
    let activeSubs: { quiz: QuizSubmissionRow[]; written: WrittenSubmissionRow[] } = {
      quiz: [],
      written: []
    };
    let signedUrlMap: Record<string, Array<{ path: string; url: string; name: string }>> = {};
    let sentMessages: SentMessageRow[] = [];

    const loadData = async (): Promise<void> => {
      groups = await fetchTeacherGroups(opts.userId, isAdmin);
      const activeGroups = groups.filter((g) => !g.archived_at);
      if (!this.selectedGroupId || !groups.some((g) => g.id === this.selectedGroupId)) {
        this.selectedGroupId = activeGroups[0]?.id ?? groups[0]?.id ?? null;
      }

      if (this.selectedGroupId && (this.subTab === 'gradebook' || this.subTab === 'messages')) {
        gradebook = await fetchGroupGradebook(this.selectedGroupId);
      } else if (this.selectedGroupId && this.subTab === 'groups') {
        gradebook = await fetchGroupGradebook(this.selectedGroupId);
      }

      if (this.selectedGroupId && this.subTab === 'homework') {
        assignments = await fetchGroupAssignments(this.selectedGroupId);
        if (
          this.selectedAssignmentId &&
          !assignments.some((a) => a.id === this.selectedAssignmentId)
        ) {
          this.selectedAssignmentId = assignments[0]?.id ?? null;
        } else if (!this.selectedAssignmentId && assignments.length > 0) {
          this.selectedAssignmentId = assignments[0].id;
        }

        if (this.selectedAssignmentId) {
          activeSubs = await fetchAssignmentSubmissions(this.selectedAssignmentId);
          signedUrlMap = {};
          for (const ws of activeSubs.written) {
            if (ws.files?.length) {
              signedUrlMap[ws.id] = await createHomeworkSignedUrls(ws.files);
            }
          }
        } else {
          activeSubs = { quiz: [], written: [] };
          signedUrlMap = {};
        }
      }

      if (this.subTab === 'messages') {
        sentMessages = await fetchSentMessages(opts.userId);
      }
    };

    const reload = async (): Promise<void> => {
      try {
        await loadData();
        draw();
      } catch (err) {
        this.flash = `Ошибка: ${(err as Error).message}`;
        draw();
      }
    };

    const draw = (): void => {
      const levels = opts.overview?.levels ?? [];
      const currentGroup = groups.find((g) => g.id === this.selectedGroupId) ?? null;

      container.innerHTML = `
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;gap:12px">
            <div>
              <span class="badge ok">Кабинет преподавателя · ${isAdmin ? 'Администратор' : 'Преподаватель'}</span>
              <h1 style="margin:6px 0 4px;font-size:clamp(22px,3vw,28px)">Курсы, ученики, проверка заданий и эфиры</h1>
              <p class="small muted" style="margin:0">
                Создавайте учебные группы с 6-значным кодом входа, отслеживайте успеваемость учеников, проверяйте задания, назначайте экзамены и ведите эфиры.
              </p>
            </div>
            <div class="row" style="gap:8px">
              ${opts.onOpenCourses ? `<button type="button" class="btn outline sm" id="tch-goto-courses">Курсы</button>` : ''}
              ${opts.onOpenExams ? `<button type="button" class="btn outline sm" id="tch-goto-exams">Экзамены</button>` : ''}
              <button type="button" class="btn sm" id="tch-goto-live">Открыть эфир</button>
            </div>
          </div>

          <div class="lesson-tabs" style="margin-top:14px">
            <button type="button" class="ltab ${this.subTab === 'groups' ? 'active' : ''}" data-t-tab="groups">
              👥 Учебные группы (${groups.filter((g) => !g.archived_at).length})
            </button>
            <button type="button" class="ltab ${this.subTab === 'gradebook' ? 'active' : ''}" data-t-tab="gradebook">
              📊 Журнал успеваемости
            </button>
            <button type="button" class="ltab ${this.subTab === 'homework' ? 'active' : ''}" data-t-tab="homework">
              ✍️ Домашние задания и проверка
            </button>
            <button type="button" class="ltab ${this.subTab === 'messages' ? 'active' : ''}" data-t-tab="messages">
              🔔 Объявления и рассылка
            </button>
            <button type="button" class="ltab ${this.subTab === 'live_audience' ? 'active' : ''}" data-t-tab="live_audience">
              📹 Допуск к эфиру (Видеокласс)
            </button>
          </div>
        </section>

        ${
          this.flash
            ? `<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)">
                 <b>${esc(this.flash)}</b>
               </div>`
            : ''
        }

        <div id="teacher-sub-slot"></div>
      `;

      container.querySelector('#tch-goto-courses')?.addEventListener('click', () => opts.onOpenCourses?.());
      container.querySelector('#tch-goto-exams')?.addEventListener('click', () => opts.onOpenExams?.());
      container.querySelector('#tch-goto-live')?.addEventListener('click', () => opts.onOpenLiveClassroom?.());

      container.querySelectorAll<HTMLElement>('[data-t-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.subTab = (btn.dataset.tTab as TeacherSubTab) || 'groups';
          this.flash = null;
          reload();
        });
      });

      const subSlot = container.querySelector<HTMLElement>('#teacher-sub-slot');
      if (!subSlot) return;

      if (this.subTab === 'groups') {
        this.renderGroupsTab(subSlot, groups, levels, opts.userId, isAdmin, reload);
      } else if (this.subTab === 'gradebook') {
        this.renderGradebookTab(subSlot, groups, currentGroup, levels, gradebook, reload);
      } else if (this.subTab === 'homework') {
        this.renderHomeworkTab(
          subSlot,
          groups,
          currentGroup,
          opts.overview,
          assignments,
          activeSubs,
          signedUrlMap,
          reload
        );
      } else if (this.subTab === 'live_audience') {
        void mountLiveAudiencePanel(subSlot, {
          onEnterLiveClassroom: () => {
            if (opts.onOpenLiveClassroom) opts.onOpenLiveClassroom();
          }
        });
      } else {
        this.renderMessagesTab(subSlot, groups, gradebook, sentMessages, reload);
      }
    };

    await reload();
  }

  private renderGroupsTab(
    slot: HTMLElement,
    groups: StudyGroup[],
    levels: NonNullable<CurriculumOverview['levels']>,
    teacherId: string,
    isAdmin: boolean,
    reload: () => Promise<void>
  ): void {
    slot.innerHTML = `
      <div class="srs-top-cards">
        <section class="card">
          <h3 style="margin:0 0 8px">+ Создать новую учебную группу</h3>
          <p class="small muted" style="margin:0 0 12px">
            Система автоматически выпустит уникальный 6-значный инвайт-код, по которому ученики войдут в группу из Личного кабинета.
          </p>
          <form id="form-create-group">
            <div class="field">
              <label class="small">Название группы *</label>
              <input name="name" required placeholder="Например: Группа 1 · Братья (вечер)" />
            </div>
            <div class="grid" style="margin-top:0">
              <div class="field">
                <label class="small">Отделение (секция)</label>
                <select name="section" class="admin-select">
                  <option value="male">Мужская группа (братья)</option>
                  <option value="female">Женская группа (сёстры)</option>
                  <option value="">Общая группа</option>
                </select>
              </div>
              <div class="field">
                <label class="small">Изучаемый уровень</label>
                <select name="level_id" class="admin-select">
                  <option value="">Не задан</option>
                  ${levels.map((lv) => `<option value="${lv.id}">${esc(lv.title)}</option>`).join('')}
                </select>
              </div>
            </div>
            <button type="submit" class="btn">Создать группу и получить код</button>
          </form>
        </section>

        <section class="card">
          <h3 style="margin:0 0 8px">Как работает групповое обучение</h3>
          <ul class="small muted" style="margin:0;padding-left:18px;display:grid;gap:8px">
            <li>Отправьте ученикам <b>6-значный код приглашения</b> вашей группы (в Telegram/WhatsApp или на уроке).</li>
            <li>Ученик вводит код в разделе <b>«Личный кабинет»</b> и сразу попадает в ваш журнал успеваемости.</li>
            <li>Вы видите выученные слова, золотые уроки, результаты экзаменов и можете назначать интерактивные или письменные ДЗ с загрузкой фото тетради.</li>
          </ul>
          ${
            isAdmin
              ? `<div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
                   <h4 style="margin:0 0 6px">👨‍👩‍👧 Приватный семейный чат</h4>
                   <p class="small muted" style="margin:0 0 10px">
                     Объедините членов одной семьи из мужской и женской групп в отдельный закрытый чат с аудио- и видеозвонками. Ни учитель, ни администратор, ни посторонние переписку не увидят.
                   </p>
                   <button type="button" class="btn outline" id="btn-open-family-chat-modal">👨‍👩‍👧 Создать семейный чат</button>
                 </div>`
              : ''
          }
        </section>
      </div>

      <h3 style="margin:20px 0 10px">Ваши учебные группы (${groups.length})</h3>
      ${
        groups.length === 0
          ? `<div class="card"><p class="small muted" style="margin:0">У вас пока нет созданных групп. Создайте первую группу в форме выше.</p></div>`
          : `
        <div class="grid" style="margin-top:0">
          ${groups
            .map((g) => {
              const lv = levels.find((l) => l.id === g.current_level_id);
              const archived = Boolean(g.archived_at);
              return `
                <article class="card" style="${archived ? 'opacity:.68' : ''}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${archived ? '' : 'ok'}">${archived ? 'В архиве' : esc(sectionLabel(g.section))}</span>
                    <span class="small muted">${new Date(g.created_at).toLocaleDateString('ru-RU')}</span>
                  </div>
                  <h3 style="margin:0 0 4px">${esc(g.name)}</h3>
                  <div class="small muted" style="margin-bottom:12px">
                    Уровень: <b>${esc(lv?.title || 'Любой уровень')}</b>
                  </div>

                  <div style="padding:10px 12px;border-radius:12px;background:var(--bg);border:1.5px dashed var(--brand);margin-bottom:12px">
                    <div class="small muted">Код приглашения для учеников:</div>
                    <div class="row" style="justify-content:space-between;margin-top:4px">
                      <code style="font-size:22px;font-weight:800;letter-spacing:2px;color:var(--brand)">${esc(g.invite_code)}</code>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" data-copy-code="${esc(g.invite_code)}">Код</button>
                        <button type="button" class="btn outline sm" data-copy-link="${esc(g.invite_code)}" title="Скопировать ссылку-приглашение">Ссылка</button>
                        <button type="button" class="btn outline sm" title="Сгенерировать новый код" data-regen-code="${g.id}">↻</button>
                      </div>
                    </div>
                  </div>

                  <div class="row" style="gap:8px;flex-wrap:wrap">
                    <button type="button" class="btn sm" data-open-gradebook="${g.id}">📊 Журнал</button>
                    <button type="button" class="btn outline sm" data-open-hw="${g.id}">✍️ Задания</button>
                    <button type="button" class="btn outline sm" data-edit-group="${g.id}">✏️ Изменить</button>
                    <button type="button" class="btn outline sm" data-toggle-archive="${g.id}" data-archived="${archived ? '1' : '0'}">
                      ${archived ? 'Вернуть из архива' : 'В архив'}
                    </button>
                    <button type="button" class="btn outline sm" data-delete-group="${g.id}" style="color:var(--danger);border-color:color-mix(in srgb, var(--danger) 40%, var(--border))">
                      🗑 Удалить
                    </button>
                  </div>

                  <form class="form-edit-group" data-edit-form="${g.id}" style="display:none;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);gap:8px">
                    <label class="field" style="margin:0">
                      <span class="small muted">Название группы</span>
                      <input type="text" name="name" required maxlength="80" value="${esc(g.name)}" />
                    </label>
                    <div class="row" style="gap:8px;flex-wrap:wrap">
                      <label class="field" style="margin:0;flex:1;min-width:140px">
                        <span class="small muted">Раздел</span>
                        <select name="section">
                          <option value="male" ${g.section === 'male' ? 'selected' : ''}>Мужская группа</option>
                          <option value="female" ${g.section === 'female' ? 'selected' : ''}>Женская группа</option>
                          <option value="" ${!g.section ? 'selected' : ''}>Общая группа</option>
                        </select>
                      </label>
                      <label class="field" style="margin:0;flex:1;min-width:160px">
                        <span class="small muted">Уровень</span>
                        <select name="level_id">
                          <option value="">Любой уровень</option>
                          ${levels
                            .map(
                              (l) =>
                                `<option value="${l.id}" ${g.current_level_id === l.id ? 'selected' : ''}>${esc(l.title)}</option>`
                            )
                            .join('')}
                        </select>
                      </label>
                    </div>
                    <div class="row" style="gap:8px">
                      <button type="submit" class="btn sm">Сохранить</button>
                      <button type="button" class="btn outline sm" data-cancel-edit-group="${g.id}">Отмена</button>
                    </div>
                  </form>
                </article>
              `;
            })
            .join('')}
        </div>
      `
      }
    `;

    slot.querySelector('#btn-open-family-chat-modal')?.addEventListener('click', () => {
      void this.openFamilyChatModal(reload);
    });

    slot.querySelector('#form-create-group')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target as HTMLFormElement);
      const name = String(fd.get('name') || '').trim();
      const secRaw = String(fd.get('section') || '');
      const section: GroupSection = secRaw === 'male' || secRaw === 'female' ? secRaw : null;
      const lvRaw = String(fd.get('level_id') || '');
      const currentLevelId = lvRaw ? Number(lvRaw) : null;
      if (!name) return;

      try {
        const created = await createStudyGroup({ teacherId, name, section, currentLevelId });
        this.selectedGroupId = created.id;
        this.flash = `✓ Группа «${created.name}» создана! Код приглашения для учеников: ${created.invite_code}`;
        await reload();
      } catch (err) {
        this.flash = `Ошибка создания группы: ${(err as Error).message}`;
        await reload();
      }
    });

    slot.querySelectorAll<HTMLElement>('[data-copy-code]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const code = btn.dataset.copyCode || '';
        try {
          await navigator.clipboard.writeText(code);
          btn.textContent = '✓ Код';
          window.setTimeout(() => {
            btn.textContent = 'Код';
          }, 1500);
        } catch {
          this.flash = `Код приглашения: ${code}`;
          await reload();
        }
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-copy-link]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const code = btn.dataset.copyLink || '';
        const inviteUrl = `${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(code)}`;
        try {
          await navigator.clipboard.writeText(inviteUrl);
          btn.textContent = '✓ Ссылка';
          window.setTimeout(() => {
            btn.textContent = 'Ссылка';
          }, 1500);
        } catch {
          this.flash = `Ссылка-приглашение: ${inviteUrl}`;
          await reload();
        }
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-regen-code]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const gid = btn.dataset.regenCode || '';
        if (!gid) return;
        const newCode = await regenerateInviteCode(gid);
        this.flash = `✓ Выпущен новый код приглашения группы: ${newCode}`;
        await reload();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-open-gradebook]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedGroupId = btn.dataset.openGradebook || null;
        this.subTab = 'gradebook';
        this.flash = null;
        reload();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-open-hw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedGroupId = btn.dataset.openHw || null;
        this.subTab = 'homework';
        this.flash = null;
        reload();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-toggle-archive]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const gid = btn.dataset.toggleArchive || '';
        const wasArchived = btn.dataset.archived === '1';
        await updateStudyGroup(gid, {
          archived_at: wasArchived ? null : new Date().toISOString()
        });
        this.flash = wasArchived ? 'Группа возвращена из архива.' : 'Группа перенесена в архив.';
        await reload();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-edit-group]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const gid = btn.dataset.editGroup || '';
        const form = slot.querySelector<HTMLFormElement>(`[data-edit-form="${gid}"]`);
        if (!form) return;
        const willOpen = form.style.display === 'none';
        form.style.display = willOpen ? 'grid' : 'none';
        if (willOpen) {
          form.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
        }
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-cancel-edit-group]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const gid = btn.dataset.cancelEditGroup || '';
        const form = slot.querySelector<HTMLFormElement>(`[data-edit-form="${gid}"]`);
        if (form) form.style.display = 'none';
      });
    });

    slot.querySelectorAll<HTMLFormElement>('[data-edit-form]').forEach((form) => {
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const gid = form.dataset.editForm || '';
        const fd = new FormData(form);
        const name = String(fd.get('name') || '').trim();
        const secRaw = String(fd.get('section') || '');
        const section: GroupSection = secRaw === 'male' || secRaw === 'female' ? secRaw : null;
        const lvRaw = String(fd.get('level_id') || '');
        const current_level_id = lvRaw ? Number(lvRaw) : null;
        if (!gid || !name) return;
        try {
          await updateStudyGroup(gid, { name, section, current_level_id });
          this.flash = `✓ Группа «${name}» обновлена.`;
          await reload();
        } catch (err) {
          this.flash = `Ошибка обновления группы: ${(err as Error).message}`;
          await reload();
        }
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-delete-group]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const gid = btn.dataset.deleteGroup || '';
        const grp = groups.find((x) => x.id === gid);
        if (!gid || !grp) return;

        document.getElementById('ar-confirm-delete-group')?.remove();
        const modal = document.createElement('div');
        modal.id = 'ar-confirm-delete-group';
        modal.className = 'settings-backdrop';
        modal.innerHTML = `
          <div class="settings-sheet" role="dialog" aria-modal="true" style="max-width:420px;text-align:center">
            <div style="font-size:34px;margin-bottom:6px">🗑</div>
            <h3 style="margin:0 0 8px">Вы точно хотите удалить группу?</h3>
            <p class="small muted" style="margin:0 0 18px;line-height:1.5">
              Группа <b>«${esc(grp.name)}»</b>, её чат, задания и список участников будут удалены без возможности восстановления.
            </p>
            <div class="row" style="gap:10px;justify-content:center">
              <button type="button" class="btn outline" id="btn-cancel-del-grp" style="flex:1">Отмена</button>
              <button type="button" class="btn" id="btn-confirm-del-grp" style="flex:1;background:var(--danger);border-color:var(--danger);color:#fff">Удалить</button>
            </div>
          </div>
        `;
        const closeModal = () => modal.remove();
        modal.addEventListener('click', (ev) => {
          if (ev.target === modal) closeModal();
        });
        modal.querySelector('#btn-cancel-del-grp')?.addEventListener('click', closeModal);
        modal.querySelector('#btn-confirm-del-grp')?.addEventListener('click', async () => {
          const confirmBtn = modal.querySelector<HTMLButtonElement>('#btn-confirm-del-grp');
          if (confirmBtn) {
            confirmBtn.disabled = true;
            confirmBtn.textContent = 'Удаление…';
          }
          try {
            await deleteStudyGroup(gid);
            closeModal();
            if (this.selectedGroupId === gid) this.selectedGroupId = null;
            this.flash = `✓ Группа «${grp.name}» удалена.`;
            await reload();
          } catch (err) {
            closeModal();
            this.flash = `Ошибка удаления группы: ${(err as Error).message}`;
            await reload();
          }
        });
        document.body.appendChild(modal);
      });
    });
  }

  private renderGradebookTab(
    slot: HTMLElement,
    groups: StudyGroup[],
    currentGroup: StudyGroup | null,
    allLevels: CurriculumOverview['levels'],
    gradebook: GradebookStudentRow[],
    reload: () => Promise<void>
  ): void {
    const pubLevels = allLevels
      .filter((lv) => lv.status === 'published')
      .sort((a, b) => a.number - b.number);
    if (!groups.length) {
      slot.innerHTML = `<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>`;
      return;
    }

    const totalWords = gradebook.reduce((acc, s) => acc + s.words_learned, 0);
    const avgWords = gradebook.length ? Math.round(totalWords / gradebook.length) : 0;
    const totalPending = gradebook.reduce((acc, s) => acc + s.written_pending, 0);

    slot.innerHTML = `
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${groups
                .map(
                  (g) =>
                    `<option value="${g.id}" ${g.id === currentGroup?.id ? 'selected' : ''}>${esc(g.name)} · код ${esc(
                      g.invite_code
                    )}</option>`
                )
                .join('')}
            </select>
          </div>
          ${
            currentGroup
              ? `<span class="badge ok">Код входа: ${esc(currentGroup.invite_code)} · ${esc(
                  sectionLabel(currentGroup.section)
                )}</span>`
              : ''
          }
        </div>
        ${
          currentGroup && gradebook.length > 0 && pubLevels.length > 0
            ? `
          <div class="row" style="gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap">
            <span class="small muted" style="font-weight:700">Перевести всю группу на уровень:</span>
            <select id="gb-bulk-level" class="admin-select" style="width:auto">
              ${pubLevels
                .map(
                  (lv) =>
                    `<option value="${lv.id}" ${lv.id === currentGroup.current_level_id ? 'selected' : ''}>${esc(lv.title)}</option>`
                )
                .join('')}
            </select>
            <button type="button" class="btn outline sm" id="gb-apply-group-level">Перевести всех (${gradebook.length})</button>
          </div>
        `
            : ''
        }
      </section>

      <div class="grid" style="margin-top:0;margin-bottom:16px">
        <div class="card">
          <div class="small muted">Учеников в группе</div>
          <div style="font-size:28px;font-weight:800">${gradebook.length}</div>
        </div>
        <div class="card">
          <div class="small muted">Выучено слов (в среднем)</div>
          <div style="font-size:28px;font-weight:800;color:var(--ok)">${avgWords}</div>
        </div>
        <div class="card">
          <div class="small muted">Письменных работ ждёт проверки</div>
          <div style="font-size:28px;font-weight:800;color:${totalPending > 0 ? 'var(--brand)' : 'var(--ink)'}">${totalPending}</div>
        </div>
      </div>

      ${
        gradebook.length === 0
          ? `<div class="card">
               <h3 style="margin:0 0 6px">В этой группе пока нет учеников</h3>
               <p class="small muted" style="margin:0">
                 Передайте ученикам код приглашения <b>${esc(currentGroup?.invite_code || '')}</b> — после ввода кода в Личном кабинете они появятся в этом журнале.
               </p>
             </div>`
          : `
        <section class="card" style="overflow-x:auto">
          <h3 style="margin:0 0 12px">Журнал успеваемости учеников</h3>
          <table class="grammar-table" style="width:100%;min-width:780px">
            <thead>
              <tr>
                <th>Ученик</th>
                <th>Уровень</th>
                <th>Уроки (⭐ золотых)</th>
                <th>Слова (выуч. / в проц.)</th>
                <th>Экзамены</th>
                <th>ДЗ сдано</th>
                <th>Активность и XP</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              ${gradebook
                .map(
                  (st) => `
                <tr>
                  <td>
                    <b>${esc(st.full_name || 'Ученик')}</b>
                    <div class="small muted">В группе с ${new Date(st.joined_at).toLocaleDateString('ru-RU')}</div>
                  </td>
                  <td>
                    <select class="admin-select" style="width:auto;min-width:155px;padding:4px 8px;font-size:13px" data-st-level="${st.student_id}" data-st-name="${esc(
                      st.full_name || 'Ученик'
                    )}">
                      ${pubLevels
                        .map(
                          (lv) =>
                            `<option value="${lv.id}" ${lv.id === st.current_level_id ? 'selected' : ''}>${esc(lv.title)}</option>`
                        )
                        .join('')}
                    </select>
                  </td>
                  <td>
                    <b>${st.lessons_completed}</b> (${st.golden_lessons} ⭐)
                    ${st.avg_lesson_score > 0 ? `<div class="small muted">ср. балл ${st.avg_lesson_score}%</div>` : ''}
                  </td>
                  <td>
                    <b style="color:var(--ok)">${st.words_learned}</b> / ${st.words_learning}
                  </td>
                  <td>
                    <b>${st.exams_passed}</b>
                    ${st.best_exam_score !== null ? `<div class="small muted">лучший: ${st.best_exam_score}%</div>` : ''}
                  </td>
                  <td>
                    <b>${st.hw_submitted}</b>
                    ${
                      st.written_pending > 0
                        ? `<span class="badge danger-badge" style="margin-left:4px">ждёт: ${st.written_pending}</span>`
                        : ''
                    }
                  </td>
                  <td>
                    <b>${st.xp} XP</b> · 🔥 ${st.streak} дн.
                    ${st.last_active ? `<div class="small muted">был(а): ${esc(st.last_active)}</div>` : ''}
                  </td>
                  <td>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" title="Изменить имя ученика" data-rename-student="${st.student_id}" data-rename-name="${esc(
                        st.full_name || 'Ученик'
                      )}">✏️</button>
                      ${
                        groups.filter((g) => !g.archived_at && g.id !== currentGroup?.id).length > 0
                          ? `<button type="button" class="btn outline sm" title="Перевести в другую группу" data-transfer-student="${st.student_id}" data-transfer-name="${esc(
                              st.full_name || 'Ученик'
                            )}">⇄</button>`
                          : ''
                      }
                      <button type="button" class="btn outline sm" title="Написать сообщение" data-dm-student="${st.student_id}" data-dm-name="${esc(
                        st.full_name || 'Ученик'
                      )}">✉️</button>
                      <button type="button" class="btn outline sm" title="Исключить из группы" data-kick-student="${
                        st.student_id
                      }" data-kick-name="${esc(st.full_name || 'Ученик')}">✕</button>
                    </div>
                  </td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </section>
      `
      }
    `;

    slot.querySelector<HTMLSelectElement>('#gb-group-select')?.addEventListener('change', (ev) => {
      this.selectedGroupId = (ev.target as HTMLSelectElement).value || null;
      reload();
    });

    slot.querySelector('#gb-apply-group-level')?.addEventListener('click', async () => {
      if (!currentGroup) return;
      const sel = slot.querySelector<HTMLSelectElement>('#gb-bulk-level');
      const levelId = Number(sel?.value || 0);
      const lvTitle = pubLevels.find((l) => l.id === levelId)?.title || 'выбранный уровень';
      if (!levelId) return;
      if (!window.confirm(`Перевести всех учеников группы «${currentGroup.name}» (${gradebook.length} чел.) на «${lvTitle}»?`)) {
        return;
      }
      try {
        const cnt = await setGroupStudentsLevel(currentGroup.id, levelId);
        this.flash = `✓ Группа «${currentGroup.name}» (${cnt} уч.) переведена на «${lvTitle}»!`;
      } catch (err) {
        this.flash = `Ошибка перевода группы: ${(err as Error).message}`;
      }
      await reload();
    });

    slot.querySelectorAll<HTMLSelectElement>('[data-st-level]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        const sid = sel.dataset.stLevel || '';
        const sname = sel.dataset.stName || 'Ученик';
        const levelId = Number(sel.value || 0);
        const lvTitle = pubLevels.find((l) => l.id === levelId)?.title || 'выбранный уровень';
        if (!sid || !levelId) return;
        if (!window.confirm(`Перевести ученика «${sname}» на «${lvTitle}»?`)) {
          await reload();
          return;
        }
        try {
          await setStudentLevel(sid, levelId);
          this.flash = `✓ Ученик «${sname}» переведён на «${lvTitle}»!`;
        } catch (err) {
          this.flash = `Ошибка смены уровня: ${(err as Error).message}`;
        }
        await reload();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-rename-student]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const sid = btn.dataset.renameStudent || '';
        const oldName = btn.dataset.renameName || '';
        if (!sid) return;
        const nextName = window.prompt('Введите правильное имя ученика:', oldName);
        if (nextName === null) return;
        const trimmed = nextName.trim();
        if (!trimmed || trimmed === oldName) return;
        try {
          const saved = await renameStudent(sid, trimmed);
          this.flash = `✓ Имя ученика изменено на «${saved}».`;
        } catch (err) {
          this.flash = `Ошибка изменения имени: ${(err as Error).message}`;
        }
        await reload();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-transfer-student]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!currentGroup) return;
        const sid = btn.dataset.transferStudent || '';
        const sname = btn.dataset.transferName || 'Ученик';
        const targetGroups = groups.filter((g) => !g.archived_at && g.id !== currentGroup.id);
        if (!sid || !targetGroups.length) return;

        document.getElementById('transfer-student-overlay')?.remove();
        const overlay = document.createElement('div');
        overlay.id = 'transfer-student-overlay';
        overlay.className = 'settings-backdrop';
        overlay.innerHTML = `
          <div class="settings-modal" style="max-width:440px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0">⇄ Перевести ученика</h3>
              <button type="button" class="btn outline sm" id="tr-close">✕</button>
            </div>
            <p class="small muted" style="margin:0 0 12px">
              Ученик: <b style="color:var(--ink)">${esc(sname)}</b><br/>
              Текущая группа: <b style="color:var(--ink)">${esc(currentGroup.name)}</b>
            </p>
            <div class="field">
              <label class="small">Выберите новую группу</label>
              <select id="tr-target-group" class="admin-select">
                ${targetGroups
                  .map(
                    (g) =>
                      `<option value="${g.id}">${esc(g.name)} (${esc(sectionLabel(g.section))})</option>`
                  )
                  .join('')}
              </select>
            </div>
            <p class="small muted" style="margin:0 0 14px">
              Весь прогресс ученика (уроки, слова, XP, экзамены) сохранится полностью.
            </p>
            <div class="row" style="justify-content:flex-end;gap:8px">
              <button type="button" class="btn outline sm" id="tr-cancel">Отмена</button>
              <button type="button" class="btn sm" id="tr-confirm">Перевести</button>
            </div>
          </div>
        `;
        const close = (): void => overlay.remove();
        overlay.addEventListener('click', (ev) => {
          if (ev.target === overlay) close();
        });
        overlay.querySelector('#tr-close')?.addEventListener('click', close);
        overlay.querySelector('#tr-cancel')?.addEventListener('click', close);
        overlay.querySelector('#tr-confirm')?.addEventListener('click', async (ev) => {
          const confirmBtn = ev.currentTarget as HTMLButtonElement;
          const toId = overlay.querySelector<HTMLSelectElement>('#tr-target-group')?.value || '';
          const toName = targetGroups.find((g) => g.id === toId)?.name || 'новую группу';
          if (!toId) return;
          confirmBtn.disabled = true;
          confirmBtn.textContent = 'Перевод…';
          try {
            await transferStudentGroup(sid, currentGroup.id, toId);
            this.flash = `✓ Ученик «${sname}» переведён в группу «${toName}»!`;
            close();
            await reload();
          } catch (err) {
            this.flash = `Ошибка перевода: ${(err as Error).message}`;
            close();
            await reload();
          }
        });
        document.body.appendChild(overlay);
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-dm-student]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.dmTargetStudent = {
          id: btn.dataset.dmStudent || '',
          name: btn.dataset.dmName || 'Ученик'
        };
        this.subTab = 'messages';
        reload();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-kick-student]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!currentGroup) return;
        const sid = btn.dataset.kickStudent || '';
        const sname = btn.dataset.kickName || 'Ученик';
        if (!sid) return;

        document.getElementById('kick-student-overlay')?.remove();
        const overlay = document.createElement('div');
        overlay.id = 'kick-student-overlay';
        overlay.className = 'settings-backdrop';
        overlay.innerHTML = `
          <div class="settings-modal" style="max-width:420px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0;color:var(--danger)">Исключить из группы?</h3>
              <button type="button" class="btn outline sm" id="kick-close">✕</button>
            </div>
            <p class="small" style="margin:0 0 10px;line-height:1.5">
              Вы точно хотите исключить ученика <b>«${esc(sname)}»</b> из группы <b>«${esc(currentGroup.name)}»</b>?
            </p>
            <p class="small muted" style="margin:0 0 16px">
              Его пройденные уроки и слова останутся в профиле, но он больше не будет видеть задания и рейтинг этой группы.
            </p>
            <div class="row" style="justify-content:flex-end;gap:8px">
              <button type="button" class="btn outline sm" id="kick-cancel">Отмена</button>
              <button type="button" class="btn sm" id="kick-confirm" style="background:var(--danger);border-color:var(--danger);color:#fff">Да, исключить</button>
            </div>
          </div>
        `;
        const close = (): void => overlay.remove();
        overlay.addEventListener('click', (ev) => {
          if (ev.target === overlay) close();
        });
        overlay.querySelector('#kick-close')?.addEventListener('click', close);
        overlay.querySelector('#kick-cancel')?.addEventListener('click', close);
        overlay.querySelector('#kick-confirm')?.addEventListener('click', async (ev) => {
          const confirmBtn = ev.currentTarget as HTMLButtonElement;
          confirmBtn.disabled = true;
          confirmBtn.textContent = 'Исключение…';
          try {
            await removeStudentFromGroup(currentGroup.id, sid);
            this.flash = `Ученик «${sname}» исключён из группы «${currentGroup.name}».`;
          } catch (err) {
            this.flash = `Ошибка исключения: ${(err as Error).message}`;
          }
          close();
          await reload();
        });
        document.body.appendChild(overlay);
      });
    });
  }

  private renderHomeworkTab(
    slot: HTMLElement,
    groups: StudyGroup[],
    currentGroup: StudyGroup | null,
    overview: CurriculumOverview | null,
    assignments: HomeworkAssignment[],
    activeSubs: { quiz: QuizSubmissionRow[]; written: WrittenSubmissionRow[] },
    signedUrlMap: Record<string, Array<{ path: string; url: string; name: string }>>,
    reload: () => Promise<void>
  ): void {
    if (!groups.length) {
      slot.innerHTML = `<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>`;
      return;
    }

    const levels = (overview?.levels ?? [])
      .filter((lv) => lv.status === 'published')
      .sort((a, b) => a.number - b.number);
    const modules = (overview?.modules ?? []).filter((m) => m.status === 'published');
    const chapters = (overview?.chapters ?? []).filter((c) => c.status === 'published');
    const lessons = (overview?.lessons ?? []).filter((l) => l.status === 'published');
    const lessonById = new Map(lessons.map((l) => [l.id, l]));

    const defaultLevelId =
      (currentGroup?.current_level_id && levels.some((lv) => lv.id === currentGroup.current_level_id)
        ? currentGroup.current_level_id
        : levels[0]?.id) ?? null;

    const renderLevelLessonCheckboxes = (levelId: number | null, selectedIds: Set<number>): string => {
      if (!levelId) {
        return `<p class="small muted" style="margin:6px 0">Нет доступных опубликованных уроков.</p>`;
      }
      const lvModules = modules
        .filter((m) => m.level_id === levelId)
        .sort((a, b) => (a.sort ?? a.number) - (b.sort ?? b.number));

      if (!lvModules.length) {
        return `<p class="small muted" style="margin:6px 0">В этом уровне пока нет опубликованных модулей.</p>`;
      }

      return lvModules
        .map((mod) => {
          const modChapters = chapters
            .filter((c) => c.module_id === mod.id)
            .sort((a, b) => (a.sort ?? a.number) - (b.sort ?? b.number));
          const chaptersHtml = modChapters
            .map((ch) => {
              const chLessons = lessons
                .filter((l) => l.chapter_id === ch.id)
                .sort((a, b) => (a.sort ?? a.number) - (b.sort ?? b.number));
              if (!chLessons.length) return '';
              const chLessonIds = chLessons.map((l) => l.id).join(',');
              return `
                <div style="margin:8px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:6px">
                    <span class="small" style="font-weight:700;color:var(--brand)">${esc(ch.title)}</span>
                    <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" data-hw-toggle-ch="${chLessonIds}">
                      Вся глава
                    </button>
                  </div>
                  <div style="display:grid;gap:5px">
                    ${chLessons
                      .map(
                        (l) => `
                          <label class="row small" style="gap:8px;cursor:pointer;align-items:flex-start;line-height:1.35">
                            <input type="checkbox" class="hw-lesson-cb" value="${l.id}" ${
                              selectedIds.has(l.id) ? 'checked' : ''
                            } style="margin-top:2px;width:16px;height:16px;accent-color:var(--brand);flex-shrink:0" />
                            <span>${esc(l.title)}</span>
                          </label>
                        `
                      )
                      .join('')}
                  </div>
                </div>
              `;
            })
            .join('');

          if (!chaptersHtml) return '';
          return `
            <div style="margin-bottom:10px">
              <div class="small muted" style="font-weight:800;text-transform:uppercase;letter-spacing:.03em;margin-bottom:4px">
                ${esc(mod.title)}
              </div>
              ${chaptersHtml}
            </div>
          `;
        })
        .join('');
    };

    const formatAssignmentLessons = (a: HomeworkAssignment): string => {
      const ids = a.lesson_ids?.length ? a.lesson_ids : a.lesson_id ? [a.lesson_id] : [];
      if (!ids.length) return '';
      if (ids.length === 1) {
        const les = lessonById.get(ids[0]);
        return les ? `<div class="small muted">Урок: ${esc(les.title)}</div>` : '';
      }
      const nums = ids
        .map((id) => lessonById.get(id))
        .filter(Boolean)
        .map((l) => `Ур. ${l!.number}`);
      const label = nums.length ? nums.join(', ') : `${ids.length} ур.`;
      return `<div class="small muted">Уроки (${ids.length}): ${esc(label)}</div>`;
    };

    const activeAssignment = assignments.find((a) => a.id === this.selectedAssignmentId) ?? null;
    const activeGroups = groups.filter((g) => !g.archived_at);

    slot.innerHTML = `
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Группа для домашних заданий:</label>
            <select id="hw-group-select" class="admin-select">
              ${groups
                .map(
                  (g) =>
                    `<option value="${g.id}" ${g.id === currentGroup?.id ? 'selected' : ''}>${esc(g.name)}</option>`
                )
                .join('')}
            </select>
          </div>
          <span class="badge">Всего заданий группы: ${assignments.length}</span>
        </div>

        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
            + Назначить новое домашнее задание группе «${esc(currentGroup?.name || '')}»
          </summary>
          <form id="form-create-hw" class="admin-form-box">
            ${
              activeGroups.length > 1
                ? `
              <div class="field" style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--surface);margin-bottom:12px">
                <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                  <label class="small" style="margin:0;font-weight:700">Отправить группам *</label>
                  <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" id="hw-target-groups-all">
                    Выбрать все группы (${activeGroups.length})
                  </button>
                </div>
                <div class="row" style="gap:12px;flex-wrap:wrap">
                  ${activeGroups
                    .map(
                      (g) => `
                        <label class="row small" style="gap:6px;cursor:pointer">
                          <input type="checkbox" class="hw-target-group-cb" value="${esc(g.id)}" ${
                            g.id === currentGroup?.id ? 'checked' : ''
                          } style="width:16px;height:16px;accent-color:var(--brand)" />
                          <span><b>${esc(g.name)}</b></span>
                        </label>
                      `
                    )
                    .join('')}
                </div>
              </div>
            `
                : ''
            }
            <div class="grid" style="margin-top:0">
              <div class="field">
                <label class="small">Название задания *</label>
                <input name="title" required placeholder="Например: Прописать диалог Урока 1 в тетради и прислать фото" />
              </div>
              <div class="field">
                <label class="small">Формат задания *</label>
                <select name="type" id="hw-type-select" class="admin-select">
                  ${HW_CREATE_TYPES
                    .map((k) => `<option value="${k}">${esc(HW_TYPE_LABELS[k])}</option>`)
                    .join('')}
                </select>
              </div>
            </div>

            <div class="grid" style="margin-top:0">
              <div class="field" id="hw-qcount-field" style="display:none">
                <label class="small">Кол-во вопросов (для теста)</label>
                <input name="question_count" type="number" min="3" max="30" value="8" />
              </div>
              <div class="field">
                <label class="small">Срок сдачи (необязательно)</label>
                <input name="due_date" type="date" />
              </div>
            </div>

            <div class="field">
              <label class="small">Привязка к урокам (необязательно — можно отметить несколько галочками)</label>
              <details id="hw-lessons-picker" style="border:1px solid var(--border);border-radius:12px;padding:10px 12px;background:var(--surface)">
                <summary id="hw-lessons-summary" class="small" style="cursor:pointer;font-weight:700;color:var(--text)">
                  По всему уровню группы (нажмите, чтобы выбрать конкретные уроки)
                </summary>
                <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border)">
                  <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
                    <select id="hw-level-filter" class="admin-select" style="max-width:280px">
                      ${levels
                        .map(
                          (lv) =>
                            `<option value="${lv.id}" ${lv.id === defaultLevelId ? 'selected' : ''}>${esc(lv.title)}</option>`
                        )
                        .join('')}
                    </select>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" id="hw-lessons-clear">По всему уровню</button>
                      <button type="button" class="btn outline sm" id="hw-lessons-all">Выбрать все</button>
                    </div>
                  </div>
                  <div id="hw-lessons-list" style="max-height:300px;overflow-y:auto;padding-right:4px">
                    ${renderLevelLessonCheckboxes(defaultLevelId, new Set())}
                  </div>
                </div>
              </details>
            </div>

            <div class="field">
              <label class="small">Инструкция для учеников</label>
              <textarea name="instructions" rows="2" class="admin-textarea" placeholder="Опишите, что нужно сделать (например: перепишите слова с огласовками 3 раза и составьте 3 именных предложения)..."></textarea>
            </div>

            <div class="field" id="hw-ref-field">
              <label class="small">Эталонный ответ / ключ самопроверки (откроется ученику только после сдачи письменной работы)</label>
              <textarea name="ref_body" rows="2" class="admin-textarea" placeholder="Необязательно: правильный образец текста для сверки после отправки..."></textarea>
            </div>

            <label class="row small" style="margin-bottom:12px;cursor:pointer">
              <input type="checkbox" name="notify" checked />
              <span>Сразу отправить уведомление (в колокольчик) всем ученикам группы</span>
            </label>

            <button type="submit" class="btn sm">Опубликовать домашнее задание</button>
          </form>
        </details>
      </section>

      ${
        assignments.length === 0
          ? `<div class="card"><p class="small muted" style="margin:0">Для этой группы пока не назначено ни одного домашнего задания. Нажмите «+ Назначить новое домашнее задание» выше.</p></div>`
          : `
        <div class="srs-top-cards">
          <!-- Левая колонка: список заданий -->
          <section class="card">
            <h3 style="margin:0 0 10px">Задания группы</h3>
            <div class="list-stack">
              ${assignments
                .map((a) => {
                  const isSel = a.id === activeAssignment?.id;
                  return `
                    <div class="admin-item-row" style="cursor:pointer;border-color:${
                      isSel ? 'var(--brand)' : 'var(--border)'
                    };background:${isSel ? 'var(--brand-soft)' : 'var(--bg)'}" data-pick-asg="${a.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${esc(HW_TYPE_LABELS[a.type] || a.type)}</span>
                          ${a.due_date ? `<span class="small muted">до ${esc(a.due_date)}</span>` : ''}
                        </div>
                        <b>${esc(a.title)}</b>
                        ${formatAssignmentLessons(a)}
                      </div>
                      <button type="button" class="btn outline sm" title="Удалить задание" data-del-asg="${a.id}">🗑</button>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </section>

          <!-- Правая колонка: работы учеников по выбранному заданию -->
          <section class="card">
            ${
              !activeAssignment
                ? `<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>`
                : `
              <div class="row" style="justify-content:space-between;margin-bottom:8px">
                <span class="badge ok">${esc(HW_TYPE_LABELS[activeAssignment.type])}</span>
                ${
                  activeAssignment.due_date
                    ? `<span class="small muted">Срок: <b>${esc(activeAssignment.due_date)}</b></span>`
                    : ''
                }
              </div>
              <h3 style="margin:0 0 6px">${esc(activeAssignment.title)}</h3>
              ${
                activeAssignment.instructions
                  ? `<p class="small muted" style="margin:0 0 14px">${esc(activeAssignment.instructions)}</p>`
                  : ''
              }

              ${
                activeAssignment.type === 'written'
                  ? this.renderWrittenSubmissionsReview(activeSubs.written, signedUrlMap)
                  : this.renderQuizSubmissionsReview(activeSubs.quiz)
              }
            `
            }
          </section>
        </div>
      `
      }
    `;

    slot.querySelector<HTMLSelectElement>('#hw-group-select')?.addEventListener('change', (ev) => {
      this.selectedGroupId = (ev.target as HTMLSelectElement).value || null;
      this.selectedAssignmentId = null;
      reload();
    });

    const selectedLessonIds = new Set<number>();
    const lessonsSummaryEl = slot.querySelector<HTMLElement>('#hw-lessons-summary');
    const lessonsListEl = slot.querySelector<HTMLElement>('#hw-lessons-list');
    const levelFilterEl = slot.querySelector<HTMLSelectElement>('#hw-level-filter');

    const updateLessonsSummary = (): void => {
      if (!lessonsSummaryEl) return;
      if (selectedLessonIds.size === 0) {
        lessonsSummaryEl.textContent = 'По всему уровню группы (нажмите, чтобы выбрать конкретные уроки)';
        lessonsSummaryEl.style.color = 'var(--text)';
        return;
      }
      const picked = [...selectedLessonIds]
        .map((id) => lessonById.get(id))
        .filter(Boolean)
        .sort((a, b) => (a!.sort ?? a!.number) - (b!.sort ?? b!.number));
      const preview = picked
        .slice(0, 6)
        .map((l) => `Ур. ${l!.number}`)
        .join(', ');
      const suffix = picked.length > 6 ? ` и ещё ${picked.length - 6}` : '';
      lessonsSummaryEl.textContent = `✓ Выбрано уроков: ${selectedLessonIds.size} (${preview}${suffix})`;
      lessonsSummaryEl.style.color = 'var(--brand)';
    };

    const wireLessonCheckboxes = (): void => {
      if (!lessonsListEl) return;
      lessonsListEl.querySelectorAll<HTMLInputElement>('.hw-lesson-cb').forEach((cb) => {
        cb.addEventListener('change', () => {
          const lid = Number(cb.value);
          if (cb.checked) selectedLessonIds.add(lid);
          else selectedLessonIds.delete(lid);
          updateLessonsSummary();
        });
      });
      lessonsListEl.querySelectorAll<HTMLButtonElement>('[data-hw-toggle-ch]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ids = (btn.dataset.hwToggleCh || '')
            .split(',')
            .map(Number)
            .filter((n) => Number.isFinite(n) && n > 0);
          const allChecked = ids.every((id) => selectedLessonIds.has(id));
          for (const id of ids) {
            if (allChecked) selectedLessonIds.delete(id);
            else selectedLessonIds.add(id);
          }
          lessonsListEl.querySelectorAll<HTMLInputElement>('.hw-lesson-cb').forEach((cb) => {
            cb.checked = selectedLessonIds.has(Number(cb.value));
          });
          updateLessonsSummary();
        });
      });
    };

    wireLessonCheckboxes();

    levelFilterEl?.addEventListener('change', () => {
      const lvId = Number(levelFilterEl.value) || null;
      if (lessonsListEl) {
        lessonsListEl.innerHTML = renderLevelLessonCheckboxes(lvId, selectedLessonIds);
        wireLessonCheckboxes();
      }
    });

    slot.querySelector('#hw-lessons-clear')?.addEventListener('click', () => {
      selectedLessonIds.clear();
      lessonsListEl?.querySelectorAll<HTMLInputElement>('.hw-lesson-cb').forEach((cb) => {
        cb.checked = false;
      });
      updateLessonsSummary();
    });

    slot.querySelector('#hw-lessons-all')?.addEventListener('click', () => {
      lessonsListEl?.querySelectorAll<HTMLInputElement>('.hw-lesson-cb').forEach((cb) => {
        cb.checked = true;
        selectedLessonIds.add(Number(cb.value));
      });
      updateLessonsSummary();
    });

    const hwTypeSel = slot.querySelector<HTMLSelectElement>('#hw-type-select');
    const hwQCountField = slot.querySelector<HTMLElement>('#hw-qcount-field');
    const hwRefField = slot.querySelector<HTMLElement>('#hw-ref-field');
    const syncHwFormatFields = (): void => {
      const isWritten = (hwTypeSel?.value || 'written') === 'written';
      if (hwQCountField) hwQCountField.style.display = isWritten ? 'none' : '';
      if (hwRefField) hwRefField.style.display = isWritten ? '' : 'none';
    };
    syncHwFormatFields();
    hwTypeSel?.addEventListener('change', syncHwFormatFields);

    slot.querySelector('#hw-target-groups-all')?.addEventListener('click', () => {
      const cbs = Array.from(slot.querySelectorAll<HTMLInputElement>('.hw-target-group-cb'));
      const allChecked = cbs.every((cb) => cb.checked);
      cbs.forEach((cb) => {
        cb.checked = !allChecked || cb.value === currentGroup?.id;
      });
    });

    slot.querySelector('#form-create-hw')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (!currentGroup) return;
      const fd = new FormData(ev.target as HTMLFormElement);
      const title = String(fd.get('title') || '').trim();
      const type = (String(fd.get('type') || 'written') as HomeworkType) || 'written';
      const lessonIds = [...selectedLessonIds];
      const lessonId = lessonIds.length > 0 ? lessonIds[0] : null;
      const questionCount = Number(fd.get('question_count') || 8);
      const dueDate = String(fd.get('due_date') || '').trim() || null;
      const instructions = String(fd.get('instructions') || '').trim();
      const refBody = String(fd.get('ref_body') || '').trim();
      const notify = fd.get('notify') !== null;

      if (!title) return;

      const checkedGroupIds = Array.from(
        slot.querySelectorAll<HTMLInputElement>('.hw-target-group-cb:checked')
      ).map((cb) => cb.value);
      const targetGroupIds = checkedGroupIds.length > 0 ? checkedGroupIds : [currentGroup.id];

      let lastCreatedForCurrent: HomeworkAssignment | null = null;
      for (const gid of targetGroupIds) {
        const created = await createGroupAssignment({
          groupId: gid,
          lessonId,
          lessonIds,
          title,
          type,
          questionCount,
          instructions,
          dueDate,
          refBody,
          notify
        });
        if (gid === currentGroup.id) lastCreatedForCurrent = created;
      }

      if (lastCreatedForCurrent) this.selectedAssignmentId = lastCreatedForCurrent.id;
      this.flash =
        targetGroupIds.length > 1
          ? `✓ Домашнее задание «${title}» опубликовано сразу для ${targetGroupIds.length} групп${notify ? ' и отправлено ученикам в уведомления' : ''}!`
          : `✓ Домашнее задание «${title}» опубликовано${notify ? ' и отправлено ученикам в уведомления' : ''}!`;
      await reload();
    });

    slot.querySelectorAll<HTMLElement>('[data-pick-asg]').forEach((el) => {
      el.addEventListener('click', (ev) => {
        if ((ev.target as HTMLElement).closest('[data-del-asg]')) return;
        this.selectedAssignmentId = el.dataset.pickAsg || null;
        reload();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-del-asg]').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        const aid = btn.dataset.delAsg || '';
        if (!window.confirm('Удалить это домашнее задание и все ответы по нему?')) return;
        await deleteGroupAssignment(aid);
        if (this.selectedAssignmentId === aid) this.selectedAssignmentId = null;
        this.flash = 'Домашнее задание удалено.';
        await reload();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-review-ws]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const subId = btn.dataset.reviewWs || '';
        const status = (btn.dataset.status as 'checked' | 'redo') || 'checked';
        const input = slot.querySelector<HTMLInputElement>(`#ws-comment-${subId}`);
        const comment = input?.value || '';
        await reviewWrittenHomework({ submissionId: subId, status, comment });
        this.flash =
          status === 'checked'
            ? '✓ Работа проверена и зачтена! Ученику отправлено уведомление.'
            : '↻ Работа отправлена на доработку с вашим комментарием.';
        await reload();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-save-qcomment]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const subId = btn.dataset.saveQcomment || '';
        const input = slot.querySelector<HTMLInputElement>(`#qz-comment-${subId}`);
        await updateQuizSubmissionComment(subId, input?.value || '');
        this.flash = '✓ Комментарий к тесту сохранён.';
        await reload();
      });
    });
  }

  private renderWrittenSubmissionsReview(
    written: WrittenSubmissionRow[],
    signedUrlMap: Record<string, Array<{ path: string; url: string; name: string }>>
  ): string {
    if (!written.length) {
      return `<p class="small muted" style="margin:0">Пока никто из учеников не прислал письменную работу по этому заданию.</p>`;
    }

    return `
      <div class="list-stack">
        ${written
          .map((ws) => {
            const files = signedUrlMap[ws.id] ?? [];
            const stBadge =
              ws.status === 'checked'
                ? '<span class="badge ok">✓ Зачтено</span>'
                : ws.status === 'redo'
                ? '<span class="badge danger-badge">↻ На доработку</span>'
                : '<span class="badge">⏳ Ждёт проверки</span>';
            return `
              <div style="padding:14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
                <div class="row" style="justify-content:space-between;margin-bottom:6px">
                  <b>${esc(ws.profiles?.full_name || 'Ученик')}</b>
                  <div class="row" style="gap:6px">
                    ${ws.late ? '<span class="badge danger-badge">Сдано после срока</span>' : ''}
                    ${stBadge}
                  </div>
                </div>
                <div class="small muted" style="margin-bottom:8px">
                  Отправлено: ${new Date(ws.updated_at).toLocaleString('ru-RU')}
                </div>
                ${
                  ws.note
                    ? `<div style="padding:10px 12px;border-radius:10px;background:var(--surface);border:1px solid var(--border);margin-bottom:10px;white-space:pre-wrap">${esc(
                        ws.note
                      )}</div>`
                    : ''
                }
                ${
                  files.length
                    ? `<div class="small muted" style="margin-bottom:6px">Прикреплённые фото тетради / файлы (${files.length}):</div>
                       <div class="row" style="gap:10px;margin-bottom:10px">
                         ${files
                           .map((f) => {
                             const isPdf = f.name.toLowerCase().endsWith('.pdf');
                             return isPdf
                               ? `<a href="${esc(f.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${esc(
                                   f.name
                                 )}</a>`
                               : `<a href="${esc(f.url)}" target="_blank" rel="noopener" title="Открыть фото в полном размере">
                                    <img src="${esc(
                                      f.url
                                    )}" alt="${esc(f.name)}" style="width:96px;height:96px;object-fit:cover;border-radius:10px;border:1.5px solid var(--border)" />
                                  </a>`;
                           })
                           .join('')}
                       </div>`
                    : ''
                }
                <div class="field" style="margin-bottom:8px">
                  <input
                    id="ws-comment-${ws.id}"
                    value="${esc(ws.teacher_comment || '')}"
                    placeholder="Комментарий наставника (замечания по почерку, огласовкам, грамматике)..."
                  />
                </div>
                <div class="row" style="gap:8px">
                  <button type="button" class="btn sm" data-review-ws="${ws.id}" data-status="checked">✓ Зачесть работу</button>
                  <button type="button" class="btn outline sm" data-review-ws="${ws.id}" data-status="redo">↻ Отправить на доработку</button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  private renderQuizSubmissionsReview(quiz: QuizSubmissionRow[]): string {
    if (!quiz.length) {
      return `<p class="small muted" style="margin:0">Пока никто из учеников не прошёл этот тест.</p>`;
    }

    return `
      <div class="list-stack">
        ${quiz
          .map(
            (q) => `
          <div style="padding:12px 14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
            <div class="row" style="justify-content:space-between;margin-bottom:6px">
              <b>${esc(q.profiles?.full_name || 'Ученик')}</b>
              <span class="badge ${q.score >= 75 ? 'ok' : 'danger-badge'}">Результат: ${q.score}%</span>
            </div>
            <div class="small muted" style="margin-bottom:8px">
              Сдано: ${new Date(q.submitted_at).toLocaleString('ru-RU')}
            </div>
            <div class="row" style="gap:8px">
              <input
                id="qz-comment-${q.id}"
                value="${esc(q.teacher_comment || '')}"
                placeholder="Комментарий преподавателя..."
                style="flex:1;padding:8px 11px;border-radius:10px;border:1px solid var(--border);background:var(--surface)"
              />
              <button type="button" class="btn outline sm" data-save-qcomment="${q.id}">Сохранить</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  private renderMessagesTab(
    slot: HTMLElement,
    groups: StudyGroup[],
    gradebook: GradebookStudentRow[],
    sentMessages: SentMessageRow[],
    reload: () => Promise<void>
  ): void {
    const dm = this.dmTargetStudent;

    slot.innerHTML = `
      <div class="srs-top-cards">
        <section class="card">
          <h3 style="margin:0 0 8px">🔔 Отправить объявление или личное уведомление</h3>
          <p class="small muted" style="margin:0 0 12px">
            Сообщение мгновенно появится у выбранных учеников под иконкой колокольчика в верхней панели.
          </p>
          <form id="form-send-msg">
            <div class="field">
              <label class="small">Получатели</label>
              <select name="audience_combo" id="msg-audience-select" class="admin-select">
                ${
                  dm
                    ? `<option value="student:${esc(dm.id)}" selected>Лично ученику: ${esc(dm.name)}</option>`
                    : ''
                }
                ${groups
                  .filter((g) => !g.archived_at)
                  .map((g) => `<option value="group:${g.id}">Группа: ${esc(g.name)}</option>`)
                  .join('')}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${gradebook
                  .filter((st) => !dm || st.student_id !== dm.id)
                  .map(
                    (st) =>
                      `<option value="student:${st.student_id}">Лично: ${esc(st.full_name || 'Ученик')}</option>`
                  )
                  .join('')}
              </select>
            </div>
            <div class="field">
              <label class="small">Заголовок *</label>
              <input name="title" required maxlength="120" placeholder="Например: Напоминание о живом уроке в четверг в 19:00" />
            </div>
            <div class="field">
              <label class="small">Текст сообщения</label>
              <textarea name="body" rows="3" class="admin-textarea" placeholder="Подробности объявления, ссылка на занятие или пожелание ученикам..."></textarea>
            </div>
            <button type="submit" class="btn">Отправить уведомление</button>
          </form>
        </section>

        <section class="card">
          <h3 style="margin:0 0 10px">История отправленных уведомлений (${sentMessages.length})</h3>
          ${
            sentMessages.length === 0
              ? `<p class="small muted" style="margin:0">Вы ещё не отправляли объявлений ученикам.</p>`
              : `
            <div class="list-stack" style="max-height:420px;overflow-y:auto">
              ${sentMessages
                .map(
                  (m) => `
                <div style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;margin-bottom:4px">
                    <span class="badge">${esc(m.audience_label || m.audience)}</span>
                    <span class="small muted">${new Date(m.created_at).toLocaleString('ru-RU')}</span>
                  </div>
                  <b>${esc(m.title)}</b>
                  ${m.body ? `<div class="small muted" style="margin-top:4px;white-space:pre-wrap">${esc(m.body)}</div>` : ''}
                </div>
              `
                )
                .join('')}
            </div>
          `
          }
        </section>
      </div>
    `;

    slot.querySelector('#form-send-msg')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target as HTMLFormElement);
      const combo = String(fd.get('audience_combo') || 'all:');
      const [audRaw, refRaw] = combo.split(':');
      const audience = (audRaw as 'all' | 'section' | 'group' | 'student') || 'all';
      const audienceRef = refRaw ? refRaw : null;
      const title = String(fd.get('title') || '').trim();
      const body = String(fd.get('body') || '').trim();
      if (!title) return;

      const count = await sendTeacherAnnouncement({ title, body, audience, audienceRef });
      this.dmTargetStudent = null;
      this.flash = `✓ Уведомление «${title}» отправлено (получателей: ${count}).`;
      await reload();
    });
  }

  private async openFamilyChatModal(reload: () => Promise<void>): Promise<void> {
    document.getElementById('ar-family-chat-modal')?.remove();

    const backdrop = document.createElement('div');
    backdrop.id = 'ar-family-chat-modal';
    backdrop.className = 'settings-backdrop';

    let candidates: FamilyChatCandidate[] = [];
    let existingChats: AdminFamilyChat[] = [];
    let mode: 'create' | 'manage' = 'create';
    let addTargetChatId: string | null = null;
    let loading = true;
    let busy = false;
    let errorMsg: string | null = null;
    let successMsg: string | null = null;
    let titleDraft = '';
    let searchDraft = '';
    const selectedIds = new Set<string>();

    const close = () => backdrop.remove();

    const refreshData = async () => {
      const [cands, chats] = await Promise.all([
        fetchFamilyChatCandidates(),
        fetchAdminFamilyChats()
      ]);
      candidates = cands;
      existingChats = chats;
    };

    const draw = () => {
      const targetChat = addTargetChatId
        ? existingChats.find((c) => c.room_id === addTargetChatId) || null
        : null;
      const excludeSet = new Set(targetChat?.member_ids || []);

      const q = searchDraft.trim().toLowerCase();
      const basePool = targetChat
        ? candidates.filter((c) => !excludeSet.has(c.user_id))
        : candidates;
      const filtered = q
        ? basePool.filter(
            (c) =>
              c.full_name.toLowerCase().includes(q) ||
              c.group_name.toLowerCase().includes(q)
          )
        : basePool;
      const males = filtered.filter((c) => c.section === 'male');
      const females = filtered.filter((c) => c.section === 'female');
      const others = filtered.filter((c) => c.section !== 'male' && c.section !== 'female');

      const renderList = (label: string, items: FamilyChatCandidate[]) => {
        if (!items.length) return '';
        return `
          <div class="small muted" style="font-weight:700;margin:10px 0 6px">${esc(label)}</div>
          <div style="display:grid;gap:6px">
            ${items
              .map((c) => {
                const checked = selectedIds.has(c.user_id);
                return `
                  <label style="display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:12px;border:1.5px solid ${checked ? 'var(--brand)' : 'var(--border)'};background:var(--surface-alt);cursor:pointer">
                    <input type="checkbox" data-fam-uid="${c.user_id}" ${checked ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--brand)" />
                    <div style="min-width:0;flex:1">
                      <div style="font-weight:700;font-size:14.5px">${esc(c.full_name)}</div>
                      <div class="small muted">${esc(c.group_name)}</div>
                    </div>
                  </label>
                `;
              })
              .join('')}
          </div>
        `;
      };

      backdrop.innerHTML = `
        <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Семейные чаты">
          <div class="settings-sheet-head">
            <h2 class="settings-title">👨‍👩‍👧 Семейные чаты</h2>
            <button type="button" class="settings-close-btn" id="fam-modal-close" aria-label="Закрыть">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                <line x1="6" y1="6" x2="18" y2="18"></line>
                <line x1="18" y1="6" x2="6" y2="18"></line>
              </svg>
            </button>
          </div>

          <div class="row" style="gap:6px;margin-bottom:12px">
            <button type="button" class="btn sm ${mode === 'create' ? '' : 'outline'}" id="fam-tab-create" style="flex:1">+ Создать новый</button>
            <button type="button" class="btn sm ${mode === 'manage' ? '' : 'outline'}" id="fam-tab-manage" style="flex:1">Существующие (${existingChats.length})</button>
          </div>

          <p class="small muted" style="margin:0 0 12px;line-height:1.45">
            🔒 <b>Полная приватность:</b> переписка и звонки доступны <b>только</b> членам семьи — администратор и учителя видят лишь название и состав участников.
          </p>

          ${errorMsg ? `<div class="chat-error-bar" style="border-radius:10px;margin-bottom:10px">${esc(errorMsg)}</div>` : ''}
          ${successMsg ? `<div class="card" style="padding:10px 12px;margin-bottom:10px;border-color:var(--brand);background:var(--brand-soft);font-size:13.5px;font-weight:700">${esc(successMsg)}</div>` : ''}

          ${
            mode === 'manage' && !targetChat
              ? `<div style="max-height:340px;overflow-y:auto;display:grid;gap:10px">
                   ${
                     loading
                       ? `<p class="small muted" style="text-align:center;padding:18px 0">Загрузка…</p>`
                       : existingChats.length === 0
                       ? `<p class="small muted" style="text-align:center;padding:18px 0">Семейных чатов пока нет. Создайте первый во вкладке «+ Создать новый».</p>`
                       : existingChats
                           .map(
                             (fc) => `
                               <div class="card" style="padding:12px 14px">
                                 <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                                   <strong style="font-size:15px">👨‍👩‍👧 ${esc(fc.title)}</strong>
                                   <button type="button" class="btn outline sm" data-fam-add-to="${fc.room_id}">+ Добавить участника</button>
                                 </div>
                                 <div class="small muted">
                                   Участники (${fc.member_names.length}): ${esc(fc.member_names.join(', ') || '—')}
                                 </div>
                               </div>
                             `
                           )
                           .join('')
                   }
                 </div>`
              : `
                ${
                  targetChat
                    ? `<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px;padding:8px 12px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border)">
                         <span class="small"><b>Добавление в:</b> ${esc(targetChat.title)}</span>
                         <button type="button" class="btn outline sm" id="fam-back-list">← Назад</button>
                       </div>`
                    : `<div class="field" style="margin-bottom:10px">
                         <label class="small">Название семейного чата *</label>
                         <input type="text" id="fam-title-input" value="${esc(titleDraft)}" maxlength="80" placeholder="Например: Семья Ахмадовых" style="font-size:16px" />
                       </div>`
                }

                <div class="field" style="margin-bottom:8px">
                  <input type="search" id="fam-search-input" value="${esc(searchDraft)}" placeholder="🔍 Поиск ученика по имени или группе…" style="font-size:16px" />
                </div>

                <div style="max-height:240px;overflow-y:auto;padding-right:2px;margin-bottom:14px">
                  ${
                    loading
                      ? `<p class="small muted" style="text-align:center;padding:18px 0">Загрузка учеников…</p>`
                      : filtered.length === 0
                      ? `<p class="small muted" style="text-align:center;padding:18px 0">Нет доступных учеников</p>`
                      : `${renderList('Мужские группы', males)}${renderList('Женские группы', females)}${renderList('Другие группы', others)}`
                  }
                </div>

                <div class="row" style="justify-content:space-between;align-items:center;gap:10px">
                  <span class="small muted">Выбрано: <b>${selectedIds.size}</b></span>
                  <button type="button" class="btn" id="fam-create-submit" ${busy ? 'disabled' : ''}>
                    ${
                      busy
                        ? 'Сохранение…'
                        : targetChat
                        ? 'Добавить в семейный чат'
                        : 'Создать семейный чат'
                    }
                  </button>
                </div>
              `
          }
        </div>
      `;

      backdrop.querySelector('#fam-modal-close')?.addEventListener('click', close);
      backdrop.querySelector('#fam-tab-create')?.addEventListener('click', () => {
        mode = 'create';
        addTargetChatId = null;
        selectedIds.clear();
        errorMsg = null;
        successMsg = null;
        draw();
      });
      backdrop.querySelector('#fam-tab-manage')?.addEventListener('click', () => {
        mode = 'manage';
        addTargetChatId = null;
        selectedIds.clear();
        errorMsg = null;
        successMsg = null;
        draw();
      });
      backdrop.querySelector('#fam-back-list')?.addEventListener('click', () => {
        addTargetChatId = null;
        selectedIds.clear();
        searchDraft = '';
        errorMsg = null;
        draw();
      });
      backdrop.querySelectorAll<HTMLElement>('[data-fam-add-to]').forEach((btn) => {
        btn.addEventListener('click', () => {
          addTargetChatId = btn.dataset.famAddTo || null;
          selectedIds.clear();
          searchDraft = '';
          errorMsg = null;
          successMsg = null;
          draw();
        });
      });

      backdrop.querySelector<HTMLInputElement>('#fam-title-input')?.addEventListener('input', (ev) => {
        titleDraft = (ev.target as HTMLInputElement).value;
      });
      const searchEl = backdrop.querySelector<HTMLInputElement>('#fam-search-input');
      searchEl?.addEventListener('input', (ev) => {
        searchDraft = (ev.target as HTMLInputElement).value;
        draw();
        const nextSearch = backdrop.querySelector<HTMLInputElement>('#fam-search-input');
        if (nextSearch) {
          nextSearch.focus();
          nextSearch.setSelectionRange(searchDraft.length, searchDraft.length);
        }
      });

      backdrop.querySelectorAll<HTMLInputElement>('[data-fam-uid]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const uid = cb.dataset.famUid;
          if (!uid) return;
          if (cb.checked) selectedIds.add(uid);
          else selectedIds.delete(uid);
          draw();
        });
      });

      backdrop.querySelector('#fam-create-submit')?.addEventListener('click', async () => {
        if (targetChat) {
          if (selectedIds.size < 1) {
            errorMsg = 'Выберите хотя бы 1 ученика для добавления';
            draw();
            return;
          }
          busy = true;
          errorMsg = null;
          draw();
          try {
            const added = await addFamilyChatMembers(targetChat.room_id, [...selectedIds]);
            await refreshData();
            addTargetChatId = null;
            selectedIds.clear();
            searchDraft = '';
            busy = false;
            successMsg = `✓ В чат «${targetChat.title}» добавлено участников: ${added}`;
            draw();
          } catch (err) {
            busy = false;
            errorMsg = (err as Error).message;
            draw();
          }
          return;
        }

        const cleanTitle = titleDraft.trim();
        if (cleanTitle.length < 2) {
          errorMsg = 'Введите название чата (минимум 2 символа)';
          draw();
          return;
        }
        if (selectedIds.size < 2) {
          errorMsg = 'Выберите минимум 2 членов семьи';
          draw();
          return;
        }
        busy = true;
        errorMsg = null;
        draw();
        try {
          await createFamilyChat(cleanTitle, [...selectedIds]);
          close();
          this.flash = `✓ Приватный семейный чат «${cleanTitle}» создан (участников: ${selectedIds.size}). Он уже появился в их чатах.`;
          await reload();
        } catch (err) {
          busy = false;
          errorMsg = (err as Error).message;
          draw();
        }
      });
    };

    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) close();
    });

    document.body.appendChild(backdrop);
    draw();

    try {
      await refreshData();
    } catch (err) {
      errorMsg = (err as Error).message;
    } finally {
      loading = false;
      draw();
    }
  }
}
