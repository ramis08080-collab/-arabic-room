import { fetchLessonBundle } from '../../core/api';
import { audioPlayer } from '../../core/audio';
import { sb } from '../../core/supabase';
import type {
  ExerciseType,
  HadithGrade,
  IslamicSource,
  IslamicSourceType,
  LessonBundle,
  Profile,
  PublishStatus,
  SkillType,
  UserRole
} from '../../domain/types';
import { esc, ICON_VOLUME, posLabel } from '../../ui/helpers';
import { setStudentLevel } from '../teacher/teacherApi';
import {
  bumpLessonVersion,
  commitBulkImport,
  fetchAdminSources,
  fetchAdminStatsAndUsers,
  fetchAdminTranslations,
  fetchAdminTree,
  FUSHA_VOICES,
  invokeStudioTts,
  runBulkImportDryRun,
  updateUserRole,
  type BulkImportKind,
  type DryRunReport,
  type LanguageRow,
  type TranslationRow
} from './adminApi';
import { audioOriginBadge, audioStudioModal } from './AudioStudioModal';

type AdminTab = 'lesson_studio' | 'tree' | 'sources' | 'translations' | 'import' | 'stats';

export interface AdminViewOptions {
  profile: Profile | null;
  onCurriculumChanged: () => Promise<void> | void;
  onOpenExamsManager?: () => void;
  onOpenPlatformSettings?: () => void;
  onOpenLiveConfig?: () => void;
}

export class AdminView {
  private tab: AdminTab = 'lesson_studio';
  private selectedLessonId: number | null = null;
  private bundle: LessonBundle | null = null;
  private flash: string | null = null;
  private dryRunReport: DryRunReport | null = null;
  private importRawText = '';
  private importKind: BulkImportKind = 'words';
  private importFormat: 'json' | 'csv' = 'json';

