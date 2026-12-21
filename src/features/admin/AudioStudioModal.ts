import { audioPlayer } from '../../core/audio';
import { esc, ICON_VOLUME } from '../../ui/helpers';
import {
  FUSHA_VOICES,
  invokeStudioTts,
  uploadHumanStudioAudio,
  type AudioTargetKind
} from './adminApi';
import { WavRecorder, type RecordedClip } from './WavRecorder';

export interface AudioStudioTarget {
  kind: AudioTargetKind;
  id: number | string;
  label: string;
  arText: string;
  currentAudioUrl: string | null;
  currentTtsHint?: string | null;
  defaultGender?: 'm' | 'f';
  lessonId?: number | null;
  alphaKey?: string;
  disableAiTts?: boolean; // true для аятов Корана (разрешён только живой чтец!)
}

export function audioOriginBadge(url: string | null | undefined): string {
  if (!url) return `<span class="badge warn">Нет аудио</span>`;
  if (url.includes('/human/')) return `<span class="badge ok">🎙 Живой голос диктора</span>`;
  if (url.includes('/quran/')) return `<span class="badge ok">🕌 Чтец Корана</span>`;
  if (url.includes('/el/')) return `<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>`;
  return `<span class="badge">⚡ ИИ (Azure Neural)</span>`;
}

export class AudioStudioModal {
  private recorder = new WavRecorder();
  private clip: RecordedClip | null = null;
  private timerHandle: number | null = null;
  private elapsedSec = 0;

