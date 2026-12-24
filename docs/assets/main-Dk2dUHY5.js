import{g as Ys,s as _,i as ge,f as be,a as P,e as t,I as oe,h as q,j as At,k as Xs,l as Ut,m as Tt,p as Mt,n as $s,r as Zs,q as ea,t as Gt,v as Vt,w as ta,x as sa,y as aa,z as ia,A as na,B as la,C as ra,c as it,D as oa,E as Kt,F as ws,G as Ct,H as xs,J as da,K as ca,o as ks,b as ua,L as pa,u as Ss,d as Ls,M as ma,N as Qt}from"./ChatOverlay-BY-tjwzy.js";class ha{current=null;currentObjectUrl=null;stopTimer=null;sequenceToken=0;studioRate=1;fallbackTtsRate=.9;revokeCurrentUrl(){this.currentObjectUrl&&(URL.revokeObjectURL(this.currentObjectUrl),this.currentObjectUrl=null)}stop(){this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.current&&(this.current.pause(),this.current=null),this.revokeCurrentUrl(),"speechSynthesis"in window&&window.speechSynthesis.cancel()}async speakArabic(e,s="m",a,d=!0){this.stop();const n=this.sequenceToken;return this.playSingleInternal(e,s,a,n,d)}async playSingleInternal(e,s,a,d,n=!0){if(d===this.sequenceToken){if(a){let l=a,r=null;try{const c=await Ys(a);if(d!==this.sequenceToken)return;c&&(r=URL.createObjectURL(c),l=r)}catch{}return new Promise(c=>{this.revokeCurrentUrl(),this.currentObjectUrl=r;const p=new Audio(l);p.playbackRate=this.studioRate,this.current=p;const m=()=>{r&&this.currentObjectUrl===r&&this.revokeCurrentUrl()};p.onended=()=>{m(),c()},p.onerror=()=>{m(),n?this.speakWithBrowserTts(e,s).then(c):c()},p.play().catch(()=>{m(),n?this.speakWithBrowserTts(e,s).then(c):c()})})}if(n)return this.speakWithBrowserTts(e,s)}}speakWithBrowserTts(e,s){return!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(a=>{window.speechSynthesis.cancel();const d=e.replace(/___/g," ").trim(),n=new SpeechSynthesisUtterance(d);n.lang="ar-SA",n.rate=this.fallbackTtsRate,n.pitch=s==="f"?1.08:.98;const r=window.speechSynthesis.getVoices().filter(c=>c.lang.toLowerCase().startsWith("ar"));r.length>0&&(n.voice=r[0]),n.onend=()=>a(),n.onerror=()=>a(),window.speechSynthesis.speak(n)})}async playDialogSequence(e,s){this.stop();const a=this.sequenceToken;for(const d of e){if(a!==this.sequenceToken||(s(d.id),await this.playSingleInternal(d.ar_vocalized,d.voice,d.audio_url,a,!0),a!==this.sequenceToken))break;await new Promise(n=>window.setTimeout(n,300))}a===this.sequenceToken&&s(null)}}const ee=new ha,ga=/[\u064B-\u065F\u0670\u0640]/g,va=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function Es(i){return(i||"").replace(ga,"")}function ie(i,e="full"){return i?e==="plain"?Es(i):e==="endings"?i.replace(va,""):i:""}function Te(i){return Es(i).replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function qs(i){return String(i).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}class Is{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=s=>{s.data&&s.data.size>0&&this.chunks.push(s.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,s)=>{const a=this.mediaRecorder;if(!a){s(new Error("Запись не была запущена"));return}a.onstop=async()=>{const d=a.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const n=new Blob(this.chunks,{type:d}),l=await ba(n,24e3),r=URL.createObjectURL(l.blob);e({blob:l.blob,url:r,durationSec:l.durationSec})}catch(n){s(n)}},a.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function ba(i,e){const s=await i.arrayBuffer(),a=window.AudioContext||window.webkitAudioContext,d=new a;try{const n=await d.decodeAudioData(s.slice(0)),l=n.getChannelData(0),r=n.numberOfChannels>1?n.getChannelData(1):null,c=new Float32Array(n.length);for(let T=0;T<n.length;T++)c[T]=r?(l[T]+r[T])*.5:l[T];const p=n.sampleRate/e,m=Math.max(1,Math.round(c.length/p)),o=new Float32Array(m);for(let T=0;T<m;T++){const x=Math.min(c.length-1,Math.floor(T*p));o[T]=c[x]}const g=.012,u=Math.round(e*.08);let h=0,b=o.length-1;for(;h<b&&Math.abs(o[h])<g;)h++;for(;b>h&&Math.abs(o[b])<g;)b--;h=Math.max(0,h-u),b=Math.min(o.length-1,b+u);const y=b>h+400?o.subarray(h,b+1):o;let f=0;for(let T=0;T<y.length;T++){const x=Math.abs(y[T]);x>f&&(f=x)}const L=f>.02?Math.min(3.2,.89/f):1,S=fa(y,e,L);return{blob:new Blob([S],{type:"audio/wav"}),durationSec:Number((y.length/e).toFixed(2))}}finally{await d.close().catch(()=>{})}}function fa(i,e,s){const a=i.length*2,d=new ArrayBuffer(44+a),n=new DataView(d),l=(c,p)=>{for(let m=0;m<p.length;m++)n.setUint8(c+m,p.charCodeAt(m))};l(0,"RIFF"),n.setUint32(4,36+a,!0),l(8,"WAVE"),l(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,e,!0),n.setUint32(28,e*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),l(36,"data"),n.setUint32(40,a,!0);let r=44;for(let c=0;c<i.length;c++){const p=Math.max(-1,Math.min(1,i[c]*s));n.setInt16(r,p<0?p*32768:p*32767,!0),r+=2}return d}const ya=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],Jt={3:8,5:12,7:15,10:20},Je=20,_a={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function $a(i,e){const s=Math.abs(i)%10,a=Math.abs(i)%100;return s===1&&a!==11?e[0]:s>=2&&s<=4&&(a<10||a>=20)?e[1]:e[2]}function Rt(i="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:i})}catch{return new Date().toISOString().slice(0,10)}}const As="arabic_room_fav_words_v1";function jt(){try{const i=localStorage.getItem(As);return i?new Set(JSON.parse(i)):new Set}catch{return new Set}}function Ts(i){try{localStorage.setItem(As,JSON.stringify([...i]))}catch{}}async function Ms(i,e,s){const a=!s,d=jt();return a?d.add(e):d.delete(e),Ts(d),i&&(a?await _.from("favorite_words").upsert({student_id:i,word_id:e}):await _.from("favorite_words").delete().eq("student_id",i).eq("word_id",e)),a}async function Yt(i,e="Europe/Moscow",s=null){const a=Rt(e),d=P.prefs.lang,[n,l,r,c,p,m,o]=await Promise.all([_.from("words").select("*").eq("status","published").order("id"),_.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),_.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),_.from("chapters").select("id, module_id").eq("status","published"),_.from("modules").select("id, level_id").eq("status","published"),_.from("levels").select("id").eq("status","published"),d!=="ru"?_.from("translations").select("entity_id, field, text").eq("entity_type","word").eq("lang",d).eq("status","published").limit(2e3):Promise.resolve({data:null})]);if(n.error)throw n.error;const g=new Map;for(const D of o.data??[])D.text&&(D.field==="text"||D.field==="ru")&&g.set(D.entity_id,D.text);const u=new Map((n.data??[]).map(D=>[D.id,g.has(String(D.id))?{...D,ru:g.get(String(D.id))}:D])),h=new Set((m.data??[]).map(D=>D.id)),b=new Set((p.data??[]).filter(D=>h.has(D.level_id)).map(D=>D.id)),y=new Set((c.data??[]).filter(D=>b.has(D.module_id)).map(D=>D.id)),f=(r.data??[]).filter(D=>y.has(D.chapter_id)),L=new Set(f.map(D=>D.id)),S=[],T=new Set,x=new Map;f.forEach((D,I)=>x.set(D.id,I));const M=(l.data??[]).filter(D=>L.has(D.lesson_id)).sort((D,I)=>(x.get(D.lesson_id)??9999)-(x.get(I.lesson_id)??9999)||D.sort-I.sort);for(const D of M){const I=u.get(D.word_id);I&&!T.has(I.id)&&(T.add(I.id),S.push(I))}const j=S.length,z=Nt();if(!i){const D=new Map;for(const J of z)D.set(J,{student_id:"guest",word_id:J,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:a,next_review:null,last_rating:2,learned_at:a,updated_at:a});return{words:s?S.filter(J=>s.has(J.id)||z.has(J.id)):S,totalProgramWords:j,progressMap:D,favorites:jt(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}const[G,H,A,$,w]=await Promise.all([_.from("word_progress").select("*").eq("student_id",i),_.from("favorite_words").select("word_id").eq("student_id",i),_.from("daily_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),_.from("training_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),_.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",i).order("reviewed_at",{ascending:!1}).limit(40)]),k=new Map((G.data??[]).map(D=>[D.word_id,D])),R=new Set((H.data??[]).map(D=>D.word_id));return Ts(R),{words:s?S.filter(D=>{if(s.has(D.id))return!0;const I=k.get(D.id);return!!(I&&(I.stage>0||I.known))}):S,totalProgramWords:j,progressMap:k,favorites:R,todayStr:a,todayLog:A.data??null,todayTraining:$.data??null,history:w.data??[]}}function Xt(i){return!!(i&&(i.stage>0||i.known))}function nt(i){return!!(i&&(i.stage>=3||i.known))}function wa(i){return!!(i&&i.stage>=3)}function wt(i){return!!(i&&i.stage>0&&(i.mistakes>=2||i.lapses>=1))}function ze(i,e,s,a=999){return i.filter(d=>{const n=e.get(d.id);return!!(n&&n.stage>0&&n.next_review&&n.next_review<=s)}).sort((d,n)=>{const l=e.get(d.id),r=e.get(n.id),c=(l.next_review||"").localeCompare(r.next_review||"");return c!==0?c:(r.mistakes||0)-(l.mistakes||0)}).slice(0,a)}function Ye(i,e,s,a=[]){const d=new Set(a),n=new Set;for(const r of i)Xt(e.get(r.id))&&n.add(`${r.ar_plain}|${r.ru}`);const l=[];for(const r of i){if(l.length>=s)break;if(d.has(r.id)||Xt(e.get(r.id)))continue;const c=`${r.ar_plain}|${r.ru}`;n.has(c)||(n.add(c),l.push(r))}return l}function gt(i,e){return Ye(i,e,99999).length}function Zt(i,e){return e>Je?Math.max(3,Math.ceil(i/2)):i}function xt(i,e){const s=[];return i.length>0&&s.push("intro","speak","practice"),e.length>0&&s.push("review"),i.length>0&&s.push("final"),s}function es(i){const{words:e,progressMap:s,todayStr:a,todayLog:d}=i,n=new Set(d?.review_ids??[]),l=[],r=new Set,c=m=>{l.length>=10||r.has(m.id)||(r.add(m.id),l.push(m))},p=!!d?.completed_at;for(const m of e){const o=s.get(m.id);if(!o||o.stage<=0||o.first_seen!==a)continue;const g=o.learned_at?Date.now()-Date.parse(o.learned_at):0;(p||g>=4*3600*1e3)&&c(m)}for(const m of ze(e,s,a,30))n.has(m.id)||c(m);for(const m of e)wt(s.get(m.id))&&c(m);for(const m of e)i.favorites.has(m.id)&&(s.get(m.id)?.stage??0)>0&&c(m);return l}async function xa(i){if(!ge()){await be({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}});return}try{const{error:e}=await _.rpc("set_daily_goal",{g:i});if(e)throw e}catch{await be({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}})}}async function ka(i,e){const{data:s,error:a}=await _.rpc("start_day",{p_new:i,p_review:e});if(a)throw a;return s}async function Sa(i){const{data:e,error:s}=await _.rpc("day_step",{p_step:i});if(s)throw s;return e}async function La(i){if(!ge()){await be({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}});return}try{const{error:e}=await _.rpc("mark_word_known",{p_word_id:i});if(e)throw e}catch{await be({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}})}}async function vt(i){if(i.length){if(!ge()){await be({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}});return}try{const{error:e}=await _.rpc("record_words",{items:i});if(e)throw e}catch{await be({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}})}}}async function Ea(i){if(!ge())return await be({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i};try{const{data:e,error:s}=await _.rpc("complete_day",{p_accuracy:i});if(s)throw s;return e}catch{return await be({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i}}}async function qa(i,e){if(!ge())return await be({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e};try{const{data:s,error:a}=await _.rpc("complete_training",{p_words:i,p_accuracy:e});if(a)throw a;return s}catch{return await be({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e}}}function Le(i){const e=[...i];for(let s=e.length-1;s>0;s--){const a=Math.floor(Math.random()*(s+1));[e[s],e[a]]=[e[a],e[s]]}return e}function Ia(i,e,s){const a=s==="ar"?i.ar_vocalized:i.ru,d=Le(e.filter(r=>r.id!==i.id).map(r=>s==="ar"?r.ar_vocalized:r.ru).filter(r=>r&&r!==a)),n=[];for(const r of d)if(n.includes(r)||n.push(r),n.length>=3)break;const l=Le([a,...n]);return{options:l,correctIdx:l.indexOf(a)}}function Oe(i,e,s){const a=i==="listen"&&!e.audio_url?"ar2ru":i,{options:d,correctIdx:n}=Ia(e,s,a==="ru2ar"?"ar":"ru");return{kind:a,word:e,options:d,correctIdx:n}}class Aa{recorder=new Is;clip=null;openDailyNorm(e){this.close();const s=this.createBackdrop(),a=new Map(e.allWords.map(b=>[b.id,b]));let d={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},n=d.accuracy??null;const l=b=>b.map(y=>a.get(y)).filter(y=>!!y),r=()=>{const b=xt(d.new_ids,d.review_ids),y=b.find(S=>!d.steps[S]);if(!y){h();return}const f=b.indexOf(y)+1,L=b.length;if(y==="intro")g("intro",f,L);else if(y==="speak")g("speak",f,L);else if(y==="practice"){const S=l(d.new_ids),T=Le(S).map((N,M)=>Oe(M%2===0?"listen":"ar2ru",N,e.allWords)),x=Le(S).map(N=>Oe("ru2ar",N,e.allWords));T.length>1&&x[0]?.word.id===T[T.length-1]?.word.id&&x.push(x.shift()),u("practice",[...T,...x],f,L,!1)}else if(y==="review"){const S=l(d.review_ids),T=["ar2ru","ru2ar","listen"],x=Le(S).map((N,M)=>Oe(T[M%3],N,e.allWords));u("review",x,f,L,!0)}else{const S=l(d.new_ids),T=Le(S).map(x=>Oe("ru2ar",x,e.allWords));u("final",T,f,L,!1)}},c=async b=>{e.extraMode?d.steps[b]=!0:d=await Sa(b)},p=(b,y,f)=>`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${Math.round((b-1)/Math.max(1,y)*100)}%"></i></div>
          <span class="small muted" style="font-weight:700">${b}/${y} · ${t(f)}</span>
        </div>
      `,m=b=>q(P.prefs.lang,b),o=b=>m(b==="intro"?"srs_step_intro":b==="speak"?"srs_step_speak":b==="practice"?"srs_step_practice":b==="review"?"srs_step_review":"srs_step_final"),g=(b,y,f)=>{let L=0;const S=()=>{const T=l(d.new_ids);if(L>=T.length){c(b).then(r);return}const x=T[L];this.clearClip(),s.innerHTML=`
          <div class="card srs-modal">
            ${p(y,f,o(b))}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${t(m(b==="intro"?"quiz_new_word":"quiz_pron_word"))} ${L+1} / ${T.length}
            </div>

            <div class="ar srs-big-word">${t(ie(x.ar_vocalized,e.harakatMode))}</div>
            ${x.transcription?`<div class="small muted" style="text-align:center">[${t(x.transcription)}]</div>`:""}
            <div class="srs-word-ru">${t(x.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="${t(m("les_listen"))}">
                ${oe}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${x.root?`<span class="small muted">${t(m("srs_root"))}: <b class="ar" style="font-size:18px">${t(x.root)}</b></span>`:""}
              ${x.plural_ar?`<span class="small muted">${t(m("srs_plural"))}: <b class="ar" style="font-size:18px">${t(ie(x.plural_ar,e.harakatMode))}</b></span>`:""}
            </div>

            ${b==="speak"?`
              <div class="speak-box" style="margin-bottom:14px">
                <p class="small muted" style="margin:0 0 10px">
                  ${t(m("quiz_speak_hint"))}
                </p>
                <button type="button" class="btn outline sm" id="srs-rec-btn">${t(m("quiz_rec_self"))}</button>
                <div id="srs-rec-slot" style="margin-top:10px"></div>
              </div>
            `:""}

            <div class="list-stack" style="margin-top:14px">
              <button type="button" class="btn" id="srs-card-next" style="width:100%">
                ${t(L+1<T.length?m("quiz_next"):m(b==="intro"?"quiz_to_speak":"quiz_to_practice"))}
              </button>
              ${b==="intro"&&!e.extraMode&&T.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       ${t(m("quiz_know_already"))}
                     </button>`:""}
            </div>
          </div>
        `,s.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),s.querySelector("#srs-say-word")?.addEventListener("click",()=>{ee.speakArabic(x.ar_vocalized,"m",x.audio_url)}),b==="intro"&&ee.speakArabic(x.ar_vocalized,"m",x.audio_url);const N=s.querySelector("#srs-rec-btn");N?.addEventListener("click",async()=>{if(this.recorder.isRecording){N.disabled=!0,N.textContent="Обработка…";try{this.clip=await this.recorder.stop();const M=s.querySelector("#srs-rec-slot");M&&this.clip&&(M.innerHTML=`<audio controls autoplay src="${t(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}N.disabled=!1,N.textContent="🎙 Записать ещё раз";return}try{ee.stop(),await this.recorder.start(),N.textContent="■ Остановить запись"}catch{N.textContent="Нет доступа к микрофону"}}),s.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{bt([x.id]),await La(x.id),d.new_ids=d.new_ids.filter(M=>M!==x.id),S()}),s.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),L++,S()})};S()},u=(b,y,f,L,S)=>{this.mountQuizLoop({backdrop:s,questions:y,harakatMode:e.harakatMode,headerHtml:T=>p(f,L,`${o(b)} (${T+1}/${y.length})`),askSelfRating:S,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(T,x)=>{s.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${t(m("quiz_saving"))}</p></div>`;const N=T.size,M=[...T.values()].filter(Boolean).length;if(b==="review"){const j=[...T.entries()].map(([z,G])=>({id:z,ok:G,r:G?x.get(z)??2:0}));await vt(j)}else if(b==="final"){n=N>0?Math.round(M/N*100):100;const j=[...T.entries()].map(([z,G])=>({id:z,ok:G,new:!0}));await vt(j)}await c(b),r()}})},h=async()=>{s.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Завершаем дневную норму…</p></div>',bt([...d.new_ids,...d.review_ids]);let b=e.currentStreak;!e.extraMode&&!d.completed_at&&(d=await Ea(n??100),b=Math.max(1,e.currentStreak||1));const y=l(d.new_ids);s.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${t(e.extraMode?m("quiz_extra_done_title"):m("quiz_norm_done_title"))}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`${y.length}`:`${y.length} / ${d.review_ids.length}${d.accuracy!=null?` · ${d.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${b} ${t(m("home_unit_days"))}</span>
                   <span class="badge ok">+50 XP</span>
                 </div>`}

          ${y.length?`
            <h3 style="text-align:left;margin:20px 0 8px">${t(m("quiz_session_words"))}</h3>
            <div class="list-stack" style="text-align:left">
              ${y.map(f=>`
                <div class="admin-item-row" style="padding:10px 14px">
                  <div class="row">
                    <button type="button" class="icon-btn" data-done-say="${f.id}">${oe}</button>
                    <b>${t(f.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${t(ie(f.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?`<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">${t(m("srs_extra_3"))}</button>`:""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">${t(m("set_done"))}</button>
          </div>
        </div>
      `,s.querySelectorAll("[data-done-say]").forEach(f=>{f.addEventListener("click",()=>{const L=a.get(Number(f.dataset.doneSay));L&&ee.speakArabic(L.ar_vocalized,"m",L.audio_url)})}),s.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),s.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};r()}openWorkout(e){this.close();const s=this.createBackdrop(),a=["ar2ru","ru2ar","listen"],d=e.allWords.length>=4?e.allWords:e.targetWords,n=Le(e.targetWords).map((l,r)=>Oe(a[r%3],l,d));this.mountQuizLoop({backdrop:s,questions:n,harakatMode:e.harakatMode,headerHtml:l=>`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${Math.round(l/Math.max(1,n.length)*100)}%"></i></div>
            <span class="small muted" style="font-weight:700">${l+1}/${n.length} · ${t(e.title)}</span>
          </div>
        `,askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(l,r)=>{const c=l.size,p=[...l.values()].filter(Boolean).length,m=c>0?Math.round(p/c*100):100,o=[...l.entries()].filter(([,u])=>u).map(([u])=>u);bt(o.length>0?o:[...l.keys()]);const g=u=>q(P.prefs.lang,u);if(e.studentSignedIn){s.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${t(g("quiz_saving"))}</p></div>`;const u=[...l.entries()].map(([h,b])=>({id:h,ok:b,r:b?r.get(h)??2:0}));await vt(u),e.isOfficialDailyTraining&&await qa(c,m)}s.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${t(e.title)} — ${t(g("quiz_done"))}</h2>
            <p class="muted" style="margin:0">${t(g("quiz_correct_of"))}: <b>${p}</b> / <b>${c}</b> · ${t(g("quiz_accuracy"))} <b>${m}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 XP</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">${t(g("set_done"))}</button>
          </div>
        `,s.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let s=0,a=null;const d=new Map,n=new Map,l=()=>{if(s>=e.questions.length){e.onComplete(d,n);return}const r=o=>q(P.prefs.lang,o),c=e.questions[s],p=a!==null,m=p&&a===c.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(s)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${t(c.kind==="listen"?r("quiz_listen_pick"):c.kind==="ar2ru"?r("quiz_pick_tr"):r("quiz_how_ar"))}
          </div>

          ${c.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${oe}</button>
                 </div>`:c.kind==="ar2ru"?`<div class="ar srs-big-word">${t(ie(c.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${oe} ${t(r("les_listen"))}</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${t(c.word.ru)}</div>`}

          <div class="options-grid">
            ${c.options.map((o,g)=>{let u="opt-btn";p&&(g===c.correctIdx?u+=" correct":g===a&&(u+=" wrong"));const h=/[\u0600-\u06FF]/.test(o);return`
                  <button type="button" class="${u}" data-srs-opt="${g}" ${p?"disabled":""}>
                    ${h?`<span class="ar" style="font-size:24px">${t(ie(o,e.harakatMode))}</span>`:t(o)}
                  </button>
                `}).join("")}
          </div>

          ${p?e.askSelfRating&&m?`
                <div style="margin-top:16px;text-align:center">
                  <p class="small muted" style="margin:0 0 8px">
                    ${t(r("quiz_rate_prompt"))}
                  </p>
                  <div class="srs-rate-row">
                    <button type="button" class="btn outline sm" data-srs-rate="1">${t(r("quiz_rate_hard"))}</button>
                    <button type="button" class="btn sm" data-srs-rate="2">${t(r("quiz_rate_ok"))}</button>
                    <button type="button" class="btn gold sm" data-srs-rate="3">${t(r("quiz_rate_easy"))}</button>
                  </div>
                </div>
              `:`
                <div class="ex-footer">
                  <button type="button" class="btn" id="srs-q-next" style="width:100%">${t(r("quiz_next"))}</button>
                </div>
              `:""}
        </div>
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{ee.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url)}),!p&&c.kind==="listen"&&ee.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(o=>{o.addEventListener("click",()=>{a=Number(o.dataset.srsOpt);const g=a===c.correctIdx;d.has(c.word.id)?g||d.set(c.word.id,!1):d.set(c.word.id,g),ee.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),l()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(o=>{o.addEventListener("click",()=>{n.set(c.word.id,Number(o.dataset.srsRate)),a=null,s++,l()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{a=null,s++,l()})};l()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),ee.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const He=new Aa,pe=75,Ta=.7,Cs="arabic_room_local_practiced_words_v1",Rs="arabic_room_local_passed_exams_v1",js="ar_placement_level_num";function Nt(){try{const i=localStorage.getItem(Cs);return i?new Set(JSON.parse(i).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function bt(i){try{const e=Nt();for(const s of i)typeof s=="number"&&s>0&&e.add(s);localStorage.setItem(Cs,JSON.stringify([...e]))}catch{}}function Ns(){try{const i=localStorage.getItem(Rs);return i?new Set(JSON.parse(i).filter(Boolean)):new Set}catch{return new Set}}function Ma(i){if(i)try{const e=Ns();e.add(i),localStorage.setItem(Rs,JSON.stringify([...e]))}catch{}}function Ca(){try{const i=localStorage.getItem(js);if(i===null||i==="")return null;const e=Number(i);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function ts(i){try{localStorage.setItem(js,String(i))}catch{}}async function Fe(i,e,s){const a=s?.role==="admin"||s?.role==="teacher",d=At(),n=new Map;for(const[w,k]of Object.entries(d)){const R=Number(w);Number.isFinite(R)&&n.set(R,{bestScore:k.best_score??0,golden:!!k.golden})}const l=Nt(),r=Ns();let c={exams:[],lp:[],wp:[],att:[]};const p=`prog_snap:${e||"anon"}`;if(ge())try{const[w,k,R,Y]=await Promise.all([_.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?_.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?_.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?_.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);c={exams:w.data??[],lp:k.data??[],wp:R.data??[],att:Y.data??[]},Xs(p,c)}catch{c=await Ut(p)??c}else c=await Ut(p)??c;const m={data:c.exams};for(const w of c.lp){const k=n.get(w.lesson_id);n.set(w.lesson_id,{bestScore:Math.max(k?.bestScore??0,w.best_score??0),golden:!!(k?.golden||w.golden)})}for(const w of c.wp)(w.stage>0||w.known)&&l.add(w.word_id);for(const w of c.att)w.passed&&r.add(w.exam_id);const o=new Map,g=new Map,u=new Map,h=new Map,b=new Set,y=new Set,f=new Set,L=new Set,S=new Set(l);if(!i)return{bypassLocks:a,levels:o,modules:g,chapters:u,lessons:h,unlockedLevelIds:b,unlockedModuleIds:y,unlockedChapterIds:f,unlockedLessonIds:L,unlockedWordIds:S,practicedWordIds:l,passedExamIds:r,isExamUnlocked:()=>({unlocked:!0,reason:null})};const T=P.prefs.lang,x=w=>q(T,w);let N=m.data??[];if(T!=="ru"&&N.length>0){const{data:w}=await _.from("translations").select("entity_id, text").eq("entity_type","exam").eq("field","title").eq("lang",T).eq("status","published").in("entity_id",N.map(k=>k.id));if(w?.length){const k=new Map;for(const R of w)R.text&&k.set(R.entity_id,R.text);N=N.map(R=>({...R,title:k.get(R.id)??R.title}))}}const M=new Map,j=new Map,z=new Map;for(const w of N)w.scope==="chapter"&&w.chapter_id!==null&&!M.has(w.chapter_id)?M.set(w.chapter_id,w):w.scope==="module"&&w.module_id!==null&&!j.has(w.module_id)?j.set(w.module_id,w):w.scope==="level"&&w.level_id!==null&&!z.has(w.level_id)&&z.set(w.level_id,w);const G=new Map;for(const w of i.lessonWordLinks){const k=G.get(w.lesson_id)??[];k.push(w.word_id),G.set(w.lesson_id,k)}let H=null;if(s?.current_level_id){const w=i.levels.find(k=>k.id===s.current_level_id);w&&(H=w.number)}if(H===null){const w=Ca();w!==null&&(H=w)}const A=[...i.levels];for(let w=0;w<A.length;w++){const k=A[w],R=H!==null&&k.number<H;let Y=a||w===0||H!==null&&k.number<=H,D=null;if(!Y&&w>0){const Q=A[w-1];o.get(Q.id)?.completed?Y=!0:D=x("gate_open_after").replace("{name}",Q.title)}const I=i.modules.filter(Q=>Q.level_id===k.id);let J=0;for(let Q=0;Q<I.length;Q++){const Z=I[Q];let ae=a||R,O=null;if(!ae)if(!Y)ae=!1,O=D;else if(Q===0)ae=!0;else{const K=I[Q-1],ne=g.get(K.id);ne?.completed?ae=!0:ne&&!ne.chaptersOk?O=x("gate_open_after").replace("{name}",`${K.title} (${ne.chaptersCompleted}/${ne.chaptersTotal})`):O=x("gate_open_after").replace("{name}",K.title)}const ye=i.chapters.filter(K=>K.module_id===Z.id);let me=0;for(let K=0;K<ye.length;K++){const ne=ye[K];let le=a||R,fe=null;if(!le)if(!ae)le=!1,fe=O;else if(K===0)le=!0;else{const he=ye[K-1],de=u.get(he.id);if(de?.completed)le=!0;else if(de){const ke=[];de.lessonsOk||ke.push(`${x("gate_ch_lessons")} ≥ ${pe}% (${de.lessonsPassed}/${de.lessonsTotal})`),de.wordsOk||ke.push(`${x("gate_ch_words")} 70% (${de.wordsPracticed}/${de.wordsRequired})`),!de.examPassed&&de.chapterExamId&&ke.push(`${x("gate_ch_exam")} ≥ 80%`),fe=`${he.title}: ${ke.join(" · ")}.`}}const _e=i.lessons.filter(he=>he.chapter_id===ne.id);let re=0;const Ke=new Set;for(let he=0;he<_e.length;he++){const de=_e[he],ke=G.get(de.id)??[];for(const Ae of ke)Ke.add(Ae);const Bt=n.get(de.id),Wt=Bt?.bestScore??0,Js=!!Bt?.golden,Ft=R||Wt>=pe;Ft&&re++;let Se=a||R,ht=null;if(!Se)if(!le)Se=!1,ht=fe;else if(he===0)Se=!0;else{const Ae=_e[he-1];h.get(Ae.id)?.passed?Se=!0:ht=x("gate_pass_lesson").replace("{name}",Ae.title).replace("{pct}",String(pe))}if(Se){L.add(de.id);for(const Ae of ke)S.add(Ae)}h.set(de.id,{lessonId:de.id,chapterId:ne.id,unlocked:Se,lockReason:Se?null:ht,passed:Ft,golden:Js,bestScore:Wt})}const dt=[...Ke],Pt=dt.filter(he=>!l.has(he)),xe=dt.length,ct=R?xe:xe-Pt.length,zt=Math.ceil(xe*Ta),Ks=xe>0?Math.round(ct/xe*100):100,ut=R||xe===0||ct>=zt,pt=_e.length,mt=R||pt===0||re>=pt,Qe=M.get(ne.id)??null,Qs=mt&&ut,Ht=R||!Qe||r.has(Qe.id),Dt=mt&&ut&&Ht;le&&f.add(ne.id),Dt&&me++,u.set(ne.id,{chapterId:ne.id,moduleId:Z.id,unlocked:le,lockReason:le?null:fe,lessonsPassed:re,lessonsTotal:pt,lessonsOk:mt,wordIds:dt,unpracticedWordIds:Pt,wordsPracticed:ct,wordsRequired:zt,wordsTotal:xe,wordsPct:Ks,wordsOk:ut,chapterExamId:Qe?.id??null,chapterExamTitle:Qe?.title??null,examReady:Qs,examPassed:Ht,completed:Dt})}const ve=ye.length,qe=R||ve>0&&me>=ve,Ie=j.get(Z.id)??null,Ve=qe,C=R||!Ie||r.has(Ie.id),U=qe&&C;ae&&y.add(Z.id),U&&J++,g.set(Z.id,{moduleId:Z.id,levelId:k.id,unlocked:ae,lockReason:ae?null:O,chaptersCompleted:me,chaptersTotal:ve,chaptersOk:qe,moduleExamId:Ie?.id??null,moduleExamTitle:Ie?.title??null,examReady:Ve,examPassed:C,completed:U})}const se=I.length,te=R||se>0&&J>=se,E=z.get(k.id)??null,W=te,F=R||!E||r.has(E.id),B=te&&F;Y&&b.add(k.id),o.set(k.id,{levelId:k.id,levelNumber:k.number,unlocked:Y,lockReason:Y?null:D,modulesCompleted:J,modulesTotal:se,modulesOk:te,levelExamId:E?.id??null,levelExamTitle:E?.title??null,examReady:W,examPassed:F,completed:B})}return{bypassLocks:a,levels:o,modules:g,chapters:u,lessons:h,unlockedLevelIds:b,unlockedModuleIds:y,unlockedChapterIds:f,unlockedLessonIds:L,unlockedWordIds:S,practicedWordIds:l,passedExamIds:r,isExamUnlocked:w=>{if(a||w.scope==="placement"||w.scope==="group_custom")return{unlocked:!0,reason:null};if(r.has(w.id))return{unlocked:!0,reason:null};if(w.scope==="chapter"&&w.chapter_id!==null){const k=u.get(w.chapter_id);if(!k)return{unlocked:!0,reason:null};if(!k.unlocked)return{unlocked:!1,reason:x("gate_reach_ch")};if(!k.lessonsOk||!k.wordsOk){const R=[];return k.lessonsOk||R.push(`${x("gate_ch_lessons")} ≥ ${pe}% (${k.lessonsPassed}/${k.lessonsTotal})`),k.wordsOk||R.push(`${x("gate_ch_words")} 70% (${k.wordsPracticed}/${k.wordsRequired})`),{unlocked:!1,reason:R.join(" · ")}}return{unlocked:!0,reason:null}}if(w.scope==="module"&&w.module_id!==null){const k=g.get(w.module_id);return k?k.unlocked?k.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`${x("gate_ch_lessons")} (${k.chaptersCompleted}/${k.chaptersTotal})`}:{unlocked:!1,reason:x("gate_reach_mod")}:{unlocked:!0,reason:null}}if(w.scope==="level"&&w.level_id!==null){const k=o.get(w.level_id);return k?!k.unlocked||!k.modulesOk?{unlocked:!1,reason:x("gate_complete_mods").replace("{done}",String(k.modulesCompleted)).replace("{tot}",String(k.modulesTotal))}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function ss(i){const e=[...new Set([...i.targetWordIds,...i.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:s}=await _.from("words").select("*").in("id",e).eq("status","published"),a=s??[];if(a.length===0)return;const d=new Map(a.map(l=>[l.id,l])),n=i.targetWordIds.map(l=>d.get(l)).filter(l=>!!l).slice(0,14);n.length!==0&&He.openWorkout({title:i.title,targetWords:n,allWords:a.length>=4?a:n,harakatMode:i.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:i.studentSignedIn,onFinished:i.onFinished})}const je={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",grammar:"📘 Грамматика (выбор и пропуски)",translate:"🌍 Перевод предложений (русский → арабский)",ar2ru:"📖 Словарь (арабский → русский и пары)",reading:"📄 Чтение и понимание текста",listen_pick:"🎧 Аудирование (Уровни 0–2)",build_sentence:"🧱 Сборка предложений (Уровни 0–2)",ru2ar:"🌍 Перевод (русский → арабский)",cards:"🧩 Интерактивный тест по уроку (микс)"},Ra=["written","mix","grammar","translate","ar2ru","reading","listen_pick","build_sentence"];function Xe(i){return i==="male"?"Мужская группа":i==="female"?"Женская группа":"Общая группа"}async function Os(i,e){let s=_.from("groups").select("*").order("created_at",{ascending:!1});e||(s=s.eq("teacher_id",i));const{data:a,error:d}=await s;if(d)throw d;return a??[]}async function ja(i){const{data:e,error:s}=await _.from("groups").insert({teacher_id:i.teacherId,name:i.name.trim(),section:i.section,current_level_id:i.currentLevelId}).select("*").single();if(s)throw s;return e}async function Na(i,e){const{error:s}=await _.from("groups").update(e).eq("id",i);if(s)throw s}async function Oa(i){const{data:e,error:s}=await _.rpc("regenerate_group_invite_code",{p_group_id:i});if(s)throw s;return String(e||"")}async function Pa(i,e){const{error:s}=await _.from("group_members").delete().eq("group_id",i).eq("student_id",e);if(s)throw s}async function Ps(i,e){const{error:s}=await _.rpc("teacher_set_student_level",{p_student_id:i,p_level_id:e});if(s)throw s}async function za(i,e){const{data:s,error:a}=await _.rpc("teacher_set_group_students_level",{p_group_id:i,p_level_id:e});if(a)throw a;return Number(s??0)}async function Ha(i,e){const{data:s,error:a}=await _.rpc("teacher_rename_student",{p_student_id:i,p_full_name:e});if(a)throw a;return String(s??e)}async function Da(i,e,s){const{error:a}=await _.rpc("teacher_transfer_student_group",{p_student_id:i,p_from_group_id:e,p_to_group_id:s});if(a)throw a}async function kt(i){const{data:e,error:s}=await _.rpc("get_group_gradebook",{p_group_id:i});if(s)throw s;return Array.isArray(e)?e:[]}async function Ba(i){const{data:e,error:s}=await _.from("assignments").select("*").eq("group_id",i).order("created_at",{ascending:!1});if(s)throw s;return e??[]}async function Wa(i){const{data:e,error:s}=await _.rpc("create_group_assignment",{p_group_id:i.groupId,p_lesson_id:i.lessonId,p_title:i.title,p_type:i.type,p_question_count:i.questionCount,p_instructions:i.instructions||null,p_due_date:i.dueDate||null,p_ref_body:i.refBody||null,p_notify:i.notify,p_lesson_ids:i.lessonIds&&i.lessonIds.length>0?i.lessonIds:null});if(s)throw s;return e}async function Fa(i){const{error:e}=await _.from("assignments").delete().eq("id",i);if(e)throw e}async function Ua(i){const[e,s]=await Promise.all([_.from("submissions").select("*, profiles(full_name)").eq("assignment_id",i).order("submitted_at",{ascending:!1}),_.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",i).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(s.error)throw s.error;return{quiz:e.data??[],written:s.data??[]}}async function Ga(i){const{data:e,error:s}=await _.rpc("review_written_homework",{p_submission_id:i.submissionId,p_status:i.status,p_comment:i.comment});if(s)throw s;return e}async function Va(i,e){const{error:s}=await _.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",i);if(s)throw s}async function zs(i){if(!i.length)return[];const e=[];for(const s of i){const{data:a}=await _.storage.from("homework").createSignedUrl(s,3600);if(a?.signedUrl){const d=s.split("/");e.push({path:s,url:a.signedUrl,name:d[d.length-1]||"Файл"})}}return e}async function St(i){const{data:e,error:s}=await _.rpc("send_teacher_message",{p_title:i.title,p_body:i.body,p_audience:i.audience,p_audience_ref:i.audienceRef,p_assignment_id:null});if(s)throw s;return(async()=>{try{let a=[];if(i.audience==="student"&&i.audienceRef)a=[i.audienceRef];else if(i.audience==="group"&&i.audienceRef){const{data:d}=await _.from("group_members").select("student_id").eq("group_id",i.audienceRef);a=(d??[]).map(n=>n.student_id)}a.length>0&&await _.functions.invoke("send-push",{body:{student_ids:a,title:i.title,body:i.body,data:{target:"notifications",audience:i.audience}}})}catch{}})(),Number(e??0)}async function Ka(i){const{data:e,error:s}=await _.from("messages").select("*").eq("sender_id",i).order("created_at",{ascending:!1}).limit(25);if(s)throw s;return e??[]}async function Qa(i){const{data:e,error:s}=await _.from("group_members").select("group_id, groups(*)").eq("student_id",i);if(s)throw s;const a=[];for(const u of e??[])u.groups&&!u.groups.archived_at&&a.push(u.groups);if(!a.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const d=a.map(u=>u.id),[n,l,r,c]=await Promise.all([_.from("assignments").select("*").in("group_id",d).order("created_at",{ascending:!1}),_.from("submissions").select("*").eq("student_id",i),_.from("written_subs").select("*").eq("student_id",i),_.from("assignment_refs").select("assignment_id, body")]),p=n.data??[],m={};for(const u of l.data??[])m[u.assignment_id]=u;const o={};for(const u of r.data??[])o[u.assignment_id]=u;const g={};for(const u of c.data??[])u.body&&(g[u.assignment_id]=u.body);return{groups:a,assignments:p,quizSubs:m,writtenSubs:o,refs:g}}async function Ja(i){const{error:e}=await _.rpc("leave_group",{p_group_id:i});if(e)throw e}async function Ya(i){const{data:e,error:s}=await _.rpc("get_homework_questions",{p_assignment_id:i});if(s)throw s;return e??[]}async function Xa(i,e,s){const{data:a,error:d}=await _.rpc("submit_homework_quiz",{p_assignment_id:i,p_score:Math.round(e),p_answers:s??[]});if(d)throw d;return a}async function Za(i,e,s){const a=Array.from(s).slice(0,10),d=[];for(let n=0;n<a.length;n++){const l=a[n],r=l.name.replace(/[^a-zA-Z0-9._-]/g,"_"),c=`${i}/${e}/${Date.now()}_${n+1}_${r}`,{error:p}=await _.storage.from("homework").upload(c,l,{upsert:!0,contentType:l.type||"image/jpeg"});if(p)throw p;d.push(c)}return d}async function ei(i){const{data:e,error:s}=await _.rpc("submit_written_homework",{p_assignment_id:i.assignmentId,p_note:i.note,p_files:i.files});if(s)throw s;return e}async function ti(i){const{data:e,error:s}=await _.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",i).order("message_id",{ascending:!1}).limit(30);if(s)throw s;const a=[];for(const d of e??[])d.messages&&a.push({message_id:d.message_id,read_at:d.read_at,title:d.messages.title,body:d.messages.body,audience_label:d.messages.audience_label,assignment_id:d.messages.assignment_id,created_at:d.messages.created_at});return a.sort((d,n)=>d.created_at<n.created_at?1:-1),a}async function ft(i){await _.rpc("mark_message_read",{p_message_id:i})}async function si(){await _.rpc("mark_all_messages_read")}const Lt=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function we(i){const{data:e}=await _.from("lessons").select("content_version").eq("id",i).maybeSingle();e&&await _.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",i)}async function as(i){const e=String(i.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),s=`human/${i.targetKind}/${e}.${i.ext}`,a=await _.storage.from("audio").upload(s,i.fileOrBlob,{contentType:i.contentType,upsert:!0});if(a.error)throw a.error;const d=`${_.storage.from("audio").getPublicUrl(s).data.publicUrl}?v=${Date.now()}`;if(i.targetKind==="w"){const{error:n}=await _.from("words").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="we"){const{error:n}=await _.from("word_examples").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="l"){const{error:n}=await _.from("dialog_lines").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="ex"){const{error:n}=await _.from("exercises").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="source"){const{error:n}=await _.from("islamic_sources").update({audio_url:d}).eq("id",String(i.targetId));if(n)throw n}else if(i.targetKind==="alpha"&&i.lessonId&&i.alphaKey){const{data:n,error:l}=await _.from("lesson_sections").select("id, config").eq("lesson_id",i.lessonId).eq("kind","alphabet").maybeSingle();if(l)throw l;if(n){const r=n.config||{},c={...r.audio_map||{},[i.alphaKey]:d},{error:p}=await _.from("lesson_sections").update({config:{...r,audio_map:c}}).eq("id",n.id);if(p)throw p}}return i.lessonId&&await we(i.lessonId),d}async function Et(i){const{data:e,error:s}=await _.functions.invoke("tts",{body:i});if(s)throw new Error(s.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function is(){const[i,e,s,a,d]=await Promise.all([_.from("levels").select("*").order("sort").order("number"),_.from("modules").select("*").order("sort").order("number"),_.from("chapters").select("*").order("sort").order("number"),_.from("lessons").select("*").order("sort").order("number"),_.from("characters").select("*").order("id")]);if(i.error)throw i.error;return{levels:i.data??[],modules:e.data??[],chapters:s.data??[],lessons:a.data??[],characters:d.data??[]}}async function ai(){const[i,e]=await Promise.all([_.from("islamic_sources").select("*").order("created_at",{ascending:!1}),_.from("content_source_links").select("*").order("id",{ascending:!1})]);if(i.error)throw i.error;return{sources:i.data??[],links:e.data??[]}}async function ii(){const[i,e]=await Promise.all([_.from("languages").select("*").order("sort"),_.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(i.error)throw i.error;return{languages:i.data??[],translations:e.data??[]}}async function ni(){const[i,e,s,a,d,n,l,r]=await Promise.all([_.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),_.from("levels").select("id",{count:"exact",head:!0}),_.from("modules").select("id",{count:"exact",head:!0}),_.from("chapters").select("id",{count:"exact",head:!0}),_.from("lessons").select("id",{count:"exact",head:!0}),_.from("words").select("id",{count:"exact",head:!0}),_.from("exercises").select("id",{count:"exact",head:!0}),_.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:i.data??[],counts:{levels:e.count??0,modules:s.count??0,chapters:a.count??0,lessons:d.count??0,words:n.count??0,exercises:l.count??0,verifiedSources:r.count??0}}}async function li(i,e){const{error:s}=await _.from("profiles").update({role:e}).eq("id",i);if(s)throw s}const ri=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat"]),oi=new Set(["listening","speaking","reading","writing","grammar_vocab"]),di=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function ci(i){const e=i.replace(/\r\n/g,`
`).split(`
`).map(l=>l.trim()).filter(l=>l.length>0);if(e.length<2)return[];const s=e[0],a=s.split(";").length>s.split(",").length?";":",",d=l=>{const r=[];let c="",p=!1;for(let m=0;m<l.length;m++){const o=l[m];o==='"'?p&&l[m+1]==='"'?(c+='"',m++):p=!p:o===a&&!p?(r.push(c.trim()),c=""):c+=o}return r.push(c.trim()),r},n=d(s).map(l=>l.replace(/^\uFEFF/,"").trim());return e.slice(1).map(l=>{const r=d(l),c={};return n.forEach((p,m)=>{p&&(c[p]=r[m]??"")}),c})}function ui(i,e,s){let a=[];if(e==="json"){const l=JSON.parse(s);if(!Array.isArray(l))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");a=l}else if(a=ci(s),!a.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const d=a.map((l,r)=>{const c=[],p=r+1;if(i==="words"){const b=String(l.ar_vocalized??l.ar??"").trim(),y=String(l.ru??"").trim(),f=String(l.part_of_speech??"").trim()||null,L=String(l.gender??"").trim()||null;return b?/[\u0600-\u06FF]/.test(b)||c.push("Поле ar_vocalized не содержит арабских букв"):c.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),y||c.push("Отсутствует русский перевод (ru)"),f&&!di.has(f)&&c.push(`Недопустимая часть речи: ${f}`),L&&L!=="m"&&L!=="f"&&c.push("Пол (gender) должен быть m, f или пустым"),{rowNum:p,valid:c.length===0,errors:c,summaryAr:b||"—",summaryRu:y||"—",normalized:{ar_vocalized:b,ru:y,transcription:String(l.transcription??"").trim()||null,part_of_speech:f,gender:L,plural_ar:String(l.plural_ar??"").trim()||null,root:String(l.root??"").trim()||null,grammar_notes:String(l.grammar_notes??"").trim()||null,tts_hint:String(l.tts_hint??"").trim()||null,status:l.status==="published"||l.status==="reviewed"?l.status:"published"}}}if(i==="dialog_lines"){const b=String(l.ar_vocalized??l.ar??"").trim(),y=String(l.ru??"").trim(),f=String(l.speaker_slot??"a").trim(),L=String(l.voice??"m").trim();return b||c.push("Отсутствует арабская реплика (ar_vocalized)"),y||c.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(f)||c.push("speaker_slot должен быть a, b, c или narrator"),L!=="m"&&L!=="f"&&c.push("voice должен быть m или f"),{rowNum:p,valid:c.length===0,errors:c,summaryAr:b||"—",summaryRu:y||"—",normalized:{speaker_slot:f,speaker_name_ar:String(l.speaker_name_ar??"").trim()||null,voice:L,ar_vocalized:b,ru:y,tts_hint:String(l.tts_hint??"").trim()||null,sort:Number(l.sort??p)}}}const m=String(l.type??"").trim(),o=String(l.skill??"grammar_vocab").trim(),g=String(l.prompt_ru??"").trim(),u=String(l.prompt_ar??"").trim()||null;let h={};if(ri.has(m)||c.push(`Неизвестный тип упражнения: "${m}"`),oi.has(o)||c.push(`Неизвестный навык (skill): "${o}"`),g||c.push("Отсутствует формулировка задания (prompt_ru)"),typeof l.payload=="object"&&l.payload!==null)h=l.payload;else if(typeof l.payload=="string"&&l.payload.trim())try{h=JSON.parse(l.payload)}catch{c.push("Поле payload содержит некорректный JSON")}else typeof l.options=="string"&&l.options.trim()&&(h={options:l.options.split("|").map(b=>b.trim()),correct:Number(l.correct??0)});return{rowNum:p,valid:c.length===0,errors:c,summaryAr:u||m,summaryRu:g||"—",normalized:{type:m,skill:o,prompt_ru:g,prompt_ar:u,payload:h,explanation:String(l.explanation??"").trim()||null,difficulty:Number(l.difficulty??1),status:"published",sort:Number(l.sort??p)}}}),n=d.filter(l=>l.valid).length;return{kind:i,total:d.length,validCount:n,errorCount:d.length-n,rows:d}}async function pi(i,e,s){if(s.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const a=s.rows.map(l=>l.normalized);if(!a.length)return 0;if(s.kind==="words"){const{data:l,error:r}=await _.from("words").insert(a).select("id");if(r)throw r;const c=(l??[]).map((p,m)=>({lesson_id:i,word_id:p.id,is_new:!0,sort:m+1}));if(c.length){const{error:p}=await _.from("lesson_words").insert(c);if(p)throw p}return await we(i),c.length}if(s.kind==="dialog_lines"){const l=a.map(c=>({...c,lesson_id:i,section_id:e})),{error:r}=await _.from("dialog_lines").insert(l);if(r)throw r;return await we(i),l.length}const d=a.map(l=>({...l,lesson_id:i,section_id:e})),{error:n}=await _.from("exercises").insert(d);if(n)throw n;return await we(i),d.length}function De(i){return i?i.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':i.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':i.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class mi{recorder=new Is;clip=null;timerHandle=null;elapsedSec=0;open(e,s){this.close();const a=document.createElement("div");a.className="studio-backdrop",a.id="arabic-room-audio-studio";let d=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",n="-12%",l=e.currentTtsHint??"",r="",c=!1;const p=()=>{a.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${t(e.label)}</b>
              ${De(e.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${t(e.arText)}</div>
            ${e.currentAudioUrl?`<button type="button" class="btn outline sm" id="studio-play-current">
                     ${oe} <span>Прослушать текущую запись</span>
                   </button>`:""}
          </div>

          ${r?`<div class="studio-status">${t(r)}</div>`:""}

          <div class="studio-grid">
            <!-- Блок 1: Живая запись с микрофона в 24kHz WAV -->
            <div class="studio-panel">
              <h4 style="margin:0 0 6px">1. Живая запись диктора / устаза</h4>
              <p class="small muted" style="margin:0 0 12px">
                Нажмите «Начать запись», прочитайте с эталонным маддом и таджвидом. Тишина по краям обрежется автоматически, формат WAV совместим с iPhone, Android и Web.
              </p>

              <div class="row">
                <button type="button" class="btn ${this.recorder.isRecording?"danger-btn":"gold"}" id="studio-rec-btn" ${c?"disabled":""}>
                  ${this.recorder.isRecording?`■ Остановить запись (${this.elapsedSec} c)`:"🎙 Начать запись с микрофона"}
                </button>
              </div>

              ${this.clip?`
                <div class="studio-clip-box">
                  <div class="small" style="font-weight:700;margin-bottom:6px">
                    Предпросмотр записи (${this.clip.durationSec} сек):
                  </div>
                  <audio controls src="${t(this.clip.url)}" style="width:100%;height:38px"></audio>
                  <div class="row" style="margin-top:10px">
                    <button type="button" class="btn sm" id="studio-save-mic" ${c?"disabled":""}>
                      💾 Сохранить живую запись в урок
                    </button>
                  </div>
                </div>
              `:""}

              <div style="margin-top:14px;padding-top:12px;border-top:1px dashed var(--border)">
                <div class="small" style="font-weight:700;margin-bottom:6px">2. Или загрузите готовый файл (MP3 / WAV / M4A):</div>
                <input type="file" id="studio-file-input" accept="audio/*" ${c?"disabled":""} />
              </div>
            </div>

            <!-- Блок 2: Тонкая настройка и переозвучка ИИ Azure Neural -->
            <div class="studio-panel">
              <h4 style="margin:0 0 6px">3. Автоозвучка Azure Neural TTS</h4>
              ${e.disableAiTts||e.kind==="alpha"?`<p class="small muted">
                       ${e.disableAiTts?"Для аятов Корана синтез ИИ строго запрещён правилами платформы — используйте запись чтеца или диктора.":"Для отдельных слогов Уровня 0 можно сразу записать живой голос диктора слева или загрузить студийный файл."}
                     </p>`:`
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
                    value="${t(l)}"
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
                      ${Lt.map(h=>`<option value="${t(h.id)}" ${h.id===d?"selected":""}>${t(h.label)}</option>`).join("")}
                    </select>
                    <button type="button" class="btn outline sm" id="studio-audition-voice" title="Послушать образец голоса диктора">
                      ${oe} Образец
                    </button>
                  </div>
                </div>

                <div class="field">
                  <label class="small" style="font-weight:700">Темп чтения:</label>
                  <select id="studio-rate-sel" class="admin-select">
                    <option value="-18%" ${n==="-18%"?"selected":""}>Медленно для начинающих (-18%)</option>
                    <option value="-12%" ${n==="-12%"?"selected":""}>Учебный темп по умолчанию (-12%)</option>
                    <option value="-6%" ${n==="-6%"?"selected":""}>Умеренный темп (-6%)</option>
                    <option value="0%" ${n==="0%"?"selected":""}>Естественный разговорный (0%)</option>
                  </select>
                </div>

                <button type="button" class="btn" id="studio-run-tts" style="width:100%" ${c?"disabled":""}>
                  ⚡ Сгенерировать и сохранить через Azure TTS
                </button>
              `}
            </div>
          </div>
        </div>
      `,a.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),a.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&ee.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const m=a.querySelector("#studio-tts-hint");m?.addEventListener("input",()=>{l=m.value}),a.querySelector("#ins-ana")?.addEventListener("click",()=>{l=(l?l+" ":"")+"{ph:ˈʔa.na|أَنَا}",p()}),a.querySelector("#ins-break")?.addEventListener("click",()=>{l=l+"{br:240}",p()}),a.querySelector("#ins-clear")?.addEventListener("click",()=>{l="",p()});const o=a.querySelector("#studio-voice-sel");o?.addEventListener("change",()=>{d=o.value}),a.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const h=Lt.find(b=>b.id===d);h&&ee.speakArabic("",h.gender,h.sampleUrl,!1)});const g=a.querySelector("#studio-rate-sel");g?.addEventListener("change",()=>{n=g.value}),a.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{r="Обработка и нормализация WAV…",p(),this.clip=await this.recorder.stop(),r="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(h){r=`Ошибка обработки записи: ${h.message}`}p();return}try{ee.stop(),await this.recorder.start(),this.elapsedSec=0,r="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,p()},1e3),p()}catch(h){r=`Не удалось получить доступ к микрофону: ${h.message}`,p()}}),a.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){c=!0,r="Загрузка живой записи WAV в Supabase Storage…",p();try{const h=await as({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=h,r="✓ Живая запись диктора сохранена и подключена к уроку!",c=!1,p(),s(h)}catch(h){c=!1,r=`Ошибка сохранения: ${h.message}`,p()}}});const u=a.querySelector("#studio-file-input");u?.addEventListener("change",async()=>{const h=u.files?.[0];if(h){c=!0,r=`Загрузка файла «${h.name}» в Supabase Storage…`,p();try{const b=(h.name.split(".").pop()||"mp3").toLowerCase(),y=await as({fileOrBlob:h,ext:b,contentType:h.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=y,r="✓ Аудиофайл успешно загружен и привязан к уроку!",c=!1,p(),s(y)}catch(b){c=!1,r=`Ошибка загрузки файла: ${b.message}`,p()}}}),a.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{c=!0,r="Генерация озвучки через облачный Azure Neural TTS…",p();try{const h=`${e.kind}:${e.id}`,b=await Et({item:h,tts_hint:l,voice_override:d,rate:n});if(b.errors.length)throw new Error(b.errors.join("; "));const y=b.urls[h];y&&(e.currentAudioUrl=y,e.currentTtsHint=l||null,ee.speakArabic(e.arText,e.defaultGender||"m",y,!1),s(y)),c=!1,r="✓ Новая озвучка сгенерирована и воспроизводится!",p()}catch(h){c=!1,r=`Ошибка синтеза TTS: ${h.message}`,p()}})};document.body.appendChild(a),p()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const Me=new mi;class hi{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,s){const a=s.profile?.role;if(a!=="admin"&&a!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const d=a==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const n=await is();if(!this.selectedLessonId&&n.lessons.length>0){const r=n.lessons.find(c=>c.lesson_type==="standard")||n.lessons[0];this.selectedLessonId=r.id}const l=async()=>{const r=await is(),c=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",d],["sources","🕌 Исламские источники",d],["translations","🌍 Переводы",d],["import","📥 Массовый импорт (Dry-Run)",d],["stats","📊 Статистика и роли",d]];e.innerHTML=`
          <div class="row" style="justify-content:space-between;margin-bottom:10px;gap:12px">
            <div>
              <span class="badge ok">Администрирование · ${d?"Администратор":"Преподаватель"}</span>
              <h1 style="margin:6px 0 0;font-size:clamp(22px,3vw,28px)">Управление курсами, уроками и Аудиостудия</h1>
            </div>
            <div class="row" style="gap:8px">
              ${s.onOpenExamsManager?'<button type="button" class="btn outline sm" id="adm-goto-exams">Управление экзаменами</button>':""}
              ${s.onOpenLiveConfig?'<button type="button" class="btn outline sm" id="adm-goto-live">Эфиры</button>':""}
              ${s.onOpenPlatformSettings?'<button type="button" class="btn outline sm" id="adm-goto-settings">Настройки платформы</button>':""}
            </div>
          </div>

          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)">
                   <b>${t(this.flash)}</b>
                 </div>`:""}

          <nav class="lesson-tabs" style="margin-top:8px;margin-bottom:16px">
            ${c.filter(([,,m])=>m).map(([m,o])=>`<button type="button" class="ltab ${this.tab===m?"active":""}" data-admin-tab="${m}">${o}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>s.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>s.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>s.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(m=>{m.addEventListener("click",()=>{ee.stop(),this.tab=m.dataset.adminTab||"lesson_studio",this.flash=null,l()})});const p=e.querySelector("#admin-tab-slot");p&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(p,r,d,s,l):this.tab==="tree"?this.renderTreeTab(p,r,s,l):this.tab==="sources"?await this.renderSourcesTab(p,r.lessons,s.profile?.id||null,l):this.tab==="translations"?await this.renderTranslationsTab(p,l):this.tab==="import"?this.renderImportTab(p,r.lessons,s,l):this.tab==="stats"&&await this.renderStatsTab(p,s.profile?.id||"",r.levels,l))};await l()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${t(n.message)}</p></div>`}}async renderLessonStudioTab(e,s,a,d,n){if(!s.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const l=s.lessons.find(u=>u.id===this.selectedLessonId)||s.lessons[0];this.selectedLessonId=l.id,this.bundle=await Tt(l,!0);const r=this.bundle,p=r.sections.find(u=>u.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${s.lessons.map(u=>`<option value="${u.id}" ${u.id===l.id?"selected":""}>[${u.status.toUpperCase()}] #${u.id} · ${t(u.title)}</option>`).join("")}
            </select>
          </div>

          <div class="row">
            ${a?`
              <select id="adm-lesson-status" class="admin-select">
                <option value="draft" ${l.status==="draft"?"selected":""}>Статус: Черновик (draft)</option>
                <option value="reviewed" ${l.status==="reviewed"?"selected":""}>Статус: Проверен (reviewed)</option>
                <option value="published" ${l.status==="published"?"selected":""}>Статус: Опубликован (published)</option>
              </select>
            `:""}
            <button type="button" class="btn outline sm" id="adm-tts-missing">⚡ Озвучить пустые (TTS)</button>
            <button type="button" class="btn sm" id="adm-tts-force">⚡ Переозвучить весь урок (TTS)</button>
          </div>
        </div>

        <details style="margin-top:12px">
          <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
            🎧 Сравнить 6 дикторов классической Фусхи на фразе «<span class="ar" dir="rtl">أَنَا طَالِبٌ جَدِيدٌ. نَعَمْ، بَارَكَ اللّٰهُ فِيكَ!</span>»
          </summary>
          <div class="grid" style="margin-top:10px">
            ${Lt.map(u=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${t(u.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${t(u.sampleUrl)}">${oe} Слушать</button>
              </div>
            `).join("")}
          </div>
        </details>
      </div>

      ${Object.keys(p).length>0?`
        <!-- Слоги и буквы Уровня 0 -->
        <section class="card" style="margin-bottom:16px">
          <h3 style="margin:0 0 8px">✍️ Буквы и краткие слоги Уровня 0 (нажмите 🎙, чтобы записать живым голосом устаза)</h3>
          <div class="row" style="gap:8px">
            ${Object.entries(p).map(([u,h])=>`
              <div class="row" style="gap:6px;padding:6px 10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <button type="button" class="icon-btn" data-quick-play="${t(h)}" title="Слушать">${oe}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${t(u)}</span>
                ${h.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${t(u)}" data-alpha-url="${t(h)}">🎙</button>
              </div>
            `).join("")}
          </div>
        </section>
      `:""}

      <!-- Реплики диалога -->
      <section class="card" style="margin-bottom:16px">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📖 Диалоги и тексты урока (${r.lines.length} реплик)</h3>
        </div>

        <div class="list-stack">
          ${r.lines.map(u=>`
            <div class="admin-item-row">
              <div style="flex:1;min-width:260px">
                <div class="row" style="gap:8px;margin-bottom:4px">
                  <span class="badge">Реплика #${u.sort} · ${u.voice==="f"?"Жен.":"Муж."}</span>
                  ${De(u.audio_url)}
                  ${u.tts_hint?`<span class="badge" title="${t(u.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${t(u.ar_vocalized)}</div>
                <div class="small muted">${t(u.ru)}</div>
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-line="${u.id}" title="Слушать текущую запись">${oe}</button>
                <button type="button" class="btn gold sm" data-studio-line="${u.id}">🎙 Аудиостудия</button>
                ${a?`<button type="button" class="btn outline sm" data-del-line="${u.id}" title="Удалить реплику">✕</button>`:""}
              </div>
            </div>
          `).join("")}
        </div>

        ${a?`
          <details style="margin-top:14px">
            <summary class="btn outline sm">+ Добавить новую реплику в урок</summary>
            <form id="form-add-line" class="admin-form-box">
              <div class="grid" style="margin-top:0">
                <div class="field">
                  <label class="small">Раздел диалога</label>
                  <select name="section_id" class="admin-select">
                    <option value="">Без привязки к сцене</option>
                    ${r.sections.filter(u=>u.kind==="dialog"||u.kind==="text").map(u=>`<option value="${u.id}">${t(u.title)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${s.characters.map(u=>`<option value="${u.id}" data-gender="${u.gender}">${t(u.name_ru)} (${t(u.name_ar)})</option>`).join("")}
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
        `:""}
      </section>

      <!-- Словарь урока -->
      <section class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 10px">🔤 Словарь урока (${r.words.length} слов)</h3>
        <div class="list-stack">
          ${r.words.map(u=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:8px;margin-bottom:2px">
                  ${u.part_of_speech?`<span class="badge">${t(Mt(u.part_of_speech))}</span>`:""}
                  ${u.root?`<span class="badge ar">${t(u.root)}</span>`:""}
                  ${De(u.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${t(u.ar_vocalized)}</span>
                  <span>— <b>${t(u.ru)}</b></span>
                  ${u.transcription?`<span class="small muted">[${t(u.transcription)}]</span>`:""}
                </div>
                ${u.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${u.examples.map(h=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${t(h.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${h.id}" data-we-ar="${t(h.ar_vocalized)}" data-we-url="${t(h.audio_url||"")}">🎙 пример</button>
                                </span>`).join("")}
                       </div>`:""}
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-word="${u.id}" title="Слушать слово">${oe}</button>
                <button type="button" class="btn gold sm" data-studio-word="${u.id}">🎙 Аудиостудия</button>
              </div>
            </div>
          `).join("")}
        </div>

        ${a?`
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
        `:""}
      </section>

      <!-- Упражнения урока -->
      <section class="card">
        <h3 style="margin:0 0 10px">🧩 Упражнения урока (${r.exercises.length})</h3>
        <div class="list-stack">
          ${r.exercises.map(u=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:6px;margin-bottom:2px">
                  <span class="badge">${t(u.type)} · ${t(u.skill)}</span>
                  ${u.audio_url?De(u.audio_url):""}
                </div>
                <div style="font-weight:700">${t(u.prompt_ru)}</div>
                ${u.prompt_ar?`<div class="ar" style="font-size:21px">${t(u.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${u.audio_url?`<button type="button" class="icon-btn" data-quick-play="${t(u.audio_url)}">${oe}</button>`:""}
                <button type="button" class="btn gold sm" data-studio-ex="${u.id}">🎙 Аудио</button>
              </div>
            </div>
          `).join("")}
        </div>

        ${a?`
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
        `:""}
      </section>
    `;const m=e.querySelector("#adm-lesson-picker");m?.addEventListener("change",()=>{this.selectedLessonId=Number(m.value),n()});const o=e.querySelector("#adm-lesson-status");o?.addEventListener("change",async()=>{const u=o.value,{error:h}=await _.from("lessons").update({status:u}).eq("id",l.id);h?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${h.message}`:(this.flash=`Статус урока обновлён на «${u}».`,await d.onCurriculumChanged()),n()});const g=async u=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await n();try{const h=await Et({lesson_id:l.id,force:u});this.flash=h.errors.length?`Озвучено: ${h.done}, ошибки: ${h.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${h.done}!`,await d.onCurriculumChanged()}catch(h){this.flash=`Ошибка пакетной озвучки: ${h.message}`}await n()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>g(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>g(!0)),e.querySelectorAll("[data-audition-url]").forEach(u=>{u.addEventListener("click",()=>{ee.speakArabic("","m",u.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(u=>{u.addEventListener("click",()=>{ee.speakArabic("","m",u.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.openAlphaStudio||"",b=u.dataset.alphaUrl||null;Me.open({kind:"alpha",id:`l${l.id}_${h}`,label:`Буква / слог «${h}»`,arText:h,currentAudioUrl:b,lessonId:l.id,alphaKey:h},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-play-line]").forEach(u=>{u.addEventListener("click",()=>{const h=r.lines.find(b=>b.id===Number(u.dataset.playLine));h&&ee.speakArabic(h.ar_vocalized,h.voice,h.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(u=>{u.addEventListener("click",()=>{const h=r.lines.find(b=>b.id===Number(u.dataset.studioLine));h&&Me.open({kind:"l",id:h.id,label:`Реплика #${h.sort}`,arText:h.ar_vocalized,currentAudioUrl:h.audio_url,currentTtsHint:h.tts_hint,defaultGender:h.voice,lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-del-line]").forEach(u=>{u.addEventListener("click",async()=>{const h=Number(u.dataset.delLine);await _.from("dialog_lines").delete().eq("id",h),await we(l.id),this.flash="Реплика удалена.",n()})}),e.querySelectorAll("[data-play-word]").forEach(u=>{u.addEventListener("click",()=>{const h=r.words.find(b=>b.id===Number(u.dataset.playWord));h&&ee.speakArabic(h.ar_vocalized,"m",h.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(u=>{u.addEventListener("click",()=>{const h=r.words.find(b=>b.id===Number(u.dataset.studioWord));h&&Me.open({kind:"w",id:h.id,label:`Слово «${h.ru}»`,arText:h.ar_vocalized,currentAudioUrl:h.audio_url,currentTtsHint:h.tts_hint,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-we]").forEach(u=>{u.addEventListener("click",()=>{const h=Number(u.dataset.studioWe),b=u.dataset.weAr||"",y=u.dataset.weUrl||null;Me.open({kind:"we",id:h,label:"Пример к слову",arText:b,currentAudioUrl:y,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-ex]").forEach(u=>{u.addEventListener("click",()=>{const h=r.exercises.find(y=>y.id===Number(u.dataset.studioEx));if(!h)return;const b=String(h.payload?.tts_text||h.prompt_ar||"");Me.open({kind:"ex",id:h.id,label:`Упражнение #${h.sort}`,arText:b||h.prompt_ru,currentAudioUrl:h.audio_url,currentTtsHint:typeof h.payload?.tts_text=="string"?h.payload.tts_text:null,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async u=>{u.preventDefault();const h=new FormData(u.currentTarget),b=(r.lines[r.lines.length-1]?.sort??0)+1,{error:y}=await _.from("dialog_lines").insert({lesson_id:l.id,section_id:h.get("section_id")?Number(h.get("section_id")):null,character_id:h.get("character_id")?Number(h.get("character_id")):null,speaker_slot:String(h.get("speaker_slot")||"a"),voice:String(h.get("voice")||"m"),ar_vocalized:String(h.get("ar_vocalized")||"").trim(),ru:String(h.get("ru")||"").trim(),tts_hint:String(h.get("tts_hint")||"").trim()||null,sort:b});this.flash=y?`Ошибка: ${y.message}`:"✓ Реплика добавлена в урок!",y||await we(l.id),n()}),e.querySelector("#form-add-word")?.addEventListener("submit",async u=>{u.preventDefault();const h=new FormData(u.currentTarget),{data:b,error:y}=await _.from("words").insert({ar_vocalized:String(h.get("ar_vocalized")||"").trim(),ru:String(h.get("ru")||"").trim(),transcription:String(h.get("transcription")||"").trim()||null,root:String(h.get("root")||"").trim()||null,plural_ar:String(h.get("plural_ar")||"").trim()||null,part_of_speech:String(h.get("part_of_speech")||"noun"),gender:String(h.get("gender")||"")||null,grammar_notes:String(h.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(y||!b){this.flash=`Ошибка сохранения слова: ${y?.message||""}`,n();return}await _.from("lesson_words").insert({lesson_id:l.id,word_id:b.id,is_new:!0,sort:r.words.length+1}),await we(l.id),this.flash="✓ Слово добавлено в словарь урока!",n()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async u=>{u.preventDefault();const h=new FormData(u.currentTarget),b=String(h.get("options_pipe")||"").split("|").map(T=>T.trim()).filter(Boolean),y=String(h.get("type")||"ar2ru"),f=String(h.get("prompt_ar")||"").trim()||null,L={options:b,correct:0};y==="listen_pick"&&f&&(L.tts_text=f);const{error:S}=await _.from("exercises").insert({lesson_id:l.id,type:y,skill:String(h.get("skill")||"grammar_vocab"),prompt_ru:String(h.get("prompt_ru")||"").trim(),prompt_ar:y==="listen_pick"?null:f,payload:L,explanation:String(h.get("explanation")||"").trim()||null,status:"published",sort:r.exercises.length+1});this.flash=S?`Ошибка: ${S.message}`:"✓ Упражнение создано!",S||await we(l.id),n()})}renderTreeTab(e,s,a,d){e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <!-- Создание Модуля -->
        <form id="form-create-module" class="card">
          <h3 style="margin-top:0">+ Новый модуль</h3>
          <div class="field">
            <label class="small">Уровень</label>
            <select name="level_id" class="admin-select" required>
              ${s.levels.map(n=>`<option value="${n.id}">${t(n.title)}</option>`).join("")}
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
              ${s.modules.map(n=>`<option value="${n.id}">${t(n.title)}</option>`).join("")}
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
              ${s.chapters.map(n=>`<option value="${n.id}">${t(n.title)}</option>`).join("")}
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
          ${s.levels.map(n=>{const l=s.modules.filter(r=>r.level_id===n.id);return`
                <div style="padding:12px 14px;border-radius:14px;background:var(--bg);border:1px solid var(--border)">
                  <div class="row" style="justify-content:space-between;gap:10px">
                    <div class="row" style="gap:8px">
                      <b>${t(n.title)} (${t(n.code)})</b>
                      <span class="badge ${n.status==="published"?"ok":"warn"}">
                        ${n.status==="published"?"Виден ученикам":"Скрыт от учеников"}
                      </span>
                    </div>
                    <select class="admin-select" data-lv-status="${n.id}" data-lv-title="${t(n.title)}" style="width:auto">
                      <option value="draft" ${n.status==="draft"?"selected":""}>Скрыт от учеников (draft)</option>
                      <option value="published" ${n.status==="published"?"selected":""}>Виден ученикам (published)</option>
                    </select>
                  </div>
                  ${l.map(r=>{const c=s.chapters.filter(p=>p.module_id===r.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${t(r.title)} <span class="badge">${r.status}</span></div>
                          ${c.map(p=>{const m=s.lessons.filter(o=>o.chapter_id===p.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${t(p.title)}:</span>
                                  ${m.map(o=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${o.id}">
                                           ${t(o.title)} [${o.status}]
                                         </button>`).join("")}
                                </div>
                              `}).join("")}
                        </div>
                      `}).join("")}
                </div>
              `}).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-lv-status]").forEach(n=>{n.addEventListener("change",async()=>{const l=n.value,r=n.dataset.lvTitle||"Уровень";await _.from("levels").update({status:l}).eq("id",Number(n.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=l==="published"?`✓ «${r}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${r}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await a.onCurriculumChanged(),d()})}),e.querySelectorAll("[data-jump-lesson]").forEach(n=>{n.addEventListener("click",()=>{this.selectedLessonId=Number(n.dataset.jumpLesson),this.tab="lesson_studio",d()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),r=Number(l.get("number")||1),{error:c}=await _.from("modules").insert({level_id:Number(l.get("level_id")),number:r,title:String(l.get("title")||"").trim(),title_ar:String(l.get("title_ar")||"").trim()||null,status:String(l.get("status")||"draft"),sort:r});this.flash=c?`Ошибка: ${c.message}`:"✓ Модуль создан!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),r=Number(l.get("number")||1),{error:c}=await _.from("chapters").insert({module_id:Number(l.get("module_id")),number:r,title:String(l.get("title")||"").trim(),theme:String(l.get("theme")||"").trim()||null,status:String(l.get("status")||"draft"),sort:r});this.flash=c?`Ошибка: ${c.message}`:"✓ Глава создана!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),r=Number(l.get("number")||1),c=String(l.get("lesson_type")||"standard"),{data:p,error:m}=await _.from("lessons").insert({chapter_id:Number(l.get("chapter_id")),number:r,title:String(l.get("title")||"").trim(),title_ar:String(l.get("title_ar")||"").trim()||null,lesson_type:c,status:"draft",sort:r}).select("id").single();if(m||!p){this.flash=`Ошибка: ${m?.message||""}`,d();return}await _.from("lesson_sections").insert([{lesson_id:p.id,kind:c==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:p.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:p.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:p.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:p.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=p.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await a.onCurriculumChanged(),d()})}async renderSourcesTab(e,s,a,d){const{sources:n,links:l}=await ai();e.innerHTML=`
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
                ${s.map(r=>`<option value="${r.id}">#${r.id} · ${t(r.title)}</option>`).join("")}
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
        ${n.map(r=>{const c=l.filter(m=>m.source_id===r.id).map(m=>s.find(o=>o.id===m.lesson_id)?.title||`Урок #${m.lesson_id}`),p=r.source_type==="quran"&&r.surah_number&&r.ayah_from?`${String(r.surah_number).padStart(3,"0")}${String(r.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${r.verification_status==="verified"?"ok":"warn"}">
                      ${r.verification_status==="verified"?"✓ Проверено редактором":r.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${t(r.source_type)}</span>
                    ${De(r.audio_url)}
                  </div>
                  <div class="row">
                    ${r.audio_url?`<button type="button" class="icon-btn" data-play-src="${t(r.audio_url)}">${oe}</button>`:""}
                    ${p?`<button type="button" class="btn outline sm" data-mirror-husary="${t(r.id)}" data-ayah-code="${p}">
                             🕌 Загрузить чтение аль-Хусари (${p})
                           </button>`:""}
                    <button type="button" class="btn gold sm" data-studio-src="${t(r.id)}">🎙 Загрузить запись</button>
                  </div>
                </div>

                <h3 style="margin:8px 0 4px">${t(r.title)}</h3>
                <div class="ar" style="font-size:24px;margin:6px 0">${t(r.ar_text)}</div>
                <div class="small">«${t(r.ru_translation)}»</div>
                <div class="small muted" style="margin-top:6px">
                  ${r.source_type==="quran"?`Сура ${r.surah_number} «${t(r.surah_name_ru||"")}», аят ${r.ayah_from}`:`Сборник: ${t(r.collection_name||"—")} № ${t(r.hadith_number||"—")} (${t(r.authenticity_grade||"—")})`}
                  ${c.length?` · Привязан к: <b>${t(c.join(", "))}</b>`:""}
                </div>

                <!-- 6 обязательных пунктов проверки редактора (п. 9.6 ТЗ) -->
                <details style="margin-top:12px">
                  <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                    📋 Лист редакционной проверки (6 пунктов ТЗ п. 9.6) и утверждение публикации
                  </summary>
                  <form class="admin-form-box" data-verify-form="${t(r.id)}">
                    <div class="list-stack" style="gap:6px;margin-bottom:10px">
                      <label class="small"><input type="checkbox" required ${r.verification_status==="verified"?"checked":""} /> 1. Арабский оригинал и огласовки сверены по мусхафу / первоисточнику</label>
                      <label class="small"><input type="checkbox" required ${r.verification_status==="verified"?"checked":""} /> 2. Точно указан первоисточник (сура/аят или сборник/номер)</label>
                      <label class="small"><input type="checkbox" required ${r.verification_status==="verified"?"checked":""} /> 3. Проверена достоверность (слабые/вымышленные хадисы не выдаются за достоверные)</label>
                      <label class="small"><input type="checkbox" name="aqeedah" required ${r.aqeedah_checked?"checked":""} /> 4. Полное соответствие акыде ахлю-с-Сунна валь-Джамаа (понимание праведных предшественников)</label>
                      <label class="small"><input type="checkbox" required ${r.verification_status==="verified"?"checked":""} /> 5. Русский смысловой перевод точен и не искажает смысл</label>
                      <label class="small"><input type="checkbox" required ${r.verification_status==="verified"?"checked":""} /> 6. Оформление библиографической ссылки корректно</label>
                    </div>
                    <div class="field">
                      <label class="small">Заключение / комментарий ответственного редактора *</label>
                      <input name="reviewer_notes" required value="${t(r.reviewer_notes||"")}" placeholder="Сверено по первоисточнику, одобрено к публикации." />
                    </div>
                    <div class="row">
                      <button type="submit" class="btn sm">✓ Подтвердить проверку (Verified)</button>
                      <button type="button" class="btn outline sm" data-set-draft="${t(r.id)}">Вернуть в Draft</button>
                    </div>
                  </form>
                </details>
              </article>
            `}).join("")}
      </div>
    `,e.querySelectorAll("[data-play-src]").forEach(r=>{r.addEventListener("click",()=>{ee.speakArabic("","m",r.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.mirrorHusary||"",p=r.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${p}) в наш Supabase Storage…`,await d();try{const m=await Et({quran_sources:[{source_id:c,ayah_code:p}]});this.flash=m.errors.length?`Ошибка загрузки: ${m.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${p}) сохранена в Supabase Storage!`}catch(m){this.flash=`Ошибка: ${m.message}`}await d()})}),e.querySelectorAll("[data-studio-src]").forEach(r=>{r.addEventListener("click",()=>{const c=n.find(p=>p.id===r.dataset.studioSrc);c&&Me.open({kind:"source",id:c.id,label:c.title,arText:c.ar_text,currentAudioUrl:c.audio_url,disableAiTts:c.source_type==="quran"},()=>d())})}),e.querySelectorAll("[data-verify-form]").forEach(r=>{r.addEventListener("submit",async c=>{c.preventDefault();const p=r.dataset.verifyForm||"",m=new FormData(r),{error:o}=await _.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:a,reviewed_at:new Date().toISOString(),reviewer_notes:String(m.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",p);this.flash=o?`Ошибка верификации: ${o.message}`:"✓ Источник верифицирован и разрешён к публикации!",d()})}),e.querySelectorAll("[data-set-draft]").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.setDraft||"",{error:p}=await _.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",c);this.flash=p?`Ошибка: ${p.message}`:"Источник переведён в статус Draft.",d()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async r=>{r.preventDefault();const c=new FormData(r.currentTarget),m={source_type:String(c.get("source_type")||"quran"),title:String(c.get("title")||"").trim(),ar_text:String(c.get("ar_text")||"").trim(),ru_translation:String(c.get("ru_translation")||"").trim(),surah_number:c.get("surah_number")?Number(c.get("surah_number")):null,surah_name_ru:String(c.get("surah_name_ru")||"").trim()||null,ayah_from:c.get("ayah_from")?Number(c.get("ayah_from")):null,ayah_to:c.get("ayah_from")?Number(c.get("ayah_from")):null,collection_name:String(c.get("collection_name")||"").trim()||null,hadith_number:String(c.get("hadith_number")||"").trim()||null,authenticity_grade:String(c.get("authenticity_grade")||"")||null,bibliography_ref:String(c.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:o,error:g}=await _.from("islamic_sources").insert(m).select("id").single();if(g||!o){this.flash=`Ошибка сохранения источника: ${g?.message||""}`,d();return}const u=Number(c.get("lesson_id")||0);u>0&&await _.from("content_source_links").insert({source_id:o.id,lesson_id:u,target_type:"lesson",target_id:u}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",d()})}async renderTranslationsTab(e,s){const{languages:a,translations:d}=await ii();e.innerHTML=`
      <div class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 8px">🌍 Поддерживаемые языки платформы (п. 10 ТЗ)</h3>
        <div class="row">
          ${a.map(n=>`
            <label class="seg-btn ${n.is_active?"active":""}" style="cursor:pointer">
              <input type="checkbox" data-toggle-lang="${t(n.code)}" ${n.is_active?"checked":""} style="margin-right:6px" />
              ${t(n.name)} (${t(n.code)})
            </label>
          `).join("")}
        </div>
      </div>

      <form id="form-add-tr" class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 10px">+ Добавить / обновить перевод элемента</h3>
        <div class="grid" style="margin-top:0">
          <div class="field">
            <label class="small">Язык</label>
            <select name="lang" class="admin-select">
              ${a.map(n=>`<option value="${t(n.code)}">${t(n.name)} (${t(n.code)})</option>`).join("")}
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
        <h3 style="margin:0 0 10px">Реестр переводов (${d.length})</h3>
        ${d.length===0?'<p class="small muted">Дополнительные переводы на узбекский, татарский и таджикский языки пока не добавлены.</p>':`
          <div class="list-stack">
            ${d.map(n=>`
              <div class="admin-item-row">
                <div>
                  <span class="badge">${t(n.lang)}</span>
                  <span class="badge">${t(n.entity_type)} #${t(n.entity_id)} · ${t(n.field)}</span>
                  <div style="font-weight:700;margin-top:4px">${t(n.text)}</div>
                </div>
                <select
                  class="admin-select"
                  data-tr-entity="${t(n.entity_type)}"
                  data-tr-id="${t(n.entity_id)}"
                  data-tr-field="${t(n.field)}"
                  data-tr-lang="${t(n.lang)}"
                  style="width:auto"
                >
                  <option value="draft" ${n.status==="draft"?"selected":""}>draft</option>
                  <option value="reviewed" ${n.status==="reviewed"?"selected":""}>reviewed</option>
                  <option value="published" ${n.status==="published"?"selected":""}>published</option>
                </select>
              </div>
            `).join("")}
          </div>
        `}
      </section>
    `,e.querySelectorAll("[data-toggle-lang]").forEach(n=>{n.addEventListener("change",async()=>{await _.from("languages").update({is_active:n.checked}).eq("code",n.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",s()})}),e.querySelectorAll("[data-tr-entity]").forEach(n=>{n.addEventListener("change",async()=>{await _.from("translations").update({status:n.value,updated_at:new Date().toISOString()}).eq("entity_type",n.dataset.trEntity||"").eq("entity_id",n.dataset.trId||"").eq("field",n.dataset.trField||"").eq("lang",n.dataset.trLang||""),this.flash="Статус перевода обновлён.",s()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),{error:r}=await _.from("translations").upsert({lang:String(l.get("lang")),entity_type:String(l.get("entity_type")),entity_id:String(l.get("entity_id")).trim(),field:String(l.get("field")).trim(),text:String(l.get("text")).trim(),status:String(l.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=r?`Ошибка: ${r.message}`:"✓ Перевод сохранён!",s()})}renderImportTab(e,s,a,d){const n=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),l=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
كِتَابٌ;книга;кита̄бун;noun;m;كُتُبٌ;ك ت ب
قَلَمٌ;ручка;калямун;noun;m;أَقْلَامٌ;ق ل م`;e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 6px">📥 Массовый импорт контента с защитой Dry-Run (JSON / CSV из Excel)</h3>
        <p class="small muted" style="margin:0 0 14px">
          Перед записью в базу система выполняет полную валидацию каждой строки и показывает таблицу предпросмотра. Если хотя бы в одной строке обнаружена ошибка, запись блокируется до исправления — случайная порча данных исключена (п. 12 ТЗ).
        </p>

        <div class="grid" style="margin-top:0">
          <div class="field">
            <label class="small">Целевой урок</label>
            <select id="imp-lesson" class="admin-select">
              ${s.map(g=>`<option value="${g.id}" ${g.id===this.selectedLessonId?"selected":""}>#${g.id} · ${t(g.title)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label class="small">Что импортируем</label>
            <select id="imp-kind" class="admin-select">
              <option value="words" ${this.importKind==="words"?"selected":""}>Словарь (words)</option>
              <option value="dialog_lines" ${this.importKind==="dialog_lines"?"selected":""}>Реплики диалога (dialog_lines)</option>
              <option value="exercises" ${this.importKind==="exercises"?"selected":""}>Упражнения (exercises)</option>
            </select>
          </div>
          <div class="field">
            <label class="small">Формат файла / текста</label>
            <select id="imp-format" class="admin-select">
              <option value="json" ${this.importFormat==="json"?"selected":""}>JSON</option>
              <option value="csv" ${this.importFormat==="csv"?"selected":""}>CSV (Excel с ; или ,)</option>
            </select>
          </div>
        </div>

        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <input type="file" id="imp-file" accept=".json,.csv,.txt" />
          <button type="button" class="btn outline sm" id="imp-fill-sample">Вставить образец</button>
        </div>

        <textarea id="imp-textarea" class="admin-textarea" rows="8" placeholder="Вставьте сюда JSON или CSV...">${t(this.importRawText)}</textarea>

        <div class="row" style="margin-top:10px">
          <button type="button" class="btn" id="imp-run-dry">🔍 Проверить и показать предпросмотр (Dry-Run)</button>
        </div>
      </section>

      ${this.dryRunReport?`
        <section class="card">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <h3 style="margin:0">Результат предварительной проверки</h3>
              <div class="small muted">
                Всего строк: <b>${this.dryRunReport.total}</b> · Готовы к импорту: <b style="color:var(--ok)">${this.dryRunReport.validCount}</b> · Ошибок: <b style="color:var(--danger)">${this.dryRunReport.errorCount}</b>
              </div>
            </div>
            <button
              type="button"
              class="btn gold"
              id="imp-commit"
              ${this.dryRunReport.errorCount>0||this.dryRunReport.validCount===0?"disabled":""}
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
                ${this.dryRunReport.rows.map(g=>`
                  <tr>
                    <td>${g.rowNum}</td>
                    <td>${g.valid?'<span class="badge ok">✓ OK</span>':'<span class="badge" style="color:var(--danger)">✕ Ошибка</span>'}</td>
                    <td class="ar" style="font-size:20px">${t(g.summaryAr)}</td>
                    <td>${t(g.summaryRu)}</td>
                    <td class="small" style="color:var(--danger)">${t(g.errors.join("; "))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `:""}
    `;const r=e.querySelector("#imp-lesson"),c=e.querySelector("#imp-kind"),p=e.querySelector("#imp-format"),m=e.querySelector("#imp-textarea");r?.addEventListener("change",()=>{this.selectedLessonId=Number(r.value)}),c?.addEventListener("change",()=>{this.importKind=c.value,this.dryRunReport=null,d()}),p?.addEventListener("change",()=>{this.importFormat=p.value,this.dryRunReport=null,d()}),m?.addEventListener("input",()=>{this.importRawText=m.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?l:n,this.dryRunReport=null,d()});const o=e.querySelector("#imp-file");o?.addEventListener("change",async()=>{const g=o.files?.[0];g&&(this.importFormat=g.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await g.text(),this.dryRunReport=null,d())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=ui(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(g){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${g.message}`}d()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const g=await pi(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${g}!`,this.dryRunReport=null,await a.onCurriculumChanged()}catch(g){this.flash=`Ошибка записи в БД: ${g.message}`}d()}})}async renderStatsTab(e,s,a,d){const{profiles:n,counts:l}=await ni(),r=a.filter(c=>c.status==="published").sort((c,p)=>c.number-p.number);e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <div class="card">
          <div class="small muted">Структура программы</div>
          <div style="font-size:28px;font-weight:800">${l.levels} уровней · ${l.lessons} уроков</div>
          <div class="small muted">Модулей: ${l.modules} · Глав: ${l.chapters}</div>
        </div>
        <div class="card">
          <div class="small muted">Учебная база</div>
          <div style="font-size:28px;font-weight:800">${l.words} слов · ${l.exercises} заданий</div>
          <div class="small muted">Верифицированных исламских источников: <b>${l.verifiedSources}</b></div>
        </div>
        <div class="card">
          <div class="small muted">Пользователи</div>
          <div style="font-size:28px;font-weight:800">${n.length}</div>
          <div class="small muted">Администраторы, преподаватели и ученики</div>
        </div>
      </div>

      <section class="card">
        <h3 style="margin:0 0 10px">Управление ролями пользователей (Администратор / Преподаватель / Ученик)</h3>
        <div class="list-stack">
          ${n.map(c=>`
            <div class="admin-item-row">
              <div>
                <b>${t(c.full_name||"Без имени")}</b>
                <div class="small muted">ID: ${t(c.id.slice(0,8))}… · XP: ${c.xp} · Серия: ${c.streak} дн.</div>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap">
                <select class="admin-select" data-level-user="${t(c.id)}" data-level-uname="${t(c.full_name||"Ученик")}" style="width:auto">
                  ${r.map(p=>`<option value="${p.id}" ${p.id===c.current_level_id?"selected":""}>${t(p.title)}</option>`).join("")}
                </select>
                <select class="admin-select" data-role-user="${t(c.id)}" style="width:auto" ${c.id===s?'disabled title="Нельзя снять роль администратора с самого себя"':""}>
                  <option value="student" ${c.role==="student"?"selected":""}>Ученик (student)</option>
                  <option value="teacher" ${c.role==="teacher"?"selected":""}>Преподаватель (teacher)</option>
                  <option value="admin" ${c.role==="admin"?"selected":""}>Администратор (admin)</option>
                </select>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-level-user]").forEach(c=>{c.addEventListener("change",async()=>{const p=c.dataset.levelUser||"",m=c.dataset.levelUname||"Ученик",o=Number(c.value||0),g=r.find(u=>u.id===o)?.title||"выбранный уровень";if(!(!p||!o)){if(!window.confirm(`Перевести пользователя «${m}» на «${g}»?`)){d();return}try{await Ps(p,o),this.flash=`✓ Пользователь «${m}» переведён на «${g}».`}catch(u){this.flash=`Ошибка изменения уровня: ${u.message}`}d()}})}),e.querySelectorAll("[data-role-user]").forEach(c=>{c.addEventListener("change",async()=>{try{await li(c.dataset.roleUser||"",c.value),this.flash="Роль пользователя успешно обновлена."}catch(p){this.flash=`Ошибка изменения роли: ${p.message}`}d()})})}}const gi=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],vi=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function yt(i){const e=[...i];for(let s=e.length-1;s>0;s--){const a=Math.floor(Math.random()*(s+1));[e[s],e[a]]=[e[a],e[s]]}return e}function Pe(i){return/[\u0600-\u06FF]/.test(i)}function bi(i){const e=P.prefs.lang,s={ar2ru:"ex_type_ar2ru",ru2ar:"ex_type_ru2ar",listen_pick:"ex_type_listen",build_sentence:"ex_type_build",fill_blank:"ex_type_fill",compose_sentence:"ex_type_compose",matching:"ex_type_match",grammar_choice:"ex_type_grammar",dialog_comprehension:"ex_type_dlg_comp",reading_comprehension:"ex_type_read_comp",translate_sentence:"ex_type_translate",writing_prompt:"ex_type_writing",pronunciation_repeat:"ex_type_pron"};return s[i]?q(e,s[i]):i}class Ue{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;tilesPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,s){const a=s.exercises;if(!a.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(a[0],s.finalCheckMode);const d=()=>{if(this.index>=a.length){this.renderSummary(e,a.length,s,()=>{this.mount(e,s)});return}const n=a[this.index],l=Math.round(this.index/a.length*100),r=s.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${r?t(q(P.prefs.lang,"ex_final_badge")):t(bi(n.type))}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} / ${a.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${l}%"></i></div>

          <h3 class="ex-prompt">${t(n.prompt_ru)}</h3>

          ${this.renderPromptStimulus(n,s)}
          ${this.renderInteractiveArea(n,s)}
          ${this.renderFeedbackAndActions(n,s,a.length)}
        </div>
      `,this.bindEvents(e,n,s,d),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};d()}prepareQuestion(e,s){this.answered=null,this.lastExpected="",this.selectedOption=null,this.tilesPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const a=e.payload;if(e.type==="build_sentence"||e.type==="compose_sentence"){const d=a.target_tokens||[],n=a.distractors||[];this.tilesPool=yt([...d,...n])}else if(e.type==="dictation"){const d=a.tiles||[];this.tilesPool=s?[]:yt(d)}else if(e.type==="matching"){const d=a.pairs||[];this.matchRightPool=yt(d.map(n=>n.right))}if(e.type==="listen_pick"||e.type==="dictation"){const d=String(a.tts_text||e.prompt_ar||"");(d||e.audio_url)&&window.setTimeout(()=>{ee.speakArabic(d,"m",e.audio_url)},220)}}renderPromptStimulus(e,s){const a=n=>q(P.prefs.lang,n),d=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const n=String(d.tts_text||e.prompt_ar||"");return`
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${t(n)}">
            ${oe} <span>${t(a("ex_play_audio"))}</span>
          </button>
        </div>
      `}if(e.type==="reading_comprehension"&&e.prompt_ar){const n=!s.finalCheckMode&&d.passage_ru?String(d.passage_ru):"";return`
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">${t(a("ex_reading_text"))}</span>
            ${e.audio_url?`<button type="button" class="btn outline sm" data-play-stimulus="${t(e.prompt_ar)}">${oe} <span>${t(a("ex_play_text"))}</span></button>`:""}
          </div>
          <div class="ar" style="font-size:24px">${t(ie(e.prompt_ar,s.harakatMode))}</div>
          ${n?`<div class="small muted" style="margin-top:8px">${t(n)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const n=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${t(ie(e.prompt_ar,s.harakatMode))}</span>
          ${n?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${t(e.prompt_ar)}">
                   ${oe}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,s){const a=e.payload,d=this.answered!==null;if(Array.isArray(a.options)){const n=a.options,l=Number(a.correct??0);return`
        <div class="options-grid">
          ${n.map((r,c)=>{let p="opt-btn";this.selectedOption===c&&(p+=" selected"),d&&!s.finalCheckMode&&(c===l?p+=" correct":c===this.selectedOption&&(p+=" wrong"));const m=Pe(r)?`<span class="ar" style="font-size:22px">${t(ie(r,s.harakatMode))}</span>`:t(r);return`<button type="button" class="${p}" data-opt="${c}" ${d?"disabled":""}>${m}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((n,l)=>`<button type="button" class="word-tile active" data-unpick="${l}" ${d?"disabled":""}>${t(ie(this.tilesPool[n],s.harakatMode))}</button>`).join(""):`<span class="small muted" dir="ltr">${t(q(P.prefs.lang,"ex_tap_order"))}</span>`}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((n,l)=>{const r=this.builtIndices.includes(l);return`<button type="button" class="word-tile ${r?"used":""}" data-pick-tile="${l}" ${r||d?"disabled":""}>${t(ie(n,s.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const n=a.pairs||[],l=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${n.map((r,c)=>{const p=this.matchedPairs.has(c);return`
                  <button type="button" class="match-item ${this.matchLeftPick===c?"active":""} ${p?"matched":""}" data-match-left="${c}" ${d?"disabled":""}>
                    ${Pe(r.left)?`<span class="ar" style="font-size:21px">${t(r.left)}</span>`:t(r.left)}
                    ${p?`<span class="match-tag">#${c+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((r,c)=>{let p=null;for(const[m,o]of this.matchedPairs.entries())o===c&&(p=m+1);return`
                  <button type="button" class="match-item ${l.has(c)?"matched":""}" data-match-right="${c}" ${d?"disabled":""}>
                    ${p?`<span class="match-tag">#${p}</span>`:""}
                    ${Pe(r)?`<span class="ar" style="font-size:21px">${t(r)}</span>`:t(r)}
                  </button>
                `}).join("")}
          </div>
        </div>
      `}if(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"){const n=!s.finalCheckMode&&Array.isArray(a.hint_words)?a.hint_words:[];return`
        <div class="writing-area">
          <textarea
            id="ar-input"
            class="ar ar-textarea"
            dir="rtl"
            rows="2"
            placeholder="اُكْتُبْ هُنا..."
            ${d?"disabled":""}
          >${t(this.textAnswer)}</textarea>

          ${e.type==="dictation"&&this.tilesPool.length?`<div class="small muted" style="margin-top:10px">Слоги для сборки слова:</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool.map(l=>`<button type="button" class="word-tile" data-insert-syllable="${t(l)}" ${d?"disabled":""}><span class="ar">${t(l)}</span></button>`).join("")}
                 </div>`:""}

          ${n.length?`<div class="small muted" style="margin-top:10px">Опорные слова (нажмите для вставки):</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${n.map(l=>`<button type="button" class="word-tile" data-insert-word="${t(l.trim())}" ${d?"disabled":""}><span class="ar">${t(l.trim())}</span></button>`).join("")}
                 </div>`:""}

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen?"open":""}>
            <summary class="small muted" style="cursor:pointer;user-select:none">${t(q(P.prefs.lang,"ex_kbd"))}</summary>
            <div class="ar-kbd" dir="rtl">
              ${gi.map(l=>`<button type="button" class="kbd-key ar" data-kbd="${l}" ${d?"disabled":""}>${l}</button>`).join("")}
              ${vi.map(l=>`<button type="button" class="kbd-key ar" title="${t(l.title)}" data-kbd="${l.char}" ${d?"disabled":""}>${l.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${d?"disabled":""}>${t(q(P.prefs.lang,"ex_space"))}</button>
              <button type="button" class="kbd-key" data-kbd="BACK" ${d?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" data-kbd="CLEAR" ${d?"disabled":""}>${t(q(P.prefs.lang,"ex_clear"))}</button>
            </div>
          </details>
        </div>
      `}if(e.type==="pronunciation_repeat"){const n=String(a.target_ru||"");return`
        <div class="speak-box">
          ${n?`<p class="muted small" style="margin:0 0 12px">Транскрипция: <b>${t(n)}</b></p>`:""}
          <div class="row" style="justify-content:center">
            <button type="button" class="btn outline" id="rec-toggle">🎙 Записать свой голос</button>
          </div>
          ${this.recordedAudioUrl?`<div style="margin-top:12px"><audio controls src="${t(this.recordedAudioUrl)}" style="width:100%;max-width:340px"></audio></div>`:'<p class="small muted" style="margin:10px 0 0">Послушайте образец, повторите вслух 2–3 раза и нажмите «Проверить».</p>'}
        </div>
      `}return""}renderFeedbackAndActions(e,s,a){const d=l=>q(P.prefs.lang,l),n=this.canSubmitCurrent(e);return this.answered===null?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-submit" style="width:100%" ${n?"":"disabled"}>
            ${t(s.finalCheckMode?d("ex_accept"):d("ex_check"))}
          </button>
        </div>
      `:s.finalCheckMode?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-next" style="width:100%">
            ${t(this.index+1<a?d("ex_next_q"):d("ex_finish"))}
          </button>
        </div>
      `:`
      <div class="feedback-box ${this.answered?"ok":"bad"}">
        <b>${t(this.answered?d("ex_ok"):d("ex_wrong"))}</b>
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">${t(d("ex_right_answer"))}: <b class="${Pe(this.lastExpected)?"ar":""}">${t(this.lastExpected)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${t(e.explanation)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${t(this.index+1<a?d("quiz_next"):d("ex_show_result"))}
        </button>
      </div>
    `}canSubmitCurrent(e){const s=e.payload;if(Array.isArray(s.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const a=s.pairs||[];return this.matchedPairs.size===a.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const s=e.payload;let a=!1,d="",n="";if(Array.isArray(s.options)){const l=s.options,r=Number(s.correct??0);d=this.selectedOption!==null?l[this.selectedOption]:"—",n=l[r]??"",a=this.selectedOption===r}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const l=(s.target_tokens||[]).join(" ");d=this.builtIndices.map(r=>this.tilesPool[r]).join(" "),n=l,a=Te(d)===Te(l)}else if(e.type==="matching"){const l=s.pairs||[];a=l.every((r,c)=>{const p=this.matchedPairs.get(c);return p!==void 0&&this.matchRightPool[p]===r.right}),d=a?"Все пары верны":"Допущена ошибка в сопоставлении пар",n=l.map(r=>`${r.left} → ${r.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const l=s.accepted||[];d=this.textAnswer.trim(),n=l[0]||"";const r=Te(d);a=l.some(c=>Te(c)===r)}else if(e.type==="writing_prompt"){const l=Number(s.min_words||2),r=s.required_any||[];d=this.textAnswer.trim(),n=String(s.sample_answer||"");const c=Te(d),p=c.split(" ").filter(Boolean).length,m=r.length===0||r.some(o=>c.includes(Te(o)));a=p>=l&&m}else e.type==="pronunciation_repeat"&&(a=!0);this.answered=a,this.lastExpected=n,a?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:d,expected:n,explanation:e.explanation})}bindEvents(e,s,a,d){e.querySelectorAll("[data-play-stimulus]").forEach(p=>{p.addEventListener("click",()=>{ee.speakArabic(p.dataset.playStimulus||"","m",s.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(p=>{p.addEventListener("click",()=>{this.selectedOption=Number(p.dataset.opt),d()})}),e.querySelectorAll("[data-pick-tile]").forEach(p=>{p.addEventListener("click",()=>{this.builtIndices.push(Number(p.dataset.pickTile)),d()})}),e.querySelectorAll("[data-unpick]").forEach(p=>{p.addEventListener("click",()=>{this.builtIndices.splice(Number(p.dataset.unpick),1),d()})}),e.querySelectorAll("[data-match-left]").forEach(p=>{p.addEventListener("click",()=>{const m=Number(p.dataset.matchLeft);this.matchedPairs.has(m)?this.matchedPairs.delete(m):this.matchLeftPick=m,d()})}),e.querySelectorAll("[data-match-right]").forEach(p=>{p.addEventListener("click",()=>{const m=Number(p.dataset.matchRight);if(this.matchLeftPick!==null){for(const[o,g]of this.matchedPairs.entries())g===m&&this.matchedPairs.delete(o);this.matchedPairs.set(this.matchLeftPick,m),this.matchLeftPick=null,d()}})});const n=e.querySelector("#ar-input"),l=e.querySelector("#ar-kbd-details");l&&l.addEventListener("toggle",()=>{this.keyboardOpen=l.open});const r=(p,m)=>{if(this.textAnswer=p,n){n.value=p;const g=m??p.length;n.focus();try{n.setSelectionRange(g,g)}catch{}}const o=e.querySelector("#ex-submit");o&&(o.disabled=!this.canSubmitCurrent(s))};n&&n.addEventListener("input",()=>{this.textAnswer=n.value;const p=e.querySelector("#ex-submit");p&&(p.disabled=!this.canSubmitCurrent(s))}),e.querySelectorAll("[data-insert-word]").forEach(p=>{p.addEventListener("mousedown",m=>m.preventDefault()),p.addEventListener("click",()=>{const m=(p.dataset.insertWord||"").trim();if(!m)return;const o=n?n.value:this.textAnswer,g=n?n.selectionStart??o.length:o.length,u=n?n.selectionEnd??o.length:o.length,h=o.slice(0,g),b=o.slice(u),y=h.length>0&&!/\s$/.test(h),f=b.length===0||!/^\s/.test(b),L=`${y?" ":""}${m}${f?" ":""}`,S=h+L+b;r(S,h.length+L.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(p=>{p.addEventListener("mousedown",m=>m.preventDefault()),p.addEventListener("click",()=>{const m=p.dataset.insertSyllable||"";if(!m)return;const o=n?n.value:this.textAnswer,g=n?n.selectionStart??o.length:o.length,u=n?n.selectionEnd??o.length:o.length,h=o.slice(0,g),b=o.slice(u),y=h+m+b;r(y,h.length+m.length)})}),e.querySelectorAll("[data-kbd]").forEach(p=>{p.addEventListener("mousedown",m=>m.preventDefault()),p.addEventListener("click",()=>{const m=p.dataset.kbd||"",o=n?n.value:this.textAnswer,g=n?n.selectionStart??o.length:o.length,u=n?n.selectionEnd??o.length:o.length;if(m==="CLEAR"){r("",0);return}if(m==="BACK"){if(g!==u){const f=o.slice(0,g)+o.slice(u);r(f,g)}else if(g>0){const f=Array.from(o.slice(0,g));f.pop();const L=f.join("");r(L+o.slice(u),L.length)}return}const h=o.slice(0,g),b=o.slice(u),y=h+m+b;r(y,h.length+m.length)})});const c=e.querySelector("#rec-toggle");c&&c.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{const p=await navigator.mediaDevices.getUserMedia({audio:!0}),m=new MediaRecorder(p),o=[];m.ondataavailable=g=>o.push(g.data),m.onstop=()=>{p.getTracks().forEach(u=>u.stop());const g=new Blob(o,{type:m.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(g),d()},this.mediaRecorder=m,m.start(),c.textContent="■ Остановить запись"}catch{c.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(s),a.finalCheckMode&&(this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],!0)),d()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],a.finalCheckMode),d(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,s,a,d){const n=s>0?Math.round(this.correctCount/s*100):100,l=n>=90;a.onComplete&&a.onComplete(n,this.mistakes);const r=P.prefs.lang,c=p=>q(r,p);e.innerHTML=`
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${l?"ok":"warn"}">
          ${t(a.finalCheckMode?c(l?"ex_golden_badge":"ex_check_done_badge"):c("ex_practice_done_badge"))}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${n}%</div>
        <p class="muted" style="margin:0 0 16px">
          ${t(c("ex_correct_of").replace("{ok}",String(this.correctCount)).replace("{tot}",String(s)))}
          ${a.finalCheckMode&&!l?` ${t(c("ex_golden_hint"))}`:""}
        </p>
        <div class="row" style="justify-content:center">
          <button type="button" class="btn" id="ex-restart">${t(c("srs_train_again"))}</button>
        </div>
      </div>

      ${this.mistakes.length?`
        <h3 style="margin:22px 0 10px">${t(c("ex_mistakes_title").replace("{n}",String(this.mistakes.length)))}</h3>
        <div class="list-stack">
          ${this.mistakes.map(p=>`
            <div class="card">
              <div style="font-weight:700;margin-bottom:6px">${t(p.prompt)}</div>
              <div class="small muted">${t(c("ex_your_answer"))}: <span style="color:var(--danger)">${t(p.yours)}</span></div>
              <div class="small">${t(c("ex_correct_answer"))}: <b class="${Pe(p.expected)?"ar":""}">${t(p.expected)}</b></div>
              ${p.explanation?`<div class="small muted" style="margin-top:6px">${t(p.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",d)}}const ns='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',ls='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',rs='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',os='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',ds='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',fi='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',Hs='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',Ds='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',yi='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',_i='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',$i='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',wi='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',xi='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',ue='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',qt='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function cs(i){const e=P.prefs.lang;return i==="placement"?q(e,"ex_scope_placement"):i==="chapter"?q(e,"ex_scope_chapter"):i==="module"?q(e,"ex_scope_module"):i==="level"?q(e,"ex_scope_level"):q(e,"ex_scope_custom")}async function us(i){const[e,s,a,d,n]=await Promise.all([_.from("exams").select("*").order("created_at",{ascending:!0}),_.from("levels").select("*").order("number"),_.from("modules").select("id, level_id, status"),_.from("chapters").select("id, module_id, status"),i?_.from("exam_attempts").select("*").eq("student_id",i).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(e.error)throw e.error;const l=(s.data??[]).filter(h=>h.status==="published"),r=new Set(l.map(h=>h.id)),c=new Set((a.data??[]).filter(h=>h.status==="published"&&r.has(h.level_id)).map(h=>h.id)),p=new Set((d.data??[]).filter(h=>h.status==="published"&&c.has(h.module_id)).map(h=>h.id)),m=(e.data??[]).filter(h=>h.status==="published"&&(h.level_id===null||r.has(h.level_id))&&(h.module_id===null||c.has(h.module_id))&&(h.chapter_id===null||p.has(h.chapter_id))),o=P.prefs.lang;let g=m,u=l;if(o!=="ru"&&(m.length>0||l.length>0)){const h=[...m.map(y=>y.id),...l.map(y=>String(y.id))],{data:b}=await _.from("translations").select("entity_type, entity_id, field, text").eq("lang",o).eq("status","published").in("entity_type",["exam","level"]).in("entity_id",h);if(b?.length){const y=new Map;for(const f of b)f.text&&y.set(`${f.entity_type}:${f.entity_id}:${f.field}`,f.text);g=m.map(f=>({...f,title:y.get(`exam:${f.id}:title`)??f.title})),u=l.map(f=>({...f,title:y.get(`level:${f.id}:title`)??f.title}))}}return{exams:g,attempts:n.data??[],levels:u}}async function ki(i){const{data:e,error:s}=await _.rpc("get_exam_questions",{p_exam_id:i});if(s)throw s;const a=e??[],d=P.prefs.lang;if(d==="ru"||!a.length)return a;const{data:n}=await _.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",d).eq("status","published").in("entity_id",a.map(r=>String(r.id)));if(!n?.length)return a;const l=new Map;for(const r of n)r.text&&l.set(`${r.entity_id}:${r.field}`,r.text);return a.map(r=>({...r,prompt_ru:l.get(`${r.id}:prompt_ru`)??l.get(`${r.id}:text`)??r.prompt_ru,explanation:l.get(`${r.id}:explanation`)??r.explanation,payload:$s(r.payload,l.get(`${r.id}:payload_json`))}))}async function ps(i){const{data:e,error:s}=await _.rpc("submit_exam_attempt",{p_exam_id:i.examId,p_score_pct:i.scorePct,p_answers:i.mistakes,p_breakdown:i.breakdown,p_recommended_level_num:i.recommendedLevelNumber??null});if(s)throw s;return e}async function Si(i){const{error:e}=await _.rpc("apply_placement_level",{p_level_number:i});if(e)throw e}async function Li(i){const{data:e,error:s}=await _.from("exams").insert({scope:i.scope,title:i.title,level_id:i.level_id,module_id:i.module_id,chapter_id:i.chapter_id,group_id:i.group_id??null,student_ids:i.student_ids&&i.student_ids.length>0?i.student_ids:null,config:{question_count:i.question_count},time_limit_min:i.time_limit_min,pass_pct:i.pass_pct,status:i.status,created_by:i.created_by,show_results:!0}).select("id").single();if(s)throw s;return e?.id??null}async function Ei(i){const{error:e}=await _.from("exams").delete().eq("id",i);if(e)throw e}async function qi(i,e,s){const{data:a,error:d}=await _.rpc("count_exam_pool_questions",{p_level_id:i,p_module_id:e,p_chapter_id:s});if(d)throw d;return Number(a??0)}function Ii(i,e,s=!0){const a={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}};let d=0,n=0,l=0,r=0,c=0,p=0,m=0,o=0;for(const y of i){const f=Number(y.payload?.placement_tier??0),L=!e.has(y.prompt_ru);f===0?(n++,L&&d++,a.t0.total++,L&&a.t0.correct++):f===1?(r++,L&&l++,a.t1.total++,L&&a.t1.correct++):f===2?(p++,L&&c++,a.t2.total++,L&&a.t2.correct++):(o++,L&&m++,a.t35.total++,L&&a.t35.correct++)}let g=s?0:1,u=s?"Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.":"Рекомендуем начать с Уровня 1 (Начальный I), чтобы последовательно освоить приветствия, именное предложение, базовые диалоги и словарь.";(!s||n===0||d>=Math.ceil(n*.75))&&(s&&n>0&&(g=1,u="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I)."),r>0&&l>=Math.ceil(r*.75)&&(g=2,u="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",p>0&&c>=Math.ceil(p*.66)&&(g=3,u="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",o>0&&m>=3&&(g=m===o?5:4,u=g===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II)."))));const b=s&&n>0?[a.t0,a.t1,a.t2,a.t35]:[a.t1,a.t2,a.t35];return{recommendedLevelNumber:g,tierScores:b,summaryText:u}}class Ai{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,s){this.stopTimer();const a=d=>q(P.prefs.lang,d);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(a("ex_loading"))}</p></div>`;try{let{exams:d,attempts:n,levels:l}=await us(s.studentId);const r=s.profile?.role==="admin"||s.profile?.role==="teacher";let c=[];if(r&&s.studentId)try{c=(await Os(s.studentId,s.profile?.role==="admin")).filter(h=>!h.archived_at)}catch{c=[]}const p=async()=>{await s.onProfileUpdated();const u=await us(s.studentId);d=u.exams,n=u.attempts,l=u.levels,g()},m=async u=>{const h=s.progression?.isExamUnlocked(u)??{unlocked:!0,reason:null};if(!h.unlocked){this.flash=h.reason||a("ex_card_locked_btn"),g();return}s.onClearFocusExam?.(),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(a("ex_preparing"))}</p></div>`;try{const b=await ki(u.id);if(!b.length){this.flash=a("ex_no_questions"),g();return}this.activeExam=u,this.activeQuestions=b,this.remainingSec=u.time_limit_min*60,o()}catch(b){this.flash=`${a("ex_start_err")}: ${b.message}`,g()}},o=()=>{const u=this.activeExam;if(!u)return;this.stopTimer();const h=T=>{const x=Math.floor(Math.max(0,T)/60),N=Math.max(0,T)%60;return`${String(x).padStart(2,"0")}:${String(N).padStart(2,"0")}`},b=l.some(T=>T.number===0),y=b?u.title:u.title.replace(/Уровни\s*0[–-]5/gi,"Уровни 1–5");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${t(a("ex_abort"))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${t(cs(u.scope))}</span>
              ${u.scope!=="placement"?`<span class="badge warn">${t(a("ex_pass_pct"))}: ${u.pass_pct}%</span>`:`<span class="badge ok">${t(a("ex_placement_badge"))} (${b?"0":"1"}–5)</span>`}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${h(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${t(y)}</h2>
            <p class="small muted" style="margin:0">
              ${t(a("ex_active_hint").replace("{n}",String(this.activeQuestions.length)))}
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),ee.stop(),this.activeExam=null,g()});let f=!1;const L=async(T,x)=>{if(f)return;f=!0,this.stopTimer();const N=e.querySelector("#exam-runner-slot");if(!N)return;if(u.scope==="placement"){try{localStorage.setItem("ar_placement_done","1")}catch{}const G=new Set(x.map(k=>k.prompt)),H=l.some(k=>k.number===0),A=Ii(this.activeQuestions,G,H),$=l.find(k=>k.number===A.recommendedLevelNumber);if(s.studentId)try{await ps({examId:u.id,scorePct:T,mistakes:x.map(k=>({prompt:k.prompt,yours:k.yours,expected:k.expected})),breakdown:{tiers:A.tierScores},recommendedLevelNumber:A.recommendedLevelNumber}),await s.onProfileUpdated()}catch{}const w=document.createElement("div");w.className="card",w.style.marginBottom="16px",w.style.borderColor="var(--brand)",w.innerHTML=`
              <span class="badge ok">${t(a("ex_diag_result"))}</span>
              <h2 style="margin:8px 0 6px">
                ${t(a("ex_diag_rec_start"))}: ${t($?$.title:`L${A.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${t(A.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${A.tierScores.map(k=>{const R=k.total>0?Math.round(k.correct/k.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${t(k.label)}</span>
                          <b>${k.correct} ${t(a("ex_diag_of"))} ${k.total} (${R}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${R}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${s.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ${t(a("ex_diag_apply").replace("{lv}",$?$.title:`L${A.recommendedLevelNumber}`))}
                       </button>`:`<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ${t(a("ex_diag_guest_apply").replace("{lv}",$?$.title:`L${A.recommendedLevelNumber}`))}
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         ${t(a("ex_diag_signin"))}
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">${t(a("ex_back_hub"))}</button>
              </div>
            `,N.prepend(w),w.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{ts(A.recommendedLevelNumber),await Si(A.recommendedLevelNumber),this.activeExam=null;const k=$?$.title:`L${A.recommendedLevelNumber}`;if(await s.onProfileUpdated(),s.onPlacementApplied){s.onPlacementApplied($?.id??null,k);return}this.flash=`${a("ex_diag_applied")}: ${k}!`,await p()}),w.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{ts(A.recommendedLevelNumber),this.activeExam=null;const k=$?$.title:`L${A.recommendedLevelNumber}`;if(s.onPlacementApplied){s.onPlacementApplied($?.id??null,k);return}this.flash=`${a("ex_diag_guest_applied")}: ${k}!`,await p()}),w.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,s.onRequireSignIn()}),w.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,p()});return}const M=T>=u.pass_pct;M&&Ma(u.id);let j=null;if(s.studentId)try{j=await ps({examId:u.id,scorePct:T,mistakes:x.map(G=>({prompt:G.prompt,yours:G.yours,expected:G.expected})),breakdown:{total:this.activeQuestions.length,mistakes:x.length}})}catch{}M&&await s.onProfileUpdated();const z=document.createElement("div");z.className="card",z.style.marginBottom="16px",z.style.borderColor=M?"var(--ok)":"var(--danger)",z.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${M?"ok":"danger-badge"}">
                ${t(a(M?"ex_passed_banner":"ex_failed_banner").replace("{pct}",String(u.pass_pct)))}
              </span>
              ${j?`<span class="small muted">${t(a("ex_attempt_saved").replace("{n}",String(j.attempt_no)))}</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${t(a(M?"ex_passed_desc":"ex_failed_desc"))}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">${t(a("ex_return_list"))}</button>
          `,N.prepend(z),z.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,p()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const T=e.querySelector("#exam-timer-badge");T&&(T.textContent=`⏱ ${h(this.remainingSec)}`,this.remainingSec<=60&&(T.classList.remove("ok"),T.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),L(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}]))},1e3);const S=e.querySelector("#exam-runner-slot");S&&new Ue().mount(S,{exercises:this.activeQuestions,harakatMode:s.harakatMode,finalCheckMode:!0,onComplete:L})},g=()=>{const u=l.some(E=>E.number===0),h=l[0]?.number??(u?0:1),b=d.filter(E=>E.scope!=="placement"),y=this.scopeFilter==="all"?b:b.filter(E=>E.scope===this.scopeFilter),f=s.profile?.role==="admin"||s.profile?.role==="teacher",L=[...l].sort((E,W)=>E.number-W.number),S=new Map(L.map(E=>[E.id,E.number])),T=[...s.overview?.modules??[]].filter(E=>E.status==="published").sort((E,W)=>{const F=S.get(E.level_id)??99,B=S.get(W.level_id)??99;return F!==B?F-B:(E.sort??E.number)-(W.sort??W.number)}),x=new Map(T.map(E=>[E.id,E])),N=[...s.overview?.chapters??[]].filter(E=>E.status==="published").sort((E,W)=>{const F=x.get(E.module_id),B=x.get(W.module_id),Q=F?S.get(F.level_id)??99:99,Z=B?S.get(B.level_id)??99:99;if(Q!==Z)return Q-Z;const ae=F?F.sort??F.number:99,O=B?B.sort??B.number:99;return ae!==O?ae-O:(E.sort??E.number)-(W.sort??W.number)}),M=E=>['<option value="">Все модули</option>',...(E?T.filter(F=>F.level_id===E):T).map(F=>{const B=S.get(F.level_id),Q=!E&&B!==void 0?`L${B} · `:"";return`<option value="${F.id}">${t(Q+F.title)}</option>`})].join(""),j=(E,W)=>['<option value="">Все главы выбранного уровня/модуля</option>',...N.filter(B=>{const Q=x.get(B.module_id);return!(W&&B.module_id!==W||E&&Q?.level_id!==E)}).map(B=>{const Q=x.get(B.module_id),Z=Q?S.get(Q.level_id):void 0,ae=!E&&Z!==void 0?`L${Z} · `:"";return`<option value="${B.id}">${t(ae+B.title)}</option>`})].join(""),z=s.focusExamId?b.find(E=>E.id===s.focusExamId):void 0,G=z?s.progression?.isExamUnlocked(z)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(this.flash)}</b></div>`:""}

          ${z&&G?.unlocked?`
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">${t(a("ex_ready_badge"))}</span>
                <h3 style="margin:6px 0 2px">${t(z.title)}</h3>
                <div class="small muted">${t(a("ex_ready_desc").replace("{min}",String(z.time_limit_min)).replace("{pct}",String(z.pass_pct)))}</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${t(z.id)}">${t(a("ex_start_now"))}</button>
            </div>
          `:""}

          <!-- Фильтры экзаменов + конструктор для преподавателя/админа (Часть 8 ТЗ) -->
          <div class="row" style="justify-content:space-between;margin-bottom:14px">
            <div class="row" style="gap:6px">
              <button type="button" class="seg-btn ${this.scopeFilter==="all"?"active":""}" data-ex-filter="all">
                ${t(a("ex_filter_all"))} (${b.length})
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="chapter"?"active":""}" data-ex-filter="chapter">
                ${t(a("ex_filter_chapter"))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="module"?"active":""}" data-ex-filter="module">
                ${t(a("ex_filter_module"))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="level"?"active":""}" data-ex-filter="level">
                ${t(a("ex_filter_level"))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="group_custom"?"active":""}" data-ex-filter="group_custom">
                ${t(a("ex_filter_custom"))}
              </button>
            </div>
          </div>

          ${f?`
            <details class="card" style="margin-bottom:16px">
              <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
                + Создать новый экзамен (для главы, модуля, уровня или авторский срез преподавателя)
              </summary>
              <form id="form-create-exam" class="admin-form-box">
                <div class="grid" style="margin-top:0">
                  <div class="field">
                    <label class="small">Вид экзамена</label>
                    <select name="scope" class="admin-select">
                      <option value="group_custom" selected>Авторский экзамен преподавателя</option>
                      <option value="chapter">Экзамен после главы</option>
                      <option value="module">Экзамен после модуля</option>
                      <option value="level">Итоговый экзамен уровня</option>
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к уровню</label>
                    <select name="level_id" id="ex-create-level" class="admin-select">
                      <option value="">Любой уровень</option>
                      ${L.map(E=>`<option value="${E.id}">${t(E.title)}</option>`).join("")}
                    </select>
                  </div>
                </div>
                <div class="grid" style="margin-top:0">
                  <div class="field">
                    <label class="small">Привязка к модулю (необязательно)</label>
                    <select name="module_id" id="ex-create-module" class="admin-select">
                      ${M(null)}
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к главе (необязательно)</label>
                    <select name="chapter_id" id="ex-create-chapter" class="admin-select">
                      ${j(null,null)}
                    </select>
                  </div>
                </div>
                <div class="field">
                  <label class="small">Название экзамена *</label>
                  <input name="title" required placeholder="Например: Контрольный срез по Модулю 1.1" />
                </div>
                <div class="grid" style="margin-top:0">
                  <div class="field">
                    <label class="small">Кол-во случайных вопросов (до 100)</label>
                    <input name="question_count" id="ex-create-qcount" type="number" min="3" max="100" value="10" required />
                    <div id="ex-pool-hint" class="small muted" style="margin-top:4px">Подсчёт доступных вопросов…</div>
                  </div>
                  <div class="field">
                    <label class="small">Лимит времени (мин.)</label>
                    <input name="time_limit_min" type="number" min="5" max="120" value="15" required />
                  </div>
                  <div class="field">
                    <label class="small">Проходной балл (%)</label>
                    <input name="pass_pct" type="number" min="50" max="100" value="80" required />
                  </div>
                </div>
                ${c.length>0?`
                  <div class="field">
                    <label class="small">Кому назначить экзамен</label>
                    <select name="group_id" id="ex-create-group" class="admin-select">
                      <option value="">Всем ученикам (общий экзамен)</option>
                      ${c.map(E=>`<option value="${E.id}">${t(E.name)}</option>`).join("")}
                    </select>
                  </div>
                  <div id="ex-create-students-wrap" style="display:none;margin-bottom:12px;padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--bg)">
                    <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                      <span class="small" id="ex-students-summary" style="font-weight:700">Вся группа (или отметьте конкретных учеников)</span>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" id="ex-students-clear">Вся группа</button>
                        <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" id="ex-students-all">Отметить всех</button>
                      </div>
                    </div>
                    <div id="ex-create-students-list" style="display:grid;gap:6px;max-height:200px;overflow-y:auto"></div>
                    <label class="row small" style="margin-top:10px;padding-top:8px;border-top:1px solid var(--border);cursor:pointer;gap:8px">
                      <input type="checkbox" name="notify_students" checked />
                      <span>Отправить уведомление в колокольчик выбранным ученикам / группе</span>
                    </label>
                  </div>
                `:""}
                <button type="submit" class="btn sm">Опубликовать экзамен</button>
              </form>
            </details>
          `:""}

          <!-- Список экзаменов -->
          <div class="grid" style="margin-top:0">
            ${y.map(E=>{const W=n.filter(ae=>ae.exam_id===E.id),F=W.reduce((ae,O)=>Math.max(ae,O.score_pct??0),0),B=W.some(ae=>ae.passed)||!!s.progression?.passedExamIds.has(E.id),Q=E.config?.question_count??10,Z=s.progression?.isExamUnlocked(E)??{unlocked:!0,reason:null};return`
                  <article class="card ${Z.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${t(cs(E.scope))}</span>
                        <div class="row" style="gap:6px">
                          ${Z.unlocked?B?`<span class="badge ok">${t(a("ex_passed_badge"))}${F>0?` · ${F}%`:""}</span>`:W.length>0?`<span class="badge warn">${t(a("ex_best_badge"))}: ${F}%</span>`:"":`<span class="badge lock-badge">${ue} <span>${t(a("home_in_order"))}</span></span>`}
                          ${f&&E.scope==="group_custom"?`<button type="button" class="btn outline sm" style="padding:2px 8px" title="Удалить авторский экзамен" data-del-exam="${t(E.id)}" data-del-exam-title="${t(E.title)}">🗑</button>`:""}
                        </div>
                      </div>
                      <h3 style="margin:10px 0 6px">${t(E.title)}</h3>
                      ${f&&E.group_id?`<div class="small muted" style="margin:0 0 6px">👥 ${t(c.find(ae=>ae.id===E.group_id)?.name||"Учебная группа")}${E.student_ids&&E.student_ids.length>0?` · лично для ${E.student_ids.length} уч.`:" · вся группа"}</div>`:""}
                      <p class="small muted" style="margin:0 0 12px">
                        ${t(a("ex_card_meta").replace("{q}",String(Q)).replace("{m}",String(E.time_limit_min)).replace("{p}",String(E.pass_pct)))}
                      </p>
                      ${!Z.unlocked&&Z.reason?`<div class="gate-lock-note" style="margin:0 0 12px">${ue} <span>${t(Z.reason)}</span></div>`:""}
                    </div>
                    <button
                      type="button"
                      class="btn ${Z.unlocked?B?"outline":"":"outline"} sm"
                      data-start-exam="${t(E.id)}"
                      ${Z.unlocked?"":"disabled"}
                    >
                      ${t(Z.unlocked?W.length>0||B?a("ex_card_retake_btn"):a("ex_card_start_btn"):a("ex_card_locked_btn"))}
                    </button>
                  </article>
                `}).join("")}
          </div>

          <!-- История попыток экзаменов ученика -->
          <section class="card" style="margin-top:22px">
            <h3 style="margin:0 0 10px">${t(a("ex_history_title"))} (${n.length})</h3>
            ${s.studentId?n.length===0?`<p class="small muted" style="margin:0">${t(a("ex_history_empty"))}</p>`:`
              <div class="table-wrap">
                <table class="gram-table">
                  <thead>
                    <tr>
                      <th>${t(a("ex_col_exam"))}</th>
                      <th>${t(a("ex_col_try"))}</th>
                      <th>${t(a("ex_col_res"))}</th>
                      <th>${t(a("ex_col_status"))}</th>
                      <th>${t(a("ex_col_date"))}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${n.map(E=>{const W=d.find(Q=>Q.id===E.exam_id),F=E.recommended_level_id?l.find(Q=>Q.id===E.recommended_level_id):void 0,B=E.finished_at?new Date(E.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${t(W?.title||a("ex_default_name"))}</b></td>
                            <td>#${E.attempt_no}</td>
                            <td><b>${E.score_pct??0}%</b></td>
                            <td>
                              ${W?.scope==="placement"?`<span class="badge ok">${t(a("ex_rec_badge"))}: ${t(F?.code||`L${h}`)}</span>`:E.passed?`<span class="badge ok">${t(a("ex_status_passed"))}</span>`:`<span class="badge danger-badge">${t(a("ex_status_failed"))}</span>`}
                            </td>
                            <td class="small muted">${t(B)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:`<p class="small muted" style="margin:0">${t(a("auth_desc_signin"))}</p>`}
          </section>
        `,e.querySelectorAll("[data-ex-filter]").forEach(E=>{E.addEventListener("click",()=>{this.scopeFilter=E.dataset.exFilter||"all",g()})}),e.querySelectorAll("[data-start-exam]").forEach(E=>{E.addEventListener("click",()=>{const W=d.find(F=>F.id===E.dataset.startExam);W&&m(W)})});const H=e.querySelector("#ex-create-level"),A=e.querySelector("#ex-create-module"),$=e.querySelector("#ex-create-chapter"),w=e.querySelector("#ex-create-qcount"),k=e.querySelector("#ex-pool-hint"),R=async()=>{if(!k||!w)return;const E=Number(H?.value||0)||null,W=Number(A?.value||0)||null,F=Number($?.value||0)||null;k.textContent="Подсчёт доступных вопросов…";try{const B=await qi(E,W,F),Q=Math.max(3,Math.min(100,B));w.max=String(Q),B>0&&Number(w.value)>Q&&(w.value=String(Q)),B===0?k.innerHTML='<span style="color:var(--danger)">В выбранной области пока нет опубликованных вопросов.</span>':B>=100?k.innerHTML=`Доступно вопросов: <b style="color:var(--ok)">${B}</b> (можно задать до 100)`:k.innerHTML=`Доступно вопросов: <b style="color:var(--brand)">${B}</b> (максимум здесь: ${B})`}catch{k.textContent="Можно задать от 3 до 100 вопросов."}};f&&R(),H?.addEventListener("change",()=>{const E=Number(H.value)||null;A&&(A.innerHTML=M(E)),$&&($.innerHTML=j(E,null)),R()}),A?.addEventListener("change",()=>{const E=Number(H?.value||0)||null,W=Number(A.value)||null;$&&($.innerHTML=j(E,W)),R()}),$?.addEventListener("change",()=>{R()});const Y=e.querySelector("#ex-create-group"),D=e.querySelector("#ex-create-students-wrap"),I=e.querySelector("#ex-create-students-list"),J=e.querySelector("#ex-students-summary"),se=new Set,te=()=>{J&&(se.size===0?(J.textContent="Вся группа (или отметьте конкретных 1, 2, 3… учеников)",J.style.color="var(--ink)"):(J.textContent=`✓ Назначено лично выбранным ученикам: ${se.size} чел.`,J.style.color="var(--brand)"))};Y?.addEventListener("change",async()=>{const E=Y.value;if(se.clear(),te(),!E){D&&(D.style.display="none"),I&&(I.innerHTML="");return}D&&(D.style.display=""),I&&(I.innerHTML='<span class="small muted">Загрузка списка учеников…</span>');try{const W=await kt(E);if(!I)return;if(!W.length){I.innerHTML='<span class="small muted">В этой группе пока нет учеников.</span>';return}I.innerHTML=W.map(F=>`
                  <label class="row small" style="gap:8px;cursor:pointer">
                    <input type="checkbox" class="ex-student-cb" value="${t(F.student_id)}" style="width:16px;height:16px;accent-color:var(--brand)" />
                    <span><b>${t(F.full_name||"Ученик")}</b> <span class="muted">(${t(F.level_title||"L0")})</span></span>
                  </label>
                `).join(""),I.querySelectorAll(".ex-student-cb").forEach(F=>{F.addEventListener("change",()=>{F.checked?se.add(F.value):se.delete(F.value),te()})})}catch(W){I&&(I.innerHTML=`<span class="small" style="color:var(--danger)">Не удалось загрузить учеников: ${t(W.message)}</span>`)}}),e.querySelector("#ex-students-clear")?.addEventListener("click",()=>{se.clear(),I?.querySelectorAll(".ex-student-cb").forEach(E=>{E.checked=!1}),te()}),e.querySelector("#ex-students-all")?.addEventListener("click",()=>{I?.querySelectorAll(".ex-student-cb").forEach(E=>{E.checked=!0,se.add(E.value)}),te()}),e.querySelectorAll("[data-del-exam]").forEach(E=>{E.addEventListener("click",async()=>{const W=E.dataset.delExam||"",F=E.dataset.delExamTitle||"экзамен";if(W&&window.confirm(`Удалить авторский экзамен «${F}»?`))try{await Ei(W),this.flash=`Экзамен «${F}» удалён.`,await p()}catch(B){this.flash=`Ошибка удаления экзамена: ${B.message}`,g()}})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async E=>{E.preventDefault();const W=new FormData(E.currentTarget);try{const F=W.get("chapter_id")?Number(W.get("chapter_id")):null;let B=W.get("module_id")?Number(W.get("module_id")):null,Q=W.get("level_id")?Number(W.get("level_id")):null;if(F&&s.overview){const me=s.overview.chapters.find(ve=>ve.id===F);me&&(B=me.module_id)}if(B&&!Q&&s.overview){const me=s.overview.modules.find(ve=>ve.id===B);me&&(Q=me.level_id)}const Z=String(W.get("title")||"").trim(),ae=String(W.get("group_id")||"").trim()||null,O=ae&&se.size>0?[...se]:null,ye=W.get("notify_students")!==null;if(await Li({scope:String(W.get("scope")||"group_custom"),title:Z,level_id:Q,module_id:B,chapter_id:F,group_id:ae,student_ids:O,question_count:Number(W.get("question_count")||10),time_limit_min:Number(W.get("time_limit_min")||15),pass_pct:Number(W.get("pass_pct")||80),status:"published",created_by:s.studentId}),ae&&ye)try{if(O&&O.length>0)for(const me of O)await St({title:`Назначен экзамен: ${Z}`,body:`Преподаватель назначил вам экзамен «${Z}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"student",audienceRef:me});else await St({title:`Новый экзамен: ${Z}`,body:`Преподаватель открыл экзамен «${Z}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"group",audienceRef:ae})}catch{}this.flash=O&&O.length>0?`✓ Экзамен назначен лично выбранным ученикам (${O.length} чел.)!`:ae?"✓ Экзамен опубликован для выбранной группы!":"✓ Новый экзамен создан и опубликован!",await p()}catch(F){this.flash=`Ошибка создания экзамена: ${F.message}`,g()}})};if(s.autoStartPlacement){s.onClearAutoStartPlacement?.();const u=d.find(h=>h.scope==="placement"&&h.status==="published");if(u){await m(u);return}}g()}catch(d){e.innerHTML=`<div class="card"><p style="color:var(--danger)">${t(a("ex_load_err"))}: ${t(d.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const ms={ru:{title:"Рейтинг группы",week:"Неделя",today:"Сегодня",all:"Всё время",words:"выучено слов",you:"Вы",showAll:"Показать всю группу",showTop:"Свернуть до Топ-5",weekNote:"Очки с понедельника. Каждую неделю рейтинг начинается заново.",todayNote:"Очки, набранные учениками группы за сегодняшний день.",allNote:"Общий рейтинг группы за всё время обучения.",empty:"В группе пока нет участников.",loading:"Загрузка рейтинга…"},tt:{title:"Төркем рейтингы",week:"Атна",today:"Бүген",all:"Бөтен вакыт",words:"өйрәнелгән сүз",you:"Сез",showAll:"Бөтен төркемне күрсәтү",showTop:"Топ-5 кә калдыру",weekNote:"Очколар дүшәмбедән санала. Һәр атна саен рейтинг яңадан башлана.",todayNote:"Төркем укучылары бүген җыйган очколар.",allNote:"Бөтен уку дәверендәге гомуми төркем рейтингы.",empty:"Төркемдә әлегә катнашучылар юк.",loading:"Рейтинг йөкләнә…"},uz:{title:"Guruh reytingi",week:"Hafta",today:"Bugun",all:"Barcha vaqt",words:"oʻrganilgan soʻz",you:"Siz",showAll:"Butun guruhni koʻrsatish",showTop:"Top-5 ga yigʻish",weekNote:"Ballar dushanbadan hisoblanadi. Har hafta reyting qaytadan boshlanadi.",todayNote:"Guruh oʻquvchilari bugun toʻplagan ballar.",allNote:"Barcha oʻqish davridagi umumiy guruh reytingi.",empty:"Guruhda hozircha ishtirokchilar yoʻq.",loading:"Reyting yuklanmoqda…"},"uz-Cyrl":{title:"Гуруҳ рейтинги",week:"Ҳафта",today:"Бугун",all:"Барча вақт",words:"ўрганилган сўз",you:"Сиз",showAll:"Бутун гуруҳни кўрсатиш",showTop:"Топ-5 га йиғиш",weekNote:"Баллар душанбадан ҳисобланади. Ҳар ҳафта рейтинг қайтадан бошланади.",todayNote:"Гуруҳ ўқувчилари бугун тўплаган баллар.",allNote:"Барча ўқиш давридаги умумий гуруҳ рейтинги.",empty:"Гуруҳда ҳозирча иштирокчилар йўқ.",loading:"Рейтинг юкланмоқда…"},tg:{title:"Рейтинги гурӯҳ",week:"Ҳафта",today:"Имрӯз",all:"Ҳама вақт",words:"калимаи омӯхташуда",you:"Шумо",showAll:"Нишон додани тамоми гурӯҳ",showTop:"Ҷамъ кардан то Топ-5",weekNote:"Имтиёзҳо аз рӯзи душанбе ҳисоб мешаванд. Ҳар ҳафта рейтинг аз нав оғоз мешавад.",todayNote:"Имтиёзҳое, ки шогирдони гурӯҳ имрӯз ба даст овардаанд.",allNote:"Рейтинги умумии гурӯҳ барои тамоми давраи омӯзиш.",empty:"Дар гурӯҳ ҳанӯз иштирокчиён нестанд.",loading:"Боркунии рейтинг…"}};function Ti(i){return i===1?"🥇":i===2?"🥈":i===3?"🥉":String(i)}async function Mi(i,e){if(!e){i.innerHTML="";return}const{data:s,error:a}=await _.from("group_members").select("group_id, groups(id, name, archived_at)").eq("student_id",e);if(a||!s?.length){i.innerHTML="";return}const d=[];for(const u of s)u.groups&&!u.groups.archived_at&&d.push({id:u.groups.id,name:u.groups.name});if(!d.length){i.innerHTML="";return}let n=d[0].id,l="week",r=!1,c=[],p=!0;const m=async()=>{p=!0,g();const{data:u,error:h}=await _.rpc("get_group_leaderboard",{p_group_id:n,p_period:l});p=!1,c=!h&&Array.isArray(u)?u:[],g()},o=(u,h,b)=>{const y=b?"border-color:var(--gold);background:rgba(228,173,59,.14)":"border-color:var(--border);background:var(--bg)",f=u.is_me?`${u.full_name} (${h.you})`:u.full_name;return`
      <div class="row" style="justify-content:space-between;padding:10px 14px;border-radius:14px;border:1px solid;${y}">
        <div class="row" style="gap:12px;min-width:0">
          <div style="min-width:26px;text-align:center;font-weight:800;font-size:${u.rank<=3?"18px":"15px"}">
            ${Ti(u.rank)}
          </div>
          <div style="min-width:0">
            <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t(f)}</div>
            <div class="small muted">${t(h.words)}: ${u.words_learned}</div>
          </div>
        </div>
        <div style="font-weight:800;font-size:17px;color:${b?"var(--gold)":"var(--brand)"};flex-shrink:0">
          ${u.xp}
        </div>
      </div>
    `},g=()=>{const u=ms[P.prefs.lang]||ms.ru,h=d.find(S=>S.id===n)??d[0],b=r?c:c.slice(0,5),y=c.find(S=>S.is_me),f=!r&&y&&!b.some(S=>S.is_me),L=l==="week"?u.weekNote:l==="today"?u.todayNote:u.allNote;i.innerHTML=`
      <section class="card" style="margin-top:16px;margin-bottom:16px">
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <h3 style="margin:0;font-size:19px">🏆 ${t(u.title)} «${t(h.name)}»</h3>
          ${d.length>1?`<select id="lb-group-select" class="admin-select" style="width:auto;padding:4px 10px;font-size:13px">
                   ${d.map(S=>`<option value="${S.id}" ${S.id===n?"selected":""}>${t(S.name)}</option>`).join("")}
                 </select>`:""}
        </div>

        <div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap">
          <button type="button" class="seg-btn ${l==="week"?"active":""}" data-lb-period="week">${t(u.week)}</button>
          <button type="button" class="seg-btn ${l==="today"?"active":""}" data-lb-period="today">${t(u.today)}</button>
          <button type="button" class="seg-btn ${l==="all"?"active":""}" data-lb-period="all">${t(u.all)}</button>
        </div>

        ${p?`<p class="small muted" style="margin:0">${t(u.loading)}</p>`:c.length===0?`<p class="small muted" style="margin:0">${t(u.empty)}</p>`:`
          <div class="list-stack" style="gap:8px">
            ${b.map(S=>o(S,u,S.is_me)).join("")}
            ${f&&y?`<div style="margin-top:4px">${o(y,u,!0)}</div>`:""}
          </div>
          ${c.length>5?`<button type="button" class="btn outline sm" id="lb-toggle-all" style="margin-top:10px;width:100%">
                   ${t(r?u.showTop:`${u.showAll} (${c.length})`)}
                 </button>`:""}
          <p class="small muted" style="margin:10px 0 0">${t(L)}</p>
        `}
      </section>
    `,i.querySelector("#lb-group-select")?.addEventListener("change",S=>{n=S.target.value||d[0].id,r=!1,m()}),i.querySelectorAll("[data-lb-period]").forEach(S=>{S.addEventListener("click",()=>{const T=S.dataset.lbPeriod||"week";T!==l&&(l=T,m())})}),i.querySelector("#lb-toggle-all")?.addEventListener("click",()=>{r=!r,g()})};await m()}const Bs="ar_last_lesson_id",Ci="ar_placement_done";function Ri(i){try{localStorage.setItem(Bs,String(i))}catch{}}function ji(){try{const i=localStorage.getItem(Bs),e=i?Number(i):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function Ni(i,e){const s=e.overview,a=s?.levels??[],d=s?.modules??[],n=s?.chapters??[],l=(s?.lessons??[]).filter(C=>C.status==="published"),r=new Set(l.map(C=>C.id)),c=e.profile,p=At(),m=new Set,o=new Set;for(const[C,U]of Object.entries(p)){const K=Number(C);r.has(K)&&(U.best_score>=pe&&m.add(K),U.golden&&o.add(K))}let g=0,u=0,h=!1;if(e.userId){const C=Rt(c?.tz||"Europe/Moscow");try{const[U,K,ne,le]=await Promise.all([_.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),_.from("word_progress").select("stage, known").eq("student_id",e.userId),_.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),_.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",C).maybeSingle()]);for(const re of U.data??[])r.has(re.lesson_id)&&((re.best_score>=pe||re.completed_at)&&m.add(re.lesson_id),re.golden&&o.add(re.lesson_id));g=(K.data??[]).filter(re=>nt(re)).length,u=(ne.data??[]).filter(re=>re.passed&&re.exams?.scope!=="placement").length,h=!!le.data?.completed_at}catch{}}const b=e.progression??null,y=C=>!b||b.unlockedLessonIds.has(C),f=c?.current_level_id?a.find(C=>C.id===c.current_level_id):void 0,L=ji(),S=L&&y(L)?l.find(C=>C.id===L):void 0,T=(()=>{if(!S)return;const C=n.find(K=>K.id===S.chapter_id),U=C?d.find(K=>K.id===C.module_id):void 0;return U?a.find(K=>K.id===U.level_id):void 0})(),x=a.find(C=>d.some(U=>U.level_id===C.id)&&(!b||b.unlockedLevelIds.has(C.id))),N=a.find(C=>d.some(U=>U.level_id===C.id)),M=(f&&(!b||b.unlockedLevelIds.has(f.id))?f:void 0)??T??x??N??a[0]??null,j=M?d.filter(C=>C.level_id===M.id):[],z=j.flatMap(C=>n.filter(U=>U.module_id===C.id).flatMap(U=>l.filter(K=>K.chapter_id===U.id))),G=z.filter(C=>m.has(C.id)).length,H=Math.max(1,z.length),A=z.length>0?Math.min(100,Math.round(G/H*100)):0,$=z.filter(C=>y(C.id)),w=l.filter(C=>y(C.id));let k;if(S&&!m.has(S.id))k=S;else if(S&&m.has(S.id)){const C=$.findIndex(U=>U.id===S.id);C>=0&&(k=$.slice(C+1).find(U=>!m.has(U.id))||$.find(U=>!m.has(U.id)))}k||(k=$.find(C=>!m.has(C.id))||w.find(C=>!m.has(C.id))||S||$[$.length-1]||w[0]||l[0]);const R=(()=>{const C=z.length>0?z:l,U=C.filter(le=>y(le.id)&&!m.has(le.id)),K=C.find(le=>!y(le.id)),ne=[...U.slice(0,3)];return K&&ne.length<3&&ne.push(K),ne.length>0?ne:$.slice(0,3)})(),Y=(()=>{try{return localStorage.getItem(Ci)==="1"}catch{return!1}})(),D=!c?.placement_completed_at&&!Y&&c?.study_mode!=="group"&&m.size===0;let I="Следующий шаг",J=k?k.title:"Выберите модуль для старта",se="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",te="Продолжить урок →",E=()=>{k?e.onOpenLesson(k):e.onOpenStudyAll()};const W=j.flatMap(C=>n.filter(U=>U.module_id===C.id)),F=b?W.find(C=>{const U=b.chapters.get(C.id);return!!(U&&U.unlocked&&!U.completed)}):void 0,B=F?b?.chapters.get(F.id):void 0,Q=b?j.find(C=>{const U=b.modules.get(C.id);return!!(U&&U.unlocked&&U.chaptersOk&&!U.completed)}):void 0,Z=Q?b?.modules.get(Q.id):void 0,ae=P.prefs.lang,O=C=>q(ae,C);D&&m.size===0?(I=O("home_rec_start_badge"),J=O("home_rec_start_title"),se=O("home_rec_start_desc"),te=O("home_rec_start_cta"),E=e.onOpenPlacement):Z?.moduleExamId&&e.onOpenExamId?(I="Рубеж модуля",J=Z.moduleExamTitle||"Сдайте итоговый экзамен модуля",se="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",te="Сдать экзамен модуля →",E=()=>e.onOpenExamId?.(Z.moduleExamId)):F&&B&&B.lessonsOk&&!B.wordsOk?(I="Рубеж главы · Слова",J=`Закрепите 70% слов: ${F.title}`,se=`Все уроки главы сданы! В Практике освоено ${B.wordsPracticed} из ${B.wordsTotal} слов (нужно минимум ${B.wordsRequired}).`,te="Закрепить слова главы →",E=()=>{if(e.onPracticeChapterWords){const C=B.unpracticedWordIds.length>0?B.unpracticedWordIds:B.wordIds;e.onPracticeChapterWords(F.title,C,B.wordIds)}else e.onOpenDailyNorm()}):B&&B.examReady&&!B.examPassed&&B.chapterExamId?(I="Рубеж главы · Экзамен",J=B.chapterExamTitle||"Сдайте экзамен главы",se="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",te="Сдать экзамен главы →",E=()=>{e.onOpenExamId?e.onOpenExamId(B.chapterExamId):e.onOpenExams()}):e.userId&&!h?(I=O("home_rec_daily_badge"),J=c?.daily_goal?O("home_rec_daily_title").replace("{n}",String(c.daily_goal)):O("home_rec_daily_setup"),se=O("home_rec_daily_desc"),te=O("home_rec_daily_cta"),E=e.onOpenDailyNorm):z.length>0&&G>=z.length&&(I="Аттестация уровня",J="Все уроки текущего уровня пройдены",se="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",te="Открыть экзамены →",E=e.onOpenExams);const ye=[{label:O("home_lessons_passed"),value:`${m.size} ${o.size>0?`(${O("study_golden")}: ${o.size})`:""}`.trim(),accent:m.size>0},{label:O("home_words_and_exams"),value:`${g} ${O("home_unit_words")} · ${u} ${O("home_unit_exams")}`,accent:g>0||u>0},{label:O("home_streak_and_xp"),value:`${c?.streak??0} ${O("home_unit_days")} · ${c?.xp??0} XP`,accent:(c?.streak??0)>0||(c?.xp??0)>0}],me=c?.role==="teacher"||c?.role==="admin",ve=c?.role==="admin";I==="Следующий шаг"&&(I=O("home_next_step")),te==="Продолжить урок →"&&(te=O("home_continue_lesson"));const qe=(e.profile?.full_name||"").trim().split(/\s+/)[0]||"",Ie=`${O("home_hero_title")}${qe?`, ${qe}`:""}!`;i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${t(O("home_badge"))}</span>
          ${M?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   ${t(O("home_cur_level"))}: ${t(M.code)} · ${t(M.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>${t(Ie)}</h1>
        <p class="hero-sub">
          ${t(O("home_hero_sub"))}
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>${t(O("home_progress_level"))} (${t(M?.code||"L1")})</span>
            <b>${G} / ${z.length} · ${A}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${A}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${k?`<button type="button" class="btn gold" id="home-btn-continue" title="${t(k.title)}">
                   ${t(O("home_continue"))}
                 </button>`:`<button type="button" class="btn gold" id="home-btn-study">${t(O("home_goto_study"))}</button>`}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">${t(O("home_daily_norm"))}</button>
          ${D?`<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">${t(O("home_placement"))}</button>`:""}
        </div>
        ${k?`<div class="small" style="margin-top:10px;opacity:0.88">
                 ${t(O("home_cur_lesson"))}: <b>${t(k.title)}</b>
               </div>`:""}
      </div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${h?"ok":""}">${t(O(h?"home_daily_norm_done":"home_daily_norm"))}</span>
          <span class="small muted">${c?.daily_goal?`${c.daily_goal} ${t(O("home_unit_words_day"))}`:""}</span>
        </div>
        <h3 style="margin:10px 0 4px">${t(O(h?"home_great_streak":"home_words_of_day"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${t(O("prac_sub"))}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">${t(O("home_open_words_practice"))}</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${t(I)}</span>
        <h3 style="margin:10px 0 4px">${t(J)}</h3>
        <p class="small muted" style="margin:0 0 12px">${t(se)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${t(te)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">${t(O("home_achievements"))}</span>
        <div class="home-ach-list">
          ${ye.map(C=>`
            <div class="home-ach-row">
              <span class="small muted">${t(C.label)}</span>
              <b class="small ${C.accent?"text-brand":""}">${t(C.value)}</b>
            </div>
          `).join("")}
        </div>
      </article>
    </div>

    <!-- Рейтинг учебной группы (виден только участникам группы) -->
    <div id="home-group-leaderboard-slot"></div>

    ${me?`
      <section class="card home-staff-bar">
        <div class="row" style="justify-content:space-between;width:100%">
          <div>
            <b>${t(O(ve?"home_staff_admin":"home_staff_teacher"))}</b>
            <div class="small muted">${t(O(ve?"home_staff_desc_admin":"home_staff_desc_teacher"))}</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">${t(O("home_btn_teacher"))}</button>
            ${ve?`<button type="button" class="btn sm" id="home-open-admin">${t(O("home_btn_admin"))}</button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Текущий уровень обучения и список модулей (п. 6 ТЗ) -->
    ${M?`
      <div class="home-section-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ok">${t(M.code)}${M.cefr_hint?` · ${t(M.cefr_hint)}`:""}</span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${qs(M.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${t(M.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">${t(O("home_all_levels"))}</button>
      </div>

      <div class="modules-grid">
        ${j.map(C=>{const U=b?.modules.get(C.id),K=!U||U.unlocked,ne=n.filter(re=>re.module_id===C.id),le=ne.flatMap(re=>l.filter(Ke=>Ke.chapter_id===re.id)),fe=le.filter(re=>m.has(re.id)).length,_e=le.length>0?Math.round(fe/le.length*100):0;return`
              <button
                type="button"
                class="card module-card ${K?"":"is-locked"}"
                data-home-module="${C.id}"
                ${K?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${ne.length} ${t(O("home_unit_ch"))} · ${le.length} ${t(O("home_unit_les"))}</span>
                  ${K?U?.completed?`<span class="badge ok">${qt} <span>${t(O("home_completed"))}</span></span>`:`<span class="badge ${fe>0?"ok":""}">${_e}%</span>`:`<span class="badge lock-badge">${ue} <span>${t(O("home_in_order"))}</span></span>`}
                </div>
                <div class="module-card-title">${t(C.title)}</div>
                ${C.title_ar?`<div class="ar module-card-ar">${t(C.title_ar)}</div>`:""}
                ${C.description?`<p class="small muted module-card-desc">${t(C.description)}</p>`:""}
                <div class="module-card-footer">
                  ${!K&&U?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${ue} <span>${t(U.lockReason)}</span></div>`:""}
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${_e}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">${t(O("home_passed_of"))}: <b>${fe}</b> / ${le.length}</span>
                    <span class="module-card-cta">${t(O(K?"home_open_module":"home_locked"))}</span>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `:""}

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${R.length>0?`
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">${t(O("home_upcoming_title"))}</h2>
          <p class="small muted" style="margin:2px 0 0">${t(O("home_upcoming_sub"))}</p>
        </div>
      </div>
      <div class="list-stack">
        ${R.map(C=>{const U=b?.lessons.get(C.id),K=!U||U.unlocked,ne=C.lesson_type==="alphabet"?"Письменность":C.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
              <button
                type="button"
                class="lesson-row-btn ${K?"":"is-locked"}"
                data-home-lesson="${C.id}"
                ${K?"":"disabled"}
              >
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${ne}</span>
                    <span class="small muted">~${C.estimated_min} мин</span>
                    ${m.has(C.id)?'<span class="badge ok">Пройден</span>':K?"":`<span class="badge lock-badge">${ue} <span>Следующий по очереди</span></span>`}
                  </div>
                  <div class="lesson-row-title">${t(C.title)}</div>
                  ${C.title_ar?`<div class="ar small muted lesson-row-ar">${t(C.title_ar)}</div>`:""}
                  ${!K&&U?.lockReason?`<div class="small muted" style="margin-top:3px">${t(U.lockReason)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">${K?"→":ue}</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,i.querySelector("#home-btn-continue")?.addEventListener("click",()=>{k&&e.onOpenLesson(k)}),i.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),i.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#widget-rec-action")?.addEventListener("click",E),i.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.());const Ve=i.querySelector("#home-group-leaderboard-slot");Ve&&e.userId&&Mi(Ve,e.userId),i.querySelectorAll("[data-home-module]").forEach(C=>{C.addEventListener("click",()=>{const U=Number(C.dataset.homeModule);b&&b.modules.get(U)?.unlocked===!1||M&&U&&e.onOpenModuleInStudy(M.id,U)})}),i.querySelectorAll("[data-home-lesson]").forEach(C=>{C.addEventListener("click",()=>{const U=Number(C.dataset.homeLesson);if(b&&b.lessons.get(U)?.unlocked===!1)return;const K=l.find(ne=>ne.id===U);K&&e.onOpenLesson(K)})})}const Be="https://live.darulmaarif.ru";async function Oi(){const{data:i}=await _.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=i?.value?.trim();return e?e.replace(/\/+$/,""):Be}async function Pi(i){const{data:e,error:s}=await _.rpc("set_live_server_url",{p_url:i});if(s)throw s;return String(e||Be)}async function zi(){const{data:i,error:e}=await _.rpc("live_whoami");if(e)throw e;return i??null}async function It(){const{data:i,error:e}=await _.rpc("live_audience_get");if(e)throw e;const s=i??{};return{male:s.male??{mode:"all",students:[]},female:s.female??{mode:"all",students:[]}}}async function Hi(i,e,s){const{error:a}=await _.rpc("live_audience_set",{p_section:i,p_mode:e,p_ids:e==="selected"?s:[]});if(a)throw a}async function Di(i){const{data:e,error:s}=await _.rpc("live_notify",{p_title:i.title,p_body:i.body,p_section:i.section});if(s)throw s;const d=(Array.isArray(e)?e:[]).reduce((n,l)=>n+Number(l.count??0),0);return(async()=>{try{const n=await It(),l=p=>p.students.filter(m=>p.mode==="all"||m.on).map(m=>m.id),r=new Set;(i.section==="male"||i.section===null)&&l(n.male).forEach(p=>r.add(p)),(i.section==="female"||i.section===null)&&l(n.female).forEach(p=>r.add(p));const c=[...r];c.length>0&&await _.functions.invoke("send-push",{body:{student_ids:c,title:i.title,body:i.body,data:{target:"live"}}})}catch{}})(),d}function Bi(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class Wi{liveFrame=null;liveOrigin=Be;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,s=!1){if(!(e===this.keepAwakeActive&&!s)){this.keepAwakeActive=e;try{const a=window.Capacitor?.Plugins?.KeepAwake;a&&(e?await a.keepAwake():await a.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const a=this.wakeLock;this.wakeLock=null,await a.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await _.auth.getSession(),s=e.session?.access_token;s&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:s},this.liveOrigin)}catch{}}async mount(e,s){if(this.unmount(),!s.userId||!s.profile){e.innerHTML=`
        <section class="card" style="max-width:580px;margin:0 auto;text-align:center">
          <div style="font-size:38px;margin-bottom:6px">📹</div>
          <h2 style="margin:0 0 8px">Онлайн-уроки и Видеокласс</h2>
          <p class="small muted" style="margin:0 0 16px">
            Войдите в свой аккаунт Arabic Room, чтобы подключаться к живым онлайн-урокам с преподавателем.
          </p>
          <button type="button" class="btn" id="live-signin-btn">Войти в аккаунт</button>
        </section>
      `,e.querySelector("#live-signin-btn")?.addEventListener("click",s.onRequireSignIn);return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const a=s.profile.role==="admin",d=a||s.profile.role==="teacher";let n=Be,l=null;try{[n,l]=await Promise.all([Oi(),zi()])}catch(u){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Не удалось загрузить данные Видеокласса</h3>
          <p class="small muted" style="margin:0">${t(u.message)}</p>
        </div>
      `;return}if(!d){const u=l?.classes??[];if(u.length===0){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">👨‍🏫</div>
            <h2 style="margin:0 0 8px">Прямой эфир доступен участникам учебных групп</h2>
            <p class="small muted" style="margin:0 0 16px">
              Чтобы заходить на живые онлайн-трансляции уроков, введите 6-значный код приглашения вашей мужской или женской группы в Личном кабинете.
            </p>
            <button type="button" class="btn gold" id="live-join-grp-btn">Ввести код группы в Личном кабинете →</button>
          </section>
        `,e.querySelector("#live-join-grp-btn")?.addEventListener("click",s.onOpenJoinGroup);return}if(!u.some(b=>b.live)){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px">Эфир сейчас закрыт или идёт для отдельной подгруппы</h2>
            <p class="small muted" style="margin:0">
              Преподаватель включил выборочный доступ к текущему эфиру. Когда начнётся урок для вашей группы, вам придёт уведомление в колокольчик 🔔.
            </p>
          </section>
        `;return}}try{this.liveOrigin=new URL(n).origin}catch{this.liveOrigin=Be}const r=Bi()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
      ${this.flash?`<div class="card" style="margin-bottom:12px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(this.flash)}</b></div>`:""}

      <div class="live-toolbar card" id="live-toolbar-card">
        <div class="row" style="justify-content:space-between;width:100%">
          <div class="row" style="gap:8px">
            <span class="badge ok">🔴 ${d?"Видеокласс преподавателя":"Прямой эфир урока"}</span>
            <span class="small muted">Экран защищён от гашения во время эфира</span>
          </div>
          <div class="row" style="gap:8px">
            ${d?`<button type="button" class="btn outline sm" id="live-open-audience">
                     👥 Допуск учеников и рассылка ссылки
                   </button>`:""}
            <button type="button" class="btn outline sm" id="live-reload-frame" title="Переподключить окно эфира">
              ↻ Обновить
            </button>
            <a href="${t(n)}/" target="_blank" rel="noopener" class="btn outline sm">
              ↗ В новом окне
            </a>
            <button type="button" class="btn sm" id="live-toggle-fs">
              ⛶ На весь экран
            </button>
          </div>
        </div>

        ${a?`
          <details style="margin-top:10px;width:100%">
            <summary class="small muted" style="cursor:pointer;font-weight:700">
              🌐 Настройка адреса видеосервера (текущий: ${t(n)})
            </summary>
            <form id="form-live-url" class="row" style="margin-top:8px">
              <input
                name="url"
                value="${t(n)}"
                required
                placeholder="https://live.darulmaarif.ru"
                style="flex:1;min-width:240px;padding:8px 12px;border-radius:10px;border:1px solid var(--border);background:var(--bg)"
              />
              <button type="submit" class="btn sm">Сохранить адрес</button>
            </form>
            <div class="small muted" style="margin-top:6px">
              Сервер проверяет токен сессии через функцию <code>public.live_whoami()</code> в базе Arabic Room.
            </div>
          </details>
        `:""}
      </div>

      <div class="live-stage" id="live-stage-wrap">
        <button type="button" class="live-exit-fs-btn" id="live-exit-fs" hidden>✕ Свернуть из полного экрана</button>
        <div id="live-iframe-host" class="live-iframe-host"></div>
      </div>
    `;const c=e.querySelector("#live-iframe-host");if(c){const u=document.createElement("iframe");u.title=d?"Видеокласс":"Прямой эфир",u.allow=r,u.src=`${n}/`,c.appendChild(u),this.liveFrame=u,u.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=u=>{if(u.origin!==this.liveOrigin||!this.liveFrame||u.source!==this.liveFrame.contentWindow||!u.data)return;const h=u.data.type;h==="vk-ready"?this.sendVkAuthToken():h==="vk-need-auth"&&_.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:p}=_.auth.onAuthStateChange(u=>{(u==="TOKEN_REFRESHED"||u==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>p.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",s.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${n}/`)});const m=e.querySelector("#live-stage-wrap"),o=e.querySelector("#live-exit-fs"),g=u=>{this.fullscreenMode=u,m?.classList.toggle("fullscreen",u),document.body.classList.toggle("live-fullscreen-on",u),o&&(o.hidden=!u)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{g(!this.fullscreenMode)}),o?.addEventListener("click",()=>g(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async u=>{u.preventDefault();const h=new FormData(u.target),b=String(h.get("url")||"").trim();if(b)try{const y=await Pi(b);this.flash=`✓ Адрес видеосервера обновлён: ${y}`,await this.mount(e,s)}catch(y){this.flash=`Ошибка сохранения адреса: ${y.message}`,await this.mount(e,s)}})}}const hs=[{key:"listening",icon:yi,titleKey:"skill_listening",descKey:"skill_listening_desc"},{key:"speaking",icon:_i,titleKey:"skill_speaking",descKey:"skill_speaking_desc"},{key:"reading",icon:$i,titleKey:"skill_reading",descKey:"skill_reading_desc"},{key:"writing",icon:wi,titleKey:"skill_writing",descKey:"skill_writing_desc"},{key:"grammar_vocab",icon:xi,titleKey:"skill_grammar",descKey:"skill_grammar_desc"}];function Fi(i,e){const s=P.prefs.lang,a=n=>q(s,n);if(e.subTab==="skills"&&e.activeSkill){const n=hs.find(r=>r.key===e.activeSkill);i.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${t(a("prac_back_all"))}</button>
        <span class="badge ok">${t(n?a(n.titleKey):"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,i.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const l=i.querySelector("#practice-skill-runner");l&&new Ue().mount(l,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}i.innerHTML=`
    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">${t(a("prac_title"))}</h1>
        <p class="small muted" style="margin:0">
          ${t(a("prac_sub"))}
        </p>
      </div>
    </div>

    <div class="practice-subnav" role="tablist">
      <button
        type="button"
        role="tab"
        aria-selected="${e.subTab==="words"}"
        class="practice-subbtn ${e.subTab==="words"?"active":""}"
        data-practice-sub="words"
      >
        ${t(a("prac_sub_words"))}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${e.subTab==="skills"}"
        class="practice-subbtn ${e.subTab==="skills"?"active":""}"
        data-practice-sub="skills"
      >
        ${t(a("prac_sub_skills"))}
      </button>
    </div>

    <div id="practice-sub-slot"></div>
  `,i.querySelectorAll("[data-practice-sub]").forEach(n=>{n.addEventListener("click",()=>{const l=n.dataset.practiceSub||"words";e.onChangeSubTab(l)})});const d=i.querySelector("#practice-sub-slot");if(d){if(e.subTab==="words"){e.wordsSrsView.mount(d,{studentId:e.studentId,profile:e.profile,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onRequireSignIn:e.onRequireSignIn,onProfileUpdated:e.onProfileUpdated});return}d.innerHTML=`
    <div class="grid" style="margin-top:0">
      ${hs.map(n=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${n.icon}</div>
          <h3>${t(a(n.titleKey))}</h3>
          <p class="small muted" style="margin:6px 0 14px">${t(a(n.descKey))}</p>
          <button type="button" class="btn outline sm" data-start-skill="${n.key}">${t(a("prac_start_ex"))}</button>
        </article>
      `).join("")}
    </div>
  `,d.querySelectorAll("[data-start-skill]").forEach(n=>{n.addEventListener("click",()=>{e.onStartSkill(n.dataset.startSkill)})})}}class Ui{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,s){const a=P.prefs.lang,d=n=>q(a,n);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(d("srs_loading"))}</p></div>`;try{let n=await Yt(s.studentId,s.profile?.tz||"Europe/Moscow",s.unlockedWordIds??null);const l=async()=>{await s.onProfileUpdated(),n=await Yt(s.studentId,s.profile?.tz||"Europe/Moscow",s.unlockedWordIds??null),r()},r=()=>{const c=n.words.filter(g=>wt(n.progressMap.get(g.id))),p=n.words.filter(g=>n.favorites.has(g.id)),m=n.words.filter(g=>{const u=n.progressMap.get(g.id);return!!(u&&u.stage>0&&u.stage<3&&!u.known)}),o=n.words.filter(g=>nt(n.progressMap.get(g.id)));e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(this.flash)}</b></div>`:""}

          <!-- Верхний блок: Ежедневная норма + Тренировка дня (точно по эталону движка) -->
          <div class="srs-top-cards">
            ${this.renderDailyNormCard(n,s)}
            ${this.renderTrainingOfDayCard(n,s)}
          </div>

          <!-- Переключатель разделов Части 7 ТЗ: Личный словарь / Статистика и история -->
          <nav class="lesson-tabs" style="margin:22px 0 14px">
            <button type="button" class="ltab ${this.subTab==="dictionary"?"active":""}" data-srs-sub="dictionary">
              ${t(d("srs_dict_tab"))} (${n.words.length}${n.totalProgramWords>n.words.length?` / ${n.totalProgramWords}`:""})
            </button>
            <button type="button" class="ltab ${this.subTab==="stats"?"active":""}" data-srs-sub="stats">
              ${t(d("srs_stats_tab"))} (${n.history.length})
            </button>
          </nav>

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(n,s,{favWords:p,difficultWords:c,learningWords:m,learnedWords:o}):this.renderRetentionStatsAndHistory(n,s,{favCount:p.length,difficultCount:c.length,learningCount:m.length,learnedCount:o.length})}
        `,this.bindEvents(e,n,s,r,l,{favWords:p,difficultWords:c,learningWords:m,learnedWords:o})};r()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${t(n.message)}</p></div>`}}renderDailyNormCard(e,s){const a=s.profile?.daily_goal||null,d=Math.max(1,gt(e.words,e.progressMap));if(!a||this.choosingGoal){const x=P.prefs.lang,N=M=>q(x,M);return`
        <section class="card srs-norm-card">
          <span class="badge warn">${t(N("home_daily_norm"))}</span>
          <h2 style="margin:10px 0 6px;font-size:22px">${t(N("srs_how_many_words"))}</h2>
          <p class="muted small" style="margin:0 0 14px">
            ${t(N("srs_pick_tier_sub"))}
          </p>

          <div class="srs-goals-grid">
            ${ya.map(M=>{const j=M.goal===3?N("srs_tier_3"):M.goal===5?N("srs_tier_5"):M.goal===7?N("srs_tier_7"):N("srs_tier_10");return`
              <button
                type="button"
                class="srs-goal-card ${a===M.goal?"active":""}"
                data-pick-goal="${M.goal}"
              >
                <b style="font-size:18px">${t(j)}</b>
                <span style="font-weight:600">${M.goal} ${t(N("home_unit_words_day"))}</span>
                <span class="small muted">
                  ${t(N("srs_approx_min").replace("{m}",String(M.minutes)))} · ${Math.ceil(d/M.goal)} ${t(N("home_unit_days"))}
                </span>
              </button>
            `}).join("")}
          </div>

          ${a?`<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">${t(N("srs_cancel"))}</button></div>`:""}
        </section>
      `}const n=P.prefs.lang,l=x=>q(n,x),r=x=>l(x===3?"srs_tier_3":x===5?"srs_tier_5":x===7?"srs_tier_7":"srs_tier_10"),c=x=>x==="intro"?l("srs_step_intro"):x==="speak"?l("srs_step_speak"):x==="practice"?l("srs_step_practice"):x==="review"?l("srs_step_review"):x==="final"?l("srs_step_final"):_a[x]||x,p=e.words.filter(x=>nt(e.progressMap.get(x.id))).length,m=e.words.filter(x=>wa(e.progressMap.get(x.id))).length,o=ze(e.words,e.progressMap,e.todayStr,999).length,g=e.todayLog,u=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${t(r(a))} · ${a} ${t(l("home_unit_words_day"))}</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">${t(l("srs_change_goal"))}</button>
      </div>
    `,h=`
      <p class="muted small" style="margin:12px 0 0">
        ${t(l("srs_total_learned"))}: <b style="color:var(--ink)">${p}</b> / ${e.words.length} · ${t(l("srs_due_today"))}: <b style="color:var(--ink)">${o}</b><br />
        ${t(l("srs_confirmed"))}: <b style="color:var(--ink)">${m}</b>
      </p>
      <div style="margin-top:8px">
        ${o>0?`<span class="badge ${o>Je?"danger-badge":"warn"}">${t(l("srs_waiting_review"))}: <b>${o}</b></span>`:`<span class="badge ok">${t(l("srs_no_reviews"))}</span>`}
      </div>
      ${o>Je?`<p class="muted small" style="margin:8px 0 0">
               ${t(l("srs_waiting_review"))}: ${o}
             </p>`:""}
    `;if(g?.completed_at){const x=gt(e.words,e.progressMap)>0&&o<=Je;return`
        <section class="card srs-norm-card">
          ${u}
          <div style="margin-top:12px">
            <span class="badge ok">${t(l("srs_norm_done_badge"))}</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            ${g.new_ids.length} / ${g.review_ids.length}${g.accuracy!=null?` · ${g.accuracy}%`:""}
          </h3>
          ${h}
          ${x?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">${t(l("srs_extra_3"))}</button>
                 </div>`:""}
        </section>
      `}let b=0,y=0,f=[];if(g?(b=g.new_ids.length,y=g.review_ids.length,f=xt(g.new_ids,g.review_ids).map(x=>[c(x),!!g.steps[x]])):(b=Ye(e.words,e.progressMap,Zt(a,o)).length,y=ze(e.words,e.progressMap,e.todayStr,Jt[a]).length,f=xt(Array.from({length:b},(x,N)=>N),Array.from({length:y},(x,N)=>N)).map(x=>[c(x),!1])),b===0&&y===0){const x=e.totalProgramWords>e.words.length;return`
        <section class="card srs-norm-card">
          ${u}
          <h3 style="margin:14px 0 4px">${x?"Все слова открытых уроков уже взяты в изучение!":"Все доступные слова программы освоены!"}</h3>
          <p class="muted small" style="margin:0">${x?"Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.":"Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра."}</p>
          ${h}
        </section>
      `}const L=f.filter(([,x])=>x).length,S=Math.max(1,f.length),T=2*Math.PI*34;return`
      <section class="card srs-norm-card">
        ${u}

        <div class="srs-ring-row">
          <div class="srs-ring">
            <svg width="84" height="84" viewBox="0 0 84 84">
              <circle cx="42" cy="42" r="34" fill="none" stroke="var(--border)" stroke-width="8" />
              <circle
                cx="42"
                cy="42"
                r="34"
                fill="none"
                stroke="var(--ok)"
                stroke-width="8"
                stroke-linecap="round"
                stroke-dasharray="${T*L/S} ${T}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${L}/${S}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              ${t(y>0?l("srs_today_plan_rev").replace("{n}",String(b)).replace("{r}",String(y)):l("srs_today_plan").replace("{n}",String(b)))}
            </h3>
            <p class="muted small" style="margin:0">${t(l("srs_pass_steps_hint"))}</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${f.map(([x,N])=>`
            <span class="srs-step-chip ${N?"done":""}">
              <i>${N?"✓":"•"}</i> ${t(x)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${t(L>0?l("srs_continue_norm"):l("srs_start_norm"))}
        </button>

        ${h}
      </section>
    `}renderTrainingOfDayCard(e,s){const a=r=>q(P.prefs.lang,r),d=es(e),n=!!e.todayTraining,l=d.length;return`
      <section class="card srs-train-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge warn">${t(a("srs_train_badge"))}</span>
          ${n?`<span class="badge ok">${t(a("srs_train_done"))}</span>`:""}
        </div>

        ${s.studentId?l===0&&!n?`<p class="muted small" style="margin:12px 0 0">
                 ${t(a("srs_empty_cat"))}
               </p>`:`<p class="muted small" style="margin:12px 0 16px">
                 ${l>0?t(a("srs_train_desc").replace("{n}",String(l))):t(a("srs_no_reviews"))}
               </p>
               ${l>0?`<button type="button" class="btn ${n?"outline":""}" id="srs-start-training">
                        ${t(a(n?"srs_train_again":"srs_train_btn"))}
                      </button>`:""}`:`<p class="muted small" style="margin:12px 0 14px">
                 ${t(a("auth_desc_signin"))}
               </p>
               <button type="button" class="btn outline sm" id="srs-goto-signin">${t(a("sign_in"))}</button>`}
      </section>
    `}renderPersonalDictionary(e,s,a){const d=this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:e.words,n=this.searchQuery.trim().toLowerCase(),l=n?d.filter(c=>c.ru.toLowerCase().includes(n)||c.ar_vocalized.includes(n)||c.ar_plain.includes(n)||c.root&&c.root.includes(n)||c.transcription&&c.transcription.toLowerCase().includes(n)):d,r=c=>q(P.prefs.lang,c);return`
      <div class="card" style="margin-bottom:14px">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div class="row" style="gap:6px">
            <button type="button" class="seg-btn ${this.filter==="all"?"active":""}" data-dict-filter="all">
              ${t(r("srs_filter_all"))} (${e.words.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="favorites"?"active":""}" data-dict-filter="favorites">
              ${t(r("srs_filter_fav"))} (${a.favWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="difficult"?"active":""}" data-dict-filter="difficult">
              ${t(r("srs_filter_hard"))} (${a.difficultWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learning"?"active":""}" data-dict-filter="learning">
              ${t(r("srs_filter_learning"))} (${a.learningWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learned"?"active":""}" data-dict-filter="learned">
              ${t(r("srs_filter_learned"))} (${a.learnedWords.length})
            </button>
          </div>

          ${l.length>=2?`<button type="button" class="btn gold sm" id="srs-custom-drill">
                   ${t(r("srs_drill_list"))} (${Math.min(12,l.length)})
                 </button>`:""}
        </div>

        <div style="margin-top:12px">
          <input
            type="search"
            id="srs-dict-search"
            class="admin-select"
            placeholder="${t(r("srs_search_ph"))}"
            value="${t(this.searchQuery)}"
          />
        </div>
      </div>

      ${l.length===0?`<div class="card"><p class="muted" style="margin:0">${t(r("srs_empty_cat"))}</p></div>`:`
        <div class="vocab-grid">
          ${l.map(c=>{const p=e.progressMap.get(c.id),m=e.favorites.has(c.id);return this.renderWordCard(c,p,m,s.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,s,a,d){const n=c=>q(P.prefs.lang,c);let l=`<span class="badge">${t(n("srs_badge_new"))}</span>`;s?.known||s&&s.stage>=3?l=`<span class="badge ok">${t(n("srs_badge_learned"))}${s.interval_days?` · ${s.interval_days} ${t(n("home_unit_days"))}`:""}</span>`:s&&s.stage>0&&(l=`<span class="badge warn">${t(n("srs_badge_stage"))} ${s.stage}/5${s.next_review?` · ${t(n("srs_badge_rev"))} ${s.next_review.slice(5)}`:""}</span>`);const r=wt(s)?`<span class="badge danger-badge">${t(n("srs_badge_hard"))}</span>`:"";return`
      <article class="card vocab-card">
        <div class="row" style="justify-content:space-between">
          <div class="row" style="gap:6px">
            ${l}
            ${r}
          </div>
          <div class="row" style="gap:6px">
            <button
              type="button"
              class="icon-btn ${a?"fav-active":""}"
              title="${a?"Убрать из избранного":"В избранное"}"
              data-toggle-fav="${e.id}"
            >${a?"★":"☆"}</button>
            <button type="button" class="icon-btn" title="Прослушать" data-dict-say="${e.id}">
              ${oe}
            </button>
          </div>
        </div>

        <div class="ar vocab-ar">${t(ie(e.ar_vocalized,d))}</div>
        ${e.transcription?`<div class="small muted">[${t(e.transcription)}]</div>`:""}
        <div class="vocab-ru">${t(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${t(Mt(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>${t(n("srs_root"))}: <b class="ar">${t(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>${t(n("srs_plural"))}: <b class="ar">${t(ie(e.plural_ar,d))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,s,a){const d=m=>q(P.prefs.lang,m),n=Math.max(1,e.words.length),l=Math.max(0,e.words.length-a.learningCount-a.learnedCount),r=e.history.filter(m=>m.is_correct).length,c=e.history.length>0?Math.round(r/e.history.length*100):100,p=new Map(e.words.map(m=>[m.id,m]));return`
      <div class="grid" style="margin-top:0;margin-bottom:16px">
        <div class="card">
          <div class="small muted">${t(d("stat_mastered"))}</div>
          <div style="font-size:30px;font-weight:800;color:var(--ok)">${a.learnedCount}</div>
          <div class="small muted">${t(d("stat_of_avail").replace("{n}",String(e.words.length)))}</div>
        </div>
        <div class="card">
          <div class="small muted">${t(d("stat_interval"))}</div>
          <div style="font-size:30px;font-weight:800">${a.learningCount}</div>
          <div class="small muted">${t(d("stat_hard_fav").replace("{h}",String(a.difficultCount)).replace("{f}",String(a.favCount)))}</div>
        </div>
        <div class="card">
          <div class="small muted">${t(d("stat_accuracy"))}</div>
          <div style="font-size:30px;font-weight:800;color:var(--brand)">${c}%</div>
          <div class="small muted">${t(d("stat_streak_xp").replace("{s}",String(s.profile?.streak??0)).replace("{x}",String(s.profile?.xp??0)))}</div>
        </div>
      </div>

      <section class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 10px">${t(d("stat_memory_dist"))}</h3>
        <div class="list-stack" style="gap:10px">
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${t(d("stat_mem_long"))}</span>
              <b>${a.learnedCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(a.learnedCount/n*100)}%;background:var(--ok)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${t(d("stat_mem_short"))}</span>
              <b>${a.learningCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(a.learningCount/n*100)}%;background:var(--gold)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${t(d("stat_mem_new"))}</span>
              <b>${l}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(l/n*100)}%"></i></div>
          </div>
        </div>
      </section>

      <section class="card">
        <h3 style="margin:0 0 10px">${t(d("stat_history_title"))} (${e.history.length})</h3>
        ${e.history.length===0?`<p class="small muted" style="margin:0">${t(d("stat_history_empty"))}</p>`:`
          <div class="table-wrap">
            <table class="gram-table">
              <thead>
                <tr>
                  <th>${t(d("stat_col_word"))}</th>
                  <th>${t(d("stat_col_tr"))}</th>
                  <th>${t(d("stat_col_res"))}</th>
                  <th>${t(d("stat_col_stage"))}</th>
                  <th>${t(d("stat_col_date"))}</th>
                </tr>
              </thead>
              <tbody>
                ${e.history.map(m=>{const o=m.word_id?p.get(m.word_id):void 0,g=new Date(m.reviewed_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                      <tr>
                        <td class="ar" style="font-size:21px">${t(o?ie(o.ar_vocalized,s.harakatMode):"—")}</td>
                        <td>${t(o?.ru||"—")}</td>
                        <td>${m.is_correct?`<span class="badge ok">${t(d("stat_res_ok"))}${m.rating===3?` · ${t(d("quiz_rate_easy"))}`:m.rating===1?` · ${t(d("quiz_rate_hard"))}`:""}</span>`:`<span class="badge danger-badge">${t(d("stat_res_err"))}</span>`}</td>
                        <td class="small muted">${m.stage_before??0} → <b>${m.stage_after??0}</b></td>
                        <td class="small muted">${t(g)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,s,a,d,n,l){e.querySelectorAll("[data-srs-sub]").forEach(p=>{p.addEventListener("click",()=>{this.subTab=p.dataset.srsSub||"dictionary",d()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",a.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,d()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,d()}),e.querySelectorAll("[data-pick-goal]").forEach(p=>{p.addEventListener("click",async()=>{if(!a.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",a.onRequireSignIn();return}const m=Number(p.dataset.pickGoal);try{await xa(m),this.choosingGoal=!1,this.flash=s.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${m} ${$a(m,["новое слово","новых слова","новых слов"])} в день!`,await n()}catch(o){this.flash=`Ошибка сохранения уровня: ${o.message}`,await n()}})});const r=()=>{const p=Ye(s.words,s.progressMap,3,s.todayLog?.new_ids??[]);if(!p.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,a);return}He.openDailyNorm({log:{student_id:a.studentId||"",day:s.todayStr,goal:3,new_ids:p.map(m=>m.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:s.words,harakatMode:a.harakatMode,currentStreak:a.profile?.streak??0,onFinished:n})};e.querySelector("#srs-start-extra")?.addEventListener("click",r),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!a.studentId||!a.profile?.daily_goal){a.onRequireSignIn();return}try{let p=s.todayLog;if(!p){const m=a.profile.daily_goal,o=ze(s.words,s.progressMap,s.todayStr,999).length,g=Ye(s.words,s.progressMap,Zt(m,o)),u=ze(s.words,s.progressMap,s.todayStr,Jt[m]);p=await ka(g.map(h=>h.id),u.map(h=>h.id))}He.openDailyNorm({log:p,extraMode:!1,allWords:s.words,harakatMode:a.harakatMode,currentStreak:a.profile.streak,onFinished:n,onStartExtra:gt(s.words,s.progressMap)>p.new_ids.length?r:void 0})}catch(p){this.flash=`Не удалось запустить норму: ${p.message}`,await n()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const p=es(s);p.length&&He.openWorkout({title:q(P.prefs.lang,"srs_train_badge"),targetWords:p,allWords:s.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!s.todayTraining,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-filter]").forEach(p=>{p.addEventListener("click",()=>{this.filter=p.dataset.dictFilter||"all",d()})});const c=e.querySelector("#srs-dict-search");c?.addEventListener("input",()=>{this.searchQuery=c.value;const p=c.selectionStart??this.searchQuery.length;d();const m=e.querySelector("#srs-dict-search");m&&(m.focus(),m.setSelectionRange(p,p))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const m=(this.filter==="favorites"?l.favWords:this.filter==="difficult"?l.difficultWords:this.filter==="learning"?l.learningWords:this.filter==="learned"?l.learnedWords:s.words).slice(0,12);m.length<2||He.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:m,allWords:s.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-say]").forEach(p=>{p.addEventListener("click",()=>{const m=s.words.find(o=>o.id===Number(p.dataset.dictSay));m&&ee.speakArabic(m.ar_vocalized,"m",m.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(p=>{p.addEventListener("click",async()=>{const m=Number(p.dataset.toggleFav),o=s.favorites.has(m),g=await Ms(a.studentId,m,o);g?s.favorites.add(m):s.favorites.delete(m),p.textContent=g?"★":"☆",p.classList.toggle("fav-active",g)})})}}async function Gi(i,e){let s={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},a=null,d=[],n={},l=null,r={};const c=async()=>{s=await Qa(e.studentId),n={};for(const[m,o]of Object.entries(s.writtenSubs))o.files?.length&&(n[m]=await zs(o.files))},p=()=>{if(a){const m=a;i.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${t(je[m.type])}</span>
              <h3 style="margin:6px 0 0">${t(m.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,i.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{a=null,p()});const o=i.querySelector("#hw-runner-slot");o&&new Ue().mount(o,{exercises:d,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(g,u)=>{await Xa(m.id,g,u),a=null,l=`✓ Домашнее задание «${m.title}» сдано (${g}%)! Начислено +25 XP за первое выполнение.`,await c(),p(),await e.onChanged()}});return}i.innerHTML=`
      ${l?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(l)}</b></div>`:""}

      <div class="srs-top-cards" style="margin-bottom:16px">
        <!-- Мои группы + Вход по коду приглашения -->
        <section class="card">
          <h3 style="margin:0 0 8px">${t(q(P.prefs.lang,"hw_group_title"))}</h3>
          ${s.groups.length===0?`<p class="small muted" style="margin:0 0 12px">
                   ${t(q(P.prefs.lang,"hw_group_solo_desc"))}
                 </p>`:`
                <div class="list-stack" style="margin-bottom:12px">
                  ${s.groups.map(m=>`
                    <div class="admin-item-row" style="padding:10px 12px">
                      <div>
                        <b>${t(m.name)}</b>
                        <div class="small muted">${t(Xe(m.section))}</div>
                      </div>
                      <button type="button" class="btn outline sm" data-leave-group="${m.id}" data-group-name="${t(m.name)}">Выйти</button>
                    </div>
                  `).join("")}
                </div>
                <p class="small muted" style="margin:0 0 8px">Присоединиться к ещё одной группе:</p>
              `}
          <form id="join-group-form" class="row">
            <input
              name="code"
              placeholder="${t(q(P.prefs.lang,"hw_group_code_ph"))}"
              maxlength="12"
              class="admin-select"
              style="width:170px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">${t(q(P.prefs.lang,"hw_group_join"))}</button>
          </form>
        </section>

        ${s.groups.length===0&&s.assignments.length===0?"":`<!-- Сводка по домашним заданиям -->
        <section class="card">
          <h3 style="margin:0 0 8px">📝 Мои домашние задания (${s.assignments.length})</h3>
          ${s.assignments.length===0?`<p class="small muted" style="margin:0">
                   Преподаватель пока не назначил новых домашних заданий вашей группе.
                 </p>`:`
                <p class="small muted" style="margin:0">
                  За каждое сданное домашнее задание начисляется <b>+25 очков опыта (XP)</b>. В письменных заданиях можно прикрепить фото своей тетради (JPEG, PNG, WebP или PDF).
                </p>
              `}
        </section>`}
      </div>

      ${s.assignments.length>0?`
        <section class="card" style="margin-bottom:16px">
          <h3 style="margin:0 0 12px">Список заданий группы</h3>
          <div class="list-stack">
            ${s.assignments.map(m=>{const o=s.groups.find(u=>u.id===m.group_id)?.name||"Группа";if(m.type==="written"){const u=s.writtenSubs[m.id],h=n[m.id]??[],b=s.refs[m.id],y=u?u.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':u.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${t(o)}</span>
                          <span class="badge">${t(je[m.type])}</span>
                          ${m.due_date?`<span class="small muted">Срок: <b>${t(m.due_date)}</b></span>`:""}
                        </div>
                        ${y}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${t(m.title)}</h4>
                      ${m.instructions?`<p class="small muted" style="margin:0 0 10px">${t(m.instructions)}</p>`:""}

                      ${u?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>Комментарий преподавателя:</b> ${t(u.teacher_comment)}
                             </div>`:""}

                      ${u&&b?`<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>🔑 Эталон для самопроверки:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${t(b)}</div>
                             </div>`:""}

                      ${h.length?`<div class="small muted" style="margin-bottom:6px">Ваши загруженные фото тетради (${h.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${h.map(f=>f.name.toLowerCase().endsWith(".pdf")?`<a href="${t(f.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${t(f.name)}</a>`:`<a href="${t(f.url)}" target="_blank" rel="noopener">
                                          <img src="${t(f.url)}" alt="${t(f.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
                                        </a>`).join("")}
                             </div>`:""}

                      ${r[m.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>${t(r[m.id])}</b>
                             </div>`:""}

                      <details ${!u||u.status==="redo"?"open":""}>
                        <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                          ${u?"Обновить ответ или прикрепить новые фото тетради":"✍️ Сдать письменную работу / фото тетради (+25 XP)"}
                        </summary>
                        <form class="form-submit-written" data-asg-id="${m.id}" style="margin-top:10px">
                          <div class="field">
                            <label class="small">Письменный ответ или комментарий к работе</label>
                            <textarea
                              name="note"
                              rows="2"
                              class="admin-textarea"
                              placeholder="Можете написать арабский текст или комментарий к фото тетради..."
                            >${t(u?.note||"")}</textarea>
                          </div>
                          <div class="field">
                            <label class="small">Фото тетради или PDF (до 10 файлов, до 10 МБ)</label>
                            <input type="file" name="files" accept="image/jpeg,image/png,image/webp,application/pdf" multiple />
                          </div>
                          <button type="submit" class="btn sm">Отправить работу преподавателю</button>
                        </form>
                      </details>
                    </div>
                  `}const g=s.quizSubs[m.id];return`
                  <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                    <div class="row" style="justify-content:space-between;margin-bottom:6px">
                      <div class="row" style="gap:6px">
                        <span class="badge">${t(o)}</span>
                        <span class="badge">${t(je[m.type])}</span>
                        ${m.due_date?`<span class="small muted">Срок: <b>${t(m.due_date)}</b></span>`:""}
                      </div>
                      ${g?`<span class="badge ok">✓ Сдано: ${g.score}%</span>`:`<span class="badge">Вопросов: ${m.question_count}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${t(m.title)}</h4>
                    ${m.instructions?`<p class="small muted" style="margin:0 0 10px">${t(m.instructions)}</p>`:""}
                    ${g?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${t(g.teacher_comment)}
                           </div>`:""}
                    ${r[m.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>${t(r[m.id])}</b>
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${m.id}">
                      ${g?"Пройти повторно для улучшения балла":"▶ Начать выполнение (+25 XP)"}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,i.querySelectorAll("[data-leave-group]").forEach(m=>{m.addEventListener("click",async()=>{const o=m.dataset.leaveGroup||"",g=m.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${g}»?`)&&(await Ja(o),l=`Вы покинули группу «${g}».`,await c(),p(),await e.onChanged())})}),i.querySelectorAll("[data-start-hw-quiz]").forEach(m=>{m.addEventListener("click",async()=>{const o=m.dataset.startHwQuiz||"",g=s.assignments.find(u=>u.id===o);if(g){m.setAttribute("disabled","true"),m.textContent="Загрузка заданий…";try{delete r[o];const u=await Ya(o);if(!u.length){r[o]="В выбранном уроке пока нет опубликованных тестовых упражнений.",p();return}a=g,d=u,p()}catch(u){r[o]=`Ошибка загрузки задания: ${u.message}`,p()}}})}),i.querySelectorAll(".form-submit-written").forEach(m=>{m.addEventListener("submit",async o=>{o.preventDefault();const g=m.dataset.asgId||"",u=m.querySelector('textarea[name="note"]'),h=m.querySelector('input[type="file"]'),b=m.querySelector('button[type="submit"]'),y=(u?.value||"").trim(),f=h?.files,L=s.writtenSubs[g]?.files??[];if(!y&&(!f||f.length===0)&&L.length===0){r[g]="Напишите ответ или прикрепите хотя бы одно фото тетради.",p();return}b&&(b.disabled=!0,b.textContent="Загрузка файлов в защищённое хранилище…");try{let S=[...L];if(f&&f.length>0){const T=await Za(e.studentId,g,f);S=[...L,...T].slice(-10)}await ei({assignmentId:g,note:y,files:S}),r[g]="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await c(),p(),await e.onChanged()}catch(S){r[g]=`Не удалось отправить работу: ${S.message}`,p()}})})};await c(),p()}const Vi={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function Ki(i,e){const s=e.profile,a=e.overview,d=Rt(s?.tz||"Europe/Moscow"),[n,l,r,c,p]=await Promise.all([_.from("lesson_progress").select("*").eq("student_id",e.userId),_.from("word_progress").select("*").eq("student_id",e.userId),_.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),_.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),_.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",d).maybeSingle()]),m=At(),o=n.data??[],g=(a?.lessons??[]).filter(I=>I.status==="published"),u=new Set(g.map(I=>I.id)),h=new Set,b=new Set;for(const[I,J]of Object.entries(m)){const se=Number(I);u.has(se)&&(J.best_score>=pe&&h.add(se),J.golden&&b.add(se))}for(const I of o)u.has(I.lesson_id)&&((I.best_score>=pe||I.completed_at)&&h.add(I.lesson_id),I.golden&&b.add(I.lesson_id));const y=Math.max(1,g.length),f=Math.min(100,Math.round(h.size/y*100)),L=l.data??[],S=L.filter(I=>nt(I)).length,T=L.filter(I=>I.stage>0&&I.stage<3&&!I.known).length,x=r.data??[],N=x.filter(I=>I.passed&&I.exams?.scope!=="placement").length,M=c.data??[],j=M.filter(I=>I.day===d).reduce((I,J)=>I+J.amount,0),z=a?.levels.find(I=>I.id===s?.current_level_id)||a?.levels.find(I=>I.number===1)||a?.levels.find(I=>I.number===0)||null,G=a?.modules.find(I=>I.id===s?.current_module_id)||a?.modules.find(I=>I.level_id===z?.id)||null,H=P.prefs.lang,A=I=>q(H,I),$=I=>I==="norm"?A("src_norm"):I==="training"?A("src_training"):I==="lesson_check"?A("src_lesson"):I==="skill"?A("src_skill"):I==="exam"?A("src_exam"):I==="hw"?A("src_hw"):Vi[I]||I,w=[{title:A("ach_1_t"),sub:A("ach_1_s"),unlocked:h.size>=1},{title:A("ach_2_t"),sub:A("ach_2_s"),unlocked:b.size>=1},{title:A("ach_3_t"),sub:A("ach_3_s"),unlocked:(s?.streak??0)>=3},{title:A("ach_4_t"),sub:A("ach_4_s"),unlocked:S>=25},{title:A("ach_5_t"),sub:A("ach_5_s"),unlocked:N>=1},{title:A("ach_6_t"),sub:A("ach_6_s"),unlocked:h.size>=12}],k=s?.role==="teacher"||s?.role==="admin",R=s?.role==="admin",Y=R?A("role_admin"):s?.role==="teacher"?A("role_teacher"):A("role_student");i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

    <!-- Шапка профиля -->
    <section class="card" style="margin-bottom:16px">
      <div>
        <div class="row" style="gap:8px">
          <span class="badge ok">${t(s?.study_mode==="group"?A("prof_mode_group"):A("prof_mode_solo"))}</span>
          <span class="badge">${t(Y)}</span>
        </div>
        <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${t(s?.full_name||e.userEmail)}</h1>
        <p class="small muted" style="margin:0">${t(e.userEmail)}</p>
        <p class="small muted" style="margin:4px 0 0">
          ${t(A("home_cur_level"))}: <b style="color:var(--ink)">${t(z?.title||"L1")}</b>
          ${G?` · ${t(A("study_module_word"))}: <b style="color:var(--ink)">${t(G.title)}</b>`:""}
        </p>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>${t(A("prof_total_prog"))}</span>
          <b>${h.size} / ${g.length} (${f}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${f}%"></div></div>
      </div>
    </section>

    ${k?`
      <!-- Ролевая панель управления (отображается ТОЛЬКО преподавателю и администратору — п. 5 ТЗ) -->
      <section class="card" style="margin-bottom:16px;border-color:var(--brand)">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div>
            <span class="badge ok">${t(A("prof_staff_badge"))}</span>
            <h3 style="margin:8px 0 4px">${t(A(R?"prof_staff_title_admin":"home_btn_teacher"))}</h3>
            <p class="small muted" style="margin:0">
              ${t(A(R?"prof_staff_desc_admin":"prof_staff_desc_teacher"))}
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${Hs} <span>${t(A("home_btn_teacher"))}</span>
            </button>
            ${R?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${Ds} <span>${t(A("home_btn_admin"))}</span>
                   </button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Статистика обучения -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">${t(A("home_lessons_passed"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${h.size}</div>
        <div class="small muted">${t(A("prof_golden_lessons"))}: <b>${b.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(A("prof_vocab_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--ok);margin:4px 0">${S}</div>
        <div class="small muted">${t(A("prof_vocab_sub"))}: <b>${T}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(A("prof_exams_title"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${N}</div>
        <div class="small muted">${t(A("prof_exams_sub"))}: <b>${x.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(A("prof_activity_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${s?.streak??0} ${t(A("home_unit_days"))}</div>
        <div class="small muted">${t(A("prof_activity_sub").replace("{x}",String(s?.xp??0)).replace("{t}",String(j)))}</div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">${t(A("prof_achievements"))}</h3>
        <span class="badge ok">${t(A("prof_opened_of"))}: ${w.filter(I=>I.unlocked).length} / ${w.length}</span>
      </div>
      <div class="ach-grid">
        ${w.map(I=>`
          <div class="ach-chip ${I.unlocked?"unlocked":""}">
            <div class="ach-dot">${I.unlocked?"✓":"•"}</div>
            <div>
              <div class="ach-title">${t(I.title)}</div>
              <div class="small muted">${t(I.sub)}</div>
            </div>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- Учебные группы преподавателя и домашние задания -->
    <div id="student-groups-hw-slot"></div>

    <!-- История занятий (сворачиваемый блок) -->
    <section class="card" style="margin-bottom:16px">
      <details id="cab-history-details">
        <summary style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:10px;list-style:none">
          <span style="font-size:18px;font-weight:800">${t(A("prof_history_title"))}</span>
          <span class="badge">${M.length} ▾</span>
        </summary>
        <div style="margin-top:12px">
          ${M.length===0&&x.length===0?`<p class="small muted" style="margin:0">${t(A("prof_history_empty"))}</p>`:`
            <div class="list-stack" id="cab-history-list">
              ${M.map((I,J)=>{const se=new Date(I.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                    <div class="admin-item-row" ${J>=5?'data-hist-extra="1" style="display:none;padding:10px 12px"':'style="padding:10px 12px"'}>
                      <div>
                        <b>${t($(I.source))}</b>
                        <div class="small muted">${t(se)}</div>
                      </div>
                      <span class="badge ok">+${I.amount} XP</span>
                    </div>
                  `}).join("")}
            </div>
            ${M.length>5?`<button type="button" class="btn outline sm" id="cab-history-more" style="margin-top:10px;width:100%">Показать все (${M.length})</button>`:""}
          `}
        </div>
      </details>
    </section>
  `,i.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),i.querySelector("#cab-history-more")?.addEventListener("click",I=>{i.querySelectorAll('[data-hist-extra="1"]').forEach(J=>{J.style.display=""}),I.currentTarget.remove()});const D=i.querySelector("#student-groups-hw-slot");D&&await Gi(D,{studentId:e.userId,harakatMode:s?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}function ce(i,e){let s=q(document.documentElement.lang,i);if(e)for(const[a,d]of Object.entries(e))s=s.replace(`{${a}}`,d);return s}class Qi{selectedIndex=0;selectedForm="isolated";mount(e,s){const a=s.letters??[],d=s.harakat??[],n=s.audio_map??{};if(!a.length){e.innerHTML=`<p class="muted">${t(ce("alpha_empty"))}</p>`;return}const l=()=>{const r=a[this.selectedIndex]||a[0],c=[["isolated",ce("alpha_form_isolated")],["initial",ce("alpha_form_initial")],["medial",ce("alpha_form_medial")],["final",ce("alpha_form_final")]],p=r.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${a.map((o,g)=>`
            <button type="button" class="alpha-tab ${g===this.selectedIndex?"active":""}" data-letter-idx="${g}">
              <span class="ar alpha-tab-char">${t(o.char)}</span>
              <span>${t(o.name_ru)}</span>
            </button>
          `).join("")}
        </div>

        <div class="card alpha-spotlight">
          <div class="alpha-main">
            <div class="alpha-glyph-box">
              <div class="ar alpha-big-glyph">${t(r.char)}</div>
              <button type="button" class="btn outline sm" data-speak="${t(r.name_ar)}">
                ${oe} <span>${t(r.name_ru)} (${t(r.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${r.connects_left?"ok":"warn"}">
                  ${t(r.connects_left?ce("alpha_connects_both"):ce("alpha_no_connect_left"))}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">${t(ce("alpha_sound_prefix"))}: ${t(r.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${t(r.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">${t(ce("alpha_positions_title"))}</div>
              <div class="forms-grid">
                ${c.map(([o,g])=>`
                  <button type="button" class="form-box ${this.selectedForm===o?"active":""}" data-form-key="${o}">
                    <span class="ar form-glyph">${t(r.forms[o])}</span>
                    <span class="small muted">${t(g)}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">${t(ce("alpha_syllables_title"))}</div>
              <div class="row">
                ${r.syllables.map(o=>`
                  <button type="button" class="syllable-btn" data-speak="${t(o)}">
                    <span class="ar">${t(o)}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top:14px">
          <div class="row" style="justify-content:space-between;margin-bottom:10px">
            <div>
              <h3 style="margin:0">${t(ce("alpha_tracing_title"))}</h3>
              <p class="small muted" style="margin:2px 0 0">${t(ce("alpha_tracing_hint",{g:p}))}</p>
            </div>
            <div class="row">
              <button type="button" class="btn outline sm" id="canvas-clear">${t(ce("alpha_clear_sheet"))}</button>
            </div>
          </div>
          <div class="canvas-wrap">
            <canvas id="trace-canvas" width="640" height="220"></canvas>
          </div>
        </div>

        ${d.length?`
          <h3 style="margin:22px 0 10px">${t(ce("alpha_harakat_title"))}</h3>
          <div class="grid" style="margin-top:0">
            ${d.map(o=>`
              <div class="card">
                <div class="row" style="justify-content:space-between">
                  <b>${t(o.name)}</b>
                  <button type="button" class="syllable-btn sm" data-speak="${t(o.sample)}">
                    <span class="ar">${t(o.sample)}</span>
                  </button>
                </div>
                <p class="small muted" style="margin:8px 0 0">${t(o.desc)}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      `,e.querySelectorAll("[data-letter-idx]").forEach(o=>{o.addEventListener("click",()=>{this.selectedIndex=Number(o.dataset.letterIdx||0),this.selectedForm="isolated",l()})}),e.querySelectorAll("[data-form-key]").forEach(o=>{o.addEventListener("click",()=>{this.selectedForm=o.dataset.formKey||"isolated",l()})}),e.querySelectorAll("[data-speak]").forEach(o=>{o.addEventListener("click",()=>{const g=o.dataset.speak||"";ee.speakArabic(g,"m",n[g]||null)})});const m=e.querySelector("#trace-canvas");m&&(this.initTracingCanvas(m,p),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(m,p)}))};l()}initTracingCanvas(e,s){const a=e.getContext("2d");if(!a)return;const d=e.width,n=e.height;a.clearRect(0,0,d,n),a.save(),a.strokeStyle="rgba(15, 110, 86, 0.25)",a.setLineDash([8,6]),a.lineWidth=2,a.beginPath(),a.moveTo(32,n*.68),a.lineTo(d-32,n*.68),a.stroke(),a.setLineDash([]),a.fillStyle="rgba(15, 110, 86, 0.55)",a.font="600 13px Manrope, sans-serif",a.textAlign="right",a.fillText(ce("alpha_rtl_arrow"),d-36,26),a.fillStyle="rgba(15, 110, 86, 0.16)",a.font='700 126px "Noto Naskh Arabic", "Amiri", serif',a.textAlign="center",a.textBaseline="alphabetic",a.direction="rtl",a.fillText(s,d/2,n*.68),a.restore();let l=!1;const r=p=>{const m=e.getBoundingClientRect();return{x:(p.clientX-m.left)*e.width/m.width,y:(p.clientY-m.top)*e.height/m.height}};e.onpointerdown=p=>{l=!0,e.setPointerCapture(p.pointerId);const m=r(p);a.strokeStyle="#0f6e56",a.lineWidth=7,a.lineCap="round",a.lineJoin="round",a.beginPath(),a.moveTo(m.x,m.y)},e.onpointermove=p=>{if(!l)return;const m=r(p);a.lineTo(m.x,m.y),a.stroke()};const c=()=>{l=!1};e.onpointerup=c,e.onpointercancel=c}}class Ji{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;playingSectionId=null;activeLineId=null;mount(e,s){this.harakat=s.initialHarakat,this.tab="main",this.rootFilter=null;const{bundle:a}=s,d=a.lesson.lesson_type==="alphabet",n=a.sections.some(g=>g.kind==="dialog"),l=a.sections.some(g=>g.kind==="text")||a.lesson.lesson_type==="reading",r=P.prefs.lang,c=g=>q(r,g),p=c(d?"les_tab_alphabet":l&&!n?"les_tab_reading":l&&n?"les_tab_dialog_text":"les_tab_dialog"),m=new Map(s.characters.map(g=>[g.id,g])),o=()=>{ee.stop(),this.playingSectionId=null,this.activeLineId=null;const g=[["main",p],["vocabulary",`${c("les_tab_vocab")} (${a.words.length})`],["grammar",c("les_tab_grammar")],["exercises",`${c("les_tab_exercises")} (${a.exercises.length})`],["final_check",c("les_tab_final")]];e.innerHTML=`
        <div class="lesson-topbar">
          <button type="button" class="btn outline sm" id="lesson-back">${t(c("les_back"))}</button>
          <div class="row">
            <div class="seg-group" role="group">
              ${[["full",c("les_harakat_full")],["endings",c("les_harakat_endings")],["plain",c("les_harakat_plain")]].map(([h,b])=>`<button type="button" class="seg-btn ${this.harakat===h?"active":""}" data-harakat="${h}">${t(b)}</button>`).join("")}
            </div>
            <button type="button" class="seg-btn ${this.showTranslation?"active":""}" id="toggle-tr">
              ${t(this.showTranslation?c("les_tr_on"):c("les_tr_off"))}
            </button>
          </div>
        </div>

        <section class="card lesson-banner">
          <div class="row" style="justify-content:space-between">
            <span class="badge ok">${t(c(d?"les_tab_alphabet":l&&!n?"les_tab_reading":"les_main_course"))} · ~${a.lesson.estimated_min} ${t(c("study_min"))}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${t(a.lesson.title)}</h1>
          ${a.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${t(ie(a.lesson.title_ar,this.harakat))}</div>`:""}
          ${a.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${t(a.lesson.summary)}</p>`:""}
        </section>

        ${a.sources.length?this.renderIslamicSources(a.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${g.map(([h,b])=>`<button type="button" class="ltab ${this.tab===h?"active":""}" data-ltab="${h}">${b}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{ee.stop(),s.onBack()}),e.querySelectorAll("[data-harakat]").forEach(h=>{h.addEventListener("click",()=>{this.harakat=h.dataset.harakat||"full",o()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,o()}),e.querySelectorAll("[data-ltab]").forEach(h=>{h.addEventListener("click",()=>{this.tab=h.dataset.ltab||"main",o()})}),e.querySelectorAll("[data-speak-source]").forEach(h=>{h.addEventListener("click",()=>{const b=h.dataset.speakSource||"",y=h.dataset.sourceAudio||null,f=h.dataset.sourceType==="quran";ee.speakArabic(b,"m",y,!f)})});const u=e.querySelector("#lesson-tab-body");if(u)if(this.tab==="main")if(d){const h=a.sections.find(b=>b.kind==="alphabet");new Qi().mount(u,h?.config||{})}else this.renderDialogs(u,a,m);else this.tab==="vocabulary"?this.renderVocabulary(u,a,s.studentId,s):this.tab==="grammar"?this.renderGrammar(u,a):this.tab==="exercises"?new Ue().mount(u,{exercises:a.exercises,harakatMode:this.harakat,finalCheckMode:!1}):this.tab==="final_check"&&this.renderFinalCheck(u,s)};o()}renderIslamicSources(e){return e.map(s=>{let a=s.title;const d=P.prefs.lang;if(s.source_type==="quran"&&s.surah_name_ru&&s.ayah_from){const n=s.ayah_to&&s.ayah_to!==s.ayah_from?`${s.ayah_from}–${s.ayah_to}`:`${s.ayah_from}`;a=q(d,"les_quran_cite").replace("{num}",String(s.surah_number??"")).replace("{name}",s.surah_name_ru).replace("{ayah}",n)}else if(s.source_type==="hadith"&&s.collection_name){const n=s.authenticity_grade==="sahih"?q(d,"les_hadith_sahih"):s.authenticity_grade||"";a=q(d,"les_hadith_cite").replace("{col}",s.collection_name).replace("{num}",s.hadith_number?`, № ${s.hadith_number}`:"").replace("{grade}",n)}return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">${t(q(P.prefs.lang,"les_source_verified"))}</span>
                ${s.source_type==="quran"?`<span class="badge">${t(q(P.prefs.lang,"les_reciter_husary"))}</span>`:""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${t(s.ar_text)}"
                data-source-audio="${t(s.audio_url||"")}"
                data-source-type="${t(s.source_type)}"
              >
                ${oe} <span>${t(q(P.prefs.lang,"les_listen"))}</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${t(ie(s.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${t(s.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${t(a)}</div>
          </aside>
        `}).join("")}renderDialogs(e,s,a){const d=s.sections.filter(p=>p.kind==="dialog"||p.kind==="text"),n=s.lesson.lesson_type==="reading",l=d.length>0?d.map(p=>({id:p.id,kind:p.kind==="text"||n?"text":"dialog",title:p.title,titleAr:p.title_ar,lines:s.lines.filter(m=>m.section_id===p.id)})):[{id:0,kind:n?"text":"dialog",title:n?"Текст для чтения":"Диалог урока",titleAr:null,lines:s.lines}],r=l.every(p=>p.kind==="text"),c=()=>{const p=P.prefs.lang,m=o=>q(p,o);e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${t(m(r?"les_reading_hint":"les_dialog_hint"))}
        </p>
        ${l.map(o=>o.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${t(o.title)}</h3>
                      ${o.titleAr?`<div class="ar small muted">${t(ie(o.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">${t(m("les_tr_paragraph"))}</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">${t(m("les_tr_sentences"))}</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===o.id?"gold":""}" data-play-scene="${o.id}">
                        ${this.playingSectionId===o.id?`${Gt} <span>${t(m("les_stop"))}</span>`:`${Vt} <span>${t(m("les_play_all_text"))}</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${o.lines.map((g,u)=>`
                            <div class="reading-sentence-row ${this.activeLineId===g.id?"speaking":""}" data-line-id="${g.id}">
                              <div class="reading-sentence-num">${u+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${t(ie(g.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${t(g.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${o.lines.map(g=>`<span class="reading-sentence ${this.activeLineId===g.id?"speaking":""}" data-line-id="${g.id}" title="Нажмите, чтобы прослушать это предложение">${t(ie(g.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>${t(m("les_tr_divider"))}</span></div>
                        <div class="reading-tr-prose">
                          ${o.lines.map(g=>`<span class="reading-tr-sentence ${this.activeLineId===g.id?"speaking":""}" data-line-id="${g.id}">${t(g.ru)}</span>`).join(" ")}
                        </div>
                      `:""}
                    </div>
                  `}
                </article>
              `:`
              <div class="card" style="margin-bottom:16px">
                <div class="row" style="justify-content:space-between;margin-bottom:14px">
                  <div>
                    <h3 style="margin:0">${t(o.title)}</h3>
                    ${o.titleAr?`<div class="ar small muted">${t(ie(o.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===o.id?"gold":""}" data-play-scene="${o.id}">
                    ${this.playingSectionId===o.id?`${Gt} <span>${t(m("les_stop"))}</span>`:`${Vt} <span>${t(m("les_play_all_dialog"))}</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${o.lines.map(g=>{const u=g.character_id?a.get(g.character_id):void 0,h=u?.name_ru||"",b=g.speaker_name_ar||u?.name_ar||"",y=this.activeLineId===g.id;return`
                        <div class="dlg-line slot-${g.speaker_slot} ${y?"speaking":""}" data-line-id="${g.id}">
                          <div class="dlg-avatar slot-${g.speaker_slot}">
                            <span class="ar">${t((b||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${t(h)}</span>
                              ${b?`<span class="ar small muted">${t(ie(b,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${t(ie(g.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${t(g.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(o=>{o.addEventListener("click",()=>{this.readingTrMode=o.dataset.trMode||"paragraph",c()})}),e.querySelectorAll("[data-line-id]").forEach(o=>{o.addEventListener("click",()=>{const g=Number(o.dataset.lineId),u=s.lines.find(h=>h.id===g);u&&(this.playingSectionId=null,this.activeLineId=u.id,c(),ee.speakArabic(u.ar_vocalized,u.voice,u.audio_url).then(()=>{this.activeLineId===u.id&&(this.activeLineId=null,c())}))})}),e.querySelectorAll("[data-play-scene]").forEach(o=>{o.addEventListener("click",()=>{const g=Number(o.dataset.playScene);if(this.playingSectionId===g){ee.stop(),this.playingSectionId=null,this.activeLineId=null,c();return}const u=l.find(h=>h.id===g);u&&(this.playingSectionId=g,ee.playDialogSequence(u.lines,h=>{this.activeLineId=h,h===null&&(this.playingSectionId=null),c()}))})})};c()}renderVocabulary(e,s,a,d){const n=[...new Set(s.words.map(o=>o.root).filter(o=>!!o))],l=this.rootFilter?s.words.filter(o=>o.root===this.rootFilter):s.words,r=jt(),c=d?.practicedWordIds??new Set,p=s.words.filter(o=>c.has(o.id)).length,m=o=>q(P.prefs.lang,o);e.innerHTML=`
      ${s.words.length>0&&d?.onPracticeLessonWords?`
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <b>${t(m("les_vocab_practice_title"))}</b>
            <div class="small muted"><b>${p}</b> / <b>${s.words.length}</b> (≥ 70%)</div>
          </div>
          <button type="button" class="btn sm" id="lesson-practice-words">${t(m("les_vocab_practice_btn"))}</button>
        </div>
      `:""}
      ${n.length?`
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">${t(m("les_roots_nav"))}</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter===null?"active":""}" data-root="">${t(m("srs_filter_all"))} (${s.words.length})</button>
            ${n.map(o=>`<button type="button" class="seg-btn ${this.rootFilter===o?"active":""}" data-root="${t(o)}"><span class="ar">${t(o)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${l.map(o=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${o.part_of_speech?`<span class="badge">${t(Mt(o.part_of_speech))}</span>`:""}
                ${o.gender?`<span class="badge">${t(q(P.prefs.lang,o.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
                ${c.has(o.id)?`<span class="badge ok">${t(m("les_in_practice"))}</span>`:""}
              </div>
              <div class="row" style="gap:6px">
                <button
                  type="button"
                  class="icon-btn ${r.has(o.id)?"fav-active":""}"
                  title="${r.has(o.id)?"Убрать из избранного":"В избранное"}"
                  data-fav-word="${o.id}"
                >${r.has(o.id)?"★":"☆"}</button>
                <button type="button" class="icon-btn" title="Прослушать слово" data-speak-word="${o.id}">
                  ${oe}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${t(ie(o.ar_vocalized,this.harakat))}</div>
            ${o.transcription?`<div class="small muted">[${t(o.transcription)}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${t(o.ru)}</div>`:""}

            <div class="vocab-meta">
              ${o.plural_ar?`<div><span class="muted">${t(m("srs_plural"))}:</span> <span class="ar" style="font-size:18px">${t(ie(o.plural_ar,this.harakat))}</span></div>`:""}
              ${o.root?`<div><span class="muted">${t(m("srs_root"))}:</span> <button type="button" class="link-chip ar" data-root="${t(o.root)}">${t(o.root)}</button></div>`:""}
            </div>

            ${o.grammar_notes?`<p class="small muted" style="margin:8px 0 0" dir="ltr">${this.renderMixedArabic(o.grammar_notes)}</p>`:""}

            ${o.examples.length?`
              <div class="vocab-examples">
                ${o.examples.map(g=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${t(g.ar_vocalized)}" data-speak-we-url="${t(g.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${t(ie(g.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${oe}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${t(g.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{d?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(o=>{o.addEventListener("click",()=>{const g=o.dataset.root||"";this.rootFilter=g||null,this.renderVocabulary(e,s,a,d)})}),e.querySelectorAll("[data-fav-word]").forEach(o=>{o.addEventListener("click",async()=>{const g=Number(o.dataset.favWord),u=await Ms(a,g,r.has(g));u?r.add(g):r.delete(g),o.textContent=u?"★":"☆",o.classList.toggle("fav-active",u)})}),e.querySelectorAll("[data-speak-word]").forEach(o=>{o.addEventListener("click",()=>{const g=Number(o.dataset.speakWord),u=s.words.find(h=>h.id===g);u&&ee.speakArabic(u.ar_vocalized,"m",u.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(o=>{o.addEventListener("click",()=>{const g=o.dataset.speakWe||"",u=o.dataset.speakWeUrl||null;ee.speakArabic(g,"m",u)})})}renderGrammar(e,s){if(!s.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=s.grammar.map(a=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${t(a.title)}</h2>
        ${a.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${t(a.title_ar)}</div>`:""}
        <div class="gram-prose">${Zs(a.explanation_md)}</div>

        ${(a.tables_json||[]).map(d=>`
          <div class="table-wrap" style="margin-top:16px">
            ${d.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${t(d.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${d.headers.map(n=>`<th>${t(n)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${d.rows.map(n=>`<tr>${n.map(l=>{const r=/[\u0600-\u06FF]/.test(l),c=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(l);return r&&!c?`<td class="ar" dir="rtl" style="font-size:20px">${t(ie(l,this.harakat))}</td>`:r?`<td dir="ltr">${this.renderMixedArabic(l)}</td>`:`<td>${t(l)}</td>`}).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(a.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">${t(q(P.prefs.lang,"les_gram_compare"))}</h3>
          <div class="list-stack">
            ${a.comparisons_json.map(d=>`
              <div class="compare-box">
                <div class="compare-pair">
                  ${this.renderCompareSide(d.left)}
                  <div style="font-weight:800;color:var(--brand)">↔</div>
                  ${this.renderCompareSide(d.right)}
                </div>
                <div class="small muted" style="margin-top:6px" dir="ltr">${this.renderMixedArabic(d.note)}</div>
              </div>
            `).join("")}
          </div>
        `:""}

        ${(a.examples_json||[]).length?`
          <h3 style="margin:18px 0 8px">${t(q(P.prefs.lang,"les_gram_examples"))}</h3>
          <div class="list-stack">
            ${a.examples_json.map(d=>`
              <div class="gram-example" data-speak-gram="${t(d.ar)}" data-speak-gram-url="${t(d.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${t(ie(d.ar,this.harakat))}</div>
                  <span class="muted">${oe}</span>
                </div>
                <div class="muted small">${t(d.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(a=>{a.addEventListener("click",()=>{ee.speakArabic(a.dataset.speakGram||"","m",a.dataset.speakGramUrl||null)})})}renderFinalCheck(e,s){const a=n=>q(P.prefs.lang,n),d=s.bundle.exercises.filter(n=>n.type!=="pronunciation_repeat");e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">${t(a("les_final_title"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ≥ <b>${pe}%</b> (≥ <b>90%</b> — ${t(a("study_golden"))})
        </p>
        <button type="button" class="btn gold" id="start-final-check">${t(a("les_final_start"))} (${d.length})</button>
      </div>
      <div id="final-runner-slot"></div>
    `,e.querySelector("#start-final-check")?.addEventListener("click",()=>{const n=e.querySelector("#final-runner-slot");n&&new Ue().mount(n,{exercises:d,harakatMode:this.harakat,finalCheckMode:!0,onComplete:async(l,r)=>{await ea(s.studentId,s.bundle.lesson.id,l,r.map(o=>({prompt:o.prompt,yours:o.yours,expected:o.expected}))),await s.onProgressUpdated();const c=l>=pe,p=P.prefs.lang,m=document.createElement("div");m.className="card",m.style.marginBottom="14px",m.style.borderColor=c?"var(--ok)":"var(--danger)",m.innerHTML=`
            <span class="badge ${c?"ok":"danger-badge"}">
              ${t((c?q(p,"les_passed_badge"):q(p,"les_failed_badge")).replace("{pct}",String(l)).replace("{need}",String(pe)))}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${t((c?q(p,"les_passed_desc"):q(p,"les_failed_desc")).replace("{need}",String(pe)))}
            </p>
            <div class="row" style="gap:8px">
              ${s.bundle.words.length>0&&s.onPracticeLessonWords?`<button type="button" class="btn sm" id="final-practice-words">${t(q(p,"les_practice_words_btn"))}</button>`:""}
              <button type="button" class="btn outline sm" id="final-back-module">${t(q(p,"les_back_module_btn"))}</button>
            </div>
          `,n.prepend(m),m.querySelector("#final-practice-words")?.addEventListener("click",()=>{s.onPracticeLessonWords?.()}),m.querySelector("#final-back-module")?.addEventListener("click",()=>{ee.stop(),s.onBack()})}})})}renderMixedArabic(e){const s=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;let a="",d=0;for(const n of e.matchAll(s)){const l=n.index??0;l>d&&(a+=t(e.slice(d,l))),a+=`<span class="ar-inline" dir="rtl">${t(ie(n[0],this.harakat))}</span>`,d=l+n[0].length}return d<e.length&&(a+=t(e.slice(d))),a}renderCompareSide(e){const s=/[\u0600-\u06FF]/.test(e),a=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(e);return s&&!a?`<div class="ar" dir="rtl" style="font-size:20px">${t(ie(e,this.harakat))}</div>`:s?`<div dir="ltr" style="font-size:15px;line-height:1.5">${this.renderMixedArabic(e)}</div>`:`<div style="font-size:15px">${t(e)}</div>`}}const gs='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';async function Ws(i){document.getElementById("ar-notif-backdrop")?.remove();const e=document.createElement("div");e.id="ar-notif-backdrop",e.className="settings-backdrop",e.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top">✕</button>
      </div>
      <div id="notif-body-slot">
        <p class="small muted">Загрузка уведомлений…</p>
      </div>
    </div>
  `,document.body.appendChild(e);const s=()=>{e.remove()};e.addEventListener("click",l=>{l.target===e&&s()}),e.querySelector("#notif-close-top")?.addEventListener("click",s);const a=e.querySelector("#notif-body-slot");if(!a)return;let d=[];const n=()=>{const l=d.filter(r=>!r.read_at).length;if(i.onUnreadChanged(l),!d.length){a.innerHTML=`
        <p class="small muted" style="margin:8px 0 16px">
          У вас пока нет уведомлений. Здесь будут появляться сообщения от преподавателя, новые домашние задания и результаты проверки ваших письменных работ.
        </p>
        <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
      `,a.querySelector("#notif-done-btn")?.addEventListener("click",s);return}a.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <span class="small muted">Непрочитанных: <b>${l}</b></span>
        ${l>0?'<button type="button" class="btn outline sm" id="notif-read-all">Отметить все прочитанными</button>':""}
      </div>
      <div class="list-stack" style="max-height:58vh;overflow-y:auto;margin-bottom:14px">
        ${d.map(r=>{const c=!r.read_at;return`
              <div
                class="notif-card ${c?"unread":""}"
                data-notif-id="${t(r.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${c?"var(--brand)":"var(--border)"};background:${c?"var(--brand-soft)":"var(--bg)"}"
              >
                <div class="row" style="justify-content:space-between;margin-bottom:4px">
                  <div class="row" style="gap:6px">
                    ${c?'<span class="badge ok">Новое</span>':""}
                    ${r.audience_label?`<span class="badge">${t(r.audience_label)}</span>`:""}
                  </div>
                  <span class="small muted">${new Date(r.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}</span>
                </div>
                <div style="font-weight:800;margin-bottom:4px">${t(r.title)}</div>
                ${r.body?`<div class="small" style="white-space:pre-wrap;opacity:.92">${t(r.body)}</div>`:""}
                ${r.assignment_id?`<div style="margin-top:8px">
                         <button type="button" class="btn sm" data-goto-hw="${t(r.message_id)}">Открыть задание →</button>
                       </div>`:r.audience_label&&r.audience_label.includes("эфир")||r.body.includes("#live")?`<div style="margin-top:8px">
                         <button type="button" class="btn gold sm" data-goto-live="${t(r.message_id)}">📹 Войти в прямой эфир →</button>
                       </div>`:""}
              </div>
            `}).join("")}
      </div>
      <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
    `,a.querySelector("#notif-done-btn")?.addEventListener("click",s),a.querySelector("#notif-read-all")?.addEventListener("click",async()=>{await si();const r=new Date().toISOString();d=d.map(c=>({...c,read_at:c.read_at||r})),n()}),a.querySelectorAll("[data-notif-id]").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.notifId||"",p=d.find(m=>m.message_id===c);p&&!p.read_at&&(p.read_at=new Date().toISOString(),await ft(c),n())})}),a.querySelectorAll("[data-goto-hw]").forEach(r=>{r.addEventListener("click",async c=>{c.stopPropagation();const p=r.dataset.gotoHw||"";await ft(p),i.onUnreadChanged(d.filter(m=>!m.read_at&&m.message_id!==p).length),s(),i.onOpenHomework()})}),a.querySelectorAll("[data-goto-live]").forEach(r=>{r.addEventListener("click",async c=>{c.stopPropagation();const p=r.dataset.gotoLive||"";await ft(p),i.onUnreadChanged(d.filter(m=>!m.read_at&&m.message_id!==p).length),s(),i.onOpenLive&&i.onOpenLive()})})};try{d=await ti(i.studentId),n()}catch(l){a.innerHTML=`<p class="small muted">Не удалось загрузить уведомления: ${t(l.message)}</p>`}}function Yi(i,e){const s=P.prefs.lang,a=f=>q(s,f),d=e.overview,n=e.progression,l=d?.lessons??[],r=d?.chapters??[],c=d?.modules??[],p=d?.levels??[];let m=e.selectedLevelId;if(m===null||!p.some(f=>f.id===m)){const f=e.profile?.current_level_id?p.find(T=>T.id===e.profile?.current_level_id&&(!n||n.unlockedLevelIds.has(T.id))):void 0,L=p.find(T=>c.some(x=>x.level_id===T.id)&&(!n||n.unlockedLevelIds.has(T.id))),S=p.find(T=>c.some(x=>x.level_id===T.id));m=(f??L??S??p[0])?.id??null}const o=e.activeModuleId!==null?c.find(f=>f.id===e.activeModuleId):void 0,g=o?n?.modules.get(o.id):void 0;if(o&&(!g||g.unlocked)){const f=p.find(M=>M.id===o.level_id),L=r.filter(M=>M.module_id===o.id),S=L.flatMap(M=>l.filter(j=>j.chapter_id===M.id)),T=S.filter(M=>!!n?.lessons.get(M.id)?.passed).length,x=S.length>0?Math.round(T/S.length*100):0,N=Array.isArray(o.objectives)?o.objectives:[];i.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">${t(a("study_all_modules"))}</button>
        <div class="row" style="gap:8px">
          ${f?`<span class="badge">${t(f.code)} · ${t(f.title)}</span>`:""}
          <span class="badge ok">${t(a("study_credited"))}: ${T}/${S.length} (${x}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${t(o.title)}</h1>
        ${o.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${t(o.title_ar)}</div>`:""}
        ${o.description?`<p class="small muted" style="margin:8px 0 0">${t(o.description)}</p>`:""}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${x}%"></div>
        </div>
        ${N.length>0&&s==="ru"?`
          <details class="mod-objectives">
            <summary class="small">${t(a("study_objectives"))} (${N.length})</summary>
            <ul>
              ${N.map(M=>`<li class="small muted">${t(String(M))}</li>`).join("")}
            </ul>
          </details>
        `:""}
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${L.map(M=>{const j=n?.chapters.get(M.id),z=!j||j.unlocked,G=l.filter(A=>A.chapter_id===M.id),H=G.filter(A=>!!n?.lessons.get(A.id)?.passed).length;return`
              <section class="card chapter-group-card ${z?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${t(M.title)}</div>
                      ${z?j?.completed?`<span class="badge ok">${qt} <span>${t(a("study_chapter_done"))}</span></span>`:"":`<span class="badge lock-badge">${ue} <span>${t(a("home_in_order"))}</span></span>`}
                    </div>
                    ${M.theme?`<div class="small muted">${t(M.theme)}</div>`:""}
                  </div>
                  <span class="badge ${H===G.length&&G.length>0?"ok":""}">
                    ${H}/${G.length} ${t(a("home_unit_les"))}
                  </span>
                </div>

                ${!z&&j?.lockReason?`<div class="gate-lock-note">${ue} <span>${t(j.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${G.map(A=>{const $=n?.lessons.get(A.id),w=!$||$.unlocked,k=A.lesson_type==="alphabet"?a("study_lesson_alphabet"):A.lesson_type==="reading"?a("study_lesson_reading"):a("study_lesson_dialog");return`
                        <button
                          type="button"
                          class="lesson-row-btn ${w?"":"is-locked"}"
                          data-study-lesson="${A.id}"
                          ${w?"":"disabled"}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${t(k)}</span>
                              <span class="small muted">~${A.estimated_min} ${t(a("study_min"))}</span>
                              ${$&&$.bestScore>0?$.golden?`<span class="badge ok">${t(a("study_golden"))} · ${$.bestScore}%</span>`:$.passed?`<span class="badge ok">${t(a("study_passed"))} · ${$.bestScore}%</span>`:`<span class="badge warn">${$.bestScore}% (≥ ${pe}%)</span>`:w?"":`<span class="badge lock-badge">${ue} <span>${t(a("home_locked"))}</span></span>`}
                            </div>
                            <div class="lesson-row-title">${t(A.title)}</div>
                            ${A.title_ar?`<div class="ar small muted lesson-row-ar">${t(A.title_ar)}</div>`:""}
                            ${!w&&z&&$?.lockReason?`<div class="small muted" style="margin-top:3px">${t($.lockReason)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${w?"→":ue}</span>
                        </button>
                      `}).join("")}
                </div>

                ${z&&j?`
                  <div class="chapter-gate-box">
                    <div class="chapter-gate-title">${t(a("study_chapter_gate"))}</div>
                    <div class="chapter-gate-steps">
                      <div class="gate-step-chip ${j.lessonsOk?"done":""}">
                        <span>${j.lessonsOk?"✓":"1."} ${t(a("gate_ch_lessons"))} (≥ ${pe}%): <b>${j.lessonsPassed}/${j.lessonsTotal}</b></span>
                      </div>
                      <div class="gate-step-chip ${j.wordsOk?"done":""}">
                        <span>${j.wordsOk?"✓":"2."} ${t(a("gate_ch_words"))} (≥ 70%): <b>${j.wordsPracticed}/${j.wordsTotal}</b> (${j.wordsPct}%)</span>
                      </div>
                      ${j.chapterExamId?`<div class="gate-step-chip ${j.examPassed?"done":""}">
                               <span>${j.examPassed?"✓":"3."} ${t(a("gate_ch_exam"))} (≥ 80%): <b>${t(j.examPassed?a("gate_exam_passed"):j.examReady?a("gate_exam_open"):a("home_in_order"))}</b></span>
                             </div>`:""}
                    </div>
                    <div class="row" style="margin-top:10px;gap:8px">
                      ${j.wordsTotal>0&&e.onPracticeChapterWords?`<button
                               type="button"
                               class="btn ${!j.wordsOk&&j.lessonsOk?"":"outline"} sm"
                               data-practice-chapter="${M.id}"
                             >
                               ${t(j.wordsOk?a("study_repeat_ch_words"):`${a("study_practice_ch_words")} (${a("gate_need_more").replace("{n}",String(Math.max(1,j.wordsRequired-j.wordsPracticed)))})`)}
                             </button>`:""}
                      ${j.chapterExamId&&e.onOpenExam?j.examReady?`<button
                                 type="button"
                                 class="btn ${j.examPassed?"outline":"gold"} sm"
                                 data-open-exam="${t(j.chapterExamId)}"
                               >
                                 ${t(j.examPassed?a("study_retake_ch_exam"):a("study_take_ch_exam"))}
                               </button>`:`<span class="small muted">${t(a("gate_ch_exam_hint"))}</span>`:""}
                    </div>
                  </div>
                `:""}
              </section>
            `}).join("")}
      </div>

      ${g?.moduleExamId&&e.onOpenExam?`
        <section class="card module-exam-gate-card" style="margin-top:16px">
          <div class="row" style="justify-content:space-between;gap:12px">
            <div>
              <span class="badge ${g.examPassed?"ok":g.examReady?"warn":"lock-badge"}">
                ${g.examPassed?"✓ Итоговый рубеж модуля пройден":g.examReady?"Рубеж модуля открыт":"Итоговый рубеж модуля"}
              </span>
              <h3 style="margin:8px 0 4px">${t(g.moduleExamTitle||"Итоговый экзамен модуля")}</h3>
              <p class="small muted" style="margin:0">
                ${g.examPassed?"Экзамен модуля успешно сдан (80%+). Следующий модуль программы разблокирован!":g.examReady?"Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.":`Завершите все главы модуля (${g.chaptersCompleted} из ${g.chaptersTotal}), чтобы получить допуск к итоговому экзамену модуля.`}
              </p>
            </div>
            ${g.examReady?`<button type="button" class="btn ${g.examPassed?"outline":"gold"} sm" data-open-exam="${t(g.moduleExamId)}">
                     ${g.examPassed?"Пройти ещё раз":"Сдать экзамен модуля →"}
                   </button>`:""}
          </div>
        </section>
      `:""}
    `,i.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),i.querySelectorAll("[data-study-lesson]").forEach(M=>{M.addEventListener("click",()=>{const j=Number(M.dataset.studyLesson),z=n?.lessons.get(j);if(z&&!z.unlocked)return;const G=l.find(H=>H.id===j);G&&e.onOpenLesson(G)})}),i.querySelectorAll("[data-practice-chapter]").forEach(M=>{M.addEventListener("click",()=>{const j=Number(M.dataset.practiceChapter),z=L.find(A=>A.id===j),G=n?.chapters.get(j);if(!z||!G||!e.onPracticeChapterWords)return;const H=G.unpracticedWordIds.length>0?G.unpracticedWordIds:G.wordIds;e.onPracticeChapterWords(z.title,H,G.wordIds)})}),i.querySelectorAll("[data-open-exam]").forEach(M=>{M.addEventListener("click",()=>{const j=M.dataset.openExam;j&&e.onOpenExam&&e.onOpenExam(j)})});return}const u=p.find(f=>f.id===m)??p[0],h=u?n?.levels.get(u.id):void 0,b=u?c.filter(f=>f.level_id===u.id):[],y=b.flatMap(f=>r.filter(L=>L.module_id===f.id).flatMap(L=>l.filter(S=>S.chapter_id===L.id)));i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">${t(a("study_title"))}</h1>
        <p class="small muted" style="margin:0">${t(a("study_sub"))}</p>
      </div>
    </div>

    ${p.length>1?`
      <div class="level-switcher-wrap" style="margin-top:12px">
        <div class="level-pills" role="tablist" aria-label="Уровни программы">
          ${p.map(f=>{const L=c.filter(M=>M.level_id===f.id).length,S=u?.id===f.id,T=n?.levels.get(f.id),x=!T||T.unlocked,N=f.status==="published"&&L>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${S}"
                  class="level-pill ${S?"active":""} ${N?"":"soon"}"
                  data-study-level="${f.id}"
                >
                  <span class="level-pill-code">${x?"":`${ue} `}${t(f.code)}</span>
                  <span class="level-pill-name">${t(f.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
                  ${N?`<span class="level-pill-cnt">${L} мод.</span>`:'<span class="level-pill-cnt">Скоро</span>'}
                </button>
              `}).join("")}
        </div>
      </div>
    `:""}

    ${u?`
      <div class="active-level-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ${u.status==="published"&&b.length>0?"ok":""}">
              ${u.cefr_hint?t(u.cefr_hint)+" · ":""}${u.status==="published"&&b.length>0?`${y.length} ${t(a("study_lessons_in_prog"))}`:"…"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${qs(u.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${t(u.title)}</h2>
          ${u.description?`<p class="small muted" style="margin:4px 0 0">${t(u.description)}</p>`:""}
        </div>
      </div>

      ${h&&!h.unlocked&&h.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${ue} <span>${t(h.lockReason)}</span></div></div>`:""}

      ${b.length>0?`
        <div class="modules-grid">
          ${b.map(f=>{const L=n?.modules.get(f.id),S=!L||L.unlocked,T=r.filter(z=>z.module_id===f.id),x=T.flatMap(z=>l.filter(G=>G.chapter_id===z.id)),N=x.filter(z=>!!n?.lessons.get(z.id)?.passed).length,M=x.filter(z=>!!n?.lessons.get(z.id)?.golden).length,j=x.length>0?Math.round(N/x.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${S?"":"is-locked"}"
                  data-study-module="${f.id}"
                  ${S?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${T.length} ${t(a("home_unit_ch"))} · ${x.length} ${t(a("home_unit_les"))}</span>
                    ${S?L?.completed?`<span class="badge ok">${qt} <span>${t(a("home_completed"))}</span></span>`:M>0?`<span class="badge ok">${t(a("study_golden"))}: ${M}</span>`:N>0?`<span class="badge ok">${j}%</span>`:`<span class="small muted">${t(a("study_module_word"))} ${f.number}</span>`:`<span class="badge lock-badge">${ue} <span>${t(a("home_in_order"))}</span></span>`}
                  </div>
                  <div class="module-card-title">${t(f.title)}</div>
                  ${f.title_ar?`<div class="ar module-card-ar">${t(f.title_ar)}</div>`:""}
                  ${f.description?`<p class="small muted module-card-desc">${t(f.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!S&&L?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${ue} <span>${t(L.lockReason)}</span></div>`:""}
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${j}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">${t(a("home_passed_of"))}: <b>${N}</b> / ${x.length}</span>
                      <span class="module-card-cta">${t(a(S?"study_open_lessons":"home_locked"))}</span>
                    </div>
                  </div>
                </button>
              `}).join("")}
        </div>

        ${h?.levelExamId&&e.onOpenExam?`
          <section class="card module-exam-gate-card" style="margin-top:16px">
            <div class="row" style="justify-content:space-between;gap:12px">
              <div>
                <span class="badge ${h.examPassed?"ok":h.examReady?"warn":"lock-badge"}">
                  ${t(h.examPassed?a("gate_level_exam_done"):h.examReady?a("gate_level_exam_open"):a("gate_level_exam_badge"))}
                </span>
                <h3 style="margin:8px 0 4px">${t(h.levelExamTitle||a("ex_scope_level"))}</h3>
                <p class="small muted" style="margin:0">
                  ${t(h.examPassed?a("gate_level_exam_done"):h.examReady?a("gate_level_exam_open"):a("gate_complete_mods").replace("{done}",String(h.modulesCompleted)).replace("{tot}",String(h.modulesTotal)))}
                </p>
              </div>
              ${h.examReady?`<button type="button" class="btn ${h.examPassed?"outline":"gold"} sm" data-open-level-exam="${t(h.levelExamId)}">
                       ${h.examPassed?"Пройти ещё раз":"Сдать выпускной экзамен →"}
                     </button>`:""}
            </div>
          </section>
        `:""}
      `:`
        <div class="card" style="margin-top:12px">
          <p class="muted" style="margin:0">
            Модули для <b>${t(u.title)}</b> готовятся к публикации по утверждённой методической программе.
          </p>
        </div>
      `}
    `:""}
  `,i.querySelectorAll("[data-study-level]").forEach(f=>{f.addEventListener("click",()=>{e.onSelectLevel(Number(f.dataset.studyLevel))})}),i.querySelectorAll("[data-study-module]").forEach(f=>{f.addEventListener("click",()=>{const L=Number(f.dataset.studyModule),S=n?.modules.get(L);S&&!S.unlocked||(e.onSelectModule(L),window.scrollTo(0,0))})}),i.querySelector("[data-open-level-exam]")?.addEventListener("click",f=>{const L=f.currentTarget.dataset.openLevelExam;L&&e.onOpenExam&&e.onOpenExam(L)})}const _t={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function Xi(i,e){i.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let s;try{s=await It()}catch(o){i.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${t(o.message)}</p></div>`;return}const a={male:{mode:s.male.mode,selected:new Set(s.male.students.filter(o=>o.on).map(o=>o.id)),query:"",inviteText:"",dirty:!1},female:{mode:s.female.mode,selected:new Set(s.female.students.filter(o=>o.on).map(o=>o.id)),query:"",inviteText:"",dirty:!1}};let d=null;const n=o=>{const g=a[o],u=s[o].students;return[g.mode==="all"?u.length:u.filter(b=>g.selected.has(b.id)).length,u.length]},l=o=>{const[g,u]=n(o);return u===0?"В этом отделении пока нет учеников":g>0?`Доступ к эфиру и ссылку получат: ${g} из ${u}`:"Никто из отделения не получит доступ к эфиру"},r=`${window.location.origin}${window.location.pathname}#live`,c=o=>{const g=a[o],u=s[o].students,h=g.mode==="selected",[b]=n(o),y=g.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${o}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${t(_t[o])}</h3>
          <span class="badge ${b>0?"ok":""}">${b} уч.</span>
        </div>

        <div class="row" style="gap:8px;margin-bottom:12px">
          <button
            type="button"
            class="seg-btn ${h?"":"active"}"
            data-lv-mode="${o}"
            data-val="all"
          >
            Всем ученикам класса
          </button>
          <button
            type="button"
            class="seg-btn ${h?"active":""}"
            data-lv-mode="${o}"
            data-val="selected"
          >
            Выбранным
          </button>
        </div>

        ${h?`
          <div class="field" style="margin-bottom:8px">
            <input
              type="search"
              placeholder="Поиск ученика по имени…"
              data-lv-search="${o}"
              value="${t(g.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${o}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${o}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${o}">
            ${u.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':u.map(f=>{const L=y&&!f.name.toLowerCase().includes(y);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${t(f.name.toLowerCase())}"
                          ${L?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${o}"
                            value="${t(f.id)}"
                            ${g.selected.has(f.id)?"checked":""}
                          />
                          <span style="font-weight:700;flex:1">${t(f.name)}</span>
                          <span class="badge">${t(f.group)}</span>
                        </label>
                      `}).join("")}
          </div>
        `:`<p class="small muted" style="margin:0 0 10px">
                 Доступ к прямому эфиру открыт всем ученикам групп этого отделения, включая новых участников.
               </p>`}

        <div
          class="small"
          data-lv-counter="${o}"
          style="font-weight:700;margin:10px 0;color:${b>0?"var(--ok)":"var(--danger)"}"
        >
          ${t(l(o))}
        </div>

        <button
          type="button"
          class="btn sm"
          data-lv-save="${o}"
          style="width:100%;margin-bottom:14px"
          ${g.dirty?"":"disabled"}
        >
          ${g.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены"}
        </button>

        <div style="padding-top:12px;border-top:1px solid var(--border)">
          <div class="small" style="font-weight:800;margin-bottom:6px">Отправить ссылку на эфир сейчас</div>
          <div class="field" style="margin-bottom:8px">
            <input
              type="text"
              maxlength="300"
              placeholder="Комментарий, например: эфир начнётся в 19:00 (необязательно)"
              data-lv-msg="${o}"
              value="${t(g.inviteText)}"
            />
          </div>
          <button
            type="button"
            class="btn gold sm"
            data-lv-send="${o}"
            style="width:100%"
            ${b>0&&!g.dirty?"":"disabled"}
          >
            ${g.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${b} уч.`}
          </button>
        </div>
      </section>
    `},p=o=>{const g=a[o],[u]=n(o),h=i.querySelector(`[data-lv-counter="${o}"]`);h&&(h.textContent=l(o),h.style.color=u>0?"var(--ok)":"var(--danger)");const b=i.querySelector(`[data-lv-save="${o}"]`);b&&(b.disabled=!g.dirty,b.textContent=g.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const y=i.querySelector(`[data-lv-send="${o}"]`);y&&(y.disabled=!(u>0&&!g.dirty),y.textContent=g.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${u} уч.`)},m=()=>{i.innerHTML=`
      ${d?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(d)}</b></div>`:""}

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
        ${c("male")}
        ${c("female")}
      </div>
    `,i.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),i.querySelectorAll("[data-lv-mode]").forEach(o=>{o.addEventListener("click",()=>{const g=o.dataset.lvMode,u=o.dataset.val;a[g].mode!==u&&(a[g].mode=u,a[g].dirty=!0,m())})}),i.querySelectorAll("[data-lv-search]").forEach(o=>{o.addEventListener("input",()=>{const g=o.dataset.lvSearch;a[g].query=o.value;const u=o.value.trim().toLowerCase();i.querySelectorAll(`[data-lv-list="${g}"] .lv-student-row`).forEach(h=>{const b=h.dataset.stName||"";h.hidden=!!u&&!b.includes(u)})})}),i.querySelectorAll("[data-lv-msg]").forEach(o=>{o.addEventListener("input",()=>{const g=o.dataset.lvMsg;a[g].inviteText=o.value})}),i.querySelectorAll("[data-lv-check]").forEach(o=>{o.addEventListener("change",()=>{const g=o.dataset.lvCheck;o.checked?a[g].selected.add(o.value):a[g].selected.delete(o.value),a[g].dirty=!0,p(g)})}),i.querySelectorAll("[data-lv-bulk]").forEach(o=>{o.addEventListener("click",()=>{const g=o.dataset.sec,u=o.dataset.lvBulk==="all";i.querySelectorAll(`[data-lv-list="${g}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(h=>{h.checked=u,u?a[g].selected.add(h.value):a[g].selected.delete(h.value)}),a[g].dirty=!0,p(g)})}),i.querySelectorAll("[data-lv-save]").forEach(o=>{o.addEventListener("click",async()=>{const g=o.dataset.lvSave,u=a[g];o.disabled=!0,o.textContent="Сохранение…";try{await Hi(g,u.mode,[...u.selected]),s=await It(),u.mode=s[g].mode,u.selected=new Set(s[g].students.filter(h=>h.on).map(h=>h.id)),u.dirty=!1,d=`✓ Настройки допуска к эфиру (${_t[g]}) сохранены.`,m()}catch(h){d=`Ошибка сохранения: ${h.message}`,m()}})}),i.querySelectorAll("[data-lv-send]").forEach(o=>{o.addEventListener("click",async()=>{const g=o.dataset.lvSend,u=a[g],[h]=n(g);if(!(u.dirty||h===0)&&window.confirm(`Отправить приглашение на прямой эфир (${h} уч. · ${_t[g]})?`)){o.disabled=!0,o.textContent="Отправка…";try{const b=u.inviteText.trim(),y=(b?`${b}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${r}`,f=await Di({title:"🔴 Прямой эфир урока в Видеоклассе",body:y,section:g});u.inviteText="",d=`✓ Приглашение на эфир отправлено допущенным ученикам (${f} уч.).`,m()}catch(b){d=`Ошибка рассылки: ${b.message}`,m()}}})})};m()}class Zi{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,s){const a=s.profile?.role==="admin";if(!(a||s.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let n=[],l=[],r=[],c={quiz:[],written:[]},p={},m=[];const o=async()=>{n=await Os(s.userId,a);const h=n.filter(b=>!b.archived_at);if((!this.selectedGroupId||!n.some(b=>b.id===this.selectedGroupId))&&(this.selectedGroupId=h[0]?.id??n[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?l=await kt(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(l=await kt(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(r=await Ba(this.selectedGroupId),this.selectedAssignmentId&&!r.some(b=>b.id===this.selectedAssignmentId)?this.selectedAssignmentId=r[0]?.id??null:!this.selectedAssignmentId&&r.length>0&&(this.selectedAssignmentId=r[0].id),this.selectedAssignmentId){c=await Ua(this.selectedAssignmentId),p={};for(const b of c.written)b.files?.length&&(p[b.id]=await zs(b.files))}else c={quiz:[],written:[]},p={};this.subTab==="messages"&&(m=await Ka(s.userId))},g=async()=>{try{await o(),u()}catch(h){this.flash=`Ошибка: ${h.message}`,u()}},u=()=>{const h=s.overview?.levels??[],b=n.find(f=>f.id===this.selectedGroupId)??null;e.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;gap:12px">
            <div>
              <span class="badge ok">Кабинет преподавателя · ${a?"Администратор":"Преподаватель"}</span>
              <h1 style="margin:6px 0 4px;font-size:clamp(22px,3vw,28px)">Курсы, ученики, проверка заданий и эфиры</h1>
              <p class="small muted" style="margin:0">
                Создавайте учебные группы с 6-значным кодом входа, отслеживайте успеваемость учеников, проверяйте задания, назначайте экзамены и ведите эфиры.
              </p>
            </div>
            <div class="row" style="gap:8px">
              ${s.onOpenCourses?'<button type="button" class="btn outline sm" id="tch-goto-courses">Курсы</button>':""}
              ${s.onOpenExams?'<button type="button" class="btn outline sm" id="tch-goto-exams">Экзамены</button>':""}
              <button type="button" class="btn sm" id="tch-goto-live">Открыть эфир</button>
            </div>
          </div>

          <div class="lesson-tabs" style="margin-top:14px">
            <button type="button" class="ltab ${this.subTab==="groups"?"active":""}" data-t-tab="groups">
              👥 Учебные группы (${n.filter(f=>!f.archived_at).length})
            </button>
            <button type="button" class="ltab ${this.subTab==="gradebook"?"active":""}" data-t-tab="gradebook">
              📊 Журнал успеваемости
            </button>
            <button type="button" class="ltab ${this.subTab==="homework"?"active":""}" data-t-tab="homework">
              ✍️ Домашние задания и проверка
            </button>
            <button type="button" class="ltab ${this.subTab==="messages"?"active":""}" data-t-tab="messages">
              🔔 Объявления и рассылка
            </button>
            <button type="button" class="ltab ${this.subTab==="live_audience"?"active":""}" data-t-tab="live_audience">
              📹 Допуск к эфиру (Видеокласс)
            </button>
          </div>
        </section>

        ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)">
                 <b>${t(this.flash)}</b>
               </div>`:""}

        <div id="teacher-sub-slot"></div>
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>s.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>s.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>s.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(f=>{f.addEventListener("click",()=>{this.subTab=f.dataset.tTab||"groups",this.flash=null,g()})});const y=e.querySelector("#teacher-sub-slot");y&&(this.subTab==="groups"?this.renderGroupsTab(y,n,h,s.userId,a,g):this.subTab==="gradebook"?this.renderGradebookTab(y,n,b,h,l,g):this.subTab==="homework"?this.renderHomeworkTab(y,n,b,s.overview,r,c,p,g):this.subTab==="live_audience"?Xi(y,{onEnterLiveClassroom:()=>{s.onOpenLiveClassroom&&s.onOpenLiveClassroom()}}):this.renderMessagesTab(y,n,l,m,g))};await g()}renderGroupsTab(e,s,a,d,n,l){e.innerHTML=`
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
                  ${a.map(r=>`<option value="${r.id}">${t(r.title)}</option>`).join("")}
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
          ${n?`<div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
                   <h4 style="margin:0 0 6px">👨‍👩‍👧 Приватный семейный чат</h4>
                   <p class="small muted" style="margin:0 0 10px">
                     Объедините членов одной семьи из мужской и женской групп в отдельный закрытый чат с аудио- и видеозвонками. Ни учитель, ни администратор, ни посторонние переписку не увидят.
                   </p>
                   <button type="button" class="btn outline" id="btn-open-family-chat-modal">👨‍👩‍👧 Создать семейный чат</button>
                 </div>`:""}
        </section>
      </div>

      <h3 style="margin:20px 0 10px">Ваши учебные группы (${s.length})</h3>
      ${s.length===0?'<div class="card"><p class="small muted" style="margin:0">У вас пока нет созданных групп. Создайте первую группу в форме выше.</p></div>':`
        <div class="grid" style="margin-top:0">
          ${s.map(r=>{const c=a.find(m=>m.id===r.current_level_id),p=!!r.archived_at;return`
                <article class="card" style="${p?"opacity:.68":""}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${p?"":"ok"}">${p?"В архиве":t(Xe(r.section))}</span>
                    <span class="small muted">${new Date(r.created_at).toLocaleDateString("ru-RU")}</span>
                  </div>
                  <h3 style="margin:0 0 4px">${t(r.name)}</h3>
                  <div class="small muted" style="margin-bottom:12px">
                    Уровень: <b>${t(c?.title||"Любой уровень")}</b>
                  </div>

                  <div style="padding:10px 12px;border-radius:12px;background:var(--bg);border:1.5px dashed var(--brand);margin-bottom:12px">
                    <div class="small muted">Код приглашения для учеников:</div>
                    <div class="row" style="justify-content:space-between;margin-top:4px">
                      <code style="font-size:22px;font-weight:800;letter-spacing:2px;color:var(--brand)">${t(r.invite_code)}</code>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" data-copy-code="${t(r.invite_code)}">Код</button>
                        <button type="button" class="btn outline sm" data-copy-link="${t(r.invite_code)}" title="Скопировать ссылку-приглашение">Ссылка</button>
                        <button type="button" class="btn outline sm" title="Сгенерировать новый код" data-regen-code="${r.id}">↻</button>
                      </div>
                    </div>
                  </div>

                  <div class="row" style="gap:8px">
                    <button type="button" class="btn sm" data-open-gradebook="${r.id}">📊 Журнал</button>
                    <button type="button" class="btn outline sm" data-open-hw="${r.id}">✍️ Задания</button>
                    <button type="button" class="btn outline sm" data-toggle-archive="${r.id}" data-archived="${p?"1":"0"}">
                      ${p?"Вернуть из архива":"В архив"}
                    </button>
                  </div>
                </article>
              `}).join("")}
        </div>
      `}
    `,e.querySelector("#btn-open-family-chat-modal")?.addEventListener("click",()=>{this.openFamilyChatModal(l)}),e.querySelector("#form-create-group")?.addEventListener("submit",async r=>{r.preventDefault();const c=new FormData(r.target),p=String(c.get("name")||"").trim(),m=String(c.get("section")||""),o=m==="male"||m==="female"?m:null,g=String(c.get("level_id")||""),u=g?Number(g):null;if(p)try{const h=await ja({teacherId:d,name:p,section:o,currentLevelId:u});this.selectedGroupId=h.id,this.flash=`✓ Группа «${h.name}» создана! Код приглашения для учеников: ${h.invite_code}`,await l()}catch(h){this.flash=`Ошибка создания группы: ${h.message}`,await l()}}),e.querySelectorAll("[data-copy-code]").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.copyCode||"";try{await navigator.clipboard.writeText(c),r.textContent="✓ Код",window.setTimeout(()=>{r.textContent="Код"},1500)}catch{this.flash=`Код приглашения: ${c}`,await l()}})}),e.querySelectorAll("[data-copy-link]").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.copyLink||"",p=`${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(c)}`;try{await navigator.clipboard.writeText(p),r.textContent="✓ Ссылка",window.setTimeout(()=>{r.textContent="Ссылка"},1500)}catch{this.flash=`Ссылка-приглашение: ${p}`,await l()}})}),e.querySelectorAll("[data-regen-code]").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.regenCode||"";if(!c)return;const p=await Oa(c);this.flash=`✓ Выпущен новый код приглашения группы: ${p}`,await l()})}),e.querySelectorAll("[data-open-gradebook]").forEach(r=>{r.addEventListener("click",()=>{this.selectedGroupId=r.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,l()})}),e.querySelectorAll("[data-open-hw]").forEach(r=>{r.addEventListener("click",()=>{this.selectedGroupId=r.dataset.openHw||null,this.subTab="homework",this.flash=null,l()})}),e.querySelectorAll("[data-toggle-archive]").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.toggleArchive||"",p=r.dataset.archived==="1";await Na(c,{archived_at:p?null:new Date().toISOString()}),this.flash=p?"Группа возвращена из архива.":"Группа перенесена в архив.",await l()})})}renderGradebookTab(e,s,a,d,n,l){const r=d.filter(o=>o.status==="published").sort((o,g)=>o.number-g.number);if(!s.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const c=n.reduce((o,g)=>o+g.words_learned,0),p=n.length?Math.round(c/n.length):0,m=n.reduce((o,g)=>o+g.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${s.map(o=>`<option value="${o.id}" ${o.id===a?.id?"selected":""}>${t(o.name)} · код ${t(o.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${a?`<span class="badge ok">Код входа: ${t(a.invite_code)} · ${t(Xe(a.section))}</span>`:""}
        </div>
        ${a&&n.length>0&&r.length>0?`
          <div class="row" style="gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap">
            <span class="small muted" style="font-weight:700">Перевести всю группу на уровень:</span>
            <select id="gb-bulk-level" class="admin-select" style="width:auto">
              ${r.map(o=>`<option value="${o.id}" ${o.id===a.current_level_id?"selected":""}>${t(o.title)}</option>`).join("")}
            </select>
            <button type="button" class="btn outline sm" id="gb-apply-group-level">Перевести всех (${n.length})</button>
          </div>
        `:""}
      </section>

      <div class="grid" style="margin-top:0;margin-bottom:16px">
        <div class="card">
          <div class="small muted">Учеников в группе</div>
          <div style="font-size:28px;font-weight:800">${n.length}</div>
        </div>
        <div class="card">
          <div class="small muted">Выучено слов (в среднем)</div>
          <div style="font-size:28px;font-weight:800;color:var(--ok)">${p}</div>
        </div>
        <div class="card">
          <div class="small muted">Письменных работ ждёт проверки</div>
          <div style="font-size:28px;font-weight:800;color:${m>0?"var(--brand)":"var(--ink)"}">${m}</div>
        </div>
      </div>

      ${n.length===0?`<div class="card">
               <h3 style="margin:0 0 6px">В этой группе пока нет учеников</h3>
               <p class="small muted" style="margin:0">
                 Передайте ученикам код приглашения <b>${t(a?.invite_code||"")}</b> — после ввода кода в Личном кабинете они появятся в этом журнале.
               </p>
             </div>`:`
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
              ${n.map(o=>`
                <tr>
                  <td>
                    <b>${t(o.full_name||"Ученик")}</b>
                    <div class="small muted">В группе с ${new Date(o.joined_at).toLocaleDateString("ru-RU")}</div>
                  </td>
                  <td>
                    <select class="admin-select" style="width:auto;min-width:155px;padding:4px 8px;font-size:13px" data-st-level="${o.student_id}" data-st-name="${t(o.full_name||"Ученик")}">
                      ${r.map(g=>`<option value="${g.id}" ${g.id===o.current_level_id?"selected":""}>${t(g.title)}</option>`).join("")}
                    </select>
                  </td>
                  <td>
                    <b>${o.lessons_completed}</b> (${o.golden_lessons} ⭐)
                    ${o.avg_lesson_score>0?`<div class="small muted">ср. балл ${o.avg_lesson_score}%</div>`:""}
                  </td>
                  <td>
                    <b style="color:var(--ok)">${o.words_learned}</b> / ${o.words_learning}
                  </td>
                  <td>
                    <b>${o.exams_passed}</b>
                    ${o.best_exam_score!==null?`<div class="small muted">лучший: ${o.best_exam_score}%</div>`:""}
                  </td>
                  <td>
                    <b>${o.hw_submitted}</b>
                    ${o.written_pending>0?`<span class="badge danger-badge" style="margin-left:4px">ждёт: ${o.written_pending}</span>`:""}
                  </td>
                  <td>
                    <b>${o.xp} XP</b> · 🔥 ${o.streak} дн.
                    ${o.last_active?`<div class="small muted">был(а): ${t(o.last_active)}</div>`:""}
                  </td>
                  <td>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" title="Изменить имя ученика" data-rename-student="${o.student_id}" data-rename-name="${t(o.full_name||"Ученик")}">✏️</button>
                      ${s.filter(g=>!g.archived_at&&g.id!==a?.id).length>0?`<button type="button" class="btn outline sm" title="Перевести в другую группу" data-transfer-student="${o.student_id}" data-transfer-name="${t(o.full_name||"Ученик")}">⇄</button>`:""}
                      <button type="button" class="btn outline sm" title="Написать сообщение" data-dm-student="${o.student_id}" data-dm-name="${t(o.full_name||"Ученик")}">✉️</button>
                      <button type="button" class="btn outline sm" title="Исключить из группы" data-kick-student="${o.student_id}" data-kick-name="${t(o.full_name||"Ученик")}">✕</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `}
    `,e.querySelector("#gb-group-select")?.addEventListener("change",o=>{this.selectedGroupId=o.target.value||null,l()}),e.querySelector("#gb-apply-group-level")?.addEventListener("click",async()=>{if(!a)return;const o=e.querySelector("#gb-bulk-level"),g=Number(o?.value||0),u=r.find(h=>h.id===g)?.title||"выбранный уровень";if(g&&window.confirm(`Перевести всех учеников группы «${a.name}» (${n.length} чел.) на «${u}»?`)){try{const h=await za(a.id,g);this.flash=`✓ Группа «${a.name}» (${h} уч.) переведена на «${u}»!`}catch(h){this.flash=`Ошибка перевода группы: ${h.message}`}await l()}}),e.querySelectorAll("[data-st-level]").forEach(o=>{o.addEventListener("change",async()=>{const g=o.dataset.stLevel||"",u=o.dataset.stName||"Ученик",h=Number(o.value||0),b=r.find(y=>y.id===h)?.title||"выбранный уровень";if(!(!g||!h)){if(!window.confirm(`Перевести ученика «${u}» на «${b}»?`)){await l();return}try{await Ps(g,h),this.flash=`✓ Ученик «${u}» переведён на «${b}»!`}catch(y){this.flash=`Ошибка смены уровня: ${y.message}`}await l()}})}),e.querySelectorAll("[data-rename-student]").forEach(o=>{o.addEventListener("click",async()=>{const g=o.dataset.renameStudent||"",u=o.dataset.renameName||"";if(!g)return;const h=window.prompt("Введите правильное имя ученика:",u);if(h===null)return;const b=h.trim();if(!(!b||b===u)){try{const y=await Ha(g,b);this.flash=`✓ Имя ученика изменено на «${y}».`}catch(y){this.flash=`Ошибка изменения имени: ${y.message}`}await l()}})}),e.querySelectorAll("[data-transfer-student]").forEach(o=>{o.addEventListener("click",()=>{if(!a)return;const g=o.dataset.transferStudent||"",u=o.dataset.transferName||"Ученик",h=s.filter(f=>!f.archived_at&&f.id!==a.id);if(!g||!h.length)return;document.getElementById("transfer-student-overlay")?.remove();const b=document.createElement("div");b.id="transfer-student-overlay",b.className="settings-backdrop",b.innerHTML=`
          <div class="settings-modal" style="max-width:440px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0">⇄ Перевести ученика</h3>
              <button type="button" class="btn outline sm" id="tr-close">✕</button>
            </div>
            <p class="small muted" style="margin:0 0 12px">
              Ученик: <b style="color:var(--ink)">${t(u)}</b><br/>
              Текущая группа: <b style="color:var(--ink)">${t(a.name)}</b>
            </p>
            <div class="field">
              <label class="small">Выберите новую группу</label>
              <select id="tr-target-group" class="admin-select">
                ${h.map(f=>`<option value="${f.id}">${t(f.name)} (${t(Xe(f.section))})</option>`).join("")}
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
        `;const y=()=>b.remove();b.addEventListener("click",f=>{f.target===b&&y()}),b.querySelector("#tr-close")?.addEventListener("click",y),b.querySelector("#tr-cancel")?.addEventListener("click",y),b.querySelector("#tr-confirm")?.addEventListener("click",async f=>{const L=f.currentTarget,S=b.querySelector("#tr-target-group")?.value||"",T=h.find(x=>x.id===S)?.name||"новую группу";if(S){L.disabled=!0,L.textContent="Перевод…";try{await Da(g,a.id,S),this.flash=`✓ Ученик «${u}» переведён в группу «${T}»!`,y(),await l()}catch(x){this.flash=`Ошибка перевода: ${x.message}`,y(),await l()}}}),document.body.appendChild(b)})}),e.querySelectorAll("[data-dm-student]").forEach(o=>{o.addEventListener("click",()=>{this.dmTargetStudent={id:o.dataset.dmStudent||"",name:o.dataset.dmName||"Ученик"},this.subTab="messages",l()})}),e.querySelectorAll("[data-kick-student]").forEach(o=>{o.addEventListener("click",()=>{if(!a)return;const g=o.dataset.kickStudent||"",u=o.dataset.kickName||"Ученик";if(!g)return;document.getElementById("kick-student-overlay")?.remove();const h=document.createElement("div");h.id="kick-student-overlay",h.className="settings-backdrop",h.innerHTML=`
          <div class="settings-modal" style="max-width:420px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0;color:var(--danger)">Исключить из группы?</h3>
              <button type="button" class="btn outline sm" id="kick-close">✕</button>
            </div>
            <p class="small" style="margin:0 0 10px;line-height:1.5">
              Вы точно хотите исключить ученика <b>«${t(u)}»</b> из группы <b>«${t(a.name)}»</b>?
            </p>
            <p class="small muted" style="margin:0 0 16px">
              Его пройденные уроки и слова останутся в профиле, но он больше не будет видеть задания и рейтинг этой группы.
            </p>
            <div class="row" style="justify-content:flex-end;gap:8px">
              <button type="button" class="btn outline sm" id="kick-cancel">Отмена</button>
              <button type="button" class="btn sm" id="kick-confirm" style="background:var(--danger);border-color:var(--danger);color:#fff">Да, исключить</button>
            </div>
          </div>
        `;const b=()=>h.remove();h.addEventListener("click",y=>{y.target===h&&b()}),h.querySelector("#kick-close")?.addEventListener("click",b),h.querySelector("#kick-cancel")?.addEventListener("click",b),h.querySelector("#kick-confirm")?.addEventListener("click",async y=>{const f=y.currentTarget;f.disabled=!0,f.textContent="Исключение…";try{await Pa(a.id,g),this.flash=`Ученик «${u}» исключён из группы «${a.name}».`}catch(L){this.flash=`Ошибка исключения: ${L.message}`}b(),await l()}),document.body.appendChild(h)})})}renderHomeworkTab(e,s,a,d,n,l,r,c){if(!s.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const p=(d?.levels??[]).filter($=>$.status==="published").sort(($,w)=>$.number-w.number),m=(d?.modules??[]).filter($=>$.status==="published"),o=(d?.chapters??[]).filter($=>$.status==="published"),g=(d?.lessons??[]).filter($=>$.status==="published"),u=new Map(g.map($=>[$.id,$])),h=(a?.current_level_id&&p.some($=>$.id===a.current_level_id)?a.current_level_id:p[0]?.id)??null,b=($,w)=>{if(!$)return'<p class="small muted" style="margin:6px 0">Нет доступных опубликованных уроков.</p>';const k=m.filter(R=>R.level_id===$).sort((R,Y)=>(R.sort??R.number)-(Y.sort??Y.number));return k.length?k.map(R=>{const D=o.filter(I=>I.module_id===R.id).sort((I,J)=>(I.sort??I.number)-(J.sort??J.number)).map(I=>{const J=g.filter(te=>te.chapter_id===I.id).sort((te,E)=>(te.sort??te.number)-(E.sort??E.number));if(!J.length)return"";const se=J.map(te=>te.id).join(",");return`
                <div style="margin:8px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:6px">
                    <span class="small" style="font-weight:700;color:var(--brand)">${t(I.title)}</span>
                    <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" data-hw-toggle-ch="${se}">
                      Вся глава
                    </button>
                  </div>
                  <div style="display:grid;gap:5px">
                    ${J.map(te=>`
                          <label class="row small" style="gap:8px;cursor:pointer;align-items:flex-start;line-height:1.35">
                            <input type="checkbox" class="hw-lesson-cb" value="${te.id}" ${w.has(te.id)?"checked":""} style="margin-top:2px;width:16px;height:16px;accent-color:var(--brand);flex-shrink:0" />
                            <span>${t(te.title)}</span>
                          </label>
                        `).join("")}
                  </div>
                </div>
              `}).join("");return D?`
            <div style="margin-bottom:10px">
              <div class="small muted" style="font-weight:800;text-transform:uppercase;letter-spacing:.03em;margin-bottom:4px">
                ${t(R.title)}
              </div>
              ${D}
            </div>
          `:""}).join(""):'<p class="small muted" style="margin:6px 0">В этом уровне пока нет опубликованных модулей.</p>'},y=$=>{const w=$.lesson_ids?.length?$.lesson_ids:$.lesson_id?[$.lesson_id]:[];if(!w.length)return"";if(w.length===1){const Y=u.get(w[0]);return Y?`<div class="small muted">Урок: ${t(Y.title)}</div>`:""}const k=w.map(Y=>u.get(Y)).filter(Boolean).map(Y=>`Ур. ${Y.number}`),R=k.length?k.join(", "):`${w.length} ур.`;return`<div class="small muted">Уроки (${w.length}): ${t(R)}</div>`},f=n.find($=>$.id===this.selectedAssignmentId)??null,L=s.filter($=>!$.archived_at);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Группа для домашних заданий:</label>
            <select id="hw-group-select" class="admin-select">
              ${s.map($=>`<option value="${$.id}" ${$.id===a?.id?"selected":""}>${t($.name)}</option>`).join("")}
            </select>
          </div>
          <span class="badge">Всего заданий группы: ${n.length}</span>
        </div>

        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
            + Назначить новое домашнее задание группе «${t(a?.name||"")}»
          </summary>
          <form id="form-create-hw" class="admin-form-box">
            ${L.length>1?`
              <div class="field" style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--surface);margin-bottom:12px">
                <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                  <label class="small" style="margin:0;font-weight:700">Отправить группам *</label>
                  <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" id="hw-target-groups-all">
                    Выбрать все группы (${L.length})
                  </button>
                </div>
                <div class="row" style="gap:12px;flex-wrap:wrap">
                  ${L.map($=>`
                        <label class="row small" style="gap:6px;cursor:pointer">
                          <input type="checkbox" class="hw-target-group-cb" value="${t($.id)}" ${$.id===a?.id?"checked":""} style="width:16px;height:16px;accent-color:var(--brand)" />
                          <span><b>${t($.name)}</b></span>
                        </label>
                      `).join("")}
                </div>
              </div>
            `:""}
            <div class="grid" style="margin-top:0">
              <div class="field">
                <label class="small">Название задания *</label>
                <input name="title" required placeholder="Например: Прописать диалог Урока 1 в тетради и прислать фото" />
              </div>
              <div class="field">
                <label class="small">Формат задания *</label>
                <select name="type" id="hw-type-select" class="admin-select">
                  ${Ra.map($=>`<option value="${$}">${t(je[$])}</option>`).join("")}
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
                      ${p.map($=>`<option value="${$.id}" ${$.id===h?"selected":""}>${t($.title)}</option>`).join("")}
                    </select>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" id="hw-lessons-clear">По всему уровню</button>
                      <button type="button" class="btn outline sm" id="hw-lessons-all">Выбрать все</button>
                    </div>
                  </div>
                  <div id="hw-lessons-list" style="max-height:300px;overflow-y:auto;padding-right:4px">
                    ${b(h,new Set)}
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

      ${n.length===0?'<div class="card"><p class="small muted" style="margin:0">Для этой группы пока не назначено ни одного домашнего задания. Нажмите «+ Назначить новое домашнее задание» выше.</p></div>':`
        <div class="srs-top-cards">
          <!-- Левая колонка: список заданий -->
          <section class="card">
            <h3 style="margin:0 0 10px">Задания группы</h3>
            <div class="list-stack">
              ${n.map($=>{const w=$.id===f?.id;return`
                    <div class="admin-item-row" style="cursor:pointer;border-color:${w?"var(--brand)":"var(--border)"};background:${w?"var(--brand-soft)":"var(--bg)"}" data-pick-asg="${$.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${t(je[$.type]||$.type)}</span>
                          ${$.due_date?`<span class="small muted">до ${t($.due_date)}</span>`:""}
                        </div>
                        <b>${t($.title)}</b>
                        ${y($)}
                      </div>
                      <button type="button" class="btn outline sm" title="Удалить задание" data-del-asg="${$.id}">🗑</button>
                    </div>
                  `}).join("")}
            </div>
          </section>

          <!-- Правая колонка: работы учеников по выбранному заданию -->
          <section class="card">
            ${f?`
              <div class="row" style="justify-content:space-between;margin-bottom:8px">
                <span class="badge ok">${t(je[f.type])}</span>
                ${f.due_date?`<span class="small muted">Срок: <b>${t(f.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${t(f.title)}</h3>
              ${f.instructions?`<p class="small muted" style="margin:0 0 14px">${t(f.instructions)}</p>`:""}

              ${f.type==="written"?this.renderWrittenSubmissionsReview(l.written,r):this.renderQuizSubmissionsReview(l.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",$=>{this.selectedGroupId=$.target.value||null,this.selectedAssignmentId=null,c()});const S=new Set,T=e.querySelector("#hw-lessons-summary"),x=e.querySelector("#hw-lessons-list"),N=e.querySelector("#hw-level-filter"),M=()=>{if(!T)return;if(S.size===0){T.textContent="По всему уровню группы (нажмите, чтобы выбрать конкретные уроки)",T.style.color="var(--text)";return}const $=[...S].map(R=>u.get(R)).filter(Boolean).sort((R,Y)=>(R.sort??R.number)-(Y.sort??Y.number)),w=$.slice(0,6).map(R=>`Ур. ${R.number}`).join(", "),k=$.length>6?` и ещё ${$.length-6}`:"";T.textContent=`✓ Выбрано уроков: ${S.size} (${w}${k})`,T.style.color="var(--brand)"},j=()=>{x&&(x.querySelectorAll(".hw-lesson-cb").forEach($=>{$.addEventListener("change",()=>{const w=Number($.value);$.checked?S.add(w):S.delete(w),M()})}),x.querySelectorAll("[data-hw-toggle-ch]").forEach($=>{$.addEventListener("click",()=>{const w=($.dataset.hwToggleCh||"").split(",").map(Number).filter(R=>Number.isFinite(R)&&R>0),k=w.every(R=>S.has(R));for(const R of w)k?S.delete(R):S.add(R);x.querySelectorAll(".hw-lesson-cb").forEach(R=>{R.checked=S.has(Number(R.value))}),M()})}))};j(),N?.addEventListener("change",()=>{const $=Number(N.value)||null;x&&(x.innerHTML=b($,S),j())}),e.querySelector("#hw-lessons-clear")?.addEventListener("click",()=>{S.clear(),x?.querySelectorAll(".hw-lesson-cb").forEach($=>{$.checked=!1}),M()}),e.querySelector("#hw-lessons-all")?.addEventListener("click",()=>{x?.querySelectorAll(".hw-lesson-cb").forEach($=>{$.checked=!0,S.add(Number($.value))}),M()});const z=e.querySelector("#hw-type-select"),G=e.querySelector("#hw-qcount-field"),H=e.querySelector("#hw-ref-field"),A=()=>{const $=(z?.value||"written")==="written";G&&(G.style.display=$?"none":""),H&&(H.style.display=$?"":"none")};A(),z?.addEventListener("change",A),e.querySelector("#hw-target-groups-all")?.addEventListener("click",()=>{const $=Array.from(e.querySelectorAll(".hw-target-group-cb")),w=$.every(k=>k.checked);$.forEach(k=>{k.checked=!w||k.value===a?.id})}),e.querySelector("#form-create-hw")?.addEventListener("submit",async $=>{if($.preventDefault(),!a)return;const w=new FormData($.target),k=String(w.get("title")||"").trim(),R=String(w.get("type")||"written")||"written",Y=[...S],D=Y.length>0?Y[0]:null,I=Number(w.get("question_count")||8),J=String(w.get("due_date")||"").trim()||null,se=String(w.get("instructions")||"").trim(),te=String(w.get("ref_body")||"").trim(),E=w.get("notify")!==null;if(!k)return;const W=Array.from(e.querySelectorAll(".hw-target-group-cb:checked")).map(Q=>Q.value),F=W.length>0?W:[a.id];let B=null;for(const Q of F){const Z=await Wa({groupId:Q,lessonId:D,lessonIds:Y,title:k,type:R,questionCount:I,instructions:se,dueDate:J,refBody:te,notify:E});Q===a.id&&(B=Z)}B&&(this.selectedAssignmentId=B.id),this.flash=F.length>1?`✓ Домашнее задание «${k}» опубликовано сразу для ${F.length} групп${E?" и отправлено ученикам в уведомления":""}!`:`✓ Домашнее задание «${k}» опубликовано${E?" и отправлено ученикам в уведомления":""}!`,await c()}),e.querySelectorAll("[data-pick-asg]").forEach($=>{$.addEventListener("click",w=>{w.target.closest("[data-del-asg]")||(this.selectedAssignmentId=$.dataset.pickAsg||null,c())})}),e.querySelectorAll("[data-del-asg]").forEach($=>{$.addEventListener("click",async w=>{w.stopPropagation();const k=$.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await Fa(k),this.selectedAssignmentId===k&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await c())})}),e.querySelectorAll("[data-review-ws]").forEach($=>{$.addEventListener("click",async()=>{const w=$.dataset.reviewWs||"",k=$.dataset.status||"checked",Y=e.querySelector(`#ws-comment-${w}`)?.value||"";await Ga({submissionId:w,status:k,comment:Y}),this.flash=k==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await c()})}),e.querySelectorAll("[data-save-qcomment]").forEach($=>{$.addEventListener("click",async()=>{const w=$.dataset.saveQcomment||"",k=e.querySelector(`#qz-comment-${w}`);await Va(w,k?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await c()})})}renderWrittenSubmissionsReview(e,s){return e.length?`
      <div class="list-stack">
        ${e.map(a=>{const d=s[a.id]??[],n=a.status==="checked"?'<span class="badge ok">✓ Зачтено</span>':a.status==="redo"?'<span class="badge danger-badge">↻ На доработку</span>':'<span class="badge">⏳ Ждёт проверки</span>';return`
              <div style="padding:14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
                <div class="row" style="justify-content:space-between;margin-bottom:6px">
                  <b>${t(a.profiles?.full_name||"Ученик")}</b>
                  <div class="row" style="gap:6px">
                    ${a.late?'<span class="badge danger-badge">Сдано после срока</span>':""}
                    ${n}
                  </div>
                </div>
                <div class="small muted" style="margin-bottom:8px">
                  Отправлено: ${new Date(a.updated_at).toLocaleString("ru-RU")}
                </div>
                ${a.note?`<div style="padding:10px 12px;border-radius:10px;background:var(--surface);border:1px solid var(--border);margin-bottom:10px;white-space:pre-wrap">${t(a.note)}</div>`:""}
                ${d.length?`<div class="small muted" style="margin-bottom:6px">Прикреплённые фото тетради / файлы (${d.length}):</div>
                       <div class="row" style="gap:10px;margin-bottom:10px">
                         ${d.map(l=>l.name.toLowerCase().endsWith(".pdf")?`<a href="${t(l.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${t(l.name)}</a>`:`<a href="${t(l.url)}" target="_blank" rel="noopener" title="Открыть фото в полном размере">
                                    <img src="${t(l.url)}" alt="${t(l.name)}" style="width:96px;height:96px;object-fit:cover;border-radius:10px;border:1.5px solid var(--border)" />
                                  </a>`).join("")}
                       </div>`:""}
                <div class="field" style="margin-bottom:8px">
                  <input
                    id="ws-comment-${a.id}"
                    value="${t(a.teacher_comment||"")}"
                    placeholder="Комментарий наставника (замечания по почерку, огласовкам, грамматике)..."
                  />
                </div>
                <div class="row" style="gap:8px">
                  <button type="button" class="btn sm" data-review-ws="${a.id}" data-status="checked">✓ Зачесть работу</button>
                  <button type="button" class="btn outline sm" data-review-ws="${a.id}" data-status="redo">↻ Отправить на доработку</button>
                </div>
              </div>
            `}).join("")}
      </div>
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прислал письменную работу по этому заданию.</p>'}renderQuizSubmissionsReview(e){return e.length?`
      <div class="list-stack">
        ${e.map(s=>`
          <div style="padding:12px 14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
            <div class="row" style="justify-content:space-between;margin-bottom:6px">
              <b>${t(s.profiles?.full_name||"Ученик")}</b>
              <span class="badge ${s.score>=75?"ok":"danger-badge"}">Результат: ${s.score}%</span>
            </div>
            <div class="small muted" style="margin-bottom:8px">
              Сдано: ${new Date(s.submitted_at).toLocaleString("ru-RU")}
            </div>
            <div class="row" style="gap:8px">
              <input
                id="qz-comment-${s.id}"
                value="${t(s.teacher_comment||"")}"
                placeholder="Комментарий преподавателя..."
                style="flex:1;padding:8px 11px;border-radius:10px;border:1px solid var(--border);background:var(--surface)"
              />
              <button type="button" class="btn outline sm" data-save-qcomment="${s.id}">Сохранить</button>
            </div>
          </div>
        `).join("")}
      </div>
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прошёл этот тест.</p>'}renderMessagesTab(e,s,a,d,n){const l=this.dmTargetStudent;e.innerHTML=`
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
                ${l?`<option value="student:${t(l.id)}" selected>Лично ученику: ${t(l.name)}</option>`:""}
                ${s.filter(r=>!r.archived_at).map(r=>`<option value="group:${r.id}">Группа: ${t(r.name)}</option>`).join("")}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${a.filter(r=>!l||r.student_id!==l.id).map(r=>`<option value="student:${r.student_id}">Лично: ${t(r.full_name||"Ученик")}</option>`).join("")}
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
          <h3 style="margin:0 0 10px">История отправленных уведомлений (${d.length})</h3>
          ${d.length===0?'<p class="small muted" style="margin:0">Вы ещё не отправляли объявлений ученикам.</p>':`
            <div class="list-stack" style="max-height:420px;overflow-y:auto">
              ${d.map(r=>`
                <div style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;margin-bottom:4px">
                    <span class="badge">${t(r.audience_label||r.audience)}</span>
                    <span class="small muted">${new Date(r.created_at).toLocaleString("ru-RU")}</span>
                  </div>
                  <b>${t(r.title)}</b>
                  ${r.body?`<div class="small muted" style="margin-top:4px;white-space:pre-wrap">${t(r.body)}</div>`:""}
                </div>
              `).join("")}
            </div>
          `}
        </section>
      </div>
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async r=>{r.preventDefault();const c=new FormData(r.target),p=String(c.get("audience_combo")||"all:"),[m,o]=p.split(":"),g=m||"all",u=o||null,h=String(c.get("title")||"").trim(),b=String(c.get("body")||"").trim();if(!h)return;const y=await St({title:h,body:b,audience:g,audienceRef:u});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${h}» отправлено (получателей: ${y}).`,await n()})}async openFamilyChatModal(e){document.getElementById("ar-family-chat-modal")?.remove();const s=document.createElement("div");s.id="ar-family-chat-modal",s.className="settings-backdrop";let a=[],d=[],n="create",l=null,r=!0,c=!1,p=null,m=null,o="",g="";const u=new Set,h=()=>s.remove(),b=async()=>{const[f,L]=await Promise.all([ta(),sa()]);a=f,d=L},y=()=>{const f=l&&d.find(H=>H.room_id===l)||null,L=new Set(f?.member_ids||[]),S=g.trim().toLowerCase(),T=f?a.filter(H=>!L.has(H.user_id)):a,x=S?T.filter(H=>H.full_name.toLowerCase().includes(S)||H.group_name.toLowerCase().includes(S)):T,N=x.filter(H=>H.section==="male"),M=x.filter(H=>H.section==="female"),j=x.filter(H=>H.section!=="male"&&H.section!=="female"),z=(H,A)=>A.length?`
          <div class="small muted" style="font-weight:700;margin:10px 0 6px">${t(H)}</div>
          <div style="display:grid;gap:6px">
            ${A.map($=>{const w=u.has($.user_id);return`
                  <label style="display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:12px;border:1.5px solid ${w?"var(--brand)":"var(--border)"};background:var(--surface-alt);cursor:pointer">
                    <input type="checkbox" data-fam-uid="${$.user_id}" ${w?"checked":""} style="width:18px;height:18px;accent-color:var(--brand)" />
                    <div style="min-width:0;flex:1">
                      <div style="font-weight:700;font-size:14.5px">${t($.full_name)}</div>
                      <div class="small muted">${t($.group_name)}</div>
                    </div>
                  </label>
                `}).join("")}
          </div>
        `:"";s.innerHTML=`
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
            <button type="button" class="btn sm ${n==="create"?"":"outline"}" id="fam-tab-create" style="flex:1">+ Создать новый</button>
            <button type="button" class="btn sm ${n==="manage"?"":"outline"}" id="fam-tab-manage" style="flex:1">Существующие (${d.length})</button>
          </div>

          <p class="small muted" style="margin:0 0 12px;line-height:1.45">
            🔒 <b>Полная приватность:</b> переписка и звонки доступны <b>только</b> членам семьи — администратор и учителя видят лишь название и состав участников.
          </p>

          ${p?`<div class="chat-error-bar" style="border-radius:10px;margin-bottom:10px">${t(p)}</div>`:""}
          ${m?`<div class="card" style="padding:10px 12px;margin-bottom:10px;border-color:var(--brand);background:var(--brand-soft);font-size:13.5px;font-weight:700">${t(m)}</div>`:""}

          ${n==="manage"&&!f?`<div style="max-height:340px;overflow-y:auto;display:grid;gap:10px">
                   ${r?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка…</p>':d.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Семейных чатов пока нет. Создайте первый во вкладке «+ Создать новый».</p>':d.map(H=>`
                               <div class="card" style="padding:12px 14px">
                                 <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                                   <strong style="font-size:15px">👨‍👩‍👧 ${t(H.title)}</strong>
                                   <button type="button" class="btn outline sm" data-fam-add-to="${H.room_id}">+ Добавить участника</button>
                                 </div>
                                 <div class="small muted">
                                   Участники (${H.member_names.length}): ${t(H.member_names.join(", ")||"—")}
                                 </div>
                               </div>
                             `).join("")}
                 </div>`:`
                ${f?`<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px;padding:8px 12px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border)">
                         <span class="small"><b>Добавление в:</b> ${t(f.title)}</span>
                         <button type="button" class="btn outline sm" id="fam-back-list">← Назад</button>
                       </div>`:`<div class="field" style="margin-bottom:10px">
                         <label class="small">Название семейного чата *</label>
                         <input type="text" id="fam-title-input" value="${t(o)}" maxlength="80" placeholder="Например: Семья Ахмадовых" style="font-size:16px" />
                       </div>`}

                <div class="field" style="margin-bottom:8px">
                  <input type="search" id="fam-search-input" value="${t(g)}" placeholder="🔍 Поиск ученика по имени или группе…" style="font-size:16px" />
                </div>

                <div style="max-height:240px;overflow-y:auto;padding-right:2px;margin-bottom:14px">
                  ${r?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка учеников…</p>':x.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Нет доступных учеников</p>':`${z("Мужские группы",N)}${z("Женские группы",M)}${z("Другие группы",j)}`}
                </div>

                <div class="row" style="justify-content:space-between;align-items:center;gap:10px">
                  <span class="small muted">Выбрано: <b>${u.size}</b></span>
                  <button type="button" class="btn" id="fam-create-submit" ${c?"disabled":""}>
                    ${c?"Сохранение…":f?"Добавить в семейный чат":"Создать семейный чат"}
                  </button>
                </div>
              `}
        </div>
      `,s.querySelector("#fam-modal-close")?.addEventListener("click",h),s.querySelector("#fam-tab-create")?.addEventListener("click",()=>{n="create",l=null,u.clear(),p=null,m=null,y()}),s.querySelector("#fam-tab-manage")?.addEventListener("click",()=>{n="manage",l=null,u.clear(),p=null,m=null,y()}),s.querySelector("#fam-back-list")?.addEventListener("click",()=>{l=null,u.clear(),g="",p=null,y()}),s.querySelectorAll("[data-fam-add-to]").forEach(H=>{H.addEventListener("click",()=>{l=H.dataset.famAddTo||null,u.clear(),g="",p=null,m=null,y()})}),s.querySelector("#fam-title-input")?.addEventListener("input",H=>{o=H.target.value}),s.querySelector("#fam-search-input")?.addEventListener("input",H=>{g=H.target.value,y();const A=s.querySelector("#fam-search-input");A&&(A.focus(),A.setSelectionRange(g.length,g.length))}),s.querySelectorAll("[data-fam-uid]").forEach(H=>{H.addEventListener("change",()=>{const A=H.dataset.famUid;A&&(H.checked?u.add(A):u.delete(A),y())})}),s.querySelector("#fam-create-submit")?.addEventListener("click",async()=>{if(f){if(u.size<1){p="Выберите хотя бы 1 ученика для добавления",y();return}c=!0,p=null,y();try{const A=await aa(f.room_id,[...u]);await b(),l=null,u.clear(),g="",c=!1,m=`✓ В чат «${f.title}» добавлено участников: ${A}`,y()}catch(A){c=!1,p=A.message,y()}return}const H=o.trim();if(H.length<2){p="Введите название чата (минимум 2 символа)",y();return}if(u.size<2){p="Выберите минимум 2 членов семьи",y();return}c=!0,p=null,y();try{await ia(H,[...u]),h(),this.flash=`✓ Приватный семейный чат «${H}» создан (участников: ${u.size}). Он уже появился в их чатах.`,await e()}catch(A){c=!1,p=A.message,y()}})};s.addEventListener("click",f=>{f.target===s&&h()}),document.body.appendChild(s),y();try{await b()}catch(f){p=f.message}finally{r=!1,y()}}}const en=new hi,tn=new Ui,sn=new Ai,vs=new Zi,Re=new Wi;let Ze=null;function Ot(i){const e=document.getElementById("chat-open-btn");e&&(e.innerHTML=`<span class="chat-pill-label">Чат</span>${i>0?`<span class="bell-badge">${i>99?"99+":i}</span>`:""}`)}let et=null;function Ge(){Ze&&(Ze(),Ze=null),et&&(et(),et=null)}function an(){Ge(),v.userId&&(et=ua(v.userId),Ze=pa(async()=>{if(!v.userId)return;const i=await xs();v.unreadChat=i,Ot(i)},v.userId))}const bs=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function Fs(i){switch(i.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function Us(i){if(window.location.hash.includes("type=recovery"))return;const e=i==="home"?"":`#${i}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const fs=Fs(window.location.hash),v={loading:!0,tab:bs?"profile":fs.tab,practiceSubTab:fs.practiceSub??"words",overview:null,progression:null,focusExamId:null,autoStartPlacement:!1,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,unreadChat:0,authMode:"signin",passwordRecoveryMode:bs,flash:null},Ne={ru:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Всё в порядке, интернет есть",offlineMsg:"Работает в офлайн-режиме"},tt:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Барысы да тәртиптә, интернет бар",offlineMsg:"Офлайн-режимда эшли"},uz:{online:"Onlayn",offline:"Oflayn",onlineMsg:"Hammasi joyida, internet bor",offlineMsg:"Oflayn rejimda ishlayapti"},"uz-Cyrl":{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳаммаси жойида, интернет бор",offlineMsg:"Офлайн режимда ишлаяпти"},tg:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳамааш хуб, интернет ҳаст",offlineMsg:"Дар режими офлайн кор мекунад"}};let tt=null,st=null;function $t(){tt!==null&&(window.clearTimeout(tt),tt=null),st&&(st(),st=null),document.getElementById("ar-net-toast")?.remove()}function nn(i){$t();const e=Ne[P.prefs.lang]||Ne.ru,s=document.createElement("div");s.id="ar-net-toast",s.className=`ar-net-toast ${i?"online":"offline"}`,s.setAttribute("role","status"),s.innerHTML=`<span class="topbar-net-dot" aria-hidden="true"></span><span>${t(i?e.onlineMsg:e.offlineMsg)}</span>`,document.body.appendChild(s);const a=d=>{d.target?.closest("#ar-net-status-btn")||$t()};window.setTimeout(()=>{document.addEventListener("pointerdown",a,{capture:!0,passive:!0}),st=()=>{document.removeEventListener("pointerdown",a,{capture:!0})}},40),tt=window.setTimeout(()=>{$t()},3e3)}function ln(i,e){const s=document.getElementById("ar-net-status-btn");if(!s)return;const a=Ne[P.prefs.lang]||Ne.ru;s.classList.toggle("online",i),s.classList.toggle("offline",!i),s.classList.toggle("syncing",e);const d=s.querySelector(".topbar-net-label");d&&(d.textContent=i?a.online:a.offline),s.setAttribute("aria-label",i?a.onlineMsg:a.offlineMsg)}function rn(i,e){return i==="admin"?q(e,"role_admin"):i==="teacher"?q(e,"role_teacher"):q(e,"role_student")}function V(i,e){ee.stop(),v.tab==="live"&&i!=="live"&&Re.unmount(),e?.practiceSub&&(v.practiceSubTab=e.practiceSub),(e?.resetModule||i==="study"&&v.tab==="study")&&(v.activeModuleId=null),v.activeLesson=null,v.activeSkill=null,v.tab=i,Us(i),X(),window.scrollTo(0,0)}async function Ce(){if(v.userId){const{data:i}=await _.from("profiles").select("*").eq("id",v.userId).maybeSingle();i&&(v.profile=i)}v.progression=await Fe(v.overview,v.userId,v.profile)}function lt(){P.openModal({userId:v.userId,userEmail:v.userEmail,profile:v.profile,onProfileNameUpdated:i=>{v.profile&&(v.profile.full_name=i),X()},onLanguageChanged:async i=>{if(v.profile&&(v.profile.lang=i),v.overview=await Ct(i),v.progression=await Fe(v.overview,v.userId,v.profile),v.activeLesson){const e=v.overview.lessons.find(s=>s.id===v.activeLesson.lesson.id)??v.activeLesson.lesson;v.activeLesson=await Tt(e,!0,i)}X()},onSignOut:async()=>{v.userId&&await Promise.all([Ss(v.userId),Ls()]).catch(()=>{}),await _.auth.signOut(),v.userId=null,v.userEmail=null,v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.unreadChat=0,it(),Ge(),v.flash=q(P.prefs.lang,"auth_signed_out"),X()},onAccountDeleted:async()=>{v.userId=null,v.userEmail=null,v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.unreadChat=0,it(),Ge(),v.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",V("home")}})}const ot="arabic_room_pending_invite_v1";function on(){try{const i=new URLSearchParams(window.location.search),e=(i.get("invite")||"").trim().toUpperCase();if(e&&e.length>=4){localStorage.setItem(ot,e),i.delete("invite");const s=i.toString();history.replaceState(null,"",`${window.location.pathname}${s?`?${s}`:""}${window.location.hash}`)}}catch{}}function Gs(){try{return(localStorage.getItem(ot)||"").trim().toUpperCase()}catch{return""}}function ys(){try{localStorage.removeItem(ot)}catch{}}let $e=0,We=null;function _s(i){if(!v.userId||!v.overview){We=i;return}if(We=null,i.lessonId){const e=v.overview.lessons.find(s=>s.id===i.lessonId);e?rt(e,"study"):V("study");return}if(i.examId){v.focusExamId=i.examId,V("exams");return}switch(i.target){case"chat":v.userId&&ks({userId:v.userId,userName:v.profile?.full_name||void 0,userEmail:v.userEmail||void 0,initialRoomId:i.roomId,onUnreadChanged:e=>{v.unreadChat=e,Ot(e)}});return;case"live":V("live");return;case"exams":V("exams");return;case"study":V("study");return;case"practice":V("practice");return;case"homework":case"profile":V("profile");return;case"notifications":default:v.userId&&Ws({studentId:v.userId,onUnreadChanged:e=>{v.unreadNotifications=e,X()},onOpenHomework:()=>V("profile"),onOpenLive:()=>V("live")});return}}async function Ee(){const i=++$e;on(),na({onOAuthCompleted:()=>{v.flash=null,Ee()},onInviteCodeReceived:e=>{try{localStorage.setItem(ot,e)}catch{}Ee()},onPushTapped:e=>{_s(e)}}),P.init(),la(()=>{v.overview&&v.userId&&Fe(v.overview,v.userId,v.profile).then(e=>{v.progression=e,X()})}),ra(({online:e,syncing:s})=>{ln(e,s)}),v.loading=!0,X();try{const{data:e}=await _.auth.getSession(),s=e.session?.user??null;if(v.userId=s?.id??null,v.userEmail=s?.email??null,s&&v.flash===q(P.prefs.lang,"auth_signed_out")&&(v.flash=null),!s){v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.unreadChat=0,it(),Ge();const c=new URLSearchParams(window.location.search),p=c.get("error_description")||c.get("error");p&&(v.flash=`Ошибка входа через Google: ${p}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}let a=null;if(ge())try{const c=await _.from("profiles").select("*").eq("id",s.id).maybeSingle();if(i!==$e)return;a=c.data??null,a&&oa(s.id,a)}catch{a=await Kt(s.id)}else a=await Kt(s.id);if(i!==$e)return;v.profile=a;try{const c=localStorage.getItem("arabic_room_preauth_lang");if(c&&ws.some(p=>p.code===c)&&(P.prefs.lang=c,v.profile))if(v.profile.lang!==c){v.profile.lang=c;const{error:p}=await _.from("profiles").update({lang:c}).eq("id",s.id);p||localStorage.removeItem("arabic_room_preauth_lang")}else localStorage.removeItem("arabic_room_preauth_lang")}catch{}if(i!==$e)return;P.syncFromProfile(v.profile);const d=P.prefs.lang,[n,l,r]=await Promise.all([Ct(d),ge()?_.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",s.id).is("read_at",null).then(c=>c.count??0,()=>0):Promise.resolve(0),ge()?xs().catch(()=>0):Promise.resolve(0)]);if(i!==$e||(v.overview=n,v.progression=await Fe(n,v.userId,v.profile),i!==$e))return;v.unreadNotifications=l,v.unreadChat=r,ge()&&(an(),da(s.id))}catch(e){if(i!==$e)return;v.flash=`Ошибка загрузки данных: ${e.message}`}finally{if(i===$e&&(v.loading=!1,X(),We&&v.userId&&v.overview)){const e=We;We=null,_s(e)}}}async function rt(i,e){if(v.progression&&!v.progression.bypassLocks){const s=v.progression.lessons.get(i.id);if(s&&!s.unlocked){v.flash=s.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",X();return}}if(Ri(i.id),v.activeLessonReturnTab=e??(v.tab==="home"?"home":"study"),v.overview){const s=v.overview.chapters.find(a=>a.id===i.chapter_id);if(s){v.activeModuleId=s.module_id;const a=v.overview.modules.find(d=>d.id===s.module_id);a&&(v.selectedLevelId=a.level_id)}}v.loading=!0,X();try{v.activeLesson=await Tt(i,!1,P.prefs.lang)}catch(s){v.flash=`Не удалось открыть урок: ${s.message}`}finally{v.loading=!1,X(),window.scrollTo(0,0)}}async function dn(i){v.loading=!0,X();try{const e=(v.overview?.lessons??[]).map(m=>m.id),s=v.progression&&!v.progression.bypassLocks?e.filter(m=>v.progression.unlockedLessonIds.has(m)):e;let a=_.from("exercises").select("*").eq("skill",i).eq("status","published").eq("is_exam_pool",!1);s.length>0&&(a=a.in("lesson_id",s));const{data:d,error:n}=await a.order("sort").limit(48);if(n)throw n;const l=[...d??[]];for(let m=l.length-1;m>0;m--){const o=Math.floor(Math.random()*(m+1));[l[m],l[o]]=[l[o],l[m]]}const r=l.slice(0,12),c=P.prefs.lang;let p=r;if(c!=="ru"&&r.length>0){const{data:m}=await _.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",c).eq("status","published").in("entity_id",r.map(o=>String(o.id)));if(m?.length){const o=new Map;for(const g of m)g.text&&o.set(`${g.entity_id}:${g.field}`,g.text);p=r.map(g=>({...g,prompt_ru:o.get(`${g.id}:prompt_ru`)??o.get(`${g.id}:text`)??g.prompt_ru,explanation:o.get(`${g.id}:explanation`)??g.explanation,payload:$s(g.payload,o.get(`${g.id}:payload_json`))}))}}p.length===0?(v.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",v.activeSkill=null,v.skillExercises=[]):(v.flash=null,v.activeSkill=i,v.skillExercises=p)}catch(e){v.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{v.loading=!1,X()}}function X(){const i=document.getElementById("app");if(!i)return;const e=v.profile,s=P.prefs.lang,a=e?.role==="teacher"||e?.role==="admin",d=e?.role==="admin",n=a||e?.study_mode==="group",l=!v.userId||v.passwordRecoveryMode,r=!!(v.profile?.onboarding_completed_at||v.profile?.study_mode==="group"||(v.profile?.xp??0)>0),c=!!(!l&&v.profile&&v.profile.role==="student"&&(!r||Gs())),p=l||c,m=v.tab==="teacher"||v.tab==="admin"?"profile":v.tab;i.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        ${p?"":(()=>{const h=ge(),b=Ne[s]||Ne.ru;return`<button
                  type="button"
                  class="topbar-net-pill ${h?"online":"offline"}"
                  id="ar-net-status-btn"
                  aria-label="${t(h?b.onlineMsg:b.offlineMsg)}"
                >
                  <span class="topbar-net-dot" aria-hidden="true"></span>
                  <span class="topbar-net-label">${t(h?b.online:b.offline)}</span>
                </button>`})()}

        ${p||!n?"":`<button
                 type="button"
                 class="topbar-live-pill ${v.tab==="live"?"active":""}"
                 data-goto-tab="live"
                 title="${t(a?q(s,"nav_live_teacher"):q(s,"nav_live_student"))}"
               >
                 ${fi}
                 <span>${t(a?q(s,"nav_live_teacher"):q(s,"nav_live_student"))}</span>
               </button>`}

        ${v.userEmail&&!p?`<span class="topbar-user-meta small muted">${t(e?.full_name||v.userEmail)} · <b>${t(rn(e?.role,s))}</b></span>`:""}

        ${v.userId&&!p&&n?`<button type="button" class="bell-btn" id="chat-open-btn" title="Чат" aria-label="Чат">
                 <span class="chat-pill-label">Чат</span>
                 ${v.unreadChat>0?`<span class="bell-badge">${v.unreadChat>99?"99+":v.unreadChat}</span>`:""}
               </button>
               <button type="button" class="bell-btn" id="notif-bell-btn" title="${t(q(s,"notifications"))}" aria-label="${t(q(s,"notifications"))}">
                 ${gs}
                 ${v.unreadNotifications>0?`<span class="bell-badge">${v.unreadNotifications>99?"99+":v.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${t(q(s,"settings"))}" aria-label="${t(q(s,"settings"))}">
          ${ca}
        </button>
      </div>

      ${v.activeLesson||p?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${v.tab==="home"?"active":""}" data-goto-tab="home">
            ${ns}<span>${t(q(s,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="study"?"active":""}" data-goto-tab="study">
            ${ls}<span>${t(q(s,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${rs}<span>${t(q(s,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${os}<span>${t(q(s,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${ds}<span>${t(q(s,"nav_profile"))}</span>
          </button>
          ${a?`<button type="button" class="nav-tab ${v.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${Hs}<span>${t(q(s,"nav_teacher"))}</span>
                 </button>`:""}
          ${d?`<button type="button" class="nav-tab ${v.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${Ds}<span>${t(q(s,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${v.activeLesson?"container-lesson":""} ${p?"container-auth-gate":""}" id="main-slot"></main>

    ${v.activeLesson||p?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${m==="home"?"active":""}" data-goto-tab="home">
          ${ns}
          <span>${t(q(s,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="study"?"active":""}" data-goto-tab="study">
          ${ls}
          <span>${t(q(s,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="practice"?"active":""}" data-goto-tab="practice">
          ${rs}
          <span>${t(q(s,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="exams"?"active":""}" data-goto-tab="exams">
          ${os}
          <span>${t(q(s,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="profile"?"active":""}" data-goto-tab="profile">
          ${ds}
          <span>${t(q(s,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,i.querySelector("#brand-home")?.addEventListener("click",()=>{V("home",{resetModule:!0})}),i.querySelector("#ar-net-status-btn")?.addEventListener("click",h=>{h.stopPropagation(),nn(ge())}),i.querySelector("#chat-open-btn")?.addEventListener("click",()=>{v.userId&&ks({userId:v.userId,userName:v.profile?.full_name||void 0,userEmail:v.userEmail||void 0,onUnreadChanged:h=>{v.unreadChat=h,Ot(h)}})}),i.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{v.userId&&Ws({studentId:v.userId,onUnreadChanged:h=>{v.unreadNotifications=h;const b=document.getElementById("notif-bell-btn");b&&(b.innerHTML=`${gs}${h>0?`<span class="bell-badge">${h>99?"99+":h}</span>`:""}`)},onOpenHomework:()=>{V("profile")},onOpenLive:()=>{V("live")}})}),i.querySelector("#settings-btn")?.addEventListener("click",lt),i.querySelectorAll("[data-goto-tab]").forEach(h=>{h.addEventListener("click",()=>{const b=h.dataset.gotoTab||"home";V(b)})});const o=i.querySelector("#main-slot");if(!o)return;if(v.loading){o.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(q(s,"loading"))}</p></div>`;return}if(l){at(o);return}if(c){cn(o);return}if(v.activeLesson&&v.overview){const h=v.activeLesson;new Ji().mount(o,{bundle:h,characters:v.overview.characters,studentId:v.userId,initialHarakat:v.profile?.harakat_mode||"full",practicedWordIds:v.progression?.practicedWordIds,onPracticeLessonWords:()=>{const b=h.words.map(y=>y.id);ss({title:`Слова урока: ${h.lesson.title}`,targetWordIds:b,fallbackAllWordIds:[...v.progression?.unlockedWordIds??b],harakatMode:v.profile?.harakat_mode||"full",studentSignedIn:!!v.userId,onFinished:async()=>{await Ce(),X()}})},onBack:()=>{v.activeLesson=null,v.tab=v.activeLessonReturnTab,Us(v.tab),X()},onProgressUpdated:async()=>{await Ce()}});return}const g=(h,b,y)=>{ss({title:`Слова главы: ${h}`,targetWordIds:b,fallbackAllWordIds:y,harakatMode:v.profile?.harakat_mode||"full",studentSignedIn:!!v.userId,onFinished:async()=>{await Ce(),X()}})},u=h=>{v.focusExamId=h,V("exams")};if(v.tab==="home")Ni(o,{userId:v.userId,profile:v.profile,overview:v.overview,progression:v.progression,flash:v.flash,onOpenLesson:h=>rt(h,"home"),onOpenModuleInStudy:(h,b)=>{v.progression&&!v.progression.bypassLocks&&v.progression.modules.get(b)?.unlocked===!1||(v.selectedLevelId=h,v.activeModuleId=b,V("study"))},onOpenStudyAll:()=>V("study",{resetModule:!0}),onOpenDailyNorm:()=>V("practice",{practiceSub:"words"}),onOpenPlacement:()=>{v.autoStartPlacement=!0,V("exams")},onOpenExams:()=>V("exams"),onOpenExamId:u,onPracticeChapterWords:g,onOpenLive:()=>V("live"),onOpenTeacher:()=>V("teacher"),onOpenAdmin:()=>V("admin")});else if(v.tab==="study")Yi(o,{overview:v.overview,profile:v.profile,progression:v.progression,selectedLevelId:v.selectedLevelId,activeModuleId:v.activeModuleId,flash:v.flash,onSelectLevel:h=>{v.selectedLevelId=h,v.activeModuleId=null,X()},onSelectModule:h=>{h!==null&&v.progression&&!v.progression.bypassLocks&&v.progression.modules.get(h)?.unlocked===!1||(v.activeModuleId=h,X())},onOpenLesson:h=>rt(h,"study"),onPracticeChapterWords:g,onOpenExam:u});else if(v.tab==="practice"){const h=!!(v.progression&&!v.progression.bypassLocks);Fi(o,{subTab:v.practiceSubTab,activeSkill:v.activeSkill,skillExercises:v.skillExercises,studentId:v.userId,profile:v.profile,harakatMode:v.profile?.harakat_mode||"full",unlockedWordIds:h?v.progression.unlockedWordIds:null,unlockedLessonsCount:h?v.progression.unlockedLessonIds.size:void 0,totalLessonsCount:v.overview?.lessons.length,wordsSrsView:tn,onChangeSubTab:b=>{v.practiceSubTab=b,v.activeSkill=null,X()},onStartSkill:b=>dn(b),onClearActiveSkill:()=>{v.activeSkill=null,X()},onRequireSignIn:()=>V("profile"),onProfileUpdated:async()=>{await Ce()}})}else if(v.tab==="exams")sn.mount(o,{studentId:v.userId,profile:v.profile,overview:v.overview,progression:v.progression,focusExamId:v.focusExamId,onClearFocusExam:()=>{v.focusExamId=null},autoStartPlacement:v.autoStartPlacement,onClearAutoStartPlacement:()=>{v.autoStartPlacement=!1},harakatMode:v.profile?.harakat_mode||"full",onRequireSignIn:()=>V("profile"),onProfileUpdated:async()=>{await Ce()},onPlacementApplied:(h,b)=>{h&&(v.selectedLevelId=h,v.activeModuleId=null),v.flash=`${q(P.prefs.lang,"ex_diag_applied")}: ${b}!`,V("study")}});else if(v.tab==="live"){if(!n){o.innerHTML=`
        <section class="card" style="max-width:560px;margin:0 auto;text-align:center;padding:28px 22px">
          <h2 style="margin:0 0 8px">Прямые эфиры с преподавателем</h2>
          <p class="small muted" style="margin:0 0 18px">
            Онлайн-эфиры доступны ученикам, которые занимаются в учебной группе с устазом. Если у вас появился код приглашения, введите его в разделе «Профиль».
          </p>
          <div class="row" style="justify-content:center;gap:10px">
            <button type="button" class="btn" id="solo-live-goto-profile">Ввести код в Профиле</button>
            <button type="button" class="btn outline" id="solo-live-goto-home">На главную</button>
          </div>
        </section>
      `,o.querySelector("#solo-live-goto-profile")?.addEventListener("click",()=>V("profile")),o.querySelector("#solo-live-goto-home")?.addEventListener("click",()=>V("home"));return}Re.mount(o,{userId:v.userId,profile:v.profile,onRequireSignIn:()=>{Re.unmount(),V("profile")},onOpenJoinGroup:()=>{Re.unmount(),V("profile")},onOpenAudienceSettings:()=>{Re.unmount(),vs.selectSubTab("live_audience"),V("teacher")}})}else v.tab==="teacher"?v.userId?a?vs.mount(o,{userId:v.userId,profile:v.profile,overview:v.overview,onOpenLiveClassroom:()=>V("live"),onOpenCourses:()=>V("study",{resetModule:!0}),onOpenExams:()=>V("exams")}):Vs(o,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):at(o):v.tab==="admin"?un(o):at(o)}function Vs(i,e){i.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${t(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,i.querySelector("#denied-go-home")?.addEventListener("click",()=>V("home"))}function cn(i){const e=P.prefs.lang,s=Gs();i.innerHTML=`
    ${v.flash?`<div class="card" style="margin:0 auto 16px;max-width:720px;border-color:var(--brand)">${t(v.flash)}</div>`:""}
    <div class="onboarding-wrap">
      <div class="auth-gate-hero">
        <div class="auth-gate-emblem">ض</div>
        <h1 class="auth-gate-title">${t(q(e,"ob_title"))}</h1>
        <p class="auth-gate-subtitle">${t(q(e,"ob_subtitle"))}</p>
      </div>

      ${s?`<div class="card" style="border-color:var(--brand);text-align:center;padding:12px 16px">
               <b>${t(q(e,"ob_invite_detected"))}</b>
             </div>`:""}

      <div class="onboarding-grid">
        <section class="card onboarding-card ${s?"":"onboarding-card-featured"}">
          <div class="onboarding-icon">🧭</div>
          <h3 style="margin:0 0 8px">${t(q(e,"ob_solo_title"))}</h3>
          <p class="small muted" style="margin:0 0 18px;flex:1">${t(q(e,"ob_solo_desc"))}</p>
          <button type="button" class="btn ${s?"outline":""}" id="ob-choose-solo" style="width:100%">
            ${t(q(e,"ob_solo_cta"))}
          </button>
        </section>

        <section class="card onboarding-card ${s?"onboarding-card-featured":""}">
          <div class="onboarding-icon">🎓</div>
          <h3 style="margin:0 0 8px">${t(q(e,"ob_group_title"))}</h3>
          <p class="small muted" style="margin:0 0 14px;flex:1">${t(q(e,"ob_group_desc"))}</p>
          <form id="ob-group-form" style="display:flex;flex-direction:column;gap:10px">
            <input
              name="invite_code"
              value="${t(s)}"
              maxlength="12"
              required
              autocomplete="off"
              style="text-transform:uppercase;letter-spacing:2px;font-weight:700;text-align:center"
              placeholder="${t(q(e,"ob_code_placeholder"))}"
            />
            <button type="submit" class="btn ${s?"":"outline"}" style="width:100%">
              ${t(q(e,"ob_code_submit"))}
            </button>
          </form>
        </section>
      </div>

      <p class="small muted" style="text-align:center;margin:0">${t(q(e,"ob_footer_note"))}</p>
    </div>
  `,i.querySelector("#ob-choose-solo")?.addEventListener("click",async a=>{const d=a.currentTarget;d.disabled=!0,ys();const n=new Date().toISOString();if(v.userId){const{error:l}=await _.rpc("complete_onboarding",{p_mode:"solo"});if(l){d.disabled=!1,v.flash=`Не удалось сохранить выбор: ${l.message}`,X();return}v.profile&&(v.profile.study_mode="solo",v.profile.onboarding_completed_at=n)}v.flash=null,V("home")}),i.querySelector("#ob-group-form")?.addEventListener("submit",async a=>{a.preventDefault();const d=a.currentTarget,n=d.querySelector('button[type="submit"]'),l=new FormData(d),r=String(l.get("invite_code")||"").trim().toUpperCase();if(!r)return;n&&(n.disabled=!0);const{error:c}=await _.rpc("join_group",{p_code:r});if(c){n&&(n.disabled=!1),v.flash=`Не удалось присоединиться к группе: ${c.message}`,X();return}ys();const p=new Date().toISOString();v.userId&&(await _.rpc("complete_onboarding",{p_mode:"group"}),v.profile&&(v.profile.study_mode="group",v.profile.onboarding_completed_at=p)),v.flash="✓ Вы успешно присоединились к учебной группе преподавателя!",V("home")})}function at(i){if(v.passwordRecoveryMode){i.innerHTML=`
      ${v.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${t(v.flash)}</div>`:""}
      <section class="card" style="max-width:520px;margin:0 auto">
        <h3 style="margin:0 0 8px">Установка нового пароля</h3>
        <p class="small muted" style="margin:0 0 14px">
          Придумайте новый надёжный пароль для вашего аккаунта Arabic Room (не менее 6 символов).
        </p>
        <form id="new-password-form">
          <div class="field">
            <label class="small">Новый пароль</label>
            <input name="new_password" type="password" required minlength="6" autocomplete="new-password" placeholder="Не менее 6 символов" />
          </div>
          <div class="field">
            <label class="small">Повторите новый пароль</label>
            <input name="confirm_password" type="password" required minlength="6" autocomplete="new-password" placeholder="Повторите пароль" />
          </div>
          <div class="row" style="gap:8px">
            <button class="btn" type="submit" style="flex:1">Сохранить новый пароль</button>
            <button class="btn outline" type="button" id="cancel-recovery">Отмена</button>
          </div>
        </form>
      </section>
    `,i.querySelector("#cancel-recovery")?.addEventListener("click",()=>{v.passwordRecoveryMode=!1,v.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),X()});return}if(!v.userEmail||!v.userId){const e=v.authMode==="signup",s=v.authMode==="forgot",a=P.prefs.lang;i.innerHTML=`
      ${v.flash?`<div class="auth-flash">${t(v.flash)}</div>`:""}
      <div class="auth-gate-wrap">
        <div class="auth-gate-left">
          <div class="auth-gate-hero">
            <div class="auth-gate-emblem">ض</div>
            <h1 class="auth-gate-title">Arabic Room</h1>
            <p class="auth-gate-subtitle">${t(q(a,"auth_subtitle"))}</p>
          </div>

          <div class="auth-lang-box">
            <div class="auth-lang-label">${t(q(a,"auth_choose_lang"))}</div>
            <div class="auth-lang-bar" role="group" aria-label="${t(q(a,"auth_choose_lang"))}">
              ${ws.map(d=>`<button type="button" class="auth-lang-pill ${a===d.code?"active":""}" data-auth-lang="${d.code}">${t(d.native)}</button>`).join("")}
            </div>
          </div>
        </div>

        <section class="card auth-gate-card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">
              ${s?t(q(a,"auth_title_forgot")):e?t(q(a,"auth_title_signup")):t(q(a,"auth_title_signin"))}
            </h3>
            ${s?`<button class="btn outline sm" type="button" id="back-to-signin">${t(q(a,"auth_back_signin"))}</button>`:`<button class="btn outline sm" type="button" id="toggle-auth">
                     ${e?t(q(a,"auth_toggle_signin")):t(q(a,"auth_toggle_signup"))}
                   </button>`}
          </div>
          <p class="small muted" style="margin:0 0 14px">
            ${s?t(q(a,"auth_desc_forgot")):t(q(a,"auth_desc_signin"))}
          </p>
          ${s?"":`<button class="btn-google" type="button" id="google-auth-btn">
                   <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                     <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                     <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                     <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                     <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                   </svg>
                   <span>${t(q(a,"auth_btn_google"))}</span>
                 </button>
                 ${ma()==="ios"?`<button class="btn-apple" type="button" id="apple-auth-btn" style="margin-top:8px">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                          </svg>
                          <span>Sign in with Apple</span>
                        </button>`:""}
                 <div class="auth-divider"><span>${t(q(a,"auth_or_email"))}</span></div>`}
          <form id="auth-form">
            ${e?`<div class="field"><label class="small">${t(q(a,"auth_label_name"))}</label><input name="full_name" required minlength="2" placeholder="Ясир Ахмадов" /></div>`:""}
            <div class="field"><label class="small">${t(q(a,"auth_label_email"))}</label><input name="email" type="email" required placeholder="name@example.com" /></div>
            ${s?"":`<div class="field"><label class="small">${t(q(a,"auth_label_pass"))}</label><input name="password" type="password" required minlength="6" placeholder="••••••••" /></div>`}
            <button class="btn" type="submit" style="width:100%">
              ${s?t(q(a,"auth_btn_forgot")):e?t(q(a,"auth_btn_signup")):t(q(a,"auth_btn_signin"))}
            </button>
            ${!e&&!s?`<div class="row" style="justify-content:space-between;margin-top:12px">
                     <button type="button" class="btn outline sm" id="goto-forgot">${t(q(a,"auth_forgot_link"))}</button>
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${t(q(a,"auth_privacy"))}</a>
                   </div>`:`<div style="text-align:center;margin-top:12px">
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${t(q(a,"auth_privacy"))}</a>
                   </div>`}
          </form>
        </section>
      </div>
    `,i.querySelectorAll("[data-auth-lang]").forEach(d=>{d.addEventListener("click",()=>{const n=d.dataset.authLang;if(n){P.prefs.lang=n;try{localStorage.setItem("arabic_room_prefs_v1",JSON.stringify(P.prefs)),localStorage.setItem("arabic_room_preauth_lang",n)}catch{}document.documentElement.lang=n,X()}})}),i.querySelector("#google-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",P.prefs.lang)}catch{}const{error:l}=await Qt("google");l&&(n.disabled=!1,v.flash=`Не удалось войти через Google: ${l}`,X())}),i.querySelector("#apple-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",P.prefs.lang)}catch{}const{error:l}=await Qt("apple");l&&(n.disabled=!1,v.flash=`Не удалось войти через Apple: ${l}`,X())}),i.querySelector("#toggle-auth")?.addEventListener("click",()=>{v.authMode=v.authMode==="signin"?"signup":"signin",v.flash=null,X()}),i.querySelector("#goto-forgot")?.addEventListener("click",()=>{v.authMode="forgot",v.flash=null,X()}),i.querySelector("#back-to-signin")?.addEventListener("click",()=>{v.authMode="signin",v.flash=null,X()}),i.querySelector("#guest-open-settings")?.addEventListener("click",lt),i.querySelector("#guest-open-live")?.addEventListener("click",()=>V("live"));return}i.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',Ki(i,{userId:v.userId,userEmail:v.userEmail,profile:v.profile,overview:v.overview,progression:v.progression,flash:v.flash,onSignOut:async()=>{v.userId&&await Promise.all([Ss(v.userId),Ls()]).catch(()=>{}),await _.auth.signOut(),v.userId=null,v.userEmail=null,v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.unreadChat=0,it(),Ge(),v.flash=q(P.prefs.lang,"auth_signed_out"),X()},onOpenSettings:lt,onOpenLive:()=>V("live"),onOpenTeacher:()=>V("teacher"),onOpenAdmin:()=>V("admin"),onOpenTab:e=>{v.flash=null,V(e)},onOpenLesson:e=>{v.flash=null,rt(e,"profile")},onProfileRefresh:async()=>{await Ce()}})}function un(i){if(v.profile?.role==="admin"){en.mount(i,{profile:v.profile,onCurriculumChanged:async()=>{v.overview=await Ct(P.prefs.lang),v.progression=await Fe(v.overview,v.userId,v.profile)},onOpenExamsManager:()=>V("exams"),onOpenLiveConfig:()=>V("live"),onOpenPlatformSettings:lt});return}if(!v.userId){at(i);return}Vs(i,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async i=>{const e=i.target;if(e.id==="auth-form"){i.preventDefault();const s=new FormData(e),a=String(s.get("email")||"").trim(),d=String(s.get("password")||""),n=String(s.get("full_name")||"").trim();if(v.authMode==="forgot"){const l=`${window.location.origin}${window.location.pathname}`,{error:r}=await _.auth.resetPasswordForEmail(a,{redirectTo:l});v.flash=r?`Не удалось отправить письмо: ${r.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",v.authMode="signin",X();return}if(v.authMode==="signup"){const{error:l}=await _.auth.signUp({email:a,password:d,options:{data:{full_name:n,lang:P.prefs.lang}}});v.flash=l?`Ошибка регистрации: ${l.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:l}=await _.auth.signInWithPassword({email:a,password:d});v.flash=l?`Ошибка входа: ${l.message}`:null}await Ee()}else if(e.id==="new-password-form"){i.preventDefault();const s=new FormData(e),a=String(s.get("new_password")||""),d=String(s.get("confirm_password")||"");if(a.length<6){v.flash="Пароль должен содержать не менее 6 символов.",X();return}if(a!==d){v.flash="Введённые пароли не совпадают.",X();return}const{error:n}=await _.auth.updateUser({password:a});if(n){v.flash=`Ошибка обновления пароля: ${n.message}`,X();return}v.passwordRecoveryMode=!1,v.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await Ee()}else if(e.id==="join-group-form"){i.preventDefault();const s=new FormData(e),a=String(s.get("code")||"").trim();if(!a)return;const{error:d}=await _.rpc("join_group",{p_code:a});v.flash=d?`Ошибка: ${d.message}`:"Вы успешно присоединились к учебной группе!",await Ee()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const i=Fs(window.location.hash);i.practiceSub&&(v.practiceSubTab=i.practiceSub),v.tab!==i.tab&&(v.tab==="live"&&i.tab!=="live"&&Re.unmount(),v.activeLesson=null,v.activeSkill=null,v.tab=i.tab,X())});_.auth.onAuthStateChange((i,e)=>{if(i==="PASSWORD_RECOVERY"){v.passwordRecoveryMode=!0,v.activeLesson=null,v.activeSkill=null,v.tab="profile",X();return}i==="SIGNED_IN"&&e?.user&&(v.flash=null,window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),v.userId!==e.user.id&&Ee())});Ee();