  async mount(container: HTMLElement, opts: AdminViewOptions): Promise<void> {
    const role = opts.profile?.role;
    if (role !== 'admin' && role !== 'teacher') {
      container.innerHTML = `
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;
      return;
    }

    const isAdmin = role === 'admin';
    container.innerHTML = `<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>`;

    try {
      const tree = await fetchAdminTree();
      if (!this.selectedLessonId && tree.lessons.length > 0) {
        // По умолчанию открываем Урок 1 Уровня 1 (standard) для быстрого доступа к диалогам и словарю
        const std = tree.lessons.find((l) => l.lesson_type === 'standard') || tree.lessons[0];
        this.selectedLessonId = std.id;
      }

      const drawShell = async (): Promise<void> => {
        const freshTree = await fetchAdminTree();
        const tabs: Array<[AdminTab, string, boolean]> = [
          ['lesson_studio', '🎙 Редактор урока и Аудиостудия', true],
          ['tree', '📚 Структура программы', isAdmin],
          ['sources', '🕌 Исламские источники', isAdmin],
          ['translations', '🌍 Переводы', isAdmin],
          ['import', '📥 Массовый импорт (Dry-Run)', isAdmin],
          ['stats', '📊 Статистика и роли', isAdmin]
        ];

        container.innerHTML = `
          <div class="row" style="justify-content:space-between;margin-bottom:10px;gap:12px">
            <div>
              <span class="badge ok">Администрирование · ${isAdmin ? 'Администратор' : 'Преподаватель'}</span>
              <h1 style="margin:6px 0 0;font-size:clamp(22px,3vw,28px)">Управление курсами, уроками и Аудиостудия</h1>
            </div>
            <div class="row" style="gap:8px">
              ${
                opts.onOpenExamsManager
                  ? `<button type="button" class="btn outline sm" id="adm-goto-exams">Управление экзаменами</button>`
                  : ''
              }
              ${
                opts.onOpenLiveConfig
                  ? `<button type="button" class="btn outline sm" id="adm-goto-live">Эфиры</button>`
                  : ''
              }
              ${
                opts.onOpenPlatformSettings
                  ? `<button type="button" class="btn outline sm" id="adm-goto-settings">Настройки платформы</button>`
                  : ''
              }
            </div>
          </div>

          ${
            this.flash
              ? `<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)">
                   <b>${esc(this.flash)}</b>
                 </div>`
              : ''
          }

          <nav class="lesson-tabs" style="margin-top:8px;margin-bottom:16px">
            ${tabs
              .filter(([, , allowed]) => allowed)
              .map(
                ([k, lbl]) =>
                  `<button type="button" class="ltab ${this.tab === k ? 'active' : ''}" data-admin-tab="${k}">${lbl}</button>`
              )
              .join('')}
          </nav>

          <div id="admin-tab-slot"></div>
        `;

        container.querySelector('#adm-goto-exams')?.addEventListener('click', () => opts.onOpenExamsManager?.());
        container.querySelector('#adm-goto-live')?.addEventListener('click', () => opts.onOpenLiveConfig?.());
        container.querySelector('#adm-goto-settings')?.addEventListener('click', () => opts.onOpenPlatformSettings?.());

        container.querySelectorAll<HTMLElement>('[data-admin-tab]').forEach((btn) => {
          btn.addEventListener('click', () => {
            audioPlayer.stop();
            this.tab = (btn.dataset.adminTab as AdminTab) || 'lesson_studio';
            this.flash = null;
            drawShell();
          });
        });

        const slot = container.querySelector<HTMLElement>('#admin-tab-slot');
        if (!slot) return;

        if (this.tab === 'lesson_studio') {
          await this.renderLessonStudioTab(slot, freshTree, isAdmin, opts, drawShell);
        } else if (this.tab === 'tree') {
          this.renderTreeTab(slot, freshTree, opts, drawShell);
        } else if (this.tab === 'sources') {
          await this.renderSourcesTab(slot, freshTree.lessons, opts.profile?.id || null, drawShell);
        } else if (this.tab === 'translations') {
          await this.renderTranslationsTab(slot, drawShell);
        } else if (this.tab === 'import') {
          this.renderImportTab(slot, freshTree.lessons, opts, drawShell);
        } else if (this.tab === 'stats') {
          await this.renderStatsTab(slot, opts.profile?.id || '', freshTree.levels, drawShell);
        }
      };

      await drawShell();
    } catch (err) {
      container.innerHTML = `<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${esc(
        (err as Error).message
      )}</p></div>`;
    }
  }

  // ==========================================================================
  // ВКЛАДКА 1: РЕДАКТОР УРОКА + ВСТРОЕННАЯ АУДИОСТУДИЯ ДИКТОРА / TTS
  // ==========================================================================
  private async renderLessonStudioTab(
    slot: HTMLElement,
    tree: Awaited<ReturnType<typeof fetchAdminTree>>,
    isAdmin: boolean,
    opts: AdminViewOptions,
    redraw: () => Promise<void>
  ): Promise<void> {
    if (!tree.lessons.length) {
      slot.innerHTML = `<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>`;
      return;
    }

    const activeLesson = tree.lessons.find((l) => l.id === this.selectedLessonId) || tree.lessons[0];
    this.selectedLessonId = activeLesson.id;
    this.bundle = await fetchLessonBundle(activeLesson, true);
    const b = this.bundle;
    const alphaSec = b.sections.find((s) => s.kind === 'alphabet');
    const alphaMap = ((alphaSec?.config as Record<string, unknown> | undefined)?.audio_map as Record<string, string>) || {};

    slot.innerHTML = `
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${tree.lessons
                .map(
                  (l) =>
                    `<option value="${l.id}" ${l.id === activeLesson.id ? 'selected' : ''}>[${l.status.toUpperCase()}] #${
                      l.id
                    } · ${esc(l.title)}</option>`
                )
                .join('')}
            </select>
          </div>

          <div class="row">
            ${
              isAdmin
                ? `
              <select id="adm-lesson-status" class="admin-select">
                <option value="draft" ${activeLesson.status === 'draft' ? 'selected' : ''}>Статус: Черновик (draft)</option>
                <option value="reviewed" ${activeLesson.status === 'reviewed' ? 'selected' : ''}>Статус: Проверен (reviewed)</option>
                <option value="published" ${activeLesson.status === 'published' ? 'selected' : ''}>Статус: Опубликован (published)</option>
              </select>
            `
                : ''
            }
            <button type="button" class="btn outline sm" id="adm-tts-missing">⚡ Озвучить пустые (TTS)</button>
            <button type="button" class="btn sm" id="adm-tts-force">⚡ Переозвучить весь урок (TTS)</button>
          </div>
        </div>

        <details style="margin-top:12px">
          <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
            🎧 Сравнить 6 дикторов классической Фусхи на фразе «<span class="ar" dir="rtl">أَنَا طَالِبٌ جَدِيدٌ. نَعَمْ، بَارَكَ اللّٰهُ فِيكَ!</span>»
          </summary>
          <div class="grid" style="margin-top:10px">
            ${FUSHA_VOICES.map(
              (v) => `
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${esc(v.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${esc(v.sampleUrl)}">${ICON_VOLUME} Слушать</button>
              </div>
            `
            ).join('')}
          </div>
        </details>
      </div>

      ${
        Object.keys(alphaMap).length > 0
          ? `
        <!-- Слоги и буквы Уровня 0 -->
        <section class="card" style="margin-bottom:16px">
          <h3 style="margin:0 0 8px">✍️ Буквы и краткие слоги Уровня 0 (нажмите 🎙, чтобы записать живым голосом устаза)</h3>
          <div class="row" style="gap:8px">
            ${Object.entries(alphaMap)
              .map(
                ([arKey, url]) => `
              <div class="row" style="gap:6px;padding:6px 10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <button type="button" class="icon-btn" data-quick-play="${esc(url)}" title="Слушать">${ICON_VOLUME}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${esc(arKey)}</span>
                ${url.includes('/human/') ? '<span class="badge ok">🎙</span>' : ''}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${esc(arKey)}" data-alpha-url="${esc(url)}">🎙</button>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `
          : ''
      }

      <!-- Реплики диалога -->
      <section class="card" style="margin-bottom:16px">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📖 Диалоги и тексты урока (${b.lines.length} реплик)</h3>
        </div>

        <div class="list-stack">
          ${b.lines
            .map(
              (l) => `
            <div class="admin-item-row">
              <div style="flex:1;min-width:260px">
                <div class="row" style="gap:8px;margin-bottom:4px">
                  <span class="badge">Реплика #${l.sort} · ${l.voice === 'f' ? 'Жен.' : 'Муж.'}</span>
                  ${audioOriginBadge(l.audio_url)}
                  ${l.tts_hint ? `<span class="badge" title="${esc(l.tts_hint)}">🔧 Настроена фонетика TTS</span>` : ''}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${esc(l.ar_vocalized)}</div>
                <div class="small muted">${esc(l.ru)}</div>
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-line="${l.id}" title="Слушать текущую запись">${ICON_VOLUME}</button>
                <button type="button" class="btn gold sm" data-studio-line="${l.id}">🎙 Аудиостудия</button>
                ${
                  isAdmin
                    ? `<button type="button" class="btn outline sm" data-del-line="${l.id}" title="Удалить реплику">✕</button>`
                    : ''
                }
              </div>
            </div>
          `
            )
            .join('')}
        </div>

        ${
          isAdmin
            ? `
          <details style="margin-top:14px">
            <summary class="btn outline sm">+ Добавить новую реплику в урок</summary>
            <form id="form-add-line" class="admin-form-box">
              <div class="grid" style="margin-top:0">
                <div class="field">
                  <label class="small">Раздел диалога</label>
                  <select name="section_id" class="admin-select">
                    <option value="">Без привязки к сцене</option>
                    ${b.sections
                      .filter((s) => s.kind === 'dialog' || s.kind === 'text')
                      .map((s) => `<option value="${s.id}">${esc(s.title)}</option>`)
                      .join('')}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${tree.characters
                      .map((c) => `<option value="${c.id}" data-gender="${c.gender}">${esc(c.name_ru)} (${esc(c.name_ar)})</option>`)
                      .join('')}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Позиция и голос</label>
                  <div class="row">
                    <select name="speaker_slot" class="admin-select">
                      <option value="a">Собеседник A</option>
                      <option value="b">Собеседник B</option>
                      <option value="c">Собеседник C</option>
                      <option value="narrator">Диктор текста</option>
                    </select>
                    <select name="voice" class="admin-select">
                      <option value="m">Мужской (m)</option>
                      <option value="f">Женский (f)</option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="field">
                <label class="small">Арабский текст с полным ташкилем (ar_vocalized)</label>
                <input name="ar_vocalized" dir="rtl" class="ar" style="font-size:21px" required placeholder="السَّلَامُ عَلَيْكُمْ..." />
              </div>
              <div class="field">
                <label class="small">Перевод на русский язык</label>
                <input name="ru" required placeholder="Мир вам..." />
              </div>
              <div class="field">
                <label class="small">Подсказка для TTS (необязательно)</label>
                <input name="tts_hint" dir="rtl" class="ar" placeholder="Оставьте пустым для чтения по основному тексту" />
              </div>
              <button type="submit" class="btn sm">Сохранить реплику</button>
            </form>
          </details>
        `
            : ''
        }
      </section>

      <!-- Словарь урока -->
      <section class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 10px">🔤 Словарь урока (${b.words.length} слов)</h3>
        <div class="list-stack">
          ${b.words
            .map(
              (w) => `
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:8px;margin-bottom:2px">
                  ${w.part_of_speech ? `<span class="badge">${esc(posLabel(w.part_of_speech))}</span>` : ''}
                  ${w.root ? `<span class="badge ar">${esc(w.root)}</span>` : ''}
                  ${audioOriginBadge(w.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${esc(w.ar_vocalized)}</span>
                  <span>— <b>${esc(w.ru)}</b></span>
                  ${w.transcription ? `<span class="small muted">[${esc(w.transcription)}]</span>` : ''}
                </div>
                ${
                  w.examples.length
                    ? `<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${w.examples
                           .map(
                             (we) =>
                               `<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${esc(we.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${we.id}" data-we-ar="${esc(
                                 we.ar_vocalized
                               )}" data-we-url="${esc(we.audio_url || '')}">🎙 пример</button>
                                </span>`
                           )
                           .join('')}
                       </div>`
                    : ''
                }
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-word="${w.id}" title="Слушать слово">${ICON_VOLUME}</button>
                <button type="button" class="btn gold sm" data-studio-word="${w.id}">🎙 Аудиостудия</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>

        ${
          isAdmin
            ? `
          <details style="margin-top:14px">
            <summary class="btn outline sm">+ Добавить слово в словарь урока</summary>
            <form id="form-add-word" class="admin-form-box">
              <div class="grid" style="margin-top:0">
                <div class="field">
                  <label class="small">Слово с полным ташкилем *</label>
                  <input name="ar_vocalized" dir="rtl" class="ar" style="font-size:22px" required placeholder="كِتَابٌ" />
                </div>
                <div class="field">
                  <label class="small">Русский перевод *</label>
                  <input name="ru" required placeholder="книга" />
                </div>
                <div class="field">
                  <label class="small">Транскрипция</label>
                  <input name="transcription" placeholder="кита̄бун" />
                </div>
                <div class="field">
                  <label class="small">Корень (через пробел)</label>
                  <input name="root" dir="rtl" class="ar" placeholder="ك ت ب" />
                </div>
                <div class="field">
                  <label class="small">Множественное число</label>
                  <input name="plural_ar" dir="rtl" class="ar" placeholder="كُتُبٌ" />
                </div>
                <div class="field">
                  <label class="small">Часть речи и род</label>
                  <div class="row">
                    <select name="part_of_speech" class="admin-select">
                      <option value="noun">Сущ.</option>
                      <option value="verb">Глагол</option>
                      <option value="adj">Прил.</option>
                      <option value="pronoun">Мест.</option>
                      <option value="phrase">Выражение</option>
                      <option value="particle">Частица</option>
                      <option value="preposition">Предлог</option>
                    </select>
                    <select name="gender" class="admin-select">
                      <option value="">Род: —</option>
                      <option value="m">м.р. (m)</option>
                      <option value="f">ж.р. (f)</option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="field">
                <label class="small">Грамматическое примечание</label>
                <input name="grammar_notes" placeholder="Особенности словоупотребления или формы..." />
              </div>
              <button type="submit" class="btn sm">Сохранить слово в урок</button>
            </form>
          </details>
        `
            : ''
        }
      </section>

      <!-- Упражнения урока -->
      <section class="card">
        <h3 style="margin:0 0 10px">🧩 Упражнения урока (${b.exercises.length})</h3>
        <div class="list-stack">
          ${b.exercises
            .map(
              (ex) => `
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:6px;margin-bottom:2px">
                  <span class="badge">${esc(ex.type)} · ${esc(ex.skill)}</span>
                  ${ex.audio_url ? audioOriginBadge(ex.audio_url) : ''}
                </div>
                <div style="font-weight:700">${esc(ex.prompt_ru)}</div>
                ${ex.prompt_ar ? `<div class="ar" style="font-size:21px">${esc(ex.prompt_ar)}</div>` : ''}
              </div>
              <div class="row">
                ${
                  ex.audio_url
                    ? `<button type="button" class="icon-btn" data-quick-play="${esc(ex.audio_url)}">${ICON_VOLUME}</button>`
                    : ''
                }
                <button type="button" class="btn gold sm" data-studio-ex="${ex.id}">🎙 Аудио</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>

        ${
          isAdmin
            ? `
          <details style="margin-top:14px">
            <summary class="btn outline sm">+ Добавить тестовое упражнение</summary>
            <form id="form-add-ex" class="admin-form-box">
              <div class="grid" style="margin-top:0">
                <div class="field">
                  <label class="small">Тип задания</label>
                  <select name="type" class="admin-select">
                    <option value="ar2ru">Выбор перевода (ar2ru)</option>
                    <option value="ru2ar">Выбор арабского слова (ru2ar)</option>
                    <option value="listen_pick">Аудирование (listen_pick)</option>
                    <option value="grammar_choice">Грамматический выбор (grammar_choice)</option>
                    <option value="fill_blank">Восстановление пропуска (fill_blank)</option>
                  </select>
                </div>
                <div class="field">
                  <label class="small">Навык (5 направлений)</label>
                  <select name="skill" class="admin-select">
                    <option value="grammar_vocab">Грамматика и словарь</option>
                    <option value="listening">Аудирование</option>
                    <option value="reading">Чтение</option>
                    <option value="writing">Письмо</option>
                    <option value="speaking">Говорение</option>
                  </select>
                </div>
              </div>
              <div class="field">
                <label class="small">Вопрос / задание на русском *</label>
                <input name="prompt_ru" required placeholder="Выберите правильный перевод слова:" />
              </div>
              <div class="field">
                <label class="small">Арабский стимул (или текст для озвучки)</label>
                <input name="prompt_ar" dir="rtl" class="ar" style="font-size:21px" placeholder="طَالِبٌ جَدِيدٌ" />
              </div>
              <div class="field">
                <label class="small">4 варианта ответа через вертикальную черту | (ПЕРВЫЙ вариант — правильный) *</label>
                <input name="options_pipe" required placeholder="новый ученик | старый учитель | первый урок | добро пожаловать" />
              </div>
              <div class="field">
                <label class="small">Пояснение после ответа</label>
                <input name="explanation" placeholder="Разбор правила для ученика..." />
              </div>
              <button type="submit" class="btn sm">Создать упражнение</button>
            </form>
          </details>
        `
            : ''
        }
      </section>
    `;

    // События редактора урока и Аудиостудии
    const picker = slot.querySelector<HTMLSelectElement>('#adm-lesson-picker');
    picker?.addEventListener('change', () => {
      this.selectedLessonId = Number(picker.value);
      redraw();
    });

    const statusSel = slot.querySelector<HTMLSelectElement>('#adm-lesson-status');
    statusSel?.addEventListener('change', async () => {
      const nextStatus = statusSel.value as PublishStatus;
      const { error } = await sb.from('lessons').update({ status: nextStatus }).eq('id', activeLesson.id);
      if (error) {
        this.flash = `Публикация отклонена БД (проверьте верификацию исламских источников!): ${error.message}`;
      } else {
        this.flash = `Статус урока обновлён на «${nextStatus}».`;
        await opts.onCurriculumChanged();
      }
      redraw();
    });

    const runLessonBatchTts = async (forceAll: boolean): Promise<void> => {
      this.flash = 'Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.';
      await redraw();
      try {
        const res = await invokeStudioTts({ lesson_id: activeLesson.id, force: forceAll });
        this.flash = res.errors.length
          ? `Озвучено: ${res.done}, ошибки: ${res.errors.join('; ')}`
          : `✓ Успешно озвучено элементов урока: ${res.done}!`;
        await opts.onCurriculumChanged();
      } catch (err) {
        this.flash = `Ошибка пакетной озвучки: ${(err as Error).message}`;
      }
      await redraw();
    };

    slot.querySelector('#adm-tts-missing')?.addEventListener('click', () => runLessonBatchTts(false));
    slot.querySelector('#adm-tts-force')?.addEventListener('click', () => runLessonBatchTts(true));

    slot.querySelectorAll<HTMLElement>('[data-audition-url]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioPlayer.speakArabic('', 'm', btn.dataset.auditionUrl || null, false);
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-quick-play]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioPlayer.speakArabic('', 'm', btn.dataset.quickPlay || null, false);
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-open-alpha-studio]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const arKey = btn.dataset.openAlphaStudio || '';
        const curUrl = btn.dataset.alphaUrl || null;
        audioStudioModal.open(
          {
            kind: 'alpha',
            id: `l${activeLesson.id}_${arKey}`,
            label: `Буква / слог «${arKey}»`,
            arText: arKey,
            currentAudioUrl: curUrl,
            lessonId: activeLesson.id,
            alphaKey: arKey
          },
          async () => {
            await opts.onCurriculumChanged();
            redraw();
          }
        );
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-play-line]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const line = b.lines.find((x) => x.id === Number(btn.dataset.playLine));
        if (line) audioPlayer.speakArabic(line.ar_vocalized, line.voice, line.audio_url);
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-studio-line]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const line = b.lines.find((x) => x.id === Number(btn.dataset.studioLine));
        if (!line) return;
        audioStudioModal.open(
          {
            kind: 'l',
            id: line.id,
            label: `Реплика #${line.sort}`,
            arText: line.ar_vocalized,
            currentAudioUrl: line.audio_url,
            currentTtsHint: line.tts_hint,
            defaultGender: line.voice,
            lessonId: activeLesson.id
          },
          async () => {
            await opts.onCurriculumChanged();
            redraw();
          }
        );
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-del-line]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = Number(btn.dataset.delLine);
        await sb.from('dialog_lines').delete().eq('id', id);
        await bumpLessonVersion(activeLesson.id);
        this.flash = 'Реплика удалена.';
        redraw();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-play-word]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = b.words.find((x) => x.id === Number(btn.dataset.playWord));
        if (w) audioPlayer.speakArabic(w.ar_vocalized, 'm', w.audio_url);
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-studio-word]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = b.words.find((x) => x.id === Number(btn.dataset.studioWord));
        if (!w) return;
        audioStudioModal.open(
          {
            kind: 'w',
            id: w.id,
            label: `Слово «${w.ru}»`,
            arText: w.ar_vocalized,
            currentAudioUrl: w.audio_url,
            currentTtsHint: w.tts_hint,
            defaultGender: 'm',
            lessonId: activeLesson.id
          },
          async () => {
            await opts.onCurriculumChanged();
            redraw();
          }
        );
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-studio-we]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const weId = Number(btn.dataset.studioWe);
        const weAr = btn.dataset.weAr || '';
        const weUrl = btn.dataset.weUrl || null;
        audioStudioModal.open(
          {
            kind: 'we',
            id: weId,
            label: `Пример к слову`,
            arText: weAr,
            currentAudioUrl: weUrl,
            defaultGender: 'm',
            lessonId: activeLesson.id
          },
          async () => {
            await opts.onCurriculumChanged();
            redraw();
          }
        );
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-studio-ex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ex = b.exercises.find((x) => x.id === Number(btn.dataset.studioEx));
        if (!ex) return;
        const ttsText = String(ex.payload?.tts_text || ex.prompt_ar || '');
        audioStudioModal.open(
          {
            kind: 'ex',
            id: ex.id,
            label: `Упражнение #${ex.sort}`,
            arText: ttsText || ex.prompt_ru,
            currentAudioUrl: ex.audio_url,
            currentTtsHint: typeof ex.payload?.tts_text === 'string' ? ex.payload.tts_text : null,
            defaultGender: 'm',
            lessonId: activeLesson.id
          },
          async () => {
            await opts.onCurriculumChanged();
            redraw();
          }
        );
      });
    });

    // Добавление реплики, слова, упражнения
    slot.querySelector<HTMLFormElement>('#form-add-line')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.currentTarget as HTMLFormElement);
      const nextSort = (b.lines[b.lines.length - 1]?.sort ?? 0) + 1;
      const { error } = await sb.from('dialog_lines').insert({
        lesson_id: activeLesson.id,
        section_id: fd.get('section_id') ? Number(fd.get('section_id')) : null,
        character_id: fd.get('character_id') ? Number(fd.get('character_id')) : null,
        speaker_slot: String(fd.get('speaker_slot') || 'a'),
        voice: String(fd.get('voice') || 'm'),
        ar_vocalized: String(fd.get('ar_vocalized') || '').trim(),
        ru: String(fd.get('ru') || '').trim(),
        tts_hint: String(fd.get('tts_hint') || '').trim() || null,
        sort: nextSort
      });
      this.flash = error ? `Ошибка: ${error.message}` : '✓ Реплика добавлена в урок!';
      if (!error) await bumpLessonVersion(activeLesson.id);
      redraw();
    });

    slot.querySelector<HTMLFormElement>('#form-add-word')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.currentTarget as HTMLFormElement);
      const { data: created, error } = await sb
        .from('words')
        .insert({
          ar_vocalized: String(fd.get('ar_vocalized') || '').trim(),
          ru: String(fd.get('ru') || '').trim(),
          transcription: String(fd.get('transcription') || '').trim() || null,
          root: String(fd.get('root') || '').trim() || null,
          plural_ar: String(fd.get('plural_ar') || '').trim() || null,
          part_of_speech: String(fd.get('part_of_speech') || 'noun'),
          gender: String(fd.get('gender') || '') || null,
          grammar_notes: String(fd.get('grammar_notes') || '').trim() || null,
          status: 'published'
        })
        .select('id')
        .single();

      if (error || !created) {
        this.flash = `Ошибка сохранения слова: ${error?.message || ''}`;
        redraw();
        return;
      }
      await sb.from('lesson_words').insert({
        lesson_id: activeLesson.id,
        word_id: created.id,
        is_new: true,
        sort: b.words.length + 1
      });
      await bumpLessonVersion(activeLesson.id);
      this.flash = '✓ Слово добавлено в словарь урока!';
      redraw();
    });

    slot.querySelector<HTMLFormElement>('#form-add-ex')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.currentTarget as HTMLFormElement);
      const optsArr = String(fd.get('options_pipe') || '')
        .split('|')
        .map((s) => s.trim())
        .filter(Boolean);
      const exType = String(fd.get('type') || 'ar2ru') as ExerciseType;
      const promptAr = String(fd.get('prompt_ar') || '').trim() || null;
      const payload: Record<string, unknown> = {
        options: optsArr,
        correct: 0
      };
      if (exType === 'listen_pick' && promptAr) {
        payload.tts_text = promptAr;
      }
      const { error } = await sb.from('exercises').insert({
        lesson_id: activeLesson.id,
        type: exType,
        skill: String(fd.get('skill') || 'grammar_vocab') as SkillType,
        prompt_ru: String(fd.get('prompt_ru') || '').trim(),
        prompt_ar: exType === 'listen_pick' ? null : promptAr,
        payload,
        explanation: String(fd.get('explanation') || '').trim() || null,
        status: 'published',
        sort: b.exercises.length + 1
      });
      this.flash = error ? `Ошибка: ${error.message}` : '✓ Упражнение создано!';
      if (!error) await bumpLessonVersion(activeLesson.id);
      redraw();
    });
  }

  // ==========================================================================
  // ВКЛАДКА 2: УПРАВЛЕНИЕ ИЕРАРХИЕЙ (УРОВНИ → МОДУЛИ → ГЛАВЫ → УРОКИ)
  // ==========================================================================
  private renderTreeTab(
    slot: HTMLElement,
    tree: Awaited<ReturnType<typeof fetchAdminTree>>,
    opts: AdminViewOptions,
    redraw: () => Promise<void>
  ): void {
    slot.innerHTML = `
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <!-- Создание Модуля -->
        <form id="form-create-module" class="card">
          <h3 style="margin-top:0">+ Новый модуль</h3>
          <div class="field">
            <label class="small">Уровень</label>
            <select name="level_id" class="admin-select" required>
              ${tree.levels.map((lv) => `<option value="${lv.id}">${esc(lv.title)}</option>`).join('')}
            </select>
          </div>
          <div class="row">
            <div class="field" style="width:90px">
              <label class="small">№</label>
              <input name="number" type="number" min="1" value="2" required />
            </div>
            <div class="field" style="flex:1">
              <label class="small">Статус</label>
              <select name="status" class="admin-select">
                <option value="draft">draft</option>
                <option value="published">published</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label class="small">Название на русском *</label>
            <input name="title" required placeholder="Модуль 1.2 · Семья и дом" />
          </div>
          <div class="field">
            <label class="small">Название по-арабски</label>
            <input name="title_ar" dir="rtl" class="ar" placeholder="الْوَحْدَةُ الثَّانِيَةُ" />
          </div>
          <button type="submit" class="btn sm" style="width:100%">Создать модуль</button>
        </form>

        <!-- Создание Главы -->
        <form id="form-create-chapter" class="card">
          <h3 style="margin-top:0">+ Новая глава</h3>
          <div class="field">
            <label class="small">Модуль</label>
            <select name="module_id" class="admin-select" required>
              ${tree.modules.map((m) => `<option value="${m.id}">${esc(m.title)}</option>`).join('')}
            </select>
          </div>
          <div class="row">
            <div class="field" style="width:90px">
              <label class="small">№</label>
              <input name="number" type="number" min="1" value="2" required />
            </div>
            <div class="field" style="flex:1">
              <label class="small">Статус</label>
              <select name="status" class="admin-select">
                <option value="draft">draft</option>
                <option value="published">published</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label class="small">Название главы *</label>
            <input name="title" required placeholder="Глава 2 · Знакомство с семьёй" />
          </div>
          <div class="field">
            <label class="small">Тема</label>
            <input name="theme" placeholder="Семья, родственники и притяжательные местоимения" />
          </div>
          <button type="submit" class="btn sm" style="width:100%">Создать главу</button>
        </form>

        <!-- Создание Урока -->
        <form id="form-create-lesson" class="card">
          <h3 style="margin-top:0">+ Новый урок</h3>
          <div class="field">
            <label class="small">Глава</label>
            <select name="chapter_id" class="admin-select" required>
              ${tree.chapters.map((c) => `<option value="${c.id}">${esc(c.title)}</option>`).join('')}
            </select>
          </div>
          <div class="row">
            <div class="field" style="width:80px">
              <label class="small">№</label>
              <input name="number" type="number" min="1" value="2" required />
            </div>
            <div class="field" style="flex:1">
              <label class="small">Тип урока</label>
              <select name="lesson_type" class="admin-select">
                <option value="standard">Основной (standard)</option>
                <option value="alphabet">Письменность L0 (alphabet)</option>
                <option value="reading">Чтение (reading)</option>
                <option value="review">Повторение (review)</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label class="small">Название урока *</label>
            <input name="title" required placeholder="Урок 2 · Кто это? Откуда ты?" />
          </div>
          <div class="field">
            <label class="small">Арабский заголовок</label>
            <input name="title_ar" dir="rtl" class="ar" placeholder="الدَّرْسُ الثَّانِي" />
          </div>
          <button type="submit" class="btn sm" style="width:100%">Создать урок (в черновике)</button>
        </form>
      </div>

      <section class="card">
        <h3 style="margin:0 0 12px">Дерево образовательной программы (Уровень → Модуль → Глава → Урок)</h3>
        <div class="list-stack">
          ${tree.levels
            .map((lv) => {
              const mods = tree.modules.filter((m) => m.level_id === lv.id);
              return `
                <div style="padding:12px 14px;border-radius:14px;background:var(--bg);border:1px solid var(--border)">
                  <div class="row" style="justify-content:space-between;gap:10px">
                    <div class="row" style="gap:8px">
                      <b>${esc(lv.title)} (${esc(lv.code)})</b>
                      <span class="badge ${lv.status === 'published' ? 'ok' : 'warn'}">
                        ${lv.status === 'published' ? 'Виден ученикам' : 'Скрыт от учеников'}
                      </span>
                    </div>
                    <select class="admin-select" data-lv-status="${lv.id}" data-lv-title="${esc(lv.title)}" style="width:auto">
                      <option value="draft" ${lv.status === 'draft' ? 'selected' : ''}>Скрыт от учеников (draft)</option>
                      <option value="published" ${lv.status === 'published' ? 'selected' : ''}>Виден ученикам (published)</option>
                    </select>
                  </div>
                  ${mods
                    .map((m) => {
                      const chs = tree.chapters.filter((c) => c.module_id === m.id);
                      return `
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${esc(m.title)} <span class="badge">${m.status}</span></div>
                          ${chs
                            .map((c) => {
                              const lss = tree.lessons.filter((l) => l.chapter_id === c.id);
                              return `
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${esc(c.title)}:</span>
                                  ${lss
                                    .map(
                                      (l) =>
                                        `<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${l.id}">
                                           ${esc(l.title)} [${l.status}]
                                         </button>`
                                    )
                                    .join('')}
                                </div>
                              `;
                            })
                            .join('')}
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              `;
            })
            .join('')}
        </div>
      </section>
    `;

    slot.querySelectorAll<HTMLSelectElement>('[data-lv-status]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        const nextStatus = sel.value as PublishStatus;
        const lvTitle = sel.dataset.lvTitle || 'Уровень';
        await sb
          .from('levels')
          .update({ status: nextStatus })
          .eq('id', Number(sel.dataset.lvStatus));
        navigator.serviceWorker?.controller?.postMessage('clear-api');
        this.flash =
          nextStatus === 'published'
            ? `✓ «${lvTitle}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`
            : `✓ «${lvTitle}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`;
        await opts.onCurriculumChanged();
        redraw();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-jump-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedLessonId = Number(btn.dataset.jumpLesson);
        this.tab = 'lesson_studio';
        redraw();
      });
    });

    slot.querySelector<HTMLFormElement>('#form-create-module')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.currentTarget as HTMLFormElement);
      const num = Number(fd.get('number') || 1);
      const { error } = await sb.from('modules').insert({
        level_id: Number(fd.get('level_id')),
        number: num,
        title: String(fd.get('title') || '').trim(),
        title_ar: String(fd.get('title_ar') || '').trim() || null,
        status: String(fd.get('status') || 'draft'),
        sort: num
      });
      this.flash = error ? `Ошибка: ${error.message}` : '✓ Модуль создан!';
      await opts.onCurriculumChanged();
      redraw();
    });

    slot.querySelector<HTMLFormElement>('#form-create-chapter')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.currentTarget as HTMLFormElement);
      const num = Number(fd.get('number') || 1);
      const { error } = await sb.from('chapters').insert({
        module_id: Number(fd.get('module_id')),
        number: num,
        title: String(fd.get('title') || '').trim(),
        theme: String(fd.get('theme') || '').trim() || null,
        status: String(fd.get('status') || 'draft'),
        sort: num
      });
      this.flash = error ? `Ошибка: ${error.message}` : '✓ Глава создана!';
      await opts.onCurriculumChanged();
      redraw();
    });

    slot.querySelector<HTMLFormElement>('#form-create-lesson')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.currentTarget as HTMLFormElement);
      const num = Number(fd.get('number') || 1);
      const lType = String(fd.get('lesson_type') || 'standard');
      const { data: created, error } = await sb
        .from('lessons')
        .insert({
          chapter_id: Number(fd.get('chapter_id')),
          number: num,
          title: String(fd.get('title') || '').trim(),
          title_ar: String(fd.get('title_ar') || '').trim() || null,
          lesson_type: lType,
          status: 'draft',
          sort: num
        })
        .select('id')
        .single();

      if (error || !created) {
        this.flash = `Ошибка: ${error?.message || ''}`;
        redraw();
        return;
      }

      // Автоматически создаём стандартные разделы нового урока
      await sb.from('lesson_sections').insert([
        { lesson_id: created.id, kind: lType === 'alphabet' ? 'alphabet' : 'dialog', title: 'Основной раздел', sort: 1 },
        { lesson_id: created.id, kind: 'vocabulary', title: 'Словарь урока', sort: 2 },
        { lesson_id: created.id, kind: 'grammar', title: 'Грамматика', sort: 3 },
        { lesson_id: created.id, kind: 'exercises', title: 'Упражнения', sort: 4 },
        { lesson_id: created.id, kind: 'final_check', title: 'Итоговая проверка', sort: 5 }
      ]);

      this.selectedLessonId = created.id;
      this.tab = 'lesson_studio';
      this.flash = '✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.';
      await opts.onCurriculumChanged();
      redraw();
    });
  }

  // ==========================================================================
  // ВКЛАДКА 3: РЕДАКЦИОННАЯ ПРОВЕРКА ИСЛАМСКИХ ИСТОЧНИКОВ (п. 9.3–9.7 ТЗ)
  // ==========================================================================
  private async renderSourcesTab(
    slot: HTMLElement,
    lessons: Awaited<ReturnType<typeof fetchAdminTree>>['lessons'],
    reviewerId: string | null,
    redraw: () => Promise<void>
  ): Promise<void> {
    const { sources, links } = await fetchAdminSources();

    slot.innerHTML = `
      <div class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 6px">🕌 Редакционный контроль исламского содержания (п. 9.6–9.7 ТЗ)</h3>
        <p class="small muted" style="margin:0">
          Каждый аят Корана, хадис или высказывание учёного хранится со ссылкой на первоисточник и до ручной проверки редактором по 6 пунктам остаётся в статусе <b>draft</b>. Серверный триггер PostgreSQL блокирует публикацию урока, если хотя бы один привязанный источник не верифицирован.
        </p>
      </div>

      <details class="card" style="margin-bottom:16px">
        <summary style="cursor:pointer;font-weight:800">+ Добавить новый исламский источник (аят Корана / хадис / асар)</summary>
        <form id="form-add-source" class="admin-form-box">
          <div class="grid" style="margin-top:0">
            <div class="field">
              <label class="small">Тип источника *</label>
              <select name="source_type" class="admin-select" id="src-type-sel">
                <option value="quran">Аят Священного Корана (quran)</option>
                <option value="hadith">Хадис Пророка ﷺ (hadith)</option>
                <option value="athar">Асар сподвижников / саляфов (athar)</option>
                <option value="scholar_quote">Высказывание учёного (scholar_quote)</option>
              </select>
            </div>
            <div class="field">
              <label class="small">Заголовок карточки *</label>
              <input name="title" required placeholder="Например: Достоинство поиска знаний" />
            </div>
            <div class="field">
              <label class="small">Привязать к уроку</label>
              <select name="lesson_id" class="admin-select">
                <option value="">Без привязки (привязать позже)</option>
                ${lessons.map((l) => `<option value="${l.id}">#${l.id} · ${esc(l.title)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="grid" style="margin-top:0">
            <div class="field">
              <label class="small">Коран: № суры (1–114)</label>
              <input name="surah_number" type="number" min="1" max="114" placeholder="20" />
            </div>
            <div class="field">
              <label class="small">Название суры (рус.)</label>
              <input name="surah_name_ru" placeholder="Та Ха" />
            </div>
            <div class="field">
              <label class="small">№ аята</label>
              <input name="ayah_from" type="number" min="1" placeholder="114" />
            </div>
          </div>

          <div class="grid" style="margin-top:0">
            <div class="field">
              <label class="small">Хадис: название сборника</label>
              <input name="collection_name" placeholder="Сахих аль-Бухари / Сахих Муслим" />
            </div>
            <div class="field">
              <label class="small">№ хадиса</label>
              <input name="hadith_number" placeholder="6018" />
            </div>
            <div class="field">
              <label class="small">Степень достоверности</label>
              <select name="authenticity_grade" class="admin-select">
                <option value="">—</option>
                <option value="sahih">Достоверный (sahih)</option>
                <option value="hasan">Хороший (hasan)</option>
                <option value="unverified">Требует проверки (unverified)</option>
              </select>
            </div>
          </div>

          <div class="field">
            <label class="small">Арабский оригинал с огласовками (сверенный по мусхафу / Shamela / Turath) *</label>
            <textarea name="ar_text" dir="rtl" class="ar ar-textarea" rows="2" required placeholder="وَقُلْ رَبِّ زِدْنِي عِلْمًا"></textarea>
          </div>
          <div class="field">
            <label class="small">Проверенный смысловой перевод на русский язык *</label>
            <textarea name="ru_translation" class="admin-textarea" rows="2" required placeholder="И говори: «Господи! Приумножь мои знания»"></textarea>
          </div>
          <div class="field">
            <label class="small">Библиографическая ссылка / Shamela / имя учёного</label>
            <input name="bibliography_ref" placeholder="Shamela · Тафсир ас-Саади / Сахих Муслим" />
          </div>
          <button type="submit" class="btn sm">Сохранить в статусе Draft на проверку</button>
        </form>
      </details>

      <div class="list-stack">
        ${sources
          .map((src) => {
            const linkedLessons = links
              .filter((lk) => lk.source_id === src.id)
              .map((lk) => lessons.find((l) => l.id === lk.lesson_id)?.title || `Урок #${lk.lesson_id}`);
            const ayahCode =
              src.source_type === 'quran' && src.surah_number && src.ayah_from
                ? `${String(src.surah_number).padStart(3, '0')}${String(src.ayah_from).padStart(3, '0')}`
                : null;

            return `
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${src.verification_status === 'verified' ? 'ok' : 'warn'}">
                      ${src.verification_status === 'verified' ? '✓ Проверено редактором' : src.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${esc(src.source_type)}</span>
                    ${audioOriginBadge(src.audio_url)}
                  </div>
                  <div class="row">
                    ${
                      src.audio_url
                        ? `<button type="button" class="icon-btn" data-play-src="${esc(src.audio_url)}">${ICON_VOLUME}</button>`
                        : ''
                    }
                    ${
                      ayahCode
                        ? `<button type="button" class="btn outline sm" data-mirror-husary="${esc(src.id)}" data-ayah-code="${ayahCode}">
                             🕌 Загрузить чтение аль-Хусари (${ayahCode})
                           </button>`
                        : ''
                    }
                    <button type="button" class="btn gold sm" data-studio-src="${esc(src.id)}">🎙 Загрузить запись</button>
                  </div>
                </div>

                <h3 style="margin:8px 0 4px">${esc(src.title)}</h3>
                <div class="ar" style="font-size:24px;margin:6px 0">${esc(src.ar_text)}</div>
                <div class="small">«${esc(src.ru_translation)}»</div>
                <div class="small muted" style="margin-top:6px">
                  ${
                    src.source_type === 'quran'
                      ? `Сура ${src.surah_number} «${esc(src.surah_name_ru || '')}», аят ${src.ayah_from}`
                      : `Сборник: ${esc(src.collection_name || '—')} № ${esc(src.hadith_number || '—')} (${esc(
                          src.authenticity_grade || '—'
                        )})`
                  }
                  ${linkedLessons.length ? ` · Привязан к: <b>${esc(linkedLessons.join(', '))}</b>` : ''}
                </div>

                <!-- 6 обязательных пунктов проверки редактора (п. 9.6 ТЗ) -->
                <details style="margin-top:12px">
                  <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                    📋 Лист редакционной проверки (6 пунктов ТЗ п. 9.6) и утверждение публикации
                  </summary>
                  <form class="admin-form-box" data-verify-form="${esc(src.id)}">
                    <div class="list-stack" style="gap:6px;margin-bottom:10px">
                      <label class="small"><input type="checkbox" required ${src.verification_status === 'verified' ? 'checked' : ''} /> 1. Арабский оригинал и огласовки сверены по мусхафу / первоисточнику</label>
                      <label class="small"><input type="checkbox" required ${src.verification_status === 'verified' ? 'checked' : ''} /> 2. Точно указан первоисточник (сура/аят или сборник/номер)</label>
                      <label class="small"><input type="checkbox" required ${src.verification_status === 'verified' ? 'checked' : ''} /> 3. Проверена достоверность (слабые/вымышленные хадисы не выдаются за достоверные)</label>
                      <label class="small"><input type="checkbox" name="aqeedah" required ${src.aqeedah_checked ? 'checked' : ''} /> 4. Полное соответствие акыде ахлю-с-Сунна валь-Джамаа (понимание праведных предшественников)</label>
                      <label class="small"><input type="checkbox" required ${src.verification_status === 'verified' ? 'checked' : ''} /> 5. Русский смысловой перевод точен и не искажает смысл</label>
                      <label class="small"><input type="checkbox" required ${src.verification_status === 'verified' ? 'checked' : ''} /> 6. Оформление библиографической ссылки корректно</label>
                    </div>
                    <div class="field">
                      <label class="small">Заключение / комментарий ответственного редактора *</label>
                      <input name="reviewer_notes" required value="${esc(src.reviewer_notes || '')}" placeholder="Сверено по первоисточнику, одобрено к публикации." />
                    </div>
                    <div class="row">
                      <button type="submit" class="btn sm">✓ Подтвердить проверку (Verified)</button>
                      <button type="button" class="btn outline sm" data-set-draft="${esc(src.id)}">Вернуть в Draft</button>
                    </div>
                  </form>
                </details>
              </article>
            `;
          })
          .join('')}
      </div>
    `;

    slot.querySelectorAll<HTMLElement>('[data-play-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioPlayer.speakArabic('', 'm', btn.dataset.playSrc || null, false);
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-mirror-husary]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const sourceId = btn.dataset.mirrorHusary || '';
        const ayahCode = btn.dataset.ayahCode || '';
        this.flash = `Загрузка записи шейха аль-Хусари (${ayahCode}) в наш Supabase Storage…`;
        await redraw();
        try {
          const res = await invokeStudioTts({ quran_sources: [{ source_id: sourceId, ayah_code: ayahCode }] });
          this.flash = res.errors.length
            ? `Ошибка загрузки: ${res.errors.join('; ')}`
            : `✓ Запись шейха аль-Хусари (${ayahCode}) сохранена в Supabase Storage!`;
        } catch (err) {
          this.flash = `Ошибка: ${(err as Error).message}`;
        }
        await redraw();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-studio-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = sources.find((s) => s.id === btn.dataset.studioSrc);
        if (!src) return;
        audioStudioModal.open(
          {
            kind: 'source',
            id: src.id,
            label: src.title,
            arText: src.ar_text,
            currentAudioUrl: src.audio_url,
            disableAiTts: src.source_type === 'quran'
          },
          () => redraw()
        );
      });
    });

    slot.querySelectorAll<HTMLFormElement>('[data-verify-form]').forEach((form) => {
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const id = form.dataset.verifyForm || '';
        const fd = new FormData(form);
        const { error } = await sb
          .from('islamic_sources')
          .update({
            aqeedah_checked: true,
            verification_status: 'verified',
            reviewer_id: reviewerId,
            reviewed_at: new Date().toISOString(),
            reviewer_notes: String(fd.get('reviewer_notes') || '').trim(),
            updated_at: new Date().toISOString()
          })
          .eq('id', id);
        this.flash = error ? `Ошибка верификации: ${error.message}` : '✓ Источник верифицирован и разрешён к публикации!';
        redraw();
      });
    });

    slot.querySelectorAll<HTMLElement>('[data-set-draft]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.setDraft || '';
        const { error } = await sb
          .from('islamic_sources')
          .update({ verification_status: 'draft', updated_at: new Date().toISOString() })
          .eq('id', id);
        this.flash = error ? `Ошибка: ${error.message}` : 'Источник переведён в статус Draft.';
        redraw();
      });
    });

    slot.querySelector<HTMLFormElement>('#form-add-source')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.currentTarget as HTMLFormElement);
      const sType = String(fd.get('source_type') || 'quran') as IslamicSourceType;
      const payload: Partial<IslamicSource> = {
        source_type: sType,
        title: String(fd.get('title') || '').trim(),
        ar_text: String(fd.get('ar_text') || '').trim(),
        ru_translation: String(fd.get('ru_translation') || '').trim(),
        surah_number: fd.get('surah_number') ? Number(fd.get('surah_number')) : null,
        surah_name_ru: String(fd.get('surah_name_ru') || '').trim() || null,
        ayah_from: fd.get('ayah_from') ? Number(fd.get('ayah_from')) : null,
        ayah_to: fd.get('ayah_from') ? Number(fd.get('ayah_from')) : null,
        collection_name: String(fd.get('collection_name') || '').trim() || null,
        hadith_number: String(fd.get('hadith_number') || '').trim() || null,
        authenticity_grade: (String(fd.get('authenticity_grade') || '') || null) as HadithGrade | null,
        bibliography_ref: String(fd.get('bibliography_ref') || '').trim() || null,
        aqeedah_checked: false,
        verification_status: 'draft'
      };
      const { data: created, error } = await sb.from('islamic_sources').insert(payload).select('id').single();
      if (error || !created) {
        this.flash = `Ошибка сохранения источника: ${error?.message || ''}`;
        redraw();
        return;
      }
      const lessonId = Number(fd.get('lesson_id') || 0);
      if (lessonId > 0) {
        await sb.from('content_source_links').insert({
          source_id: created.id,
          lesson_id: lessonId,
          target_type: 'lesson',
          target_id: lessonId
        });
      }
      this.flash = '✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.';
      redraw();
    });
  }

  // ==========================================================================
  // ВКЛАДКА 4: МНОГОЯЗЫЧНЫЕ ПЕРЕВОДЫ (ru, uz, uz-Cyrl, tt, tg — п. 10 ТЗ)
  // ==========================================================================
  private async renderTranslationsTab(slot: HTMLElement, redraw: () => Promise<void>): Promise<void> {
    const { languages, translations } = await fetchAdminTranslations();

    slot.innerHTML = `
      <div class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 8px">🌍 Поддерживаемые языки платформы (п. 10 ТЗ)</h3>
        <div class="row">
          ${languages
            .map(
              (lg: LanguageRow) => `
            <label class="seg-btn ${lg.is_active ? 'active' : ''}" style="cursor:pointer">
              <input type="checkbox" data-toggle-lang="${esc(lg.code)}" ${lg.is_active ? 'checked' : ''} style="margin-right:6px" />
              ${esc(lg.name)} (${esc(lg.code)})
            </label>
          `
            )
            .join('')}
        </div>
      </div>

      <form id="form-add-tr" class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 10px">+ Добавить / обновить перевод элемента</h3>
        <div class="grid" style="margin-top:0">
          <div class="field">
            <label class="small">Язык</label>
            <select name="lang" class="admin-select">
              ${languages.map((l) => `<option value="${esc(l.code)}">${esc(l.name)} (${esc(l.code)})</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label class="small">Сущность</label>
            <select name="entity_type" class="admin-select">
              <option value="word">Слово (word)</option>
              <option value="dialog_line">Реплика диалога (dialog_line)</option>
              <option value="lesson">Урок (lesson)</option>
              <option value="grammar_block">Грамматика (grammar_block)</option>
              <option value="exercise">Упражнение (exercise)</option>
            </select>
          </div>
          <div class="field">
            <label class="small">ID элемента и поле</label>
            <div class="row">
              <input name="entity_id" required placeholder="ID (напр. 12)" style="width:110px" />
              <input name="field" required value="translation" placeholder="Поле" style="flex:1" />
            </div>
          </div>
          <div class="field">
            <label class="small">Статус публикации</label>
            <select name="status" class="admin-select">
              <option value="draft">draft (черновик)</option>
              <option value="reviewed">reviewed (проверен)</option>
              <option value="published">published (виден ученикам)</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label class="small">Текст перевода *</label>
          <input name="text" required placeholder="Например: talaba (узб.) / шәкерт (тат.)" />
        </div>
        <button type="submit" class="btn sm">Сохранить перевод</button>
      </form>

      <section class="card">
        <h3 style="margin:0 0 10px">Реестр переводов (${translations.length})</h3>
        ${
          translations.length === 0
            ? `<p class="small muted">Дополнительные переводы на узбекский, татарский и таджикский языки пока не добавлены.</p>`
            : `
          <div class="list-stack">
            ${translations
              .map(
                (tr: TranslationRow) => `
              <div class="admin-item-row">
                <div>
                  <span class="badge">${esc(tr.lang)}</span>
                  <span class="badge">${esc(tr.entity_type)} #${esc(tr.entity_id)} · ${esc(tr.field)}</span>
                  <div style="font-weight:700;margin-top:4px">${esc(tr.text)}</div>
                </div>
                <select
                  class="admin-select"
                  data-tr-entity="${esc(tr.entity_type)}"
                  data-tr-id="${esc(tr.entity_id)}"
                  data-tr-field="${esc(tr.field)}"
                  data-tr-lang="${esc(tr.lang)}"
                  style="width:auto"
                >
                  <option value="draft" ${tr.status === 'draft' ? 'selected' : ''}>draft</option>
                  <option value="reviewed" ${tr.status === 'reviewed' ? 'selected' : ''}>reviewed</option>
                  <option value="published" ${tr.status === 'published' ? 'selected' : ''}>published</option>
                </select>
              </div>
            `
              )
              .join('')}
          </div>
        `
        }
      </section>
    `;

    slot.querySelectorAll<HTMLInputElement>('[data-toggle-lang]').forEach((chk) => {
      chk.addEventListener('change', async () => {
        await sb.from('languages').update({ is_active: chk.checked }).eq('code', chk.dataset.toggleLang || '');
        this.flash = 'Список активных языков обновлён.';
        redraw();
      });
    });

    slot.querySelectorAll<HTMLSelectElement>('[data-tr-entity]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        await sb
          .from('translations')
          .update({ status: sel.value as PublishStatus, updated_at: new Date().toISOString() })
          .eq('entity_type', sel.dataset.trEntity || '')
          .eq('entity_id', sel.dataset.trId || '')
          .eq('field', sel.dataset.trField || '')
          .eq('lang', sel.dataset.trLang || '');
        this.flash = 'Статус перевода обновлён.';
        redraw();
      });
    });

    slot.querySelector<HTMLFormElement>('#form-add-tr')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.currentTarget as HTMLFormElement);
      const { error } = await sb.from('translations').upsert(
        {
          lang: String(fd.get('lang')),
          entity_type: String(fd.get('entity_type')),
          entity_id: String(fd.get('entity_id')).trim(),
          field: String(fd.get('field')).trim(),
          text: String(fd.get('text')).trim(),
          status: String(fd.get('status')),
          updated_at: new Date().toISOString()
        },
        { onConflict: 'entity_type,entity_id,field,lang' }
      );
      this.flash = error ? `Ошибка: ${error.message}` : '✓ Перевод сохранён!';
      redraw();
    });
  }

  // ==========================================================================
  // ВКЛАДКА 5: МАССОВЫЙ ИМПОРТ С ПРЕДПРОСМОТРОМ DRY-RUN (JSON / Excel CSV)
  // ==========================================================================
  private renderImportTab(
    slot: HTMLElement,
    lessons: Awaited<ReturnType<typeof fetchAdminTree>>['lessons'],
    opts: AdminViewOptions,
    redraw: () => Promise<void>
  ): void {
    const sampleJson = JSON.stringify(
      [
        {
          ar_vocalized: 'كِتَابٌ',
          ru: 'книга',
          transcription: 'кита̄бун',
          part_of_speech: 'noun',
          gender: 'm',
          plural_ar: 'كُتُبٌ',
          root: 'ك ت ب'
        },
        {
          ar_vocalized: 'قَلَمٌ',
          ru: 'ручка, калям',
          transcription: 'калямун',
          part_of_speech: 'noun',
          gender: 'm',
          plural_ar: 'أَقْلَامٌ',
          root: 'ق ل م'
        }
      ],
      null,
      2
    );

    const sampleCsv = `ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root\nكِتَابٌ;книга;кита̄бун;noun;m;كُتُبٌ;ك ت ب\nقَلَمٌ;ручка;калямун;noun;m;أَقْلَامٌ;ق ل م`;

    slot.innerHTML = `
      <section class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 6px">📥 Массовый импорт контента с защитой Dry-Run (JSON / CSV из Excel)</h3>
        <p class="small muted" style="margin:0 0 14px">
          Перед записью в базу система выполняет полную валидацию каждой строки и показывает таблицу предпросмотра. Если хотя бы в одной строке обнаружена ошибка, запись блокируется до исправления — случайная порча данных исключена (п. 12 ТЗ).
        </p>

        <div class="grid" style="margin-top:0">
          <div class="field">
            <label class="small">Целевой урок</label>
            <select id="imp-lesson" class="admin-select">
              ${lessons
                .map(
                  (l) =>
                    `<option value="${l.id}" ${l.id === this.selectedLessonId ? 'selected' : ''}>#${l.id} · ${esc(
                      l.title
                    )}</option>`
                )
                .join('')}
            </select>
          </div>
          <div class="field">
            <label class="small">Что импортируем</label>
            <select id="imp-kind" class="admin-select">
              <option value="words" ${this.importKind === 'words' ? 'selected' : ''}>Словарь (words)</option>
              <option value="dialog_lines" ${this.importKind === 'dialog_lines' ? 'selected' : ''}>Реплики диалога (dialog_lines)</option>
              <option value="exercises" ${this.importKind === 'exercises' ? 'selected' : ''}>Упражнения (exercises)</option>
            </select>
          </div>
          <div class="field">
            <label class="small">Формат файла / текста</label>
            <select id="imp-format" class="admin-select">
              <option value="json" ${this.importFormat === 'json' ? 'selected' : ''}>JSON</option>
              <option value="csv" ${this.importFormat === 'csv' ? 'selected' : ''}>CSV (Excel с ; или ,)</option>
            </select>
          </div>
        </div>

        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <input type="file" id="imp-file" accept=".json,.csv,.txt" />
          <button type="button" class="btn outline sm" id="imp-fill-sample">Вставить образец</button>
        </div>

        <textarea id="imp-textarea" class="admin-textarea" rows="8" placeholder="Вставьте сюда JSON или CSV...">${esc(
          this.importRawText
        )}</textarea>

        <div class="row" style="margin-top:10px">
          <button type="button" class="btn" id="imp-run-dry">🔍 Проверить и показать предпросмотр (Dry-Run)</button>
        </div>
      </section>

      ${
        this.dryRunReport
          ? `
        <section class="card">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <h3 style="margin:0">Результат предварительной проверки</h3>
              <div class="small muted">
                Всего строк: <b>${this.dryRunReport.total}</b> · Готовы к импорту: <b style="color:var(--ok)">${
                  this.dryRunReport.validCount
                }</b> · Ошибок: <b style="color:var(--danger)">${this.dryRunReport.errorCount}</b>
              </div>
            </div>
            <button
              type="button"
              class="btn gold"
              id="imp-commit"
              ${this.dryRunReport.errorCount > 0 || this.dryRunReport.validCount === 0 ? 'disabled' : ''}
            >
              ✓ Подтвердить и записать ${this.dryRunReport.validCount} записей в БД
            </button>
          </div>

          <div class="table-wrap">
            <table class="gram-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Статус</th>
                  <th>Арабский текст / Тип</th>
                  <th>Перевод / Задание</th>
                  <th>Ошибки валидации</th>
                </tr>
              </thead>
              <tbody>
                ${this.dryRunReport.rows
                  .map(
                    (r) => `
                  <tr>
                    <td>${r.rowNum}</td>
                    <td>${
                      r.valid
                        ? '<span class="badge ok">✓ OK</span>'
                        : '<span class="badge" style="color:var(--danger)">✕ Ошибка</span>'
                    }</td>
                    <td class="ar" style="font-size:20px">${esc(r.summaryAr)}</td>
                    <td>${esc(r.summaryRu)}</td>
                    <td class="small" style="color:var(--danger)">${esc(r.errors.join('; '))}</td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </section>
      `
          : ''
      }
    `;

    const lessonSel = slot.querySelector<HTMLSelectElement>('#imp-lesson');
    const kindSel = slot.querySelector<HTMLSelectElement>('#imp-kind');
    const fmtSel = slot.querySelector<HTMLSelectElement>('#imp-format');
    const txtArea = slot.querySelector<HTMLTextAreaElement>('#imp-textarea');

    lessonSel?.addEventListener('change', () => {
      this.selectedLessonId = Number(lessonSel.value);
    });
    kindSel?.addEventListener('change', () => {
      this.importKind = kindSel.value as BulkImportKind;
      this.dryRunReport = null;
      redraw();
    });
    fmtSel?.addEventListener('change', () => {
      this.importFormat = fmtSel.value as 'json' | 'csv';
      this.dryRunReport = null;
      redraw();
    });
    txtArea?.addEventListener('input', () => {
      this.importRawText = txtArea.value;
    });

    slot.querySelector('#imp-fill-sample')?.addEventListener('click', () => {
      this.importKind = 'words';
      this.importRawText = this.importFormat === 'csv' ? sampleCsv : sampleJson;
      this.dryRunReport = null;
      redraw();
    });

    const fileInput = slot.querySelector<HTMLInputElement>('#imp-file');
    fileInput?.addEventListener('change', async () => {
      const f = fileInput.files?.[0];
      if (!f) return;
      this.importFormat = f.name.toLowerCase().endsWith('.csv') ? 'csv' : 'json';
      this.importRawText = await f.text();
      this.dryRunReport = null;
      redraw();
    });

    slot.querySelector('#imp-run-dry')?.addEventListener('click', () => {
      try {
        this.dryRunReport = runBulkImportDryRun(this.importKind, this.importFormat, this.importRawText);
        this.flash = null;
      } catch (err) {
        this.dryRunReport = null;
        this.flash = `Ошибка разбора файла: ${(err as Error).message}`;
      }
      redraw();
    });

    slot.querySelector('#imp-commit')?.addEventListener('click', async () => {
      if (!this.dryRunReport || !this.selectedLessonId) return;
      try {
        const count = await commitBulkImport(this.selectedLessonId, null, this.dryRunReport);
        this.flash = `✓ Успешно импортировано записей: ${count}!`;
        this.dryRunReport = null;
        await opts.onCurriculumChanged();
      } catch (err) {
        this.flash = `Ошибка записи в БД: ${(err as Error).message}`;
      }
      redraw();
    });
  }

  // ==========================================================================
  // ВКЛАДКА 6: СТАТИСТИКА ПЛАТФОРМЫ И РОЛИ ПОЛЬЗОВАТЕЛЕЙ (п. 12–13 ТЗ)
  // ==========================================================================
  private async renderStatsTab(
    slot: HTMLElement,
    currentAdminId: string,
    allLevels: Array<{ id: number; number: number; title: string; status: string }>,
    redraw: () => Promise<void>
  ): Promise<void> {
    const { profiles, counts } = await fetchAdminStatsAndUsers();
    const pubLevels = allLevels
      .filter((lv) => lv.status === 'published')
      .sort((a, b) => a.number - b.number);

    slot.innerHTML = `
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <div class="card">
          <div class="small muted">Структура программы</div>
          <div style="font-size:28px;font-weight:800">${counts.levels} уровней · ${counts.lessons} уроков</div>
          <div class="small muted">Модулей: ${counts.modules} · Глав: ${counts.chapters}</div>
        </div>
        <div class="card">
          <div class="small muted">Учебная база</div>
          <div style="font-size:28px;font-weight:800">${counts.words} слов · ${counts.exercises} заданий</div>
          <div class="small muted">Верифицированных исламских источников: <b>${counts.verifiedSources}</b></div>
        </div>
        <div class="card">
          <div class="small muted">Пользователи</div>
          <div style="font-size:28px;font-weight:800">${profiles.length}</div>
          <div class="small muted">Администраторы, преподаватели и ученики</div>
        </div>
      </div>

      <section class="card">
        <h3 style="margin:0 0 10px">Управление ролями пользователей (Администратор / Преподаватель / Ученик)</h3>
        <div class="list-stack">
          ${profiles
            .map(
              (u) => `
            <div class="admin-item-row">
              <div>
                <b>${esc(u.full_name || 'Без имени')}</b>
                <div class="small muted">ID: ${esc(u.id.slice(0, 8))}… · XP: ${u.xp} · Серия: ${u.streak} дн.</div>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap">
                <select class="admin-select" data-level-user="${esc(u.id)}" data-level-uname="${esc(u.full_name || 'Ученик')}" style="width:auto">
                  ${pubLevels
                    .map(
                      (lv) =>
                        `<option value="${lv.id}" ${lv.id === u.current_level_id ? 'selected' : ''}>${esc(lv.title)}</option>`
                    )
                    .join('')}
                </select>
                <select class="admin-select" data-role-user="${esc(u.id)}" style="width:auto" ${
                  u.id === currentAdminId ? 'disabled title="Нельзя снять роль администратора с самого себя"' : ''
                }>
                  <option value="student" ${u.role === 'student' ? 'selected' : ''}>Ученик (student)</option>
                  <option value="teacher" ${u.role === 'teacher' ? 'selected' : ''}>Преподаватель (teacher)</option>
                  <option value="admin" ${u.role === 'admin' ? 'selected' : ''}>Администратор (admin)</option>
                </select>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </section>
    `;

    slot.querySelectorAll<HTMLSelectElement>('[data-level-user]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        const uid = sel.dataset.levelUser || '';
        const uname = sel.dataset.levelUname || 'Ученик';
        const levelId = Number(sel.value || 0);
        const lvTitle = pubLevels.find((l) => l.id === levelId)?.title || 'выбранный уровень';
        if (!uid || !levelId) return;
        if (!window.confirm(`Перевести пользователя «${uname}» на «${lvTitle}»?`)) {
          redraw();
          return;
        }
        try {
          await setStudentLevel(uid, levelId);
          this.flash = `✓ Пользователь «${uname}» переведён на «${lvTitle}».`;
        } catch (err) {
          this.flash = `Ошибка изменения уровня: ${(err as Error).message}`;
        }
        redraw();
      });
    });

    slot.querySelectorAll<HTMLSelectElement>('[data-role-user]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        try {
          await updateUserRole(sel.dataset.roleUser || '', sel.value as UserRole);
          this.flash = 'Роль пользователя успешно обновлена.';
        } catch (err) {
          this.flash = `Ошибка изменения роли: ${(err as Error).message}`;
        }
        redraw();
      });
    });
  }
}
