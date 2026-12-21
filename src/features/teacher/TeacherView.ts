import type { CurriculumOverview } from '../../core/api';
import type { Profile } from '../../domain/types';
import { esc } from '../../ui/helpers';
import { mountLiveAudiencePanel } from '../live/LiveAudiencePanel';
import {
  createGroupAssignment,
  createHomeworkSignedUrls,
  createStudyGroup,
  deleteGroupAssignment,
  fetchAssignmentSubmissions,
  fetchGroupAssignments,
  fetchGroupGradebook,
  fetchSentMessages,
  fetchTeacherGroups,
  HW_TYPE_LABELS,
  regenerateInviteCode,
  removeStudentFromGroup,
  reviewWrittenHomework,
  sectionLabel,
  sendTeacherAnnouncement,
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
      const lessons = (opts.overview?.lessons ?? []).filter((l) => l.status === 'published');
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
        this.renderGroupsTab(subSlot, groups, levels, opts.userId, reload);
      } else if (this.subTab === 'gradebook') {
        this.renderGradebookTab(subSlot, groups, currentGroup, gradebook, reload);
      } else if (this.subTab === 'homework') {
        this.renderHomeworkTab(
          subSlot,
          groups,
          currentGroup,
          lessons,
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

                  <div class="row" style="gap:8px">
                    <button type="button" class="btn sm" data-open-gradebook="${g.id}">📊 Журнал</button>
                    <button type="button" class="btn outline sm" data-open-hw="${g.id}">✍️ Задания</button>
                    <button type="button" class="btn outline sm" data-toggle-archive="${g.id}" data-archived="${archived ? '1' : '0'}">
                      ${archived ? 'Вернуть из архива' : 'В архив'}
                    </button>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      `
      }
    `;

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
  }

  private renderGradebookTab(
    slot: HTMLElement,
    groups: StudyGroup[],
    currentGroup: StudyGroup | null,
    gradebook: GradebookStudentRow[],
    reload: () => Promise<void>
  ): void {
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
                  <td><span class="badge">${esc(st.level_title || 'Уровень 0')}</span></td>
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
                      <button type="button" class="btn outline sm" data-dm-student="${st.student_id}" data-dm-name="${esc(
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
      btn.addEventListener('click', async () => {
        if (!currentGroup) return;
        const sid = btn.dataset.kickStudent || '';
        const sname = btn.dataset.kickName || 'Ученик';
        if (!window.confirm(`Исключить ученика «${sname}» из группы «${currentGroup.name}»?`)) return;
        await removeStudentFromGroup(currentGroup.id, sid);
        this.flash = `Ученик «${sname}» удалён из группы.`;
        await reload();
      });
    });
  }

  private renderHomeworkTab(
    slot: HTMLElement,
    groups: StudyGroup[],
    currentGroup: StudyGroup | null,
    lessons: NonNullable<CurriculumOverview['lessons']>,
    assignments: HomeworkAssignment[],
    activeSubs: { quiz: QuizSubmissionRow[]; written: WrittenSubmissionRow[] },
    signedUrlMap: Record<string, Array<{ path: string; url: string; name: string }>>,
    reload: () => Promise<void>
  ): void {
    if (!groups.length) {
      slot.innerHTML = `<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>`;
      return;
    }

    const activeAssignment = assignments.find((a) => a.id === this.selectedAssignmentId) ?? null;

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
            <div class="grid" style="margin-top:0">
              <div class="field">
                <label class="small">Название задания *</label>
                <input name="title" required placeholder="Например: Прописать диалог Урока 1 в тетради и прислать фото" />
              </div>
              <div class="field">
                <label class="small">Формат задания *</label>
                <select name="type" id="hw-type-select" class="admin-select">
                  ${(Object.keys(HW_TYPE_LABELS) as HomeworkType[])
                    .map((k) => `<option value="${k}">${esc(HW_TYPE_LABELS[k])}</option>`)
                    .join('')}
                </select>
              </div>
            </div>

            <div class="grid" style="margin-top:0">
              <div class="field">
                <label class="small">Привязка к уроку (необязательно)</label>
                <select name="lesson_id" class="admin-select">
                  <option value="">По всему уровню группы</option>
                  ${lessons.map((l) => `<option value="${l.id}">${esc(l.title)}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label class="small">Кол-во вопросов (для теста)</label>
                <input name="question_count" type="number" min="3" max="30" value="8" />
              </div>
              <div class="field">
                <label class="small">Срок сдачи (необязательно)</label>
                <input name="due_date" type="date" />
              </div>
            </div>

            <div class="field">
              <label class="small">Инструкция для учеников</label>
              <textarea name="instructions" rows="2" class="admin-textarea" placeholder="Опишите, что нужно сделать (например: перепишите слова с огласовками 3 раза и составьте 3 именных предложения)..."></textarea>
            </div>

            <div class="field">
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
                  const les = lessons.find((l) => l.id === a.lesson_id);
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
                        ${les ? `<div class="small muted">Урок: ${esc(les.title)}</div>` : ''}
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

    slot.querySelector('#form-create-hw')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (!currentGroup) return;
      const fd = new FormData(ev.target as HTMLFormElement);
      const title = String(fd.get('title') || '').trim();
      const type = (String(fd.get('type') || 'written') as HomeworkType) || 'written';
      const lessonRaw = String(fd.get('lesson_id') || '');
      const lessonId = lessonRaw ? Number(lessonRaw) : null;
      const questionCount = Number(fd.get('question_count') || 8);
      const dueDate = String(fd.get('due_date') || '').trim() || null;
      const instructions = String(fd.get('instructions') || '').trim();
      const refBody = String(fd.get('ref_body') || '').trim();
      const notify = fd.get('notify') !== null;

      if (!title) return;
      const created = await createGroupAssignment({
        groupId: currentGroup.id,
        lessonId,
        title,
        type,
        questionCount,
        instructions,
        dueDate,
        refBody,
        notify
      });
      this.selectedAssignmentId = created.id;
      this.flash = `✓ Домашнее задание «${created.title}» опубликовано${notify ? ' и отправлено ученикам в уведомления' : ''}!`;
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
}
