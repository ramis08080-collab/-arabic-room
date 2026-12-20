import './styles/main.css';
import { sb } from './core/supabase';
import { SUPABASE_URL } from './core/config';
import { formatArabic, toArabicDigits } from './core/arabic';
import type { Level, Profile } from './domain/types';

interface AppState {
  loading: boolean;
  dbReady: boolean;
  dbNote: string;
  userEmail: string | null;
  profile: Profile | null;
  levels: Level[];
  authMode: 'signin' | 'signup';
  flash: string | null;
}

const state: AppState = {
  loading: true,
  dbReady: false,
  dbNote: 'Проверка соединения с базой данных…',
  userEmail: null,
  profile: null,
  levels: [],
  authMode: 'signin',
  flash: null
};

function esc(v: unknown): string {
  return String(v ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

const FALLBACK_LEVELS: Level[] = [
  { id: 0, number: 0, code: 'L0', title: 'Уровень 0 · Арабская письменность', title_ar: 'المُسْتَوى التَّمْهيدِيُّ', cefr_hint: 'Pre-A1', description: 'Алфавит, соединения букв, харакаты, сукун, шадда, танвин, чтение слогов и диктанты (17 тем).', status: 'published', sort: 0 },
  { id: 1, number: 1, code: 'L1', title: 'Уровень 1 · Начальный I', title_ar: 'المُسْتَوى الأَوَّلُ', cefr_hint: 'A1.1', description: 'Приветствие, этикет знакомства, именное предложение, род, местоимения и близкий круг.', status: 'published', sort: 1 },
  { id: 2, number: 2, code: 'L2', title: 'Уровень 2 · Начальный II', title_ar: 'المُسْتَوى الثّاني', cefr_hint: 'A1.2', description: 'Настоящее время глагола, распорядок дня, молитва, числа и базовые бытовые сцены.', status: 'draft', sort: 2 },
  { id: 3, number: 3, code: 'L3', title: 'Уровень 3 · Базовый I', title_ar: 'المُسْتَوى الثّالِثُ', cefr_hint: 'A2.1', description: 'Прошедшее и будущее время, множественное число, нравственность и короткие рассказы.', status: 'draft', sort: 3 },
  { id: 4, number: 4, code: 'L4', title: 'Уровень 4 · Базовый II', title_ar: 'المُسْتَوى الرّابِعُ', cefr_hint: 'A2.2', description: 'Повелительное наклонение, كان и إنّ, числительные и связная речь.', status: 'draft', sort: 4 },
  { id: 5, number: 5, code: 'L5', title: 'Уровень 5 · Средний I', title_ar: 'المُسْتَوى الخامِسُ', cefr_hint: 'B1.1', description: 'Породы глагола II–V, масдары, разбор простых аятов и страницы Сиры.', status: 'draft', sort: 5 },
  { id: 6, number: 6, code: 'L6', title: 'Уровень 6 · Средний II', title_ar: 'المُسْتَوى السّادِسُ', cefr_hint: 'B1.2', description: 'Породы VI–X, слабые глаголы, условные конструкции и чтение с частичными огласовками.', status: 'draft', sort: 6 },
  { id: 7, number: 7, code: 'L7', title: 'Уровень 7 · Продвинутый', title_ar: 'المُسْتَوى السّابِعُ', cefr_hint: 'B2', description: 'Полный синтаксический разбор (иъраб), научная терминология и чтение без огласовок.', status: 'draft', sort: 7 },
  { id: 8, number: 8, code: 'L8', title: 'Уровень 8 · Высокий', title_ar: 'المُسْتَوى الثّامِنُ', cefr_hint: 'C1', description: 'Основы стилистики и красноречия, первоисточники, точный перевод и письмо.', status: 'draft', sort: 8 }
];

async function bootstrap(): Promise<void> {
  state.loading = true;
  render();

  const { data: sessionData } = await sb.auth.getSession();
  const user = sessionData.session?.user ?? null;
  state.userEmail = user?.email ?? null;

  // Ленивая загрузка только карты уровней (не выкачивая весь контент уроков!)
  const levelsRes = await sb.from('levels').select('*').order('sort').order('number');
  if (!levelsRes.error && levelsRes.data) {
    state.dbReady = true;
    state.levels = levelsRes.data as Level[];
    state.dbNote = `Подключено к Supabase (${new URL(SUPABASE_URL).host}) · уровней в БД: ${state.levels.length}`;
  } else {
    state.dbReady = false;
    state.levels = FALLBACK_LEVELS;
    state.dbNote =
      'Соединение с новым проектом Supabase установлено — ожидается запуск стартовой SQL-миграции (20261220081524_arabic_room_core_schema.sql).';
  }

  if (user && state.dbReady) {
    const profRes = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
    state.profile = (profRes.data as Profile | null) ?? null;
  } else {
    state.profile = null;
  }

  state.loading = false;
  render();
}

function roleLabel(role?: string): string {
  if (role === 'admin') return 'Администратор';
  if (role === 'teacher') return 'Преподаватель';
  return 'Ученик';
}

function render(): void {
  const root = document.getElementById('app');
  if (!root) return;

  const p = state.profile;
  const levels = state.levels.length ? state.levels : FALLBACK_LEVELS;

  root.innerHTML = `
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand">
          <span class="brand-mark">ض</span>
          <span>Arabic Room</span>
        </div>
        <span class="badge ${state.dbReady ? 'ok' : 'warn'}">
          ${state.dbReady ? '● БД активна' : '● Ожидает миграции'}
        </span>
        ${
          state.userEmail
            ? `<span class="small muted">${esc(p?.full_name || state.userEmail)} · <b>${roleLabel(p?.role)}</b></span>
               <button class="btn outline" data-action="signout">Выйти</button>`
            : ''
        }
      </div>
    </header>

    <main class="container">
      ${state.flash ? `<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${esc(state.flash)}</div>` : ''}

      <section class="hero">
        <div>
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">Образовательная система · Уровни 0–8</span>
          <h1>Последовательное изучение арабского языка</h1>
          <p>От арабского алфавита и правильного чтения с огласовками — до свободного понимания речи, грамматики и чтения классических первоисточников. Учитесь самостоятельно или в группе с преподавателем.</p>
          <div class="skills-bar" style="margin-top:16px">
            <span class="skill-pill" style="background:rgba(255,255,255,.12);border:0;color:#fff">🎧 Аудирование</span>
            <span class="skill-pill" style="background:rgba(255,255,255,.12);border:0;color:#fff">🎙 Говорение</span>
            <span class="skill-pill" style="background:rgba(255,255,255,.12);border:0;color:#fff">📖 Чтение</span>
            <span class="skill-pill" style="background:rgba(255,255,255,.12);border:0;color:#fff">✍️ Письмо</span>
            <span class="skill-pill" style="background:rgba(255,255,255,.12);border:0;color:#fff">📐 Грамматика и словарь</span>
          </div>
        </div>
        <div class="hero-ar ar">${formatArabic('بِسْمِ اللَّهِ نَبْدَأُ طَريقَ العَرَبِيَّةِ')}</div>
      </section>

      <p class="small muted" style="margin:12px 2px 0">${esc(state.dbNote)}</p>

      ${
        !state.userEmail
          ? renderAuthCard()
          : renderWorkspaceCard(p)
      }

      <h2 style="margin:28px 0 6px">Карта уровней программы</h2>
      <p class="muted small" style="margin:0">Самостоятельная система уровней Arabic Room: подготовительный курс письменности (Уровень 0) и 8 основных ступеней.</p>

      <div class="grid">
        ${levels
          .map(
            (lv) => `
          <article class="card">
            <div class="row" style="justify-content:space-between">
              <span class="badge ${lv.status === 'published' ? 'ok' : ''}">
                ${lv.cefr_hint ? esc(lv.cefr_hint) + ' · ' : ''}${lv.status === 'published' ? 'Открыт' : 'В разработке'}
              </span>
              <span class="ar" style="font-size:20px;color:var(--brand)">${toArabicDigits(lv.number)}</span>
            </div>
            <h3>${esc(lv.title)}</h3>
            ${lv.title_ar ? `<div class="ar muted" style="font-size:20px">${esc(lv.title_ar)}</div>` : ''}
            <p class="small muted" style="margin:8px 0 0">${esc(lv.description || '')}</p>
          </article>
        `
          )
          .join('')}
      </div>
    </main>
  `;
}

function renderAuthCard(): string {
  const isUp = state.authMode === 'signup';
  return `
    <section class="card" style="margin-top:18px;max-width:520px">
      <div class="row" style="justify-content:space-between;margin-bottom:8px">
        <h3 style="margin:0">${isUp ? 'Регистрация в Arabic Room' : 'Вход в личный кабинет'}</h3>
        <button class="btn outline" type="button" data-action="toggle-auth" style="min-height:34px;padding:4px 12px;font-size:13px">
          ${isUp ? 'Уже есть аккаунт' : 'Создать аккаунт'}
        </button>
      </div>
      <p class="small muted" style="margin:0 0 14px">
        После входа вы сможете учиться самостоятельно (с Уровня 0 или по результатам вступительного теста) либо присоединиться к группе преподавателя по коду.
      </p>
      <form id="auth-form">
        ${
          isUp
            ? `<div class="field"><label class="small">Имя и фамилия</label><input name="full_name" required minlength="2" placeholder="Например: Ясир Ахмадов" /></div>`
            : ''
        }
        <div class="field"><label class="small">Электронная почта</label><input name="email" type="email" required placeholder="name@example.com" /></div>
        <div class="field"><label class="small">Пароль</label><input name="password" type="password" required minlength="6" placeholder="Не менее 6 символов" /></div>
        <button class="btn" type="submit">${isUp ? 'Зарегистрироваться' : 'Войти'}</button>
      </form>
    </section>
  `;
}

function renderWorkspaceCard(p: Profile | null): string {
  return `
    <section class="card" style="margin-top:18px">
      <div class="row" style="justify-content:space-between">
        <div>
          <span class="badge ok">Режим: ${p?.study_mode === 'group' ? 'В группе с преподавателем' : 'Самостоятельное обучение'}</span>
          <h3 style="margin-top:8px">Добро пожаловать, ${esc(p?.full_name || state.userEmail)}!</h3>
          <p class="small muted" style="margin:0">
            Роль: <b>${roleLabel(p?.role)}</b> · Очки: <b>${p?.xp ?? 0}</b> · Серия дней: <b>${p?.streak ?? 0}</b>
          </p>
        </div>
        <div class="row">
          <form id="join-group-form" class="row">
            <input name="code" placeholder="Код группы" maxlength="12" style="padding:9px 12px;border-radius:10px;border:1px solid var(--border);width:140px;text-transform:uppercase" />
            <button class="btn outline" type="submit">Вступить в группу</button>
          </form>
          ${
            p && p.role !== 'admin'
              ? `<button class="btn gold" type="button" data-action="claim-admin">Стать первым Администратором</button>`
              : ''
          }
        </div>
      </div>
    </section>
  `;
}

document.addEventListener('click', async (ev) => {
  const btn = (ev.target as HTMLElement).closest<HTMLElement>('[data-action]');
  if (!btn) return;
  const act = btn.dataset.action;

  if (act === 'toggle-auth') {
    state.authMode = state.authMode === 'signin' ? 'signup' : 'signin';
    state.flash = null;
    render();
  } else if (act === 'signout') {
    await sb.auth.signOut();
    state.userEmail = null;
    state.profile = null;
    state.flash = 'Вы вышли из аккаунта.';
    render();
  } else if (act === 'claim-admin') {
    const { error } = await sb.rpc('claim_initial_admin');
    state.flash = error
      ? `Не удалось назначить администратора: ${error.message}`
      : 'Роль Администратора успешно назначена вашему аккаунту!';
    await bootstrap();
  }
});

document.addEventListener('submit', async (ev) => {
  const form = ev.target as HTMLFormElement;
  if (form.id === 'auth-form') {
    ev.preventDefault();
    const fd = new FormData(form);
    const email = String(fd.get('email') || '').trim();
    const password = String(fd.get('password') || '');
    const fullName = String(fd.get('full_name') || '').trim();

    if (state.authMode === 'signup') {
      const { error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } }
      });
      state.flash = error
        ? `Ошибка регистрации: ${error.message}`
        : 'Аккаунт создан! Если в Supabase включено подтверждение почты — проверьте письмо, иначе вы уже вошли.';
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      state.flash = error ? `Ошибка входа: ${error.message}` : null;
    }
    await bootstrap();
  } else if (form.id === 'join-group-form') {
    ev.preventDefault();
    const fd = new FormData(form);
    const code = String(fd.get('code') || '').trim();
    if (!code) return;
    const { error } = await sb.rpc('join_group', { p_code: code });
    state.flash = error ? `Ошибка: ${error.message}` : 'Вы успешно присоединились к учебной группе!';
    await bootstrap();
  }
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

bootstrap();
