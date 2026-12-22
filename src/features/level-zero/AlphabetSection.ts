import { audioPlayer } from '../../core/audio';
import { uiText, type UiKey } from '../../core/i18n';
import { esc, ICON_VOLUME } from '../../ui/helpers';

function t(key: UiKey, vars?: Record<string, string>): string {
  let s = uiText(document.documentElement.lang, key);
  if (vars) {
    for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
  }
  return s;
}

export interface LetterItem {
  char: string;
  name_ru: string;
  name_ar: string;
  sound: string;
  connects_left: boolean;
  forms: {
    isolated: string;
    initial: string;
    medial: string;
    final: string;
  };
  syllables: string[];
  tip: string;
}

export interface HarakatItem {
  mark: string;
  sample: string;
  name: string;
  desc: string;
}

export interface AlphabetConfig {
  letters?: LetterItem[];
  harakat?: HarakatItem[];
  audio_map?: Record<string, string>;
}

export class AlphabetTrainer {
  private selectedIndex = 0;
  private selectedForm: 'isolated' | 'initial' | 'medial' | 'final' = 'isolated';

  mount(container: HTMLElement, config: AlphabetConfig): void {
    const letters = config.letters ?? [];
    const harakat = config.harakat ?? [];
    const audioMap = config.audio_map ?? {};
    if (!letters.length) {
      container.innerHTML = `<p class="muted">${esc(t('alpha_empty'))}</p>`;
      return;
    }

    const draw = (): void => {
      const cur = letters[this.selectedIndex] || letters[0];
      const formLabels: Array<['isolated' | 'initial' | 'medial' | 'final', string]> = [
        ['isolated', t('alpha_form_isolated')],
        ['initial', t('alpha_form_initial')],
        ['medial', t('alpha_form_medial')],
        ['final', t('alpha_form_final')]
      ];
      const activeGlyph = cur.forms[this.selectedForm];

      container.innerHTML = `
        <div class="alpha-tabs">
          ${letters
            .map(
              (l, idx) => `
            <button type="button" class="alpha-tab ${idx === this.selectedIndex ? 'active' : ''}" data-letter-idx="${idx}">
              <span class="ar alpha-tab-char">${esc(l.char)}</span>
              <span>${esc(l.name_ru)}</span>
            </button>
          `
            )
            .join('')}
        </div>

        <div class="card alpha-spotlight">
          <div class="alpha-main">
            <div class="alpha-glyph-box">
              <div class="ar alpha-big-glyph">${esc(cur.char)}</div>
              <button type="button" class="btn outline sm" data-speak="${esc(cur.name_ar)}">
                ${ICON_VOLUME} <span>${esc(cur.name_ru)} (${esc(cur.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${cur.connects_left ? 'ok' : 'warn'}">
                  ${esc(cur.connects_left ? t('alpha_connects_both') : t('alpha_no_connect_left'))}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">${esc(t('alpha_sound_prefix'))}: ${esc(cur.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${esc(cur.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">${esc(t('alpha_positions_title'))}</div>
              <div class="forms-grid">
                ${formLabels
                  .map(
                    ([fk, label]) => `
                  <button type="button" class="form-box ${this.selectedForm === fk ? 'active' : ''}" data-form-key="${fk}">
                    <span class="ar form-glyph">${esc(cur.forms[fk])}</span>
                    <span class="small muted">${esc(label)}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">${esc(t('alpha_syllables_title'))}</div>
              <div class="row">
                ${cur.syllables
                  .map(
                    (syl) => `
                  <button type="button" class="syllable-btn" data-speak="${esc(syl)}">
                    <span class="ar">${esc(syl)}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top:14px">
          <div class="row" style="justify-content:space-between;margin-bottom:10px">
            <div>
              <h3 style="margin:0">${esc(t('alpha_tracing_title'))}</h3>
              <p class="small muted" style="margin:2px 0 0">${esc(t('alpha_tracing_hint', { g: activeGlyph }))}</p>
            </div>
            <div class="row">
              <button type="button" class="btn outline sm" id="canvas-clear">${esc(t('alpha_clear_sheet'))}</button>
            </div>
          </div>
          <div class="canvas-wrap">
            <canvas id="trace-canvas" width="640" height="220"></canvas>
          </div>
        </div>

        ${
          harakat.length
            ? `
          <h3 style="margin:22px 0 10px">${esc(t('alpha_harakat_title'))}</h3>
          <div class="grid" style="margin-top:0">
            ${harakat
              .map(
                (h) => `
              <div class="card">
                <div class="row" style="justify-content:space-between">
                  <b>${esc(h.name)}</b>
                  <button type="button" class="syllable-btn sm" data-speak="${esc(h.sample)}">
                    <span class="ar">${esc(h.sample)}</span>
                  </button>
                </div>
                <p class="small muted" style="margin:8px 0 0">${esc(h.desc)}</p>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }
      `;

      container.querySelectorAll<HTMLElement>('[data-letter-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.selectedIndex = Number(btn.dataset.letterIdx || 0);
          this.selectedForm = 'isolated';
          draw();
        });
      });

      container.querySelectorAll<HTMLElement>('[data-form-key]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.selectedForm = (btn.dataset.formKey as typeof this.selectedForm) || 'isolated';
          draw();
        });
      });

      container.querySelectorAll<HTMLElement>('[data-speak]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const txt = btn.dataset.speak || '';
          audioPlayer.speakArabic(txt, 'm', audioMap[txt] || null);
        });
      });

      const canvas = container.querySelector<HTMLCanvasElement>('#trace-canvas');
      if (canvas) {
        this.initTracingCanvas(canvas, activeGlyph);
        container.querySelector('#canvas-clear')?.addEventListener('click', () => {
          this.initTracingCanvas(canvas, activeGlyph);
        });
      }
    };

    draw();
  }

  private initTracingCanvas(canvas: HTMLCanvasElement, glyph: string): void {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Опорная строка письма
    ctx.save();
    ctx.strokeStyle = 'rgba(15, 110, 86, 0.25)';
    ctx.setLineDash([8, 6]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(32, h * 0.68);
    ctx.lineTo(w - 32, h * 0.68);
    ctx.stroke();

    // Стрелка направления RTL
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(15, 110, 86, 0.55)';
    ctx.font = '600 13px Manrope, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(t('alpha_rtl_arrow'), w - 36, 26);

    // Полупрозрачный каллиграфический трафарет буквы
    ctx.fillStyle = 'rgba(15, 110, 86, 0.16)';
    ctx.font = '700 126px "Noto Naskh Arabic", "Amiri", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.direction = 'rtl';
    ctx.fillText(glyph, w / 2, h * 0.68);
    ctx.restore();

    let drawing = false;
    const pos = (ev: PointerEvent): { x: number; y: number } => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((ev.clientX - rect.left) * canvas.width) / rect.width,
        y: ((ev.clientY - rect.top) * canvas.height) / rect.height
      };
    };

    canvas.onpointerdown = (ev: PointerEvent) => {
      drawing = true;
      canvas.setPointerCapture(ev.pointerId);
      const p = pos(ev);
      ctx.strokeStyle = '#0f6e56';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    };

    canvas.onpointermove = (ev: PointerEvent) => {
      if (!drawing) return;
      const p = pos(ev);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    };

    const stop = (): void => {
      drawing = false;
    };
    canvas.onpointerup = stop;
    canvas.onpointercancel = stop;
  }
}