  open(target: AudioStudioTarget, onSaved: (newUrl: string) => void): void {
    this.close();

    const backdrop = document.createElement('div');
    backdrop.className = 'studio-backdrop';
    backdrop.id = 'arabic-room-audio-studio';

    let selectedVoice =
      target.defaultGender === 'f' ? 'el:brtiSvnurnJNVsq4iW0N' : 'el:TL2AdQgi37ZHBi9kafrE';
    let selectedRate = '-12%';
    let ttsHintVal = target.currentTtsHint ?? '';
    let statusMsg = '';
    let busy = false;

    const renderModal = (): void => {
      backdrop.innerHTML = `
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${esc(target.label)}</b>
              ${audioOriginBadge(target.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${esc(target.arText)}</div>
            ${
              target.currentAudioUrl
                ? `<button type="button" class="btn outline sm" id="studio-play-current">
                     ${ICON_VOLUME} <span>Прослушать текущую запись</span>
                   </button>`
                : ''
            }
          </div>

          ${statusMsg ? `<div class="studio-status">${esc(statusMsg)}</div>` : ''}

          <div class="studio-grid">
            <!-- Блок 1: Живая запись с микрофона в 24kHz WAV -->
            <div class="studio-panel">
              <h4 style="margin:0 0 6px">1. Живая запись диктора / устаза</h4>
              <p class="small muted" style="margin:0 0 12px">
                Нажмите «Начать запись», прочитайте с эталонным маддом и таджвидом. Тишина по краям обрежется автоматически, формат WAV совместим с iPhone, Android и Web.
              </p>

              <div class="row">
                <button type="button" class="btn ${this.recorder.isRecording ? 'danger-btn' : 'gold'}" id="studio-rec-btn" ${busy ? 'disabled' : ''}>
                  ${
                    this.recorder.isRecording
                      ? `■ Остановить запись (${this.elapsedSec} c)`
                      : '🎙 Начать запись с микрофона'
                  }
                </button>
              </div>

              ${
                this.clip
                  ? `
                <div class="studio-clip-box">
                  <div class="small" style="font-weight:700;margin-bottom:6px">
                    Предпросмотр записи (${this.clip.durationSec} сек):
                  </div>
                  <audio controls src="${esc(this.clip.url)}" style="width:100%;height:38px"></audio>
                  <div class="row" style="margin-top:10px">
                    <button type="button" class="btn sm" id="studio-save-mic" ${busy ? 'disabled' : ''}>
                      💾 Сохранить живую запись в урок
                    </button>
                  </div>
                </div>
              `
                  : ''
              }

              <div style="margin-top:14px;padding-top:12px;border-top:1px dashed var(--border)">
                <div class="small" style="font-weight:700;margin-bottom:6px">2. Или загрузите готовый файл (MP3 / WAV / M4A):</div>
                <input type="file" id="studio-file-input" accept="audio/*" ${busy ? 'disabled' : ''} />
              </div>
            </div>

            <!-- Блок 2: Тонкая настройка и переозвучка ИИ Azure Neural -->
            <div class="studio-panel">
              <h4 style="margin:0 0 6px">3. Автоозвучка Azure Neural TTS</h4>
              ${
                target.disableAiTts || target.kind === 'alpha'
                  ? `<p class="small muted">
                       ${
                         target.disableAiTts
                           ? 'Для аятов Корана синтез ИИ строго запрещён правилами платформы — используйте запись чтеца или диктора.'
                           : 'Для отдельных слогов Уровня 0 можно сразу записать живой голос диктора слева или загрузить студийный файл.'
                       }
                     </p>`
                  : `
                <p class="small muted" style="margin:0 0 10px">
                  Оставьте подсказку пустой для естественного мадда по полному ташкилю. Используйте <code>{ph:ˈʔa.na|أَنَا}</code> только для кратких исключений и <code>{br:240}</code> для паузы.
                </p>

                <div class="field">
                  <label class="small" style="font-weight:700">Фонетическая подсказка TTS (не меняет текст на экране):</label>
                  <input
                    id="studio-tts-hint"
                    dir="rtl"
                    class="ar"
                    style="font-size:19px"
                    placeholder="По умолчанию читается основной текст с огласовками"
                    value="${esc(ttsHintVal)}"
                  />
                  <div class="row" style="gap:6px;margin-top:4px">
                    <button type="button" class="seg-btn" id="ins-ana">+ краткое أَنَا</button>
                    <button type="button" class="seg-btn" id="ins-break">+ пауза {br:240}</button>
                    <button type="button" class="seg-btn" id="ins-clear">Очистить подсказку</button>
                  </div>
                </div>

                <div class="field">
                  <label class="small" style="font-weight:700">Диктор Фусхи:</label>
                  <div class="row" style="gap:6px">
                    <select id="studio-voice-sel" class="admin-select" style="flex:1">
                      ${FUSHA_VOICES.map(
                        (v) =>
                          `<option value="${esc(v.id)}" ${v.id === selectedVoice ? 'selected' : ''}>${esc(v.label)}</option>`
                      ).join('')}
                    </select>
                    <button type="button" class="btn outline sm" id="studio-audition-voice" title="Послушать образец голоса диктора">
                      ${ICON_VOLUME} Образец
                    </button>
                  </div>
                </div>

                <div class="field">
                  <label class="small" style="font-weight:700">Темп чтения:</label>
                  <select id="studio-rate-sel" class="admin-select">
                    <option value="-18%" ${selectedRate === '-18%' ? 'selected' : ''}>Медленно для начинающих (-18%)</option>
                    <option value="-12%" ${selectedRate === '-12%' ? 'selected' : ''}>Учебный темп по умолчанию (-12%)</option>
                    <option value="-6%" ${selectedRate === '-6%' ? 'selected' : ''}>Умеренный темп (-6%)</option>
                    <option value="0%" ${selectedRate === '0%' ? 'selected' : ''}>Естественный разговорный (0%)</option>
                  </select>
                </div>

                <button type="button" class="btn" id="studio-run-tts" style="width:100%" ${busy ? 'disabled' : ''}>
                  ⚡ Сгенерировать и сохранить через Azure TTS
                </button>
              `
              }
            </div>
          </div>
        </div>
      `;

      backdrop.querySelector('#studio-close')?.addEventListener('click', () => this.close());
      backdrop.querySelector('#studio-play-current')?.addEventListener('click', () => {
        if (target.currentAudioUrl) {
          audioPlayer.speakArabic(target.arText, target.defaultGender || 'm', target.currentAudioUrl, false);
        }
      });

      const hintInput = backdrop.querySelector<HTMLInputElement>('#studio-tts-hint');
      hintInput?.addEventListener('input', () => {
        ttsHintVal = hintInput.value;
      });

      backdrop.querySelector('#ins-ana')?.addEventListener('click', () => {
        ttsHintVal = (ttsHintVal ? ttsHintVal + ' ' : '') + '{ph:ˈʔa.na|أَنَا}';
        renderModal();
      });
      backdrop.querySelector('#ins-break')?.addEventListener('click', () => {
        ttsHintVal = ttsHintVal + '{br:240}';
        renderModal();
      });
      backdrop.querySelector('#ins-clear')?.addEventListener('click', () => {
        ttsHintVal = '';
        renderModal();
      });

      const voiceSel = backdrop.querySelector<HTMLSelectElement>('#studio-voice-sel');
      voiceSel?.addEventListener('change', () => {
        selectedVoice = voiceSel.value;
      });

      backdrop.querySelector('#studio-audition-voice')?.addEventListener('click', () => {
        const found = FUSHA_VOICES.find((v) => v.id === selectedVoice);
        if (found) {
          audioPlayer.speakArabic('', found.gender, found.sampleUrl, false);
        }
      });

      const rateSel = backdrop.querySelector<HTMLSelectElement>('#studio-rate-sel');
      rateSel?.addEventListener('change', () => {
        selectedRate = rateSel.value;
      });

      backdrop.querySelector('#studio-rec-btn')?.addEventListener('click', async () => {
        if (this.recorder.isRecording) {
          if (this.timerHandle !== null) {
            window.clearInterval(this.timerHandle);
            this.timerHandle = null;
          }
          try {
            statusMsg = 'Обработка и нормализация WAV…';
            renderModal();
            this.clip = await this.recorder.stop();
            statusMsg = 'Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок».';
          } catch (err) {
            statusMsg = `Ошибка обработки записи: ${(err as Error).message}`;
          }
          renderModal();
          return;
        }

        try {
          audioPlayer.stop();
          await this.recorder.start();
          this.elapsedSec = 0;
          statusMsg = 'Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».';
          this.timerHandle = window.setInterval(() => {
            this.elapsedSec++;
            renderModal();
          }, 1000);
          renderModal();
        } catch (err) {
          statusMsg = `Не удалось получить доступ к микрофону: ${(err as Error).message}`;
          renderModal();
        }
      });

      backdrop.querySelector('#studio-save-mic')?.addEventListener('click', async () => {
        if (!this.clip) return;
        busy = true;
        statusMsg = 'Загрузка живой записи WAV в Supabase Storage…';
        renderModal();
        try {
          const newUrl = await uploadHumanStudioAudio({
            fileOrBlob: this.clip.blob,
            ext: 'wav',
            contentType: 'audio/wav',
            targetKind: target.kind,
            targetId: target.id,
            lessonId: target.lessonId,
            alphaKey: target.alphaKey
          });
          target.currentAudioUrl = newUrl;
          statusMsg = '✓ Живая запись диктора сохранена и подключена к уроку!';
          busy = false;
          renderModal();
          onSaved(newUrl);
        } catch (err) {
          busy = false;
          statusMsg = `Ошибка сохранения: ${(err as Error).message}`;
          renderModal();
        }
      });

      const fileInput = backdrop.querySelector<HTMLInputElement>('#studio-file-input');
      fileInput?.addEventListener('change', async () => {
        const file = fileInput.files?.[0];
        if (!file) return;
        busy = true;
        statusMsg = `Загрузка файла «${file.name}» в Supabase Storage…`;
        renderModal();
        try {
          const ext = (file.name.split('.').pop() || 'mp3').toLowerCase();
          const newUrl = await uploadHumanStudioAudio({
            fileOrBlob: file,
            ext,
            contentType: file.type || 'audio/mpeg',
            targetKind: target.kind,
            targetId: target.id,
            lessonId: target.lessonId,
            alphaKey: target.alphaKey
          });
          target.currentAudioUrl = newUrl;
          statusMsg = '✓ Аудиофайл успешно загружен и привязан к уроку!';
          busy = false;
          renderModal();
          onSaved(newUrl);
        } catch (err) {
          busy = false;
          statusMsg = `Ошибка загрузки файла: ${(err as Error).message}`;
          renderModal();
        }
      });

      backdrop.querySelector('#studio-run-tts')?.addEventListener('click', async () => {
        busy = true;
        statusMsg = 'Генерация озвучки через облачный Azure Neural TTS…';
        renderModal();
        try {
          const itemKey = `${target.kind}:${target.id}`;
          const res = await invokeStudioTts({
            item: itemKey,
            tts_hint: ttsHintVal,
            voice_override: selectedVoice,
            rate: selectedRate
          });
          if (res.errors.length) {
            throw new Error(res.errors.join('; '));
          }
          const newUrl = res.urls[itemKey];
          if (newUrl) {
            target.currentAudioUrl = newUrl;
            target.currentTtsHint = ttsHintVal || null;
            audioPlayer.speakArabic(target.arText, target.defaultGender || 'm', newUrl, false);
            onSaved(newUrl);
          }
          busy = false;
          statusMsg = '✓ Новая озвучка сгенерирована и воспроизводится!';
          renderModal();
        } catch (err) {
          busy = false;
          statusMsg = `Ошибка синтеза TTS: ${(err as Error).message}`;
          renderModal();
        }
      });
    };

    document.body.appendChild(backdrop);
    renderModal();
  }

  close(): void {
    if (this.timerHandle !== null) {
      window.clearInterval(this.timerHandle);
      this.timerHandle = null;
    }
    this.recorder.cancel();
    if (this.clip) {
      URL.revokeObjectURL(this.clip.url);
      this.clip = null;
    }
    document.getElementById('arabic-room-audio-studio')?.remove();
  }
}

export const audioStudioModal = new AudioStudioModal();
