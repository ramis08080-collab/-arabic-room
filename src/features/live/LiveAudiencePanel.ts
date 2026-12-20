import { esc } from '../../ui/helpers';
import {
  fetchLiveAudience,
  saveLiveAudience,
  sendLiveNotify,
  type LiveAudienceState
} from './liveApi';

interface SectionDraft {
  mode: 'all' | 'selected';
  selected: Set<string>;
  query: string;
  inviteText: string;
  dirty: boolean;
}

const SECTION_TITLES: Record<'male' | 'female', string> = {
  male: 'Мужской класс (братья)',
  female: 'Женский класс (сёстры)'
};

export async function mountLiveAudiencePanel(
  container: HTMLElement,
  opts: {
    onEnterLiveClassroom: () => void;
  }
): Promise<void> {
  container.innerHTML = `<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>`;

  let stateData: LiveAudienceState;
  try {
    stateData = await fetchLiveAudience();
  } catch (err) {
    container.innerHTML = `<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${esc(
      (err as Error).message
    )}</p></div>`;
    return;
  }

  const drafts: Record<'male' | 'female', SectionDraft> = {
    male: {
      mode: stateData.male.mode,
      selected: new Set(stateData.male.students.filter((s) => s.on).map((s) => s.id)),
      query: '',
      inviteText: '',
      dirty: false
    },
    female: {
      mode: stateData.female.mode,
      selected: new Set(stateData.female.students.filter((s) => s.on).map((s) => s.id)),
      query: '',
      inviteText: '',
      dirty: false
    }
  };

  let flash: string | null = null;

  const getCounts = (sec: 'male' | 'female'): [number, number] => {
    const d = drafts[sec];
    const all = stateData[sec].students;
    const allowed = d.mode === 'all' ? all.length : all.filter((s) => d.selected.has(s.id)).length;
    return [allowed, all.length];
  };

  const countLabel = (sec: 'male' | 'female'): string => {
    const [allowed, total] = getCounts(sec);
    if (total === 0) return 'В этом отделении пока нет учеников';
    return allowed > 0
      ? `Доступ к эфиру и ссылку получат: ${allowed} из ${total}`
      : 'Никто из отделения не получит доступ к эфиру';
  };

  const liveDeepLink = `${window.location.origin}${window.location.pathname}#live`;

  const renderSectionCard = (sec: 'male' | 'female'): string => {
    const d = drafts[sec];
    const students = stateData[sec].students;
    const isSelectedMode = d.mode === 'selected';
    const [allowed] = getCounts(sec);
    const qLower = d.query.trim().toLowerCase();

    return `
      <section class="card" data-lv-card="${sec}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${esc(SECTION_TITLES[sec])}</h3>
          <span class="badge ${allowed > 0 ? 'ok' : ''}">${allowed} уч.</span>
        </div>

        <div class="row" style="gap:8px;margin-bottom:12px">
          <button
            type="button"
            class="seg-btn ${!isSelectedMode ? 'active' : ''}"
            data-lv-mode="${sec}"
            data-val="all"
          >
            Всем ученикам класса
          </button>
          <button
            type="button"
            class="seg-btn ${isSelectedMode ? 'active' : ''}"
            data-lv-mode="${sec}"
            data-val="selected"
          >
            Выбранным
          </button>
        </div>

        ${
          isSelectedMode
            ? `
          <div class="field" style="margin-bottom:8px">
            <input
              type="search"
              placeholder="Поиск ученика по имени…"
              data-lv-search="${sec}"
              value="${esc(d.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${sec}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${sec}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${sec}">
            ${
              students.length === 0
                ? `<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>`
                : students
                    .map((st) => {
                      const hidden = qLower && !st.name.toLowerCase().includes(qLower);
                      return `
                        <label
                          class="lv-student-row"
                          data-st-name="${esc(st.name.toLowerCase())}"
                          ${hidden ? 'hidden' : ''}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${sec}"
                            value="${esc(st.id)}"
                            ${d.selected.has(st.id) ? 'checked' : ''}
                          />
                          <span style="font-weight:700;flex:1">${esc(st.name)}</span>
                          <span class="badge">${esc(st.group)}</span>
                        </label>
                      `;
                    })
                    .join('')
            }
          </div>
        `
            : `<p class="small muted" style="margin:0 0 10px">
                 Доступ к прямому эфиру открыт всем ученикам групп этого отделения, включая новых участников.
               </p>`
        }

        <div
          class="small"
          data-lv-counter="${sec}"
          style="font-weight:700;margin:10px 0;color:${allowed > 0 ? 'var(--ok)' : 'var(--danger)'}"
        >
          ${esc(countLabel(sec))}
        </div>

        <button
          type="button"
          class="btn sm"
          data-lv-save="${sec}"
          style="width:100%;margin-bottom:14px"
          ${d.dirty ? '' : 'disabled'}
        >
          ${d.dirty ? 'Сохранить настройки допуска' : '✓ Настройки допуска сохранены'}
        </button>

        <div style="padding-top:12px;border-top:1px solid var(--border)">
          <div class="small" style="font-weight:800;margin-bottom:6px">Отправить ссылку на эфир сейчас</div>
          <div class="field" style="margin-bottom:8px">
            <input
              type="text"
              maxlength="300"
              placeholder="Комментарий, например: эфир начнётся в 19:00 (необязательно)"
              data-lv-msg="${sec}"
              value="${esc(d.inviteText)}"
            />
          </div>
          <button
            type="button"
            class="btn gold sm"
            data-lv-send="${sec}"
            style="width:100%"
            ${allowed > 0 && !d.dirty ? '' : 'disabled'}
          >
            ${
              d.dirty
                ? 'Сначала сохраните изменения допуска'
                : `🔔 Отправить приглашение на эфир · ${allowed} уч.`
            }
          </button>
        </div>
      </section>
    `;
  };

  const syncCardUiInPlace = (sec: 'male' | 'female'): void => {
    const d = drafts[sec];
    const [allowed] = getCounts(sec);
    const cntEl = container.querySelector<HTMLElement>(`[data-lv-counter="${sec}"]`);
    if (cntEl) {
      cntEl.textContent = countLabel(sec);
      cntEl.style.color = allowed > 0 ? 'var(--ok)' : 'var(--danger)';
    }
    const saveBtn = container.querySelector<HTMLButtonElement>(`[data-lv-save="${sec}"]`);
    if (saveBtn) {
      saveBtn.disabled = !d.dirty;
      saveBtn.textContent = d.dirty ? 'Сохранить настройки допуска' : '✓ Настройки допуска сохранены';
    }
    const sendBtn = container.querySelector<HTMLButtonElement>(`[data-lv-send="${sec}"]`);
    if (sendBtn) {
      sendBtn.disabled = !(allowed > 0 && !d.dirty);
      sendBtn.textContent = d.dirty
        ? 'Сначала сохраните изменения допуска'
        : `🔔 Отправить приглашение на эфир · ${allowed} уч.`;
    }
  };

  const draw = (): void => {
    container.innerHTML = `
      ${
        flash
          ? `<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${esc(
              flash
            )}</b></div>`
          : ''
      }

      <section class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)">
        <div class="row" style="justify-content:space-between">
          <div>
            <span class="badge ok">Онлайн-трансляция урока</span>
            <h3 style="margin:6px 0 4px">Готовы начать прямой эфир?</h3>
            <p class="small muted" style="margin:0">
              Настройте допуск учеников ниже, отправьте им приглашение в колокольчик и откройте комнату Видеокласса.
            </p>
          </div>
          <button type="button" class="btn" id="lv-go-room-btn">📹 Открыть Видеокласс →</button>
        </div>
      </section>

      <div class="srs-top-cards">
        ${renderSectionCard('male')}
        ${renderSectionCard('female')}
      </div>
    `;

    container
      .querySelector('#lv-go-room-btn')
      ?.addEventListener('click', opts.onEnterLiveClassroom);

    container.querySelectorAll<HTMLElement>('[data-lv-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sec = btn.dataset.lvMode as 'male' | 'female';
        const val = btn.dataset.val as 'all' | 'selected';
        if (drafts[sec].mode === val) return;
        drafts[sec].mode = val;
        drafts[sec].dirty = true;
        draw();
      });
    });

    container.querySelectorAll<HTMLInputElement>('[data-lv-search]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const sec = inp.dataset.lvSearch as 'male' | 'female';
        drafts[sec].query = inp.value;
        const q = inp.value.trim().toLowerCase();
        container
          .querySelectorAll<HTMLElement>(`[data-lv-list="${sec}"] .lv-student-row`)
          .forEach((row) => {
            const stName = row.dataset.stName || '';
            row.hidden = Boolean(q) && !stName.includes(q);
          });
      });
    });

    container.querySelectorAll<HTMLInputElement>('[data-lv-msg]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const sec = inp.dataset.lvMsg as 'male' | 'female';
        drafts[sec].inviteText = inp.value;
      });
    });

    container.querySelectorAll<HTMLInputElement>('[data-lv-check]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const sec = chk.dataset.lvCheck as 'male' | 'female';
        if (chk.checked) drafts[sec].selected.add(chk.value);
        else drafts[sec].selected.delete(chk.value);
        drafts[sec].dirty = true;
        syncCardUiInPlace(sec);
      });
    });

    container.querySelectorAll<HTMLElement>('[data-lv-bulk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sec = btn.dataset.sec as 'male' | 'female';
        const selectAll = btn.dataset.lvBulk === 'all';
        container
          .querySelectorAll<HTMLInputElement>(
            `[data-lv-list="${sec}"] .lv-student-row:not([hidden]) input[type="checkbox"]`
          )
          .forEach((chk) => {
            chk.checked = selectAll;
            if (selectAll) drafts[sec].selected.add(chk.value);
            else drafts[sec].selected.delete(chk.value);
          });
        drafts[sec].dirty = true;
        syncCardUiInPlace(sec);
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-lv-save]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const sec = btn.dataset.lvSave as 'male' | 'female';
        const d = drafts[sec];
        btn.disabled = true;
        btn.textContent = 'Сохранение…';
        try {
          await saveLiveAudience(sec, d.mode, [...d.selected]);
          stateData = await fetchLiveAudience();
          d.mode = stateData[sec].mode;
          d.selected = new Set(stateData[sec].students.filter((s) => s.on).map((s) => s.id));
          d.dirty = false;
          flash = `✓ Настройки допуска к эфиру (${SECTION_TITLES[sec]}) сохранены.`;
          draw();
        } catch (err) {
          flash = `Ошибка сохранения: ${(err as Error).message}`;
          draw();
        }
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-lv-send]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const sec = btn.dataset.lvSend as 'male' | 'female';
        const d = drafts[sec];
        const [allowed] = getCounts(sec);
        if (d.dirty || allowed === 0) return;
        if (
          !window.confirm(
            `Отправить приглашение на прямой эфир (${allowed} уч. · ${SECTION_TITLES[sec]})?`
          )
        ) {
          return;
        }
        btn.disabled = true;
        btn.textContent = 'Отправка…';
        try {
          const note = d.inviteText.trim();
          const body =
            (note ? `${note}\n\n` : '') +
            `Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${liveDeepLink}`;
          const sentCount = await sendLiveNotify({
            title: '🔴 Прямой эфир урока в Видеоклассе',
            body,
            section: sec
          });
          d.inviteText = '';
          flash = `✓ Приглашение на эфир отправлено допущенным ученикам (${sentCount} уч.).`;
          draw();
        } catch (err) {
          flash = `Ошибка рассылки: ${(err as Error).message}`;
          draw();
        }
      });
    });
  };

  draw();
}
