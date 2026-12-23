import { uiText } from '../../core/i18n';
import type { Exercise, HarakatMode } from '../../domain/types';
import { ExerciseRunner } from '../../engine/ExerciseRunner';
import { esc } from '../../ui/helpers';
import { settingsManager } from '../settings/SettingsManager';
import {
  createHomeworkSignedUrls,
  fetchHomeworkQuestions,
  fetchStudentGroupsAndHomework,
  HW_TYPE_LABELS,
  leaveStudyGroup,
  sectionLabel,
  submitHomeworkQuiz,
  submitWrittenHomework,
  uploadHomeworkFiles,
  type HomeworkAssignment,
  type StudentGroupBundle
} from '../teacher/teacherApi';

export async function mountStudentHomeworkSection(
  container: HTMLElement,
  opts: {
    studentId: string;
    harakatMode: HarakatMode;
    onChanged: () => Promise<void> | void;
  }
): Promise<void> {
  let bundle: StudentGroupBundle = {
    groups: [],
    assignments: [],
    quizSubs: {},
    writtenSubs: {},
    refs: {}
  };
  let activeQuizAssignment: HomeworkAssignment | null = null;
  let activeQuizQuestions: Exercise[] = [];
  let signedFilesByAsg: Record<string, Array<{ path: string; url: string; name: string }>> = {};
  let flash: string | null = null;
  let cardFlash: Record<string, string> = {};

  const loadAll = async (): Promise<void> => {
    bundle = await fetchStudentGroupsAndHomework(opts.studentId);
    signedFilesByAsg = {};
    for (const [aid, ws] of Object.entries(bundle.writtenSubs)) {
      if (ws.files?.length) {
        signedFilesByAsg[aid] = await createHomeworkSignedUrls(ws.files);
      }
    }
  };

  const draw = (): void => {
    if (activeQuizAssignment) {
      const asg = activeQuizAssignment;
      container.innerHTML = `
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${esc(HW_TYPE_LABELS[asg.type])}</span>
              <h3 style="margin:6px 0 0">${esc(asg.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `;

      container.querySelector('#hw-quiz-cancel')?.addEventListener('click', () => {
        activeQuizAssignment = null;
        draw();
      });

      const runnerSlot = container.querySelector<HTMLElement>('#hw-runner-slot');
      if (runnerSlot) {
        new ExerciseRunner().mount(runnerSlot, {
          exercises: activeQuizQuestions,
          harakatMode: opts.harakatMode,
          finalCheckMode: false,
          onComplete: async (scorePct, mistakes) => {
            await submitHomeworkQuiz(asg.id, scorePct, mistakes);
            activeQuizAssignment = null;
            flash = `✓ Домашнее задание «${asg.title}» сдано (${scorePct}%)! Начислено +25 XP за первое выполнение.`;
            await loadAll();
            draw();
            await opts.onChanged();
          }
        });
      }
      return;
    }

    container.innerHTML = `
      ${
        flash
          ? `<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${esc(
              flash
            )}</b></div>`
          : ''
      }

      <div class="srs-top-cards" style="margin-bottom:16px">
        <!-- Мои группы + Вход по коду приглашения -->
        <section class="card">
          <h3 style="margin:0 0 8px">${esc(uiText(settingsManager.prefs.lang, 'hw_group_title'))}</h3>
          ${
            bundle.groups.length === 0
              ? `<p class="small muted" style="margin:0 0 12px">
                   ${esc(uiText(settingsManager.prefs.lang, 'hw_group_solo_desc'))}
                 </p>`
              : `
                <div class="list-stack" style="margin-bottom:12px">
                  ${bundle.groups
                    .map(
                      (g) => `
                    <div class="admin-item-row" style="padding:10px 12px">
                      <div>
                        <b>${esc(g.name)}</b>
                        <div class="small muted">${esc(sectionLabel(g.section))}</div>
                      </div>
                      <button type="button" class="btn outline sm" data-leave-group="${g.id}" data-group-name="${esc(
                        g.name
                      )}">Выйти</button>
                    </div>
                  `
                    )
                    .join('')}
                </div>
                <p class="small muted" style="margin:0 0 8px">Присоединиться к ещё одной группе:</p>
              `
          }
          <form id="join-group-form" class="row">
            <input
              name="code"
              placeholder="${esc(uiText(settingsManager.prefs.lang, 'hw_group_code_ph'))}"
              maxlength="12"
              class="admin-select"
              style="width:170px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">${esc(uiText(settingsManager.prefs.lang, 'hw_group_join'))}</button>
          </form>
        </section>

        ${
          bundle.groups.length === 0 && bundle.assignments.length === 0
            ? ''
            : `<!-- Сводка по домашним заданиям -->
        <section class="card">
          <h3 style="margin:0 0 8px">📝 Мои домашние задания (${bundle.assignments.length})</h3>
          ${
            bundle.assignments.length === 0
              ? `<p class="small muted" style="margin:0">
                   Преподаватель пока не назначил новых домашних заданий вашей группе.
                 </p>`
              : `
                <p class="small muted" style="margin:0">
                  За каждое сданное домашнее задание начисляется <b>+25 очков опыта (XP)</b>. В письменных заданиях можно прикрепить фото своей тетради (JPEG, PNG, WebP или PDF).
                </p>
              `
          }
        </section>`
        }
      </div>

      ${
        bundle.assignments.length > 0
          ? `
        <section class="card" style="margin-bottom:16px">
          <h3 style="margin:0 0 12px">Список заданий группы</h3>
          <div class="list-stack">
            ${bundle.assignments
              .map((asg) => {
                const groupName = bundle.groups.find((g) => g.id === asg.group_id)?.name || 'Группа';
                if (asg.type === 'written') {
                  const ws = bundle.writtenSubs[asg.id];
                  const files = signedFilesByAsg[asg.id] ?? [];
                  const refBody = bundle.refs[asg.id];
                  const statusBadge = !ws
                    ? '<span class="badge">Не сдано</span>'
                    : ws.status === 'checked'
                    ? '<span class="badge ok">✓ Зачтено преподавателем</span>'
                    : ws.status === 'redo'
                    ? '<span class="badge danger-badge">↻ Отправлено на доработку</span>'
                    : '<span class="badge">⏳ Отправлено на проверку</span>';

                  return `
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${esc(groupName)}</span>
                          <span class="badge">${esc(HW_TYPE_LABELS[asg.type])}</span>
                          ${asg.due_date ? `<span class="small muted">Срок: <b>${esc(asg.due_date)}</b></span>` : ''}
                        </div>
                        ${statusBadge}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${esc(asg.title)}</h4>
                      ${asg.instructions ? `<p class="small muted" style="margin:0 0 10px">${esc(asg.instructions)}</p>` : ''}

                      ${
                        ws?.teacher_comment
                          ? `<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>Комментарий преподавателя:</b> ${esc(ws.teacher_comment)}
                             </div>`
                          : ''
                      }

                      ${
                        ws && refBody
                          ? `<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>🔑 Эталон для самопроверки:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${esc(refBody)}</div>
                             </div>`
                          : ''
                      }

                      ${
                        files.length
                          ? `<div class="small muted" style="margin-bottom:6px">Ваши загруженные фото тетради (${files.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${files
                                 .map((f) =>
                                   f.name.toLowerCase().endsWith('.pdf')
                                     ? `<a href="${esc(f.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${esc(
                                         f.name
                                       )}</a>`
                                     : `<a href="${esc(f.url)}" target="_blank" rel="noopener">
                                          <img src="${esc(
                                            f.url
                                          )}" alt="${esc(f.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
                                        </a>`
                                 )
                                 .join('')}
                             </div>`
                          : ''
                      }

                      ${
                        cardFlash[asg.id]
                          ? `<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>${esc(cardFlash[asg.id])}</b>
                             </div>`
                          : ''
                      }

                      <details ${!ws || ws.status === 'redo' ? 'open' : ''}>
                        <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                          ${ws ? 'Обновить ответ или прикрепить новые фото тетради' : '✍️ Сдать письменную работу / фото тетради (+25 XP)'}
                        </summary>
                        <form class="form-submit-written" data-asg-id="${asg.id}" style="margin-top:10px">
                          <div class="field">
                            <label class="small">Письменный ответ или комментарий к работе</label>
                            <textarea
                              name="note"
                              rows="2"
                              class="admin-textarea"
                              placeholder="Можете написать арабский текст или комментарий к фото тетради..."
                            >${esc(ws?.note || '')}</textarea>
                          </div>
                          <div class="field">
                            <label class="small">Фото тетради или PDF (до 10 файлов, до 10 МБ)</label>
                            <input type="file" name="files" accept="image/jpeg,image/png,image/webp,application/pdf" multiple />
                          </div>
                          <button type="submit" class="btn sm">Отправить работу преподавателю</button>
                        </form>
                      </details>
                    </div>
                  `;
                }

                // Интерактивное тестовое ДЗ
                const qz = bundle.quizSubs[asg.id];
                return `
                  <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                    <div class="row" style="justify-content:space-between;margin-bottom:6px">
                      <div class="row" style="gap:6px">
                        <span class="badge">${esc(groupName)}</span>
                        <span class="badge">${esc(HW_TYPE_LABELS[asg.type])}</span>
                        ${asg.due_date ? `<span class="small muted">Срок: <b>${esc(asg.due_date)}</b></span>` : ''}
                      </div>
                      ${
                        qz
                          ? `<span class="badge ok">✓ Сдано: ${qz.score}%</span>`
                          : `<span class="badge">Вопросов: ${asg.question_count}</span>`
                      }
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${esc(asg.title)}</h4>
                    ${asg.instructions ? `<p class="small muted" style="margin:0 0 10px">${esc(asg.instructions)}</p>` : ''}
                    ${
                      qz?.teacher_comment
                        ? `<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${esc(qz.teacher_comment)}
                           </div>`
                        : ''
                    }
                    ${
                      cardFlash[asg.id]
                        ? `<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>${esc(cardFlash[asg.id])}</b>
                           </div>`
                        : ''
                    }
                    <button type="button" class="btn sm" data-start-hw-quiz="${asg.id}">
                      ${qz ? 'Пройти повторно для улучшения балла' : '▶ Начать выполнение (+25 XP)'}
                    </button>
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>
      `
          : ''
      }
    `;

    container.querySelectorAll<HTMLElement>('[data-leave-group]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const gid = btn.dataset.leaveGroup || '';
        const gname = btn.dataset.groupName || 'группы';
        if (!window.confirm(`Покинуть учебную группу «${gname}»?`)) return;
        await leaveStudyGroup(gid);
        flash = `Вы покинули группу «${gname}».`;
        await loadAll();
        draw();
        await opts.onChanged();
      });
    });

    container.querySelectorAll<HTMLElement>('[data-start-hw-quiz]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const aid = btn.dataset.startHwQuiz || '';
        const asg = bundle.assignments.find((x) => x.id === aid);
        if (!asg) return;
        btn.setAttribute('disabled', 'true');
        btn.textContent = 'Загрузка заданий…';
        try {
          delete cardFlash[aid];
          const qs = await fetchHomeworkQuestions(aid);
          if (!qs.length) {
            cardFlash[aid] = 'В выбранном уроке пока нет опубликованных тестовых упражнений.';
            draw();
            return;
          }
          activeQuizAssignment = asg;
          activeQuizQuestions = qs;
          draw();
        } catch (err) {
          cardFlash[aid] = `Ошибка загрузки задания: ${(err as Error).message}`;
          draw();
        }
      });
    });

    container.querySelectorAll<HTMLFormElement>('.form-submit-written').forEach((form) => {
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const aid = form.dataset.asgId || '';
        const noteField = form.querySelector<HTMLTextAreaElement>('textarea[name="note"]');
        const fileInput = form.querySelector<HTMLInputElement>('input[type="file"]');
        const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
        const note = (noteField?.value || '').trim();
        const selectedFiles = fileInput?.files;
        const existingFiles = bundle.writtenSubs[aid]?.files ?? [];

        if (!note && (!selectedFiles || selectedFiles.length === 0) && existingFiles.length === 0) {
          cardFlash[aid] = 'Напишите ответ или прикрепите хотя бы одно фото тетради.';
          draw();
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Загрузка файлов в защищённое хранилище…';
        }

        try {
          let finalPaths = [...existingFiles];
          if (selectedFiles && selectedFiles.length > 0) {
            const newlyUploaded = await uploadHomeworkFiles(opts.studentId, aid, selectedFiles);
            finalPaths = [...existingFiles, ...newlyUploaded].slice(-10);
          }
          await submitWrittenHomework({
            assignmentId: aid,
            note,
            files: finalPaths
          });
          cardFlash[aid] = '✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!';
          await loadAll();
          draw();
          await opts.onChanged();
        } catch (err) {
          cardFlash[aid] = `Не удалось отправить работу: ${(err as Error).message}`;
          draw();
        }
      });
    });
  };

  await loadAll();
  draw();
}
