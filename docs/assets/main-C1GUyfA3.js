import{f as pa,g as De,h as ma,p as ts,i as ss,j as ae,k as $t,l as Ns,s as w,m as ye,a as j,n as _e,q as Be,r as Ye,e as t,t as A,I as oe,v as Ft,w as Bt,x as Ht,y as Dt,z as Os,A as ha,B as ga,C as as,D as is,E as va,F as fa,G as ba,H as ya,J as _a,K as wa,L as $a,c as ct,M as xa,N as ns,O as js,P as Wt,Q as Ps,R as ka,S as Sa,o as zs,T as La,U as Ea,b as qa,V as Aa,u as Fs,d as Bs,W as ls,X as Ia,Y as rs}from"./ChatOverlay-C4wWC--e.js";const Ta=1200,Ca=12e3,Ma=15e5,os="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";function xt(i){const e=new Uint8Array(i),s=32768;let a="";for(let d=0;d<e.length;d+=s){const n=e.subarray(d,Math.min(d+s,e.length));a+=String.fromCharCode.apply(null,Array.from(n))}return btoa(a)}class Ra{sharedAudio=null;sharedAudioUnlocked=!1;currentSource=null;audioCtx=null;activeCleanup=null;stopTimer=null;sequenceToken=0;lifecycleBound=!1;studioRate=1;fallbackTtsRate=.9;constructor(){this.bindLifecycleListeners()}bindLifecycleListeners(){if(this.lifecycleBound||typeof document>"u")return;this.lifecycleBound=!0;const e=()=>{if(document.visibilityState==="hidden")return;const s=this.audioCtx;s&&(s.state==="suspended"||s.state==="interrupted")&&s.resume().catch(()=>{})};document.addEventListener("visibilitychange",e),window.addEventListener("pageshow",e)}getSharedAudio(){if(typeof Audio>"u")return null;if(!this.sharedAudio){const e=new Audio;e.preload="auto",e.setAttribute?.("playsinline","true"),this.sharedAudio=e}return this.sharedAudio}unlockSharedAudioSync(){if(this.sharedAudioUnlocked)return;const e=this.getSharedAudio();if(e){this.sharedAudioUnlocked=!0;try{e.src=os;const s=e.play();s&&typeof s.then=="function"&&s.then(()=>{e.src===os&&e.pause()}).catch(()=>{this.sharedAudioUnlocked=!1})}catch{this.sharedAudioUnlocked=!1}}}createFreshAudioContext(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;if(this.audioCtx&&this.audioCtx.state!=="closed"){const s=this.audioCtx;this.audioCtx=null,s.close().catch(()=>{})}return this.audioCtx=new e,this.audioCtx}catch{return this.audioCtx=null,null}}ensureAudioContextSync(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;(!this.audioCtx||this.audioCtx.state==="closed")&&(this.audioCtx=new e);const s=this.audioCtx.state;return(s==="suspended"||s==="interrupted")&&this.audioCtx.resume().catch(()=>{}),this.audioCtx}catch{return null}}async resumeWithTimeout(e){const s=e.state;if(s==="running")return!0;if(s==="closed")return!1;try{return await Promise.race([e.resume().then(()=>e.state==="running"),new Promise(d=>window.setTimeout(()=>d(e.state==="running"),Ta))])}catch{return!1}}async getRunningAudioContext(){let e=this.ensureAudioContextSync();return e?await this.resumeWithTimeout(e)?e:(e=this.createFreshAudioContext(),e&&await this.resumeWithTimeout(e)?e:null):null}stopSharedAudioElement(){const e=this.sharedAudio;if(e)try{e.onended=null,e.onerror=null,e.onabort=null,e.oncanplay=null,e.pause()}catch{}}stop(){if(this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.currentSource){try{this.currentSource.onended=null,this.currentSource.stop(),this.currentSource.disconnect()}catch{}this.currentSource=null}if(this.stopSharedAudioElement(),pa(),this.activeCleanup){const e=this.activeCleanup;this.activeCleanup=null,e()}if("speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}async speakArabic(e,s="m",a,d=!0){this.stop(),De()!=="ios"&&this.unlockSharedAudioSync();const n=this.sequenceToken;return this.playSingleInternal(e,s,a,n,d)}playSrcViaHtmlAudio(e,s){if(s!==this.sequenceToken)return Promise.resolve("aborted");const a=this.getSharedAudio();return a?new Promise(d=>{let n=!1,l=null;const r=o=>{n||(n=!0,l!==null&&(window.clearTimeout(l),l=null),this.activeCleanup===c&&(this.activeCleanup=null),s===this.sequenceToken&&(a.onended=null,a.onerror=null,a.oncanplay=null),d(o))},c=()=>r("aborted");this.activeCleanup=c,l=window.setTimeout(()=>{this.stopSharedAudioElement(),r("failed")},Ca),a.onended=null,a.onerror=null,a.oncanplay=null;try{a.pause()}catch{}const u=Math.max(.5,Math.min(2,this.studioRate||1));a.src=e,a.playbackRate=u,a.oncanplay=()=>{l!==null&&(window.clearTimeout(l),l=null)},a.onended=()=>r("played"),a.onerror=()=>r("failed");const p=a.play();p&&typeof p.then=="function"&&p.then(()=>{this.sharedAudioUnlocked=!0,l!==null&&(window.clearTimeout(l),l=null)}).catch(()=>r("failed"))}):Promise.resolve("failed")}async playBufferViaWebAudio(e,s){const a=await this.getRunningAudioContext();if(s!==this.sequenceToken)return"aborted";if(!a)return"context_unavailable";let d;try{d=await a.decodeAudioData(e.slice(0))}catch{return"decode_failed"}return s!==this.sequenceToken?"aborted":!d||d.duration<=0?"decode_failed":new Promise(n=>{let l=!1;const r=m=>{if(!l){l=!0,this.activeCleanup===c&&(this.activeCleanup=null),h!==null&&(window.clearTimeout(h),h=null),this.currentSource===u&&(this.currentSource=null);try{u.onended=null,u.disconnect()}catch{}n(m)}},c=()=>r("aborted");this.activeCleanup=c;const u=a.createBufferSource();u.buffer=d;const p=Math.max(.5,Math.min(2,this.studioRate||1));u.playbackRate.value=p,u.connect(a.destination),this.currentSource=u;const o=Math.ceil(d.duration/p*1e3)+2500;let h=window.setTimeout(()=>r("played"),o);u.onended=()=>r("played");try{u.start(0)}catch{r("context_unavailable")}})}async playSingleInternal(e,s,a,d,n=!0){if(d===this.sequenceToken){if(a){let l=!1;const r=await ma(a);if(d!==this.sequenceToken)return;if(r){if(De()==="ios"){const p=xt(r.buffer),o=await ts(p,this.studioRate);if(o==="played"||o==="aborted"||d!==this.sequenceToken)return;o==="decode_failed"&&(l=!0,await ss(a))}if(d!==this.sequenceToken)return;if(!l&&r.buffer.byteLength<=Ma)try{const p=`data:${r.mime||"audio/mpeg"};base64,${xt(r.buffer)}`,o=await this.playSrcViaHtmlAudio(p,d);if(o==="played"||o==="aborted"||d!==this.sequenceToken)return}catch{}if(d!==this.sequenceToken)return;if(!l){const p=await this.playBufferViaWebAudio(r.buffer,d);if(p==="played"||p==="aborted"||d!==this.sequenceToken)return;l=!0,await ss(a)}}if(d!==this.sequenceToken)return;if(!ae())return n?this.speakWithBrowserTts(e,s,d):void 0;if(De()==="ios"){const p=await $t(a,{bypassHttpCache:l});if(d!==this.sequenceToken)return;if(p){const o=await ts(xt(p.buffer),this.studioRate);if(o==="played"||o==="aborted"||d!==this.sequenceToken)return}}if(d!==this.sequenceToken)return;$t(a,{bypassHttpCache:l});const c=await this.playSrcViaHtmlAudio(a,d);if(c==="played"||c==="aborted"||d!==this.sequenceToken)return;const u=await $t(a,{bypassHttpCache:l});if(d!==this.sequenceToken)return;if(u){const p=await this.playBufferViaWebAudio(u.buffer,d);if(p==="played"||p==="aborted"||d!==this.sequenceToken)return}return n?this.speakWithBrowserTts(e,s,d):void 0}if(n)return this.speakWithBrowserTts(e,s,d)}}speakWithBrowserTts(e,s,a){return a!==this.sequenceToken||!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(d=>{let n=!1;const l=()=>{n||(n=!0,this.activeCleanup===l&&(this.activeCleanup=null),d())};this.activeCleanup=l;try{window.speechSynthesis.cancel();const r=e.replace(/___/g," ").trim(),c=new SpeechSynthesisUtterance(r);c.lang="ar-SA",c.rate=this.fallbackTtsRate,c.pitch=s==="f"?1.08:.98;const p=window.speechSynthesis.getVoices().filter(o=>o.lang.toLowerCase().startsWith("ar"));p.length>0&&(c.voice=p[0]),c.onend=l,c.onerror=l,window.speechSynthesis.speak(c)}catch{l()}})}async playDialogSequence(e,s){this.stop(),De()!=="ios"&&this.unlockSharedAudioSync();const a=this.sequenceToken;for(const d of e){if(a!==this.sequenceToken||(s(d.id),await this.playSingleInternal(d.ar_vocalized,d.voice,d.audio_url,a,!0),a!==this.sequenceToken))break;await new Promise(n=>{let l=!1;const r=()=>{l||(l=!0,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.activeCleanup===r&&(this.activeCleanup=null),n())};this.activeCleanup=r,this.stopTimer=window.setTimeout(r,300)})}a===this.sequenceToken&&s(null)}}const ee=new Ra,Na=/[\u061C\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,Oa=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,ja=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function Hs(i){return(i||"").replace(Oa,"")}function ne(i,e="full"){return i?e==="plain"?Hs(i):e==="endings"?i.replace(ja,""):i:""}function Re(i){return Hs((i||"").normalize("NFKC").replace(Na,"")).replace(/[أإآٱ]/g,"ا").replace(/[ىی]/g,"ي").replace(/ک/g,"ك").replace(/[ةھہە]/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function Ds(i){return String(i).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}class Ws{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;await Ns(!1),this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=s=>{s.data&&s.data.size>0&&this.chunks.push(s.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,s)=>{const a=this.mediaRecorder;if(!a){s(new Error("Запись не была запущена"));return}a.onstop=async()=>{const d=a.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const n=new Blob(this.chunks,{type:d}),l=await Pa(n,24e3),r=URL.createObjectURL(l.blob);e({blob:l.blob,url:r,durationSec:l.durationSec})}catch(n){s(n)}},a.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function Pa(i,e){const s=await i.arrayBuffer(),a=window.AudioContext||window.webkitAudioContext,d=new a;try{const n=await d.decodeAudioData(s.slice(0)),l=n.getChannelData(0),r=n.numberOfChannels>1?n.getChannelData(1):null,c=new Float32Array(n.length);for(let q=0;q<n.length;q++)c[q]=r?(l[q]+r[q])*.5:l[q];const u=n.sampleRate/e,p=Math.max(1,Math.round(c.length/u)),o=new Float32Array(p);for(let q=0;q<p;q++){const $=Math.min(c.length-1,Math.floor(q*u));o[q]=c[$]}const h=.012,m=Math.round(e*.08);let g=0,f=o.length-1;for(;g<f&&Math.abs(o[g])<h;)g++;for(;f>g&&Math.abs(o[f])<h;)f--;g=Math.max(0,g-m),f=Math.min(o.length-1,f+m);const _=f>g+400?o.subarray(g,f+1):o;let b=0;for(let q=0;q<_.length;q++){const $=Math.abs(_[q]);$>b&&(b=$)}const L=b>.02?Math.min(3.2,.89/b):1,k=za(_,e,L);return{blob:new Blob([k],{type:"audio/wav"}),durationSec:Number((_.length/e).toFixed(2))}}finally{await d.close().catch(()=>{})}}function za(i,e,s){const a=i.length*2,d=new ArrayBuffer(44+a),n=new DataView(d),l=(c,u)=>{for(let p=0;p<u.length;p++)n.setUint8(c+p,u.charCodeAt(p))};l(0,"RIFF"),n.setUint32(4,36+a,!0),l(8,"WAVE"),l(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,e,!0),n.setUint32(28,e*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),l(36,"data"),n.setUint32(40,a,!0);let r=44;for(let c=0;c<i.length;c++){const u=Math.max(-1,Math.min(1,i[c]*s));n.setInt16(r,u<0?u*32768:u*32767,!0),r+=2}return d}const Fa=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],ds={3:8,5:12,7:15,10:20},st=20,Ba={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function Ha(i,e){const s=Math.abs(i)%10,a=Math.abs(i)%100;return s===1&&a!==11?e[0]:s>=2&&s<=4&&(a<10||a>=20)?e[1]:e[2]}function Ut(i="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:i})}catch{return new Date().toISOString().slice(0,10)}}const Us="arabic_room_fav_words_v1";function ut(){try{const i=localStorage.getItem(Us);return i?new Set(JSON.parse(i)):new Set}catch{return new Set}}function Gs(i){try{localStorage.setItem(Us,JSON.stringify([...i]))}catch{}}async function Vs(i,e,s){const a=!s,d=ut();return a?d.add(e):d.delete(e),Gs(d),i&&(a?await w.from("favorite_words").upsert({student_id:i,word_id:e}):await w.from("favorite_words").delete().eq("student_id",i).eq("word_id",e)),a}async function cs(i,e="Europe/Moscow",s=null){const a=Ut(e),d=j.prefs.lang,n=`srs_snap_v2:${i||"anon"}:${d}`,l=r=>({words:r.words,totalProgramWords:r.totalProgramWords,progressMap:new Map(r.progressEntries),favorites:new Set(r.favorites),todayStr:a,todayLog:r.todayStr===a?r.todayLog:null,todayTraining:r.todayStr===a?r.todayTraining:null,history:r.history});if(!ae()){const r=await _e(n);return r?l(r):{words:[],totalProgramWords:0,progressMap:new Map,favorites:ut(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}try{const[r,c,u,p,o,h,m]=await Promise.all([Be(()=>w.from("words").select("*").eq("status","published").order("id")),Be(()=>w.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort").order("word_id")),w.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),w.from("chapters").select("id, module_id").eq("status","published"),w.from("modules").select("id, level_id").eq("status","published"),w.from("levels").select("id").eq("status","published"),d!=="ru"?Be(()=>w.from("translations").select("entity_id, field, text").eq("entity_type","word").eq("lang",d).eq("status","published").in("field",["ru","text"]).order("id")):Promise.resolve({data:[],error:null})]);if(r.error)throw r.error;const g=new Map;for(const M of m.data??[])M.text&&(M.field==="text"||M.field==="ru")&&g.set(M.entity_id,M.text);const f=new Map((r.data??[]).map(M=>[M.id,g.has(String(M.id))?{...M,ru:g.get(String(M.id))}:M])),_=new Set((h.data??[]).map(M=>M.id)),b=new Set((o.data??[]).filter(M=>_.has(M.level_id)).map(M=>M.id)),L=new Set((p.data??[]).filter(M=>b.has(M.module_id)).map(M=>M.id)),k=(u.data??[]).filter(M=>L.has(M.chapter_id)),q=new Set(k.map(M=>M.id)),$=[],N=new Set,I=new Map;k.forEach((M,G)=>I.set(M.id,G));const B=(c.data??[]).filter(M=>q.has(M.lesson_id)).sort((M,G)=>(I.get(M.lesson_id)??9999)-(I.get(G.lesson_id)??9999)||M.sort-G.sort);for(const M of B){const G=f.get(M.word_id);G&&!N.has(G.id)&&(N.add(G.id),$.push(G))}const V=$.length,z=Gt();if(!i){const M=new Map;for(const E of z)M.set(E,{student_id:"guest",word_id:E,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:a,next_review:null,last_rating:2,learned_at:a,updated_at:a});return{words:s?$.filter(E=>s.has(E.id)||z.has(E.id)):$,totalProgramWords:V,progressMap:M,favorites:ut(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}const[F,y,x,S,O]=await Promise.all([Be(()=>w.from("word_progress").select("*").eq("student_id",i).order("word_id")),Be(()=>w.from("favorite_words").select("word_id").eq("student_id",i).order("word_id")),w.from("daily_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),w.from("training_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),w.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",i).order("reviewed_at",{ascending:!1}).limit(40)]),X=new Map((F.data??[]).map(M=>[M.word_id,M])),re=new Set((y.data??[]).map(M=>M.word_id));Gs(re);const J=s?$.filter(M=>{if(s.has(M.id))return!0;const G=X.get(M.id);return!!(G&&(G.stage>0||G.known))}):$,T={words:J,totalProgramWords:V,progressMap:X,favorites:re,todayStr:a,todayLog:x.data??null,todayTraining:S.data??null,history:O.data??[]};return Ye(n,{words:J,totalProgramWords:V,progressEntries:[...X.entries()],favorites:[...re],todayStr:a,todayLog:T.todayLog,todayTraining:T.todayTraining,history:T.history}),T}catch(r){const c=await _e(n);if(c)return l(c);throw r}}function us(i){return!!(i&&(i.stage>0||i.known))}function pt(i){return!!(i&&(i.stage>=3||i.known))}function Da(i){return!!(i&&i.stage>=3)}function Tt(i){return!!(i&&i.stage>0&&(i.mistakes>=2||i.lapses>=1))}function We(i,e,s,a=999){return i.filter(d=>{const n=e.get(d.id);return!!(n&&n.stage>0&&n.next_review&&n.next_review<=s)}).sort((d,n)=>{const l=e.get(d.id),r=e.get(n.id),c=(l.next_review||"").localeCompare(r.next_review||"");return c!==0?c:(r.mistakes||0)-(l.mistakes||0)}).slice(0,a)}function at(i,e,s,a=[]){const d=new Set(a),n=new Set;for(const r of i)us(e.get(r.id))&&n.add(`${r.ar_plain}|${r.ru}`);const l=[];for(const r of i){if(l.length>=s)break;if(d.has(r.id)||us(e.get(r.id)))continue;const c=`${r.ar_plain}|${r.ru}`;n.has(c)||(n.add(c),l.push(r))}return l}function kt(i,e){return at(i,e,99999).length}function ps(i,e){return e>st?Math.max(3,Math.ceil(i/2)):i}function Ct(i,e){const s=[];return i.length>0&&s.push("intro","speak","practice"),e.length>0&&s.push("review"),i.length>0&&s.push("final"),s}function ms(i){const{words:e,progressMap:s,todayStr:a,todayLog:d}=i,n=new Set(d?.review_ids??[]),l=[],r=new Set,c=p=>{l.length>=10||r.has(p.id)||(r.add(p.id),l.push(p))},u=!!d?.completed_at;for(const p of e){const o=s.get(p.id);if(!o||o.stage<=0||o.first_seen!==a)continue;const h=o.learned_at?Date.now()-Date.parse(o.learned_at):0;(u||h>=4*3600*1e3)&&c(p)}for(const p of We(e,s,a,30))n.has(p.id)||c(p);for(const p of e)Tt(s.get(p.id))&&c(p);for(const p of e)i.favorites.has(p.id)&&(s.get(p.id)?.stage??0)>0&&c(p);return l}async function Wa(i){if(!ae()){await ye({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}});return}try{const{error:e}=await w.rpc("set_daily_goal",{g:i});if(e)throw e}catch{await ye({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}})}}async function Ua(i,e){const{data:s,error:a}=await w.rpc("start_day",{p_new:i,p_review:e});if(a)throw a;return s}async function Ga(i){const{data:e,error:s}=await w.rpc("day_step",{p_step:i});if(s)throw s;return e}async function Va(i){if(!ae()){await ye({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}});return}try{const{error:e}=await w.rpc("mark_word_known",{p_word_id:i});if(e)throw e}catch{await ye({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}})}}async function St(i){if(i.length){if(!ae()){await ye({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}});return}try{const{error:e}=await w.rpc("record_words",{items:i});if(e)throw e}catch{await ye({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}})}}}async function Ka(i){if(!ae())return await ye({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i};try{const{data:e,error:s}=await w.rpc("complete_day",{p_accuracy:i});if(s)throw s;return e}catch{return await ye({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i}}}async function Qa(i,e){if(!ae())return await ye({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e};try{const{data:s,error:a}=await w.rpc("complete_training",{p_words:i,p_accuracy:e});if(a)throw a;return s}catch{return await ye({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e}}}function Ae(i){const e=[...i];for(let s=e.length-1;s>0;s--){const a=Math.floor(Math.random()*(s+1));[e[s],e[a]]=[e[a],e[s]]}return e}function Ja(i,e,s){const a=s==="ar"?i.ar_vocalized:i.ru,d=Ae(e.filter(r=>r.id!==i.id).map(r=>s==="ar"?r.ar_vocalized:r.ru).filter(r=>r&&r!==a)),n=[];for(const r of d)if(n.includes(r)||n.push(r),n.length>=3)break;const l=Ae([a,...n]);return{options:l,correctIdx:l.indexOf(a)}}function He(i,e,s){const a=i==="listen"&&!e.audio_url?"ar2ru":i,{options:d,correctIdx:n}=Ja(e,s,a==="ru2ar"?"ar":"ru");return{kind:a,word:e,options:d,correctIdx:n}}class Xa{recorder=new Ws;clip=null;openDailyNorm(e){this.close();const s=this.createBackdrop(),a=new Map(e.allWords.map(f=>[f.id,f]));let d={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},n=d.accuracy??null;const l=f=>f.map(_=>a.get(_)).filter(_=>!!_),r=()=>{const f=Ct(d.new_ids,d.review_ids),_=f.find(k=>!d.steps[k]);if(!_){g();return}const b=f.indexOf(_)+1,L=f.length;if(_==="intro")h("intro",b,L);else if(_==="speak")h("speak",b,L);else if(_==="practice"){const k=l(d.new_ids),q=Ae(k).map((N,I)=>He(I%2===0?"listen":"ar2ru",N,e.allWords)),$=Ae(k).map(N=>He("ru2ar",N,e.allWords));q.length>1&&$[0]?.word.id===q[q.length-1]?.word.id&&$.push($.shift()),m("practice",[...q,...$],b,L,!1)}else if(_==="review"){const k=l(d.review_ids),q=["ar2ru","ru2ar","listen"],$=Ae(k).map((N,I)=>He(q[I%3],N,e.allWords));m("review",$,b,L,!0)}else{const k=l(d.new_ids),q=Ae(k).map($=>He("ru2ar",$,e.allWords));m("final",q,b,L,!1)}},c=async f=>{e.extraMode?d.steps[f]=!0:d=await Ga(f)},u=(f,_,b)=>{const L=Math.round((f-1)/Math.max(1,_)*100);return`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="${t(p("modal_close"))}">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${L}%"></i></div>
          <span class="small muted" style="font-weight:700">${f}/${_} · ${t(b)}</span>
        </div>
      `},p=f=>A(j.prefs.lang,f),o=f=>p(f==="intro"?"srs_step_intro":f==="speak"?"srs_step_speak":f==="practice"?"srs_step_practice":f==="review"?"srs_step_review":"srs_step_final"),h=(f,_,b)=>{let L=0;const k=()=>{const q=l(d.new_ids);if(L>=q.length){c(f).then(r);return}const $=q[L];this.clearClip(),s.innerHTML=`
          <div class="card srs-modal">
            ${u(_,b,o(f))}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${t(p(f==="intro"?"quiz_new_word":"quiz_pron_word"))} ${L+1} / ${q.length}
            </div>

            <div class="ar srs-big-word">${t(ne($.ar_vocalized,e.harakatMode))}</div>
            ${$.transcription?`<div class="small muted" style="text-align:center">[${t(Ft($.transcription,j.prefs.lang))}]</div>`:""}
            <div class="srs-word-ru">${t($.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="${t(p("les_listen"))}">
                ${oe}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${$.root?`<span class="small muted">${t(p("srs_root"))}: <b class="ar" style="font-size:18px">${t($.root)}</b></span>`:""}
              ${$.plural_ar?`<span class="small muted">${t(p("srs_plural"))}: <b class="ar" style="font-size:18px">${t(ne($.plural_ar,e.harakatMode))}</b></span>`:""}
            </div>

            ${f==="speak"?`
              <div class="speak-box" style="margin-bottom:14px">
                <p class="small muted" style="margin:0 0 10px">
                  ${t(p("quiz_speak_hint"))}
                </p>
                <button type="button" class="btn outline sm" id="srs-rec-btn">${t(p("quiz_rec_self"))}</button>
                <div id="srs-rec-slot" style="margin-top:10px"></div>
              </div>
            `:""}

            <div class="list-stack" style="margin-top:14px">
              <button type="button" class="btn" id="srs-card-next" style="width:100%">
                ${t(L+1<q.length?p("quiz_next"):p(f==="intro"?"quiz_to_speak":"quiz_to_practice"))}
              </button>
              ${f==="intro"&&!e.extraMode&&q.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       ${t(p("quiz_know_already"))}
                     </button>`:""}
            </div>
          </div>
        `,s.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),s.querySelector("#srs-say-word")?.addEventListener("click",()=>{ee.speakArabic($.ar_vocalized,"m",$.audio_url)}),f==="intro"&&ee.speakArabic($.ar_vocalized,"m",$.audio_url);const N=s.querySelector("#srs-rec-btn");N?.addEventListener("click",async()=>{if(this.recorder.isRecording){N.disabled=!0,N.textContent=p("quiz_rec_processing");try{this.clip=await this.recorder.stop();const I=s.querySelector("#srs-rec-slot");I&&this.clip&&(I.innerHTML=`<audio controls autoplay src="${t(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}N.disabled=!1,N.textContent=p("quiz_rec_again");return}try{ee.stop(),await this.recorder.start(),N.textContent=p("quiz_rec_stop")}catch{N.textContent=p("quiz_rec_no_mic")}}),s.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{Lt([$.id]),await Va($.id),d.new_ids=d.new_ids.filter(I=>I!==$.id),k()}),s.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),L++,k()})};k()},m=(f,_,b,L,k)=>{this.mountQuizLoop({backdrop:s,questions:_,harakatMode:e.harakatMode,headerHtml:q=>u(b,L,`${o(f)} (${q+1}/${_.length})`),askSelfRating:k,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(q,$)=>{s.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${t(p("quiz_saving"))}</p></div>`;const N=q.size,I=[...q.values()].filter(Boolean).length;if(f==="review"){const R=[...q.entries()].map(([B,V])=>({id:B,ok:V,r:V?$.get(B)??2:0}));await St(R)}else if(f==="final"){n=N>0?Math.round(I/N*100):100;const R=[...q.entries()].map(([B,V])=>({id:B,ok:V,new:!0}));await St(R)}await c(f),r()}})},g=async()=>{s.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${t(p("srs_finishing_day"))}</p></div>`,Lt([...d.new_ids,...d.review_ids]);let f=e.currentStreak;!e.extraMode&&!d.completed_at&&(d=await Ka(n??100),f=Math.max(1,e.currentStreak||1));const _=l(d.new_ids);s.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${t(e.extraMode?p("quiz_extra_done_title"):p("quiz_norm_done_title"))}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`${_.length}`:`${_.length} / ${d.review_ids.length}${d.accuracy!=null?` · ${d.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${f} ${t(p("home_unit_days"))}</span>
                   <span class="badge ok">+50 XP</span>
                 </div>`}

          ${_.length?`
            <h3 style="text-align:left;margin:20px 0 8px">${t(p("quiz_session_words"))}</h3>
            <div class="list-stack" style="text-align:left">
              ${_.map(b=>`
                <div class="admin-item-row" style="padding:10px 14px">
                  <div class="row">
                    <button type="button" class="icon-btn" data-done-say="${b.id}">${oe}</button>
                    <b>${t(b.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${t(ne(b.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?`<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">${t(p("srs_extra_3"))}</button>`:""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">${t(p("set_done"))}</button>
          </div>
        </div>
      `,s.querySelectorAll("[data-done-say]").forEach(b=>{b.addEventListener("click",()=>{const L=a.get(Number(b.dataset.doneSay));L&&ee.speakArabic(L.ar_vocalized,"m",L.audio_url)})}),s.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),s.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};r()}openWorkout(e){this.close();const s=this.createBackdrop(),a=["ar2ru","ru2ar","listen"],d=e.allWords.length>=4?e.allWords:e.targetWords,n=Ae(e.targetWords).map((l,r)=>He(a[r%3],l,d));this.mountQuizLoop({backdrop:s,questions:n,harakatMode:e.harakatMode,headerHtml:l=>{const r=Math.round(l/Math.max(1,n.length)*100);return`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="${t(A(j.prefs.lang,"modal_close"))}">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${r}%"></i></div>
            <span class="small muted" style="font-weight:700">${l+1}/${n.length} · ${t(e.title)}</span>
          </div>
        `},askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(l,r)=>{const c=l.size,u=[...l.values()].filter(Boolean).length,p=c>0?Math.round(u/c*100):100,o=[...l.entries()].filter(([,m])=>m).map(([m])=>m);Lt(o.length>0?o:[...l.keys()]);const h=m=>A(j.prefs.lang,m);if(e.studentSignedIn){s.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${t(h("quiz_saving"))}</p></div>`;const m=[...l.entries()].map(([g,f])=>({id:g,ok:f,r:f?r.get(g)??2:0}));await St(m),e.isOfficialDailyTraining&&await Qa(c,p)}s.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${t(e.title)} — ${t(h("quiz_done"))}</h2>
            <p class="muted" style="margin:0">${t(h("quiz_correct_of"))}: <b>${u}</b> / <b>${c}</b> · ${t(h("quiz_accuracy"))} <b>${p}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 XP</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">${t(h("set_done"))}</button>
          </div>
        `,s.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let s=0,a=null;const d=new Map,n=new Map,l=()=>{if(s>=e.questions.length){e.onComplete(d,n);return}const r=o=>A(j.prefs.lang,o),c=e.questions[s],u=a!==null,p=u&&a===c.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(s)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${t(c.kind==="listen"?r("quiz_listen_pick"):c.kind==="ar2ru"?r("quiz_pick_tr"):r("quiz_how_ar"))}
          </div>

          ${c.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${oe}</button>
                 </div>`:c.kind==="ar2ru"?`<div class="ar srs-big-word">${t(ne(c.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${oe} ${t(r("les_listen"))}</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${t(c.word.ru)}</div>`}

          <div class="options-grid">
            ${c.options.map((o,h)=>{let m="opt-btn";u&&(h===c.correctIdx?m+=" correct":h===a&&(m+=" wrong"));const g=/[\u0600-\u06FF]/.test(o),f=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(o);let _=t(o);if(g&&!f)_=`<span class="ar" dir="rtl" style="font-size:24px">${t(ne(o,e.harakatMode))}</span>`;else if(g){const b=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g,L=ne(o,e.harakatMode);let k="",q=0;for(const $ of L.matchAll(b)){const N=$.index??0;N>q&&(k+=t(L.slice(q,N))),k+=`<span class="ar-inline" dir="rtl">${t($[0])}</span>`,q=N+$[0].length}q<L.length&&(k+=t(L.slice(q))),_=k}return`
                  <button type="button" class="${m}" data-srs-opt="${h}" ${u?"disabled":""}>
                    ${_}
                  </button>
                `}).join("")}
          </div>

          ${u?e.askSelfRating&&p?`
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
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{ee.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url)}),!u&&c.kind==="listen"&&ee.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(o=>{o.addEventListener("click",()=>{a=Number(o.dataset.srsOpt);const h=a===c.correctIdx;d.has(c.word.id)?h||d.set(c.word.id,!1):d.set(c.word.id,h),ee.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),l()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(o=>{o.addEventListener("click",()=>{n.set(c.word.id,Number(o.dataset.srsRate)),a=null,s++,l()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{a=null,s++,l()})};l()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),ee.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const Ue=new Xa,me=75,Ya=.7,Ks="arabic_room_local_practiced_words_v1",Qs="arabic_room_local_passed_exams_v1",Js="ar_placement_level_num";function Gt(){try{const i=localStorage.getItem(Ks);return i?new Set(JSON.parse(i).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function Lt(i){try{const e=Gt();for(const s of i)typeof s=="number"&&s>0&&e.add(s);localStorage.setItem(Ks,JSON.stringify([...e]))}catch{}}function Xs(){try{const i=localStorage.getItem(Qs);return i?new Set(JSON.parse(i).filter(Boolean)):new Set}catch{return new Set}}function Za(i){if(i)try{const e=Xs();e.add(i),localStorage.setItem(Qs,JSON.stringify([...e]))}catch{}}function ei(){try{const i=localStorage.getItem(Js);if(i===null||i==="")return null;const e=Number(i);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function hs(i){try{localStorage.setItem(Js,String(i))}catch{}}async function Qe(i,e,s){const a=s?.role==="admin"||s?.role==="teacher",d=Bt(),n=new Map;for(const[x,S]of Object.entries(d)){const O=Number(x);Number.isFinite(O)&&n.set(O,{bestScore:S.best_score??0,golden:!!S.golden})}const l=Gt(),r=Xs();let c={exams:[],lp:[],wp:[],att:[]};const u=`prog_snap:${e||"anon"}`;if(ae())try{const[x,S,O,X]=await Promise.all([w.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?w.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?w.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?w.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);c={exams:x.data??[],lp:S.data??[],wp:O.data??[],att:X.data??[]},Ye(u,c)}catch{c=await _e(u)??c}else c=await _e(u)??c;const p={data:c.exams};for(const x of c.lp){const S=n.get(x.lesson_id);n.set(x.lesson_id,{bestScore:Math.max(S?.bestScore??0,x.best_score??0),golden:!!(S?.golden||x.golden)})}for(const x of c.wp)(x.stage>0||x.known)&&l.add(x.word_id);for(const x of c.att)x.passed&&r.add(x.exam_id);const o=new Map,h=new Map,m=new Map,g=new Map,f=new Set,_=new Set,b=new Set,L=new Set,k=new Set(l);if(!i)return{bypassLocks:a,levels:o,modules:h,chapters:m,lessons:g,unlockedLevelIds:f,unlockedModuleIds:_,unlockedChapterIds:b,unlockedLessonIds:L,unlockedWordIds:k,practicedWordIds:l,passedExamIds:r,isExamUnlocked:()=>({unlocked:!0,reason:null})};const q=j.prefs.lang,$=x=>A(q,x);let N=p.data??[];if(q!=="ru"&&N.length>0){const{data:x}=await w.from("translations").select("entity_id, text").eq("entity_type","exam").eq("field","title").eq("lang",q).eq("status","published").in("entity_id",N.map(S=>S.id));if(x?.length){const S=new Map;for(const O of x)O.text&&S.set(O.entity_id,O.text);N=N.map(O=>({...O,title:S.get(O.id)??O.title}))}}const I=new Map,R=new Map,B=new Map;for(const x of N)x.scope==="chapter"&&x.chapter_id!==null&&!I.has(x.chapter_id)?I.set(x.chapter_id,x):x.scope==="module"&&x.module_id!==null&&!R.has(x.module_id)?R.set(x.module_id,x):x.scope==="level"&&x.level_id!==null&&!B.has(x.level_id)&&B.set(x.level_id,x);const V=new Map;for(const x of i.lessonWordLinks){const S=V.get(x.lesson_id)??[];S.push(x.word_id),V.set(x.lesson_id,S)}let z=null;if(s?.current_level_id){const x=i.levels.find(S=>S.id===s.current_level_id);x&&(z=x.number)}if(z===null){const x=ei();x!==null&&(z=x)}const F=[...i.levels];for(let x=0;x<F.length;x++){const S=F[x],O=z!==null&&S.number<z;let X=a||x===0||z!==null&&S.number<=z,re=null;if(!X&&x>0){const Y=F[x-1];o.get(Y.id)?.completed?X=!0:re=$("gate_open_after").replace("{name}",Y.title)}const J=i.modules.filter(Y=>Y.level_id===S.id);let T=0;for(let Y=0;Y<J.length;Y++){const te=J[Y];let ie=a||O,P=null;if(!ie)if(!X)ie=!1,P=re;else if(Y===0)ie=!0;else{const K=J[Y-1],se=h.get(K.id);se?.completed?ie=!0:se&&!se.chaptersOk?P=$("gate_open_after").replace("{name}",`${K.title} (${se.chaptersCompleted}/${se.chaptersTotal})`):P=$("gate_open_after").replace("{name}",K.title)}const $e=i.chapters.filter(K=>K.module_id===te.id);let he=0;for(let K=0;K<$e.length;K++){const se=$e[K];let le=a||O,fe=null;if(!le)if(!ie)le=!1,fe=P;else if(K===0)le=!0;else{const ge=$e[K-1],de=m.get(ge.id);if(de?.completed)le=!0;else if(de){const Le=[];de.lessonsOk||Le.push(`${$("gate_ch_lessons")} ≥ ${me}% (${de.lessonsPassed}/${de.lessonsTotal})`),de.wordsOk||Le.push(`${$("gate_ch_words")} 70% (${de.wordsPracticed}/${de.wordsRequired})`),!de.examPassed&&de.chapterExamId&&Le.push(`${$("gate_ch_exam")} ≥ 80%`),fe=`${ge.title}: ${Le.join(" · ")}.`}}const we=i.lessons.filter(ge=>ge.chapter_id===se.id);let be=0;const Fe=new Set;for(let ge=0;ge<we.length;ge++){const de=we[ge],Le=V.get(de.id)??[];for(const Me of Le)Fe.add(Me);const Yt=n.get(de.id),Zt=Yt?.bestScore??0,ua=!!Yt?.golden,es=O||Zt>=me;es&&be++;let Ee=a||O,wt=null;if(!Ee)if(!le)Ee=!1,wt=fe;else if(ge===0)Ee=!0;else{const Me=we[ge-1];g.get(Me.id)?.passed?Ee=!0:wt=$("gate_pass_lesson").replace("{name}",Me.title).replace("{pct}",String(me))}if(Ee){L.add(de.id);for(const Me of Le)k.add(Me)}g.set(de.id,{lessonId:de.id,chapterId:se.id,unlocked:Ee,lockReason:Ee?null:wt,passed:es,golden:ua,bestScore:Zt})}const ce=[...Fe],Kt=ce.filter(ge=>!l.has(ge)),Se=ce.length,ft=O?Se:Se-Kt.length,Qt=Math.ceil(Se*Ya),da=Se>0?Math.round(ft/Se*100):100,bt=O||Se===0||ft>=Qt,yt=we.length,_t=O||yt===0||be>=yt,et=I.get(se.id)??null,ca=_t&&bt,Jt=O||!et||r.has(et.id),Xt=_t&&bt&&Jt;le&&b.add(se.id),Xt&&he++,m.set(se.id,{chapterId:se.id,moduleId:te.id,unlocked:le,lockReason:le?null:fe,lessonsPassed:be,lessonsTotal:yt,lessonsOk:_t,wordIds:ce,unpracticedWordIds:Kt,wordsPracticed:ft,wordsRequired:Qt,wordsTotal:Se,wordsPct:da,wordsOk:bt,chapterExamId:et?.id??null,chapterExamTitle:et?.title??null,examReady:ca,examPassed:Jt,completed:Xt})}const ve=$e.length,Te=O||ve>0&&he>=ve,Ce=R.get(te.id)??null,Ze=Te,C=O||!Ce||r.has(Ce.id),W=Te&&C;ie&&_.add(te.id),W&&T++,h.set(te.id,{moduleId:te.id,levelId:S.id,unlocked:ie,lockReason:ie?null:P,chaptersCompleted:he,chaptersTotal:ve,chaptersOk:Te,moduleExamId:Ce?.id??null,moduleExamTitle:Ce?.title??null,examReady:Ze,examPassed:C,completed:W})}const M=J.length,G=O||M>0&&T>=M,E=B.get(S.id)??null,D=G,U=O||!E||r.has(E.id),H=G&&U;X&&f.add(S.id),o.set(S.id,{levelId:S.id,levelNumber:S.number,unlocked:X,lockReason:X?null:re,modulesCompleted:T,modulesTotal:M,modulesOk:G,levelExamId:E?.id??null,levelExamTitle:E?.title??null,examReady:D,examPassed:U,completed:H})}return{bypassLocks:a,levels:o,modules:h,chapters:m,lessons:g,unlockedLevelIds:f,unlockedModuleIds:_,unlockedChapterIds:b,unlockedLessonIds:L,unlockedWordIds:k,practicedWordIds:l,passedExamIds:r,isExamUnlocked:x=>{if(a||x.scope==="placement"||x.scope==="group_custom")return{unlocked:!0,reason:null};if(r.has(x.id))return{unlocked:!0,reason:null};if(x.scope==="chapter"&&x.chapter_id!==null){const S=m.get(x.chapter_id);if(!S)return{unlocked:!0,reason:null};if(!S.unlocked)return{unlocked:!1,reason:$("gate_reach_ch")};if(!S.lessonsOk||!S.wordsOk){const O=[];return S.lessonsOk||O.push(`${$("gate_ch_lessons")} ≥ ${me}% (${S.lessonsPassed}/${S.lessonsTotal})`),S.wordsOk||O.push(`${$("gate_ch_words")} 70% (${S.wordsPracticed}/${S.wordsRequired})`),{unlocked:!1,reason:O.join(" · ")}}return{unlocked:!0,reason:null}}if(x.scope==="module"&&x.module_id!==null){const S=h.get(x.module_id);return S?S.unlocked?S.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`${$("gate_ch_lessons")} (${S.chaptersCompleted}/${S.chaptersTotal})`}:{unlocked:!1,reason:$("gate_reach_mod")}:{unlocked:!0,reason:null}}if(x.scope==="level"&&x.level_id!==null){const S=o.get(x.level_id);return S?!S.unlocked||!S.modulesOk?{unlocked:!1,reason:$("gate_complete_mods").replace("{done}",String(S.modulesCompleted)).replace("{tot}",String(S.modulesTotal))}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function gs(i){const e=[...new Set([...i.targetWordIds,...i.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:s}=await w.from("words").select("*").in("id",e).eq("status","published"),a=s??[];if(a.length===0)return;const d=new Map(a.map(l=>[l.id,l])),n=i.targetWordIds.map(l=>d.get(l)).filter(l=>!!l).slice(0,14);n.length!==0&&Ue.openWorkout({title:i.title,targetWords:n,allWords:a.length>=4?a:n,harakatMode:i.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:i.studentSignedIn,onFinished:i.onFinished})}const Pe={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",grammar:"📘 Грамматика (выбор и пропуски)",translate:"🌍 Перевод предложений (русский → арабский)",ar2ru:"📖 Словарь (арабский → русский и пары)",reading:"📄 Чтение и понимание текста",listen_pick:"🎧 Аудирование (Уровни 0–2)",build_sentence:"🧱 Сборка предложений (Уровни 0–2)",ru2ar:"🌍 Перевод (русский → арабский)",cards:"🧩 Интерактивный тест по уроку (микс)"},ti=["written","mix","grammar","translate","ar2ru","reading","listen_pick","build_sentence"];function it(i){return i==="male"?"Мужская группа":i==="female"?"Женская группа":"Общая группа"}async function Ys(i,e){let s=w.from("groups").select("*").order("created_at",{ascending:!1});e||(s=s.eq("teacher_id",i));const{data:a,error:d}=await s;if(d)throw d;return a??[]}async function si(i){const{data:e,error:s}=await w.from("groups").insert({teacher_id:i.teacherId,name:i.name.trim(),section:i.section,current_level_id:i.currentLevelId}).select("*").single();if(s)throw s;return e}async function vs(i,e){const{error:s}=await w.from("groups").update(e).eq("id",i);if(s)throw s;e.name&&await w.from("chat_rooms").update({title:e.name.trim()}).eq("group_id",i)}async function ai(i){const{error:e}=await w.from("groups").delete().eq("id",i);if(e)throw e}async function ii(i){const{data:e,error:s}=await w.rpc("regenerate_group_invite_code",{p_group_id:i});if(s)throw s;return String(e||"")}async function ni(i,e){const{error:s}=await w.from("group_members").delete().eq("group_id",i).eq("student_id",e);if(s)throw s}async function Zs(i,e){const{error:s}=await w.rpc("teacher_set_student_level",{p_student_id:i,p_level_id:e});if(s)throw s}async function li(i,e){const{data:s,error:a}=await w.rpc("teacher_set_group_students_level",{p_group_id:i,p_level_id:e});if(a)throw a;return Number(s??0)}async function ri(i,e){const{data:s,error:a}=await w.rpc("teacher_rename_student",{p_student_id:i,p_full_name:e});if(a)throw a;return String(s??e)}async function oi(i,e,s){const{error:a}=await w.rpc("teacher_transfer_student_group",{p_student_id:i,p_from_group_id:e,p_to_group_id:s});if(a)throw a}async function Mt(i){const{data:e,error:s}=await w.rpc("get_group_gradebook",{p_group_id:i});if(s)throw s;return Array.isArray(e)?e:[]}async function di(i){const{data:e,error:s}=await w.from("assignments").select("*").eq("group_id",i).order("created_at",{ascending:!1});if(s)throw s;return e??[]}async function ci(i){const{data:e,error:s}=await w.rpc("create_group_assignment",{p_group_id:i.groupId,p_lesson_id:i.lessonId,p_title:i.title,p_type:i.type,p_question_count:i.questionCount,p_instructions:i.instructions||null,p_due_date:i.dueDate||null,p_ref_body:i.refBody||null,p_notify:i.notify,p_lesson_ids:i.lessonIds&&i.lessonIds.length>0?i.lessonIds:null});if(s)throw s;return e}async function ui(i){const{error:e}=await w.from("assignments").delete().eq("id",i);if(e)throw e}async function pi(i){const[e,s]=await Promise.all([w.from("submissions").select("*, profiles(full_name)").eq("assignment_id",i).order("submitted_at",{ascending:!1}),w.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",i).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(s.error)throw s.error;return{quiz:e.data??[],written:s.data??[]}}async function mi(i){const{data:e,error:s}=await w.rpc("review_written_homework",{p_submission_id:i.submissionId,p_status:i.status,p_comment:i.comment});if(s)throw s;return e}async function hi(i,e){const{error:s}=await w.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",i);if(s)throw s}async function ea(i){if(!i.length)return[];const e=[];for(const s of i){const{data:a}=await w.storage.from("homework").createSignedUrl(s,3600);if(a?.signedUrl){const d=s.split("/");e.push({path:s,url:a.signedUrl,name:d[d.length-1]||"Файл"})}}return e}async function Rt(i){const{data:e,error:s}=await w.rpc("send_teacher_message",{p_title:i.title,p_body:i.body,p_audience:i.audience,p_audience_ref:i.audienceRef,p_assignment_id:null});if(s)throw s;return(async()=>{try{let a=[];if(i.audience==="student"&&i.audienceRef)a=[i.audienceRef];else if(i.audience==="group"&&i.audienceRef){const{data:d}=await w.from("group_members").select("student_id").eq("group_id",i.audienceRef);a=(d??[]).map(n=>n.student_id)}a.length>0&&await w.functions.invoke("send-push",{body:{student_ids:a,title:i.title,body:i.body,data:{target:"notifications",audience:i.audience}}})}catch{}})(),Number(e??0)}async function gi(i){const{data:e,error:s}=await w.from("messages").select("*").eq("sender_id",i).order("created_at",{ascending:!1}).limit(25);if(s)throw s;return e??[]}async function vi(i){const{data:e,error:s}=await w.from("group_members").select("group_id, groups(*)").eq("student_id",i);if(s)throw s;const a=[];for(const m of e??[])m.groups&&!m.groups.archived_at&&a.push(m.groups);if(!a.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const d=a.map(m=>m.id),[n,l,r,c]=await Promise.all([w.from("assignments").select("*").in("group_id",d).order("created_at",{ascending:!1}),w.from("submissions").select("*").eq("student_id",i),w.from("written_subs").select("*").eq("student_id",i),w.from("assignment_refs").select("assignment_id, body")]),u=n.data??[],p={};for(const m of l.data??[])p[m.assignment_id]=m;const o={};for(const m of r.data??[])o[m.assignment_id]=m;const h={};for(const m of c.data??[])m.body&&(h[m.assignment_id]=m.body);return{groups:a,assignments:u,quizSubs:p,writtenSubs:o,refs:h}}async function fi(i){const{error:e}=await w.rpc("leave_group",{p_group_id:i});if(e)throw e}async function bi(i){const{data:e,error:s}=await w.rpc("get_homework_questions",{p_assignment_id:i});if(s)throw s;return e??[]}async function yi(i,e,s){const{data:a,error:d}=await w.rpc("submit_homework_quiz",{p_assignment_id:i,p_score:Math.round(e),p_answers:s??[]});if(d)throw d;return a}async function _i(i,e,s){const a=Array.from(s).slice(0,10),d=[];for(let n=0;n<a.length;n++){const l=a[n],r=l.name.replace(/[^a-zA-Z0-9._-]/g,"_"),c=`${i}/${e}/${Date.now()}_${n+1}_${r}`,{error:u}=await w.storage.from("homework").upload(c,l,{upsert:!0,contentType:l.type||"image/jpeg"});if(u)throw u;d.push(c)}return d}async function wi(i){const{data:e,error:s}=await w.rpc("submit_written_homework",{p_assignment_id:i.assignmentId,p_note:i.note,p_files:i.files});if(s)throw s;return e}async function $i(i){const{data:e,error:s}=await w.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",i).order("message_id",{ascending:!1}).limit(30);if(s)throw s;const a=[];for(const d of e??[])d.messages&&a.push({message_id:d.message_id,read_at:d.read_at,title:d.messages.title,body:d.messages.body,audience_label:d.messages.audience_label,assignment_id:d.messages.assignment_id,created_at:d.messages.created_at});return a.sort((d,n)=>d.created_at<n.created_at?1:-1),a}async function Et(i){await w.rpc("mark_message_read",{p_message_id:i})}async function xi(){await w.rpc("mark_all_messages_read")}async function ki(i){const{error:e}=await w.rpc("delete_my_notification",{p_message_id:i});if(e)throw e}async function Si(){const{error:i}=await w.rpc("clear_my_notifications");if(i)throw i}const Nt=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function ke(i){const{data:e}=await w.from("lessons").select("content_version").eq("id",i).maybeSingle();e&&await w.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",i)}async function fs(i){const e=String(i.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),s=`human/${i.targetKind}/${e}.${i.ext}`,a=await w.storage.from("audio").upload(s,i.fileOrBlob,{contentType:i.contentType,upsert:!0});if(a.error)throw a.error;const d=`${w.storage.from("audio").getPublicUrl(s).data.publicUrl}?v=${Date.now()}`;if(i.targetKind==="w"){const{error:n}=await w.from("words").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="we"){const{error:n}=await w.from("word_examples").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="l"){const{error:n}=await w.from("dialog_lines").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="ex"){const{error:n}=await w.from("exercises").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="source"){const{error:n}=await w.from("islamic_sources").update({audio_url:d}).eq("id",String(i.targetId));if(n)throw n}else if(i.targetKind==="alpha"&&i.lessonId&&i.alphaKey){const{data:n,error:l}=await w.from("lesson_sections").select("id, config").eq("lesson_id",i.lessonId).eq("kind","alphabet").maybeSingle();if(l)throw l;if(n){const r=n.config||{},c={...r.audio_map||{},[i.alphaKey]:d},{error:u}=await w.from("lesson_sections").update({config:{...r,audio_map:c}}).eq("id",n.id);if(u)throw u}}return i.lessonId&&await ke(i.lessonId),d}async function Ot(i){const{data:e,error:s}=await w.functions.invoke("tts",{body:i});if(s)throw new Error(s.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function bs(){const[i,e,s,a,d]=await Promise.all([w.from("levels").select("*").order("sort").order("number"),w.from("modules").select("*").order("sort").order("number"),w.from("chapters").select("*").order("sort").order("number"),w.from("lessons").select("*").order("sort").order("number"),w.from("characters").select("*").order("id")]);if(i.error)throw i.error;return{levels:i.data??[],modules:e.data??[],chapters:s.data??[],lessons:a.data??[],characters:d.data??[]}}async function Li(){const[i,e]=await Promise.all([w.from("islamic_sources").select("*").order("created_at",{ascending:!1}),w.from("content_source_links").select("*").order("id",{ascending:!1})]);if(i.error)throw i.error;return{sources:i.data??[],links:e.data??[]}}async function Ei(){const[i,e]=await Promise.all([w.from("languages").select("*").order("sort"),w.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(i.error)throw i.error;return{languages:i.data??[],translations:e.data??[]}}async function qi(){const[i,e,s,a,d,n,l,r]=await Promise.all([w.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),w.from("levels").select("id",{count:"exact",head:!0}),w.from("modules").select("id",{count:"exact",head:!0}),w.from("chapters").select("id",{count:"exact",head:!0}),w.from("lessons").select("id",{count:"exact",head:!0}),w.from("words").select("id",{count:"exact",head:!0}),w.from("exercises").select("id",{count:"exact",head:!0}),w.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:i.data??[],counts:{levels:e.count??0,modules:s.count??0,chapters:a.count??0,lessons:d.count??0,words:n.count??0,exercises:l.count??0,verifiedSources:r.count??0}}}async function Ai(i,e){const{error:s}=await w.from("profiles").update({role:e}).eq("id",i);if(s)throw s}const Ii=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat"]),Ti=new Set(["listening","speaking","reading","writing","grammar_vocab"]),Ci=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function Mi(i){const e=i.replace(/\r\n/g,`
`).split(`
`).map(l=>l.trim()).filter(l=>l.length>0);if(e.length<2)return[];const s=e[0],a=s.split(";").length>s.split(",").length?";":",",d=l=>{const r=[];let c="",u=!1;for(let p=0;p<l.length;p++){const o=l[p];o==='"'?u&&l[p+1]==='"'?(c+='"',p++):u=!u:o===a&&!u?(r.push(c.trim()),c=""):c+=o}return r.push(c.trim()),r},n=d(s).map(l=>l.replace(/^\uFEFF/,"").trim());return e.slice(1).map(l=>{const r=d(l),c={};return n.forEach((u,p)=>{u&&(c[u]=r[p]??"")}),c})}function Ri(i,e,s){let a=[];if(e==="json"){const l=JSON.parse(s);if(!Array.isArray(l))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");a=l}else if(a=Mi(s),!a.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const d=a.map((l,r)=>{const c=[],u=r+1;if(i==="words"){const f=String(l.ar_vocalized??l.ar??"").trim(),_=String(l.ru??"").trim(),b=String(l.part_of_speech??"").trim()||null,L=String(l.gender??"").trim()||null;return f?/[\u0600-\u06FF]/.test(f)||c.push("Поле ar_vocalized не содержит арабских букв"):c.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),_||c.push("Отсутствует русский перевод (ru)"),b&&!Ci.has(b)&&c.push(`Недопустимая часть речи: ${b}`),L&&L!=="m"&&L!=="f"&&c.push("Пол (gender) должен быть m, f или пустым"),{rowNum:u,valid:c.length===0,errors:c,summaryAr:f||"—",summaryRu:_||"—",normalized:{ar_vocalized:f,ru:_,transcription:String(l.transcription??"").trim()||null,part_of_speech:b,gender:L,plural_ar:String(l.plural_ar??"").trim()||null,root:String(l.root??"").trim()||null,grammar_notes:String(l.grammar_notes??"").trim()||null,tts_hint:String(l.tts_hint??"").trim()||null,status:l.status==="published"||l.status==="reviewed"?l.status:"published"}}}if(i==="dialog_lines"){const f=String(l.ar_vocalized??l.ar??"").trim(),_=String(l.ru??"").trim(),b=String(l.speaker_slot??"a").trim(),L=String(l.voice??"m").trim();return f||c.push("Отсутствует арабская реплика (ar_vocalized)"),_||c.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(b)||c.push("speaker_slot должен быть a, b, c или narrator"),L!=="m"&&L!=="f"&&c.push("voice должен быть m или f"),{rowNum:u,valid:c.length===0,errors:c,summaryAr:f||"—",summaryRu:_||"—",normalized:{speaker_slot:b,speaker_name_ar:String(l.speaker_name_ar??"").trim()||null,voice:L,ar_vocalized:f,ru:_,tts_hint:String(l.tts_hint??"").trim()||null,sort:Number(l.sort??u)}}}const p=String(l.type??"").trim(),o=String(l.skill??"grammar_vocab").trim(),h=String(l.prompt_ru??"").trim(),m=String(l.prompt_ar??"").trim()||null;let g={};if(Ii.has(p)||c.push(`Неизвестный тип упражнения: "${p}"`),Ti.has(o)||c.push(`Неизвестный навык (skill): "${o}"`),h||c.push("Отсутствует формулировка задания (prompt_ru)"),typeof l.payload=="object"&&l.payload!==null)g=l.payload;else if(typeof l.payload=="string"&&l.payload.trim())try{g=JSON.parse(l.payload)}catch{c.push("Поле payload содержит некорректный JSON")}else typeof l.options=="string"&&l.options.trim()&&(g={options:l.options.split("|").map(f=>f.trim()),correct:Number(l.correct??0)});return{rowNum:u,valid:c.length===0,errors:c,summaryAr:m||p,summaryRu:h||"—",normalized:{type:p,skill:o,prompt_ru:h,prompt_ar:m,payload:g,explanation:String(l.explanation??"").trim()||null,difficulty:Number(l.difficulty??1),status:"published",sort:Number(l.sort??u)}}}),n=d.filter(l=>l.valid).length;return{kind:i,total:d.length,validCount:n,errorCount:d.length-n,rows:d}}async function Ni(i,e,s){if(s.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const a=s.rows.map(l=>l.normalized);if(!a.length)return 0;if(s.kind==="words"){const{data:l,error:r}=await w.from("words").insert(a).select("id");if(r)throw r;const c=(l??[]).map((u,p)=>({lesson_id:i,word_id:u.id,is_new:!0,sort:p+1}));if(c.length){const{error:u}=await w.from("lesson_words").insert(c);if(u)throw u}return await ke(i),c.length}if(s.kind==="dialog_lines"){const l=a.map(c=>({...c,lesson_id:i,section_id:e})),{error:r}=await w.from("dialog_lines").insert(l);if(r)throw r;return await ke(i),l.length}const d=a.map(l=>({...l,lesson_id:i,section_id:e})),{error:n}=await w.from("exercises").insert(d);if(n)throw n;return await ke(i),d.length}function Ge(i){return i?i.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':i.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':i.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class Oi{recorder=new Ws;clip=null;timerHandle=null;elapsedSec=0;open(e,s){this.close();const a=document.createElement("div");a.className="studio-backdrop",a.id="arabic-room-audio-studio";let d=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",n="-12%",l=e.currentTtsHint??"",r="",c=!1;const u=()=>{a.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${t(e.label)}</b>
              ${Ge(e.currentAudioUrl)}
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
                      ${Nt.map(g=>`<option value="${t(g.id)}" ${g.id===d?"selected":""}>${t(g.label)}</option>`).join("")}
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
      `,a.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),a.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&ee.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const p=a.querySelector("#studio-tts-hint");p?.addEventListener("input",()=>{l=p.value}),a.querySelector("#ins-ana")?.addEventListener("click",()=>{l=(l?l+" ":"")+"{ph:ˈʔa.na|أَنَا}",u()}),a.querySelector("#ins-break")?.addEventListener("click",()=>{l=l+"{br:240}",u()}),a.querySelector("#ins-clear")?.addEventListener("click",()=>{l="",u()});const o=a.querySelector("#studio-voice-sel");o?.addEventListener("change",()=>{d=o.value}),a.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const g=Nt.find(f=>f.id===d);g&&ee.speakArabic("",g.gender,g.sampleUrl,!1)});const h=a.querySelector("#studio-rate-sel");h?.addEventListener("change",()=>{n=h.value}),a.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{r="Обработка и нормализация WAV…",u(),this.clip=await this.recorder.stop(),r="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(g){r=`Ошибка обработки записи: ${g.message}`}u();return}try{ee.stop(),await this.recorder.start(),this.elapsedSec=0,r="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,u()},1e3),u()}catch(g){r=`Не удалось получить доступ к микрофону: ${g.message}`,u()}}),a.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){c=!0,r="Загрузка живой записи WAV в Supabase Storage…",u();try{const g=await fs({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=g,r="✓ Живая запись диктора сохранена и подключена к уроку!",c=!1,u(),s(g)}catch(g){c=!1,r=`Ошибка сохранения: ${g.message}`,u()}}});const m=a.querySelector("#studio-file-input");m?.addEventListener("change",async()=>{const g=m.files?.[0];if(g){c=!0,r=`Загрузка файла «${g.name}» в Supabase Storage…`,u();try{const f=(g.name.split(".").pop()||"mp3").toLowerCase(),_=await fs({fileOrBlob:g,ext:f,contentType:g.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=_,r="✓ Аудиофайл успешно загружен и привязан к уроку!",c=!1,u(),s(_)}catch(f){c=!1,r=`Ошибка загрузки файла: ${f.message}`,u()}}}),a.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{c=!0,r="Генерация озвучки через облачный Azure Neural TTS…",u();try{const g=`${e.kind}:${e.id}`,f=await Ot({item:g,tts_hint:l,voice_override:d,rate:n});if(f.errors.length)throw new Error(f.errors.join("; "));const _=f.urls[g];_&&(e.currentAudioUrl=_,e.currentTtsHint=l||null,ee.speakArabic(e.arText,e.defaultGender||"m",_,!1),s(_)),c=!1,r="✓ Новая озвучка сгенерирована и воспроизводится!",u()}catch(g){c=!1,r=`Ошибка синтеза TTS: ${g.message}`,u()}})};document.body.appendChild(a),u()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const Ne=new Oi;class ji{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,s){const a=s.profile?.role;if(a!=="admin"&&a!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const d=a==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const n=await bs();if(!this.selectedLessonId&&n.lessons.length>0){const r=n.lessons.find(c=>c.lesson_type==="standard")||n.lessons[0];this.selectedLessonId=r.id}const l=async()=>{const r=await bs(),c=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",d],["sources","🕌 Исламские источники",d],["translations","🌍 Переводы",d],["import","📥 Массовый импорт (Dry-Run)",d],["stats","📊 Статистика и роли",d]];e.innerHTML=`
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
            ${c.filter(([,,p])=>p).map(([p,o])=>`<button type="button" class="ltab ${this.tab===p?"active":""}" data-admin-tab="${p}">${o}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>s.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>s.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>s.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(p=>{p.addEventListener("click",()=>{ee.stop(),this.tab=p.dataset.adminTab||"lesson_studio",this.flash=null,l()})});const u=e.querySelector("#admin-tab-slot");u&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(u,r,d,s,l):this.tab==="tree"?this.renderTreeTab(u,r,s,l):this.tab==="sources"?await this.renderSourcesTab(u,r.lessons,s.profile?.id||null,l):this.tab==="translations"?await this.renderTranslationsTab(u,l):this.tab==="import"?this.renderImportTab(u,r.lessons,s,l):this.tab==="stats"&&await this.renderStatsTab(u,s.profile?.id||"",r.levels,l))};await l()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${t(n.message)}</p></div>`}}async renderLessonStudioTab(e,s,a,d,n){if(!s.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const l=s.lessons.find(m=>m.id===this.selectedLessonId)||s.lessons[0];this.selectedLessonId=l.id,this.bundle=await Ht(l,!0);const r=this.bundle,u=r.sections.find(m=>m.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${s.lessons.map(m=>`<option value="${m.id}" ${m.id===l.id?"selected":""}>[${m.status.toUpperCase()}] #${m.id} · ${t(m.title)}</option>`).join("")}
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
            ${Nt.map(m=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${t(m.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${t(m.sampleUrl)}">${oe} Слушать</button>
              </div>
            `).join("")}
          </div>
        </details>
      </div>

      ${Object.keys(u).length>0?`
        <!-- Слоги и буквы Уровня 0 -->
        <section class="card" style="margin-bottom:16px">
          <h3 style="margin:0 0 8px">✍️ Буквы и краткие слоги Уровня 0 (нажмите 🎙, чтобы записать живым голосом устаза)</h3>
          <div class="row" style="gap:8px">
            ${Object.entries(u).map(([m,g])=>`
              <div class="row" style="gap:6px;padding:6px 10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <button type="button" class="icon-btn" data-quick-play="${t(g)}" title="Слушать">${oe}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${t(m)}</span>
                ${g.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${t(m)}" data-alpha-url="${t(g)}">🎙</button>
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
          ${r.lines.map(m=>`
            <div class="admin-item-row">
              <div style="flex:1;min-width:260px">
                <div class="row" style="gap:8px;margin-bottom:4px">
                  <span class="badge">Реплика #${m.sort} · ${m.voice==="f"?"Жен.":"Муж."}</span>
                  ${Ge(m.audio_url)}
                  ${m.tts_hint?`<span class="badge" title="${t(m.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${t(m.ar_vocalized)}</div>
                <div class="small muted">${t(m.ru)}</div>
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-line="${m.id}" title="Слушать текущую запись">${oe}</button>
                <button type="button" class="btn gold sm" data-studio-line="${m.id}">🎙 Аудиостудия</button>
                ${a?`<button type="button" class="btn outline sm" data-del-line="${m.id}" title="Удалить реплику">✕</button>`:""}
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
                    ${r.sections.filter(m=>m.kind==="dialog"||m.kind==="text").map(m=>`<option value="${m.id}">${t(m.title)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${s.characters.map(m=>`<option value="${m.id}" data-gender="${m.gender}">${t(m.name_ru)} (${t(m.name_ar)})</option>`).join("")}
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
          ${r.words.map(m=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:8px;margin-bottom:2px">
                  ${m.part_of_speech?`<span class="badge">${t(Dt(m.part_of_speech))}</span>`:""}
                  ${m.root?`<span class="badge ar">${t(m.root)}</span>`:""}
                  ${Ge(m.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${t(m.ar_vocalized)}</span>
                  <span>— <b>${t(m.ru)}</b></span>
                  ${m.transcription?`<span class="small muted">[${t(m.transcription)}]</span>`:""}
                </div>
                ${m.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${m.examples.map(g=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${t(g.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${g.id}" data-we-ar="${t(g.ar_vocalized)}" data-we-url="${t(g.audio_url||"")}">🎙 пример</button>
                                </span>`).join("")}
                       </div>`:""}
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-word="${m.id}" title="Слушать слово">${oe}</button>
                <button type="button" class="btn gold sm" data-studio-word="${m.id}">🎙 Аудиостудия</button>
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
          ${r.exercises.map(m=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:6px;margin-bottom:2px">
                  <span class="badge">${t(m.type)} · ${t(m.skill)}</span>
                  ${m.audio_url?Ge(m.audio_url):""}
                </div>
                <div style="font-weight:700">${t(m.prompt_ru)}</div>
                ${m.prompt_ar?`<div class="ar" style="font-size:21px">${t(m.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${m.audio_url?`<button type="button" class="icon-btn" data-quick-play="${t(m.audio_url)}">${oe}</button>`:""}
                <button type="button" class="btn gold sm" data-studio-ex="${m.id}">🎙 Аудио</button>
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
    `;const p=e.querySelector("#adm-lesson-picker");p?.addEventListener("change",()=>{this.selectedLessonId=Number(p.value),n()});const o=e.querySelector("#adm-lesson-status");o?.addEventListener("change",async()=>{const m=o.value,{error:g}=await w.from("lessons").update({status:m}).eq("id",l.id);g?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${g.message}`:(this.flash=`Статус урока обновлён на «${m}».`,await d.onCurriculumChanged()),n()});const h=async m=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await n();try{const g=await Ot({lesson_id:l.id,force:m});this.flash=g.errors.length?`Озвучено: ${g.done}, ошибки: ${g.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${g.done}!`,await d.onCurriculumChanged()}catch(g){this.flash=`Ошибка пакетной озвучки: ${g.message}`}await n()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>h(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>h(!0)),e.querySelectorAll("[data-audition-url]").forEach(m=>{m.addEventListener("click",()=>{ee.speakArabic("","m",m.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(m=>{m.addEventListener("click",()=>{ee.speakArabic("","m",m.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(m=>{m.addEventListener("click",()=>{const g=m.dataset.openAlphaStudio||"",f=m.dataset.alphaUrl||null;Ne.open({kind:"alpha",id:`l${l.id}_${g}`,label:`Буква / слог «${g}»`,arText:g,currentAudioUrl:f,lessonId:l.id,alphaKey:g},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-play-line]").forEach(m=>{m.addEventListener("click",()=>{const g=r.lines.find(f=>f.id===Number(m.dataset.playLine));g&&ee.speakArabic(g.ar_vocalized,g.voice,g.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(m=>{m.addEventListener("click",()=>{const g=r.lines.find(f=>f.id===Number(m.dataset.studioLine));g&&Ne.open({kind:"l",id:g.id,label:`Реплика #${g.sort}`,arText:g.ar_vocalized,currentAudioUrl:g.audio_url,currentTtsHint:g.tts_hint,defaultGender:g.voice,lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-del-line]").forEach(m=>{m.addEventListener("click",async()=>{const g=Number(m.dataset.delLine);await w.from("dialog_lines").delete().eq("id",g),await ke(l.id),this.flash="Реплика удалена.",n()})}),e.querySelectorAll("[data-play-word]").forEach(m=>{m.addEventListener("click",()=>{const g=r.words.find(f=>f.id===Number(m.dataset.playWord));g&&ee.speakArabic(g.ar_vocalized,"m",g.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(m=>{m.addEventListener("click",()=>{const g=r.words.find(f=>f.id===Number(m.dataset.studioWord));g&&Ne.open({kind:"w",id:g.id,label:`Слово «${g.ru}»`,arText:g.ar_vocalized,currentAudioUrl:g.audio_url,currentTtsHint:g.tts_hint,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-we]").forEach(m=>{m.addEventListener("click",()=>{const g=Number(m.dataset.studioWe),f=m.dataset.weAr||"",_=m.dataset.weUrl||null;Ne.open({kind:"we",id:g,label:"Пример к слову",arText:f,currentAudioUrl:_,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-ex]").forEach(m=>{m.addEventListener("click",()=>{const g=r.exercises.find(_=>_.id===Number(m.dataset.studioEx));if(!g)return;const f=String(g.payload?.tts_text||g.prompt_ar||"");Ne.open({kind:"ex",id:g.id,label:`Упражнение #${g.sort}`,arText:f||g.prompt_ru,currentAudioUrl:g.audio_url,currentTtsHint:typeof g.payload?.tts_text=="string"?g.payload.tts_text:null,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async m=>{m.preventDefault();const g=new FormData(m.currentTarget),f=(r.lines[r.lines.length-1]?.sort??0)+1,{error:_}=await w.from("dialog_lines").insert({lesson_id:l.id,section_id:g.get("section_id")?Number(g.get("section_id")):null,character_id:g.get("character_id")?Number(g.get("character_id")):null,speaker_slot:String(g.get("speaker_slot")||"a"),voice:String(g.get("voice")||"m"),ar_vocalized:String(g.get("ar_vocalized")||"").trim(),ru:String(g.get("ru")||"").trim(),tts_hint:String(g.get("tts_hint")||"").trim()||null,sort:f});this.flash=_?`Ошибка: ${_.message}`:"✓ Реплика добавлена в урок!",_||await ke(l.id),n()}),e.querySelector("#form-add-word")?.addEventListener("submit",async m=>{m.preventDefault();const g=new FormData(m.currentTarget),{data:f,error:_}=await w.from("words").insert({ar_vocalized:String(g.get("ar_vocalized")||"").trim(),ru:String(g.get("ru")||"").trim(),transcription:String(g.get("transcription")||"").trim()||null,root:String(g.get("root")||"").trim()||null,plural_ar:String(g.get("plural_ar")||"").trim()||null,part_of_speech:String(g.get("part_of_speech")||"noun"),gender:String(g.get("gender")||"")||null,grammar_notes:String(g.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(_||!f){this.flash=`Ошибка сохранения слова: ${_?.message||""}`,n();return}await w.from("lesson_words").insert({lesson_id:l.id,word_id:f.id,is_new:!0,sort:r.words.length+1}),await ke(l.id),this.flash="✓ Слово добавлено в словарь урока!",n()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async m=>{m.preventDefault();const g=new FormData(m.currentTarget),f=String(g.get("options_pipe")||"").split("|").map(q=>q.trim()).filter(Boolean),_=String(g.get("type")||"ar2ru"),b=String(g.get("prompt_ar")||"").trim()||null,L={options:f,correct:0};_==="listen_pick"&&b&&(L.tts_text=b);const{error:k}=await w.from("exercises").insert({lesson_id:l.id,type:_,skill:String(g.get("skill")||"grammar_vocab"),prompt_ru:String(g.get("prompt_ru")||"").trim(),prompt_ar:_==="listen_pick"?null:b,payload:L,explanation:String(g.get("explanation")||"").trim()||null,status:"published",sort:r.exercises.length+1});this.flash=k?`Ошибка: ${k.message}`:"✓ Упражнение создано!",k||await ke(l.id),n()})}renderTreeTab(e,s,a,d){e.innerHTML=`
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
                  ${l.map(r=>{const c=s.chapters.filter(u=>u.module_id===r.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${t(r.title)} <span class="badge">${r.status}</span></div>
                          ${c.map(u=>{const p=s.lessons.filter(o=>o.chapter_id===u.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${t(u.title)}:</span>
                                  ${p.map(o=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${o.id}">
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
    `,e.querySelectorAll("[data-lv-status]").forEach(n=>{n.addEventListener("change",async()=>{const l=n.value,r=n.dataset.lvTitle||"Уровень";await w.from("levels").update({status:l}).eq("id",Number(n.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=l==="published"?`✓ «${r}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${r}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await a.onCurriculumChanged(),d()})}),e.querySelectorAll("[data-jump-lesson]").forEach(n=>{n.addEventListener("click",()=>{this.selectedLessonId=Number(n.dataset.jumpLesson),this.tab="lesson_studio",d()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),r=Number(l.get("number")||1),{error:c}=await w.from("modules").insert({level_id:Number(l.get("level_id")),number:r,title:String(l.get("title")||"").trim(),title_ar:String(l.get("title_ar")||"").trim()||null,status:String(l.get("status")||"draft"),sort:r});this.flash=c?`Ошибка: ${c.message}`:"✓ Модуль создан!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),r=Number(l.get("number")||1),{error:c}=await w.from("chapters").insert({module_id:Number(l.get("module_id")),number:r,title:String(l.get("title")||"").trim(),theme:String(l.get("theme")||"").trim()||null,status:String(l.get("status")||"draft"),sort:r});this.flash=c?`Ошибка: ${c.message}`:"✓ Глава создана!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),r=Number(l.get("number")||1),c=String(l.get("lesson_type")||"standard"),{data:u,error:p}=await w.from("lessons").insert({chapter_id:Number(l.get("chapter_id")),number:r,title:String(l.get("title")||"").trim(),title_ar:String(l.get("title_ar")||"").trim()||null,lesson_type:c,status:"draft",sort:r}).select("id").single();if(p||!u){this.flash=`Ошибка: ${p?.message||""}`,d();return}await w.from("lesson_sections").insert([{lesson_id:u.id,kind:c==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:u.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:u.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:u.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:u.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=u.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await a.onCurriculumChanged(),d()})}async renderSourcesTab(e,s,a,d){const{sources:n,links:l}=await Li();e.innerHTML=`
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
        ${n.map(r=>{const c=l.filter(p=>p.source_id===r.id).map(p=>s.find(o=>o.id===p.lesson_id)?.title||`Урок #${p.lesson_id}`),u=r.source_type==="quran"&&r.surah_number&&r.ayah_from?`${String(r.surah_number).padStart(3,"0")}${String(r.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${r.verification_status==="verified"?"ok":"warn"}">
                      ${r.verification_status==="verified"?"✓ Проверено редактором":r.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${t(r.source_type)}</span>
                    ${Ge(r.audio_url)}
                  </div>
                  <div class="row">
                    ${r.audio_url?`<button type="button" class="icon-btn" data-play-src="${t(r.audio_url)}">${oe}</button>`:""}
                    ${u?`<button type="button" class="btn outline sm" data-mirror-husary="${t(r.id)}" data-ayah-code="${u}">
                             🕌 Загрузить чтение аль-Хусари (${u})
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
    `,e.querySelectorAll("[data-play-src]").forEach(r=>{r.addEventListener("click",()=>{ee.speakArabic("","m",r.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.mirrorHusary||"",u=r.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${u}) в наш Supabase Storage…`,await d();try{const p=await Ot({quran_sources:[{source_id:c,ayah_code:u}]});this.flash=p.errors.length?`Ошибка загрузки: ${p.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${u}) сохранена в Supabase Storage!`}catch(p){this.flash=`Ошибка: ${p.message}`}await d()})}),e.querySelectorAll("[data-studio-src]").forEach(r=>{r.addEventListener("click",()=>{const c=n.find(u=>u.id===r.dataset.studioSrc);c&&Ne.open({kind:"source",id:c.id,label:c.title,arText:c.ar_text,currentAudioUrl:c.audio_url,disableAiTts:c.source_type==="quran"},()=>d())})}),e.querySelectorAll("[data-verify-form]").forEach(r=>{r.addEventListener("submit",async c=>{c.preventDefault();const u=r.dataset.verifyForm||"",p=new FormData(r),{error:o}=await w.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:a,reviewed_at:new Date().toISOString(),reviewer_notes:String(p.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",u);this.flash=o?`Ошибка верификации: ${o.message}`:"✓ Источник верифицирован и разрешён к публикации!",d()})}),e.querySelectorAll("[data-set-draft]").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.setDraft||"",{error:u}=await w.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",c);this.flash=u?`Ошибка: ${u.message}`:"Источник переведён в статус Draft.",d()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async r=>{r.preventDefault();const c=new FormData(r.currentTarget),p={source_type:String(c.get("source_type")||"quran"),title:String(c.get("title")||"").trim(),ar_text:String(c.get("ar_text")||"").trim(),ru_translation:String(c.get("ru_translation")||"").trim(),surah_number:c.get("surah_number")?Number(c.get("surah_number")):null,surah_name_ru:String(c.get("surah_name_ru")||"").trim()||null,ayah_from:c.get("ayah_from")?Number(c.get("ayah_from")):null,ayah_to:c.get("ayah_from")?Number(c.get("ayah_from")):null,collection_name:String(c.get("collection_name")||"").trim()||null,hadith_number:String(c.get("hadith_number")||"").trim()||null,authenticity_grade:String(c.get("authenticity_grade")||"")||null,bibliography_ref:String(c.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:o,error:h}=await w.from("islamic_sources").insert(p).select("id").single();if(h||!o){this.flash=`Ошибка сохранения источника: ${h?.message||""}`,d();return}const m=Number(c.get("lesson_id")||0);m>0&&await w.from("content_source_links").insert({source_id:o.id,lesson_id:m,target_type:"lesson",target_id:m}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",d()})}async renderTranslationsTab(e,s){const{languages:a,translations:d}=await Ei();e.innerHTML=`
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
    `,e.querySelectorAll("[data-toggle-lang]").forEach(n=>{n.addEventListener("change",async()=>{await w.from("languages").update({is_active:n.checked}).eq("code",n.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",s()})}),e.querySelectorAll("[data-tr-entity]").forEach(n=>{n.addEventListener("change",async()=>{await w.from("translations").update({status:n.value,updated_at:new Date().toISOString()}).eq("entity_type",n.dataset.trEntity||"").eq("entity_id",n.dataset.trId||"").eq("field",n.dataset.trField||"").eq("lang",n.dataset.trLang||""),this.flash="Статус перевода обновлён.",s()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),{error:r}=await w.from("translations").upsert({lang:String(l.get("lang")),entity_type:String(l.get("entity_type")),entity_id:String(l.get("entity_id")).trim(),field:String(l.get("field")).trim(),text:String(l.get("text")).trim(),status:String(l.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=r?`Ошибка: ${r.message}`:"✓ Перевод сохранён!",s()})}renderImportTab(e,s,a,d){const n=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),l=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
              ${s.map(h=>`<option value="${h.id}" ${h.id===this.selectedLessonId?"selected":""}>#${h.id} · ${t(h.title)}</option>`).join("")}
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
                ${this.dryRunReport.rows.map(h=>`
                  <tr>
                    <td>${h.rowNum}</td>
                    <td>${h.valid?'<span class="badge ok">✓ OK</span>':'<span class="badge" style="color:var(--danger)">✕ Ошибка</span>'}</td>
                    <td class="ar" style="font-size:20px">${t(h.summaryAr)}</td>
                    <td>${t(h.summaryRu)}</td>
                    <td class="small" style="color:var(--danger)">${t(h.errors.join("; "))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `:""}
    `;const r=e.querySelector("#imp-lesson"),c=e.querySelector("#imp-kind"),u=e.querySelector("#imp-format"),p=e.querySelector("#imp-textarea");r?.addEventListener("change",()=>{this.selectedLessonId=Number(r.value)}),c?.addEventListener("change",()=>{this.importKind=c.value,this.dryRunReport=null,d()}),u?.addEventListener("change",()=>{this.importFormat=u.value,this.dryRunReport=null,d()}),p?.addEventListener("input",()=>{this.importRawText=p.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?l:n,this.dryRunReport=null,d()});const o=e.querySelector("#imp-file");o?.addEventListener("change",async()=>{const h=o.files?.[0];h&&(this.importFormat=h.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await h.text(),this.dryRunReport=null,d())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=Ri(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(h){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${h.message}`}d()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const h=await Ni(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${h}!`,this.dryRunReport=null,await a.onCurriculumChanged()}catch(h){this.flash=`Ошибка записи в БД: ${h.message}`}d()}})}async renderStatsTab(e,s,a,d){const{profiles:n,counts:l}=await qi(),r=a.filter(c=>c.status==="published").sort((c,u)=>c.number-u.number);e.innerHTML=`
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
                  ${r.map(u=>`<option value="${u.id}" ${u.id===c.current_level_id?"selected":""}>${t(u.title)}</option>`).join("")}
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
    `,e.querySelectorAll("[data-level-user]").forEach(c=>{c.addEventListener("change",async()=>{const u=c.dataset.levelUser||"",p=c.dataset.levelUname||"Ученик",o=Number(c.value||0),h=r.find(m=>m.id===o)?.title||"выбранный уровень";if(!(!u||!o)){if(!window.confirm(`Перевести пользователя «${p}» на «${h}»?`)){d();return}try{await Zs(u,o),this.flash=`✓ Пользователь «${p}» переведён на «${h}».`}catch(m){this.flash=`Ошибка изменения уровня: ${m.message}`}d()}})}),e.querySelectorAll("[data-role-user]").forEach(c=>{c.addEventListener("change",async()=>{try{await Ai(c.dataset.roleUser||"",c.value),this.flash="Роль пользователя успешно обновлена."}catch(u){this.flash=`Ошибка изменения роли: ${u.message}`}d()})})}}function Pi(i){return/[\u0600-\u06FF]/.test(i)&&!/[A-Za-zА-Яа-яЁё]/.test(i)&&i.includes("→")?i.replace(/→/g,"←"):i}const zi=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],Fi=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function tt(i){const e=[...i];for(let s=e.length-1;s>0;s--){const a=Math.floor(Math.random()*(s+1));[e[s],e[a]]=[e[a],e[s]]}return e}function jt(i){return/[\u0600-\u06FF]/.test(i)}function Bi(i){return/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(i)}const Hi=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;function qt(i,e,s=22){if(!jt(i))return t(i);const a=Pi(ne(i,e));if(!Bi(a))return`<span class="ar" dir="rtl" style="font-size:${s}px">${t(a)}</span>`;let d="",n=0;for(const l of a.matchAll(Hi)){const r=l.index??0;r>n&&(d+=t(a.slice(n,r))),d+=`<span class="ar-inline" dir="rtl">${t(l[0])}</span>`,n=r+l[0].length}return n<a.length&&(d+=t(a.slice(n))),d}function Di(i){const e=j.prefs.lang,s={ar2ru:"ex_type_ar2ru",ru2ar:"ex_type_ru2ar",listen_pick:"ex_type_listen",build_sentence:"ex_type_build",fill_blank:"ex_type_fill",compose_sentence:"ex_type_compose",matching:"ex_type_match",grammar_choice:"ex_type_grammar",dialog_comprehension:"ex_type_dlg_comp",reading_comprehension:"ex_type_read_comp",translate_sentence:"ex_type_translate",writing_prompt:"ex_type_writing",pronunciation_repeat:"ex_type_pron"};return s[i]?A(e,s[i]):i}class Je{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;shuffledOptions=[];shuffledCorrectIdx=0;tilesPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,s){const a=s.exercises;if(!a.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(a[0],s.finalCheckMode);const d=()=>{if(this.index>=a.length){this.renderSummary(e,a.length,s,()=>{this.mount(e,s)});return}const n=a[this.index],l=Math.round(this.index/a.length*100),r=s.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${r?t(A(j.prefs.lang,"ex_final_badge")):t(Di(n.type))}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} / ${a.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${l}%"></i></div>

          <h3 class="ex-prompt">${t(n.prompt_ru)}</h3>

          ${this.renderPromptStimulus(n,s)}
          ${this.renderInteractiveArea(n,s)}
          ${this.renderFeedbackAndActions(n,s,a.length)}
        </div>
      `,this.bindEvents(e,n,s,d),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};d()}prepareQuestion(e,s){this.answered=null,this.lastExpected="",this.selectedOption=null,this.shuffledOptions=[],this.shuffledCorrectIdx=0,this.tilesPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const a=e.payload;if(Array.isArray(a.options)){const d=a.options.map(u=>String(u)),n=Number(a.correct??0),l=d.map((u,p)=>({text:u,origIdx:p})),r=l.length>1?tt(l):l;this.shuffledOptions=r.map(u=>u.text);const c=r.findIndex(u=>u.origIdx===n);this.shuffledCorrectIdx=c>=0?c:0}if(e.type==="build_sentence"||e.type==="compose_sentence"){const d=a.target_tokens||[],n=a.distractors||[];this.tilesPool=tt([...d,...n])}else if(e.type==="dictation"){const d=a.tiles||[];this.tilesPool=s?[]:tt(d)}else if(e.type==="matching"){const d=a.pairs||[];this.matchRightPool=tt(d.map(n=>n.right))}if(e.type==="listen_pick"||e.type==="dictation"){const d=String(a.tts_text||e.prompt_ar||"");(d||e.audio_url)&&window.setTimeout(()=>{ee.speakArabic(d,"m",e.audio_url)},220)}}renderPromptStimulus(e,s){const a=n=>A(j.prefs.lang,n),d=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const n=String(d.tts_text||e.prompt_ar||"");return`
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
          <div class="ar" style="font-size:24px">${t(ne(e.prompt_ar,s.harakatMode))}</div>
          ${n?`<div class="small muted" style="margin-top:8px">${t(n)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const n=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${t(ne(e.prompt_ar,s.harakatMode))}</span>
          ${n?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${t(e.prompt_ar)}">
                   ${oe}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,s){const a=e.payload,d=this.answered!==null;if(Array.isArray(a.options)){const n=this.shuffledOptions.length?this.shuffledOptions:a.options,l=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(a.correct??0);return`
        <div class="options-grid">
          ${n.map((r,c)=>{let u="opt-btn";this.selectedOption===c&&(u+=" selected"),d&&!s.finalCheckMode&&(c===l?u+=" correct":c===this.selectedOption&&(u+=" wrong"));const p=qt(r,s.harakatMode,22);return`<button type="button" class="${u}" data-opt="${c}" ${d?"disabled":""}>${p}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((n,l)=>`<button type="button" class="word-tile active" data-unpick="${l}" ${d?"disabled":""}>${t(ne(this.tilesPool[n],s.harakatMode))}</button>`).join(""):`<span class="small muted" dir="ltr">${t(A(j.prefs.lang,"ex_tap_order"))}</span>`}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((n,l)=>{const r=this.builtIndices.includes(l);return`<button type="button" class="word-tile ${r?"used":""}" data-pick-tile="${l}" ${r||d?"disabled":""}>${t(ne(n,s.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const n=a.pairs||[],l=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${n.map((r,c)=>{const u=this.matchedPairs.has(c);return`
                  <button type="button" class="match-item ${this.matchLeftPick===c?"active":""} ${u?"matched":""}" data-match-left="${c}" ${d?"disabled":""}>
                    ${qt(r.left,s.harakatMode,21)}
                    ${u?`<span class="match-tag">#${c+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((r,c)=>{let u=null;for(const[p,o]of this.matchedPairs.entries())o===c&&(u=p+1);return`
                  <button type="button" class="match-item ${l.has(c)?"matched":""}" data-match-right="${c}" ${d?"disabled":""}>
                    ${u?`<span class="match-tag">#${u}</span>`:""}
                    ${qt(r,s.harakatMode,21)}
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
            <summary class="small muted" style="cursor:pointer;user-select:none">${t(A(j.prefs.lang,"ex_kbd"))}</summary>
            <div class="ar-kbd" dir="rtl">
              ${zi.map(l=>`<button type="button" class="kbd-key ar" data-kbd="${l}" ${d?"disabled":""}>${l}</button>`).join("")}
              ${Fi.map(l=>`<button type="button" class="kbd-key ar" title="${t(l.title)}" data-kbd="${l.char}" ${d?"disabled":""}>${l.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${d?"disabled":""}>${t(A(j.prefs.lang,"ex_space"))}</button>
              <button type="button" class="kbd-key" data-kbd="BACK" ${d?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" data-kbd="CLEAR" ${d?"disabled":""}>${t(A(j.prefs.lang,"ex_clear"))}</button>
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
      `}return""}renderFeedbackAndActions(e,s,a){const d=l=>A(j.prefs.lang,l),n=this.canSubmitCurrent(e);return this.answered===null?`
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
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">${t(d("ex_right_answer"))}: <b class="${jt(this.lastExpected)?"ar":""}">${t(this.lastExpected)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${t(e.explanation)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${t(this.index+1<a?d("quiz_next"):d("ex_show_result"))}
        </button>
      </div>
    `}canSubmitCurrent(e){const s=e.payload;if(Array.isArray(s.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const a=s.pairs||[];return this.matchedPairs.size===a.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const s=e.payload;let a=!1,d="",n="";if(Array.isArray(s.options)){const l=this.shuffledOptions.length?this.shuffledOptions:s.options,r=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(s.correct??0);d=this.selectedOption!==null?l[this.selectedOption]:"—",n=l[r]??"",a=this.selectedOption===r}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const l=(s.target_tokens||[]).join(" ");d=this.builtIndices.map(r=>this.tilesPool[r]).join(" "),n=l,a=Re(d)===Re(l)}else if(e.type==="matching"){const l=s.pairs||[];a=l.every((r,c)=>{const u=this.matchedPairs.get(c);return u!==void 0&&this.matchRightPool[u]===r.right}),d=a?"Все пары верны":"Допущена ошибка в сопоставлении пар",n=l.map(r=>`${r.left} → ${r.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const l=s.accepted||[];d=this.textAnswer.trim(),n=l[0]||"";const r=Re(d);a=l.some(c=>Re(c)===r)}else if(e.type==="writing_prompt"){const l=Number(s.min_words||2),r=s.required_any||[];d=this.textAnswer.trim(),n=String(s.sample_answer||"");const c=Re(d),u=c.split(" ").filter(Boolean).length,p=r.length===0||r.some(o=>c.includes(Re(o)));a=u>=l&&p}else e.type==="pronunciation_repeat"&&(a=!0);this.answered=a,this.lastExpected=n,a?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:d,expected:n,explanation:e.explanation})}bindEvents(e,s,a,d){e.querySelectorAll("[data-play-stimulus]").forEach(u=>{u.addEventListener("click",()=>{ee.speakArabic(u.dataset.playStimulus||"","m",s.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(u=>{u.addEventListener("click",()=>{this.selectedOption=Number(u.dataset.opt),d()})}),e.querySelectorAll("[data-pick-tile]").forEach(u=>{u.addEventListener("click",()=>{this.builtIndices.push(Number(u.dataset.pickTile)),d()})}),e.querySelectorAll("[data-unpick]").forEach(u=>{u.addEventListener("click",()=>{this.builtIndices.splice(Number(u.dataset.unpick),1),d()})}),e.querySelectorAll("[data-match-left]").forEach(u=>{u.addEventListener("click",()=>{const p=Number(u.dataset.matchLeft);this.matchedPairs.has(p)?this.matchedPairs.delete(p):this.matchLeftPick=p,d()})}),e.querySelectorAll("[data-match-right]").forEach(u=>{u.addEventListener("click",()=>{const p=Number(u.dataset.matchRight);if(this.matchLeftPick!==null){for(const[o,h]of this.matchedPairs.entries())h===p&&this.matchedPairs.delete(o);this.matchedPairs.set(this.matchLeftPick,p),this.matchLeftPick=null,d()}})});const n=e.querySelector("#ar-input"),l=e.querySelector("#ar-kbd-details");l&&l.addEventListener("toggle",()=>{this.keyboardOpen=l.open});const r=(u,p)=>{if(this.textAnswer=u,n){n.value=u;const h=p??u.length;n.focus();try{n.setSelectionRange(h,h)}catch{}}const o=e.querySelector("#ex-submit");o&&(o.disabled=!this.canSubmitCurrent(s))};n&&n.addEventListener("input",()=>{this.textAnswer=n.value;const u=e.querySelector("#ex-submit");u&&(u.disabled=!this.canSubmitCurrent(s))}),e.querySelectorAll("[data-insert-word]").forEach(u=>{u.addEventListener("mousedown",p=>p.preventDefault()),u.addEventListener("click",()=>{const p=(u.dataset.insertWord||"").trim();if(!p)return;const o=n?n.value:this.textAnswer,h=n?n.selectionStart??o.length:o.length,m=n?n.selectionEnd??o.length:o.length,g=o.slice(0,h),f=o.slice(m),_=g.length>0&&!/\s$/.test(g),b=f.length===0||!/^\s/.test(f),L=`${_?" ":""}${p}${b?" ":""}`,k=g+L+f;r(k,g.length+L.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(u=>{u.addEventListener("mousedown",p=>p.preventDefault()),u.addEventListener("click",()=>{const p=u.dataset.insertSyllable||"";if(!p)return;const o=n?n.value:this.textAnswer,h=n?n.selectionStart??o.length:o.length,m=n?n.selectionEnd??o.length:o.length,g=o.slice(0,h),f=o.slice(m),_=g+p+f;r(_,g.length+p.length)})}),e.querySelectorAll("[data-kbd]").forEach(u=>{u.addEventListener("mousedown",p=>p.preventDefault()),u.addEventListener("click",()=>{const p=u.dataset.kbd||"",o=n?n.value:this.textAnswer,h=n?n.selectionStart??o.length:o.length,m=n?n.selectionEnd??o.length:o.length;if(p==="CLEAR"){r("",0);return}if(p==="BACK"){if(h!==m){const b=o.slice(0,h)+o.slice(m);r(b,h)}else if(h>0){const b=Array.from(o.slice(0,h));b.pop();const L=b.join("");r(L+o.slice(m),L.length)}return}const g=o.slice(0,h),f=o.slice(m),_=g+p+f;r(_,g.length+p.length)})});const c=e.querySelector("#rec-toggle");c&&c.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{await Ns(!1);const u=await navigator.mediaDevices.getUserMedia({audio:!0}),p=new MediaRecorder(u),o=[];p.ondataavailable=h=>o.push(h.data),p.onstop=()=>{u.getTracks().forEach(m=>m.stop());const h=new Blob(o,{type:p.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(h),d()},this.mediaRecorder=p,p.start(),c.textContent="■ Остановить запись"}catch{c.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(s),a.finalCheckMode&&(this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],!0)),d()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],a.finalCheckMode),d(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,s,a,d){const n=s>0?Math.round(this.correctCount/s*100):100,l=n>=90;a.onComplete&&a.onComplete(n,this.mistakes);const r=j.prefs.lang,c=u=>A(r,u);e.innerHTML=`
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
          ${this.mistakes.map(u=>`
            <div class="card">
              <div style="font-weight:700;margin-bottom:6px">${t(u.prompt)}</div>
              <div class="small muted">${t(c("ex_your_answer"))}: <span style="color:var(--danger)">${t(u.yours)}</span></div>
              <div class="small">${t(c("ex_correct_answer"))}: <b class="${jt(u.expected)?"ar":""}">${t(u.expected)}</b></div>
              ${u.explanation?`<div class="small muted" style="margin-top:6px">${t(u.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",d)}}const ys='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',_s='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',ws='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',$s='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',xs='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',Wi='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',ta='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',sa='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',Ui='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',Gi='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',Vi='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',Ki='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',Qi='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',pe='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',Pt='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function ks(i){const e=j.prefs.lang;return i==="placement"?A(e,"ex_scope_placement"):i==="chapter"?A(e,"ex_scope_chapter"):i==="module"?A(e,"ex_scope_module"):i==="level"?A(e,"ex_scope_level"):A(e,"ex_scope_custom")}async function Ss(i){const e=j.prefs.lang,s=`exams_snap:${i||"anon"}:${e}`;if(!ae())return await _e(s)??{exams:[],attempts:[],levels:[]};try{const[a,d,n,l,r]=await Promise.all([w.from("exams").select("*").order("created_at",{ascending:!0}),w.from("levels").select("*").order("number"),w.from("modules").select("id, level_id, status"),w.from("chapters").select("id, module_id, status"),i?w.from("exam_attempts").select("*").eq("student_id",i).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(a.error)throw a.error;const c=(d.data??[]).filter(b=>b.status==="published"),u=new Set(c.map(b=>b.id)),p=new Set((n.data??[]).filter(b=>b.status==="published"&&u.has(b.level_id)).map(b=>b.id)),o=new Set((l.data??[]).filter(b=>b.status==="published"&&p.has(b.module_id)).map(b=>b.id)),h=(a.data??[]).filter(b=>b.status==="published"&&(b.level_id===null||u.has(b.level_id))&&(b.module_id===null||p.has(b.module_id))&&(b.chapter_id===null||o.has(b.chapter_id))),m=j.prefs.lang;let g=h,f=c;if(m!=="ru"&&(h.length>0||c.length>0)){const b=[...h.map(k=>k.id),...c.map(k=>String(k.id))],{data:L}=await w.from("translations").select("entity_type, entity_id, field, text").eq("lang",m).eq("status","published").in("entity_type",["exam","level"]).in("entity_id",b);if(L?.length){const k=new Map;for(const q of L)q.text&&k.set(`${q.entity_type}:${q.entity_id}:${q.field}`,q.text);g=h.map(q=>({...q,title:k.get(`exam:${q.id}:title`)??q.title})),f=c.map(q=>({...q,title:k.get(`level:${q.id}:title`)??q.title}))}}const _={exams:g,attempts:r.data??[],levels:f};return Ye(s,_),_}catch(a){const d=await _e(s);if(d)return d;if(!ae())return{exams:[],attempts:[],levels:[]};throw a}}async function Ji(i){const{data:e,error:s}=await w.rpc("get_exam_questions",{p_exam_id:i});if(s)throw s;const a=e??[],d=j.prefs.lang;if(d==="ru"||!a.length)return a;const{data:n}=await w.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",d).eq("status","published").in("entity_id",a.map(r=>String(r.id)));if(!n?.length)return a;const l=new Map;for(const r of n)r.text&&l.set(`${r.entity_id}:${r.field}`,r.text);return a.map(r=>({...r,prompt_ru:l.get(`${r.id}:prompt_ru`)??l.get(`${r.id}:text`)??r.prompt_ru,explanation:l.get(`${r.id}:explanation`)??r.explanation,payload:Os(r.payload,l.get(`${r.id}:payload_json`))}))}async function Ls(i){const{data:e,error:s}=await w.rpc("submit_exam_attempt",{p_exam_id:i.examId,p_score_pct:i.scorePct,p_answers:i.mistakes,p_breakdown:i.breakdown,p_recommended_level_num:i.recommendedLevelNumber??null});if(s)throw s;return e}async function Xi(i){const{error:e}=await w.rpc("apply_placement_level",{p_level_number:i});if(e)throw e}async function Yi(i){const{data:e,error:s}=await w.from("exams").insert({scope:i.scope,title:i.title,level_id:i.level_id,module_id:i.module_id,chapter_id:i.chapter_id,group_id:i.group_id??null,student_ids:i.student_ids&&i.student_ids.length>0?i.student_ids:null,config:{question_count:i.question_count},time_limit_min:i.time_limit_min,pass_pct:i.pass_pct,status:i.status,created_by:i.created_by,show_results:!0}).select("id").single();if(s)throw s;return e?.id??null}async function Zi(i){const{error:e}=await w.from("exams").delete().eq("id",i);if(e)throw e}async function en(i,e,s){const{data:a,error:d}=await w.rpc("count_exam_pool_questions",{p_level_id:i,p_module_id:e,p_chapter_id:s});if(d)throw d;return Number(a??0)}function tn(i,e,s=!0){const a={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}};let d=0,n=0,l=0,r=0,c=0,u=0,p=0,o=0;for(const _ of i){const b=Number(_.payload?.placement_tier??0),L=!e.has(_.prompt_ru);b===0?(n++,L&&d++,a.t0.total++,L&&a.t0.correct++):b===1?(r++,L&&l++,a.t1.total++,L&&a.t1.correct++):b===2?(u++,L&&c++,a.t2.total++,L&&a.t2.correct++):(o++,L&&p++,a.t35.total++,L&&a.t35.correct++)}let h=s?0:1,m=s?"Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.":"Рекомендуем начать с Уровня 1 (Начальный I), чтобы последовательно освоить приветствия, именное предложение, базовые диалоги и словарь.";(!s||n===0||d>=Math.ceil(n*.75))&&(s&&n>0&&(h=1,m="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I)."),r>0&&l>=Math.ceil(r*.75)&&(h=2,m="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",u>0&&c>=Math.ceil(u*.66)&&(h=3,m="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",o>0&&p>=3&&(h=p===o?5:4,m=h===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II)."))));const f=s&&n>0?[a.t0,a.t1,a.t2,a.t35]:[a.t1,a.t2,a.t35];return{recommendedLevelNumber:h,tierScores:f,summaryText:m}}class sn{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,s){this.stopTimer();const a=d=>A(j.prefs.lang,d);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(a("ex_loading"))}</p></div>`;try{let{exams:d,attempts:n,levels:l}=await Ss(s.studentId);const r=s.profile?.role==="admin"||s.profile?.role==="teacher";let c=[];if(r&&s.studentId)try{c=(await Ys(s.studentId,s.profile?.role==="admin")).filter(g=>!g.archived_at)}catch{c=[]}const u=async()=>{await s.onProfileUpdated();const m=await Ss(s.studentId);d=m.exams,n=m.attempts,l=m.levels,h()},p=async m=>{const g=s.progression?.isExamUnlocked(m)??{unlocked:!0,reason:null};if(!g.unlocked){this.flash=g.reason||a("ex_card_locked_btn"),h();return}s.onClearFocusExam?.(),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(a("ex_preparing"))}</p></div>`;try{const f=await Ji(m.id);if(!f.length){this.flash=a("ex_no_questions"),h();return}this.activeExam=m,this.activeQuestions=f,this.remainingSec=m.time_limit_min*60,o()}catch(f){this.flash=`${a("ex_start_err")}: ${f.message}`,h()}},o=()=>{const m=this.activeExam;if(!m)return;this.stopTimer();const g=q=>{const $=Math.floor(Math.max(0,q)/60),N=Math.max(0,q)%60;return`${String($).padStart(2,"0")}:${String(N).padStart(2,"0")}`},f=l.some(q=>q.number===0),_=f?m.title:m.title.replace(/Уровни\s*0[–-]5/gi,"Уровни 1–5");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${t(a("ex_abort"))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${t(ks(m.scope))}</span>
              ${m.scope!=="placement"?`<span class="badge warn">${t(a("ex_pass_pct"))}: ${m.pass_pct}%</span>`:`<span class="badge ok">${t(a("ex_placement_badge"))} (${f?"0":"1"}–5)</span>`}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${g(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${t(_)}</h2>
            <p class="small muted" style="margin:0">
              ${t(a("ex_active_hint").replace("{n}",String(this.activeQuestions.length)))}
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),ee.stop(),this.activeExam=null,h()});let b=!1;const L=async(q,$)=>{if(b)return;b=!0,this.stopTimer();const N=e.querySelector("#exam-runner-slot");if(!N)return;if(m.scope==="placement"){try{localStorage.setItem("ar_placement_done","1")}catch{}const V=new Set($.map(S=>S.prompt)),z=l.some(S=>S.number===0),F=tn(this.activeQuestions,V,z),y=l.find(S=>S.number===F.recommendedLevelNumber);if(s.studentId)try{await Ls({examId:m.id,scorePct:q,mistakes:$.map(S=>({prompt:S.prompt,yours:S.yours,expected:S.expected})),breakdown:{tiers:F.tierScores},recommendedLevelNumber:F.recommendedLevelNumber}),await s.onProfileUpdated()}catch{}const x=document.createElement("div");x.className="card",x.style.marginBottom="16px",x.style.borderColor="var(--brand)",x.innerHTML=`
              <span class="badge ok">${t(a("ex_diag_result"))}</span>
              <h2 style="margin:8px 0 6px">
                ${t(a("ex_diag_rec_start"))}: ${t(y?y.title:`L${F.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${t(F.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${F.tierScores.map(S=>{const O=S.total>0?Math.round(S.correct/S.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${t(S.label)}</span>
                          <b>${S.correct} ${t(a("ex_diag_of"))} ${S.total} (${O}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${O}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${s.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ${t(a("ex_diag_apply").replace("{lv}",y?y.title:`L${F.recommendedLevelNumber}`))}
                       </button>`:`<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ${t(a("ex_diag_guest_apply").replace("{lv}",y?y.title:`L${F.recommendedLevelNumber}`))}
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         ${t(a("ex_diag_signin"))}
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">${t(a("ex_back_hub"))}</button>
              </div>
            `,N.prepend(x),x.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{hs(F.recommendedLevelNumber),await Xi(F.recommendedLevelNumber),this.activeExam=null;const S=y?y.title:`L${F.recommendedLevelNumber}`;if(await s.onProfileUpdated(),s.onPlacementApplied){s.onPlacementApplied(y?.id??null,S);return}this.flash=`${a("ex_diag_applied")}: ${S}!`,await u()}),x.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{hs(F.recommendedLevelNumber),this.activeExam=null;const S=y?y.title:`L${F.recommendedLevelNumber}`;if(s.onPlacementApplied){s.onPlacementApplied(y?.id??null,S);return}this.flash=`${a("ex_diag_guest_applied")}: ${S}!`,await u()}),x.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,s.onRequireSignIn()}),x.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,u()});return}const I=q>=m.pass_pct;I&&Za(m.id);let R=null;if(s.studentId)try{R=await Ls({examId:m.id,scorePct:q,mistakes:$.map(V=>({prompt:V.prompt,yours:V.yours,expected:V.expected})),breakdown:{total:this.activeQuestions.length,mistakes:$.length}})}catch{}I&&await s.onProfileUpdated();const B=document.createElement("div");B.className="card",B.style.marginBottom="16px",B.style.borderColor=I?"var(--ok)":"var(--danger)",B.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${I?"ok":"danger-badge"}">
                ${t(a(I?"ex_passed_banner":"ex_failed_banner").replace("{pct}",String(m.pass_pct)))}
              </span>
              ${R?`<span class="small muted">${t(a("ex_attempt_saved").replace("{n}",String(R.attempt_no)))}</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${t(a(I?"ex_passed_desc":"ex_failed_desc"))}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">${t(a("ex_return_list"))}</button>
          `,N.prepend(B),B.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,u()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const q=e.querySelector("#exam-timer-badge");q&&(q.textContent=`⏱ ${g(this.remainingSec)}`,this.remainingSec<=60&&(q.classList.remove("ok"),q.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),L(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}]))},1e3);const k=e.querySelector("#exam-runner-slot");k&&new Je().mount(k,{exercises:this.activeQuestions,harakatMode:s.harakatMode,finalCheckMode:!0,onComplete:L})},h=()=>{const m=l.some(E=>E.number===0),g=l[0]?.number??(m?0:1),f=d.filter(E=>E.scope!=="placement"),_=this.scopeFilter==="all"?f:f.filter(E=>E.scope===this.scopeFilter),b=s.profile?.role==="admin"||s.profile?.role==="teacher",L=[...l].sort((E,D)=>E.number-D.number),k=new Map(L.map(E=>[E.id,E.number])),q=[...s.overview?.modules??[]].filter(E=>E.status==="published").sort((E,D)=>{const U=k.get(E.level_id)??99,H=k.get(D.level_id)??99;return U!==H?U-H:(E.sort??E.number)-(D.sort??D.number)}),$=new Map(q.map(E=>[E.id,E])),N=[...s.overview?.chapters??[]].filter(E=>E.status==="published").sort((E,D)=>{const U=$.get(E.module_id),H=$.get(D.module_id),Y=U?k.get(U.level_id)??99:99,te=H?k.get(H.level_id)??99:99;if(Y!==te)return Y-te;const ie=U?U.sort??U.number:99,P=H?H.sort??H.number:99;return ie!==P?ie-P:(E.sort??E.number)-(D.sort??D.number)}),I=E=>['<option value="">Все модули</option>',...(E?q.filter(U=>U.level_id===E):q).map(U=>{const H=k.get(U.level_id),Y=!E&&H!==void 0?`L${H} · `:"";return`<option value="${U.id}">${t(Y+U.title)}</option>`})].join(""),R=(E,D)=>['<option value="">Все главы выбранного уровня/модуля</option>',...N.filter(H=>{const Y=$.get(H.module_id);return!(D&&H.module_id!==D||E&&Y?.level_id!==E)}).map(H=>{const Y=$.get(H.module_id),te=Y?k.get(Y.level_id):void 0,ie=!E&&te!==void 0?`L${te} · `:"";return`<option value="${H.id}">${t(ie+H.title)}</option>`})].join(""),B=s.focusExamId?f.find(E=>E.id===s.focusExamId):void 0,V=B?s.progression?.isExamUnlocked(B)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(this.flash)}</b></div>`:""}

          ${B&&V?.unlocked?`
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">${t(a("ex_ready_badge"))}</span>
                <h3 style="margin:6px 0 2px">${t(B.title)}</h3>
                <div class="small muted">${t(a("ex_ready_desc").replace("{min}",String(B.time_limit_min)).replace("{pct}",String(B.pass_pct)))}</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${t(B.id)}">${t(a("ex_start_now"))}</button>
            </div>
          `:""}

          <!-- Фильтры экзаменов + конструктор для преподавателя/админа (Часть 8 ТЗ) -->
          <div class="row" style="justify-content:space-between;margin-bottom:14px">
            <div class="row" style="gap:6px">
              <button type="button" class="seg-btn ${this.scopeFilter==="all"?"active":""}" data-ex-filter="all">
                ${t(a("ex_filter_all"))} (${f.length})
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

          ${b?`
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
                      ${I(null)}
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к главе (необязательно)</label>
                    <select name="chapter_id" id="ex-create-chapter" class="admin-select">
                      ${R(null,null)}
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
            ${_.map(E=>{const D=n.filter(ie=>ie.exam_id===E.id),U=D.reduce((ie,P)=>Math.max(ie,P.score_pct??0),0),H=D.some(ie=>ie.passed)||!!s.progression?.passedExamIds.has(E.id),Y=E.config?.question_count??10,te=s.progression?.isExamUnlocked(E)??{unlocked:!0,reason:null};return`
                  <article class="card ${te.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${t(ks(E.scope))}</span>
                        <div class="row" style="gap:6px">
                          ${te.unlocked?H?`<span class="badge ok">${t(a("ex_passed_badge"))}${U>0?` · ${U}%`:""}</span>`:D.length>0?`<span class="badge warn">${t(a("ex_best_badge"))}: ${U}%</span>`:"":`<span class="badge lock-badge">${pe} <span>${t(a("home_in_order"))}</span></span>`}
                          ${b&&E.scope==="group_custom"?`<button type="button" class="btn outline sm" style="padding:2px 8px" title="Удалить авторский экзамен" data-del-exam="${t(E.id)}" data-del-exam-title="${t(E.title)}">🗑</button>`:""}
                        </div>
                      </div>
                      <h3 style="margin:10px 0 6px">${t(E.title)}</h3>
                      ${b&&E.group_id?`<div class="small muted" style="margin:0 0 6px">👥 ${t(c.find(ie=>ie.id===E.group_id)?.name||"Учебная группа")}${E.student_ids&&E.student_ids.length>0?` · лично для ${E.student_ids.length} уч.`:" · вся группа"}</div>`:""}
                      <p class="small muted" style="margin:0 0 12px">
                        ${t(a("ex_card_meta").replace("{q}",String(Y)).replace("{m}",String(E.time_limit_min)).replace("{p}",String(E.pass_pct)))}
                      </p>
                      ${!te.unlocked&&te.reason?`<div class="gate-lock-note" style="margin:0 0 12px">${pe} <span>${t(te.reason)}</span></div>`:""}
                    </div>
                    <button
                      type="button"
                      class="btn ${te.unlocked?H?"outline":"":"outline"} sm"
                      data-start-exam="${t(E.id)}"
                      ${te.unlocked?"":"disabled"}
                    >
                      ${t(te.unlocked?D.length>0||H?a("ex_card_retake_btn"):a("ex_card_start_btn"):a("ex_card_locked_btn"))}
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
                    ${n.map(E=>{const D=d.find(Y=>Y.id===E.exam_id),U=E.recommended_level_id?l.find(Y=>Y.id===E.recommended_level_id):void 0,H=E.finished_at?new Date(E.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${t(D?.title||a("ex_default_name"))}</b></td>
                            <td>#${E.attempt_no}</td>
                            <td><b>${E.score_pct??0}%</b></td>
                            <td>
                              ${D?.scope==="placement"?`<span class="badge ok">${t(a("ex_rec_badge"))}: ${t(U?.code||`L${g}`)}</span>`:E.passed?`<span class="badge ok">${t(a("ex_status_passed"))}</span>`:`<span class="badge danger-badge">${t(a("ex_status_failed"))}</span>`}
                            </td>
                            <td class="small muted">${t(H)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:`<p class="small muted" style="margin:0">${t(a("auth_desc_signin"))}</p>`}
          </section>
        `,e.querySelectorAll("[data-ex-filter]").forEach(E=>{E.addEventListener("click",()=>{this.scopeFilter=E.dataset.exFilter||"all",h()})}),e.querySelectorAll("[data-start-exam]").forEach(E=>{E.addEventListener("click",()=>{const D=d.find(U=>U.id===E.dataset.startExam);D&&p(D)})});const z=e.querySelector("#ex-create-level"),F=e.querySelector("#ex-create-module"),y=e.querySelector("#ex-create-chapter"),x=e.querySelector("#ex-create-qcount"),S=e.querySelector("#ex-pool-hint"),O=async()=>{if(!S||!x)return;const E=Number(z?.value||0)||null,D=Number(F?.value||0)||null,U=Number(y?.value||0)||null;S.textContent="Подсчёт доступных вопросов…";try{const H=await en(E,D,U),Y=Math.max(3,Math.min(100,H));x.max=String(Y),H>0&&Number(x.value)>Y&&(x.value=String(Y)),H===0?S.innerHTML='<span style="color:var(--danger)">В выбранной области пока нет опубликованных вопросов.</span>':H>=100?S.innerHTML=`Доступно вопросов: <b style="color:var(--ok)">${H}</b> (можно задать до 100)`:S.innerHTML=`Доступно вопросов: <b style="color:var(--brand)">${H}</b> (максимум здесь: ${H})`}catch{S.textContent="Можно задать от 3 до 100 вопросов."}};b&&O(),z?.addEventListener("change",()=>{const E=Number(z.value)||null;F&&(F.innerHTML=I(E)),y&&(y.innerHTML=R(E,null)),O()}),F?.addEventListener("change",()=>{const E=Number(z?.value||0)||null,D=Number(F.value)||null;y&&(y.innerHTML=R(E,D)),O()}),y?.addEventListener("change",()=>{O()});const X=e.querySelector("#ex-create-group"),re=e.querySelector("#ex-create-students-wrap"),J=e.querySelector("#ex-create-students-list"),T=e.querySelector("#ex-students-summary"),M=new Set,G=()=>{T&&(M.size===0?(T.textContent="Вся группа (или отметьте конкретных 1, 2, 3… учеников)",T.style.color="var(--ink)"):(T.textContent=`✓ Назначено лично выбранным ученикам: ${M.size} чел.`,T.style.color="var(--brand)"))};X?.addEventListener("change",async()=>{const E=X.value;if(M.clear(),G(),!E){re&&(re.style.display="none"),J&&(J.innerHTML="");return}re&&(re.style.display=""),J&&(J.innerHTML='<span class="small muted">Загрузка списка учеников…</span>');try{const D=await Mt(E);if(!J)return;if(!D.length){J.innerHTML='<span class="small muted">В этой группе пока нет учеников.</span>';return}J.innerHTML=D.map(U=>`
                  <label class="row small" style="gap:8px;cursor:pointer">
                    <input type="checkbox" class="ex-student-cb" value="${t(U.student_id)}" style="width:16px;height:16px;accent-color:var(--brand)" />
                    <span><b>${t(U.full_name||"Ученик")}</b> <span class="muted">(${t(U.level_title||"L0")})</span></span>
                  </label>
                `).join(""),J.querySelectorAll(".ex-student-cb").forEach(U=>{U.addEventListener("change",()=>{U.checked?M.add(U.value):M.delete(U.value),G()})})}catch(D){J&&(J.innerHTML=`<span class="small" style="color:var(--danger)">Не удалось загрузить учеников: ${t(D.message)}</span>`)}}),e.querySelector("#ex-students-clear")?.addEventListener("click",()=>{M.clear(),J?.querySelectorAll(".ex-student-cb").forEach(E=>{E.checked=!1}),G()}),e.querySelector("#ex-students-all")?.addEventListener("click",()=>{J?.querySelectorAll(".ex-student-cb").forEach(E=>{E.checked=!0,M.add(E.value)}),G()}),e.querySelectorAll("[data-del-exam]").forEach(E=>{E.addEventListener("click",async()=>{const D=E.dataset.delExam||"",U=E.dataset.delExamTitle||"экзамен";if(D&&window.confirm(`Удалить авторский экзамен «${U}»?`))try{await Zi(D),this.flash=`Экзамен «${U}» удалён.`,await u()}catch(H){this.flash=`Ошибка удаления экзамена: ${H.message}`,h()}})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async E=>{E.preventDefault();const D=new FormData(E.currentTarget);try{const U=D.get("chapter_id")?Number(D.get("chapter_id")):null;let H=D.get("module_id")?Number(D.get("module_id")):null,Y=D.get("level_id")?Number(D.get("level_id")):null;if(U&&s.overview){const he=s.overview.chapters.find(ve=>ve.id===U);he&&(H=he.module_id)}if(H&&!Y&&s.overview){const he=s.overview.modules.find(ve=>ve.id===H);he&&(Y=he.level_id)}const te=String(D.get("title")||"").trim(),ie=String(D.get("group_id")||"").trim()||null,P=ie&&M.size>0?[...M]:null,$e=D.get("notify_students")!==null;if(await Yi({scope:String(D.get("scope")||"group_custom"),title:te,level_id:Y,module_id:H,chapter_id:U,group_id:ie,student_ids:P,question_count:Number(D.get("question_count")||10),time_limit_min:Number(D.get("time_limit_min")||15),pass_pct:Number(D.get("pass_pct")||80),status:"published",created_by:s.studentId}),ie&&$e)try{if(P&&P.length>0)for(const he of P)await Rt({title:`Назначен экзамен: ${te}`,body:`Преподаватель назначил вам экзамен «${te}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"student",audienceRef:he});else await Rt({title:`Новый экзамен: ${te}`,body:`Преподаватель открыл экзамен «${te}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"group",audienceRef:ie})}catch{}this.flash=P&&P.length>0?`✓ Экзамен назначен лично выбранным ученикам (${P.length} чел.)!`:ie?"✓ Экзамен опубликован для выбранной группы!":"✓ Новый экзамен создан и опубликован!",await u()}catch(U){this.flash=`Ошибка создания экзамена: ${U.message}`,h()}})};if(s.autoStartPlacement){s.onClearAutoStartPlacement?.();const m=d.find(g=>g.scope==="placement"&&g.status==="published");if(m){await p(m);return}}h()}catch(d){e.innerHTML=`<div class="card"><p style="color:var(--danger)">${t(a("ex_load_err"))}: ${t(d.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const Es={ru:{title:"Рейтинг группы",week:"Неделя",today:"Сегодня",all:"Всё время",words:"выучено слов",you:"Вы",showAll:"Показать всю группу",showTop:"Свернуть до Топ-5",weekNote:"Очки с понедельника. Каждую неделю рейтинг начинается заново.",todayNote:"Очки, набранные учениками группы за сегодняшний день.",allNote:"Общий рейтинг группы за всё время обучения.",empty:"В группе пока нет участников.",loading:"Загрузка рейтинга…"},tt:{title:"Төркем рейтингы",week:"Атна",today:"Бүген",all:"Бөтен вакыт",words:"өйрәнелгән сүз",you:"Сез",showAll:"Бөтен төркемне күрсәтү",showTop:"Топ-5 кә калдыру",weekNote:"Очколар дүшәмбедән санала. Һәр атна саен рейтинг яңадан башлана.",todayNote:"Төркем укучылары бүген җыйган очколар.",allNote:"Бөтен уку дәверендәге гомуми төркем рейтингы.",empty:"Төркемдә әлегә катнашучылар юк.",loading:"Рейтинг йөкләнә…"},uz:{title:"Guruh reytingi",week:"Hafta",today:"Bugun",all:"Barcha vaqt",words:"oʻrganilgan soʻz",you:"Siz",showAll:"Butun guruhni koʻrsatish",showTop:"Top-5 ga yigʻish",weekNote:"Ballar dushanbadan hisoblanadi. Har hafta reyting qaytadan boshlanadi.",todayNote:"Guruh oʻquvchilari bugun toʻplagan ballar.",allNote:"Barcha oʻqish davridagi umumiy guruh reytingi.",empty:"Guruhda hozircha ishtirokchilar yoʻq.",loading:"Reyting yuklanmoqda…"},"uz-Cyrl":{title:"Гуруҳ рейтинги",week:"Ҳафта",today:"Бугун",all:"Барча вақт",words:"ўрганилган сўз",you:"Сиз",showAll:"Бутун гуруҳни кўрсатиш",showTop:"Топ-5 га йиғиш",weekNote:"Баллар душанбадан ҳисобланади. Ҳар ҳафта рейтинг қайтадан бошланади.",todayNote:"Гуруҳ ўқувчилари бугун тўплаган баллар.",allNote:"Барча ўқиш давридаги умумий гуруҳ рейтинги.",empty:"Гуруҳда ҳозирча иштирокчилар йўқ.",loading:"Рейтинг юкланмоқда…"},tg:{title:"Рейтинги гурӯҳ",week:"Ҳафта",today:"Имрӯз",all:"Ҳама вақт",words:"калимаи омӯхташуда",you:"Шумо",showAll:"Нишон додани тамоми гурӯҳ",showTop:"Ҷамъ кардан то Топ-5",weekNote:"Имтиёзҳо аз рӯзи душанбе ҳисоб мешаванд. Ҳар ҳафта рейтинг аз нав оғоз мешавад.",todayNote:"Имтиёзҳое, ки шогирдони гурӯҳ имрӯз ба даст овардаанд.",allNote:"Рейтинги умумии гурӯҳ барои тамоми давраи омӯзиш.",empty:"Дар гурӯҳ ҳанӯз иштирокчиён нестанд.",loading:"Боркунии рейтинг…"}};function an(i){return i===1?"🥇":i===2?"🥈":i===3?"🥉":String(i)}async function nn(i,e){if(!e){i.innerHTML="";return}const{data:s,error:a}=await w.from("group_members").select("group_id, groups(id, name, archived_at)").eq("student_id",e);if(a||!s?.length){i.innerHTML="";return}const d=[];for(const m of s)m.groups&&!m.groups.archived_at&&d.push({id:m.groups.id,name:m.groups.name});if(!d.length){i.innerHTML="";return}let n=d[0].id,l="week",r=!1,c=[],u=!0;const p=async()=>{u=!0,h();const{data:m,error:g}=await w.rpc("get_group_leaderboard",{p_group_id:n,p_period:l});u=!1,c=!g&&Array.isArray(m)?m:[],h()},o=(m,g,f)=>{const _=f?"border-color:var(--gold);background:rgba(228,173,59,.14)":"border-color:var(--border);background:var(--bg)",b=m.is_me?`${m.full_name} (${g.you})`:m.full_name;return`
      <div class="row" style="justify-content:space-between;padding:10px 14px;border-radius:14px;border:1px solid;${_}">
        <div class="row" style="gap:12px;min-width:0">
          <div style="min-width:26px;text-align:center;font-weight:800;font-size:${m.rank<=3?"18px":"15px"}">
            ${an(m.rank)}
          </div>
          <div style="min-width:0">
            <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t(b)}</div>
            <div class="small muted">${t(g.words)}: ${m.words_learned}</div>
          </div>
        </div>
        <div style="font-weight:800;font-size:17px;color:${f?"var(--gold)":"var(--brand)"};flex-shrink:0">
          ${m.xp}
        </div>
      </div>
    `},h=()=>{const m=Es[j.prefs.lang]||Es.ru,g=d.find(k=>k.id===n)??d[0],f=r?c:c.slice(0,5),_=c.find(k=>k.is_me),b=!r&&_&&!f.some(k=>k.is_me),L=l==="week"?m.weekNote:l==="today"?m.todayNote:m.allNote;i.innerHTML=`
      <section class="card" style="margin-top:16px;margin-bottom:16px">
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <h3 style="margin:0;font-size:19px">🏆 ${t(m.title)} «${t(g.name)}»</h3>
          ${d.length>1?`<select id="lb-group-select" class="admin-select" style="width:auto;padding:4px 10px;font-size:13px">
                   ${d.map(k=>`<option value="${k.id}" ${k.id===n?"selected":""}>${t(k.name)}</option>`).join("")}
                 </select>`:""}
        </div>

        <div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap">
          <button type="button" class="seg-btn ${l==="week"?"active":""}" data-lb-period="week">${t(m.week)}</button>
          <button type="button" class="seg-btn ${l==="today"?"active":""}" data-lb-period="today">${t(m.today)}</button>
          <button type="button" class="seg-btn ${l==="all"?"active":""}" data-lb-period="all">${t(m.all)}</button>
        </div>

        ${u?`<p class="small muted" style="margin:0">${t(m.loading)}</p>`:c.length===0?`<p class="small muted" style="margin:0">${t(m.empty)}</p>`:`
          <div class="list-stack" style="gap:8px">
            ${f.map(k=>o(k,m,k.is_me)).join("")}
            ${b&&_?`<div style="margin-top:4px">${o(_,m,!0)}</div>`:""}
          </div>
          ${c.length>5?`<button type="button" class="btn outline sm" id="lb-toggle-all" style="margin-top:10px;width:100%">
                   ${t(r?m.showTop:`${m.showAll} (${c.length})`)}
                 </button>`:""}
          <p class="small muted" style="margin:10px 0 0">${t(L)}</p>
        `}
      </section>
    `,i.querySelector("#lb-group-select")?.addEventListener("change",k=>{n=k.target.value||d[0].id,r=!1,p()}),i.querySelectorAll("[data-lb-period]").forEach(k=>{k.addEventListener("click",()=>{const q=k.dataset.lbPeriod||"week";q!==l&&(l=q,p())})}),i.querySelector("#lb-toggle-all")?.addEventListener("click",()=>{r=!r,h()})};await p()}const aa="ar_last_lesson_id",ln="ar_placement_done";function rn(i){try{localStorage.setItem(aa,String(i))}catch{}}function on(){try{const i=localStorage.getItem(aa),e=i?Number(i):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function dn(i,e){const s=e.overview,a=s?.levels??[],d=s?.modules??[],n=s?.chapters??[],l=(s?.lessons??[]).filter(C=>C.status==="published"),r=new Set(l.map(C=>C.id)),c=e.profile,u=Bt(),p=new Set,o=new Set;for(const[C,W]of Object.entries(u)){const K=Number(C);r.has(K)&&(W.best_score>=me&&p.add(K),W.golden&&o.add(K))}let h=0,m=0,g=!1;if(e.userId){const C=Ut(c?.tz||"Europe/Moscow"),W=`home_stats:${e.userId}`,K=se=>{if(se){for(const le of se.completedIds)r.has(le)&&p.add(le);for(const le of se.goldenIds)r.has(le)&&o.add(le);h=se.learnedWords,m=se.passedExams,g=se.dayIso===C?se.normDoneToday:!1}};if(!ae())K(await _e(W));else try{const[se,le,fe,we]=await Promise.all([w.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),w.from("word_progress").select("stage, known").eq("student_id",e.userId),w.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),w.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",C).maybeSingle()]);for(const ce of se.data??[])r.has(ce.lesson_id)&&((ce.best_score>=me||ce.completed_at)&&p.add(ce.lesson_id),ce.golden&&o.add(ce.lesson_id));h=(le.data??[]).filter(ce=>pt(ce)).length,m=(fe.data??[]).filter(ce=>ce.passed&&ce.exams?.scope!=="placement").length,g=!!we.data?.completed_at,Ye(W,{completedIds:[...p],goldenIds:[...o],learnedWords:h,passedExams:m,normDoneToday:g,dayIso:C})}catch{K(await _e(W))}}const f=e.progression??null,_=C=>!f||f.unlockedLessonIds.has(C),b=c?.current_level_id?a.find(C=>C.id===c.current_level_id):void 0,L=on(),k=L&&_(L)?l.find(C=>C.id===L):void 0,q=(()=>{if(!k)return;const C=n.find(K=>K.id===k.chapter_id),W=C?d.find(K=>K.id===C.module_id):void 0;return W?a.find(K=>K.id===W.level_id):void 0})(),$=a.find(C=>d.some(W=>W.level_id===C.id)&&(!f||f.unlockedLevelIds.has(C.id))),N=a.find(C=>d.some(W=>W.level_id===C.id)),I=(b&&(!f||f.unlockedLevelIds.has(b.id))?b:void 0)??q??$??N??a[0]??null,R=I?d.filter(C=>C.level_id===I.id):[],B=R.flatMap(C=>n.filter(W=>W.module_id===C.id).flatMap(W=>l.filter(K=>K.chapter_id===W.id))),V=B.filter(C=>p.has(C.id)).length,z=Math.max(1,B.length),F=B.length>0?Math.min(100,Math.round(V/z*100)):0,y=B.filter(C=>_(C.id)),x=l.filter(C=>_(C.id));let S;if(k&&!p.has(k.id))S=k;else if(k&&p.has(k.id)){const C=y.findIndex(W=>W.id===k.id);C>=0&&(S=y.slice(C+1).find(W=>!p.has(W.id))||y.find(W=>!p.has(W.id)))}S||(S=y.find(C=>!p.has(C.id))||x.find(C=>!p.has(C.id))||k||y[y.length-1]||x[0]||l[0]);const O=(()=>{const C=B.length>0?B:l,W=C.filter(le=>_(le.id)&&!p.has(le.id)),K=C.find(le=>!_(le.id)),se=[...W.slice(0,3)];return K&&se.length<3&&se.push(K),se.length>0?se:y.slice(0,3)})(),X=(()=>{try{return localStorage.getItem(ln)==="1"}catch{return!1}})(),re=!c?.placement_completed_at&&!X&&c?.study_mode!=="group"&&p.size===0;let J="Следующий шаг",T=S?S.title:"Выберите модуль для старта",M="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",G="Продолжить урок →",E=()=>{S?e.onOpenLesson(S):e.onOpenStudyAll()};const D=R.flatMap(C=>n.filter(W=>W.module_id===C.id)),U=f?D.find(C=>{const W=f.chapters.get(C.id);return!!(W&&W.unlocked&&!W.completed)}):void 0,H=U?f?.chapters.get(U.id):void 0,Y=f?R.find(C=>{const W=f.modules.get(C.id);return!!(W&&W.unlocked&&W.chaptersOk&&!W.completed)}):void 0,te=Y?f?.modules.get(Y.id):void 0,ie=j.prefs.lang,P=C=>A(ie,C);re&&p.size===0?(J=P("home_rec_start_badge"),T=P("home_rec_start_title"),M=P("home_rec_start_desc"),G=P("home_rec_start_cta"),E=e.onOpenPlacement):te?.moduleExamId&&e.onOpenExamId?(J="Рубеж модуля",T=te.moduleExamTitle||"Сдайте итоговый экзамен модуля",M="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",G="Сдать экзамен модуля →",E=()=>e.onOpenExamId?.(te.moduleExamId)):U&&H&&H.lessonsOk&&!H.wordsOk?(J="Рубеж главы · Слова",T=`Закрепите 70% слов: ${U.title}`,M=`Все уроки главы сданы! В Практике освоено ${H.wordsPracticed} из ${H.wordsTotal} слов (нужно минимум ${H.wordsRequired}).`,G="Закрепить слова главы →",E=()=>{if(e.onPracticeChapterWords){const C=H.unpracticedWordIds.length>0?H.unpracticedWordIds:H.wordIds;e.onPracticeChapterWords(U.title,C,H.wordIds)}else e.onOpenDailyNorm()}):H&&H.examReady&&!H.examPassed&&H.chapterExamId?(J="Рубеж главы · Экзамен",T=H.chapterExamTitle||"Сдайте экзамен главы",M="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",G="Сдать экзамен главы →",E=()=>{e.onOpenExamId?e.onOpenExamId(H.chapterExamId):e.onOpenExams()}):e.userId&&!g?(J=P("home_rec_daily_badge"),T=c?.daily_goal?P("home_rec_daily_title").replace("{n}",String(c.daily_goal)):P("home_rec_daily_setup"),M=P("home_rec_daily_desc"),G=P("home_rec_daily_cta"),E=e.onOpenDailyNorm):B.length>0&&V>=B.length&&(J="Аттестация уровня",T="Все уроки текущего уровня пройдены",M="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",G="Открыть экзамены →",E=e.onOpenExams);const $e=[{label:P("home_lessons_passed"),value:`${p.size} ${o.size>0?`(${P("study_golden")}: ${o.size})`:""}`.trim(),accent:p.size>0},{label:P("home_words_and_exams"),value:`${h} ${P("home_unit_words")} · ${m} ${P("home_unit_exams")}`,accent:h>0||m>0},{label:P("home_streak_and_xp"),value:`${c?.streak??0} ${P("home_unit_days")} · ${c?.xp??0} XP`,accent:(c?.streak??0)>0||(c?.xp??0)>0}],he=c?.role==="teacher"||c?.role==="admin",ve=c?.role==="admin";J==="Следующий шаг"&&(J=P("home_next_step")),G==="Продолжить урок →"&&(G=P("home_continue_lesson"));const Te=(e.profile?.full_name||"").trim().split(/\s+/)[0]||"",Ce=`${P("home_hero_title")}${Te?`, ${Te}`:""}!`;i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${t(P("home_badge"))}</span>
          ${I?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   ${t(P("home_cur_level"))}: ${t(I.code)} · ${t(I.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>${t(Ce)}</h1>
        <p class="hero-sub">
          ${t(P("home_hero_sub"))}
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>${t(P("home_progress_level"))} (${t(I?.code||"L1")})</span>
            <b>${V} / ${B.length} · ${F}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${F}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${S?`<button type="button" class="btn gold" id="home-btn-continue" title="${t(S.title)}">
                   ${t(P("home_continue"))}
                 </button>`:`<button type="button" class="btn gold" id="home-btn-study">${t(P("home_goto_study"))}</button>`}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">${t(P("home_daily_norm"))}</button>
          ${re?`<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">${t(P("home_placement"))}</button>`:""}
        </div>
        ${S?`<div class="small" style="margin-top:10px;opacity:0.88">
                 ${t(P("home_cur_lesson"))}: <b>${t(S.title)}</b>
               </div>`:""}
      </div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${g?"ok":""}">${t(P(g?"home_daily_norm_done":"home_daily_norm"))}</span>
          <span class="small muted">${c?.daily_goal?`${c.daily_goal} ${t(P("home_unit_words_day"))}`:""}</span>
        </div>
        <h3 style="margin:10px 0 4px">${t(P(g?"home_great_streak":"home_words_of_day"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${t(P("prac_sub"))}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">${t(P("home_open_words_practice"))}</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${t(J)}</span>
        <h3 style="margin:10px 0 4px">${t(T)}</h3>
        <p class="small muted" style="margin:0 0 12px">${t(M)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${t(G)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">${t(P("home_achievements"))}</span>
        <div class="home-ach-list">
          ${$e.map(C=>`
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

    ${he?`
      <section class="card home-staff-bar">
        <div class="row" style="justify-content:space-between;width:100%">
          <div>
            <b>${t(P(ve?"home_staff_admin":"home_staff_teacher"))}</b>
            <div class="small muted">${t(P(ve?"home_staff_desc_admin":"home_staff_desc_teacher"))}</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">${t(P("home_btn_teacher"))}</button>
            ${ve?`<button type="button" class="btn sm" id="home-open-admin">${t(P("home_btn_admin"))}</button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Текущий уровень обучения и список модулей (п. 6 ТЗ) -->
    ${I?`
      <div class="home-section-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ok">${t(I.code)}${I.cefr_hint?` · ${t(I.cefr_hint)}`:""}</span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Ds(I.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${t(I.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">${t(P("home_all_levels"))}</button>
      </div>

      <div class="modules-grid">
        ${R.map(C=>{const W=f?.modules.get(C.id),K=!W||W.unlocked,se=n.filter(be=>be.module_id===C.id),le=se.flatMap(be=>l.filter(Fe=>Fe.chapter_id===be.id)),fe=le.filter(be=>p.has(be.id)).length,we=le.length>0?Math.round(fe/le.length*100):0;return`
              <button
                type="button"
                class="card module-card ${K?"":"is-locked"}"
                data-home-module="${C.id}"
                ${K?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${se.length} ${t(P("home_unit_ch"))} · ${le.length} ${t(P("home_unit_les"))}</span>
                  ${K?W?.completed?`<span class="badge ok">${Pt} <span>${t(P("home_completed"))}</span></span>`:`<span class="badge ${fe>0?"ok":""}">${we}%</span>`:`<span class="badge lock-badge">${pe} <span>${t(P("home_in_order"))}</span></span>`}
                </div>
                <div class="module-card-title">${t(C.title)}</div>
                ${C.title_ar?`<div class="ar module-card-ar">${t(C.title_ar)}</div>`:""}
                ${C.description?`<p class="small muted module-card-desc">${t(C.description)}</p>`:""}
                <div class="module-card-footer">
                  ${!K&&W?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${pe} <span>${t(W.lockReason)}</span></div>`:""}
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${we}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">${t(P("home_passed_of"))}: <b>${fe}</b> / ${le.length}</span>
                    <span class="module-card-cta">${t(P(K?"home_open_module":"home_locked"))}</span>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `:""}

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${O.length>0?`
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">${t(P("home_upcoming_title"))}</h2>
          <p class="small muted" style="margin:2px 0 0">${t(P("home_upcoming_sub"))}</p>
        </div>
      </div>
      <div class="list-stack">
        ${O.map(C=>{const W=f?.lessons.get(C.id),K=!W||W.unlocked,se=C.lesson_type==="alphabet"?"Письменность":C.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
              <button
                type="button"
                class="lesson-row-btn ${K?"":"is-locked"}"
                data-home-lesson="${C.id}"
                ${K?"":"disabled"}
              >
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${se}</span>
                    <span class="small muted">~${C.estimated_min} мин</span>
                    ${p.has(C.id)?'<span class="badge ok">Пройден</span>':K?"":`<span class="badge lock-badge">${pe} <span>Следующий по очереди</span></span>`}
                  </div>
                  <div class="lesson-row-title">${t(C.title)}</div>
                  ${C.title_ar?`<div class="ar small muted lesson-row-ar">${t(C.title_ar)}</div>`:""}
                  ${!K&&W?.lockReason?`<div class="small muted" style="margin-top:3px">${t(W.lockReason)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">${K?"→":pe}</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,i.querySelector("#home-btn-continue")?.addEventListener("click",()=>{S&&e.onOpenLesson(S)}),i.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),i.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#widget-rec-action")?.addEventListener("click",E),i.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.());const Ze=i.querySelector("#home-group-leaderboard-slot");Ze&&e.userId&&ae()&&nn(Ze,e.userId),i.querySelectorAll("[data-home-module]").forEach(C=>{C.addEventListener("click",()=>{const W=Number(C.dataset.homeModule);f&&f.modules.get(W)?.unlocked===!1||I&&W&&e.onOpenModuleInStudy(I.id,W)})}),i.querySelectorAll("[data-home-lesson]").forEach(C=>{C.addEventListener("click",()=>{const W=Number(C.dataset.homeLesson);if(f&&f.lessons.get(W)?.unlocked===!1)return;const K=l.find(se=>se.id===W);K&&e.onOpenLesson(K)})})}const Ve="https://live.darulmaarif.ru";async function cn(){const{data:i}=await w.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=i?.value?.trim();return e?e.replace(/\/+$/,""):Ve}async function un(i){const{data:e,error:s}=await w.rpc("set_live_server_url",{p_url:i});if(s)throw s;return String(e||Ve)}async function pn(){const{data:i,error:e}=await w.rpc("live_whoami");if(e)throw e;return i??null}async function zt(){const{data:i,error:e}=await w.rpc("live_audience_get");if(e)throw e;const s=i??{};return{male:s.male??{mode:"all",students:[]},female:s.female??{mode:"all",students:[]}}}async function mn(i,e,s){const{error:a}=await w.rpc("live_audience_set",{p_section:i,p_mode:e,p_ids:e==="selected"?s:[]});if(a)throw a}async function hn(i){const{data:e,error:s}=await w.rpc("live_notify",{p_title:i.title,p_body:i.body,p_section:i.section});if(s)throw s;const d=(Array.isArray(e)?e:[]).reduce((n,l)=>n+Number(l.count??0),0);return(async()=>{try{const n=await zt(),l=u=>u.students.filter(p=>u.mode==="all"||p.on).map(p=>p.id),r=new Set;(i.section==="male"||i.section===null)&&l(n.male).forEach(u=>r.add(u)),(i.section==="female"||i.section===null)&&l(n.female).forEach(u=>r.add(u));const c=[...r];c.length>0&&await w.functions.invoke("send-push",{body:{student_ids:c,title:i.title,body:i.body,data:{target:"live"}}})}catch{}})(),d}function gn(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class vn{liveFrame=null;liveOrigin=Ve;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,s=!1){if(!(e===this.keepAwakeActive&&!s)){this.keepAwakeActive=e;try{const a=window.Capacitor?.Plugins?.KeepAwake;a&&(e?await a.keepAwake():await a.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const a=this.wakeLock;this.wakeLock=null,await a.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await w.auth.getSession(),s=e.session?.access_token;s&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:s},this.liveOrigin)}catch{}}async mount(e,s){if(this.unmount(),!s.userId||!s.profile){e.innerHTML=`
        <section class="card" style="max-width:580px;margin:0 auto;text-align:center">
          <div style="font-size:38px;margin-bottom:6px">📹</div>
          <h2 style="margin:0 0 8px">Онлайн-уроки и Видеокласс</h2>
          <p class="small muted" style="margin:0 0 16px">
            Войдите в свой аккаунт Arabic Room, чтобы подключаться к живым онлайн-урокам с преподавателем.
          </p>
          <button type="button" class="btn" id="live-signin-btn">Войти в аккаунт</button>
        </section>
      `,e.querySelector("#live-signin-btn")?.addEventListener("click",s.onRequireSignIn);return}if(!ae()){e.innerHTML=`
        <section class="card" style="max-width:560px;margin:0 auto;text-align:center;padding:28px 20px">
          <div style="font-size:38px;margin-bottom:8px">📡</div>
          <h2 style="margin:0 0 8px">Нет подключения к интернету</h2>
          <p class="small muted" style="margin:0 0 16px;line-height:1.5">
            Прямой эфир (Видеокласс) работает только при наличии интернета. Подключитесь к сети и обновите страницу.
          </p>
          <button type="button" class="btn" id="live-offline-retry">Повторить</button>
        </section>
      `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,s)});return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const a=s.profile.role==="admin",d=a||s.profile.role==="teacher";let n=Ve,l=null;try{[n,l]=await Promise.all([cn(),pn()])}catch(m){const g=String(m?.message||"").toLowerCase(),f=!ae()||g.includes("load failed")||g.includes("failed to fetch");e.innerHTML=f?`
          <section class="card" style="max-width:560px;margin:0 auto;text-align:center;padding:28px 20px">
            <div style="font-size:38px;margin-bottom:8px">📡</div>
            <h2 style="margin:0 0 8px">Нет подключения к интернету</h2>
            <p class="small muted" style="margin:0 0 16px;line-height:1.5">
              Прямой эфир (Видеокласс) работает только при наличии интернета. Подключитесь к сети и повторите попытку.
            </p>
            <button type="button" class="btn" id="live-offline-retry">Повторить</button>
          </section>
        `:`
          <div class="card">
            <h3 style="margin:0 0 6px">Не удалось загрузить данные Видеокласса</h3>
            <p class="small muted" style="margin:0">${t(m.message)}</p>
          </div>
        `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,s)});return}if(!d){const m=l?.classes??[];if(m.length===0){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">👨‍🏫</div>
            <h2 style="margin:0 0 8px">Прямой эфир доступен участникам учебных групп</h2>
            <p class="small muted" style="margin:0 0 16px">
              Чтобы заходить на живые онлайн-трансляции уроков, введите 6-значный код приглашения вашей мужской или женской группы в Личном кабинете.
            </p>
            <button type="button" class="btn gold" id="live-join-grp-btn">Ввести код группы в Личном кабинете →</button>
          </section>
        `,e.querySelector("#live-join-grp-btn")?.addEventListener("click",s.onOpenJoinGroup);return}if(!m.some(f=>f.live)){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px">Эфир сейчас закрыт или идёт для отдельной подгруппы</h2>
            <p class="small muted" style="margin:0">
              Преподаватель включил выборочный доступ к текущему эфиру. Когда начнётся урок для вашей группы, вам придёт уведомление в колокольчик 🔔.
            </p>
          </section>
        `;return}}try{this.liveOrigin=new URL(n).origin}catch{this.liveOrigin=Ve}const r=gn()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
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
    `;const c=e.querySelector("#live-iframe-host");if(c){const m=document.createElement("iframe");m.title=d?"Видеокласс":"Прямой эфир",m.allow=r,m.src=`${n}/`,c.appendChild(m),this.liveFrame=m,m.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=m=>{if(m.origin!==this.liveOrigin||!this.liveFrame||m.source!==this.liveFrame.contentWindow||!m.data)return;const g=m.data.type;g==="vk-ready"?this.sendVkAuthToken():g==="vk-need-auth"&&w.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:u}=w.auth.onAuthStateChange(m=>{(m==="TOKEN_REFRESHED"||m==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>u.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",s.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${n}/`)});const p=e.querySelector("#live-stage-wrap"),o=e.querySelector("#live-exit-fs"),h=m=>{this.fullscreenMode=m,p?.classList.toggle("fullscreen",m),document.body.classList.toggle("live-fullscreen-on",m),o&&(o.hidden=!m)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{h(!this.fullscreenMode)}),o?.addEventListener("click",()=>h(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async m=>{m.preventDefault();const g=new FormData(m.target),f=String(g.get("url")||"").trim();if(f)try{const _=await un(f);this.flash=`✓ Адрес видеосервера обновлён: ${_}`,await this.mount(e,s)}catch(_){this.flash=`Ошибка сохранения адреса: ${_.message}`,await this.mount(e,s)}})}}const qs=[{key:"listening",icon:Ui,titleKey:"skill_listening",descKey:"skill_listening_desc"},{key:"speaking",icon:Gi,titleKey:"skill_speaking",descKey:"skill_speaking_desc"},{key:"reading",icon:Vi,titleKey:"skill_reading",descKey:"skill_reading_desc"},{key:"writing",icon:Ki,titleKey:"skill_writing",descKey:"skill_writing_desc"},{key:"grammar_vocab",icon:Qi,titleKey:"skill_grammar",descKey:"skill_grammar_desc"}];function fn(i,e){const s=j.prefs.lang,a=n=>A(s,n);if(e.subTab==="skills"&&e.activeSkill){const n=qs.find(r=>r.key===e.activeSkill);i.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${t(a("prac_back_all"))}</button>
        <span class="badge ok">${t(n?a(n.titleKey):"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,i.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const l=i.querySelector("#practice-skill-runner");l&&new Je().mount(l,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}i.innerHTML=`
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
      ${qs.map(n=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${n.icon}</div>
          <h3>${t(a(n.titleKey))}</h3>
          <p class="small muted" style="margin:6px 0 14px">${t(a(n.descKey))}</p>
          <button type="button" class="btn outline sm" data-start-skill="${n.key}">${t(a("prac_start_ex"))}</button>
        </article>
      `).join("")}
    </div>
  `,d.querySelectorAll("[data-start-skill]").forEach(n=>{n.addEventListener("click",()=>{e.onStartSkill(n.dataset.startSkill)})})}}class bn{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,s){const a=j.prefs.lang,d=n=>A(a,n);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(d("srs_loading"))}</p></div>`;try{let n=await cs(s.studentId,s.profile?.tz||"Europe/Moscow",s.unlockedWordIds??null);const l=async()=>{await s.onProfileUpdated(),n=await cs(s.studentId,s.profile?.tz||"Europe/Moscow",s.unlockedWordIds??null),r()},r=()=>{const c=n.words.filter(h=>Tt(n.progressMap.get(h.id))),u=n.words.filter(h=>n.favorites.has(h.id)),p=n.words.filter(h=>{const m=n.progressMap.get(h.id);return!!(m&&m.stage>0&&m.stage<3&&!m.known)}),o=n.words.filter(h=>pt(n.progressMap.get(h.id)));e.innerHTML=`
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

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(n,s,{favWords:u,difficultWords:c,learningWords:p,learnedWords:o}):this.renderRetentionStatsAndHistory(n,s,{favCount:u.length,difficultCount:c.length,learningCount:p.length,learnedCount:o.length})}
        `,this.bindEvents(e,n,s,r,l,{favWords:u,difficultWords:c,learningWords:p,learnedWords:o})};r()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${t(n.message)}</p></div>`}}renderDailyNormCard(e,s){const a=s.profile?.daily_goal||null,d=Math.max(1,kt(e.words,e.progressMap));if(!a||this.choosingGoal){const $=j.prefs.lang,N=I=>A($,I);return`
        <section class="card srs-norm-card">
          <span class="badge warn">${t(N("home_daily_norm"))}</span>
          <h2 style="margin:10px 0 6px;font-size:22px">${t(N("srs_how_many_words"))}</h2>
          <p class="muted small" style="margin:0 0 14px">
            ${t(N("srs_pick_tier_sub"))}
          </p>

          <div class="srs-goals-grid">
            ${Fa.map(I=>{const R=I.goal===3?N("srs_tier_3"):I.goal===5?N("srs_tier_5"):I.goal===7?N("srs_tier_7"):N("srs_tier_10");return`
              <button
                type="button"
                class="srs-goal-card ${a===I.goal?"active":""}"
                data-pick-goal="${I.goal}"
              >
                <b style="font-size:18px">${t(R)}</b>
                <span style="font-weight:600">${I.goal} ${t(N("home_unit_words_day"))}</span>
                <span class="small muted">
                  ${t(N("srs_approx_min").replace("{m}",String(I.minutes)))} · ${Math.ceil(d/I.goal)} ${t(N("home_unit_days"))}
                </span>
              </button>
            `}).join("")}
          </div>

          ${a?`<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">${t(N("srs_cancel"))}</button></div>`:""}
        </section>
      `}const n=j.prefs.lang,l=$=>A(n,$),r=$=>l($===3?"srs_tier_3":$===5?"srs_tier_5":$===7?"srs_tier_7":"srs_tier_10"),c=$=>$==="intro"?l("srs_step_intro"):$==="speak"?l("srs_step_speak"):$==="practice"?l("srs_step_practice"):$==="review"?l("srs_step_review"):$==="final"?l("srs_step_final"):Ba[$]||$,u=e.words.filter($=>pt(e.progressMap.get($.id))).length,p=e.words.filter($=>Da(e.progressMap.get($.id))).length,o=We(e.words,e.progressMap,e.todayStr,999).length,h=e.todayLog,m=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${t(r(a))} · ${a} ${t(l("home_unit_words_day"))}</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">${t(l("srs_change_goal"))}</button>
      </div>
    `,g=`
      <p class="muted small" style="margin:12px 0 0">
        ${t(l("srs_total_learned"))}: <b style="color:var(--ink)">${u}</b> / ${e.words.length} · ${t(l("srs_due_today"))}: <b style="color:var(--ink)">${o}</b><br />
        ${t(l("srs_confirmed"))}: <b style="color:var(--ink)">${p}</b>
      </p>
      <div style="margin-top:8px">
        ${o>0?`<span class="badge ${o>st?"danger-badge":"warn"}">${t(l("srs_waiting_review"))}: <b>${o}</b></span>`:`<span class="badge ok">${t(l("srs_no_reviews"))}</span>`}
      </div>
      ${o>st?`<p class="muted small" style="margin:8px 0 0">
               ${t(l("srs_waiting_review"))}: ${o}
             </p>`:""}
    `;if(h?.completed_at){const $=kt(e.words,e.progressMap)>0&&o<=st;return`
        <section class="card srs-norm-card">
          ${m}
          <div style="margin-top:12px">
            <span class="badge ok">${t(l("srs_norm_done_badge"))}</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            ${h.new_ids.length} / ${h.review_ids.length}${h.accuracy!=null?` · ${h.accuracy}%`:""}
          </h3>
          ${g}
          ${$?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">${t(l("srs_extra_3"))}</button>
                 </div>`:""}
        </section>
      `}let f=0,_=0,b=[];if(h?(f=h.new_ids.length,_=h.review_ids.length,b=Ct(h.new_ids,h.review_ids).map($=>[c($),!!h.steps[$]])):(f=at(e.words,e.progressMap,ps(a,o)).length,_=We(e.words,e.progressMap,e.todayStr,ds[a]).length,b=Ct(Array.from({length:f},($,N)=>N),Array.from({length:_},($,N)=>N)).map($=>[c($),!1])),f===0&&_===0){const $=e.totalProgramWords>e.words.length;return`
        <section class="card srs-norm-card">
          ${m}
          <h3 style="margin:14px 0 4px">${$?"Все слова открытых уроков уже взяты в изучение!":"Все доступные слова программы освоены!"}</h3>
          <p class="muted small" style="margin:0">${$?"Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.":"Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра."}</p>
          ${g}
        </section>
      `}const L=b.filter(([,$])=>$).length,k=Math.max(1,b.length),q=2*Math.PI*34;return`
      <section class="card srs-norm-card">
        ${m}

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
                stroke-dasharray="${q*L/k} ${q}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${L}/${k}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              ${t(_>0?l("srs_today_plan_rev").replace("{n}",String(f)).replace("{r}",String(_)):l("srs_today_plan").replace("{n}",String(f)))}
            </h3>
            <p class="muted small" style="margin:0">${t(l("srs_pass_steps_hint"))}</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${b.map(([$,N])=>`
            <span class="srs-step-chip ${N?"done":""}">
              <i>${N?"✓":"•"}</i> ${t($)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${t(L>0?l("srs_continue_norm"):l("srs_start_norm"))}
        </button>

        ${g}
      </section>
    `}renderTrainingOfDayCard(e,s){const a=r=>A(j.prefs.lang,r),d=ms(e),n=!!e.todayTraining,l=d.length;return`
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
    `}renderPersonalDictionary(e,s,a){const d=this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:e.words,n=this.searchQuery.trim().toLowerCase(),l=n?d.filter(c=>c.ru.toLowerCase().includes(n)||c.ar_vocalized.includes(n)||c.ar_plain.includes(n)||c.root&&c.root.includes(n)||c.transcription&&c.transcription.toLowerCase().includes(n)):d,r=c=>A(j.prefs.lang,c);return`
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
          ${l.map(c=>{const u=e.progressMap.get(c.id),p=e.favorites.has(c.id);return this.renderWordCard(c,u,p,s.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,s,a,d){const n=c=>A(j.prefs.lang,c);let l=`<span class="badge">${t(n("srs_badge_new"))}</span>`;s?.known||s&&s.stage>=3?l=`<span class="badge ok">${t(n("srs_badge_learned"))}${s.interval_days?` · ${s.interval_days} ${t(n("home_unit_days"))}`:""}</span>`:s&&s.stage>0&&(l=`<span class="badge warn">${t(n("srs_badge_stage"))} ${s.stage}/5${s.next_review?` · ${t(n("srs_badge_rev"))} ${s.next_review.slice(5)}`:""}</span>`);const r=Tt(s)?`<span class="badge danger-badge">${t(n("srs_badge_hard"))}</span>`:"";return`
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

        <div class="ar vocab-ar">${t(ne(e.ar_vocalized,d))}</div>
        ${e.transcription?`<div class="small muted">[${t(Ft(e.transcription,j.prefs.lang))}]</div>`:""}
        <div class="vocab-ru">${t(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${t(Dt(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>${t(n("srs_root"))}: <b class="ar">${t(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>${t(n("srs_plural"))}: <b class="ar">${t(ne(e.plural_ar,d))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,s,a){const d=p=>A(j.prefs.lang,p),n=Math.max(1,e.words.length),l=Math.max(0,e.words.length-a.learningCount-a.learnedCount),r=e.history.filter(p=>p.is_correct).length,c=e.history.length>0?Math.round(r/e.history.length*100):100,u=new Map(e.words.map(p=>[p.id,p]));return`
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
                ${e.history.map(p=>{const o=p.word_id?u.get(p.word_id):void 0,h=new Date(p.reviewed_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                      <tr>
                        <td class="ar" style="font-size:21px">${t(o?ne(o.ar_vocalized,s.harakatMode):"—")}</td>
                        <td>${t(o?.ru||"—")}</td>
                        <td>${p.is_correct?`<span class="badge ok">${t(d("stat_res_ok"))}${p.rating===3?` · ${t(d("quiz_rate_easy"))}`:p.rating===1?` · ${t(d("quiz_rate_hard"))}`:""}</span>`:`<span class="badge danger-badge">${t(d("stat_res_err"))}</span>`}</td>
                        <td class="small muted">${p.stage_before??0} → <b>${p.stage_after??0}</b></td>
                        <td class="small muted">${t(h)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,s,a,d,n,l){e.querySelectorAll("[data-srs-sub]").forEach(u=>{u.addEventListener("click",()=>{this.subTab=u.dataset.srsSub||"dictionary",d()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",a.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,d()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,d()}),e.querySelectorAll("[data-pick-goal]").forEach(u=>{u.addEventListener("click",async()=>{if(!a.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",a.onRequireSignIn();return}const p=Number(u.dataset.pickGoal);try{await Wa(p),this.choosingGoal=!1,this.flash=s.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${p} ${Ha(p,["новое слово","новых слова","новых слов"])} в день!`,await n()}catch(o){this.flash=`Ошибка сохранения уровня: ${o.message}`,await n()}})});const r=()=>{const u=at(s.words,s.progressMap,3,s.todayLog?.new_ids??[]);if(!u.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,a);return}Ue.openDailyNorm({log:{student_id:a.studentId||"",day:s.todayStr,goal:3,new_ids:u.map(p=>p.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:s.words,harakatMode:a.harakatMode,currentStreak:a.profile?.streak??0,onFinished:n})};e.querySelector("#srs-start-extra")?.addEventListener("click",r),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!a.studentId||!a.profile?.daily_goal){a.onRequireSignIn();return}try{let u=s.todayLog;if(!u){const p=a.profile.daily_goal,o=We(s.words,s.progressMap,s.todayStr,999).length,h=at(s.words,s.progressMap,ps(p,o)),m=We(s.words,s.progressMap,s.todayStr,ds[p]);u=await Ua(h.map(g=>g.id),m.map(g=>g.id))}Ue.openDailyNorm({log:u,extraMode:!1,allWords:s.words,harakatMode:a.harakatMode,currentStreak:a.profile.streak,onFinished:n,onStartExtra:kt(s.words,s.progressMap)>u.new_ids.length?r:void 0})}catch(u){this.flash=`Не удалось запустить норму: ${u.message}`,await n()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const u=ms(s);u.length&&Ue.openWorkout({title:A(j.prefs.lang,"srs_train_badge"),targetWords:u,allWords:s.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!s.todayTraining,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-filter]").forEach(u=>{u.addEventListener("click",()=>{this.filter=u.dataset.dictFilter||"all",d()})});const c=e.querySelector("#srs-dict-search");c?.addEventListener("input",()=>{this.searchQuery=c.value;const u=c.selectionStart??this.searchQuery.length;d();const p=e.querySelector("#srs-dict-search");p&&(p.focus(),p.setSelectionRange(u,u))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const p=(this.filter==="favorites"?l.favWords:this.filter==="difficult"?l.difficultWords:this.filter==="learning"?l.learningWords:this.filter==="learned"?l.learnedWords:s.words).slice(0,12);p.length<2||Ue.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:p,allWords:s.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-say]").forEach(u=>{u.addEventListener("click",()=>{const p=s.words.find(o=>o.id===Number(u.dataset.dictSay));p&&ee.speakArabic(p.ar_vocalized,"m",p.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(u=>{u.addEventListener("click",async()=>{const p=Number(u.dataset.toggleFav),o=s.favorites.has(p),h=await Vs(a.studentId,p,o);h?s.favorites.add(p):s.favorites.delete(p),u.textContent=h?"★":"☆",u.classList.toggle("fav-active",h)})})}}async function yn(i,e){let s={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},a=null,d=[],n={},l=null,r={};const c=async()=>{s=await vi(e.studentId),n={};for(const[p,o]of Object.entries(s.writtenSubs))o.files?.length&&(n[p]=await ea(o.files))},u=()=>{if(a){const p=a;i.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${t(Pe[p.type])}</span>
              <h3 style="margin:6px 0 0">${t(p.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,i.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{a=null,u()});const o=i.querySelector("#hw-runner-slot");o&&new Je().mount(o,{exercises:d,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(h,m)=>{await yi(p.id,h,m),a=null,l=`✓ Домашнее задание «${p.title}» сдано (${h}%)! Начислено +25 XP за первое выполнение.`,await c(),u(),await e.onChanged()}});return}i.innerHTML=`
      ${l?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(l)}</b></div>`:""}

      <div class="srs-top-cards" style="margin-bottom:16px">
        <!-- Мои группы + Вход по коду приглашения -->
        <section class="card">
          <h3 style="margin:0 0 8px">${t(A(j.prefs.lang,"hw_group_title"))}</h3>
          ${s.groups.length===0?`<p class="small muted" style="margin:0 0 12px">
                   ${t(A(j.prefs.lang,"hw_group_solo_desc"))}
                 </p>`:`
                <div class="list-stack" style="margin-bottom:12px">
                  ${s.groups.map(p=>`
                    <div class="admin-item-row" style="padding:10px 12px">
                      <div>
                        <b>${t(p.name)}</b>
                        <div class="small muted">${t(it(p.section))}</div>
                      </div>
                      <button type="button" class="btn outline sm" data-leave-group="${p.id}" data-group-name="${t(p.name)}">Выйти</button>
                    </div>
                  `).join("")}
                </div>
                <p class="small muted" style="margin:0 0 8px">Присоединиться к ещё одной группе:</p>
              `}
          <form id="join-group-form" class="row">
            <input
              name="code"
              placeholder="${t(A(j.prefs.lang,"hw_group_code_ph"))}"
              maxlength="12"
              class="admin-select"
              style="width:170px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">${t(A(j.prefs.lang,"hw_group_join"))}</button>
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
            ${s.assignments.map(p=>{const o=s.groups.find(m=>m.id===p.group_id)?.name||"Группа";if(p.type==="written"){const m=s.writtenSubs[p.id],g=n[p.id]??[],f=s.refs[p.id],_=m?m.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':m.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${t(o)}</span>
                          <span class="badge">${t(Pe[p.type])}</span>
                          ${p.due_date?`<span class="small muted">Срок: <b>${t(p.due_date)}</b></span>`:""}
                        </div>
                        ${_}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${t(p.title)}</h4>
                      ${p.instructions?`<p class="small muted" style="margin:0 0 10px">${t(p.instructions)}</p>`:""}

                      ${m?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>Комментарий преподавателя:</b> ${t(m.teacher_comment)}
                             </div>`:""}

                      ${m&&f?`<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>🔑 Эталон для самопроверки:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${t(f)}</div>
                             </div>`:""}

                      ${g.length?`<div class="small muted" style="margin-bottom:6px">Ваши загруженные фото тетради (${g.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${g.map(b=>b.name.toLowerCase().endsWith(".pdf")?`<a href="${t(b.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${t(b.name)}</a>`:`<a href="${t(b.url)}" target="_blank" rel="noopener">
                                          <img src="${t(b.url)}" alt="${t(b.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
                                        </a>`).join("")}
                             </div>`:""}

                      ${r[p.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>${t(r[p.id])}</b>
                             </div>`:""}

                      <details ${!m||m.status==="redo"?"open":""}>
                        <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                          ${m?"Обновить ответ или прикрепить новые фото тетради":"✍️ Сдать письменную работу / фото тетради (+25 XP)"}
                        </summary>
                        <form class="form-submit-written" data-asg-id="${p.id}" style="margin-top:10px">
                          <div class="field">
                            <label class="small">Письменный ответ или комментарий к работе</label>
                            <textarea
                              name="note"
                              rows="2"
                              class="admin-textarea"
                              placeholder="Можете написать арабский текст или комментарий к фото тетради..."
                            >${t(m?.note||"")}</textarea>
                          </div>
                          <div class="field">
                            <label class="small">Фото тетради или PDF (до 10 файлов, до 10 МБ)</label>
                            <input type="file" name="files" accept="image/jpeg,image/png,image/webp,application/pdf" multiple />
                          </div>
                          <button type="submit" class="btn sm">Отправить работу преподавателю</button>
                        </form>
                      </details>
                    </div>
                  `}const h=s.quizSubs[p.id];return`
                  <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                    <div class="row" style="justify-content:space-between;margin-bottom:6px">
                      <div class="row" style="gap:6px">
                        <span class="badge">${t(o)}</span>
                        <span class="badge">${t(Pe[p.type])}</span>
                        ${p.due_date?`<span class="small muted">Срок: <b>${t(p.due_date)}</b></span>`:""}
                      </div>
                      ${h?`<span class="badge ok">✓ Сдано: ${h.score}%</span>`:`<span class="badge">Вопросов: ${p.question_count}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${t(p.title)}</h4>
                    ${p.instructions?`<p class="small muted" style="margin:0 0 10px">${t(p.instructions)}</p>`:""}
                    ${h?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${t(h.teacher_comment)}
                           </div>`:""}
                    ${r[p.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>${t(r[p.id])}</b>
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${p.id}">
                      ${h?"Пройти повторно для улучшения балла":"▶ Начать выполнение (+25 XP)"}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,i.querySelectorAll("[data-leave-group]").forEach(p=>{p.addEventListener("click",async()=>{const o=p.dataset.leaveGroup||"",h=p.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${h}»?`)&&(await fi(o),l=`Вы покинули группу «${h}».`,await c(),u(),await e.onChanged())})}),i.querySelectorAll("[data-start-hw-quiz]").forEach(p=>{p.addEventListener("click",async()=>{const o=p.dataset.startHwQuiz||"",h=s.assignments.find(m=>m.id===o);if(h){p.setAttribute("disabled","true"),p.textContent="Загрузка заданий…";try{delete r[o];const m=await bi(o);if(!m.length){r[o]="В выбранном уроке пока нет опубликованных тестовых упражнений.",u();return}a=h,d=m,u()}catch(m){r[o]=`Ошибка загрузки задания: ${m.message}`,u()}}})}),i.querySelectorAll(".form-submit-written").forEach(p=>{p.addEventListener("submit",async o=>{o.preventDefault();const h=p.dataset.asgId||"",m=p.querySelector('textarea[name="note"]'),g=p.querySelector('input[type="file"]'),f=p.querySelector('button[type="submit"]'),_=(m?.value||"").trim(),b=g?.files,L=s.writtenSubs[h]?.files??[];if(!_&&(!b||b.length===0)&&L.length===0){r[h]="Напишите ответ или прикрепите хотя бы одно фото тетради.",u();return}f&&(f.disabled=!0,f.textContent="Загрузка файлов в защищённое хранилище…");try{let k=[...L];if(b&&b.length>0){const q=await _i(e.studentId,h,b);k=[...L,...q].slice(-10)}await wi({assignmentId:h,note:_,files:k}),r[h]="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await c(),u(),await e.onChanged()}catch(k){r[h]=`Не удалось отправить работу: ${k.message}`,u()}})})};await c(),u()}const _n={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function wn(i,e){const s=e.profile,a=e.overview,d=Ut(s?.tz||"Europe/Moscow"),n=`cabinet_snap:${e.userId}`;let l={lp:[],wp:[],att:[],xp:[],day:null};if(ae())try{const[T,M,G,E,D]=await Promise.all([w.from("lesson_progress").select("*").eq("student_id",e.userId),w.from("word_progress").select("*").eq("student_id",e.userId),w.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),w.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),w.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",d).maybeSingle()]);l={lp:T.data??[],wp:M.data??[],att:G.data??[],xp:E.data??[],day:D.data??null},Ye(n,l)}catch{l=await _e(n)??l}else l=await _e(n)??l;const r={data:l.lp},c={data:l.wp},u={data:l.att},p={data:l.xp};l.day;const o=Bt(),h=r.data??[],m=(a?.lessons??[]).filter(T=>T.status==="published"),g=new Set(m.map(T=>T.id)),f=new Set,_=new Set;for(const[T,M]of Object.entries(o)){const G=Number(T);g.has(G)&&(M.best_score>=me&&f.add(G),M.golden&&_.add(G))}for(const T of h)g.has(T.lesson_id)&&((T.best_score>=me||T.completed_at)&&f.add(T.lesson_id),T.golden&&_.add(T.lesson_id));const b=Math.max(1,m.length),L=Math.min(100,Math.round(f.size/b*100)),k=c.data??[],q=k.filter(T=>pt(T)).length,$=k.filter(T=>T.stage>0&&T.stage<3&&!T.known).length,N=u.data??[],I=N.filter(T=>T.passed&&T.exams?.scope!=="placement").length,R=p.data??[],B=R.filter(T=>T.day===d).reduce((T,M)=>T+M.amount,0),V=a?.levels.find(T=>T.id===s?.current_level_id)||a?.levels.find(T=>T.number===1)||a?.levels.find(T=>T.number===0)||null,z=a?.modules.find(T=>T.id===s?.current_module_id)||a?.modules.find(T=>T.level_id===V?.id)||null,F=j.prefs.lang,y=T=>A(F,T),x=T=>T==="norm"?y("src_norm"):T==="training"?y("src_training"):T==="lesson_check"?y("src_lesson"):T==="skill"?y("src_skill"):T==="exam"?y("src_exam"):T==="hw"?y("src_hw"):_n[T]||T,S=[{title:y("ach_1_t"),sub:y("ach_1_s"),unlocked:f.size>=1},{title:y("ach_2_t"),sub:y("ach_2_s"),unlocked:_.size>=1},{title:y("ach_3_t"),sub:y("ach_3_s"),unlocked:(s?.streak??0)>=3},{title:y("ach_4_t"),sub:y("ach_4_s"),unlocked:q>=25},{title:y("ach_5_t"),sub:y("ach_5_s"),unlocked:I>=1},{title:y("ach_6_t"),sub:y("ach_6_s"),unlocked:f.size>=12}],O=s?.role==="teacher"||s?.role==="admin",X=s?.role==="admin",re=X?y("role_admin"):s?.role==="teacher"?y("role_teacher"):y("role_student");i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

    <!-- Шапка профиля -->
    <section class="card" style="margin-bottom:16px">
      <div>
        <div class="row" style="gap:8px">
          <span class="badge ok">${t(s?.study_mode==="group"?y("prof_mode_group"):y("prof_mode_solo"))}</span>
          <span class="badge">${t(re)}</span>
        </div>
        <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${t(s?.full_name||e.userEmail)}</h1>
        <p class="small muted" style="margin:0">${t(e.userEmail)}</p>
        <p class="small muted" style="margin:4px 0 0">
          ${t(y("home_cur_level"))}: <b style="color:var(--ink)">${t(V?.title||"L1")}</b>
          ${z?` · ${t(y("study_module_word"))}: <b style="color:var(--ink)">${t(z.title)}</b>`:""}
        </p>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>${t(y("prof_total_prog"))}</span>
          <b>${f.size} / ${m.length} (${L}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${L}%"></div></div>
      </div>
    </section>

    ${O?`
      <!-- Ролевая панель управления (отображается ТОЛЬКО преподавателю и администратору — п. 5 ТЗ) -->
      <section class="card" style="margin-bottom:16px;border-color:var(--brand)">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div>
            <span class="badge ok">${t(y("prof_staff_badge"))}</span>
            <h3 style="margin:8px 0 4px">${t(y(X?"prof_staff_title_admin":"home_btn_teacher"))}</h3>
            <p class="small muted" style="margin:0">
              ${t(y(X?"prof_staff_desc_admin":"prof_staff_desc_teacher"))}
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${ta} <span>${t(y("home_btn_teacher"))}</span>
            </button>
            ${X?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${sa} <span>${t(y("home_btn_admin"))}</span>
                   </button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Статистика обучения -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">${t(y("home_lessons_passed"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${f.size}</div>
        <div class="small muted">${t(y("prof_golden_lessons"))}: <b>${_.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(y("prof_vocab_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--ok);margin:4px 0">${q}</div>
        <div class="small muted">${t(y("prof_vocab_sub"))}: <b>${$}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(y("prof_exams_title"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${I}</div>
        <div class="small muted">${t(y("prof_exams_sub"))}: <b>${N.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(y("prof_activity_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${s?.streak??0} ${t(y("home_unit_days"))}</div>
        <div class="small muted">${t(y("prof_activity_sub").replace("{x}",String(s?.xp??0)).replace("{t}",String(B)))}</div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">${t(y("prof_achievements"))}</h3>
        <span class="badge ok">${t(y("prof_opened_of"))}: ${S.filter(T=>T.unlocked).length} / ${S.length}</span>
      </div>
      <div class="ach-grid">
        ${S.map(T=>`
          <div class="ach-chip ${T.unlocked?"unlocked":""}">
            <div class="ach-dot">${T.unlocked?"✓":"•"}</div>
            <div>
              <div class="ach-title">${t(T.title)}</div>
              <div class="small muted">${t(T.sub)}</div>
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
          <span style="font-size:18px;font-weight:800">${t(y("prof_history_title"))}</span>
          <span class="badge">${R.length} ▾</span>
        </summary>
        <div style="margin-top:12px">
          ${R.length===0&&N.length===0?`<p class="small muted" style="margin:0">${t(y("prof_history_empty"))}</p>`:`
            <div class="list-stack" id="cab-history-list">
              ${R.map((T,M)=>{const G=new Date(T.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                    <div class="admin-item-row" ${M>=5?'data-hist-extra="1" style="display:none;padding:10px 12px"':'style="padding:10px 12px"'}>
                      <div>
                        <b>${t(x(T.source))}</b>
                        <div class="small muted">${t(G)}</div>
                      </div>
                      <span class="badge ok">+${T.amount} XP</span>
                    </div>
                  `}).join("")}
            </div>
            ${R.length>5?`<button type="button" class="btn outline sm" id="cab-history-more" style="margin-top:10px;width:100%">Показать все (${R.length})</button>`:""}
          `}
        </div>
      </details>
    </section>
  `,i.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),i.querySelector("#cab-history-more")?.addEventListener("click",T=>{i.querySelectorAll('[data-hist-extra="1"]').forEach(M=>{M.style.display=""}),T.currentTarget.remove()});const J=i.querySelector("#student-groups-hw-slot");J&&await yn(J,{studentId:e.userId,harakatMode:s?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}function ue(i,e){let s=A(document.documentElement.lang,i);if(e)for(const[a,d]of Object.entries(e))s=s.replace(`{${a}}`,d);return s}class $n{selectedIndex=0;selectedForm="isolated";mount(e,s){const a=s.letters??[],d=s.harakat??[],n=s.audio_map??{};if(!a.length){e.innerHTML=`<p class="muted">${t(ue("alpha_empty"))}</p>`;return}const l=()=>{const r=a[this.selectedIndex]||a[0],c=[["isolated",ue("alpha_form_isolated")],["initial",ue("alpha_form_initial")],["medial",ue("alpha_form_medial")],["final",ue("alpha_form_final")]],u=r.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${a.map((o,h)=>`
            <button type="button" class="alpha-tab ${h===this.selectedIndex?"active":""}" data-letter-idx="${h}">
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
                  ${t(r.connects_left?ue("alpha_connects_both"):ue("alpha_no_connect_left"))}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">${t(ue("alpha_sound_prefix"))}: ${t(r.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${t(r.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">${t(ue("alpha_positions_title"))}</div>
              <div class="forms-grid">
                ${c.map(([o,h])=>`
                  <button type="button" class="form-box ${this.selectedForm===o?"active":""}" data-form-key="${o}">
                    <span class="ar form-glyph">${t(r.forms[o])}</span>
                    <span class="small muted">${t(h)}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">${t(ue("alpha_syllables_title"))}</div>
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
              <h3 style="margin:0">${t(ue("alpha_tracing_title"))}</h3>
              <p class="small muted" style="margin:2px 0 0">${t(ue("alpha_tracing_hint",{g:u}))}</p>
            </div>
            <div class="row">
              <button type="button" class="btn outline sm" id="canvas-clear">${t(ue("alpha_clear_sheet"))}</button>
            </div>
          </div>
          <div class="canvas-wrap">
            <canvas id="trace-canvas" width="640" height="220"></canvas>
          </div>
        </div>

        ${d.length?`
          <h3 style="margin:22px 0 10px">${t(ue("alpha_harakat_title"))}</h3>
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
      `,e.querySelectorAll("[data-letter-idx]").forEach(o=>{o.addEventListener("click",()=>{this.selectedIndex=Number(o.dataset.letterIdx||0),this.selectedForm="isolated",l()})}),e.querySelectorAll("[data-form-key]").forEach(o=>{o.addEventListener("click",()=>{this.selectedForm=o.dataset.formKey||"isolated",l()})}),e.querySelectorAll("[data-speak]").forEach(o=>{o.addEventListener("click",()=>{const h=o.dataset.speak||"";ee.speakArabic(h,"m",n[h]||null)})});const p=e.querySelector("#trace-canvas");p&&(this.initTracingCanvas(p,u),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(p,u)}))};l()}initTracingCanvas(e,s){const a=e.getContext("2d");if(!a)return;const d=e.width,n=e.height;a.clearRect(0,0,d,n),a.save(),a.strokeStyle="rgba(15, 110, 86, 0.25)",a.setLineDash([8,6]),a.lineWidth=2,a.beginPath(),a.moveTo(32,n*.68),a.lineTo(d-32,n*.68),a.stroke(),a.setLineDash([]),a.fillStyle="rgba(15, 110, 86, 0.55)",a.font="600 13px Manrope, sans-serif",a.textAlign="right",a.fillText(ue("alpha_rtl_arrow"),d-36,26),a.fillStyle="rgba(15, 110, 86, 0.16)",a.font='700 126px "Noto Naskh Arabic", "Amiri", serif',a.textAlign="center",a.textBaseline="alphabetic",a.direction="rtl",a.fillText(s,d/2,n*.68),a.restore();let l=!1;const r=u=>{const p=e.getBoundingClientRect();return{x:(u.clientX-p.left)*e.width/p.width,y:(u.clientY-p.top)*e.height/p.height}};e.onpointerdown=u=>{l=!0,e.setPointerCapture(u.pointerId);const p=r(u);a.strokeStyle="#0f6e56",a.lineWidth=7,a.lineCap="round",a.lineJoin="round",a.beginPath(),a.moveTo(p.x,p.y)},e.onpointermove=u=>{if(!l)return;const p=r(u);a.lineTo(p.x,p.y),a.stroke()};const c=()=>{l=!1};e.onpointerup=c,e.onpointercancel=c}}class xn{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;playingSectionId=null;activeLineId=null;mount(e,s){this.harakat=s.initialHarakat,this.tab="main",this.rootFilter=null;const{bundle:a}=s,d=a.lesson.lesson_type==="alphabet",n=a.sections.some(h=>h.kind==="dialog"),l=a.sections.some(h=>h.kind==="text")||a.lesson.lesson_type==="reading",r=j.prefs.lang,c=h=>A(r,h),u=c(d?"les_tab_alphabet":l&&!n?"les_tab_reading":l&&n?"les_tab_dialog_text":"les_tab_dialog"),p=new Map(s.characters.map(h=>[h.id,h])),o=()=>{ee.stop(),this.playingSectionId=null,this.activeLineId=null;const h=[["main",u],["vocabulary",`${c("les_tab_vocab")} (${a.words.length})`],["grammar",c("les_tab_grammar")],["exercises",`${c("les_tab_exercises")} (${a.exercises.length})`],["final_check",c("les_tab_final")]];e.innerHTML=`
        <div class="lesson-topbar">
          <button type="button" class="btn outline sm" id="lesson-back">${t(c("les_back"))}</button>
          <div class="row">
            <div class="seg-group" role="group">
              ${[["full",c("les_harakat_full")],["endings",c("les_harakat_endings")],["plain",c("les_harakat_plain")]].map(([g,f])=>`<button type="button" class="seg-btn ${this.harakat===g?"active":""}" data-harakat="${g}">${t(f)}</button>`).join("")}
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
          ${a.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${t(ne(a.lesson.title_ar,this.harakat))}</div>`:""}
          ${a.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${t(a.lesson.summary)}</p>`:""}
        </section>

        ${a.sources.length?this.renderIslamicSources(a.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${h.map(([g,f])=>`<button type="button" class="ltab ${this.tab===g?"active":""}" data-ltab="${g}">${f}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{ee.stop(),s.onBack()}),e.querySelectorAll("[data-harakat]").forEach(g=>{g.addEventListener("click",()=>{this.harakat=g.dataset.harakat||"full",o()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,o()}),e.querySelectorAll("[data-ltab]").forEach(g=>{g.addEventListener("click",()=>{this.tab=g.dataset.ltab||"main",o()})}),e.querySelectorAll("[data-speak-source]").forEach(g=>{g.addEventListener("click",()=>{const f=g.dataset.speakSource||"",_=g.dataset.sourceAudio||null,b=g.dataset.sourceType==="quran";ee.speakArabic(f,"m",_,!b)})});const m=e.querySelector("#lesson-tab-body");if(m)if(this.tab==="main")if(d){const g=a.sections.find(f=>f.kind==="alphabet");new $n().mount(m,g?.config||{})}else this.renderDialogs(m,a,p);else this.tab==="vocabulary"?this.renderVocabulary(m,a,s.studentId,s):this.tab==="grammar"?this.renderGrammar(m,a):this.tab==="exercises"?new Je().mount(m,{exercises:a.exercises,harakatMode:this.harakat,finalCheckMode:!1}):this.tab==="final_check"&&this.renderFinalCheck(m,s)};o()}renderIslamicSources(e){return e.map(s=>{let a=s.title;const d=j.prefs.lang;if(s.source_type==="quran"&&s.surah_name_ru&&s.ayah_from){const n=s.ayah_to&&s.ayah_to!==s.ayah_from?`${s.ayah_from}–${s.ayah_to}`:`${s.ayah_from}`;a=A(d,"les_quran_cite").replace("{num}",String(s.surah_number??"")).replace("{name}",s.surah_name_ru).replace("{ayah}",n)}else if(s.source_type==="hadith"&&s.collection_name){const n=s.authenticity_grade==="sahih"?A(d,"les_hadith_sahih"):s.authenticity_grade||"";a=A(d,"les_hadith_cite").replace("{col}",s.collection_name).replace("{num}",s.hadith_number?`, № ${s.hadith_number}`:"").replace("{grade}",n)}return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">${t(A(j.prefs.lang,"les_source_verified"))}</span>
                ${s.source_type==="quran"?`<span class="badge">${t(A(j.prefs.lang,"les_reciter_husary"))}</span>`:""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${t(s.ar_text)}"
                data-source-audio="${t(s.audio_url||"")}"
                data-source-type="${t(s.source_type)}"
              >
                ${oe} <span>${t(A(j.prefs.lang,"les_listen"))}</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${t(ne(s.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${t(s.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${t(a)}</div>
          </aside>
        `}).join("")}renderDialogs(e,s,a){const d=s.sections.filter(u=>u.kind==="dialog"||u.kind==="text"),n=s.lesson.lesson_type==="reading",l=d.length>0?d.map(u=>({id:u.id,kind:u.kind==="text"||n?"text":"dialog",title:u.title,titleAr:u.title_ar,lines:s.lines.filter(p=>p.section_id===u.id)})):[{id:0,kind:n?"text":"dialog",title:n?"Текст для чтения":"Диалог урока",titleAr:null,lines:s.lines}],r=l.every(u=>u.kind==="text"),c=()=>{const u=j.prefs.lang,p=o=>A(u,o);e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${t(p(r?"les_reading_hint":"les_dialog_hint"))}
        </p>
        ${l.map(o=>o.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${t(o.title)}</h3>
                      ${o.titleAr?`<div class="ar small muted">${t(ne(o.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">${t(p("les_tr_paragraph"))}</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">${t(p("les_tr_sentences"))}</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===o.id?"gold":""}" data-play-scene="${o.id}">
                        ${this.playingSectionId===o.id?`${as} <span>${t(p("les_stop"))}</span>`:`${is} <span>${t(p("les_play_all_text"))}</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${o.lines.map((h,m)=>`
                            <div class="reading-sentence-row ${this.activeLineId===h.id?"speaking":""}" data-line-id="${h.id}">
                              <div class="reading-sentence-num">${m+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${t(ne(h.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${t(h.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${o.lines.map(h=>`<span class="reading-sentence ${this.activeLineId===h.id?"speaking":""}" data-line-id="${h.id}" title="Нажмите, чтобы прослушать это предложение">${t(ne(h.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>${t(p("les_tr_divider"))}</span></div>
                        <div class="reading-tr-prose">
                          ${o.lines.map(h=>`<span class="reading-tr-sentence ${this.activeLineId===h.id?"speaking":""}" data-line-id="${h.id}">${t(h.ru)}</span>`).join(" ")}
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
                    ${o.titleAr?`<div class="ar small muted">${t(ne(o.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===o.id?"gold":""}" data-play-scene="${o.id}">
                    ${this.playingSectionId===o.id?`${as} <span>${t(p("les_stop"))}</span>`:`${is} <span>${t(p("les_play_all_dialog"))}</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${o.lines.map(h=>{const m=h.character_id?a.get(h.character_id):void 0,g=m?.name_ru||"",f=h.speaker_name_ar||m?.name_ar||"",_=this.activeLineId===h.id;return`
                        <div class="dlg-line slot-${h.speaker_slot} ${_?"speaking":""}" data-line-id="${h.id}">
                          <div class="dlg-avatar slot-${h.speaker_slot}">
                            <span class="ar">${t((f||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${t(g)}</span>
                              ${f?`<span class="ar small muted">${t(ne(f,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${t(ne(h.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${t(h.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(o=>{o.addEventListener("click",()=>{this.readingTrMode=o.dataset.trMode||"paragraph",c()})}),e.querySelectorAll("[data-line-id]").forEach(o=>{o.addEventListener("click",()=>{const h=Number(o.dataset.lineId),m=s.lines.find(g=>g.id===h);m&&(this.playingSectionId=null,this.activeLineId=m.id,c(),ee.speakArabic(m.ar_vocalized,m.voice,m.audio_url).then(()=>{this.activeLineId===m.id&&(this.activeLineId=null,c())}))})}),e.querySelectorAll("[data-play-scene]").forEach(o=>{o.addEventListener("click",()=>{const h=Number(o.dataset.playScene);if(this.playingSectionId===h){ee.stop(),this.playingSectionId=null,this.activeLineId=null,c();return}const m=l.find(g=>g.id===h);m&&(this.playingSectionId=h,ee.playDialogSequence(m.lines,g=>{this.activeLineId=g,g===null&&(this.playingSectionId=null),c()}))})})};c()}renderVocabulary(e,s,a,d){const n=[...new Set(s.words.map(o=>o.root).filter(o=>!!o))],l=this.rootFilter?s.words.filter(o=>o.root===this.rootFilter):s.words,r=ut(),c=d?.practicedWordIds??new Set,u=s.words.filter(o=>c.has(o.id)).length,p=o=>A(j.prefs.lang,o);e.innerHTML=`
      ${s.words.length>0&&d?.onPracticeLessonWords?`
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <b>${t(p("les_vocab_practice_title"))}</b>
            <div class="small muted"><b>${u}</b> / <b>${s.words.length}</b> (≥ 70%)</div>
          </div>
          <button type="button" class="btn sm" id="lesson-practice-words">${t(p("les_vocab_practice_btn"))}</button>
        </div>
      `:""}
      ${n.length?`
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">${t(p("les_roots_nav"))}</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter===null?"active":""}" data-root="">${t(p("srs_filter_all"))} (${s.words.length})</button>
            ${n.map(o=>`<button type="button" class="seg-btn ${this.rootFilter===o?"active":""}" data-root="${t(o)}"><span class="ar">${t(o)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${l.map(o=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${o.part_of_speech?`<span class="badge">${t(Dt(o.part_of_speech))}</span>`:""}
                ${o.gender?`<span class="badge">${t(A(j.prefs.lang,o.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
                ${c.has(o.id)?`<span class="badge ok">${t(p("les_in_practice"))}</span>`:""}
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

            <div class="ar vocab-ar">${t(ne(o.ar_vocalized,this.harakat))}</div>
            ${o.transcription?`<div class="small muted">[${t(Ft(o.transcription,j.prefs.lang))}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${t(o.ru)}</div>`:""}

            <div class="vocab-meta">
              ${o.plural_ar?`<div><span class="muted">${t(p("srs_plural"))}:</span> <span class="ar" style="font-size:18px">${t(ne(o.plural_ar,this.harakat))}</span></div>`:""}
              ${o.root?`<div><span class="muted">${t(p("srs_root"))}:</span> <button type="button" class="link-chip ar" data-root="${t(o.root)}">${t(o.root)}</button></div>`:""}
            </div>

            ${o.grammar_notes?`<p class="small muted" style="margin:8px 0 0" dir="ltr">${this.renderMixedArabic(o.grammar_notes)}</p>`:""}

            ${o.examples.length?`
              <div class="vocab-examples">
                ${o.examples.map(h=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${t(h.ar_vocalized)}" data-speak-we-url="${t(h.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${t(ne(h.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${oe}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${t(h.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{d?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(o=>{o.addEventListener("click",()=>{const h=o.dataset.root||"";this.rootFilter=h||null,this.renderVocabulary(e,s,a,d)})}),e.querySelectorAll("[data-fav-word]").forEach(o=>{o.addEventListener("click",async()=>{const h=Number(o.dataset.favWord),m=await Vs(a,h,r.has(h));m?r.add(h):r.delete(h),o.textContent=m?"★":"☆",o.classList.toggle("fav-active",m)})}),e.querySelectorAll("[data-speak-word]").forEach(o=>{o.addEventListener("click",()=>{const h=Number(o.dataset.speakWord),m=s.words.find(g=>g.id===h);m&&ee.speakArabic(m.ar_vocalized,"m",m.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(o=>{o.addEventListener("click",()=>{const h=o.dataset.speakWe||"",m=o.dataset.speakWeUrl||null;ee.speakArabic(h,"m",m)})})}renderGrammar(e,s){if(!s.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=s.grammar.map(a=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${t(a.title)}</h2>
        ${a.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${t(a.title_ar)}</div>`:""}
        <div class="gram-prose">${ha(a.explanation_md)}</div>

        ${(a.tables_json||[]).map(d=>`
          <div class="table-wrap" style="margin-top:16px">
            ${d.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${t(d.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${d.headers.map(n=>`<th>${t(n)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${d.rows.map(n=>`<tr>${n.map(l=>{const r=/[\u0600-\u06FF]/.test(l),c=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(l);return r&&!c?`<td class="ar" dir="rtl" style="font-size:20px">${t(ne(l,this.harakat))}</td>`:r?`<td dir="ltr">${this.renderMixedArabic(l)}</td>`:`<td>${t(l)}</td>`}).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(a.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">${t(A(j.prefs.lang,"les_gram_compare"))}</h3>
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
          <h3 style="margin:18px 0 8px">${t(A(j.prefs.lang,"les_gram_examples"))}</h3>
          <div class="list-stack">
            ${a.examples_json.map(d=>`
              <div class="gram-example" data-speak-gram="${t(d.ar)}" data-speak-gram-url="${t(d.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${t(ne(d.ar,this.harakat))}</div>
                  <span class="muted">${oe}</span>
                </div>
                <div class="muted small">${t(d.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(a=>{a.addEventListener("click",()=>{ee.speakArabic(a.dataset.speakGram||"","m",a.dataset.speakGramUrl||null)})})}renderFinalCheck(e,s){const a=n=>A(j.prefs.lang,n),d=s.bundle.exercises.filter(n=>n.type!=="pronunciation_repeat");e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">${t(a("les_final_title"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ≥ <b>${me}%</b> (≥ <b>90%</b> — ${t(a("study_golden"))})
        </p>
        <button type="button" class="btn gold" id="start-final-check">${t(a("les_final_start"))} (${d.length})</button>
      </div>
      <div id="final-runner-slot"></div>
    `,e.querySelector("#start-final-check")?.addEventListener("click",()=>{const n=e.querySelector("#final-runner-slot");n&&new Je().mount(n,{exercises:d,harakatMode:this.harakat,finalCheckMode:!0,onComplete:async(l,r)=>{await ga(s.studentId,s.bundle.lesson.id,l,r.map(o=>({prompt:o.prompt,yours:o.yours,expected:o.expected}))),await s.onProgressUpdated();const c=l>=me,u=j.prefs.lang,p=document.createElement("div");p.className="card",p.style.marginBottom="14px",p.style.borderColor=c?"var(--ok)":"var(--danger)",p.innerHTML=`
            <span class="badge ${c?"ok":"danger-badge"}">
              ${t((c?A(u,"les_passed_badge"):A(u,"les_failed_badge")).replace("{pct}",String(l)).replace("{need}",String(me)))}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${t((c?A(u,"les_passed_desc"):A(u,"les_failed_desc")).replace("{need}",String(me)))}
            </p>
            <div class="row" style="gap:8px">
              ${s.bundle.words.length>0&&s.onPracticeLessonWords?`<button type="button" class="btn sm" id="final-practice-words">${t(A(u,"les_practice_words_btn"))}</button>`:""}
              <button type="button" class="btn outline sm" id="final-back-module">${t(A(u,"les_back_module_btn"))}</button>
            </div>
          `,n.prepend(p),p.querySelector("#final-practice-words")?.addEventListener("click",()=>{s.onPracticeLessonWords?.()}),p.querySelector("#final-back-module")?.addEventListener("click",()=>{ee.stop(),s.onBack()})}})})}renderMixedArabic(e){const s=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;let a="",d=0;for(const n of e.matchAll(s)){const l=n.index??0;l>d&&(a+=t(e.slice(d,l))),a+=`<span class="ar-inline" dir="rtl">${t(ne(n[0],this.harakat))}</span>`,d=l+n[0].length}return d<e.length&&(a+=t(e.slice(d))),a}renderCompareSide(e){const s=/[\u0600-\u06FF]/.test(e),a=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(e);return s&&!a?`<div class="ar" dir="rtl" style="font-size:20px">${t(ne(e,this.harakat))}</div>`:s?`<div dir="ltr" style="font-size:15px;line-height:1.5">${this.renderMixedArabic(e)}</div>`:`<div style="font-size:15px">${t(e)}</div>`}}const As='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',kn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';function ia(i){return`ar_inbox_cache_${i}`}function Sn(i){try{const e=localStorage.getItem(ia(i));if(!e)return null;const s=JSON.parse(e);return Array.isArray(s)?s:null}catch{return null}}function qe(i,e){try{localStorage.setItem(ia(i),JSON.stringify(e))}catch{}}async function na(i){document.getElementById("ar-notif-backdrop")?.remove();const e=Sn(i.studentId);let s=e?[...e]:[];const a=document.createElement("div");a.id="ar-notif-backdrop",a.className="settings-backdrop",a.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top" aria-label="Закрыть">✕</button>
      </div>
      <div id="notif-body-slot"></div>
    </div>
  `;const d=()=>{a.remove()};a.addEventListener("click",r=>{r.target===a&&d()}),a.querySelector("#notif-close-top")?.addEventListener("click",d);const n=a.querySelector("#notif-body-slot");if(!n)return;const l=(r=!1)=>{const c=s.filter(u=>!u.read_at).length;if(i.onUnreadChanged(c),r&&s.length===0){n.innerHTML=`
        <p class="small muted" style="margin:8px 0 16px">Загрузка уведомлений…</p>
        <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
      `,n.querySelector("#notif-done-btn")?.addEventListener("click",d);return}if(!s.length){n.innerHTML=`
        <p class="small muted" style="margin:8px 0 16px">
          У вас пока нет уведомлений. Здесь будут появляться сообщения от преподавателя, новые домашние задания и результаты проверки ваших письменных работ.
        </p>
        <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
      `,n.querySelector("#notif-done-btn")?.addEventListener("click",d);return}n.innerHTML=`
      <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px">
        <span class="small muted">Непрочитанных: <b>${c}</b></span>
        <div class="row" style="gap:6px">
          ${c>0?'<button type="button" class="btn outline sm" id="notif-read-all">Прочитать все</button>':""}
          <button type="button" class="btn outline sm" id="notif-clear-all" style="color:var(--danger);border-color:color-mix(in srgb, var(--danger) 35%, var(--border))">Очистить все</button>
        </div>
      </div>
      <div class="list-stack" style="max-height:58vh;overflow-y:auto;margin-bottom:14px">
        ${s.map(u=>{const p=!u.read_at;return`
              <div
                class="notif-card ${p?"unread":""}"
                data-notif-id="${t(u.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${p?"var(--brand)":"var(--border)"};background:${p?"var(--brand-soft)":"var(--bg)"}"
              >
                <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
                  <div class="row" style="gap:6px;flex-wrap:wrap;min-width:0">
                    ${p?'<span class="badge ok">Новое</span>':""}
                    ${u.audience_label?`<span class="badge">${t(u.audience_label)}</span>`:""}
                  </div>
                  <div class="row" style="gap:8px;flex-shrink:0;align-items:center">
                    <span class="small muted">${new Date(u.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}</span>
                    <button
                      type="button"
                      class="notif-del-btn"
                      data-del-notif="${t(u.message_id)}"
                      title="Удалить уведомление"
                      aria-label="Удалить уведомление"
                      style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--muted);cursor:pointer;padding:0"
                    >${kn}</button>
                  </div>
                </div>
                <div style="font-weight:800;margin-bottom:4px">${t(u.title)}</div>
                ${u.body?`<div class="small" style="white-space:pre-wrap;opacity:.92">${t(u.body)}</div>`:""}
                ${u.assignment_id?`<div style="margin-top:8px">
                         <button type="button" class="btn sm" data-goto-hw="${t(u.message_id)}">Открыть задание →</button>
                       </div>`:u.audience_label&&u.audience_label.includes("эфир")||u.body.includes("#live")?`<div style="margin-top:8px">
                         <button type="button" class="btn gold sm" data-goto-live="${t(u.message_id)}">📹 Войти в прямой эфир →</button>
                       </div>`:""}
              </div>
            `}).join("")}
      </div>
      <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
    `,n.querySelector("#notif-done-btn")?.addEventListener("click",d),n.querySelector("#notif-read-all")?.addEventListener("click",async()=>{const u=new Date().toISOString();s=s.map(p=>({...p,read_at:p.read_at||u})),qe(i.studentId,s),l(),ae()&&await xi().catch(()=>{})}),n.querySelector("#notif-clear-all")?.addEventListener("click",async()=>{s=[],qe(i.studentId,s),l(),ae()&&await Si().catch(()=>{})}),n.querySelectorAll("[data-del-notif]").forEach(u=>{u.addEventListener("click",async p=>{p.stopPropagation();const o=u.dataset.delNotif||"";o&&(s=s.filter(h=>h.message_id!==o),qe(i.studentId,s),l(),ae()&&await ki(o).catch(()=>{}))})}),n.querySelectorAll("[data-notif-id]").forEach(u=>{u.addEventListener("click",async()=>{const p=u.dataset.notifId||"",o=s.find(h=>h.message_id===p);o&&!o.read_at&&(o.read_at=new Date().toISOString(),qe(i.studentId,s),l(),ae()&&await Et(p).catch(()=>{}))})}),n.querySelectorAll("[data-goto-hw]").forEach(u=>{u.addEventListener("click",async p=>{p.stopPropagation();const o=u.dataset.gotoHw||"",h=s.find(m=>m.message_id===o);h&&!h.read_at&&(h.read_at=new Date().toISOString(),qe(i.studentId,s)),i.onUnreadChanged(s.filter(m=>!m.read_at&&m.message_id!==o).length),d(),ae()&&Et(o).catch(()=>{}),i.onOpenHomework()})}),n.querySelectorAll("[data-goto-live]").forEach(u=>{u.addEventListener("click",async p=>{p.stopPropagation();const o=u.dataset.gotoLive||"",h=s.find(m=>m.message_id===o);h&&!h.read_at&&(h.read_at=new Date().toISOString(),qe(i.studentId,s)),i.onUnreadChanged(s.filter(m=>!m.read_at&&m.message_id!==o).length),d(),ae()&&Et(o).catch(()=>{}),i.onOpenLive&&i.onOpenLive()})})};if(l(e===null&&ae()),document.body.appendChild(a),!!ae())try{const r=await $i(i.studentId),c=JSON.stringify(s),u=JSON.stringify(r);s=r,qe(i.studentId,s),a.isConnected&&(e===null||c!==u)?l(!1):i.onUnreadChanged(s.filter(p=>!p.read_at).length)}catch(r){if(e===null&&a.isConnected){const c=String(r?.message||"").toLowerCase();!ae()||c.includes("load failed")||c.includes("failed to fetch")?l(!1):(n.innerHTML=`
          <p class="small muted">Не удалось загрузить уведомления: ${t(r.message)}</p>
          <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
        `,n.querySelector("#notif-done-btn")?.addEventListener("click",d))}}}function Ln(i,e){const s=j.prefs.lang,a=b=>A(s,b),d=e.overview,n=e.progression,l=d?.lessons??[],r=d?.chapters??[],c=d?.modules??[],u=d?.levels??[];let p=e.selectedLevelId;if(p===null||!u.some(b=>b.id===p)){const b=e.profile?.current_level_id?u.find(q=>q.id===e.profile?.current_level_id&&(!n||n.unlockedLevelIds.has(q.id))):void 0,L=u.find(q=>c.some($=>$.level_id===q.id)&&(!n||n.unlockedLevelIds.has(q.id))),k=u.find(q=>c.some($=>$.level_id===q.id));p=(b??L??k??u[0])?.id??null}const o=e.activeModuleId!==null?c.find(b=>b.id===e.activeModuleId):void 0,h=o?n?.modules.get(o.id):void 0;if(o&&(!h||h.unlocked)){const b=u.find(I=>I.id===o.level_id),L=r.filter(I=>I.module_id===o.id),k=L.flatMap(I=>l.filter(R=>R.chapter_id===I.id)),q=k.filter(I=>!!n?.lessons.get(I.id)?.passed).length,$=k.length>0?Math.round(q/k.length*100):0,N=Array.isArray(o.objectives)?o.objectives:[];i.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">${t(a("study_all_modules"))}</button>
        <div class="row" style="gap:8px">
          ${b?`<span class="badge">${t(b.code)} · ${t(b.title)}</span>`:""}
          <span class="badge ok">${t(a("study_credited"))}: ${q}/${k.length} (${$}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${t(o.title)}</h1>
        ${o.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${t(o.title_ar)}</div>`:""}
        ${o.description?`<p class="small muted" style="margin:8px 0 0">${t(o.description)}</p>`:""}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${$}%"></div>
        </div>
        ${N.length>0&&s==="ru"?`
          <details class="mod-objectives">
            <summary class="small">${t(a("study_objectives"))} (${N.length})</summary>
            <ul>
              ${N.map(I=>`<li class="small muted">${t(String(I))}</li>`).join("")}
            </ul>
          </details>
        `:""}
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${L.map(I=>{const R=n?.chapters.get(I.id),B=!R||R.unlocked,V=l.filter(F=>F.chapter_id===I.id),z=V.filter(F=>!!n?.lessons.get(F.id)?.passed).length;return`
              <section class="card chapter-group-card ${B?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${t(I.title)}</div>
                      ${B?R?.completed?`<span class="badge ok">${Pt} <span>${t(a("study_chapter_done"))}</span></span>`:"":`<span class="badge lock-badge">${pe} <span>${t(a("home_in_order"))}</span></span>`}
                    </div>
                    ${I.theme?`<div class="small muted">${t(I.theme)}</div>`:""}
                  </div>
                  <span class="badge ${z===V.length&&V.length>0?"ok":""}">
                    ${z}/${V.length} ${t(a("home_unit_les"))}
                  </span>
                </div>

                ${!B&&R?.lockReason?`<div class="gate-lock-note">${pe} <span>${t(R.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${V.map(F=>{const y=n?.lessons.get(F.id),x=!y||y.unlocked,S=F.lesson_type==="alphabet"?a("study_lesson_alphabet"):F.lesson_type==="reading"?a("study_lesson_reading"):a("study_lesson_dialog");return`
                        <button
                          type="button"
                          class="lesson-row-btn ${x?"":"is-locked"}"
                          data-study-lesson="${F.id}"
                          ${x?"":"disabled"}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${t(S)}</span>
                              <span class="small muted">~${F.estimated_min} ${t(a("study_min"))}</span>
                              ${y&&y.bestScore>0?y.golden?`<span class="badge ok">${t(a("study_golden"))} · ${y.bestScore}%</span>`:y.passed?`<span class="badge ok">${t(a("study_passed"))} · ${y.bestScore}%</span>`:`<span class="badge warn">${y.bestScore}% (≥ ${me}%)</span>`:x?"":`<span class="badge lock-badge">${pe} <span>${t(a("home_locked"))}</span></span>`}
                            </div>
                            <div class="lesson-row-title">${t(F.title)}</div>
                            ${F.title_ar?`<div class="ar small muted lesson-row-ar">${t(F.title_ar)}</div>`:""}
                            ${!x&&B&&y?.lockReason?`<div class="small muted" style="margin-top:3px">${t(y.lockReason)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${x?"→":pe}</span>
                        </button>
                      `}).join("")}
                </div>

                ${B&&R?`
                  <div class="chapter-gate-box">
                    <div class="chapter-gate-title">${t(a("study_chapter_gate"))}</div>
                    <div class="chapter-gate-steps">
                      <div class="gate-step-chip ${R.lessonsOk?"done":""}">
                        <span>${R.lessonsOk?"✓":"1."} ${t(a("gate_ch_lessons"))} (≥ ${me}%): <b>${R.lessonsPassed}/${R.lessonsTotal}</b></span>
                      </div>
                      <div class="gate-step-chip ${R.wordsOk?"done":""}">
                        <span>${R.wordsOk?"✓":"2."} ${t(a("gate_ch_words"))} (≥ 70%): <b>${R.wordsPracticed}/${R.wordsTotal}</b> (${R.wordsPct}%)</span>
                      </div>
                      ${R.chapterExamId?`<div class="gate-step-chip ${R.examPassed?"done":""}">
                               <span>${R.examPassed?"✓":"3."} ${t(a("gate_ch_exam"))} (≥ 80%): <b>${t(R.examPassed?a("gate_exam_passed"):R.examReady?a("gate_exam_open"):a("home_in_order"))}</b></span>
                             </div>`:""}
                    </div>
                    <div class="row" style="margin-top:10px;gap:8px">
                      ${R.wordsTotal>0&&e.onPracticeChapterWords?`<button
                               type="button"
                               class="btn ${!R.wordsOk&&R.lessonsOk?"":"outline"} sm"
                               data-practice-chapter="${I.id}"
                             >
                               ${t(R.wordsOk?a("study_repeat_ch_words"):`${a("study_practice_ch_words")} (${a("gate_need_more").replace("{n}",String(Math.max(1,R.wordsRequired-R.wordsPracticed)))})`)}
                             </button>`:""}
                      ${R.chapterExamId&&e.onOpenExam?R.examReady?`<button
                                 type="button"
                                 class="btn ${R.examPassed?"outline":"gold"} sm"
                                 data-open-exam="${t(R.chapterExamId)}"
                               >
                                 ${t(R.examPassed?a("study_retake_ch_exam"):a("study_take_ch_exam"))}
                               </button>`:`<span class="small muted">${t(a("gate_ch_exam_hint"))}</span>`:""}
                    </div>
                  </div>
                `:""}
              </section>
            `}).join("")}
      </div>

      ${h?.moduleExamId&&e.onOpenExam?`
        <section class="card module-exam-gate-card" style="margin-top:16px">
          <div class="row" style="justify-content:space-between;gap:12px">
            <div>
              <span class="badge ${h.examPassed?"ok":h.examReady?"warn":"lock-badge"}">
                ${h.examPassed?"✓ Итоговый рубеж модуля пройден":h.examReady?"Рубеж модуля открыт":"Итоговый рубеж модуля"}
              </span>
              <h3 style="margin:8px 0 4px">${t(h.moduleExamTitle||"Итоговый экзамен модуля")}</h3>
              <p class="small muted" style="margin:0">
                ${h.examPassed?"Экзамен модуля успешно сдан (80%+). Следующий модуль программы разблокирован!":h.examReady?"Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.":`Завершите все главы модуля (${h.chaptersCompleted} из ${h.chaptersTotal}), чтобы получить допуск к итоговому экзамену модуля.`}
              </p>
            </div>
            ${h.examReady?`<button type="button" class="btn ${h.examPassed?"outline":"gold"} sm" data-open-exam="${t(h.moduleExamId)}">
                     ${h.examPassed?"Пройти ещё раз":"Сдать экзамен модуля →"}
                   </button>`:""}
          </div>
        </section>
      `:""}
    `,i.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),i.querySelectorAll("[data-study-lesson]").forEach(I=>{I.addEventListener("click",()=>{const R=Number(I.dataset.studyLesson),B=n?.lessons.get(R);if(B&&!B.unlocked)return;const V=l.find(z=>z.id===R);V&&e.onOpenLesson(V)})}),i.querySelectorAll("[data-practice-chapter]").forEach(I=>{I.addEventListener("click",()=>{const R=Number(I.dataset.practiceChapter),B=L.find(F=>F.id===R),V=n?.chapters.get(R);if(!B||!V||!e.onPracticeChapterWords)return;const z=V.unpracticedWordIds.length>0?V.unpracticedWordIds:V.wordIds;e.onPracticeChapterWords(B.title,z,V.wordIds)})}),i.querySelectorAll("[data-open-exam]").forEach(I=>{I.addEventListener("click",()=>{const R=I.dataset.openExam;R&&e.onOpenExam&&e.onOpenExam(R)})});return}const m=u.find(b=>b.id===p)??u[0],g=m?n?.levels.get(m.id):void 0,f=m?c.filter(b=>b.level_id===m.id):[],_=f.flatMap(b=>r.filter(L=>L.module_id===b.id).flatMap(L=>l.filter(k=>k.chapter_id===L.id)));i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">${t(a("study_title"))}</h1>
        <p class="small muted" style="margin:0">${t(a("study_sub"))}</p>
      </div>
    </div>

    ${u.length>1?`
      <div class="level-switcher-wrap" style="margin-top:12px">
        <div class="level-pills" role="tablist" aria-label="Уровни программы">
          ${u.map(b=>{const L=c.filter(I=>I.level_id===b.id).length,k=m?.id===b.id,q=n?.levels.get(b.id),$=!q||q.unlocked,N=b.status==="published"&&L>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${k}"
                  class="level-pill ${k?"active":""} ${N?"":"soon"}"
                  data-study-level="${b.id}"
                >
                  <span class="level-pill-code">${$?"":`${pe} `}${t(b.code)}</span>
                  <span class="level-pill-name">${t(b.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
                  ${N?`<span class="level-pill-cnt">${L} мод.</span>`:'<span class="level-pill-cnt">Скоро</span>'}
                </button>
              `}).join("")}
        </div>
      </div>
    `:""}

    ${m?`
      <div class="active-level-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ${m.status==="published"&&f.length>0?"ok":""}">
              ${m.cefr_hint?t(m.cefr_hint)+" · ":""}${m.status==="published"&&f.length>0?`${_.length} ${t(a("study_lessons_in_prog"))}`:"…"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Ds(m.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${t(m.title)}</h2>
          ${m.description?`<p class="small muted" style="margin:4px 0 0">${t(m.description)}</p>`:""}
        </div>
      </div>

      ${g&&!g.unlocked&&g.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${pe} <span>${t(g.lockReason)}</span></div></div>`:""}

      ${f.length>0?`
        <div class="modules-grid">
          ${f.map(b=>{const L=n?.modules.get(b.id),k=!L||L.unlocked,q=r.filter(B=>B.module_id===b.id),$=q.flatMap(B=>l.filter(V=>V.chapter_id===B.id)),N=$.filter(B=>!!n?.lessons.get(B.id)?.passed).length,I=$.filter(B=>!!n?.lessons.get(B.id)?.golden).length,R=$.length>0?Math.round(N/$.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${k?"":"is-locked"}"
                  data-study-module="${b.id}"
                  ${k?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${q.length} ${t(a("home_unit_ch"))} · ${$.length} ${t(a("home_unit_les"))}</span>
                    ${k?L?.completed?`<span class="badge ok">${Pt} <span>${t(a("home_completed"))}</span></span>`:I>0?`<span class="badge ok">${t(a("study_golden"))}: ${I}</span>`:N>0?`<span class="badge ok">${R}%</span>`:`<span class="small muted">${t(a("study_module_word"))} ${b.number}</span>`:`<span class="badge lock-badge">${pe} <span>${t(a("home_in_order"))}</span></span>`}
                  </div>
                  <div class="module-card-title">${t(b.title)}</div>
                  ${b.title_ar?`<div class="ar module-card-ar">${t(b.title_ar)}</div>`:""}
                  ${b.description?`<p class="small muted module-card-desc">${t(b.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!k&&L?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${pe} <span>${t(L.lockReason)}</span></div>`:""}
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${R}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">${t(a("home_passed_of"))}: <b>${N}</b> / ${$.length}</span>
                      <span class="module-card-cta">${t(a(k?"study_open_lessons":"home_locked"))}</span>
                    </div>
                  </div>
                </button>
              `}).join("")}
        </div>

        ${g?.levelExamId&&e.onOpenExam?`
          <section class="card module-exam-gate-card" style="margin-top:16px">
            <div class="row" style="justify-content:space-between;gap:12px">
              <div>
                <span class="badge ${g.examPassed?"ok":g.examReady?"warn":"lock-badge"}">
                  ${t(g.examPassed?a("gate_level_exam_done"):g.examReady?a("gate_level_exam_open"):a("gate_level_exam_badge"))}
                </span>
                <h3 style="margin:8px 0 4px">${t(g.levelExamTitle||a("ex_scope_level"))}</h3>
                <p class="small muted" style="margin:0">
                  ${t(g.examPassed?a("gate_level_exam_done"):g.examReady?a("gate_level_exam_open"):a("gate_complete_mods").replace("{done}",String(g.modulesCompleted)).replace("{tot}",String(g.modulesTotal)))}
                </p>
              </div>
              ${g.examReady?`<button type="button" class="btn ${g.examPassed?"outline":"gold"} sm" data-open-level-exam="${t(g.levelExamId)}">
                       ${g.examPassed?"Пройти ещё раз":"Сдать выпускной экзамен →"}
                     </button>`:""}
            </div>
          </section>
        `:""}
      `:`
        <div class="card" style="margin-top:12px">
          <p class="muted" style="margin:0">
            Модули для <b>${t(m.title)}</b> готовятся к публикации по утверждённой методической программе.
          </p>
        </div>
      `}
    `:""}
  `,i.querySelectorAll("[data-study-level]").forEach(b=>{b.addEventListener("click",()=>{e.onSelectLevel(Number(b.dataset.studyLevel))})}),i.querySelectorAll("[data-study-module]").forEach(b=>{b.addEventListener("click",()=>{const L=Number(b.dataset.studyModule),k=n?.modules.get(L);k&&!k.unlocked||(e.onSelectModule(L),window.scrollTo(0,0))})}),i.querySelector("[data-open-level-exam]")?.addEventListener("click",b=>{const L=b.currentTarget.dataset.openLevelExam;L&&e.onOpenExam&&e.onOpenExam(L)})}const At={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function En(i,e){i.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let s;try{s=await zt()}catch(o){i.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${t(o.message)}</p></div>`;return}const a={male:{mode:s.male.mode,selected:new Set(s.male.students.filter(o=>o.on).map(o=>o.id)),query:"",inviteText:"",dirty:!1},female:{mode:s.female.mode,selected:new Set(s.female.students.filter(o=>o.on).map(o=>o.id)),query:"",inviteText:"",dirty:!1}};let d=null;const n=o=>{const h=a[o],m=s[o].students;return[h.mode==="all"?m.length:m.filter(f=>h.selected.has(f.id)).length,m.length]},l=o=>{const[h,m]=n(o);return m===0?"В этом отделении пока нет учеников":h>0?`Доступ к эфиру и ссылку получат: ${h} из ${m}`:"Никто из отделения не получит доступ к эфиру"},r=`${window.location.origin}${window.location.pathname}#live`,c=o=>{const h=a[o],m=s[o].students,g=h.mode==="selected",[f]=n(o),_=h.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${o}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${t(At[o])}</h3>
          <span class="badge ${f>0?"ok":""}">${f} уч.</span>
        </div>

        <div class="row" style="gap:8px;margin-bottom:12px">
          <button
            type="button"
            class="seg-btn ${g?"":"active"}"
            data-lv-mode="${o}"
            data-val="all"
          >
            Всем ученикам класса
          </button>
          <button
            type="button"
            class="seg-btn ${g?"active":""}"
            data-lv-mode="${o}"
            data-val="selected"
          >
            Выбранным
          </button>
        </div>

        ${g?`
          <div class="field" style="margin-bottom:8px">
            <input
              type="search"
              placeholder="Поиск ученика по имени…"
              data-lv-search="${o}"
              value="${t(h.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${o}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${o}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${o}">
            ${m.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':m.map(b=>{const L=_&&!b.name.toLowerCase().includes(_);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${t(b.name.toLowerCase())}"
                          ${L?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${o}"
                            value="${t(b.id)}"
                            ${h.selected.has(b.id)?"checked":""}
                          />
                          <span style="font-weight:700;flex:1">${t(b.name)}</span>
                          <span class="badge">${t(b.group)}</span>
                        </label>
                      `}).join("")}
          </div>
        `:`<p class="small muted" style="margin:0 0 10px">
                 Доступ к прямому эфиру открыт всем ученикам групп этого отделения, включая новых участников.
               </p>`}

        <div
          class="small"
          data-lv-counter="${o}"
          style="font-weight:700;margin:10px 0;color:${f>0?"var(--ok)":"var(--danger)"}"
        >
          ${t(l(o))}
        </div>

        <button
          type="button"
          class="btn sm"
          data-lv-save="${o}"
          style="width:100%;margin-bottom:14px"
          ${h.dirty?"":"disabled"}
        >
          ${h.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены"}
        </button>

        <div style="padding-top:12px;border-top:1px solid var(--border)">
          <div class="small" style="font-weight:800;margin-bottom:6px">Отправить ссылку на эфир сейчас</div>
          <div class="field" style="margin-bottom:8px">
            <input
              type="text"
              maxlength="300"
              placeholder="Комментарий, например: эфир начнётся в 19:00 (необязательно)"
              data-lv-msg="${o}"
              value="${t(h.inviteText)}"
            />
          </div>
          <button
            type="button"
            class="btn gold sm"
            data-lv-send="${o}"
            style="width:100%"
            ${f>0&&!h.dirty?"":"disabled"}
          >
            ${h.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${f} уч.`}
          </button>
        </div>
      </section>
    `},u=o=>{const h=a[o],[m]=n(o),g=i.querySelector(`[data-lv-counter="${o}"]`);g&&(g.textContent=l(o),g.style.color=m>0?"var(--ok)":"var(--danger)");const f=i.querySelector(`[data-lv-save="${o}"]`);f&&(f.disabled=!h.dirty,f.textContent=h.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const _=i.querySelector(`[data-lv-send="${o}"]`);_&&(_.disabled=!(m>0&&!h.dirty),_.textContent=h.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${m} уч.`)},p=()=>{i.innerHTML=`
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
    `,i.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),i.querySelectorAll("[data-lv-mode]").forEach(o=>{o.addEventListener("click",()=>{const h=o.dataset.lvMode,m=o.dataset.val;a[h].mode!==m&&(a[h].mode=m,a[h].dirty=!0,p())})}),i.querySelectorAll("[data-lv-search]").forEach(o=>{o.addEventListener("input",()=>{const h=o.dataset.lvSearch;a[h].query=o.value;const m=o.value.trim().toLowerCase();i.querySelectorAll(`[data-lv-list="${h}"] .lv-student-row`).forEach(g=>{const f=g.dataset.stName||"";g.hidden=!!m&&!f.includes(m)})})}),i.querySelectorAll("[data-lv-msg]").forEach(o=>{o.addEventListener("input",()=>{const h=o.dataset.lvMsg;a[h].inviteText=o.value})}),i.querySelectorAll("[data-lv-check]").forEach(o=>{o.addEventListener("change",()=>{const h=o.dataset.lvCheck;o.checked?a[h].selected.add(o.value):a[h].selected.delete(o.value),a[h].dirty=!0,u(h)})}),i.querySelectorAll("[data-lv-bulk]").forEach(o=>{o.addEventListener("click",()=>{const h=o.dataset.sec,m=o.dataset.lvBulk==="all";i.querySelectorAll(`[data-lv-list="${h}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(g=>{g.checked=m,m?a[h].selected.add(g.value):a[h].selected.delete(g.value)}),a[h].dirty=!0,u(h)})}),i.querySelectorAll("[data-lv-save]").forEach(o=>{o.addEventListener("click",async()=>{const h=o.dataset.lvSave,m=a[h];o.disabled=!0,o.textContent="Сохранение…";try{await mn(h,m.mode,[...m.selected]),s=await zt(),m.mode=s[h].mode,m.selected=new Set(s[h].students.filter(g=>g.on).map(g=>g.id)),m.dirty=!1,d=`✓ Настройки допуска к эфиру (${At[h]}) сохранены.`,p()}catch(g){d=`Ошибка сохранения: ${g.message}`,p()}})}),i.querySelectorAll("[data-lv-send]").forEach(o=>{o.addEventListener("click",async()=>{const h=o.dataset.lvSend,m=a[h],[g]=n(h);if(!(m.dirty||g===0)&&window.confirm(`Отправить приглашение на прямой эфир (${g} уч. · ${At[h]})?`)){o.disabled=!0,o.textContent="Отправка…";try{const f=m.inviteText.trim(),_=(f?`${f}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${r}`,b=await hn({title:"🔴 Прямой эфир урока в Видеоклассе",body:_,section:h});m.inviteText="",d=`✓ Приглашение на эфир отправлено допущенным ученикам (${b} уч.).`,p()}catch(f){d=`Ошибка рассылки: ${f.message}`,p()}}})})};p()}class qn{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,s){const a=s.profile?.role==="admin";if(!(a||s.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let n=[],l=[],r=[],c={quiz:[],written:[]},u={},p=[];const o=async()=>{n=await Ys(s.userId,a);const g=n.filter(f=>!f.archived_at);if((!this.selectedGroupId||!n.some(f=>f.id===this.selectedGroupId))&&(this.selectedGroupId=g[0]?.id??n[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?l=await Mt(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(l=await Mt(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(r=await di(this.selectedGroupId),this.selectedAssignmentId&&!r.some(f=>f.id===this.selectedAssignmentId)?this.selectedAssignmentId=r[0]?.id??null:!this.selectedAssignmentId&&r.length>0&&(this.selectedAssignmentId=r[0].id),this.selectedAssignmentId){c=await pi(this.selectedAssignmentId),u={};for(const f of c.written)f.files?.length&&(u[f.id]=await ea(f.files))}else c={quiz:[],written:[]},u={};this.subTab==="messages"&&(p=await gi(s.userId))},h=async()=>{try{await o(),m()}catch(g){this.flash=`Ошибка: ${g.message}`,m()}},m=()=>{const g=s.overview?.levels??[],f=n.find(b=>b.id===this.selectedGroupId)??null;e.innerHTML=`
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
              👥 Учебные группы (${n.filter(b=>!b.archived_at).length})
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
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>s.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>s.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>s.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(b=>{b.addEventListener("click",()=>{this.subTab=b.dataset.tTab||"groups",this.flash=null,h()})});const _=e.querySelector("#teacher-sub-slot");_&&(this.subTab==="groups"?this.renderGroupsTab(_,n,g,s.userId,a,h):this.subTab==="gradebook"?this.renderGradebookTab(_,n,f,g,l,h):this.subTab==="homework"?this.renderHomeworkTab(_,n,f,s.overview,r,c,u,h):this.subTab==="live_audience"?En(_,{onEnterLiveClassroom:()=>{s.onOpenLiveClassroom&&s.onOpenLiveClassroom()}}):this.renderMessagesTab(_,n,l,p,h))};await h()}renderGroupsTab(e,s,a,d,n,l){e.innerHTML=`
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
          ${s.map(r=>{const c=a.find(p=>p.id===r.current_level_id),u=!!r.archived_at;return`
                <article class="card" style="${u?"opacity:.68":""}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${u?"":"ok"}">${u?"В архиве":t(it(r.section))}</span>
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

                  <div class="row" style="gap:8px;flex-wrap:wrap">
                    <button type="button" class="btn sm" data-open-gradebook="${r.id}">📊 Журнал</button>
                    <button type="button" class="btn outline sm" data-open-hw="${r.id}">✍️ Задания</button>
                    <button type="button" class="btn outline sm" data-edit-group="${r.id}">✏️ Изменить</button>
                    <button type="button" class="btn outline sm" data-toggle-archive="${r.id}" data-archived="${u?"1":"0"}">
                      ${u?"Вернуть из архива":"В архив"}
                    </button>
                    <button type="button" class="btn outline sm" data-delete-group="${r.id}" style="color:var(--danger);border-color:color-mix(in srgb, var(--danger) 40%, var(--border))">
                      🗑 Удалить
                    </button>
                  </div>

                  <form class="form-edit-group" data-edit-form="${r.id}" style="display:none;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);gap:8px">
                    <label class="field" style="margin:0">
                      <span class="small muted">Название группы</span>
                      <input type="text" name="name" required maxlength="80" value="${t(r.name)}" />
                    </label>
                    <div class="row" style="gap:8px;flex-wrap:wrap">
                      <label class="field" style="margin:0;flex:1;min-width:140px">
                        <span class="small muted">Раздел</span>
                        <select name="section">
                          <option value="male" ${r.section==="male"?"selected":""}>Мужская группа</option>
                          <option value="female" ${r.section==="female"?"selected":""}>Женская группа</option>
                          <option value="" ${r.section?"":"selected"}>Общая группа</option>
                        </select>
                      </label>
                      <label class="field" style="margin:0;flex:1;min-width:160px">
                        <span class="small muted">Уровень</span>
                        <select name="level_id">
                          <option value="">Любой уровень</option>
                          ${a.map(p=>`<option value="${p.id}" ${r.current_level_id===p.id?"selected":""}>${t(p.title)}</option>`).join("")}
                        </select>
                      </label>
                    </div>
                    <div class="row" style="gap:8px">
                      <button type="submit" class="btn sm">Сохранить</button>
                      <button type="button" class="btn outline sm" data-cancel-edit-group="${r.id}">Отмена</button>
                    </div>
                  </form>
                </article>
              `}).join("")}
        </div>
      `}
    `,e.querySelector("#btn-open-family-chat-modal")?.addEventListener("click",()=>{this.openFamilyChatModal(l)}),e.querySelector("#form-create-group")?.addEventListener("submit",async r=>{r.preventDefault();const c=new FormData(r.target),u=String(c.get("name")||"").trim(),p=String(c.get("section")||""),o=p==="male"||p==="female"?p:null,h=String(c.get("level_id")||""),m=h?Number(h):null;if(u)try{const g=await si({teacherId:d,name:u,section:o,currentLevelId:m});this.selectedGroupId=g.id,this.flash=`✓ Группа «${g.name}» создана! Код приглашения для учеников: ${g.invite_code}`,await l()}catch(g){this.flash=`Ошибка создания группы: ${g.message}`,await l()}}),e.querySelectorAll("[data-copy-code]").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.copyCode||"";try{await navigator.clipboard.writeText(c),r.textContent="✓ Код",window.setTimeout(()=>{r.textContent="Код"},1500)}catch{this.flash=`Код приглашения: ${c}`,await l()}})}),e.querySelectorAll("[data-copy-link]").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.copyLink||"",u=`${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(c)}`;try{await navigator.clipboard.writeText(u),r.textContent="✓ Ссылка",window.setTimeout(()=>{r.textContent="Ссылка"},1500)}catch{this.flash=`Ссылка-приглашение: ${u}`,await l()}})}),e.querySelectorAll("[data-regen-code]").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.regenCode||"";if(!c)return;const u=await ii(c);this.flash=`✓ Выпущен новый код приглашения группы: ${u}`,await l()})}),e.querySelectorAll("[data-open-gradebook]").forEach(r=>{r.addEventListener("click",()=>{this.selectedGroupId=r.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,l()})}),e.querySelectorAll("[data-open-hw]").forEach(r=>{r.addEventListener("click",()=>{this.selectedGroupId=r.dataset.openHw||null,this.subTab="homework",this.flash=null,l()})}),e.querySelectorAll("[data-toggle-archive]").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.toggleArchive||"",u=r.dataset.archived==="1";await vs(c,{archived_at:u?null:new Date().toISOString()}),this.flash=u?"Группа возвращена из архива.":"Группа перенесена в архив.",await l()})}),e.querySelectorAll("[data-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const c=r.dataset.editGroup||"",u=e.querySelector(`[data-edit-form="${c}"]`);if(!u)return;const p=u.style.display==="none";u.style.display=p?"grid":"none",p&&u.querySelector('input[name="name"]')?.focus()})}),e.querySelectorAll("[data-cancel-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const c=r.dataset.cancelEditGroup||"",u=e.querySelector(`[data-edit-form="${c}"]`);u&&(u.style.display="none")})}),e.querySelectorAll("[data-edit-form]").forEach(r=>{r.addEventListener("submit",async c=>{c.preventDefault();const u=r.dataset.editForm||"",p=new FormData(r),o=String(p.get("name")||"").trim(),h=String(p.get("section")||""),m=h==="male"||h==="female"?h:null,g=String(p.get("level_id")||""),f=g?Number(g):null;if(!(!u||!o))try{await vs(u,{name:o,section:m,current_level_id:f}),this.flash=`✓ Группа «${o}» обновлена.`,await l()}catch(_){this.flash=`Ошибка обновления группы: ${_.message}`,await l()}})}),e.querySelectorAll("[data-delete-group]").forEach(r=>{r.addEventListener("click",()=>{const c=r.dataset.deleteGroup||"",u=s.find(h=>h.id===c);if(!c||!u)return;document.getElementById("ar-confirm-delete-group")?.remove();const p=document.createElement("div");p.id="ar-confirm-delete-group",p.className="settings-backdrop",p.innerHTML=`
          <div class="settings-sheet" role="dialog" aria-modal="true" style="max-width:420px;text-align:center">
            <div style="font-size:34px;margin-bottom:6px">🗑</div>
            <h3 style="margin:0 0 8px">Вы точно хотите удалить группу?</h3>
            <p class="small muted" style="margin:0 0 18px;line-height:1.5">
              Группа <b>«${t(u.name)}»</b>, её чат, задания и список участников будут удалены без возможности восстановления.
            </p>
            <div class="row" style="gap:10px;justify-content:center">
              <button type="button" class="btn outline" id="btn-cancel-del-grp" style="flex:1">Отмена</button>
              <button type="button" class="btn" id="btn-confirm-del-grp" style="flex:1;background:var(--danger);border-color:var(--danger);color:#fff">Удалить</button>
            </div>
          </div>
        `;const o=()=>p.remove();p.addEventListener("click",h=>{h.target===p&&o()}),p.querySelector("#btn-cancel-del-grp")?.addEventListener("click",o),p.querySelector("#btn-confirm-del-grp")?.addEventListener("click",async()=>{const h=p.querySelector("#btn-confirm-del-grp");h&&(h.disabled=!0,h.textContent="Удаление…");try{await ai(c),o(),this.selectedGroupId===c&&(this.selectedGroupId=null),this.flash=`✓ Группа «${u.name}» удалена.`,await l()}catch(m){o(),this.flash=`Ошибка удаления группы: ${m.message}`,await l()}}),document.body.appendChild(p)})})}renderGradebookTab(e,s,a,d,n,l){const r=d.filter(o=>o.status==="published").sort((o,h)=>o.number-h.number);if(!s.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const c=n.reduce((o,h)=>o+h.words_learned,0),u=n.length?Math.round(c/n.length):0,p=n.reduce((o,h)=>o+h.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${s.map(o=>`<option value="${o.id}" ${o.id===a?.id?"selected":""}>${t(o.name)} · код ${t(o.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${a?`<span class="badge ok">Код входа: ${t(a.invite_code)} · ${t(it(a.section))}</span>`:""}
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
          <div style="font-size:28px;font-weight:800;color:var(--ok)">${u}</div>
        </div>
        <div class="card">
          <div class="small muted">Письменных работ ждёт проверки</div>
          <div style="font-size:28px;font-weight:800;color:${p>0?"var(--brand)":"var(--ink)"}">${p}</div>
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
                      ${r.map(h=>`<option value="${h.id}" ${h.id===o.current_level_id?"selected":""}>${t(h.title)}</option>`).join("")}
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
                      ${s.filter(h=>!h.archived_at&&h.id!==a?.id).length>0?`<button type="button" class="btn outline sm" title="Перевести в другую группу" data-transfer-student="${o.student_id}" data-transfer-name="${t(o.full_name||"Ученик")}">⇄</button>`:""}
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
    `,e.querySelector("#gb-group-select")?.addEventListener("change",o=>{this.selectedGroupId=o.target.value||null,l()}),e.querySelector("#gb-apply-group-level")?.addEventListener("click",async()=>{if(!a)return;const o=e.querySelector("#gb-bulk-level"),h=Number(o?.value||0),m=r.find(g=>g.id===h)?.title||"выбранный уровень";if(h&&window.confirm(`Перевести всех учеников группы «${a.name}» (${n.length} чел.) на «${m}»?`)){try{const g=await li(a.id,h);this.flash=`✓ Группа «${a.name}» (${g} уч.) переведена на «${m}»!`}catch(g){this.flash=`Ошибка перевода группы: ${g.message}`}await l()}}),e.querySelectorAll("[data-st-level]").forEach(o=>{o.addEventListener("change",async()=>{const h=o.dataset.stLevel||"",m=o.dataset.stName||"Ученик",g=Number(o.value||0),f=r.find(_=>_.id===g)?.title||"выбранный уровень";if(!(!h||!g)){if(!window.confirm(`Перевести ученика «${m}» на «${f}»?`)){await l();return}try{await Zs(h,g),this.flash=`✓ Ученик «${m}» переведён на «${f}»!`}catch(_){this.flash=`Ошибка смены уровня: ${_.message}`}await l()}})}),e.querySelectorAll("[data-rename-student]").forEach(o=>{o.addEventListener("click",async()=>{const h=o.dataset.renameStudent||"",m=o.dataset.renameName||"";if(!h)return;const g=window.prompt("Введите правильное имя ученика:",m);if(g===null)return;const f=g.trim();if(!(!f||f===m)){try{const _=await ri(h,f);this.flash=`✓ Имя ученика изменено на «${_}».`}catch(_){this.flash=`Ошибка изменения имени: ${_.message}`}await l()}})}),e.querySelectorAll("[data-transfer-student]").forEach(o=>{o.addEventListener("click",()=>{if(!a)return;const h=o.dataset.transferStudent||"",m=o.dataset.transferName||"Ученик",g=s.filter(b=>!b.archived_at&&b.id!==a.id);if(!h||!g.length)return;document.getElementById("transfer-student-overlay")?.remove();const f=document.createElement("div");f.id="transfer-student-overlay",f.className="settings-backdrop",f.innerHTML=`
          <div class="settings-modal" style="max-width:440px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0">⇄ Перевести ученика</h3>
              <button type="button" class="btn outline sm" id="tr-close">✕</button>
            </div>
            <p class="small muted" style="margin:0 0 12px">
              Ученик: <b style="color:var(--ink)">${t(m)}</b><br/>
              Текущая группа: <b style="color:var(--ink)">${t(a.name)}</b>
            </p>
            <div class="field">
              <label class="small">Выберите новую группу</label>
              <select id="tr-target-group" class="admin-select">
                ${g.map(b=>`<option value="${b.id}">${t(b.name)} (${t(it(b.section))})</option>`).join("")}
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
        `;const _=()=>f.remove();f.addEventListener("click",b=>{b.target===f&&_()}),f.querySelector("#tr-close")?.addEventListener("click",_),f.querySelector("#tr-cancel")?.addEventListener("click",_),f.querySelector("#tr-confirm")?.addEventListener("click",async b=>{const L=b.currentTarget,k=f.querySelector("#tr-target-group")?.value||"",q=g.find($=>$.id===k)?.name||"новую группу";if(k){L.disabled=!0,L.textContent="Перевод…";try{await oi(h,a.id,k),this.flash=`✓ Ученик «${m}» переведён в группу «${q}»!`,_(),await l()}catch($){this.flash=`Ошибка перевода: ${$.message}`,_(),await l()}}}),document.body.appendChild(f)})}),e.querySelectorAll("[data-dm-student]").forEach(o=>{o.addEventListener("click",()=>{this.dmTargetStudent={id:o.dataset.dmStudent||"",name:o.dataset.dmName||"Ученик"},this.subTab="messages",l()})}),e.querySelectorAll("[data-kick-student]").forEach(o=>{o.addEventListener("click",()=>{if(!a)return;const h=o.dataset.kickStudent||"",m=o.dataset.kickName||"Ученик";if(!h)return;document.getElementById("kick-student-overlay")?.remove();const g=document.createElement("div");g.id="kick-student-overlay",g.className="settings-backdrop",g.innerHTML=`
          <div class="settings-modal" style="max-width:420px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0;color:var(--danger)">Исключить из группы?</h3>
              <button type="button" class="btn outline sm" id="kick-close">✕</button>
            </div>
            <p class="small" style="margin:0 0 10px;line-height:1.5">
              Вы точно хотите исключить ученика <b>«${t(m)}»</b> из группы <b>«${t(a.name)}»</b>?
            </p>
            <p class="small muted" style="margin:0 0 16px">
              Его пройденные уроки и слова останутся в профиле, но он больше не будет видеть задания и рейтинг этой группы.
            </p>
            <div class="row" style="justify-content:flex-end;gap:8px">
              <button type="button" class="btn outline sm" id="kick-cancel">Отмена</button>
              <button type="button" class="btn sm" id="kick-confirm" style="background:var(--danger);border-color:var(--danger);color:#fff">Да, исключить</button>
            </div>
          </div>
        `;const f=()=>g.remove();g.addEventListener("click",_=>{_.target===g&&f()}),g.querySelector("#kick-close")?.addEventListener("click",f),g.querySelector("#kick-cancel")?.addEventListener("click",f),g.querySelector("#kick-confirm")?.addEventListener("click",async _=>{const b=_.currentTarget;b.disabled=!0,b.textContent="Исключение…";try{await ni(a.id,h),this.flash=`Ученик «${m}» исключён из группы «${a.name}».`}catch(L){this.flash=`Ошибка исключения: ${L.message}`}f(),await l()}),document.body.appendChild(g)})})}renderHomeworkTab(e,s,a,d,n,l,r,c){if(!s.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const u=(d?.levels??[]).filter(y=>y.status==="published").sort((y,x)=>y.number-x.number),p=(d?.modules??[]).filter(y=>y.status==="published"),o=(d?.chapters??[]).filter(y=>y.status==="published"),h=(d?.lessons??[]).filter(y=>y.status==="published"),m=new Map(h.map(y=>[y.id,y])),g=(a?.current_level_id&&u.some(y=>y.id===a.current_level_id)?a.current_level_id:u[0]?.id)??null,f=(y,x)=>{if(!y)return'<p class="small muted" style="margin:6px 0">Нет доступных опубликованных уроков.</p>';const S=p.filter(O=>O.level_id===y).sort((O,X)=>(O.sort??O.number)-(X.sort??X.number));return S.length?S.map(O=>{const re=o.filter(J=>J.module_id===O.id).sort((J,T)=>(J.sort??J.number)-(T.sort??T.number)).map(J=>{const T=h.filter(G=>G.chapter_id===J.id).sort((G,E)=>(G.sort??G.number)-(E.sort??E.number));if(!T.length)return"";const M=T.map(G=>G.id).join(",");return`
                <div style="margin:8px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:6px">
                    <span class="small" style="font-weight:700;color:var(--brand)">${t(J.title)}</span>
                    <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" data-hw-toggle-ch="${M}">
                      Вся глава
                    </button>
                  </div>
                  <div style="display:grid;gap:5px">
                    ${T.map(G=>`
                          <label class="row small" style="gap:8px;cursor:pointer;align-items:flex-start;line-height:1.35">
                            <input type="checkbox" class="hw-lesson-cb" value="${G.id}" ${x.has(G.id)?"checked":""} style="margin-top:2px;width:16px;height:16px;accent-color:var(--brand);flex-shrink:0" />
                            <span>${t(G.title)}</span>
                          </label>
                        `).join("")}
                  </div>
                </div>
              `}).join("");return re?`
            <div style="margin-bottom:10px">
              <div class="small muted" style="font-weight:800;text-transform:uppercase;letter-spacing:.03em;margin-bottom:4px">
                ${t(O.title)}
              </div>
              ${re}
            </div>
          `:""}).join(""):'<p class="small muted" style="margin:6px 0">В этом уровне пока нет опубликованных модулей.</p>'},_=y=>{const x=y.lesson_ids?.length?y.lesson_ids:y.lesson_id?[y.lesson_id]:[];if(!x.length)return"";if(x.length===1){const X=m.get(x[0]);return X?`<div class="small muted">Урок: ${t(X.title)}</div>`:""}const S=x.map(X=>m.get(X)).filter(Boolean).map(X=>`Ур. ${X.number}`),O=S.length?S.join(", "):`${x.length} ур.`;return`<div class="small muted">Уроки (${x.length}): ${t(O)}</div>`},b=n.find(y=>y.id===this.selectedAssignmentId)??null,L=s.filter(y=>!y.archived_at);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Группа для домашних заданий:</label>
            <select id="hw-group-select" class="admin-select">
              ${s.map(y=>`<option value="${y.id}" ${y.id===a?.id?"selected":""}>${t(y.name)}</option>`).join("")}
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
                  ${L.map(y=>`
                        <label class="row small" style="gap:6px;cursor:pointer">
                          <input type="checkbox" class="hw-target-group-cb" value="${t(y.id)}" ${y.id===a?.id?"checked":""} style="width:16px;height:16px;accent-color:var(--brand)" />
                          <span><b>${t(y.name)}</b></span>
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
                  ${ti.map(y=>`<option value="${y}">${t(Pe[y])}</option>`).join("")}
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
                      ${u.map(y=>`<option value="${y.id}" ${y.id===g?"selected":""}>${t(y.title)}</option>`).join("")}
                    </select>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" id="hw-lessons-clear">По всему уровню</button>
                      <button type="button" class="btn outline sm" id="hw-lessons-all">Выбрать все</button>
                    </div>
                  </div>
                  <div id="hw-lessons-list" style="max-height:300px;overflow-y:auto;padding-right:4px">
                    ${f(g,new Set)}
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
              ${n.map(y=>{const x=y.id===b?.id;return`
                    <div class="admin-item-row" style="cursor:pointer;border-color:${x?"var(--brand)":"var(--border)"};background:${x?"var(--brand-soft)":"var(--bg)"}" data-pick-asg="${y.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${t(Pe[y.type]||y.type)}</span>
                          ${y.due_date?`<span class="small muted">до ${t(y.due_date)}</span>`:""}
                        </div>
                        <b>${t(y.title)}</b>
                        ${_(y)}
                      </div>
                      <button type="button" class="btn outline sm" title="Удалить задание" data-del-asg="${y.id}">🗑</button>
                    </div>
                  `}).join("")}
            </div>
          </section>

          <!-- Правая колонка: работы учеников по выбранному заданию -->
          <section class="card">
            ${b?`
              <div class="row" style="justify-content:space-between;margin-bottom:8px">
                <span class="badge ok">${t(Pe[b.type])}</span>
                ${b.due_date?`<span class="small muted">Срок: <b>${t(b.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${t(b.title)}</h3>
              ${b.instructions?`<p class="small muted" style="margin:0 0 14px">${t(b.instructions)}</p>`:""}

              ${b.type==="written"?this.renderWrittenSubmissionsReview(l.written,r):this.renderQuizSubmissionsReview(l.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",y=>{this.selectedGroupId=y.target.value||null,this.selectedAssignmentId=null,c()});const k=new Set,q=e.querySelector("#hw-lessons-summary"),$=e.querySelector("#hw-lessons-list"),N=e.querySelector("#hw-level-filter"),I=()=>{if(!q)return;if(k.size===0){q.textContent="По всему уровню группы (нажмите, чтобы выбрать конкретные уроки)",q.style.color="var(--text)";return}const y=[...k].map(O=>m.get(O)).filter(Boolean).sort((O,X)=>(O.sort??O.number)-(X.sort??X.number)),x=y.slice(0,6).map(O=>`Ур. ${O.number}`).join(", "),S=y.length>6?` и ещё ${y.length-6}`:"";q.textContent=`✓ Выбрано уроков: ${k.size} (${x}${S})`,q.style.color="var(--brand)"},R=()=>{$&&($.querySelectorAll(".hw-lesson-cb").forEach(y=>{y.addEventListener("change",()=>{const x=Number(y.value);y.checked?k.add(x):k.delete(x),I()})}),$.querySelectorAll("[data-hw-toggle-ch]").forEach(y=>{y.addEventListener("click",()=>{const x=(y.dataset.hwToggleCh||"").split(",").map(Number).filter(O=>Number.isFinite(O)&&O>0),S=x.every(O=>k.has(O));for(const O of x)S?k.delete(O):k.add(O);$.querySelectorAll(".hw-lesson-cb").forEach(O=>{O.checked=k.has(Number(O.value))}),I()})}))};R(),N?.addEventListener("change",()=>{const y=Number(N.value)||null;$&&($.innerHTML=f(y,k),R())}),e.querySelector("#hw-lessons-clear")?.addEventListener("click",()=>{k.clear(),$?.querySelectorAll(".hw-lesson-cb").forEach(y=>{y.checked=!1}),I()}),e.querySelector("#hw-lessons-all")?.addEventListener("click",()=>{$?.querySelectorAll(".hw-lesson-cb").forEach(y=>{y.checked=!0,k.add(Number(y.value))}),I()});const B=e.querySelector("#hw-type-select"),V=e.querySelector("#hw-qcount-field"),z=e.querySelector("#hw-ref-field"),F=()=>{const y=(B?.value||"written")==="written";V&&(V.style.display=y?"none":""),z&&(z.style.display=y?"":"none")};F(),B?.addEventListener("change",F),e.querySelector("#hw-target-groups-all")?.addEventListener("click",()=>{const y=Array.from(e.querySelectorAll(".hw-target-group-cb")),x=y.every(S=>S.checked);y.forEach(S=>{S.checked=!x||S.value===a?.id})}),e.querySelector("#form-create-hw")?.addEventListener("submit",async y=>{if(y.preventDefault(),!a)return;const x=new FormData(y.target),S=String(x.get("title")||"").trim(),O=String(x.get("type")||"written")||"written",X=[...k],re=X.length>0?X[0]:null,J=Number(x.get("question_count")||8),T=String(x.get("due_date")||"").trim()||null,M=String(x.get("instructions")||"").trim(),G=String(x.get("ref_body")||"").trim(),E=x.get("notify")!==null;if(!S)return;const D=Array.from(e.querySelectorAll(".hw-target-group-cb:checked")).map(Y=>Y.value),U=D.length>0?D:[a.id];let H=null;for(const Y of U){const te=await ci({groupId:Y,lessonId:re,lessonIds:X,title:S,type:O,questionCount:J,instructions:M,dueDate:T,refBody:G,notify:E});Y===a.id&&(H=te)}H&&(this.selectedAssignmentId=H.id),this.flash=U.length>1?`✓ Домашнее задание «${S}» опубликовано сразу для ${U.length} групп${E?" и отправлено ученикам в уведомления":""}!`:`✓ Домашнее задание «${S}» опубликовано${E?" и отправлено ученикам в уведомления":""}!`,await c()}),e.querySelectorAll("[data-pick-asg]").forEach(y=>{y.addEventListener("click",x=>{x.target.closest("[data-del-asg]")||(this.selectedAssignmentId=y.dataset.pickAsg||null,c())})}),e.querySelectorAll("[data-del-asg]").forEach(y=>{y.addEventListener("click",async x=>{x.stopPropagation();const S=y.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await ui(S),this.selectedAssignmentId===S&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await c())})}),e.querySelectorAll("[data-review-ws]").forEach(y=>{y.addEventListener("click",async()=>{const x=y.dataset.reviewWs||"",S=y.dataset.status||"checked",X=e.querySelector(`#ws-comment-${x}`)?.value||"";await mi({submissionId:x,status:S,comment:X}),this.flash=S==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await c()})}),e.querySelectorAll("[data-save-qcomment]").forEach(y=>{y.addEventListener("click",async()=>{const x=y.dataset.saveQcomment||"",S=e.querySelector(`#qz-comment-${x}`);await hi(x,S?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await c()})})}renderWrittenSubmissionsReview(e,s){return e.length?`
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
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async r=>{r.preventDefault();const c=new FormData(r.target),u=String(c.get("audience_combo")||"all:"),[p,o]=u.split(":"),h=p||"all",m=o||null,g=String(c.get("title")||"").trim(),f=String(c.get("body")||"").trim();if(!g)return;const _=await Rt({title:g,body:f,audience:h,audienceRef:m});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${g}» отправлено (получателей: ${_}).`,await n()})}async openFamilyChatModal(e){document.getElementById("ar-family-chat-modal")?.remove();const s=document.createElement("div");s.id="ar-family-chat-modal",s.className="settings-backdrop";let a=[],d=[],n="create",l=null,r=!0,c=!1,u=null,p=null,o="",h="";const m=new Set,g=()=>s.remove(),f=async()=>{const[b,L]=await Promise.all([va(),fa()]);a=b,d=L},_=()=>{const b=l&&d.find(z=>z.room_id===l)||null,L=new Set(b?.member_ids||[]),k=h.trim().toLowerCase(),q=b?a.filter(z=>!L.has(z.user_id)):a,$=k?q.filter(z=>z.full_name.toLowerCase().includes(k)||z.group_name.toLowerCase().includes(k)):q,N=$.filter(z=>z.section==="male"),I=$.filter(z=>z.section==="female"),R=$.filter(z=>z.section!=="male"&&z.section!=="female"),B=(z,F)=>F.length?`
          <div class="small muted" style="font-weight:700;margin:10px 0 6px">${t(z)}</div>
          <div style="display:grid;gap:6px">
            ${F.map(y=>{const x=m.has(y.user_id);return`
                  <label style="display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:12px;border:1.5px solid ${x?"var(--brand)":"var(--border)"};background:var(--surface-alt);cursor:pointer">
                    <input type="checkbox" data-fam-uid="${y.user_id}" ${x?"checked":""} style="width:18px;height:18px;accent-color:var(--brand)" />
                    <div style="min-width:0;flex:1">
                      <div style="font-weight:700;font-size:14.5px">${t(y.full_name)}</div>
                      <div class="small muted">${t(y.group_name)}</div>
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

          ${u?`<div class="chat-error-bar" style="border-radius:10px;margin-bottom:10px">${t(u)}</div>`:""}
          ${p?`<div class="card" style="padding:10px 12px;margin-bottom:10px;border-color:var(--brand);background:var(--brand-soft);font-size:13.5px;font-weight:700">${t(p)}</div>`:""}

          ${n==="manage"&&!b?`<div style="max-height:340px;overflow-y:auto;display:grid;gap:10px">
                   ${r?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка…</p>':d.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Семейных чатов пока нет. Создайте первый во вкладке «+ Создать новый».</p>':d.map(z=>`
                               <div class="card" style="padding:12px 14px">
                                 <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                                   <strong style="font-size:15px">👨‍👩‍👧 ${t(z.title)}</strong>
                                   <button type="button" class="btn outline sm" data-fam-add-to="${z.room_id}">+ Добавить участника</button>
                                 </div>
                                 <div class="small muted">
                                   Участники (${z.member_names.length}): ${t(z.member_names.join(", ")||"—")}
                                 </div>
                               </div>
                             `).join("")}
                 </div>`:`
                ${b?`<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px;padding:8px 12px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border)">
                         <span class="small"><b>Добавление в:</b> ${t(b.title)}</span>
                         <button type="button" class="btn outline sm" id="fam-back-list">← Назад</button>
                       </div>`:`<div class="field" style="margin-bottom:10px">
                         <label class="small">Название семейного чата *</label>
                         <input type="text" id="fam-title-input" value="${t(o)}" maxlength="80" placeholder="Например: Семья Ахмадовых" style="font-size:16px" />
                       </div>`}

                <div class="field" style="margin-bottom:8px">
                  <input type="search" id="fam-search-input" value="${t(h)}" placeholder="🔍 Поиск ученика по имени или группе…" style="font-size:16px" />
                </div>

                <div style="max-height:240px;overflow-y:auto;padding-right:2px;margin-bottom:14px">
                  ${r?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка учеников…</p>':$.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Нет доступных учеников</p>':`${B("Мужские группы",N)}${B("Женские группы",I)}${B("Другие группы",R)}`}
                </div>

                <div class="row" style="justify-content:space-between;align-items:center;gap:10px">
                  <span class="small muted">Выбрано: <b>${m.size}</b></span>
                  <button type="button" class="btn" id="fam-create-submit" ${c?"disabled":""}>
                    ${c?"Сохранение…":b?"Добавить в семейный чат":"Создать семейный чат"}
                  </button>
                </div>
              `}
        </div>
      `,s.querySelector("#fam-modal-close")?.addEventListener("click",g),s.querySelector("#fam-tab-create")?.addEventListener("click",()=>{n="create",l=null,m.clear(),u=null,p=null,_()}),s.querySelector("#fam-tab-manage")?.addEventListener("click",()=>{n="manage",l=null,m.clear(),u=null,p=null,_()}),s.querySelector("#fam-back-list")?.addEventListener("click",()=>{l=null,m.clear(),h="",u=null,_()}),s.querySelectorAll("[data-fam-add-to]").forEach(z=>{z.addEventListener("click",()=>{l=z.dataset.famAddTo||null,m.clear(),h="",u=null,p=null,_()})}),s.querySelector("#fam-title-input")?.addEventListener("input",z=>{o=z.target.value}),s.querySelector("#fam-search-input")?.addEventListener("input",z=>{h=z.target.value,_();const F=s.querySelector("#fam-search-input");F&&(F.focus(),F.setSelectionRange(h.length,h.length))}),s.querySelectorAll("[data-fam-uid]").forEach(z=>{z.addEventListener("change",()=>{const F=z.dataset.famUid;F&&(z.checked?m.add(F):m.delete(F),_())})}),s.querySelector("#fam-create-submit")?.addEventListener("click",async()=>{if(b){if(m.size<1){u="Выберите хотя бы 1 ученика для добавления",_();return}c=!0,u=null,_();try{const F=await ba(b.room_id,[...m]);await f(),l=null,m.clear(),h="",c=!1,p=`✓ В чат «${b.title}» добавлено участников: ${F}`,_()}catch(F){c=!1,u=F.message,_()}return}const z=o.trim();if(z.length<2){u="Введите название чата (минимум 2 символа)",_();return}if(m.size<2){u="Выберите минимум 2 членов семьи",_();return}c=!0,u=null,_();try{await ya(z,[...m]),g(),this.flash=`✓ Приватный семейный чат «${z}» создан (участников: ${m.size}). Он уже появился в их чатах.`,await e()}catch(F){c=!1,u=F.message,_()}})};s.addEventListener("click",b=>{b.target===s&&g()}),document.body.appendChild(s),_();try{await f()}catch(b){u=b.message}finally{r=!1,_()}}}const An=new ji,In=new bn,Tn=new sn,Is=new qn,je=new vn;let nt=null;function Vt(i){const e=document.getElementById("chat-open-btn");e&&(e.innerHTML=`<span class="chat-pill-label">Чат</span>${i>0?`<span class="bell-badge">${i>99?"99+":i}</span>`:""}`)}let lt=null;function Xe(){La(),nt&&(nt(),nt=null),lt&&(lt(),lt=null)}function Cn(){if(Xe(),!v.userId)return;const i=v.profile?.hide_online_status;Ea(v.userId,i),lt=qa(v.userId),nt=Aa(async()=>{if(!v.userId)return;const e=await Ps();v.unreadChat=e,Vt(e)},v.userId)}const Ts=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function la(i){switch(i.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function mt(i){if(window.location.hash.includes("type=recovery"))return;const e=i==="home"?"":`#${i}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const Cs=la(window.location.hash),v={loading:!0,tab:Ts?"profile":Cs.tab,practiceSubTab:Cs.practiceSub??"words",overview:null,progression:null,focusExamId:null,autoStartPlacement:!1,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,unreadChat:0,authMode:"signin",passwordRecoveryMode:Ts,flash:null},ze={ru:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Всё в порядке, интернет есть",offlineMsg:"Работает в офлайн-режиме"},tt:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Барысы да тәртиптә, интернет бар",offlineMsg:"Офлайн-режимда эшли"},uz:{online:"Onlayn",offline:"Oflayn",onlineMsg:"Hammasi joyida, internet bor",offlineMsg:"Oflayn rejimda ishlayapti"},"uz-Cyrl":{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳаммаси жойида, интернет бор",offlineMsg:"Офлайн режимда ишлаяпти"},tg:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳамааш хуб, интернет ҳаст",offlineMsg:"Дар режими офлайн кор мекунад"}};let rt=null,ot=null;function It(){rt!==null&&(window.clearTimeout(rt),rt=null),ot&&(ot(),ot=null),document.getElementById("ar-net-toast")?.remove()}function Mn(i){It();const e=ze[j.prefs.lang]||ze.ru,s=document.createElement("div");s.id="ar-net-toast",s.className=`ar-net-toast ${i?"online":"offline"}`,s.setAttribute("role","status"),s.innerHTML=`<span class="topbar-net-dot" aria-hidden="true"></span><span>${t(i?e.onlineMsg:e.offlineMsg)}</span>`,document.body.appendChild(s);const a=d=>{d.target?.closest("#ar-net-status-btn")||It()};window.setTimeout(()=>{document.addEventListener("pointerdown",a,{capture:!0,passive:!0}),ot=()=>{document.removeEventListener("pointerdown",a,{capture:!0})}},40),rt=window.setTimeout(()=>{It()},3e3)}function Rn(i,e){const s=document.getElementById("ar-net-status-btn");if(!s)return;const a=ze[j.prefs.lang]||ze.ru;s.classList.toggle("online",i),s.classList.toggle("offline",!i),s.classList.toggle("syncing",e);const d=s.querySelector(".topbar-net-label");d&&(d.textContent=i?a.online:a.offline),s.setAttribute("aria-label",i?a.onlineMsg:a.offlineMsg)}function Nn(i,e){return i==="admin"?A(e,"role_admin"):i==="teacher"?A(e,"role_teacher"):A(e,"role_student")}function Q(i,e){ee.stop(),v.tab==="live"&&i!=="live"&&je.unmount(),e?.practiceSub&&(v.practiceSubTab=e.practiceSub),(e?.resetModule||i==="study"&&v.tab==="study")&&(v.activeModuleId=null),v.activeLesson=null,v.activeSkill=null,v.tab=i,mt(i),Z(),window.scrollTo(0,0)}async function Oe(){if(v.userId){const{data:i}=await w.from("profiles").select("*").eq("id",v.userId).maybeSingle();i&&(v.profile=i)}v.progression=await Qe(v.overview,v.userId,v.profile)}function ht(){j.openModal({userId:v.userId,userEmail:v.userEmail,profile:v.profile,onProfileNameUpdated:i=>{v.profile&&(v.profile.full_name=i),Z()},onLanguageChanged:async i=>{if(v.profile&&(v.profile.lang=i),v.overview=await Wt(i),v.progression=await Qe(v.overview,v.userId,v.profile),v.activeLesson){const e=v.overview.lessons.find(s=>s.id===v.activeLesson.lesson.id)??v.activeLesson.lesson;v.activeLesson=await Ht(e,!0,i)}Z()},onSignOut:async()=>{v.userId&&await Promise.all([Fs(v.userId),Bs()]).catch(()=>{}),await w.auth.signOut(),v.userId=null,v.userEmail=null,v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.unreadChat=0,ct(),Xe(),v.flash=A(j.prefs.lang,"auth_signed_out"),Z()},onAccountDeleted:async()=>{v.userId=null,v.userEmail=null,v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.unreadChat=0,ct(),Xe(),v.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",Q("home")}})}const vt="arabic_room_pending_invite_v1";function On(){try{const i=new URLSearchParams(window.location.search),e=(i.get("invite")||"").trim().toUpperCase();if(e&&e.length>=4){localStorage.setItem(vt,e),i.delete("invite");const s=i.toString();history.replaceState(null,"",`${window.location.pathname}${s?`?${s}`:""}${window.location.hash}`)}}catch{}}function ra(){try{return(localStorage.getItem(vt)||"").trim().toUpperCase()}catch{return""}}function Ms(){try{localStorage.removeItem(vt)}catch{}}let xe=0,Ke=null;function Rs(i){if(!v.userId||!v.overview){Ke=i;return}if(Ke=null,i.lessonId){const e=v.overview.lessons.find(s=>s.id===i.lessonId);e?gt(e,"study"):Q("study");return}if(i.examId){v.focusExamId=i.examId,Q("exams");return}switch(i.target){case"chat":v.userId&&zs({userId:v.userId,userName:v.profile?.full_name||void 0,userEmail:v.userEmail||void 0,initialRoomId:i.roomId,onUnreadChanged:e=>{v.unreadChat=e,Vt(e)}});return;case"live":Q("live");return;case"exams":Q("exams");return;case"study":Q("study");return;case"practice":Q("practice");return;case"homework":case"profile":Q("profile");return;case"notifications":default:v.userId&&na({studentId:v.userId,onUnreadChanged:e=>{v.unreadNotifications=e,Z()},onOpenHomework:()=>Q("profile"),onOpenLive:()=>Q("live")});return}}async function Ie(){const i=++xe;On(),_a({onOAuthCompleted:()=>{v.flash=null,Ie()},onPasswordRecovery:()=>{v.passwordRecoveryMode=!0,v.activeLesson=null,v.activeSkill=null,v.tab="profile",Z()},onInviteCodeReceived:e=>{try{localStorage.setItem(vt,e)}catch{}Ie()},onPushTapped:e=>{Rs(e)},onBackButton:()=>{if(Ia())return!0;const e=document.getElementById("ar-notif-backdrop");if(e)return e.remove(),!0;if(document.getElementById("arabic-room-settings-overlay"))return j.closeModal(),!0;const s=document.querySelector(".settings-backdrop, .modal-backdrop, .srs-modal-backdrop");return s?(s.remove(),!0):v.activeLesson?(ee.stop(),v.activeLesson=null,v.tab=v.activeLessonReturnTab,mt(v.tab),Z(),!0):v.activeSkill?(ee.stop(),v.activeSkill=null,v.skillExercises=[],Z(),!0):v.tab!=="home"?(v.tab="home",mt("home"),Z(),!0):!1}}),j.init(),wa(()=>{v.overview&&v.userId&&Qe(v.overview,v.userId,v.profile).then(e=>{v.progression=e,Z()})}),$a(({online:e,syncing:s})=>{Rn(e,s)}),v.loading=!0,Z();try{const{data:e}=await w.auth.getSession(),s=e.session?.user??null;if(v.userId=s?.id??null,v.userEmail=s?.email??null,s&&v.flash===A(j.prefs.lang,"auth_signed_out")&&(v.flash=null),!s){v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.unreadChat=0,ct(),Xe();const c=new URLSearchParams(window.location.search),u=c.get("error_description")||c.get("error");u&&(v.flash=`Ошибка входа через Google: ${u}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}let a=null;if(ae())try{const c=await w.from("profiles").select("*").eq("id",s.id).maybeSingle();if(i!==xe)return;a=c.data??null,a&&xa(s.id,a)}catch{a=await ns(s.id)}else a=await ns(s.id);if(i!==xe)return;v.profile=a;try{const c=localStorage.getItem("arabic_room_preauth_lang");if(c&&js.some(u=>u.code===c)&&(j.prefs.lang=c,v.profile))if(v.profile.lang!==c){v.profile.lang=c;const{error:u}=await w.from("profiles").update({lang:c}).eq("id",s.id);u||localStorage.removeItem("arabic_room_preauth_lang")}else localStorage.removeItem("arabic_room_preauth_lang")}catch{}if(i!==xe)return;j.syncFromProfile(v.profile);const d=j.prefs.lang,[n,l,r]=await Promise.all([Wt(d),ae()?w.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",s.id).is("read_at",null).then(c=>c.count??0,()=>0):Promise.resolve(0),ae()?Ps().catch(()=>0):Promise.resolve(0)]);if(i!==xe||(v.overview=n,v.progression=await Qe(n,v.userId,v.profile),i!==xe))return;v.unreadNotifications=l,v.unreadChat=r,ae()&&(Cn(),ka(s.id))}catch(e){if(i!==xe)return;v.flash=`Ошибка загрузки данных: ${e.message}`}finally{if(i===xe&&(v.loading=!1,Z(),Ke&&v.userId&&v.overview)){const e=Ke;Ke=null,Rs(e)}}}async function gt(i,e){if(v.progression&&!v.progression.bypassLocks){const s=v.progression.lessons.get(i.id);if(s&&!s.unlocked){v.flash=s.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",Z();return}}if(rn(i.id),v.activeLessonReturnTab=e??(v.tab==="home"?"home":"study"),v.overview){const s=v.overview.chapters.find(a=>a.id===i.chapter_id);if(s){v.activeModuleId=s.module_id;const a=v.overview.modules.find(d=>d.id===s.module_id);a&&(v.selectedLevelId=a.level_id)}}v.loading=!0,Z();try{v.activeLesson=await Ht(i,!1,j.prefs.lang)}catch(s){v.flash=`Не удалось открыть урок: ${s.message}`}finally{v.loading=!1,Z(),window.scrollTo(0,0)}}async function jn(i){v.loading=!0,Z();try{const e=(v.overview?.lessons??[]).map(p=>p.id),s=v.progression&&!v.progression.bypassLocks?e.filter(p=>v.progression.unlockedLessonIds.has(p)):e;let a=w.from("exercises").select("*").eq("skill",i).eq("status","published").eq("is_exam_pool",!1);s.length>0&&(a=a.in("lesson_id",s));const{data:d,error:n}=await a.order("sort").limit(48);if(n)throw n;const l=[...d??[]];for(let p=l.length-1;p>0;p--){const o=Math.floor(Math.random()*(p+1));[l[p],l[o]]=[l[o],l[p]]}const r=l.slice(0,12),c=j.prefs.lang;let u=r;if(c!=="ru"&&r.length>0){const{data:p}=await w.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",c).eq("status","published").in("entity_id",r.map(o=>String(o.id)));if(p?.length){const o=new Map;for(const h of p)h.text&&o.set(`${h.entity_id}:${h.field}`,h.text);u=r.map(h=>({...h,prompt_ru:o.get(`${h.id}:prompt_ru`)??o.get(`${h.id}:text`)??h.prompt_ru,explanation:o.get(`${h.id}:explanation`)??h.explanation,payload:Os(h.payload,o.get(`${h.id}:payload_json`))}))}}u.length===0?(v.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",v.activeSkill=null,v.skillExercises=[]):(v.flash=null,v.activeSkill=i,v.skillExercises=u)}catch(e){v.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{v.loading=!1,Z()}}function Z(){const i=document.getElementById("app");if(!i)return;const e=v.profile,s=j.prefs.lang,a=e?.role==="teacher"||e?.role==="admin",d=e?.role==="admin",n=a||e?.study_mode==="group",l=!v.userId||v.passwordRecoveryMode,r=!!(v.profile?.onboarding_completed_at||v.profile?.study_mode==="group"||(v.profile?.xp??0)>0),c=!!(!l&&v.profile&&v.profile.role==="student"&&(!r||ra())),u=l||c,p=v.tab==="teacher"||v.tab==="admin"?"profile":v.tab;i.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        ${u?"":(()=>{const g=ae(),f=ze[s]||ze.ru;return`<button
                  type="button"
                  class="topbar-net-pill ${g?"online":"offline"}"
                  id="ar-net-status-btn"
                  aria-label="${t(g?f.onlineMsg:f.offlineMsg)}"
                >
                  <span class="topbar-net-dot" aria-hidden="true"></span>
                  <span class="topbar-net-label">${t(g?f.online:f.offline)}</span>
                </button>`})()}

        ${u||!n?"":`<button
                 type="button"
                 class="topbar-live-pill ${v.tab==="live"?"active":""}"
                 data-goto-tab="live"
                 title="${t(a?A(s,"nav_live_teacher"):A(s,"nav_live_student"))}"
               >
                 ${Wi}
                 <span>${t(a?A(s,"nav_live_teacher"):A(s,"nav_live_student"))}</span>
               </button>`}

        ${v.userEmail&&!u?`<span class="topbar-user-meta small muted">${t(e?.full_name||v.userEmail)} · <b>${t(Nn(e?.role,s))}</b></span>`:""}

        ${v.userId&&!u&&n?`<button type="button" class="bell-btn" id="chat-open-btn" title="Чат" aria-label="Чат">
                 <span class="chat-pill-label">Чат</span>
                 ${v.unreadChat>0?`<span class="bell-badge">${v.unreadChat>99?"99+":v.unreadChat}</span>`:""}
               </button>
               <button type="button" class="bell-btn" id="notif-bell-btn" title="${t(A(s,"notifications"))}" aria-label="${t(A(s,"notifications"))}">
                 ${As}
                 ${v.unreadNotifications>0?`<span class="bell-badge">${v.unreadNotifications>99?"99+":v.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${t(A(s,"settings"))}" aria-label="${t(A(s,"settings"))}">
          ${Sa}
        </button>
      </div>

      ${v.activeLesson||u?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${v.tab==="home"?"active":""}" data-goto-tab="home">
            ${ys}<span>${t(A(s,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="study"?"active":""}" data-goto-tab="study">
            ${_s}<span>${t(A(s,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${ws}<span>${t(A(s,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${$s}<span>${t(A(s,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${xs}<span>${t(A(s,"nav_profile"))}</span>
          </button>
          ${a?`<button type="button" class="nav-tab ${v.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${ta}<span>${t(A(s,"nav_teacher"))}</span>
                 </button>`:""}
          ${d?`<button type="button" class="nav-tab ${v.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${sa}<span>${t(A(s,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${v.activeLesson?"container-lesson":""} ${u?"container-auth-gate":""}" id="main-slot"></main>

    ${v.activeLesson||u?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${p==="home"?"active":""}" data-goto-tab="home">
          ${ys}
          <span>${t(A(s,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${p==="study"?"active":""}" data-goto-tab="study">
          ${_s}
          <span>${t(A(s,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${p==="practice"?"active":""}" data-goto-tab="practice">
          ${ws}
          <span>${t(A(s,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${p==="exams"?"active":""}" data-goto-tab="exams">
          ${$s}
          <span>${t(A(s,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${p==="profile"?"active":""}" data-goto-tab="profile">
          ${xs}
          <span>${t(A(s,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,i.querySelector("#brand-home")?.addEventListener("click",()=>{Q("home",{resetModule:!0})}),i.querySelector("#ar-net-status-btn")?.addEventListener("click",g=>{g.stopPropagation(),Mn(ae())}),i.querySelector("#chat-open-btn")?.addEventListener("click",()=>{v.userId&&zs({userId:v.userId,userName:v.profile?.full_name||void 0,userEmail:v.userEmail||void 0,onUnreadChanged:g=>{v.unreadChat=g,Vt(g)}})}),i.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{v.userId&&na({studentId:v.userId,onUnreadChanged:g=>{v.unreadNotifications=g;const f=document.getElementById("notif-bell-btn");f&&(f.innerHTML=`${As}${g>0?`<span class="bell-badge">${g>99?"99+":g}</span>`:""}`)},onOpenHomework:()=>{Q("profile")},onOpenLive:()=>{Q("live")}})}),i.querySelector("#settings-btn")?.addEventListener("click",ht),i.querySelectorAll("[data-goto-tab]").forEach(g=>{g.addEventListener("click",()=>{const f=g.dataset.gotoTab||"home";Q(f)})});const o=i.querySelector("#main-slot");if(!o)return;if(v.loading){o.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(A(s,"loading"))}</p></div>`;return}if(l){dt(o);return}if(c){Pn(o);return}if(v.activeLesson&&v.overview){const g=v.activeLesson;new xn().mount(o,{bundle:g,characters:v.overview.characters,studentId:v.userId,initialHarakat:v.profile?.harakat_mode||"full",practicedWordIds:v.progression?.practicedWordIds,onPracticeLessonWords:()=>{const f=g.words.map(_=>_.id);gs({title:`Слова урока: ${g.lesson.title}`,targetWordIds:f,fallbackAllWordIds:[...v.progression?.unlockedWordIds??f],harakatMode:v.profile?.harakat_mode||"full",studentSignedIn:!!v.userId,onFinished:async()=>{await Oe(),Z()}})},onBack:()=>{v.activeLesson=null,v.tab=v.activeLessonReturnTab,mt(v.tab),Z()},onProgressUpdated:async()=>{await Oe()}});return}const h=(g,f,_)=>{gs({title:`Слова главы: ${g}`,targetWordIds:f,fallbackAllWordIds:_,harakatMode:v.profile?.harakat_mode||"full",studentSignedIn:!!v.userId,onFinished:async()=>{await Oe(),Z()}})},m=g=>{v.focusExamId=g,Q("exams")};if(v.tab==="home")dn(o,{userId:v.userId,profile:v.profile,overview:v.overview,progression:v.progression,flash:v.flash,onOpenLesson:g=>gt(g,"home"),onOpenModuleInStudy:(g,f)=>{v.progression&&!v.progression.bypassLocks&&v.progression.modules.get(f)?.unlocked===!1||(v.selectedLevelId=g,v.activeModuleId=f,Q("study"))},onOpenStudyAll:()=>Q("study",{resetModule:!0}),onOpenDailyNorm:()=>Q("practice",{practiceSub:"words"}),onOpenPlacement:()=>{v.autoStartPlacement=!0,Q("exams")},onOpenExams:()=>Q("exams"),onOpenExamId:m,onPracticeChapterWords:h,onOpenLive:()=>Q("live"),onOpenTeacher:()=>Q("teacher"),onOpenAdmin:()=>Q("admin")});else if(v.tab==="study")Ln(o,{overview:v.overview,profile:v.profile,progression:v.progression,selectedLevelId:v.selectedLevelId,activeModuleId:v.activeModuleId,flash:v.flash,onSelectLevel:g=>{v.selectedLevelId=g,v.activeModuleId=null,Z()},onSelectModule:g=>{g!==null&&v.progression&&!v.progression.bypassLocks&&v.progression.modules.get(g)?.unlocked===!1||(v.activeModuleId=g,Z())},onOpenLesson:g=>gt(g,"study"),onPracticeChapterWords:h,onOpenExam:m});else if(v.tab==="practice"){const g=!!(v.progression&&!v.progression.bypassLocks);fn(o,{subTab:v.practiceSubTab,activeSkill:v.activeSkill,skillExercises:v.skillExercises,studentId:v.userId,profile:v.profile,harakatMode:v.profile?.harakat_mode||"full",unlockedWordIds:g?v.progression.unlockedWordIds:null,unlockedLessonsCount:g?v.progression.unlockedLessonIds.size:void 0,totalLessonsCount:v.overview?.lessons.length,wordsSrsView:In,onChangeSubTab:f=>{v.practiceSubTab=f,v.activeSkill=null,Z()},onStartSkill:f=>jn(f),onClearActiveSkill:()=>{v.activeSkill=null,Z()},onRequireSignIn:()=>Q("profile"),onProfileUpdated:async()=>{await Oe()}})}else if(v.tab==="exams")Tn.mount(o,{studentId:v.userId,profile:v.profile,overview:v.overview,progression:v.progression,focusExamId:v.focusExamId,onClearFocusExam:()=>{v.focusExamId=null},autoStartPlacement:v.autoStartPlacement,onClearAutoStartPlacement:()=>{v.autoStartPlacement=!1},harakatMode:v.profile?.harakat_mode||"full",onRequireSignIn:()=>Q("profile"),onProfileUpdated:async()=>{await Oe()},onPlacementApplied:(g,f)=>{g&&(v.selectedLevelId=g,v.activeModuleId=null),v.flash=`${A(j.prefs.lang,"ex_diag_applied")}: ${f}!`,Q("study")}});else if(v.tab==="live"){if(!n){o.innerHTML=`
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
      `,o.querySelector("#solo-live-goto-profile")?.addEventListener("click",()=>Q("profile")),o.querySelector("#solo-live-goto-home")?.addEventListener("click",()=>Q("home"));return}je.mount(o,{userId:v.userId,profile:v.profile,onRequireSignIn:()=>{je.unmount(),Q("profile")},onOpenJoinGroup:()=>{je.unmount(),Q("profile")},onOpenAudienceSettings:()=>{je.unmount(),Is.selectSubTab("live_audience"),Q("teacher")}})}else v.tab==="teacher"?v.userId?a?Is.mount(o,{userId:v.userId,profile:v.profile,overview:v.overview,onOpenLiveClassroom:()=>Q("live"),onOpenCourses:()=>Q("study",{resetModule:!0}),onOpenExams:()=>Q("exams")}):oa(o,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):dt(o):v.tab==="admin"?zn(o):dt(o)}function oa(i,e){i.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${t(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,i.querySelector("#denied-go-home")?.addEventListener("click",()=>Q("home"))}function Pn(i){const e=j.prefs.lang,s=ra();i.innerHTML=`
    ${v.flash?`<div class="card" style="margin:0 auto 16px;max-width:720px;border-color:var(--brand)">${t(v.flash)}</div>`:""}
    <div class="onboarding-wrap">
      <div class="auth-gate-hero">
        <div class="auth-gate-emblem">ض</div>
        <h1 class="auth-gate-title">${t(A(e,"ob_title"))}</h1>
        <p class="auth-gate-subtitle">${t(A(e,"ob_subtitle"))}</p>
      </div>

      ${s?`<div class="card" style="border-color:var(--brand);text-align:center;padding:12px 16px">
               <b>${t(A(e,"ob_invite_detected"))}</b>
             </div>`:""}

      <div class="onboarding-grid">
        <section class="card onboarding-card ${s?"":"onboarding-card-featured"}">
          <div class="onboarding-icon">🧭</div>
          <h3 style="margin:0 0 8px">${t(A(e,"ob_solo_title"))}</h3>
          <p class="small muted" style="margin:0 0 18px;flex:1">${t(A(e,"ob_solo_desc"))}</p>
          <button type="button" class="btn ${s?"outline":""}" id="ob-choose-solo" style="width:100%">
            ${t(A(e,"ob_solo_cta"))}
          </button>
        </section>

        <section class="card onboarding-card ${s?"onboarding-card-featured":""}">
          <div class="onboarding-icon">🎓</div>
          <h3 style="margin:0 0 8px">${t(A(e,"ob_group_title"))}</h3>
          <p class="small muted" style="margin:0 0 14px;flex:1">${t(A(e,"ob_group_desc"))}</p>
          <form id="ob-group-form" style="display:flex;flex-direction:column;gap:10px">
            <input
              name="invite_code"
              value="${t(s)}"
              maxlength="12"
              required
              autocomplete="off"
              style="text-transform:uppercase;letter-spacing:2px;font-weight:700;text-align:center"
              placeholder="${t(A(e,"ob_code_placeholder"))}"
            />
            <button type="submit" class="btn ${s?"":"outline"}" style="width:100%">
              ${t(A(e,"ob_code_submit"))}
            </button>
          </form>
        </section>
      </div>

      <p class="small muted" style="text-align:center;margin:0">${t(A(e,"ob_footer_note"))}</p>
    </div>
  `,i.querySelector("#ob-choose-solo")?.addEventListener("click",async a=>{const d=a.currentTarget;d.disabled=!0,Ms();const n=new Date().toISOString();if(v.userId){const{error:l}=await w.rpc("complete_onboarding",{p_mode:"solo"});if(l){d.disabled=!1,v.flash=`Не удалось сохранить выбор: ${l.message}`,Z();return}v.profile&&(v.profile.study_mode="solo",v.profile.onboarding_completed_at=n)}v.flash=null,Q("home")}),i.querySelector("#ob-group-form")?.addEventListener("submit",async a=>{a.preventDefault();const d=a.currentTarget,n=d.querySelector('button[type="submit"]'),l=new FormData(d),r=String(l.get("invite_code")||"").trim().toUpperCase();if(!r)return;n&&(n.disabled=!0);const{error:c}=await w.rpc("join_group",{p_code:r});if(c){n&&(n.disabled=!1),v.flash=`Не удалось присоединиться к группе: ${c.message}`,Z();return}Ms();const u=new Date().toISOString();v.userId&&(await w.rpc("complete_onboarding",{p_mode:"group"}),v.profile&&(v.profile.study_mode="group",v.profile.onboarding_completed_at=u)),v.flash="✓ Вы успешно присоединились к учебной группе преподавателя!",Q("home")})}function dt(i){if(v.passwordRecoveryMode){i.innerHTML=`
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
    `,i.querySelector("#cancel-recovery")?.addEventListener("click",()=>{v.passwordRecoveryMode=!1,v.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),Z()});return}if(!v.userEmail||!v.userId){const e=v.authMode==="signup",s=v.authMode==="forgot",a=j.prefs.lang;i.innerHTML=`
      ${v.flash?`<div class="auth-flash">${t(v.flash)}</div>`:""}
      <div class="auth-gate-wrap">
        <div class="auth-gate-left">
          <div class="auth-gate-hero">
            <div class="auth-gate-emblem">ض</div>
            <h1 class="auth-gate-title">Arabic Room</h1>
            <p class="auth-gate-subtitle">${t(A(a,"auth_subtitle"))}</p>
          </div>

          <div class="auth-lang-box">
            <div class="auth-lang-label">${t(A(a,"auth_choose_lang"))}</div>
            <div class="auth-lang-bar" role="group" aria-label="${t(A(a,"auth_choose_lang"))}">
              ${js.map(d=>`<button type="button" class="auth-lang-pill ${a===d.code?"active":""}" data-auth-lang="${d.code}">${t(d.native)}</button>`).join("")}
            </div>
          </div>
        </div>

        <section class="card auth-gate-card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">
              ${s?t(A(a,"auth_title_forgot")):e?t(A(a,"auth_title_signup")):t(A(a,"auth_title_signin"))}
            </h3>
            ${s?`<button class="btn outline sm" type="button" id="back-to-signin">${t(A(a,"auth_back_signin"))}</button>`:`<button class="btn outline sm" type="button" id="toggle-auth">
                     ${e?t(A(a,"auth_toggle_signin")):t(A(a,"auth_toggle_signup"))}
                   </button>`}
          </div>
          <p class="small muted" style="margin:0 0 14px">
            ${s?t(A(a,"auth_desc_forgot")):t(A(a,"auth_desc_signin"))}
          </p>
          ${s?"":`<button class="btn-google" type="button" id="google-auth-btn">
                   <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                     <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                     <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                     <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                     <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                   </svg>
                   <span>${t(A(a,"auth_btn_google"))}</span>
                 </button>
                 ${De()==="ios"?`<button class="btn-apple" type="button" id="apple-auth-btn" style="margin-top:8px">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                          </svg>
                          <span>Sign in with Apple</span>
                        </button>`:""}
                 <div class="auth-divider"><span>${t(A(a,"auth_or_email"))}</span></div>`}
          <form id="auth-form">
            ${e?`<div class="field"><label class="small">${t(A(a,"auth_label_name"))}</label><input name="full_name" required minlength="2" placeholder="Ясир Ахмадов" /></div>`:""}
            <div class="field"><label class="small">${t(A(a,"auth_label_email"))}</label><input name="email" type="email" required placeholder="name@example.com" /></div>
            ${s?"":`<div class="field"><label class="small">${t(A(a,"auth_label_pass"))}</label><input name="password" type="password" required minlength="6" placeholder="••••••••" /></div>`}
            <button class="btn" type="submit" style="width:100%">
              ${s?t(A(a,"auth_btn_forgot")):e?t(A(a,"auth_btn_signup")):t(A(a,"auth_btn_signin"))}
            </button>
            ${!e&&!s?`<div class="row" style="justify-content:space-between;margin-top:12px">
                     <button type="button" class="btn outline sm" id="goto-forgot">${t(A(a,"auth_forgot_link"))}</button>
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${t(A(a,"auth_privacy"))}</a>
                   </div>`:`<div style="text-align:center;margin-top:12px">
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${t(A(a,"auth_privacy"))}</a>
                   </div>`}
          </form>
        </section>
      </div>
    `,i.querySelectorAll("[data-auth-lang]").forEach(d=>{d.addEventListener("click",()=>{const n=d.dataset.authLang;if(n){j.prefs.lang=n;try{localStorage.setItem("arabic_room_prefs_v1",JSON.stringify(j.prefs)),localStorage.setItem("arabic_room_preauth_lang",n)}catch{}document.documentElement.lang=n,Z()}})}),i.querySelector("#google-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",j.prefs.lang)}catch{}const{error:l}=await ls("google");l&&(n.disabled=!1,v.flash=`Не удалось войти через Google: ${l}`,Z())}),i.querySelector("#apple-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",j.prefs.lang)}catch{}const{error:l}=await ls("apple");l&&(n.disabled=!1,v.flash=`Не удалось войти через Apple: ${l}`,Z())}),i.querySelector("#toggle-auth")?.addEventListener("click",()=>{v.authMode=v.authMode==="signin"?"signup":"signin",v.flash=null,Z()}),i.querySelector("#goto-forgot")?.addEventListener("click",()=>{v.authMode="forgot",v.flash=null,Z()}),i.querySelector("#back-to-signin")?.addEventListener("click",()=>{v.authMode="signin",v.flash=null,Z()}),i.querySelector("#guest-open-settings")?.addEventListener("click",ht),i.querySelector("#guest-open-live")?.addEventListener("click",()=>Q("live"));return}i.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',wn(i,{userId:v.userId,userEmail:v.userEmail,profile:v.profile,overview:v.overview,progression:v.progression,flash:v.flash,onSignOut:async()=>{v.userId&&await Promise.all([Fs(v.userId),Bs()]).catch(()=>{}),await w.auth.signOut(),v.userId=null,v.userEmail=null,v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.unreadChat=0,ct(),Xe(),v.flash=A(j.prefs.lang,"auth_signed_out"),Z()},onOpenSettings:ht,onOpenLive:()=>Q("live"),onOpenTeacher:()=>Q("teacher"),onOpenAdmin:()=>Q("admin"),onOpenTab:e=>{v.flash=null,Q(e)},onOpenLesson:e=>{v.flash=null,gt(e,"profile")},onProfileRefresh:async()=>{await Oe()}})}function zn(i){if(v.profile?.role==="admin"){An.mount(i,{profile:v.profile,onCurriculumChanged:async()=>{v.overview=await Wt(j.prefs.lang),v.progression=await Qe(v.overview,v.userId,v.profile)},onOpenExamsManager:()=>Q("exams"),onOpenLiveConfig:()=>Q("live"),onOpenPlatformSettings:ht});return}if(!v.userId){dt(i);return}oa(i,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async i=>{const e=i.target;if(e.id==="auth-form"){i.preventDefault();const s=new FormData(e),a=String(s.get("email")||"").trim(),d=String(s.get("password")||""),n=String(s.get("full_name")||"").trim();if(v.authMode==="forgot"){const l=rs(),{error:r}=await w.auth.resetPasswordForEmail(a,{redirectTo:l});v.flash=r?`Не удалось отправить письмо: ${r.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",v.authMode="signin",Z();return}if(v.authMode==="signup"){const{error:l}=await w.auth.signUp({email:a,password:d,options:{emailRedirectTo:rs(),data:{full_name:n,lang:j.prefs.lang}}});v.flash=l?`Ошибка регистрации: ${l.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:l}=await w.auth.signInWithPassword({email:a,password:d});v.flash=l?`Ошибка входа: ${l.message}`:null}await Ie()}else if(e.id==="new-password-form"){i.preventDefault();const s=new FormData(e),a=String(s.get("new_password")||""),d=String(s.get("confirm_password")||"");if(a.length<6){v.flash="Пароль должен содержать не менее 6 символов.",Z();return}if(a!==d){v.flash="Введённые пароли не совпадают.",Z();return}const{error:n}=await w.auth.updateUser({password:a});if(n){v.flash=`Ошибка обновления пароля: ${n.message}`,Z();return}v.passwordRecoveryMode=!1,v.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await Ie()}else if(e.id==="join-group-form"){i.preventDefault();const s=new FormData(e),a=String(s.get("code")||"").trim();if(!a)return;const{error:d}=await w.rpc("join_group",{p_code:a});v.flash=d?`Ошибка: ${d.message}`:"Вы успешно присоединились к учебной группе!",await Ie()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const i=la(window.location.hash);i.practiceSub&&(v.practiceSubTab=i.practiceSub),v.tab!==i.tab&&(v.tab==="live"&&i.tab!=="live"&&je.unmount(),v.activeLesson=null,v.activeSkill=null,v.tab=i.tab,Z())});w.auth.onAuthStateChange((i,e)=>{if(i==="PASSWORD_RECOVERY"){v.passwordRecoveryMode=!0,v.activeLesson=null,v.activeSkill=null,v.tab="profile",Z();return}i==="SIGNED_IN"&&e?.user&&(v.flash=null,window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),v.userId!==e.user.id&&Ie())});Ie();
