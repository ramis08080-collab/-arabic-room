import{a as U,s as y,e as m}from"./SettingsManager-20_r2ufl.js";import{f as Q,D as X}from"./liveApi-CkxSSvzJ.js";const r=document.getElementById("remote-root");let A=null,J=X,M="",q=null,w=null,o="all",g="both",x=(()=>{try{return localStorage.getItem("ar_remote_sound")!=="0"}catch{return!0}})(),$=!0,L=!1,u=null,H=!0,D={m:"teacher",f:"teacher"},E=[];const W=new Set,k=new Set;let B=!1;const b={f:0,m:0};let v={m:[],f:[]},V=new Set,G=!1,f=null,h=null;function R(){if(x)try{const a=window.AudioContext||window.webkitAudioContext;h=h||new a,h.state==="suspended"&&h.resume(),[[880,0],[1175,.12]].forEach(([t,n])=>{if(!h)return;const l=h.createOscillator(),e=h.createGain(),s=h.currentTime+n;l.type="sine",l.frequency.value=t,e.gain.setValueAtTime(1e-4,s),e.gain.exponentialRampToValueAtTime(.14,s+.015),e.gain.exponentialRampToValueAtTime(1e-4,s+.15),l.connect(e).connect(h.destination),l.start(s),l.stop(s+.17)})}catch{}}async function j(){try{$&&"wakeLock"in navigator&&document.visibilityState==="visible"?w||(w=await navigator.wakeLock.request("screen"),w.addEventListener("release",()=>{w=null})):!$&&w&&(await w.release(),w=null)}catch{}}async function Y(){const{data:a}=await y.auth.refreshSession(),t=a.session?.access_token;if(t)return M=t,!0;const n=await y.auth.getSession();return n.data.session?.access_token?(M=n.data.session.access_token,!0):!1}async function d(a,t,n=!1){const l=await fetch(`${J}${a}`,{method:t?"POST":"GET",headers:{authorization:`Bearer ${M}`,...t?{"content-type":"application/json"}:{}},body:t?JSON.stringify(t):void 0});if(l.status===401&&!n&&await Y())return d(a,t,!0);const e=await l.json().catch(()=>({}));if(!l.ok){const s=new Error(String(e.error||l.statusText||`HTTP ${l.status}`));throw s.status=l.status,s}return e}function Z(a){try{return new Date(a).toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"})}catch{return""}}function T(){r&&(q&&(window.clearInterval(q),q=null),r.innerHTML=`
    <div style="min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:24px 16px;background:var(--bg)">
      <section class="card" style="width:min(400px,100%);padding:24px 20px">
        <div style="text-align:center;margin-bottom:18px">
          <div class="auth-gate-emblem" style="margin:0 auto 10px">ض</div>
          <h1 style="margin:0 0 4px;font-size:22px">Пульт эфира</h1>
          <p class="small muted" style="margin:0">Вход для преподавателя Arabic Room</p>
        </div>
        ${A?`<div class="chat-error-bar" style="border-radius:10px;margin-bottom:12px">${m(A)}</div>`:""}
        <button class="btn-google" type="button" id="rm-google-btn" style="margin-bottom:12px">
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          <span>Войти через Google</span>
        </button>
        <div class="auth-divider"><span>или по email</span></div>
        <form id="rm-login-form">
          <div class="field">
            <label class="small">Email</label>
            <input name="email" type="email" required autocomplete="email" placeholder="name@example.com" style="font-size:16px" />
          </div>
          <div class="field">
            <label class="small">Пароль</label>
            <input name="password" type="password" required minlength="6" autocomplete="current-password" placeholder="••••••••" style="font-size:16px" />
          </div>
          <button type="submit" class="btn" style="width:100%">Войти в пульт</button>
        </form>
      </section>
    </div>
  `,r.querySelector("#rm-google-btn")?.addEventListener("click",async()=>{const a=`${window.location.origin}${window.location.pathname}`,{error:t}=await y.auth.signInWithOAuth({provider:"google",options:{redirectTo:a,queryParams:{prompt:"select_account"}}});t&&(A=t.message,T())}),r.querySelector("#rm-login-form")?.addEventListener("submit",async a=>{a.preventDefault();const t=a.currentTarget,n=new FormData(t),l=String(n.get("email")||"").trim(),e=String(n.get("password")||""),s=t.querySelector('button[type="submit"]');s&&(s.disabled=!0);const{error:i}=await y.auth.signInWithPassword({email:l,password:e});if(i){A=i.message,T();return}A=null,await K()}))}function tt(a){r&&(r.innerHTML=`
    <div style="min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:24px 16px;background:var(--bg)">
      <section class="card" style="width:min(420px,100%);text-align:center;padding:24px">
        <div style="font-size:36px;margin-bottom:8px">🔒</div>
        <h2 style="margin:0 0 8px">Только для преподавателя</h2>
        <p class="small muted" style="margin:0 0 16px">Вы вошли как ${m(a)}. Пульт эфира доступен только преподавателям и администратору.</p>
        <div class="row" style="justify-content:center;gap:8px">
          <a href="./" class="btn sm">На главную</a>
          <button type="button" class="btn outline sm" id="rm-logout-btn">Сменить аккаунт</button>
        </div>
      </section>
    </div>
  `,r.querySelector("#rm-logout-btn")?.addEventListener("click",async()=>{await y.auth.signOut(),T()}))}function et(){r&&(r.innerHTML=`
    <div class="rm-shell">
      <header class="rm-head">
        <div class="rm-row">
          <span style="font-size:15px;font-weight:800">🎥 Пульт эфира</span>
          <div style="display:flex;align-items:center;gap:6px">
            <button type="button" class="rm-pill ok" id="rm-wake">☀️ Не гаснет</button>
            <button type="button" class="rm-pill" id="rm-sound">${x?"🔔 Вкл":"🔕 Выкл"}</button>
            <button type="button" class="rm-pill" id="rm-signout" title="Выйти">Выйти</button>
          </div>
        </div>
        <div class="rm-status" id="rm-status-bar">
          <span id="rm-live-state">Подключение…</span>
          <span class="muted" id="rm-counts">Ж: 0 · М: 0</span>
        </div>
        <div class="rm-tabs" id="rm-tabs">
          <button type="button" class="rm-tab" data-tab="all">Все</button>
          <button type="button" class="rm-tab" data-tab="f">Жен <span class="rm-bdg" id="rm-bdg-f" hidden>0</span></button>
          <button type="button" class="rm-tab" data-tab="m">Муж <span class="rm-bdg" id="rm-bdg-m" hidden>0</span></button>
          <button type="button" class="rm-tab" data-tab="hands">✋ <span id="rm-bdg-h">0</span></button>
        </div>
      </header>

      <div id="rm-err" class="rm-err" hidden></div>

      <div class="rm-modebar" id="rm-modebar" hidden>
        <select id="rm-mode-sel">
          <option value="teacher">🔒 Сообщения учеников вижу только я</option>
          <option value="class">👥 Ученики видят сообщения друг друга</option>
          <option value="closed">🚫 Чат закрыт — писать нельзя</option>
        </select>
      </div>

      <main class="rm-feed" id="rm-feed"></main>

      <footer class="rm-foot" id="rm-foot">
        <div class="rm-replybar" id="rm-replybar" hidden>
          <span id="rm-reply-text" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></span>
          <button type="button" class="rm-btn-sm" id="rm-reply-cancel">✕</button>
        </div>
        <div class="rm-targets" id="rm-targets">
          <span class="muted">Кому:</span>
          <button type="button" class="rm-to" data-to="both">Обоим</button>
          <button type="button" class="rm-to" data-to="f">Женский</button>
          <button type="button" class="rm-to" data-to="m">Мужской</button>
        </div>
        <form class="rm-inputrow" id="rm-form">
          <input id="rm-input" type="text" maxlength="500" autocomplete="off" placeholder="Объявление обоим классам…" />
          <button type="submit" class="rm-send">➤</button>
        </form>
      </footer>
    </div>
  `,r.querySelector("#rm-wake")?.addEventListener("click",()=>{$=!$,j();const a=r.querySelector("#rm-wake");a&&(a.textContent=$?"☀️ Не гаснет":"🌙 Обычный",a.classList.toggle("ok",$))}),r.querySelector("#rm-sound")?.addEventListener("click",()=>{x=!x;try{localStorage.setItem("ar_remote_sound",x?"1":"0")}catch{}const a=r.querySelector("#rm-sound");a&&(a.textContent=x?"🔔 Вкл":"🔕 Выкл"),x&&R()}),r.querySelector("#rm-signout")?.addEventListener("click",async()=>{confirm("Выйти из аккаунта на этом телефоне?")&&(await y.auth.signOut(),T())}),r.querySelectorAll("#rm-tabs .rm-tab").forEach(a=>{a.addEventListener("click",()=>{o=a.dataset.tab||"all",o==="f"?(b.f=0,g="f",E.forEach(t=>{t.cls==="f"&&k.delete(t.id)})):o==="m"?(b.m=0,g="m",E.forEach(t=>{t.cls==="m"&&k.delete(t.id)})):o==="all"&&(b.f=0,b.m=0,g="both",k.clear()),O(!0)})}),r.querySelectorAll("#rm-targets .rm-to").forEach(a=>{a.addEventListener("click",()=>{g=a.dataset.to||"both",S()})}),r.querySelector("#rm-reply-cancel")?.addEventListener("click",()=>{f=null,S()}),r.querySelector("#rm-mode-sel")?.addEventListener("change",async a=>{if(o!=="f"&&o!=="m")return;const t=a.currentTarget.value;try{const n=await d("/api/live/chat/mode",{cls:o,mode:t});n.mode&&(D=n.mode),u=null}catch(n){u=n.message}O(!1)}),r.querySelector("#rm-form")?.addEventListener("submit",async a=>{a.preventDefault();const t=r.querySelector("#rm-input"),n=(t?.value||"").trim();if(n)try{f?(await d("/api/live/chat/reply",{id:f.id,text:n,all:f.all}),f=null):await d("/api/live/chat/announce",{cls:g,text:n}),t&&(t.value=""),u=null,await C(!0)}catch(l){u=l.message,S()}}),r.querySelector("#rm-feed")?.addEventListener("click",async a=>{const t=a.target.closest("button[data-act]");if(!t)return;const n=t.dataset.act;if(n==="reply-priv"||n==="reply-all"){const l=Number(t.dataset.id),e=E.find(s=>s.id===l);if(!e)return;f={id:e.id,cls:e.cls,name:e.from.name,all:n==="reply-all"},k.delete(e.id),S(),r.querySelector("#rm-input")?.focus();return}t.disabled=!0;try{if(n==="del-msg"){if(!confirm("Удалить сообщение у всех?")){t.disabled=!1;return}await d("/api/live/chat/delete",{id:Number(t.dataset.id)})}else n==="mic-on"||n==="mic-off"?await d("/api/live/mic",{cls:t.dataset.cls,identity:t.dataset.id,allow:n==="mic-on"}):n==="lower-hand"?await d("/api/live/lower-hand",{cls:t.dataset.cls,identity:t.dataset.id}):n==="lower-all"?await Promise.all([d("/api/live/lower-all",{cls:"f"}).catch(()=>null),d("/api/live/lower-all",{cls:"m"}).catch(()=>null)]):n==="mute-all"&&await d("/api/live/mute-all",{});u=null,await C(!1)}catch(l){u=l.message,t.disabled=!1,S()}}))}function S(){if(!r)return;const a=r.querySelector("#rm-err");a&&(a.hidden=!u,a.textContent=u||"");const t=r.querySelector("#rm-live-state");t&&(t.innerHTML=L?'<span style="color:var(--ok,#10b981);font-weight:700">● Эфир идёт на ПК</span>':'<span class="muted">○ Эфир сейчас не запущен</span>');const n=r.querySelector("#rm-counts");n&&(n.textContent=H?`Ж: ${v.f.length} · М: ${v.m.length}`:"только чат"),r.querySelectorAll("#rm-tabs .rm-tab").forEach(c=>{c.classList.toggle("active",c.dataset.tab===o)});const l=r.querySelector("#rm-bdg-f");l&&(l.hidden=b.f===0,l.textContent=String(b.f));const e=r.querySelector("#rm-bdg-m");e&&(e.hidden=b.m===0,e.textContent=String(b.m));const s=v.f.filter(c=>c.hand>0).length+v.m.filter(c=>c.hand>0).length,i=r.querySelector("#rm-bdg-h");i&&(i.textContent=String(s));const p=r.querySelector("#rm-modebar"),P=r.querySelector("#rm-mode-sel");if(p&&P){const c=L&&(o==="f"||o==="m");p.hidden=!c,c&&(P.value=D[o]||"teacher")}const F=r.querySelector("#rm-foot"),_=r.querySelector("#rm-replybar"),N=r.querySelector("#rm-reply-text"),z=r.querySelector("#rm-targets"),I=r.querySelector("#rm-input");F&&(F.hidden=o==="hands"),_&&N&&z&&I&&(f?(_.hidden=!1,z.hidden=!0,N.textContent=`${f.all?"📢 Ответ классу":"🔒 Личный ответ"} → ${f.name}`,I.placeholder=f.all?"Ответ увидит весь класс…":"Личный ответ (увидит только ученик)…"):(_.hidden=!0,z.hidden=!1,r.querySelectorAll("#rm-targets .rm-to").forEach(c=>{c.classList.toggle("active",c.dataset.to===g)}),I.placeholder=g==="both"?"Объявление обоим классам…":g==="f"?"Объявление Женскому классу…":"Объявление Мужскому классу…"))}function O(a){if(S(),!r)return;const t=r.querySelector("#rm-feed");if(!t)return;if(o==="hands"){if(!H){t.innerHTML='<div class="rm-empty">Список поднятых рук появится после обновления сервера <code>live.darulmaarif.ru</code> (эндпоинт <code>/api/live/people</code>).<br><br><button type="button" class="rm-btn-sm bad" data-act="mute-all">🔇 Выкл. микрофоны всем</button></div>';return}const e=[...v.f.map(i=>({...i,cls:"f"})),...v.m.map(i=>({...i,cls:"m"}))].sort((i,p)=>(p.hand>0?1:0)-(i.hand>0?1:0)||(i.hand||9e15)-(p.hand||9e15)||(p.speak?1:0)-(i.speak?1:0)||i.name.localeCompare(p.name,"ru")),s=e.filter(i=>i.hand>0).length;t.innerHTML=`
      <div class="rm-row" style="margin-bottom:2px">
        <span class="small muted" style="font-weight:700">В классе: ${e.length} · ✋ Рук: ${s}</span>
        <div style="display:flex;gap:6px">
          ${s>0?'<button type="button" class="rm-btn-sm" data-act="lower-all">↓ Опустить все</button>':""}
          <button type="button" class="rm-btn-sm bad" data-act="mute-all">🔇 Выкл. всем</button>
        </div>
      </div>
      ${e.length===0?`<div class="rm-empty">${L?"Ученики ещё подключаются…":"Когда вы начнёте эфир на компьютере, здесь появятся поднятые руки и список учеников."}</div>`:e.map(i=>`
              <div class="rm-person ${i.hand>0?"hand":""}">
                <div style="min-width:0">
                  <div style="display:flex;align-items:center;gap:6px">
                    <span class="rm-cls ${i.cls}">${i.cls==="f"?"Ж":"М"}</span>
                    <b style="font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${m(i.name)}</b>
                    ${i.hand>0?"<span>✋</span>":""}
                    ${i.mic?"<span>🎤</span>":""}
                  </div>
                  <div class="small muted" style="margin-top:2px">
                    ${i.speak?"Микрофон разрешён":i.hand>0?"Поднял(а) руку — ждёт слова":"Слушает"}
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
                  <button type="button" class="rm-btn-sm ${i.speak?"bad":"ok"}" data-act="${i.speak?"mic-off":"mic-on"}" data-cls="${i.cls}" data-id="${m(i.identity)}">
                    ${i.speak?"Забрать 🎤":"Дать 🎤"}
                  </button>
                  ${i.hand>0?`<button type="button" class="rm-btn-sm" title="Опустить руку" data-act="lower-hand" data-cls="${i.cls}" data-id="${m(i.identity)}">↓</button>`:""}
                </div>
              </div>
            `).join("")}
    `;return}const n=t.scrollHeight-t.scrollTop-t.clientHeight<80,l=(o==="all"?E:E.filter(e=>e.cls===o)).sort((e,s)=>e.id-s.id);if(l.length===0){t.innerHTML=`<div class="rm-empty">${L?"Сообщений пока нет.":"Эфир ещё не запущен на компьютере. Как только начнёте урок, сообщения появятся здесь автоматически."}</div>`;return}t.innerHTML=l.map(e=>{const s=e.from.role==="teacher",i=k.has(e.id),p=s?e.vis==="private"?`лично: ${e.toName||""}`:"всему классу":e.vis==="teacher"?"видите только вы":"видит весь класс";return`
        <article class="rm-msg ${s?"teacher":""} ${i?"fresh":""}">
          <div class="rm-mhead">
            <div style="display:flex;align-items:center;gap:6px;min-width:0;flex-wrap:wrap">
              <span class="rm-cls ${e.cls}">${e.cls==="f"?"Ж":"М"}</span>
              <b style="color:${s?"var(--brand,#0f7a5e)":"var(--ink)"}">${m(s?"Преподаватель":e.from.name)}</b>
              <span class="muted">· ${m(p)}</span>
            </div>
            <span class="muted" style="flex-shrink:0">${m(Z(e.ts))}</span>
          </div>
          ${e.re?`<div class="rm-quote">${m(e.re.name)}: ${m(e.re.text)}</div>`:""}
          <div class="rm-text">${m(e.text)}</div>
          <div class="rm-acts">
            ${s?"":`<button type="button" data-act="reply-priv" data-id="${e.id}">🔒 Лично</button>
                   <button type="button" data-act="reply-all" data-id="${e.id}">📢 В класс</button>`}
            <button type="button" class="del" data-act="del-msg" data-id="${e.id}">Удалить</button>
          </div>
        </article>
      `}).join(""),(a||n)&&(t.scrollTop=t.scrollHeight)}async function C(a=!1){try{const[t,n]=await Promise.all([d("/api/live/chat"),d("/api/live/people").catch(s=>{if(s.status===404)return H=!1,null;throw s})]);if(n){H=!0,L=!!n.active,v={m:n.m||[],f:n.f||[]};const s=new Set;for(const i of[...v.f,...v.m])i.hand>0&&s.add(i.identity);G&&[...s].some(i=>!V.has(i))&&R(),V=s,G=!0}else L=!!t.mode;t.mode&&(D=t.mode);const l=Array.isArray(t.msgs)?t.msgs:[];let e=!1;for(const s of l)W.has(s.id)||(W.add(s.id),B&&s.from.role==="student"&&(e=!0,k.add(s.id),o!=="all"&&o!==s.cls&&b[s.cls]++));B||(B=!0),E=l,e&&R(),u=null}catch(t){u=`Нет связи с видеоклассом: ${t.message}`}O(a)}async function K(){U.init();const{data:a}=await y.auth.getSession(),t=a.session;if(!t?.user){T();return}M=t.access_token;const{data:n}=await y.from("profiles").select("*").eq("id",t.user.id).maybeSingle(),l=n??null;if(U.syncFromProfile(l),!l||l.role!=="teacher"&&l.role!=="admin"){tt(l?.full_name||t.user.email||"ученик");return}J=await Q(),et(),j(),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&(j(),C(!1))}),y.auth.onAuthStateChange((e,s)=>{s?.access_token&&(M=s.access_token),e==="SIGNED_OUT"&&T()}),await C(!0),q&&window.clearInterval(q),q=window.setInterval(()=>{document.visibilityState==="visible"&&C(!1)},1800)}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});K();
