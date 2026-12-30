import{f as Aa,g as Ke,h as Ia,p as ps,i as ms,j as ie,k as Mt,l as Ks,s as x,m as _e,a as P,n as we,q as Ve,r as it,e as s,t as q,I as oe,v as kt,w as Xt,x as Jt,y as St,z as Qs,A as vt,B as bt,C as Ta,D as Ma,E as Ca,F as Ra,G as Na,H as za,J as Pa,K as Oa,L as ja,c as yt,M as Fa,N as hs,O as Xs,P as Yt,Q as Js,R as Da,S as Ba,o as Ys,T as Ha,U as Wa,b as Ua,V as Va,u as Zs,d as ea,W as fs,X as Ga,Y as gs}from"./ChatOverlay-wCBZWkRy.js";const Ka=1200,Qa=12e3,Xa=15e5,vs="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";function Ct(i){const e=new Uint8Array(i),t=32768;let a="";for(let d=0;d<e.length;d+=t){const n=e.subarray(d,Math.min(d+t,e.length));a+=String.fromCharCode.apply(null,Array.from(n))}return btoa(a)}class Ja{sharedAudio=null;sharedAudioUnlocked=!1;currentSource=null;audioCtx=null;activeCleanup=null;stopTimer=null;sequenceToken=0;lifecycleBound=!1;studioRate=1;fallbackTtsRate=.9;constructor(){this.bindLifecycleListeners()}bindLifecycleListeners(){if(this.lifecycleBound||typeof document>"u")return;this.lifecycleBound=!0;const e=()=>{if(document.visibilityState==="hidden")return;const t=this.audioCtx;t&&(t.state==="suspended"||t.state==="interrupted")&&t.resume().catch(()=>{})};document.addEventListener("visibilitychange",e),window.addEventListener("pageshow",e)}getSharedAudio(){if(typeof Audio>"u")return null;if(!this.sharedAudio){const e=new Audio;e.preload="auto",e.setAttribute?.("playsinline","true"),this.sharedAudio=e}return this.sharedAudio}unlockSharedAudioSync(){if(this.sharedAudioUnlocked)return;const e=this.getSharedAudio();if(e){this.sharedAudioUnlocked=!0;try{e.src=vs;const t=e.play();t&&typeof t.then=="function"&&t.then(()=>{e.src===vs&&e.pause()}).catch(()=>{this.sharedAudioUnlocked=!1})}catch{this.sharedAudioUnlocked=!1}}}createFreshAudioContext(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;if(this.audioCtx&&this.audioCtx.state!=="closed"){const t=this.audioCtx;this.audioCtx=null,t.close().catch(()=>{})}return this.audioCtx=new e,this.audioCtx}catch{return this.audioCtx=null,null}}ensureAudioContextSync(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;(!this.audioCtx||this.audioCtx.state==="closed")&&(this.audioCtx=new e);const t=this.audioCtx.state;return(t==="suspended"||t==="interrupted")&&this.audioCtx.resume().catch(()=>{}),this.audioCtx}catch{return null}}async resumeWithTimeout(e){const t=e.state;if(t==="running")return!0;if(t==="closed")return!1;try{return await Promise.race([e.resume().then(()=>e.state==="running"),new Promise(d=>window.setTimeout(()=>d(e.state==="running"),Ka))])}catch{return!1}}async getRunningAudioContext(){let e=this.ensureAudioContextSync();return e?await this.resumeWithTimeout(e)?e:(e=this.createFreshAudioContext(),e&&await this.resumeWithTimeout(e)?e:null):null}stopSharedAudioElement(){const e=this.sharedAudio;if(e)try{e.onended=null,e.onerror=null,e.onabort=null,e.oncanplay=null,e.pause()}catch{}}stop(){if(this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.currentSource){try{this.currentSource.onended=null,this.currentSource.stop(),this.currentSource.disconnect()}catch{}this.currentSource=null}if(this.stopSharedAudioElement(),Aa(),this.activeCleanup){const e=this.activeCleanup;this.activeCleanup=null,e()}if("speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}async speakArabic(e,t="m",a,d=!0){this.stop(),Ke()!=="ios"&&this.unlockSharedAudioSync();const n=this.sequenceToken;return this.playSingleInternal(e,t,a,n,d)}playSrcViaHtmlAudio(e,t){if(t!==this.sequenceToken)return Promise.resolve("aborted");const a=this.getSharedAudio();return a?new Promise(d=>{let n=!1,l=null;const r=o=>{n||(n=!0,l!==null&&(window.clearTimeout(l),l=null),this.activeCleanup===u&&(this.activeCleanup=null),t===this.sequenceToken&&(a.onended=null,a.onerror=null,a.oncanplay=null),d(o))},u=()=>r("aborted");this.activeCleanup=u,l=window.setTimeout(()=>{this.stopSharedAudioElement(),r("failed")},Qa),a.onended=null,a.onerror=null,a.oncanplay=null;try{a.pause()}catch{}const p=Math.max(.5,Math.min(2,this.studioRate||1));a.src=e,a.playbackRate=p,a.oncanplay=()=>{l!==null&&(window.clearTimeout(l),l=null)},a.onended=()=>r("played"),a.onerror=()=>r("failed");const m=a.play();m&&typeof m.then=="function"&&m.then(()=>{this.sharedAudioUnlocked=!0,l!==null&&(window.clearTimeout(l),l=null)}).catch(()=>r("failed"))}):Promise.resolve("failed")}async playBufferViaWebAudio(e,t){const a=await this.getRunningAudioContext();if(t!==this.sequenceToken)return"aborted";if(!a)return"context_unavailable";let d;try{d=await a.decodeAudioData(e.slice(0))}catch{return"decode_failed"}return t!==this.sequenceToken?"aborted":!d||d.duration<=0?"decode_failed":new Promise(n=>{let l=!1;const r=c=>{if(!l){l=!0,this.activeCleanup===u&&(this.activeCleanup=null),f!==null&&(window.clearTimeout(f),f=null),this.currentSource===p&&(this.currentSource=null);try{p.onended=null,p.disconnect()}catch{}n(c)}},u=()=>r("aborted");this.activeCleanup=u;const p=a.createBufferSource();p.buffer=d;const m=Math.max(.5,Math.min(2,this.studioRate||1));p.playbackRate.value=m,p.connect(a.destination),this.currentSource=p;const o=Math.ceil(d.duration/m*1e3)+2500;let f=window.setTimeout(()=>r("played"),o);p.onended=()=>r("played");try{p.start(0)}catch{r("context_unavailable")}})}async playSingleInternal(e,t,a,d,n=!0){if(d===this.sequenceToken){if(a){let l=!1;const r=await Ia(a);if(d!==this.sequenceToken)return;if(r){if(Ke()==="ios"){const m=Ct(r.buffer),o=await ps(m,this.studioRate);if(o==="played"||o==="aborted"||d!==this.sequenceToken)return;o==="decode_failed"&&(l=!0,await ms(a))}if(d!==this.sequenceToken)return;if(!l&&r.buffer.byteLength<=Xa)try{const m=`data:${r.mime||"audio/mpeg"};base64,${Ct(r.buffer)}`,o=await this.playSrcViaHtmlAudio(m,d);if(o==="played"||o==="aborted"||d!==this.sequenceToken)return}catch{}if(d!==this.sequenceToken)return;if(!l){const m=await this.playBufferViaWebAudio(r.buffer,d);if(m==="played"||m==="aborted"||d!==this.sequenceToken)return;l=!0,await ms(a)}}if(d!==this.sequenceToken)return;if(!ie())return n?this.speakWithBrowserTts(e,t,d):void 0;if(Ke()==="ios"){const m=await Mt(a,{bypassHttpCache:l});if(d!==this.sequenceToken)return;if(m){const o=await ps(Ct(m.buffer),this.studioRate);if(o==="played"||o==="aborted"||d!==this.sequenceToken)return}}if(d!==this.sequenceToken)return;Mt(a,{bypassHttpCache:l});const u=await this.playSrcViaHtmlAudio(a,d);if(u==="played"||u==="aborted"||d!==this.sequenceToken)return;const p=await Mt(a,{bypassHttpCache:l});if(d!==this.sequenceToken)return;if(p){const m=await this.playBufferViaWebAudio(p.buffer,d);if(m==="played"||m==="aborted"||d!==this.sequenceToken)return}return n?this.speakWithBrowserTts(e,t,d):void 0}if(n)return this.speakWithBrowserTts(e,t,d)}}speakWithBrowserTts(e,t,a){return a!==this.sequenceToken||!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(d=>{let n=!1;const l=()=>{n||(n=!0,this.activeCleanup===l&&(this.activeCleanup=null),d())};this.activeCleanup=l;try{window.speechSynthesis.cancel();const r=e.replace(/___/g," ").trim(),u=new SpeechSynthesisUtterance(r);u.lang="ar-SA",u.rate=this.fallbackTtsRate,u.pitch=t==="f"?1.08:.98;const m=window.speechSynthesis.getVoices().filter(o=>o.lang.toLowerCase().startsWith("ar"));m.length>0&&(u.voice=m[0]),u.onend=l,u.onerror=l,window.speechSynthesis.speak(u)}catch{l()}})}async playDialogSequence(e,t){this.stop(),Ke()!=="ios"&&this.unlockSharedAudioSync();const a=this.sequenceToken;for(const d of e){if(a!==this.sequenceToken||(t(d.id),await this.playSingleInternal(d.ar_vocalized,d.voice,d.audio_url,a,!0),a!==this.sequenceToken))break;await new Promise(n=>{let l=!1;const r=()=>{l||(l=!0,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.activeCleanup===r&&(this.activeCleanup=null),n())};this.activeCleanup=r,this.stopTimer=window.setTimeout(r,300)})}a===this.sequenceToken&&t(null)}}const Q=new Ja,Ya=/[\u061C\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,Za=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,ei=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function ta(i){return(i||"").replace(Za,"")}function te(i,e="full"){return i?e==="plain"?ta(i):e==="endings"?i.replace(ei,""):i:""}function Se(i){return ta((i||"").normalize("NFKC").replace(Ya,"")).replace(/[أإآٱ]/g,"ا").replace(/[ىی]/g,"ي").replace(/ک/g,"ك").replace(/[ةھہە]/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function sa(i){return String(i).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}class aa{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;await Ks(!1),this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=t=>{t.data&&t.data.size>0&&this.chunks.push(t.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,t)=>{const a=this.mediaRecorder;if(!a){t(new Error("Запись не была запущена"));return}a.onstop=async()=>{const d=a.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const n=new Blob(this.chunks,{type:d}),l=await ti(n,24e3),r=URL.createObjectURL(l.blob);e({blob:l.blob,url:r,durationSec:l.durationSec})}catch(n){t(n)}},a.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function ti(i,e){const t=await i.arrayBuffer(),a=window.AudioContext||window.webkitAudioContext,d=new a;try{const n=await d.decodeAudioData(t.slice(0)),l=n.getChannelData(0),r=n.numberOfChannels>1?n.getChannelData(1):null,u=new Float32Array(n.length);for(let b=0;b<n.length;b++)u[b]=r?(l[b]+r[b])*.5:l[b];const p=n.sampleRate/e,m=Math.max(1,Math.round(u.length/p)),o=new Float32Array(m);for(let b=0;b<m;b++){const $=Math.min(u.length-1,Math.floor(b*p));o[b]=u[$]}const f=.012,c=Math.round(e*.08);let h=0,v=o.length-1;for(;h<v&&Math.abs(o[h])<f;)h++;for(;v>h&&Math.abs(o[v])<f;)v--;h=Math.max(0,h-c),v=Math.min(o.length-1,v+c);const w=v>h+400?o.subarray(h,v+1):o;let y=0;for(let b=0;b<w.length;b++){const $=Math.abs(w[b]);$>y&&(y=$)}const L=y>.02?Math.min(3.2,.89/y):1,S=si(w,e,L);return{blob:new Blob([S],{type:"audio/wav"}),durationSec:Number((w.length/e).toFixed(2))}}finally{await d.close().catch(()=>{})}}function si(i,e,t){const a=i.length*2,d=new ArrayBuffer(44+a),n=new DataView(d),l=(u,p)=>{for(let m=0;m<p.length;m++)n.setUint8(u+m,p.charCodeAt(m))};l(0,"RIFF"),n.setUint32(4,36+a,!0),l(8,"WAVE"),l(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,e,!0),n.setUint32(28,e*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),l(36,"data"),n.setUint32(40,a,!0);let r=44;for(let u=0;u<i.length;u++){const p=Math.max(-1,Math.min(1,i[u]*t));n.setInt16(r,p<0?p*32768:p*32767,!0),r+=2}return d}const ai=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],bs={3:8,5:12,7:15,10:20},dt=20,ii={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function ni(i,e){const t=Math.abs(i)%10,a=Math.abs(i)%100;return t===1&&a!==11?e[0]:t>=2&&t<=4&&(a<10||a>=20)?e[1]:e[2]}function Zt(i="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:i})}catch{return new Date().toISOString().slice(0,10)}}const ia="arabic_room_fav_words_v1";function et(){try{const i=localStorage.getItem(ia);return i?new Set(JSON.parse(i)):new Set}catch{return new Set}}function na(i){try{localStorage.setItem(ia,JSON.stringify([...i]))}catch{}}async function es(i,e,t){const a=!t,d=et();return a?d.add(e):d.delete(e),na(d),i&&(a?await x.from("favorite_words").upsert({student_id:i,word_id:e}):await x.from("favorite_words").delete().eq("student_id",i).eq("word_id",e)),a}async function Dt(i,e="Europe/Moscow",t=null){const a=Zt(e),d=P.prefs.lang,n=`srs_snap_v2:${i||"anon"}:${d}`,l=r=>({words:r.words,totalProgramWords:r.totalProgramWords,progressMap:new Map(r.progressEntries),favorites:new Set(r.favorites),todayStr:a,todayLog:r.todayStr===a?r.todayLog:null,todayTraining:r.todayStr===a?r.todayTraining:null,history:r.history});if(!ie()){const r=await we(n);return r?l(r):{words:[],totalProgramWords:0,progressMap:new Map,favorites:et(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}try{const[r,u,p,m,o,f,c]=await Promise.all([Ve(()=>x.from("words").select("*").eq("status","published").order("id")),Ve(()=>x.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort").order("word_id")),x.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),x.from("chapters").select("id, module_id").eq("status","published"),x.from("modules").select("id, level_id").eq("status","published"),x.from("levels").select("id").eq("status","published"),d!=="ru"?Ve(()=>x.from("translations").select("entity_id, field, text").eq("entity_type","word").eq("lang",d).eq("status","published").in("field",["ru","text"]).order("id")):Promise.resolve({data:[],error:null})]);if(r.error)throw r.error;const h=new Map;for(const F of c.data??[])F.text&&(F.field==="text"||F.field==="ru")&&h.set(F.entity_id,F.text);const v=new Map((r.data??[]).map(F=>[F.id,h.has(String(F.id))?{...F,ru:h.get(String(F.id))}:F])),w=new Set((f.data??[]).map(F=>F.id)),y=new Set((o.data??[]).filter(F=>w.has(F.level_id)).map(F=>F.id)),L=new Set((m.data??[]).filter(F=>y.has(F.module_id)).map(F=>F.id)),S=(p.data??[]).filter(F=>L.has(F.chapter_id)),b=new Set(S.map(F=>F.id)),$=[],R=new Set,T=new Map;S.forEach((F,K)=>T.set(F.id,K));const C=(u.data??[]).filter(F=>b.has(F.lesson_id)).sort((F,K)=>(T.get(F.lesson_id)??9999)-(T.get(K.lesson_id)??9999)||F.sort-K.sort);for(const F of C){const K=v.get(F.word_id);K&&!R.has(K.id)&&(R.add(K.id),$.push(K))}const D=$.length,O=ts();if(!i){const F=new Map;for(const A of O)F.set(A,{student_id:"guest",word_id:A,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:a,next_review:null,last_rating:2,learned_at:a,updated_at:a});return{words:t?$.filter(A=>t.has(A.id)||O.has(A.id)):$,totalProgramWords:D,progressMap:F,favorites:et(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}const[N,_,k,E,I]=await Promise.all([Ve(()=>x.from("word_progress").select("*").eq("student_id",i).order("word_id")),Ve(()=>x.from("favorite_words").select("word_id").eq("student_id",i).order("word_id")),x.from("daily_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),x.from("training_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),x.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",i).order("reviewed_at",{ascending:!1}).limit(40)]),V=new Map((N.data??[]).map(F=>[F.word_id,F])),re=new Set((_.data??[]).map(F=>F.word_id));na(re);const Y=t?$.filter(F=>{if(t.has(F.id))return!0;const K=V.get(F.id);return!!(K&&(K.stage>0||K.known))}):$,z={words:Y,totalProgramWords:D,progressMap:V,favorites:re,todayStr:a,todayLog:k.data??null,todayTraining:E.data??null,history:I.data??[]};return it(n,{words:Y,totalProgramWords:D,progressEntries:[...V.entries()],favorites:[...re],todayStr:a,todayLog:z.todayLog,todayTraining:z.todayTraining,history:z.history}),z}catch(r){const u=await we(n);if(u)return l(u);throw r}}function ys(i){return!!(i&&(i.stage>0||i.known))}function tt(i){return!!(i&&(i.stage>=3||i.known))}function li(i){return!!(i&&i.stage>=3)}function _t(i){return!!(i&&i.stage>0&&(i.mistakes>=2||i.lapses>=1))}function Qe(i,e,t,a=999){return i.filter(d=>{const n=e.get(d.id);return!!(n&&n.stage>0&&n.next_review&&n.next_review<=t)}).sort((d,n)=>{const l=e.get(d.id),r=e.get(n.id),u=(l.next_review||"").localeCompare(r.next_review||"");return u!==0?u:(r.mistakes||0)-(l.mistakes||0)}).slice(0,a)}function ct(i,e,t,a=[]){const d=new Set(a),n=new Set;for(const r of i)ys(e.get(r.id))&&n.add(`${r.ar_plain}|${r.ru}`);const l=[];for(const r of i){if(l.length>=t)break;if(d.has(r.id)||ys(e.get(r.id)))continue;const u=`${r.ar_plain}|${r.ru}`;n.has(u)||(n.add(u),l.push(r))}return l}function Rt(i,e){return ct(i,e,99999).length}function _s(i,e){return e>dt?Math.max(3,Math.ceil(i/2)):i}function Bt(i,e){const t=[];return i.length>0&&t.push("intro","speak","practice"),e.length>0&&t.push("review"),i.length>0&&t.push("final"),t}function ws(i){const{words:e,progressMap:t,todayStr:a,todayLog:d}=i,n=new Set(d?.review_ids??[]),l=[],r=new Set,u=m=>{l.length>=10||r.has(m.id)||(r.add(m.id),l.push(m))},p=!!d?.completed_at;for(const m of e){const o=t.get(m.id);if(!o||o.stage<=0||o.first_seen!==a)continue;const f=o.learned_at?Date.now()-Date.parse(o.learned_at):0;(p||f>=4*3600*1e3)&&u(m)}for(const m of Qe(e,t,a,30))n.has(m.id)||u(m);for(const m of e)_t(t.get(m.id))&&u(m);for(const m of e)i.favorites.has(m.id)&&(t.get(m.id)?.stage??0)>0&&u(m);return l}async function ri(i){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}});return}try{const{error:e}=await x.rpc("set_daily_goal",{g:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}})}}async function oi(i,e){const{data:t,error:a}=await x.rpc("start_day",{p_new:i,p_review:e});if(a)throw a;return t}async function di(i){const{data:e,error:t}=await x.rpc("day_step",{p_step:i});if(t)throw t;return e}async function ci(i){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}});return}try{const{error:e}=await x.rpc("mark_word_known",{p_word_id:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}})}}async function Nt(i){if(i.length){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}});return}try{const{error:e}=await x.rpc("record_words",{items:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}})}}}async function ui(i){if(!ie())return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i};try{const{data:e,error:t}=await x.rpc("complete_day",{p_accuracy:i});if(t)throw t;return e}catch{return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i}}}async function pi(i,e){if(!ie())return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e};try{const{data:t,error:a}=await x.rpc("complete_training",{p_words:i,p_accuracy:e});if(a)throw a;return t}catch{return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e}}}function Me(i){const e=[...i];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function mi(i,e,t){const a=t==="ar"?i.ar_vocalized:i.ru,d=Me(e.filter(r=>r.id!==i.id).map(r=>t==="ar"?r.ar_vocalized:r.ru).filter(r=>r&&r!==a)),n=[];for(const r of d)if(n.includes(r)||n.push(r),n.length>=3)break;const l=Me([a,...n]);return{options:l,correctIdx:l.indexOf(a)}}function Ge(i,e,t){const a=i==="listen"&&!e.audio_url?"ar2ru":i,{options:d,correctIdx:n}=mi(e,t,a==="ru2ar"?"ar":"ru");return{kind:a,word:e,options:d,correctIdx:n}}class hi{recorder=new aa;clip=null;openDailyNorm(e){this.close();const t=this.createBackdrop(),a=new Map(e.allWords.map(v=>[v.id,v]));let d={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},n=d.accuracy??null;const l=v=>v.map(w=>a.get(w)).filter(w=>!!w),r=()=>{const v=Bt(d.new_ids,d.review_ids),w=v.find(S=>!d.steps[S]);if(!w){h();return}const y=v.indexOf(w)+1,L=v.length;if(w==="intro")f("intro",y,L);else if(w==="speak")f("speak",y,L);else if(w==="practice"){const S=l(d.new_ids),b=Me(S).map((R,T)=>Ge(T%2===0?"listen":"ar2ru",R,e.allWords)),$=Me(S).map(R=>Ge("ru2ar",R,e.allWords));b.length>1&&$[0]?.word.id===b[b.length-1]?.word.id&&$.push($.shift()),c("practice",[...b,...$],y,L,!1)}else if(w==="review"){const S=l(d.review_ids),b=["ar2ru","ru2ar","listen"],$=Me(S).map((R,T)=>Ge(b[T%3],R,e.allWords));c("review",$,y,L,!0)}else{const S=l(d.new_ids),b=Me(S).map($=>Ge("ru2ar",$,e.allWords));c("final",b,y,L,!1)}},u=async v=>{e.extraMode?d.steps[v]=!0:d=await di(v)},p=(v,w,y)=>{const L=Math.round((v-1)/Math.max(1,w)*100);return`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="${s(m("modal_close"))}">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${L}%"></i></div>
          <span class="small muted" style="font-weight:700">${v}/${w} · ${s(y)}</span>
        </div>
      `},m=v=>q(P.prefs.lang,v),o=v=>m(v==="intro"?"srs_step_intro":v==="speak"?"srs_step_speak":v==="practice"?"srs_step_practice":v==="review"?"srs_step_review":"srs_step_final"),f=(v,w,y)=>{let L=0;const S=()=>{const b=l(d.new_ids);if(L>=b.length){u(v).then(r);return}const $=b[L];this.clearClip(),t.innerHTML=`
          <div class="card srs-modal">
            ${p(w,y,o(v))}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${s(m(v==="intro"?"quiz_new_word":"quiz_pron_word"))} ${L+1} / ${b.length}
            </div>

            <div class="ar srs-big-word">${s(te($.ar_vocalized,e.harakatMode))}</div>
            ${$.transcription?`<div class="small muted" style="text-align:center">[${s(kt($.transcription,P.prefs.lang))}]</div>`:""}
            <div class="srs-word-ru">${s($.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="${s(m("les_listen"))}">
                ${oe}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${$.root?`<span class="small muted">${s(m("srs_root"))}: <b class="ar" style="font-size:18px">${s($.root)}</b></span>`:""}
              ${$.plural_ar?`<span class="small muted">${s(m("srs_plural"))}: <b class="ar" style="font-size:18px">${s(te($.plural_ar,e.harakatMode))}</b></span>`:""}
            </div>

            ${v==="speak"?`
              <div class="speak-box" style="margin-bottom:14px">
                <p class="small muted" style="margin:0 0 10px">
                  ${s(m("quiz_speak_hint"))}
                </p>
                <button type="button" class="btn outline sm" id="srs-rec-btn">${s(m("quiz_rec_self"))}</button>
                <div id="srs-rec-slot" style="margin-top:10px"></div>
              </div>
            `:""}

            <div class="list-stack" style="margin-top:14px">
              <button type="button" class="btn" id="srs-card-next" style="width:100%">
                ${s(L+1<b.length?m("quiz_next"):m(v==="intro"?"quiz_to_speak":"quiz_to_practice"))}
              </button>
              ${v==="intro"&&!e.extraMode&&b.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       ${s(m("quiz_know_already"))}
                     </button>`:""}
            </div>
          </div>
        `,t.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),t.querySelector("#srs-say-word")?.addEventListener("click",()=>{Q.speakArabic($.ar_vocalized,"m",$.audio_url)}),v==="intro"&&Q.speakArabic($.ar_vocalized,"m",$.audio_url);const R=t.querySelector("#srs-rec-btn");R?.addEventListener("click",async()=>{if(this.recorder.isRecording){R.disabled=!0,R.textContent=m("quiz_rec_processing");try{this.clip=await this.recorder.stop();const T=t.querySelector("#srs-rec-slot");T&&this.clip&&(T.innerHTML=`<audio controls autoplay src="${s(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}R.disabled=!1,R.textContent=m("quiz_rec_again");return}try{Q.stop(),await this.recorder.start(),R.textContent=m("quiz_rec_stop")}catch{R.textContent=m("quiz_rec_no_mic")}}),t.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{zt([$.id]),await ci($.id),d.new_ids=d.new_ids.filter(T=>T!==$.id),S()}),t.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),L++,S()})};S()},c=(v,w,y,L,S)=>{this.mountQuizLoop({backdrop:t,questions:w,harakatMode:e.harakatMode,headerHtml:b=>p(y,L,`${o(v)} (${b+1}/${w.length})`),askSelfRating:S,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(b,$)=>{t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${s(m("quiz_saving"))}</p></div>`;const R=b.size,T=[...b.values()].filter(Boolean).length;if(v==="review"){const M=[...b.entries()].map(([C,D])=>({id:C,ok:D,r:D?$.get(C)??2:0}));await Nt(M)}else if(v==="final"){n=R>0?Math.round(T/R*100):100;const M=[...b.entries()].map(([C,D])=>({id:C,ok:D,new:!0}));await Nt(M)}await u(v),r()}})},h=async()=>{t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${s(m("srs_finishing_day"))}</p></div>`,zt([...d.new_ids,...d.review_ids]);let v=e.currentStreak;!e.extraMode&&!d.completed_at&&(d=await ui(n??100),v=Math.max(1,e.currentStreak||1));const w=l(d.new_ids);t.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${s(e.extraMode?m("quiz_extra_done_title"):m("quiz_norm_done_title"))}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`${w.length}`:`${w.length} / ${d.review_ids.length}${d.accuracy!=null?` · ${d.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${v} ${s(m("home_unit_days"))}</span>
                   <span class="badge ok">+50 XP</span>
                 </div>`}

          ${w.length?`
            <h3 style="text-align:left;margin:20px 0 8px">${s(m("quiz_session_words"))}</h3>
            <div class="list-stack" style="text-align:left">
              ${w.map(y=>`
                <div class="admin-item-row" style="padding:10px 14px">
                  <div class="row">
                    <button type="button" class="icon-btn" data-done-say="${y.id}">${oe}</button>
                    <b>${s(y.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${s(te(y.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?`<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">${s(m("srs_extra_3"))}</button>`:""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">${s(m("set_done"))}</button>
          </div>
        </div>
      `,t.querySelectorAll("[data-done-say]").forEach(y=>{y.addEventListener("click",()=>{const L=a.get(Number(y.dataset.doneSay));L&&Q.speakArabic(L.ar_vocalized,"m",L.audio_url)})}),t.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),t.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};r()}openWorkout(e){this.close();const t=this.createBackdrop(),a=["ar2ru","ru2ar","listen"],d=e.allWords.length>=4?e.allWords:e.targetWords,n=Me(e.targetWords).map((l,r)=>Ge(a[r%3],l,d));this.mountQuizLoop({backdrop:t,questions:n,harakatMode:e.harakatMode,headerHtml:l=>{const r=Math.round(l/Math.max(1,n.length)*100);return`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="${s(q(P.prefs.lang,"modal_close"))}">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${r}%"></i></div>
            <span class="small muted" style="font-weight:700">${l+1}/${n.length} · ${s(e.title)}</span>
          </div>
        `},askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(l,r)=>{const u=l.size,p=[...l.values()].filter(Boolean).length,m=u>0?Math.round(p/u*100):100,o=[...l.entries()].filter(([,c])=>c).map(([c])=>c);zt(o.length>0?o:[...l.keys()]);const f=c=>q(P.prefs.lang,c);if(e.studentSignedIn){t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${s(f("quiz_saving"))}</p></div>`;const c=[...l.entries()].map(([h,v])=>({id:h,ok:v,r:v?r.get(h)??2:0}));await Nt(c),e.isOfficialDailyTraining&&await pi(u,m)}t.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${s(e.title)} — ${s(f("quiz_done"))}</h2>
            <p class="muted" style="margin:0">${s(f("quiz_correct_of"))}: <b>${p}</b> / <b>${u}</b> · ${s(f("quiz_accuracy"))} <b>${m}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 XP</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">${s(f("set_done"))}</button>
          </div>
        `,t.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let t=0,a=null;const d=new Map,n=new Map,l=()=>{if(t>=e.questions.length){e.onComplete(d,n);return}const r=o=>q(P.prefs.lang,o),u=e.questions[t],p=a!==null,m=p&&a===u.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(t)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${s(u.kind==="listen"?r("quiz_listen_pick"):u.kind==="ar2ru"?r("quiz_pick_tr"):r("quiz_how_ar"))}
          </div>

          ${u.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${oe}</button>
                 </div>`:u.kind==="ar2ru"?`<div class="ar srs-big-word">${s(te(u.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${oe} ${s(r("les_listen"))}</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${s(u.word.ru)}</div>`}

          <div class="options-grid">
            ${u.options.map((o,f)=>{let c="opt-btn";p&&(f===u.correctIdx?c+=" correct":f===a&&(c+=" wrong"));const h=/[\u0600-\u06FF]/.test(o),v=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(o);let w=s(o);if(h&&!v)w=`<span class="ar" dir="rtl" style="font-size:24px">${s(te(o,e.harakatMode))}</span>`;else if(h){const y=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g,L=te(o,e.harakatMode);let S="",b=0;for(const $ of L.matchAll(y)){const R=$.index??0;R>b&&(S+=s(L.slice(b,R))),S+=`<span class="ar-inline" dir="rtl">${s($[0])}</span>`,b=R+$[0].length}b<L.length&&(S+=s(L.slice(b))),w=S}return`
                  <button type="button" class="${c}" data-srs-opt="${f}" ${p?"disabled":""}>
                    ${w}
                  </button>
                `}).join("")}
          </div>

          ${p?e.askSelfRating&&m?`
                <div style="margin-top:16px;text-align:center">
                  <p class="small muted" style="margin:0 0 8px">
                    ${s(r("quiz_rate_prompt"))}
                  </p>
                  <div class="srs-rate-row">
                    <button type="button" class="btn outline sm" data-srs-rate="1">${s(r("quiz_rate_hard"))}</button>
                    <button type="button" class="btn sm" data-srs-rate="2">${s(r("quiz_rate_ok"))}</button>
                    <button type="button" class="btn gold sm" data-srs-rate="3">${s(r("quiz_rate_easy"))}</button>
                  </div>
                </div>
              `:`
                <div class="ex-footer">
                  <button type="button" class="btn" id="srs-q-next" style="width:100%">${s(r("quiz_next"))}</button>
                </div>
              `:""}
        </div>
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{Q.speakArabic(u.word.ar_vocalized,"m",u.word.audio_url)}),!p&&u.kind==="listen"&&Q.speakArabic(u.word.ar_vocalized,"m",u.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(o=>{o.addEventListener("click",()=>{a=Number(o.dataset.srsOpt);const f=a===u.correctIdx;d.has(u.word.id)?f||d.set(u.word.id,!1):d.set(u.word.id,f),Q.speakArabic(u.word.ar_vocalized,"m",u.word.audio_url),l()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(o=>{o.addEventListener("click",()=>{n.set(u.word.id,Number(o.dataset.srsRate)),a=null,t++,l()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{a=null,t++,l()})};l()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),Q.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const Xe=new hi,he=75,fi=.7,la="arabic_room_local_practiced_words_v1",ra="arabic_room_local_passed_exams_v1",oa="ar_placement_level_num";function ts(){try{const i=localStorage.getItem(la);return i?new Set(JSON.parse(i).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function zt(i){try{const e=ts();for(const t of i)typeof t=="number"&&t>0&&e.add(t);localStorage.setItem(la,JSON.stringify([...e]))}catch{}}function da(){try{const i=localStorage.getItem(ra);return i?new Set(JSON.parse(i).filter(Boolean)):new Set}catch{return new Set}}function gi(i){if(i)try{const e=da();e.add(i),localStorage.setItem(ra,JSON.stringify([...e]))}catch{}}function vi(){try{const i=localStorage.getItem(oa);if(i===null||i==="")return null;const e=Number(i);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function $s(i){try{localStorage.setItem(oa,String(i))}catch{}}async function st(i,e,t){const a=t?.role==="admin"||t?.role==="teacher",d=Xt(),n=new Map;for(const[k,E]of Object.entries(d)){const I=Number(k);Number.isFinite(I)&&n.set(I,{bestScore:E.best_score??0,golden:!!E.golden})}const l=ts(),r=da();let u={exams:[],lp:[],wp:[],att:[]};const p=`prog_snap:${e||"anon"}`;if(ie())try{const[k,E,I,V]=await Promise.all([x.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?x.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?x.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?x.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);u={exams:k.data??[],lp:E.data??[],wp:I.data??[],att:V.data??[]},it(p,u)}catch{u=await we(p)??u}else u=await we(p)??u;const m={data:u.exams};for(const k of u.lp){const E=n.get(k.lesson_id);n.set(k.lesson_id,{bestScore:Math.max(E?.bestScore??0,k.best_score??0),golden:!!(E?.golden||k.golden)})}for(const k of u.wp)(k.stage>0||k.known)&&l.add(k.word_id);for(const k of u.att)k.passed&&r.add(k.exam_id);const o=new Map,f=new Map,c=new Map,h=new Map,v=new Set,w=new Set,y=new Set,L=new Set,S=new Set(l);if(!i)return{bypassLocks:a,levels:o,modules:f,chapters:c,lessons:h,unlockedLevelIds:v,unlockedModuleIds:w,unlockedChapterIds:y,unlockedLessonIds:L,unlockedWordIds:S,practicedWordIds:l,passedExamIds:r,isExamUnlocked:()=>({unlocked:!0,reason:null})};const b=P.prefs.lang,$=k=>q(b,k);let R=m.data??[];if(b!=="ru"&&R.length>0){const{data:k}=await x.from("translations").select("entity_id, text").eq("entity_type","exam").eq("field","title").eq("lang",b).eq("status","published").in("entity_id",R.map(E=>E.id));if(k?.length){const E=new Map;for(const I of k)I.text&&E.set(I.entity_id,I.text);R=R.map(I=>({...I,title:E.get(I.id)??I.title}))}}const T=new Map,M=new Map,C=new Map;for(const k of R)k.scope==="chapter"&&k.chapter_id!==null&&!T.has(k.chapter_id)?T.set(k.chapter_id,k):k.scope==="module"&&k.module_id!==null&&!M.has(k.module_id)?M.set(k.module_id,k):k.scope==="level"&&k.level_id!==null&&!C.has(k.level_id)&&C.set(k.level_id,k);const D=new Map;for(const k of i.lessonWordLinks){const E=D.get(k.lesson_id)??[];E.push(k.word_id),D.set(k.lesson_id,E)}let O=null;if(t?.current_level_id){const k=i.levels.find(E=>E.id===t.current_level_id);k&&(O=k.number)}if(O===null){const k=vi();k!==null&&(O=k)}const N=[...i.levels];for(let k=0;k<N.length;k++){const E=N[k],I=O!==null&&E.number<O;let V=a||k===0||O!==null&&E.number<=O,re=null;if(!V&&k>0){const Z=N[k-1];o.get(Z.id)?.completed?V=!0:re=$("gate_open_after").replace("{name}",Z.title)}const Y=i.modules.filter(Z=>Z.level_id===E.id);let z=0;for(let Z=0;Z<Y.length;Z++){const se=Y[Z];let ne=a||I,B=null;if(!ne)if(!V)ne=!1,B=re;else if(Z===0)ne=!0;else{const X=Y[Z-1],ae=f.get(X.id);ae?.completed?ne=!0:ae&&!ae.chaptersOk?B=$("gate_open_after").replace("{name}",`${X.title} (${ae.chaptersCompleted}/${ae.chaptersTotal})`):B=$("gate_open_after").replace("{name}",X.title)}const xe=i.chapters.filter(X=>X.module_id===se.id);let fe=0;for(let X=0;X<xe.length;X++){const ae=xe[X];let le=a||I,be=null;if(!le)if(!ne)le=!1,be=B;else if(X===0)le=!0;else{const ge=xe[X-1],ce=c.get(ge.id);if(ce?.completed)le=!0;else if(ce){const Ae=[];ce.lessonsOk||Ae.push(`${$("gate_ch_lessons")} ≥ ${he}% (${ce.lessonsPassed}/${ce.lessonsTotal})`),ce.wordsOk||Ae.push(`${$("gate_ch_words")} 70% (${ce.wordsPracticed}/${ce.wordsRequired})`),!ce.examPassed&&ce.chapterExamId&&Ae.push(`${$("gate_ch_exam")} ≥ 80%`),be=`${ge.title}: ${Ae.join(" · ")}.`}}const $e=i.lessons.filter(ge=>ge.chapter_id===ae.id);let ye=0;const Ue=new Set;for(let ge=0;ge<$e.length;ge++){const ce=$e[ge],Ae=D.get(ce.id)??[];for(const je of Ae)Ue.add(je);const ds=n.get(ce.id),cs=ds?.bestScore??0,qa=!!ds?.golden,us=I||cs>=he;us&&ye++;let Ie=a||I,Tt=null;if(!Ie)if(!le)Ie=!1,Tt=be;else if(ge===0)Ie=!0;else{const je=$e[ge-1];h.get(je.id)?.passed?Ie=!0:Tt=$("gate_pass_lesson").replace("{name}",je.title).replace("{pct}",String(he))}if(Ie){L.add(ce.id);for(const je of Ae)S.add(je)}h.set(ce.id,{lessonId:ce.id,chapterId:ae.id,unlocked:Ie,lockReason:Ie?null:Tt,passed:us,golden:qa,bestScore:cs})}const ue=[...Ue],ns=ue.filter(ge=>!l.has(ge)),qe=ue.length,Et=I?qe:qe-ns.length,ls=Math.ceil(qe*fi),La=qe>0?Math.round(Et/qe*100):100,qt=I||qe===0||Et>=ls,At=$e.length,It=I||At===0||ye>=At,lt=T.get(ae.id)??null,Ea=It&&qt,rs=I||!lt||r.has(lt.id),os=It&&qt&&rs;le&&y.add(ae.id),os&&fe++,c.set(ae.id,{chapterId:ae.id,moduleId:se.id,unlocked:le,lockReason:le?null:be,lessonsPassed:ye,lessonsTotal:At,lessonsOk:It,wordIds:ue,unpracticedWordIds:ns,wordsPracticed:Et,wordsRequired:ls,wordsTotal:qe,wordsPct:La,wordsOk:qt,chapterExamId:lt?.id??null,chapterExamTitle:lt?.title??null,examReady:Ea,examPassed:rs,completed:os})}const ve=xe.length,Pe=I||ve>0&&fe>=ve,Oe=M.get(se.id)??null,nt=Pe,j=I||!Oe||r.has(Oe.id),U=Pe&&j;ne&&w.add(se.id),U&&z++,f.set(se.id,{moduleId:se.id,levelId:E.id,unlocked:ne,lockReason:ne?null:B,chaptersCompleted:fe,chaptersTotal:ve,chaptersOk:Pe,moduleExamId:Oe?.id??null,moduleExamTitle:Oe?.title??null,examReady:nt,examPassed:j,completed:U})}const F=Y.length,K=I||F>0&&z>=F,A=C.get(E.id)??null,W=K,G=I||!A||r.has(A.id),H=K&&G;V&&v.add(E.id),o.set(E.id,{levelId:E.id,levelNumber:E.number,unlocked:V,lockReason:V?null:re,modulesCompleted:z,modulesTotal:F,modulesOk:K,levelExamId:A?.id??null,levelExamTitle:A?.title??null,examReady:W,examPassed:G,completed:H})}return{bypassLocks:a,levels:o,modules:f,chapters:c,lessons:h,unlockedLevelIds:v,unlockedModuleIds:w,unlockedChapterIds:y,unlockedLessonIds:L,unlockedWordIds:S,practicedWordIds:l,passedExamIds:r,isExamUnlocked:k=>{if(a||k.scope==="placement"||k.scope==="group_custom")return{unlocked:!0,reason:null};if(r.has(k.id))return{unlocked:!0,reason:null};if(k.scope==="chapter"&&k.chapter_id!==null){const E=c.get(k.chapter_id);if(!E)return{unlocked:!0,reason:null};if(!E.unlocked)return{unlocked:!1,reason:$("gate_reach_ch")};if(!E.lessonsOk||!E.wordsOk){const I=[];return E.lessonsOk||I.push(`${$("gate_ch_lessons")} ≥ ${he}% (${E.lessonsPassed}/${E.lessonsTotal})`),E.wordsOk||I.push(`${$("gate_ch_words")} 70% (${E.wordsPracticed}/${E.wordsRequired})`),{unlocked:!1,reason:I.join(" · ")}}return{unlocked:!0,reason:null}}if(k.scope==="module"&&k.module_id!==null){const E=f.get(k.module_id);return E?E.unlocked?E.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`${$("gate_ch_lessons")} (${E.chaptersCompleted}/${E.chaptersTotal})`}:{unlocked:!1,reason:$("gate_reach_mod")}:{unlocked:!0,reason:null}}if(k.scope==="level"&&k.level_id!==null){const E=o.get(k.level_id);return E?!E.unlocked||!E.modulesOk?{unlocked:!1,reason:$("gate_complete_mods").replace("{done}",String(E.modulesCompleted)).replace("{tot}",String(E.modulesTotal))}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function xs(i){const e=[...new Set([...i.targetWordIds,...i.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:t}=await x.from("words").select("*").in("id",e).eq("status","published"),a=t??[];if(a.length===0)return;const d=new Map(a.map(l=>[l.id,l])),n=i.targetWordIds.map(l=>d.get(l)).filter(l=>!!l).slice(0,14);n.length!==0&&Xe.openWorkout({title:i.title,targetWords:n,allWords:a.length>=4?a:n,harakatMode:i.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:i.studentSignedIn,onFinished:i.onFinished})}const Be={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",grammar:"📘 Грамматика (выбор и пропуски)",translate:"🌍 Перевод предложений (русский → арабский)",ar2ru:"📖 Словарь (арабский → русский и пары)",reading:"📄 Чтение и понимание текста",listen_pick:"🎧 Аудирование (Уровни 0–2)",build_sentence:"🧱 Сборка предложений (Уровни 0–2)",ru2ar:"🌍 Перевод (русский → арабский)",cards:"🧩 Интерактивный тест по уроку (микс)"},bi=["written","mix","grammar","translate","ar2ru","reading","listen_pick","build_sentence"];function ut(i){return i==="male"?"Мужская группа":i==="female"?"Женская группа":"Общая группа"}async function ca(i,e){let t=x.from("groups").select("*").order("created_at",{ascending:!1});e||(t=t.eq("teacher_id",i));const{data:a,error:d}=await t;if(d)throw d;return a??[]}async function yi(i){const{data:e,error:t}=await x.from("groups").insert({teacher_id:i.teacherId,name:i.name.trim(),section:i.section,current_level_id:i.currentLevelId}).select("*").single();if(t)throw t;return e}async function ks(i,e){const{error:t}=await x.from("groups").update(e).eq("id",i);if(t)throw t;e.name&&await x.from("chat_rooms").update({title:e.name.trim()}).eq("group_id",i)}async function _i(i){const{error:e}=await x.from("groups").delete().eq("id",i);if(e)throw e}async function wi(i){const{data:e,error:t}=await x.rpc("regenerate_group_invite_code",{p_group_id:i});if(t)throw t;return String(e||"")}async function $i(i,e){const{error:t}=await x.from("group_members").delete().eq("group_id",i).eq("student_id",e);if(t)throw t}async function ua(i,e){const{error:t}=await x.rpc("teacher_set_student_level",{p_student_id:i,p_level_id:e});if(t)throw t}async function xi(i,e){const{data:t,error:a}=await x.rpc("teacher_set_group_students_level",{p_group_id:i,p_level_id:e});if(a)throw a;return Number(t??0)}async function ki(i,e){const{data:t,error:a}=await x.rpc("teacher_rename_student",{p_student_id:i,p_full_name:e});if(a)throw a;return String(t??e)}async function Si(i,e,t){const{error:a}=await x.rpc("teacher_transfer_student_group",{p_student_id:i,p_from_group_id:e,p_to_group_id:t});if(a)throw a}async function Ht(i){const{data:e,error:t}=await x.rpc("get_group_gradebook",{p_group_id:i});if(t)throw t;return Array.isArray(e)?e:[]}async function Li(i){const{data:e,error:t}=await x.from("assignments").select("*").eq("group_id",i).order("created_at",{ascending:!1});if(t)throw t;return e??[]}async function Ei(i){const{data:e,error:t}=await x.rpc("create_group_assignment",{p_group_id:i.groupId,p_lesson_id:i.lessonId,p_title:i.title,p_type:i.type,p_question_count:i.questionCount,p_instructions:i.instructions||null,p_due_date:i.dueDate||null,p_ref_body:i.refBody||null,p_notify:i.notify,p_lesson_ids:i.lessonIds&&i.lessonIds.length>0?i.lessonIds:null});if(t)throw t;return e}async function qi(i){const{error:e}=await x.from("assignments").delete().eq("id",i);if(e)throw e}async function Ai(i){const[e,t]=await Promise.all([x.from("submissions").select("*, profiles(full_name)").eq("assignment_id",i).order("submitted_at",{ascending:!1}),x.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",i).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(t.error)throw t.error;return{quiz:e.data??[],written:t.data??[]}}async function Ii(i){const{data:e,error:t}=await x.rpc("review_written_homework",{p_submission_id:i.submissionId,p_status:i.status,p_comment:i.comment});if(t)throw t;return e}async function Ti(i,e){const{error:t}=await x.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",i);if(t)throw t}async function pa(i){if(!i.length)return[];const e=[];for(const t of i){const{data:a}=await x.storage.from("homework").createSignedUrl(t,3600);if(a?.signedUrl){const d=t.split("/");e.push({path:t,url:a.signedUrl,name:d[d.length-1]||"Файл"})}}return e}async function Wt(i){const{data:e,error:t}=await x.rpc("send_teacher_message",{p_title:i.title,p_body:i.body,p_audience:i.audience,p_audience_ref:i.audienceRef,p_assignment_id:null});if(t)throw t;return(async()=>{try{let a=[];if(i.audience==="student"&&i.audienceRef)a=[i.audienceRef];else if(i.audience==="group"&&i.audienceRef){const{data:d}=await x.from("group_members").select("student_id").eq("group_id",i.audienceRef);a=(d??[]).map(n=>n.student_id)}a.length>0&&await x.functions.invoke("send-push",{body:{student_ids:a,title:i.title,body:i.body,data:{target:"notifications",audience:i.audience}}})}catch{}})(),Number(e??0)}async function Mi(i){const{data:e,error:t}=await x.from("messages").select("*").eq("sender_id",i).order("created_at",{ascending:!1}).limit(25);if(t)throw t;return e??[]}async function Ci(i){const{data:e,error:t}=await x.from("group_members").select("group_id, groups(*)").eq("student_id",i);if(t)throw t;const a=[];for(const c of e??[])c.groups&&!c.groups.archived_at&&a.push(c.groups);if(!a.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const d=a.map(c=>c.id),[n,l,r,u]=await Promise.all([x.from("assignments").select("*").in("group_id",d).order("created_at",{ascending:!1}),x.from("submissions").select("*").eq("student_id",i),x.from("written_subs").select("*").eq("student_id",i),x.from("assignment_refs").select("assignment_id, body")]),p=n.data??[],m={};for(const c of l.data??[])m[c.assignment_id]=c;const o={};for(const c of r.data??[])o[c.assignment_id]=c;const f={};for(const c of u.data??[])c.body&&(f[c.assignment_id]=c.body);return{groups:a,assignments:p,quizSubs:m,writtenSubs:o,refs:f}}async function Ri(i){const{error:e}=await x.rpc("leave_group",{p_group_id:i});if(e)throw e}async function Ni(i){const{data:e,error:t}=await x.rpc("get_homework_questions",{p_assignment_id:i});if(t)throw t;return e??[]}async function zi(i,e,t){const{data:a,error:d}=await x.rpc("submit_homework_quiz",{p_assignment_id:i,p_score:Math.round(e),p_answers:t??[]});if(d)throw d;return a}async function Pi(i,e,t){const a=Array.from(t).slice(0,10),d=[];for(let n=0;n<a.length;n++){const l=a[n],r=l.name.replace(/[^a-zA-Z0-9._-]/g,"_"),u=`${i}/${e}/${Date.now()}_${n+1}_${r}`,{error:p}=await x.storage.from("homework").upload(u,l,{upsert:!0,contentType:l.type||"image/jpeg"});if(p)throw p;d.push(u)}return d}async function Oi(i){const{data:e,error:t}=await x.rpc("submit_written_homework",{p_assignment_id:i.assignmentId,p_note:i.note,p_files:i.files});if(t)throw t;return e}async function ji(i){const{data:e,error:t}=await x.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",i).order("message_id",{ascending:!1}).limit(30);if(t)throw t;const a=[];for(const d of e??[])d.messages&&a.push({message_id:d.message_id,read_at:d.read_at,title:d.messages.title,body:d.messages.body,audience_label:d.messages.audience_label,assignment_id:d.messages.assignment_id,created_at:d.messages.created_at});return a.sort((d,n)=>d.created_at<n.created_at?1:-1),a}async function Pt(i){await x.rpc("mark_message_read",{p_message_id:i})}async function Fi(){await x.rpc("mark_all_messages_read")}async function Di(i){const{error:e}=await x.rpc("delete_my_notification",{p_message_id:i});if(e)throw e}async function Bi(){const{error:i}=await x.rpc("clear_my_notifications");if(i)throw i}const Ut=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function Le(i){const{data:e}=await x.from("lessons").select("content_version").eq("id",i).maybeSingle();e&&await x.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",i)}async function Ss(i){const e=String(i.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),t=`human/${i.targetKind}/${e}.${i.ext}`,a=await x.storage.from("audio").upload(t,i.fileOrBlob,{contentType:i.contentType,upsert:!0});if(a.error)throw a.error;const d=`${x.storage.from("audio").getPublicUrl(t).data.publicUrl}?v=${Date.now()}`;if(i.targetKind==="w"){const{error:n}=await x.from("words").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="we"){const{error:n}=await x.from("word_examples").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="l"){const{error:n}=await x.from("dialog_lines").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="ex"){const{error:n}=await x.from("exercises").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="source"){const{error:n}=await x.from("islamic_sources").update({audio_url:d}).eq("id",String(i.targetId));if(n)throw n}else if(i.targetKind==="alpha"&&i.lessonId&&i.alphaKey){const{data:n,error:l}=await x.from("lesson_sections").select("id, config").eq("lesson_id",i.lessonId).eq("kind","alphabet").maybeSingle();if(l)throw l;if(n){const r=n.config||{},u={...r.audio_map||{},[i.alphaKey]:d},{error:p}=await x.from("lesson_sections").update({config:{...r,audio_map:u}}).eq("id",n.id);if(p)throw p}}return i.lessonId&&await Le(i.lessonId),d}async function Vt(i){const{data:e,error:t}=await x.functions.invoke("tts",{body:i});if(t)throw new Error(t.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function Ls(){const[i,e,t,a,d]=await Promise.all([x.from("levels").select("*").order("sort").order("number"),x.from("modules").select("*").order("sort").order("number"),x.from("chapters").select("*").order("sort").order("number"),x.from("lessons").select("*").order("sort").order("number"),x.from("characters").select("*").order("id")]);if(i.error)throw i.error;return{levels:i.data??[],modules:e.data??[],chapters:t.data??[],lessons:a.data??[],characters:d.data??[]}}async function Hi(){const[i,e]=await Promise.all([x.from("islamic_sources").select("*").order("created_at",{ascending:!1}),x.from("content_source_links").select("*").order("id",{ascending:!1})]);if(i.error)throw i.error;return{sources:i.data??[],links:e.data??[]}}async function Wi(){const[i,e]=await Promise.all([x.from("languages").select("*").order("sort"),x.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(i.error)throw i.error;return{languages:i.data??[],translations:e.data??[]}}async function Ui(){const[i,e,t,a,d,n,l,r]=await Promise.all([x.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),x.from("levels").select("id",{count:"exact",head:!0}),x.from("modules").select("id",{count:"exact",head:!0}),x.from("chapters").select("id",{count:"exact",head:!0}),x.from("lessons").select("id",{count:"exact",head:!0}),x.from("words").select("id",{count:"exact",head:!0}),x.from("exercises").select("id",{count:"exact",head:!0}),x.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:i.data??[],counts:{levels:e.count??0,modules:t.count??0,chapters:a.count??0,lessons:d.count??0,words:n.count??0,exercises:l.count??0,verifiedSources:r.count??0}}}async function Vi(i,e){const{error:t}=await x.from("profiles").update({role:e}).eq("id",i);if(t)throw t}const Gi=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat","listening_comprehension"]),Ki=new Set(["listening","speaking","reading","writing","grammar_vocab"]),Qi=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function Xi(i){const e=i.replace(/\r\n/g,`
`).split(`
`).map(l=>l.trim()).filter(l=>l.length>0);if(e.length<2)return[];const t=e[0],a=t.split(";").length>t.split(",").length?";":",",d=l=>{const r=[];let u="",p=!1;for(let m=0;m<l.length;m++){const o=l[m];o==='"'?p&&l[m+1]==='"'?(u+='"',m++):p=!p:o===a&&!p?(r.push(u.trim()),u=""):u+=o}return r.push(u.trim()),r},n=d(t).map(l=>l.replace(/^\uFEFF/,"").trim());return e.slice(1).map(l=>{const r=d(l),u={};return n.forEach((p,m)=>{p&&(u[p]=r[m]??"")}),u})}function Ji(i,e,t){let a=[];if(e==="json"){const l=JSON.parse(t);if(!Array.isArray(l))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");a=l}else if(a=Xi(t),!a.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const d=a.map((l,r)=>{const u=[],p=r+1;if(i==="words"){const v=String(l.ar_vocalized??l.ar??"").trim(),w=String(l.ru??"").trim(),y=String(l.part_of_speech??"").trim()||null,L=String(l.gender??"").trim()||null;return v?/[\u0600-\u06FF]/.test(v)||u.push("Поле ar_vocalized не содержит арабских букв"):u.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),w||u.push("Отсутствует русский перевод (ru)"),y&&!Qi.has(y)&&u.push(`Недопустимая часть речи: ${y}`),L&&L!=="m"&&L!=="f"&&u.push("Пол (gender) должен быть m, f или пустым"),{rowNum:p,valid:u.length===0,errors:u,summaryAr:v||"—",summaryRu:w||"—",normalized:{ar_vocalized:v,ru:w,transcription:String(l.transcription??"").trim()||null,part_of_speech:y,gender:L,plural_ar:String(l.plural_ar??"").trim()||null,root:String(l.root??"").trim()||null,grammar_notes:String(l.grammar_notes??"").trim()||null,tts_hint:String(l.tts_hint??"").trim()||null,status:l.status==="published"||l.status==="reviewed"?l.status:"published"}}}if(i==="dialog_lines"){const v=String(l.ar_vocalized??l.ar??"").trim(),w=String(l.ru??"").trim(),y=String(l.speaker_slot??"a").trim(),L=String(l.voice??"m").trim();return v||u.push("Отсутствует арабская реплика (ar_vocalized)"),w||u.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(y)||u.push("speaker_slot должен быть a, b, c или narrator"),L!=="m"&&L!=="f"&&u.push("voice должен быть m или f"),{rowNum:p,valid:u.length===0,errors:u,summaryAr:v||"—",summaryRu:w||"—",normalized:{speaker_slot:y,speaker_name_ar:String(l.speaker_name_ar??"").trim()||null,voice:L,ar_vocalized:v,ru:w,tts_hint:String(l.tts_hint??"").trim()||null,sort:Number(l.sort??p)}}}const m=String(l.type??"").trim(),o=String(l.skill??"grammar_vocab").trim(),f=String(l.prompt_ru??"").trim(),c=String(l.prompt_ar??"").trim()||null;let h={};if(Gi.has(m)||u.push(`Неизвестный тип упражнения: "${m}"`),Ki.has(o)||u.push(`Неизвестный навык (skill): "${o}"`),f||u.push("Отсутствует формулировка задания (prompt_ru)"),typeof l.payload=="object"&&l.payload!==null)h=l.payload;else if(typeof l.payload=="string"&&l.payload.trim())try{h=JSON.parse(l.payload)}catch{u.push("Поле payload содержит некорректный JSON")}else typeof l.options=="string"&&l.options.trim()&&(h={options:l.options.split("|").map(v=>v.trim()),correct:Number(l.correct??0)});return{rowNum:p,valid:u.length===0,errors:u,summaryAr:c||m,summaryRu:f||"—",normalized:{type:m,skill:o,prompt_ru:f,prompt_ar:c,payload:h,explanation:String(l.explanation??"").trim()||null,difficulty:Number(l.difficulty??1),status:"published",sort:Number(l.sort??p)}}}),n=d.filter(l=>l.valid).length;return{kind:i,total:d.length,validCount:n,errorCount:d.length-n,rows:d}}async function Yi(i,e,t){if(t.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const a=t.rows.map(l=>l.normalized);if(!a.length)return 0;if(t.kind==="words"){const{data:l,error:r}=await x.from("words").insert(a).select("id");if(r)throw r;const u=(l??[]).map((p,m)=>({lesson_id:i,word_id:p.id,is_new:!0,sort:m+1}));if(u.length){const{error:p}=await x.from("lesson_words").insert(u);if(p)throw p}return await Le(i),u.length}if(t.kind==="dialog_lines"){const l=a.map(u=>({...u,lesson_id:i,section_id:e})),{error:r}=await x.from("dialog_lines").insert(l);if(r)throw r;return await Le(i),l.length}const d=a.map(l=>({...l,lesson_id:i,section_id:e})),{error:n}=await x.from("exercises").insert(d);if(n)throw n;return await Le(i),d.length}function Je(i){return i?i.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':i.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':i.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class Zi{recorder=new aa;clip=null;timerHandle=null;elapsedSec=0;open(e,t){this.close();const a=document.createElement("div");a.className="studio-backdrop",a.id="arabic-room-audio-studio";let d=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",n="-12%",l=e.currentTtsHint??"",r="",u=!1;const p=()=>{a.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${s(e.label)}</b>
              ${Je(e.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${s(e.arText)}</div>
            ${e.currentAudioUrl?`<button type="button" class="btn outline sm" id="studio-play-current">
                     ${oe} <span>Прослушать текущую запись</span>
                   </button>`:""}
          </div>

          ${r?`<div class="studio-status">${s(r)}</div>`:""}

          <div class="studio-grid">
            <!-- Блок 1: Живая запись с микрофона в 24kHz WAV -->
            <div class="studio-panel">
              <h4 style="margin:0 0 6px">1. Живая запись диктора / устаза</h4>
              <p class="small muted" style="margin:0 0 12px">
                Нажмите «Начать запись», прочитайте с эталонным маддом и таджвидом. Тишина по краям обрежется автоматически, формат WAV совместим с iPhone, Android и Web.
              </p>

              <div class="row">
                <button type="button" class="btn ${this.recorder.isRecording?"danger-btn":"gold"}" id="studio-rec-btn" ${u?"disabled":""}>
                  ${this.recorder.isRecording?`■ Остановить запись (${this.elapsedSec} c)`:"🎙 Начать запись с микрофона"}
                </button>
              </div>

              ${this.clip?`
                <div class="studio-clip-box">
                  <div class="small" style="font-weight:700;margin-bottom:6px">
                    Предпросмотр записи (${this.clip.durationSec} сек):
                  </div>
                  <audio controls src="${s(this.clip.url)}" style="width:100%;height:38px"></audio>
                  <div class="row" style="margin-top:10px">
                    <button type="button" class="btn sm" id="studio-save-mic" ${u?"disabled":""}>
                      💾 Сохранить живую запись в урок
                    </button>
                  </div>
                </div>
              `:""}

              <div style="margin-top:14px;padding-top:12px;border-top:1px dashed var(--border)">
                <div class="small" style="font-weight:700;margin-bottom:6px">2. Или загрузите готовый файл (MP3 / WAV / M4A):</div>
                <input type="file" id="studio-file-input" accept="audio/*" ${u?"disabled":""} />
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
                    value="${s(l)}"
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
                      ${Ut.map(h=>`<option value="${s(h.id)}" ${h.id===d?"selected":""}>${s(h.label)}</option>`).join("")}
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

                <button type="button" class="btn" id="studio-run-tts" style="width:100%" ${u?"disabled":""}>
                  ⚡ Сгенерировать и сохранить через Azure TTS
                </button>
              `}
            </div>
          </div>
        </div>
      `,a.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),a.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&Q.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const m=a.querySelector("#studio-tts-hint");m?.addEventListener("input",()=>{l=m.value}),a.querySelector("#ins-ana")?.addEventListener("click",()=>{l=(l?l+" ":"")+"{ph:ˈʔa.na|أَنَا}",p()}),a.querySelector("#ins-break")?.addEventListener("click",()=>{l=l+"{br:240}",p()}),a.querySelector("#ins-clear")?.addEventListener("click",()=>{l="",p()});const o=a.querySelector("#studio-voice-sel");o?.addEventListener("change",()=>{d=o.value}),a.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const h=Ut.find(v=>v.id===d);h&&Q.speakArabic("",h.gender,h.sampleUrl,!1)});const f=a.querySelector("#studio-rate-sel");f?.addEventListener("change",()=>{n=f.value}),a.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{r="Обработка и нормализация WAV…",p(),this.clip=await this.recorder.stop(),r="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(h){r=`Ошибка обработки записи: ${h.message}`}p();return}try{Q.stop(),await this.recorder.start(),this.elapsedSec=0,r="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,p()},1e3),p()}catch(h){r=`Не удалось получить доступ к микрофону: ${h.message}`,p()}}),a.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){u=!0,r="Загрузка живой записи WAV в Supabase Storage…",p();try{const h=await Ss({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=h,r="✓ Живая запись диктора сохранена и подключена к уроку!",u=!1,p(),t(h)}catch(h){u=!1,r=`Ошибка сохранения: ${h.message}`,p()}}});const c=a.querySelector("#studio-file-input");c?.addEventListener("change",async()=>{const h=c.files?.[0];if(h){u=!0,r=`Загрузка файла «${h.name}» в Supabase Storage…`,p();try{const v=(h.name.split(".").pop()||"mp3").toLowerCase(),w=await Ss({fileOrBlob:h,ext:v,contentType:h.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=w,r="✓ Аудиофайл успешно загружен и привязан к уроку!",u=!1,p(),t(w)}catch(v){u=!1,r=`Ошибка загрузки файла: ${v.message}`,p()}}}),a.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{u=!0,r="Генерация озвучки через облачный Azure Neural TTS…",p();try{const h=`${e.kind}:${e.id}`,v=await Vt({item:h,tts_hint:l,voice_override:d,rate:n});if(v.errors.length)throw new Error(v.errors.join("; "));const w=v.urls[h];w&&(e.currentAudioUrl=w,e.currentTtsHint=l||null,Q.speakArabic(e.arText,e.defaultGender||"m",w,!1),t(w)),u=!1,r="✓ Новая озвучка сгенерирована и воспроизводится!",p()}catch(h){u=!1,r=`Ошибка синтеза TTS: ${h.message}`,p()}})};document.body.appendChild(a),p()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const Fe=new Zi;class en{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,t){const a=t.profile?.role;if(a!=="admin"&&a!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const d=a==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const n=await Ls();if(!this.selectedLessonId&&n.lessons.length>0){const r=n.lessons.find(u=>u.lesson_type==="standard")||n.lessons[0];this.selectedLessonId=r.id}const l=async()=>{const r=await Ls(),u=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",d],["sources","🕌 Исламские источники",d],["translations","🌍 Переводы",d],["import","📥 Массовый импорт (Dry-Run)",d],["stats","📊 Статистика и роли",d]];e.innerHTML=`
          <div class="row" style="justify-content:space-between;margin-bottom:10px;gap:12px">
            <div>
              <span class="badge ok">Администрирование · ${d?"Администратор":"Преподаватель"}</span>
              <h1 style="margin:6px 0 0;font-size:clamp(22px,3vw,28px)">Управление курсами, уроками и Аудиостудия</h1>
            </div>
            <div class="row" style="gap:8px">
              ${t.onOpenExamsManager?'<button type="button" class="btn outline sm" id="adm-goto-exams">Управление экзаменами</button>':""}
              ${t.onOpenLiveConfig?'<button type="button" class="btn outline sm" id="adm-goto-live">Эфиры</button>':""}
              ${t.onOpenPlatformSettings?'<button type="button" class="btn outline sm" id="adm-goto-settings">Настройки платформы</button>':""}
            </div>
          </div>

          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)">
                   <b>${s(this.flash)}</b>
                 </div>`:""}

          <nav class="lesson-tabs" style="margin-top:8px;margin-bottom:16px">
            ${u.filter(([,,m])=>m).map(([m,o])=>`<button type="button" class="ltab ${this.tab===m?"active":""}" data-admin-tab="${m}">${o}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>t.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>t.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>t.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(m=>{m.addEventListener("click",()=>{Q.stop(),this.tab=m.dataset.adminTab||"lesson_studio",this.flash=null,l()})});const p=e.querySelector("#admin-tab-slot");p&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(p,r,d,t,l):this.tab==="tree"?this.renderTreeTab(p,r,t,l):this.tab==="sources"?await this.renderSourcesTab(p,r.lessons,t.profile?.id||null,l):this.tab==="translations"?await this.renderTranslationsTab(p,l):this.tab==="import"?this.renderImportTab(p,r.lessons,t,l):this.tab==="stats"&&await this.renderStatsTab(p,t.profile?.id||"",r.levels,l))};await l()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${s(n.message)}</p></div>`}}async renderLessonStudioTab(e,t,a,d,n){if(!t.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const l=t.lessons.find(c=>c.id===this.selectedLessonId)||t.lessons[0];this.selectedLessonId=l.id,this.bundle=await Jt(l,!0);const r=this.bundle,p=r.sections.find(c=>c.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${t.lessons.map(c=>`<option value="${c.id}" ${c.id===l.id?"selected":""}>[${c.status.toUpperCase()}] #${c.id} · ${s(c.title)}</option>`).join("")}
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
            ${Ut.map(c=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${s(c.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${s(c.sampleUrl)}">${oe} Слушать</button>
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
            ${Object.entries(p).map(([c,h])=>`
              <div class="row" style="gap:6px;padding:6px 10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <button type="button" class="icon-btn" data-quick-play="${s(h)}" title="Слушать">${oe}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${s(c)}</span>
                ${h.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${s(c)}" data-alpha-url="${s(h)}">🎙</button>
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
          ${r.lines.map(c=>`
            <div class="admin-item-row">
              <div style="flex:1;min-width:260px">
                <div class="row" style="gap:8px;margin-bottom:4px">
                  <span class="badge">Реплика #${c.sort} · ${c.voice==="f"?"Жен.":"Муж."}</span>
                  ${Je(c.audio_url)}
                  ${c.tts_hint?`<span class="badge" title="${s(c.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${s(c.ar_vocalized)}</div>
                <div class="small muted">${s(c.ru)}</div>
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-line="${c.id}" title="Слушать текущую запись">${oe}</button>
                <button type="button" class="btn gold sm" data-studio-line="${c.id}">🎙 Аудиостудия</button>
                ${a?`<button type="button" class="btn outline sm" data-del-line="${c.id}" title="Удалить реплику">✕</button>`:""}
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
                    ${r.sections.filter(c=>c.kind==="dialog"||c.kind==="text").map(c=>`<option value="${c.id}">${s(c.title)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${t.characters.map(c=>`<option value="${c.id}" data-gender="${c.gender}">${s(c.name_ru)} (${s(c.name_ar)})</option>`).join("")}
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
          ${r.words.map(c=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:8px;margin-bottom:2px">
                  ${c.part_of_speech?`<span class="badge">${s(St(c.part_of_speech))}</span>`:""}
                  ${c.root?`<span class="badge ar">${s(c.root)}</span>`:""}
                  ${Je(c.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${s(c.ar_vocalized)}</span>
                  <span>— <b>${s(c.ru)}</b></span>
                  ${c.transcription?`<span class="small muted">[${s(c.transcription)}]</span>`:""}
                </div>
                ${c.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${c.examples.map(h=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${s(h.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${h.id}" data-we-ar="${s(h.ar_vocalized)}" data-we-url="${s(h.audio_url||"")}">🎙 пример</button>
                                </span>`).join("")}
                       </div>`:""}
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-word="${c.id}" title="Слушать слово">${oe}</button>
                <button type="button" class="btn gold sm" data-studio-word="${c.id}">🎙 Аудиостудия</button>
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
          ${r.exercises.map(c=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:6px;margin-bottom:2px">
                  <span class="badge">${s(c.type)} · ${s(c.skill)}</span>
                  ${c.audio_url?Je(c.audio_url):""}
                </div>
                <div style="font-weight:700">${s(c.prompt_ru)}</div>
                ${c.prompt_ar?`<div class="ar" style="font-size:21px">${s(c.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${c.audio_url?`<button type="button" class="icon-btn" data-quick-play="${s(c.audio_url)}">${oe}</button>`:""}
                <button type="button" class="btn gold sm" data-studio-ex="${c.id}">🎙 Аудио</button>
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
    `;const m=e.querySelector("#adm-lesson-picker");m?.addEventListener("change",()=>{this.selectedLessonId=Number(m.value),n()});const o=e.querySelector("#adm-lesson-status");o?.addEventListener("change",async()=>{const c=o.value,{error:h}=await x.from("lessons").update({status:c}).eq("id",l.id);h?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${h.message}`:(this.flash=`Статус урока обновлён на «${c}».`,await d.onCurriculumChanged()),n()});const f=async c=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await n();try{const h=await Vt({lesson_id:l.id,force:c});this.flash=h.errors.length?`Озвучено: ${h.done}, ошибки: ${h.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${h.done}!`,await d.onCurriculumChanged()}catch(h){this.flash=`Ошибка пакетной озвучки: ${h.message}`}await n()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>f(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>f(!0)),e.querySelectorAll("[data-audition-url]").forEach(c=>{c.addEventListener("click",()=>{Q.speakArabic("","m",c.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(c=>{c.addEventListener("click",()=>{Q.speakArabic("","m",c.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(c=>{c.addEventListener("click",()=>{const h=c.dataset.openAlphaStudio||"",v=c.dataset.alphaUrl||null;Fe.open({kind:"alpha",id:`l${l.id}_${h}`,label:`Буква / слог «${h}»`,arText:h,currentAudioUrl:v,lessonId:l.id,alphaKey:h},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-play-line]").forEach(c=>{c.addEventListener("click",()=>{const h=r.lines.find(v=>v.id===Number(c.dataset.playLine));h&&Q.speakArabic(h.ar_vocalized,h.voice,h.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(c=>{c.addEventListener("click",()=>{const h=r.lines.find(v=>v.id===Number(c.dataset.studioLine));h&&Fe.open({kind:"l",id:h.id,label:`Реплика #${h.sort}`,arText:h.ar_vocalized,currentAudioUrl:h.audio_url,currentTtsHint:h.tts_hint,defaultGender:h.voice,lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-del-line]").forEach(c=>{c.addEventListener("click",async()=>{const h=Number(c.dataset.delLine);await x.from("dialog_lines").delete().eq("id",h),await Le(l.id),this.flash="Реплика удалена.",n()})}),e.querySelectorAll("[data-play-word]").forEach(c=>{c.addEventListener("click",()=>{const h=r.words.find(v=>v.id===Number(c.dataset.playWord));h&&Q.speakArabic(h.ar_vocalized,"m",h.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(c=>{c.addEventListener("click",()=>{const h=r.words.find(v=>v.id===Number(c.dataset.studioWord));h&&Fe.open({kind:"w",id:h.id,label:`Слово «${h.ru}»`,arText:h.ar_vocalized,currentAudioUrl:h.audio_url,currentTtsHint:h.tts_hint,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-we]").forEach(c=>{c.addEventListener("click",()=>{const h=Number(c.dataset.studioWe),v=c.dataset.weAr||"",w=c.dataset.weUrl||null;Fe.open({kind:"we",id:h,label:"Пример к слову",arText:v,currentAudioUrl:w,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-ex]").forEach(c=>{c.addEventListener("click",()=>{const h=r.exercises.find(w=>w.id===Number(c.dataset.studioEx));if(!h)return;const v=String(h.payload?.tts_text||h.prompt_ar||"");Fe.open({kind:"ex",id:h.id,label:`Упражнение #${h.sort}`,arText:v||h.prompt_ru,currentAudioUrl:h.audio_url,currentTtsHint:typeof h.payload?.tts_text=="string"?h.payload.tts_text:null,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async c=>{c.preventDefault();const h=new FormData(c.currentTarget),v=(r.lines[r.lines.length-1]?.sort??0)+1,{error:w}=await x.from("dialog_lines").insert({lesson_id:l.id,section_id:h.get("section_id")?Number(h.get("section_id")):null,character_id:h.get("character_id")?Number(h.get("character_id")):null,speaker_slot:String(h.get("speaker_slot")||"a"),voice:String(h.get("voice")||"m"),ar_vocalized:String(h.get("ar_vocalized")||"").trim(),ru:String(h.get("ru")||"").trim(),tts_hint:String(h.get("tts_hint")||"").trim()||null,sort:v});this.flash=w?`Ошибка: ${w.message}`:"✓ Реплика добавлена в урок!",w||await Le(l.id),n()}),e.querySelector("#form-add-word")?.addEventListener("submit",async c=>{c.preventDefault();const h=new FormData(c.currentTarget),{data:v,error:w}=await x.from("words").insert({ar_vocalized:String(h.get("ar_vocalized")||"").trim(),ru:String(h.get("ru")||"").trim(),transcription:String(h.get("transcription")||"").trim()||null,root:String(h.get("root")||"").trim()||null,plural_ar:String(h.get("plural_ar")||"").trim()||null,part_of_speech:String(h.get("part_of_speech")||"noun"),gender:String(h.get("gender")||"")||null,grammar_notes:String(h.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(w||!v){this.flash=`Ошибка сохранения слова: ${w?.message||""}`,n();return}await x.from("lesson_words").insert({lesson_id:l.id,word_id:v.id,is_new:!0,sort:r.words.length+1}),await Le(l.id),this.flash="✓ Слово добавлено в словарь урока!",n()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async c=>{c.preventDefault();const h=new FormData(c.currentTarget),v=String(h.get("options_pipe")||"").split("|").map(b=>b.trim()).filter(Boolean),w=String(h.get("type")||"ar2ru"),y=String(h.get("prompt_ar")||"").trim()||null,L={options:v,correct:0};w==="listen_pick"&&y&&(L.tts_text=y);const{error:S}=await x.from("exercises").insert({lesson_id:l.id,type:w,skill:String(h.get("skill")||"grammar_vocab"),prompt_ru:String(h.get("prompt_ru")||"").trim(),prompt_ar:w==="listen_pick"?null:y,payload:L,explanation:String(h.get("explanation")||"").trim()||null,status:"published",sort:r.exercises.length+1});this.flash=S?`Ошибка: ${S.message}`:"✓ Упражнение создано!",S||await Le(l.id),n()})}renderTreeTab(e,t,a,d){e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <!-- Создание Модуля -->
        <form id="form-create-module" class="card">
          <h3 style="margin-top:0">+ Новый модуль</h3>
          <div class="field">
            <label class="small">Уровень</label>
            <select name="level_id" class="admin-select" required>
              ${t.levels.map(n=>`<option value="${n.id}">${s(n.title)}</option>`).join("")}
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
              ${t.modules.map(n=>`<option value="${n.id}">${s(n.title)}</option>`).join("")}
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
              ${t.chapters.map(n=>`<option value="${n.id}">${s(n.title)}</option>`).join("")}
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
          ${t.levels.map(n=>{const l=t.modules.filter(r=>r.level_id===n.id);return`
                <div style="padding:12px 14px;border-radius:14px;background:var(--bg);border:1px solid var(--border)">
                  <div class="row" style="justify-content:space-between;gap:10px">
                    <div class="row" style="gap:8px">
                      <b>${s(n.title)} (${s(n.code)})</b>
                      <span class="badge ${n.status==="published"?"ok":"warn"}">
                        ${n.status==="published"?"Виден ученикам":"Скрыт от учеников"}
                      </span>
                    </div>
                    <select class="admin-select" data-lv-status="${n.id}" data-lv-title="${s(n.title)}" style="width:auto">
                      <option value="draft" ${n.status==="draft"?"selected":""}>Скрыт от учеников (draft)</option>
                      <option value="published" ${n.status==="published"?"selected":""}>Виден ученикам (published)</option>
                    </select>
                  </div>
                  ${l.map(r=>{const u=t.chapters.filter(p=>p.module_id===r.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${s(r.title)} <span class="badge">${r.status}</span></div>
                          ${u.map(p=>{const m=t.lessons.filter(o=>o.chapter_id===p.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${s(p.title)}:</span>
                                  ${m.map(o=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${o.id}">
                                           ${s(o.title)} [${o.status}]
                                         </button>`).join("")}
                                </div>
                              `}).join("")}
                        </div>
                      `}).join("")}
                </div>
              `}).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-lv-status]").forEach(n=>{n.addEventListener("change",async()=>{const l=n.value,r=n.dataset.lvTitle||"Уровень";await x.from("levels").update({status:l}).eq("id",Number(n.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=l==="published"?`✓ «${r}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${r}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await a.onCurriculumChanged(),d()})}),e.querySelectorAll("[data-jump-lesson]").forEach(n=>{n.addEventListener("click",()=>{this.selectedLessonId=Number(n.dataset.jumpLesson),this.tab="lesson_studio",d()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),r=Number(l.get("number")||1),{error:u}=await x.from("modules").insert({level_id:Number(l.get("level_id")),number:r,title:String(l.get("title")||"").trim(),title_ar:String(l.get("title_ar")||"").trim()||null,status:String(l.get("status")||"draft"),sort:r});this.flash=u?`Ошибка: ${u.message}`:"✓ Модуль создан!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),r=Number(l.get("number")||1),{error:u}=await x.from("chapters").insert({module_id:Number(l.get("module_id")),number:r,title:String(l.get("title")||"").trim(),theme:String(l.get("theme")||"").trim()||null,status:String(l.get("status")||"draft"),sort:r});this.flash=u?`Ошибка: ${u.message}`:"✓ Глава создана!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),r=Number(l.get("number")||1),u=String(l.get("lesson_type")||"standard"),{data:p,error:m}=await x.from("lessons").insert({chapter_id:Number(l.get("chapter_id")),number:r,title:String(l.get("title")||"").trim(),title_ar:String(l.get("title_ar")||"").trim()||null,lesson_type:u,status:"draft",sort:r}).select("id").single();if(m||!p){this.flash=`Ошибка: ${m?.message||""}`,d();return}await x.from("lesson_sections").insert([{lesson_id:p.id,kind:u==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:p.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:p.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:p.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:p.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=p.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await a.onCurriculumChanged(),d()})}async renderSourcesTab(e,t,a,d){const{sources:n,links:l}=await Hi();e.innerHTML=`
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
                ${t.map(r=>`<option value="${r.id}">#${r.id} · ${s(r.title)}</option>`).join("")}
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
        ${n.map(r=>{const u=l.filter(m=>m.source_id===r.id).map(m=>t.find(o=>o.id===m.lesson_id)?.title||`Урок #${m.lesson_id}`),p=r.source_type==="quran"&&r.surah_number&&r.ayah_from?`${String(r.surah_number).padStart(3,"0")}${String(r.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${r.verification_status==="verified"?"ok":"warn"}">
                      ${r.verification_status==="verified"?"✓ Проверено редактором":r.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${s(r.source_type)}</span>
                    ${Je(r.audio_url)}
                  </div>
                  <div class="row">
                    ${r.audio_url?`<button type="button" class="icon-btn" data-play-src="${s(r.audio_url)}">${oe}</button>`:""}
                    ${p?`<button type="button" class="btn outline sm" data-mirror-husary="${s(r.id)}" data-ayah-code="${p}">
                             🕌 Загрузить чтение аль-Хусари (${p})
                           </button>`:""}
                    <button type="button" class="btn gold sm" data-studio-src="${s(r.id)}">🎙 Загрузить запись</button>
                  </div>
                </div>

                <h3 style="margin:8px 0 4px">${s(r.title)}</h3>
                <div class="ar" style="font-size:24px;margin:6px 0">${s(r.ar_text)}</div>
                <div class="small">«${s(r.ru_translation)}»</div>
                <div class="small muted" style="margin-top:6px">
                  ${r.source_type==="quran"?`Сура ${r.surah_number} «${s(r.surah_name_ru||"")}», аят ${r.ayah_from}`:`Сборник: ${s(r.collection_name||"—")} № ${s(r.hadith_number||"—")} (${s(r.authenticity_grade||"—")})`}
                  ${u.length?` · Привязан к: <b>${s(u.join(", "))}</b>`:""}
                </div>

                <!-- 6 обязательных пунктов проверки редактора (п. 9.6 ТЗ) -->
                <details style="margin-top:12px">
                  <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                    📋 Лист редакционной проверки (6 пунктов ТЗ п. 9.6) и утверждение публикации
                  </summary>
                  <form class="admin-form-box" data-verify-form="${s(r.id)}">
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
                      <input name="reviewer_notes" required value="${s(r.reviewer_notes||"")}" placeholder="Сверено по первоисточнику, одобрено к публикации." />
                    </div>
                    <div class="row">
                      <button type="submit" class="btn sm">✓ Подтвердить проверку (Verified)</button>
                      <button type="button" class="btn outline sm" data-set-draft="${s(r.id)}">Вернуть в Draft</button>
                    </div>
                  </form>
                </details>
              </article>
            `}).join("")}
      </div>
    `,e.querySelectorAll("[data-play-src]").forEach(r=>{r.addEventListener("click",()=>{Q.speakArabic("","m",r.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.mirrorHusary||"",p=r.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${p}) в наш Supabase Storage…`,await d();try{const m=await Vt({quran_sources:[{source_id:u,ayah_code:p}]});this.flash=m.errors.length?`Ошибка загрузки: ${m.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${p}) сохранена в Supabase Storage!`}catch(m){this.flash=`Ошибка: ${m.message}`}await d()})}),e.querySelectorAll("[data-studio-src]").forEach(r=>{r.addEventListener("click",()=>{const u=n.find(p=>p.id===r.dataset.studioSrc);u&&Fe.open({kind:"source",id:u.id,label:u.title,arText:u.ar_text,currentAudioUrl:u.audio_url,disableAiTts:u.source_type==="quran"},()=>d())})}),e.querySelectorAll("[data-verify-form]").forEach(r=>{r.addEventListener("submit",async u=>{u.preventDefault();const p=r.dataset.verifyForm||"",m=new FormData(r),{error:o}=await x.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:a,reviewed_at:new Date().toISOString(),reviewer_notes:String(m.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",p);this.flash=o?`Ошибка верификации: ${o.message}`:"✓ Источник верифицирован и разрешён к публикации!",d()})}),e.querySelectorAll("[data-set-draft]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.setDraft||"",{error:p}=await x.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",u);this.flash=p?`Ошибка: ${p.message}`:"Источник переведён в статус Draft.",d()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async r=>{r.preventDefault();const u=new FormData(r.currentTarget),m={source_type:String(u.get("source_type")||"quran"),title:String(u.get("title")||"").trim(),ar_text:String(u.get("ar_text")||"").trim(),ru_translation:String(u.get("ru_translation")||"").trim(),surah_number:u.get("surah_number")?Number(u.get("surah_number")):null,surah_name_ru:String(u.get("surah_name_ru")||"").trim()||null,ayah_from:u.get("ayah_from")?Number(u.get("ayah_from")):null,ayah_to:u.get("ayah_from")?Number(u.get("ayah_from")):null,collection_name:String(u.get("collection_name")||"").trim()||null,hadith_number:String(u.get("hadith_number")||"").trim()||null,authenticity_grade:String(u.get("authenticity_grade")||"")||null,bibliography_ref:String(u.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:o,error:f}=await x.from("islamic_sources").insert(m).select("id").single();if(f||!o){this.flash=`Ошибка сохранения источника: ${f?.message||""}`,d();return}const c=Number(u.get("lesson_id")||0);c>0&&await x.from("content_source_links").insert({source_id:o.id,lesson_id:c,target_type:"lesson",target_id:c}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",d()})}async renderTranslationsTab(e,t){const{languages:a,translations:d}=await Wi();e.innerHTML=`
      <div class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 8px">🌍 Поддерживаемые языки платформы (п. 10 ТЗ)</h3>
        <div class="row">
          ${a.map(n=>`
            <label class="seg-btn ${n.is_active?"active":""}" style="cursor:pointer">
              <input type="checkbox" data-toggle-lang="${s(n.code)}" ${n.is_active?"checked":""} style="margin-right:6px" />
              ${s(n.name)} (${s(n.code)})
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
              ${a.map(n=>`<option value="${s(n.code)}">${s(n.name)} (${s(n.code)})</option>`).join("")}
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
                  <span class="badge">${s(n.lang)}</span>
                  <span class="badge">${s(n.entity_type)} #${s(n.entity_id)} · ${s(n.field)}</span>
                  <div style="font-weight:700;margin-top:4px">${s(n.text)}</div>
                </div>
                <select
                  class="admin-select"
                  data-tr-entity="${s(n.entity_type)}"
                  data-tr-id="${s(n.entity_id)}"
                  data-tr-field="${s(n.field)}"
                  data-tr-lang="${s(n.lang)}"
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
    `,e.querySelectorAll("[data-toggle-lang]").forEach(n=>{n.addEventListener("change",async()=>{await x.from("languages").update({is_active:n.checked}).eq("code",n.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",t()})}),e.querySelectorAll("[data-tr-entity]").forEach(n=>{n.addEventListener("change",async()=>{await x.from("translations").update({status:n.value,updated_at:new Date().toISOString()}).eq("entity_type",n.dataset.trEntity||"").eq("entity_id",n.dataset.trId||"").eq("field",n.dataset.trField||"").eq("lang",n.dataset.trLang||""),this.flash="Статус перевода обновлён.",t()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),{error:r}=await x.from("translations").upsert({lang:String(l.get("lang")),entity_type:String(l.get("entity_type")),entity_id:String(l.get("entity_id")).trim(),field:String(l.get("field")).trim(),text:String(l.get("text")).trim(),status:String(l.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=r?`Ошибка: ${r.message}`:"✓ Перевод сохранён!",t()})}renderImportTab(e,t,a,d){const n=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),l=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
              ${t.map(f=>`<option value="${f.id}" ${f.id===this.selectedLessonId?"selected":""}>#${f.id} · ${s(f.title)}</option>`).join("")}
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

        <textarea id="imp-textarea" class="admin-textarea" rows="8" placeholder="Вставьте сюда JSON или CSV...">${s(this.importRawText)}</textarea>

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
                ${this.dryRunReport.rows.map(f=>`
                  <tr>
                    <td>${f.rowNum}</td>
                    <td>${f.valid?'<span class="badge ok">✓ OK</span>':'<span class="badge" style="color:var(--danger)">✕ Ошибка</span>'}</td>
                    <td class="ar" style="font-size:20px">${s(f.summaryAr)}</td>
                    <td>${s(f.summaryRu)}</td>
                    <td class="small" style="color:var(--danger)">${s(f.errors.join("; "))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `:""}
    `;const r=e.querySelector("#imp-lesson"),u=e.querySelector("#imp-kind"),p=e.querySelector("#imp-format"),m=e.querySelector("#imp-textarea");r?.addEventListener("change",()=>{this.selectedLessonId=Number(r.value)}),u?.addEventListener("change",()=>{this.importKind=u.value,this.dryRunReport=null,d()}),p?.addEventListener("change",()=>{this.importFormat=p.value,this.dryRunReport=null,d()}),m?.addEventListener("input",()=>{this.importRawText=m.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?l:n,this.dryRunReport=null,d()});const o=e.querySelector("#imp-file");o?.addEventListener("change",async()=>{const f=o.files?.[0];f&&(this.importFormat=f.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await f.text(),this.dryRunReport=null,d())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=Ji(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(f){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${f.message}`}d()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const f=await Yi(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${f}!`,this.dryRunReport=null,await a.onCurriculumChanged()}catch(f){this.flash=`Ошибка записи в БД: ${f.message}`}d()}})}async renderStatsTab(e,t,a,d){const{profiles:n,counts:l}=await Ui(),r=a.filter(u=>u.status==="published").sort((u,p)=>u.number-p.number);e.innerHTML=`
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
          ${n.map(u=>`
            <div class="admin-item-row">
              <div>
                <b>${s(u.full_name||"Без имени")}</b>
                <div class="small muted">ID: ${s(u.id.slice(0,8))}… · XP: ${u.xp} · Серия: ${u.streak} дн.</div>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap">
                <select class="admin-select" data-level-user="${s(u.id)}" data-level-uname="${s(u.full_name||"Ученик")}" style="width:auto">
                  ${r.map(p=>`<option value="${p.id}" ${p.id===u.current_level_id?"selected":""}>${s(p.title)}</option>`).join("")}
                </select>
                <select class="admin-select" data-role-user="${s(u.id)}" style="width:auto" ${u.id===t?'disabled title="Нельзя снять роль администратора с самого себя"':""}>
                  <option value="student" ${u.role==="student"?"selected":""}>Ученик (student)</option>
                  <option value="teacher" ${u.role==="teacher"?"selected":""}>Преподаватель (teacher)</option>
                  <option value="admin" ${u.role==="admin"?"selected":""}>Администратор (admin)</option>
                </select>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-level-user]").forEach(u=>{u.addEventListener("change",async()=>{const p=u.dataset.levelUser||"",m=u.dataset.levelUname||"Ученик",o=Number(u.value||0),f=r.find(c=>c.id===o)?.title||"выбранный уровень";if(!(!p||!o)){if(!window.confirm(`Перевести пользователя «${m}» на «${f}»?`)){d();return}try{await ua(p,o),this.flash=`✓ Пользователь «${m}» переведён на «${f}».`}catch(c){this.flash=`Ошибка изменения уровня: ${c.message}`}d()}})}),e.querySelectorAll("[data-role-user]").forEach(u=>{u.addEventListener("change",async()=>{try{await Vi(u.dataset.roleUser||"",u.value),this.flash="Роль пользователя успешно обновлена."}catch(p){this.flash=`Ошибка изменения роли: ${p.message}`}d()})})}}function tn(i){return/[\u0600-\u06FF]/.test(i)&&!/[A-Za-zА-Яа-яЁё]/.test(i)&&i.includes("→")?i.replace(/→/g,"←"):i}const sn=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],an=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function ma(i){const e=[...i];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function rt(i,e=t=>String(t)){if(i.length<2)return[...i];const t=i.map(e);if(new Set(t).size<2)return[...i];for(let a=0;a<12;a++){const d=ma(i);if(d.some((n,l)=>e(n)!==t[l]))return d}return[...i.slice(1),i[0]]}function Gt(i){return/[\u0600-\u06FF]/.test(i)}function nn(i){return/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(i)}const ln=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;function Ot(i,e,t=22){if(!Gt(i))return s(i);const a=tn(te(i,e));if(!nn(a))return`<span class="ar" dir="rtl" style="font-size:${t}px">${s(a)}</span>`;let d="",n=0;for(const l of a.matchAll(ln)){const r=l.index??0;r>n&&(d+=s(a.slice(n,r))),d+=`<span class="ar-inline" dir="rtl">${s(l[0])}</span>`,n=r+l[0].length}return n<a.length&&(d+=s(a.slice(n))),d}function rn(i){const e=P.prefs.lang,t={ar2ru:"ex_type_ar2ru",ru2ar:"ex_type_ru2ar",listen_pick:"ex_type_listen",build_sentence:"ex_type_build",fill_blank:"ex_type_fill",compose_sentence:"ex_type_compose",matching:"ex_type_match",grammar_choice:"ex_type_grammar",dialog_comprehension:"ex_type_dlg_comp",reading_comprehension:"ex_type_read_comp",translate_sentence:"ex_type_translate",writing_prompt:"ex_type_writing",pronunciation_repeat:"ex_type_pron",listening_comprehension:"lc_badge"};return t[i]?q(e,t[i]):i}class Ne{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;shuffledOptions=[];shuffledCorrectIdx=0;tilesPool=[];hintWordsPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,t){const a=t.exercises;if(!a.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(a[0],t.finalCheckMode);const d=()=>{if(this.index>=a.length){this.renderSummary(e,a.length,t,()=>{this.mount(e,t)});return}const n=a[this.index],l=Math.round(this.index/a.length*100),r=t.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${r?s(q(P.prefs.lang,"ex_final_badge")):s(rn(n.type))}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} / ${a.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${l}%"></i></div>

          <h3 class="ex-prompt">${s(n.prompt_ru)}</h3>

          ${this.renderPromptStimulus(n,t)}
          ${this.renderInteractiveArea(n,t)}
          ${this.renderFeedbackAndActions(n,t,a.length)}
        </div>
      `,this.bindEvents(e,n,t,d),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};d()}prepareQuestion(e,t){this.answered=null,this.lastExpected="",this.selectedOption=null,this.shuffledOptions=[],this.shuffledCorrectIdx=0,this.tilesPool=[],this.hintWordsPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const a=e.payload;if(Array.isArray(a.options)){const d=a.options.map(p=>String(p)),n=Number(a.correct??0),l=d.map((p,m)=>({text:p,origIdx:m})),r=l.length>1?ma(l):l;this.shuffledOptions=r.map(p=>p.text);const u=r.findIndex(p=>p.origIdx===n);this.shuffledCorrectIdx=u>=0?u:0}if(e.type==="build_sentence"||e.type==="compose_sentence"){const d=a.target_tokens||[],n=a.distractors||[];this.tilesPool=rt([...d,...n])}else if(e.type==="dictation"){const d=a.tiles||[];this.tilesPool=t?[]:rt(d)}else if(e.type==="matching"){const d=a.pairs||[];this.matchRightPool=rt(d.map(n=>n.right))}if(!t&&(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt")&&Array.isArray(a.hint_words)){const d=a.hint_words.map(n=>String(n).trim()).filter(Boolean);this.hintWordsPool=rt(d)}if(e.type==="listen_pick"||e.type==="dictation"){const d=String(a.tts_text||e.prompt_ar||"");(d||e.audio_url)&&window.setTimeout(()=>{Q.speakArabic(d,"m",e.audio_url)},220)}}renderPromptStimulus(e,t){const a=n=>q(P.prefs.lang,n),d=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const n=String(d.tts_text||e.prompt_ar||"");return`
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${s(n)}">
            ${oe} <span>${s(a("ex_play_audio"))}</span>
          </button>
        </div>
      `}if(e.type==="reading_comprehension"&&e.prompt_ar){const n=!t.finalCheckMode&&d.passage_ru?String(d.passage_ru):"";return`
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">${s(a("ex_reading_text"))}</span>
            ${e.audio_url?`<button type="button" class="btn outline sm" data-play-stimulus="${s(e.prompt_ar)}">${oe} <span>${s(a("ex_play_text"))}</span></button>`:""}
          </div>
          <div class="ar" style="font-size:24px">${s(te(e.prompt_ar,t.harakatMode))}</div>
          ${n?`<div class="small muted" style="margin-top:8px">${s(n)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const n=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${s(te(e.prompt_ar,t.harakatMode))}</span>
          ${n?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${s(e.prompt_ar)}">
                   ${oe}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,t){const a=e.payload,d=this.answered!==null;if(Array.isArray(a.options)){const n=this.shuffledOptions.length?this.shuffledOptions:a.options,l=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(a.correct??0);return`
        <div class="options-grid">
          ${n.map((r,u)=>{let p="opt-btn";this.selectedOption===u&&(p+=" selected"),d&&!t.finalCheckMode&&(u===l?p+=" correct":u===this.selectedOption&&(p+=" wrong"));const m=Ot(r,t.harakatMode,22);return`<button type="button" class="${p}" data-opt="${u}" ${d?"disabled":""}>${m}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((n,l)=>`<button type="button" class="word-tile active" data-unpick="${l}" ${d?"disabled":""}>${s(te(this.tilesPool[n],t.harakatMode))}</button>`).join(""):`<span class="small muted" dir="ltr">${s(q(P.prefs.lang,"ex_tap_order"))}</span>`}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((n,l)=>{const r=this.builtIndices.includes(l);return`<button type="button" class="word-tile ${r?"used":""}" data-pick-tile="${l}" ${r||d?"disabled":""}>${s(te(n,t.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const n=a.pairs||[],l=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${n.map((r,u)=>{const p=this.matchedPairs.has(u);return`
                  <button type="button" class="match-item ${this.matchLeftPick===u?"active":""} ${p?"matched":""}" data-match-left="${u}" ${d?"disabled":""}>
                    ${Ot(r.left,t.harakatMode,21)}
                    ${p?`<span class="match-tag">#${u+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((r,u)=>{let p=null;for(const[m,o]of this.matchedPairs.entries())o===u&&(p=m+1);return`
                  <button type="button" class="match-item ${l.has(u)?"matched":""}" data-match-right="${u}" ${d?"disabled":""}>
                    ${p?`<span class="match-tag">#${p}</span>`:""}
                    ${Ot(r,t.harakatMode,21)}
                  </button>
                `}).join("")}
          </div>
        </div>
      `}if(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"){const n=this.hintWordsPool;return`
        <div class="writing-area">
          <textarea
            id="ar-input"
            class="ar ar-textarea"
            dir="rtl"
            rows="2"
            placeholder="اُكْتُبْ هُنا..."
            ${d?"disabled":""}
          >${s(this.textAnswer)}</textarea>

          ${e.type==="dictation"&&this.tilesPool.length?`<div class="small muted" style="margin-top:10px">${s(q(P.prefs.lang,"ex_syllables_label"))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool.map(l=>`<button type="button" class="word-tile" data-insert-syllable="${s(l)}" ${d?"disabled":""}><span class="ar">${s(l)}</span></button>`).join("")}
                 </div>`:""}

          ${n.length?`<div class="small muted" style="margin-top:10px">${s(q(P.prefs.lang,"ex_hint_words_label"))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${n.map(l=>`<button type="button" class="word-tile" data-insert-word="${s(l)}" ${d?"disabled":""}><span class="ar">${s(l)}</span></button>`).join("")}
                 </div>`:""}

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen?"open":""}>
            <summary class="small muted" style="cursor:pointer;user-select:none">${s(q(P.prefs.lang,"ex_kbd"))}</summary>
            <div class="ar-kbd" dir="rtl">
              ${sn.map(l=>`<button type="button" class="kbd-key ar" data-kbd="${l}" ${d?"disabled":""}>${l}</button>`).join("")}
              ${an.map(l=>`<button type="button" class="kbd-key ar" title="${s(l.title)}" data-kbd="${l.char}" ${d?"disabled":""}>${l.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${d?"disabled":""}>${s(q(P.prefs.lang,"ex_space"))}</button>
              <button type="button" class="kbd-key" data-kbd="BACK" ${d?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" data-kbd="CLEAR" ${d?"disabled":""}>${s(q(P.prefs.lang,"ex_clear"))}</button>
            </div>
          </details>
        </div>
      `}if(e.type==="pronunciation_repeat"){const n=String(a.target_ru||"");return`
        <div class="speak-box">
          ${n?`<p class="muted small" style="margin:0 0 12px">Транскрипция: <b>${s(n)}</b></p>`:""}
          <div class="row" style="justify-content:center">
            <button type="button" class="btn outline" id="rec-toggle">🎙 Записать свой голос</button>
          </div>
          ${this.recordedAudioUrl?`<div style="margin-top:12px"><audio controls src="${s(this.recordedAudioUrl)}" style="width:100%;max-width:340px"></audio></div>`:'<p class="small muted" style="margin:10px 0 0">Послушайте образец, повторите вслух 2–3 раза и нажмите «Проверить».</p>'}
        </div>
      `}return""}renderFeedbackAndActions(e,t,a){const d=l=>q(P.prefs.lang,l),n=this.canSubmitCurrent(e);return this.answered===null?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-submit" style="width:100%" ${n?"":"disabled"}>
            ${s(t.finalCheckMode?d("ex_accept"):d("ex_check"))}
          </button>
        </div>
      `:t.finalCheckMode?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-next" style="width:100%">
            ${s(this.index+1<a?d("ex_next_q"):d("ex_finish"))}
          </button>
        </div>
      `:`
      <div class="feedback-box ${this.answered?"ok":"bad"}">
        <b>${s(this.answered?d("ex_ok"):d("ex_wrong"))}</b>
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">${s(d("ex_right_answer"))}: <b class="${Gt(this.lastExpected)?"ar":""}">${s(this.lastExpected)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${s(e.explanation)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${s(this.index+1<a?d("quiz_next"):d("ex_show_result"))}
        </button>
      </div>
    `}canSubmitCurrent(e){const t=e.payload;if(Array.isArray(t.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const a=t.pairs||[];return this.matchedPairs.size===a.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const t=e.payload;let a=!1,d="",n="";if(Array.isArray(t.options)){const l=this.shuffledOptions.length?this.shuffledOptions:t.options,r=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(t.correct??0);d=this.selectedOption!==null?l[this.selectedOption]:"—",n=l[r]??"",a=this.selectedOption===r}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const l=(t.target_tokens||[]).join(" ");d=this.builtIndices.map(r=>this.tilesPool[r]).join(" "),n=l,a=Se(d)===Se(l)}else if(e.type==="matching"){const l=t.pairs||[];a=l.every((r,u)=>{const p=this.matchedPairs.get(u);return p!==void 0&&this.matchRightPool[p]===r.right}),d=a?"Все пары верны":"Допущена ошибка в сопоставлении пар",n=l.map(r=>`${r.left} → ${r.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const l=t.accepted||[];d=this.textAnswer.trim(),n=l[0]||"";const r=Se(d);a=l.some(u=>Se(u)===r)}else if(e.type==="writing_prompt"){const l=Number(t.min_words||2),r=t.required_any||[];d=this.textAnswer.trim(),n=String(t.sample_answer||"");const u=Se(d),p=u.split(" ").filter(Boolean).length,m=r.length===0||r.some(o=>u.includes(Se(o)));a=p>=l&&m}else e.type==="pronunciation_repeat"&&(a=!0);this.answered=a,this.lastExpected=n,a?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:d,expected:n,explanation:e.explanation})}bindEvents(e,t,a,d){e.querySelectorAll("[data-play-stimulus]").forEach(p=>{p.addEventListener("click",()=>{Q.speakArabic(p.dataset.playStimulus||"","m",t.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(p=>{p.addEventListener("click",()=>{this.selectedOption=Number(p.dataset.opt),d()})}),e.querySelectorAll("[data-pick-tile]").forEach(p=>{p.addEventListener("click",()=>{this.builtIndices.push(Number(p.dataset.pickTile)),d()})}),e.querySelectorAll("[data-unpick]").forEach(p=>{p.addEventListener("click",()=>{this.builtIndices.splice(Number(p.dataset.unpick),1),d()})}),e.querySelectorAll("[data-match-left]").forEach(p=>{p.addEventListener("click",()=>{const m=Number(p.dataset.matchLeft);this.matchedPairs.has(m)?this.matchedPairs.delete(m):this.matchLeftPick=m,d()})}),e.querySelectorAll("[data-match-right]").forEach(p=>{p.addEventListener("click",()=>{const m=Number(p.dataset.matchRight);if(this.matchLeftPick!==null){for(const[o,f]of this.matchedPairs.entries())f===m&&this.matchedPairs.delete(o);this.matchedPairs.set(this.matchLeftPick,m),this.matchLeftPick=null,d()}})});const n=e.querySelector("#ar-input"),l=e.querySelector("#ar-kbd-details");l&&l.addEventListener("toggle",()=>{this.keyboardOpen=l.open});const r=(p,m)=>{if(this.textAnswer=p,n){n.value=p;const f=m??p.length;n.focus();try{n.setSelectionRange(f,f)}catch{}}const o=e.querySelector("#ex-submit");o&&(o.disabled=!this.canSubmitCurrent(t))};n&&n.addEventListener("input",()=>{this.textAnswer=n.value;const p=e.querySelector("#ex-submit");p&&(p.disabled=!this.canSubmitCurrent(t))}),e.querySelectorAll("[data-insert-word]").forEach(p=>{p.addEventListener("mousedown",m=>m.preventDefault()),p.addEventListener("click",()=>{const m=(p.dataset.insertWord||"").trim();if(!m)return;const o=n?n.value:this.textAnswer,f=n?n.selectionStart??o.length:o.length,c=n?n.selectionEnd??o.length:o.length,h=o.slice(0,f),v=o.slice(c),w=h.length>0&&!/\s$/.test(h),y=v.length===0||!/^\s/.test(v),L=`${w?" ":""}${m}${y?" ":""}`,S=h+L+v;r(S,h.length+L.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(p=>{p.addEventListener("mousedown",m=>m.preventDefault()),p.addEventListener("click",()=>{const m=p.dataset.insertSyllable||"";if(!m)return;const o=n?n.value:this.textAnswer,f=n?n.selectionStart??o.length:o.length,c=n?n.selectionEnd??o.length:o.length,h=o.slice(0,f),v=o.slice(c),w=h+m+v;r(w,h.length+m.length)})}),e.querySelectorAll("[data-kbd]").forEach(p=>{p.addEventListener("mousedown",m=>m.preventDefault()),p.addEventListener("click",()=>{const m=p.dataset.kbd||"",o=n?n.value:this.textAnswer,f=n?n.selectionStart??o.length:o.length,c=n?n.selectionEnd??o.length:o.length;if(m==="CLEAR"){r("",0);return}if(m==="BACK"){if(f!==c){const y=o.slice(0,f)+o.slice(c);r(y,f)}else if(f>0){const y=Array.from(o.slice(0,f));y.pop();const L=y.join("");r(L+o.slice(c),L.length)}return}const h=o.slice(0,f),v=o.slice(c),w=h+m+v;r(w,h.length+m.length)})});const u=e.querySelector("#rec-toggle");u&&u.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{await Ks(!1);const p=await navigator.mediaDevices.getUserMedia({audio:!0}),m=new MediaRecorder(p),o=[];m.ondataavailable=f=>o.push(f.data),m.onstop=()=>{p.getTracks().forEach(c=>c.stop());const f=new Blob(o,{type:m.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(f),d()},this.mediaRecorder=m,m.start(),u.textContent="■ Остановить запись"}catch{u.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(t),a.finalCheckMode&&(this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],!0)),d()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],a.finalCheckMode),d(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,t,a,d){const n=t>0?Math.round(this.correctCount/t*100):100,l=n>=90;a.onComplete&&a.onComplete(n,this.mistakes);const r=P.prefs.lang,u=p=>q(r,p);e.innerHTML=`
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${l?"ok":"warn"}">
          ${s(a.finalCheckMode?u(l?"ex_golden_badge":"ex_check_done_badge"):u("ex_practice_done_badge"))}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${n}%</div>
        <p class="muted" style="margin:0 0 16px">
          ${s(u("ex_correct_of").replace("{ok}",String(this.correctCount)).replace("{tot}",String(t)))}
          ${a.finalCheckMode&&!l?` ${s(u("ex_golden_hint"))}`:""}
        </p>
        <div class="row" style="justify-content:center">
          <button type="button" class="btn" id="ex-restart">${s(u("srs_train_again"))}</button>
        </div>
      </div>

      ${this.mistakes.length?`
        <h3 style="margin:22px 0 10px">${s(u("ex_mistakes_title").replace("{n}",String(this.mistakes.length)))}</h3>
        <div class="list-stack">
          ${this.mistakes.map(p=>`
            <div class="card">
              <div style="font-weight:700;margin-bottom:6px">${s(p.prompt)}</div>
              <div class="small muted">${s(u("ex_your_answer"))}: <span style="color:var(--danger)">${s(p.yours)}</span></div>
              <div class="small">${s(u("ex_correct_answer"))}: <b class="${Gt(p.expected)?"ar":""}">${s(p.expected)}</b></div>
              ${p.explanation?`<div class="small muted" style="margin-top:6px">${s(p.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",()=>{a.onRestart?a.onRestart():d()})}}const Es='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',qs='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',As='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',Is='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',Ts='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',on='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',ha='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',fa='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',dn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',cn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',un='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',pn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',mn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',me='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',Kt='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function Ms(i){const e=P.prefs.lang;return i==="placement"?q(e,"ex_scope_placement"):i==="chapter"?q(e,"ex_scope_chapter"):i==="module"?q(e,"ex_scope_module"):i==="level"?q(e,"ex_scope_level"):q(e,"ex_scope_custom")}async function Cs(i){const e=P.prefs.lang,t=`exams_snap:${i||"anon"}:${e}`;if(!ie())return await we(t)??{exams:[],attempts:[],levels:[]};try{const[a,d,n,l,r]=await Promise.all([x.from("exams").select("*").order("created_at",{ascending:!0}),x.from("levels").select("*").order("number"),x.from("modules").select("id, level_id, status"),x.from("chapters").select("id, module_id, status"),i?x.from("exam_attempts").select("*").eq("student_id",i).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(a.error)throw a.error;const u=(d.data??[]).filter(y=>y.status==="published"),p=new Set(u.map(y=>y.id)),m=new Set((n.data??[]).filter(y=>y.status==="published"&&p.has(y.level_id)).map(y=>y.id)),o=new Set((l.data??[]).filter(y=>y.status==="published"&&m.has(y.module_id)).map(y=>y.id)),f=(a.data??[]).filter(y=>y.status==="published"&&(y.level_id===null||p.has(y.level_id))&&(y.module_id===null||m.has(y.module_id))&&(y.chapter_id===null||o.has(y.chapter_id))),c=P.prefs.lang;let h=f,v=u;if(c!=="ru"&&(f.length>0||u.length>0)){const y=[...f.map(S=>S.id),...u.map(S=>String(S.id))],{data:L}=await x.from("translations").select("entity_type, entity_id, field, text").eq("lang",c).eq("status","published").in("entity_type",["exam","level"]).in("entity_id",y);if(L?.length){const S=new Map;for(const b of L)b.text&&S.set(`${b.entity_type}:${b.entity_id}:${b.field}`,b.text);h=f.map(b=>({...b,title:S.get(`exam:${b.id}:title`)??b.title})),v=u.map(b=>({...b,title:S.get(`level:${b.id}:title`)??b.title}))}}const w={exams:h,attempts:r.data??[],levels:v};return it(t,w),w}catch(a){const d=await we(t);if(d)return d;if(!ie())return{exams:[],attempts:[],levels:[]};throw a}}async function hn(i){const{data:e,error:t}=await x.rpc("get_exam_questions",{p_exam_id:i});if(t)throw t;const a=e??[],d=P.prefs.lang;if(d==="ru"||!a.length)return a;const{data:n}=await x.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",d).eq("status","published").in("entity_id",a.map(r=>String(r.id)));if(!n?.length)return a;const l=new Map;for(const r of n)r.text&&l.set(`${r.entity_id}:${r.field}`,r.text);return a.map(r=>({...r,prompt_ru:l.get(`${r.id}:prompt_ru`)??l.get(`${r.id}:text`)??r.prompt_ru,explanation:l.get(`${r.id}:explanation`)??r.explanation,payload:Qs(r.payload,l.get(`${r.id}:payload_json`))}))}async function Rs(i){const{data:e,error:t}=await x.rpc("submit_exam_attempt",{p_exam_id:i.examId,p_score_pct:i.scorePct,p_answers:i.mistakes,p_breakdown:i.breakdown,p_recommended_level_num:i.recommendedLevelNumber??null});if(t)throw t;return e}async function fn(i){const{error:e}=await x.rpc("apply_placement_level",{p_level_number:i});if(e)throw e}async function gn(i){const{data:e,error:t}=await x.from("exams").insert({scope:i.scope,title:i.title,level_id:i.level_id,module_id:i.module_id,chapter_id:i.chapter_id,group_id:i.group_id??null,student_ids:i.student_ids&&i.student_ids.length>0?i.student_ids:null,config:{question_count:i.question_count},time_limit_min:i.time_limit_min,pass_pct:i.pass_pct,status:i.status,created_by:i.created_by,show_results:!0}).select("id").single();if(t)throw t;return e?.id??null}async function vn(i){const{error:e}=await x.from("exams").delete().eq("id",i);if(e)throw e}async function bn(i,e,t){const{data:a,error:d}=await x.rpc("count_exam_pool_questions",{p_level_id:i,p_module_id:e,p_chapter_id:t});if(d)throw d;return Number(a??0)}function yn(i,e,t=!0,a){const d={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}},n=e.has("Время экзамена истекло")||typeof a=="number"&&a<=0||e.size===0&&typeof a=="number"&&a<100;let l=0,r=0,u=0,p=0,m=0,o=0,f=0,c=0;for(const L of i){const S=Number(L.payload?.placement_tier??0),b=!n&&!e.has(L.prompt_ru);S===0?(r++,b&&l++,d.t0.total++,b&&d.t0.correct++):S===1?(p++,b&&u++,d.t1.total++,b&&d.t1.correct++):S===2?(o++,b&&m++,d.t2.total++,b&&d.t2.correct++):(c++,b&&f++,d.t35.total++,b&&d.t35.correct++)}let h=t?0:1,v=t?"Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.":"Рекомендуем начать с Уровня 1 (Начальный I), чтобы последовательно освоить приветствия, именное предложение, базовые диалоги и словарь.";(!t||r===0||l>=Math.ceil(r*.75))&&(t&&r>0&&(h=1,v="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I)."),p>0&&u>=Math.ceil(p*.75)&&(h=2,v="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",o>0&&m>=Math.ceil(o*.66)&&(h=3,v="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",c>0&&f>=3&&(h=f===c?5:4,v=h===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II)."))));const y=t&&r>0?[d.t0,d.t1,d.t2,d.t35]:[d.t1,d.t2,d.t35];return{recommendedLevelNumber:h,tierScores:y,summaryText:v}}class _n{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,t){this.stopTimer();const a=d=>q(P.prefs.lang,d);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(a("ex_loading"))}</p></div>`;try{let{exams:d,attempts:n,levels:l}=await Cs(t.studentId);const r=t.profile?.role==="admin"||t.profile?.role==="teacher";let u=[];if(r&&t.studentId)try{u=(await ca(t.studentId,t.profile?.role==="admin")).filter(h=>!h.archived_at)}catch{u=[]}const p=async()=>{await t.onProfileUpdated();const c=await Cs(t.studentId);d=c.exams,n=c.attempts,l=c.levels,f()},m=async c=>{const h=t.progression?.isExamUnlocked(c)??{unlocked:!0,reason:null};if(!h.unlocked){this.flash=h.reason||a("ex_card_locked_btn"),f();return}t.onClearFocusExam?.(),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(a("ex_preparing"))}</p></div>`;try{const v=await hn(c.id);if(!v.length){this.flash=a("ex_no_questions"),f();return}this.activeExam=c,this.activeQuestions=v,this.remainingSec=c.time_limit_min*60,o()}catch(v){this.flash=`${a("ex_start_err")}: ${v.message}`,f()}},o=()=>{const c=this.activeExam;if(!c)return;this.stopTimer();const h=b=>{const $=Math.floor(Math.max(0,b)/60),R=Math.max(0,b)%60;return`${String($).padStart(2,"0")}:${String(R).padStart(2,"0")}`},v=l.some(b=>b.number===0),w=v?c.title:c.title.replace(/Уровни\s*0[–-]5/gi,"Уровни 1–5");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${s(a("ex_abort"))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${s(Ms(c.scope))}</span>
              ${c.scope!=="placement"?`<span class="badge warn">${s(a("ex_pass_pct"))}: ${c.pass_pct}%</span>`:`<span class="badge ok">${s(a("ex_placement_badge"))} (${v?"0":"1"}–5)</span>`}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${h(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${s(w)}</h2>
            <p class="small muted" style="margin:0">
              ${s(a("ex_active_hint").replace("{n}",String(this.activeQuestions.length)))}
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),Q.stop(),this.activeExam=null,f()});let y=!1;const L=async(b,$,R=!1)=>{if(y)return;y=!0,this.stopTimer();const T=e.querySelector("#exam-runner-slot");if(!T)return;if(c.scope==="placement"){if(R){Q.stop(),T.innerHTML=`
                <div class="card" style="border-color:var(--danger)">
                  <span class="badge danger-badge">${s(a("ex_diag_timeout_title"))}</span>
                  <h2 style="margin:10px 0 6px">${s(a("ex_diag_timeout_title"))}</h2>
                  <p class="muted" style="margin:0 0 16px">${s(a("ex_diag_timeout_desc"))}</p>
                  <div class="row" style="gap:10px;flex-wrap:wrap">
                    <button type="button" class="btn gold" id="exam-retry-placement">${s(a("ex_diag_retry_btn"))}</button>
                    <button type="button" class="btn outline" id="exam-back-hub">${s(a("ex_back_hub"))}</button>
                  </div>
                </div>
              `,T.querySelector("#exam-retry-placement")?.addEventListener("click",()=>{m(c)}),T.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,p()});return}try{localStorage.setItem("ar_placement_done","1")}catch{}const O=new Set($.map(I=>I.prompt)),N=l.some(I=>I.number===0),_=yn(this.activeQuestions,O,N,b),k=l.find(I=>I.number===_.recommendedLevelNumber);if(t.studentId)try{await Rs({examId:c.id,scorePct:b,mistakes:$.map(I=>({prompt:I.prompt,yours:I.yours,expected:I.expected})),breakdown:{tiers:_.tierScores},recommendedLevelNumber:_.recommendedLevelNumber}),await t.onProfileUpdated()}catch{}const E=document.createElement("div");E.className="card",E.style.marginBottom="16px",E.style.borderColor="var(--brand)",E.innerHTML=`
              <span class="badge ok">${s(a("ex_diag_result"))}</span>
              <h2 style="margin:8px 0 6px">
                ${s(a("ex_diag_rec_start"))}: ${s(k?k.title:`L${_.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${s(_.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${_.tierScores.map(I=>{const V=I.total>0?Math.round(I.correct/I.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${s(I.label)}</span>
                          <b>${I.correct} ${s(a("ex_diag_of"))} ${I.total} (${V}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${V}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${t.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ${s(a("ex_diag_apply").replace("{lv}",k?k.title:`L${_.recommendedLevelNumber}`))}
                       </button>`:`<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ${s(a("ex_diag_guest_apply").replace("{lv}",k?k.title:`L${_.recommendedLevelNumber}`))}
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         ${s(a("ex_diag_signin"))}
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">${s(a("ex_back_hub"))}</button>
              </div>
            `,T.prepend(E),E.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{$s(_.recommendedLevelNumber),await fn(_.recommendedLevelNumber),this.activeExam=null;const I=k?k.title:`L${_.recommendedLevelNumber}`;if(await t.onProfileUpdated(),t.onPlacementApplied){t.onPlacementApplied(k?.id??null,I);return}this.flash=`${a("ex_diag_applied")}: ${I}!`,await p()}),E.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{$s(_.recommendedLevelNumber),this.activeExam=null;const I=k?k.title:`L${_.recommendedLevelNumber}`;if(t.onPlacementApplied){t.onPlacementApplied(k?.id??null,I);return}this.flash=`${a("ex_diag_guest_applied")}: ${I}!`,await p()}),E.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,t.onRequireSignIn()}),E.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,p()});return}const M=b>=c.pass_pct;M&&gi(c.id);let C=null;if(t.studentId)try{C=await Rs({examId:c.id,scorePct:b,mistakes:$.map(O=>({prompt:O.prompt,yours:O.yours,expected:O.expected})),breakdown:{total:this.activeQuestions.length,mistakes:$.length}})}catch{}M&&await t.onProfileUpdated();const D=document.createElement("div");D.className="card",D.style.marginBottom="16px",D.style.borderColor=M?"var(--ok)":"var(--danger)",D.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${M?"ok":"danger-badge"}">
                ${s(a(M?"ex_passed_banner":"ex_failed_banner").replace("{pct}",String(c.pass_pct)))}
              </span>
              ${C?`<span class="small muted">${s(a("ex_attempt_saved").replace("{n}",String(C.attempt_no)))}</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${s(a(M?"ex_passed_desc":"ex_failed_desc"))}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">${s(a("ex_return_list"))}</button>
          `,R&&(Q.stop(),T.innerHTML=""),T.prepend(D),D.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,p()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const b=e.querySelector("#exam-timer-badge");b&&(b.textContent=`⏱ ${h(this.remainingSec)}`,this.remainingSec<=60&&(b.classList.remove("ok"),b.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),L(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}],!0))},1e3);const S=e.querySelector("#exam-runner-slot");S&&new Ne().mount(S,{exercises:this.activeQuestions,harakatMode:t.harakatMode,finalCheckMode:!0,onComplete:L})},f=()=>{const c=l.some(A=>A.number===0),h=l[0]?.number??(c?0:1),v=d.filter(A=>A.scope!=="placement"),w=this.scopeFilter==="all"?v:v.filter(A=>A.scope===this.scopeFilter),y=t.profile?.role==="admin"||t.profile?.role==="teacher",L=[...l].sort((A,W)=>A.number-W.number),S=new Map(L.map(A=>[A.id,A.number])),b=[...t.overview?.modules??[]].filter(A=>A.status==="published").sort((A,W)=>{const G=S.get(A.level_id)??99,H=S.get(W.level_id)??99;return G!==H?G-H:(A.sort??A.number)-(W.sort??W.number)}),$=new Map(b.map(A=>[A.id,A])),R=[...t.overview?.chapters??[]].filter(A=>A.status==="published").sort((A,W)=>{const G=$.get(A.module_id),H=$.get(W.module_id),Z=G?S.get(G.level_id)??99:99,se=H?S.get(H.level_id)??99:99;if(Z!==se)return Z-se;const ne=G?G.sort??G.number:99,B=H?H.sort??H.number:99;return ne!==B?ne-B:(A.sort??A.number)-(W.sort??W.number)}),T=A=>['<option value="">Все модули</option>',...(A?b.filter(G=>G.level_id===A):b).map(G=>{const H=S.get(G.level_id),Z=!A&&H!==void 0?`L${H} · `:"";return`<option value="${G.id}">${s(Z+G.title)}</option>`})].join(""),M=(A,W)=>['<option value="">Все главы выбранного уровня/модуля</option>',...R.filter(H=>{const Z=$.get(H.module_id);return!(W&&H.module_id!==W||A&&Z?.level_id!==A)}).map(H=>{const Z=$.get(H.module_id),se=Z?S.get(Z.level_id):void 0,ne=!A&&se!==void 0?`L${se} · `:"";return`<option value="${H.id}">${s(ne+H.title)}</option>`})].join(""),C=t.focusExamId?v.find(A=>A.id===t.focusExamId):void 0,D=C?t.progression?.isExamUnlocked(C)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${s(this.flash)}</b></div>`:""}

          ${C&&D?.unlocked?`
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">${s(a("ex_ready_badge"))}</span>
                <h3 style="margin:6px 0 2px">${s(C.title)}</h3>
                <div class="small muted">${s(a("ex_ready_desc").replace("{min}",String(C.time_limit_min)).replace("{pct}",String(C.pass_pct)))}</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${s(C.id)}">${s(a("ex_start_now"))}</button>
            </div>
          `:""}

          <!-- Фильтры экзаменов + конструктор для преподавателя/админа (Часть 8 ТЗ) -->
          <div class="row" style="justify-content:space-between;margin-bottom:14px">
            <div class="row" style="gap:6px">
              <button type="button" class="seg-btn ${this.scopeFilter==="all"?"active":""}" data-ex-filter="all">
                ${s(a("ex_filter_all"))} (${v.length})
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="chapter"?"active":""}" data-ex-filter="chapter">
                ${s(a("ex_filter_chapter"))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="module"?"active":""}" data-ex-filter="module">
                ${s(a("ex_filter_module"))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="level"?"active":""}" data-ex-filter="level">
                ${s(a("ex_filter_level"))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="group_custom"?"active":""}" data-ex-filter="group_custom">
                ${s(a("ex_filter_custom"))}
              </button>
            </div>
          </div>

          ${y?`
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
                      ${L.map(A=>`<option value="${A.id}">${s(A.title)}</option>`).join("")}
                    </select>
                  </div>
                </div>
                <div class="grid" style="margin-top:0">
                  <div class="field">
                    <label class="small">Привязка к модулю (необязательно)</label>
                    <select name="module_id" id="ex-create-module" class="admin-select">
                      ${T(null)}
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к главе (необязательно)</label>
                    <select name="chapter_id" id="ex-create-chapter" class="admin-select">
                      ${M(null,null)}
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
                ${u.length>0?`
                  <div class="field">
                    <label class="small">Кому назначить экзамен</label>
                    <select name="group_id" id="ex-create-group" class="admin-select">
                      <option value="">Всем ученикам (общий экзамен)</option>
                      ${u.map(A=>`<option value="${A.id}">${s(A.name)}</option>`).join("")}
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
            ${w.map(A=>{const W=n.filter(ne=>ne.exam_id===A.id),G=W.reduce((ne,B)=>Math.max(ne,B.score_pct??0),0),H=W.some(ne=>ne.passed)||!!t.progression?.passedExamIds.has(A.id),Z=A.config?.question_count??10,se=t.progression?.isExamUnlocked(A)??{unlocked:!0,reason:null};return`
                  <article class="card ${se.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${s(Ms(A.scope))}</span>
                        <div class="row" style="gap:6px">
                          ${se.unlocked?H?`<span class="badge ok">${s(a("ex_passed_badge"))}${G>0?` · ${G}%`:""}</span>`:W.length>0?`<span class="badge warn">${s(a("ex_best_badge"))}: ${G}%</span>`:"":`<span class="badge lock-badge">${me} <span>${s(a("home_in_order"))}</span></span>`}
                          ${y&&A.scope==="group_custom"?`<button type="button" class="btn outline sm" style="padding:2px 8px" title="Удалить авторский экзамен" data-del-exam="${s(A.id)}" data-del-exam-title="${s(A.title)}">🗑</button>`:""}
                        </div>
                      </div>
                      <h3 style="margin:10px 0 6px">${s(A.title)}</h3>
                      ${y&&A.group_id?`<div class="small muted" style="margin:0 0 6px">👥 ${s(u.find(ne=>ne.id===A.group_id)?.name||"Учебная группа")}${A.student_ids&&A.student_ids.length>0?` · лично для ${A.student_ids.length} уч.`:" · вся группа"}</div>`:""}
                      <p class="small muted" style="margin:0 0 12px">
                        ${s(a("ex_card_meta").replace("{q}",String(Z)).replace("{m}",String(A.time_limit_min)).replace("{p}",String(A.pass_pct)))}
                      </p>
                      ${!se.unlocked&&se.reason?`<div class="gate-lock-note" style="margin:0 0 12px">${me} <span>${s(se.reason)}</span></div>`:""}
                    </div>
                    <button
                      type="button"
                      class="btn ${se.unlocked?H?"outline":"":"outline"} sm"
                      data-start-exam="${s(A.id)}"
                      ${se.unlocked?"":"disabled"}
                    >
                      ${s(se.unlocked?W.length>0||H?a("ex_card_retake_btn"):a("ex_card_start_btn"):a("ex_card_locked_btn"))}
                    </button>
                  </article>
                `}).join("")}
          </div>

          <!-- История попыток экзаменов ученика -->
          <section class="card" style="margin-top:22px">
            <h3 style="margin:0 0 10px">${s(a("ex_history_title"))} (${n.length})</h3>
            ${t.studentId?n.length===0?`<p class="small muted" style="margin:0">${s(a("ex_history_empty"))}</p>`:`
              <div class="table-wrap">
                <table class="gram-table">
                  <thead>
                    <tr>
                      <th>${s(a("ex_col_exam"))}</th>
                      <th>${s(a("ex_col_try"))}</th>
                      <th>${s(a("ex_col_res"))}</th>
                      <th>${s(a("ex_col_status"))}</th>
                      <th>${s(a("ex_col_date"))}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${n.map(A=>{const W=d.find(Z=>Z.id===A.exam_id),G=A.recommended_level_id?l.find(Z=>Z.id===A.recommended_level_id):void 0,H=A.finished_at?new Date(A.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${s(W?.title||a("ex_default_name"))}</b></td>
                            <td>#${A.attempt_no}</td>
                            <td><b>${A.score_pct??0}%</b></td>
                            <td>
                              ${W?.scope==="placement"?`<span class="badge ok">${s(a("ex_rec_badge"))}: ${s(G?.code||`L${h}`)}</span>`:A.passed?`<span class="badge ok">${s(a("ex_status_passed"))}</span>`:`<span class="badge danger-badge">${s(a("ex_status_failed"))}</span>`}
                            </td>
                            <td class="small muted">${s(H)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:`<p class="small muted" style="margin:0">${s(a("auth_desc_signin"))}</p>`}
          </section>
        `,e.querySelectorAll("[data-ex-filter]").forEach(A=>{A.addEventListener("click",()=>{this.scopeFilter=A.dataset.exFilter||"all",f()})}),e.querySelectorAll("[data-start-exam]").forEach(A=>{A.addEventListener("click",()=>{const W=d.find(G=>G.id===A.dataset.startExam);W&&m(W)})});const O=e.querySelector("#ex-create-level"),N=e.querySelector("#ex-create-module"),_=e.querySelector("#ex-create-chapter"),k=e.querySelector("#ex-create-qcount"),E=e.querySelector("#ex-pool-hint"),I=async()=>{if(!E||!k)return;const A=Number(O?.value||0)||null,W=Number(N?.value||0)||null,G=Number(_?.value||0)||null;E.textContent="Подсчёт доступных вопросов…";try{const H=await bn(A,W,G),Z=Math.max(3,Math.min(100,H));k.max=String(Z),H>0&&Number(k.value)>Z&&(k.value=String(Z)),H===0?E.innerHTML='<span style="color:var(--danger)">В выбранной области пока нет опубликованных вопросов.</span>':H>=100?E.innerHTML=`Доступно вопросов: <b style="color:var(--ok)">${H}</b> (можно задать до 100)`:E.innerHTML=`Доступно вопросов: <b style="color:var(--brand)">${H}</b> (максимум здесь: ${H})`}catch{E.textContent="Можно задать от 3 до 100 вопросов."}};y&&I(),O?.addEventListener("change",()=>{const A=Number(O.value)||null;N&&(N.innerHTML=T(A)),_&&(_.innerHTML=M(A,null)),I()}),N?.addEventListener("change",()=>{const A=Number(O?.value||0)||null,W=Number(N.value)||null;_&&(_.innerHTML=M(A,W)),I()}),_?.addEventListener("change",()=>{I()});const V=e.querySelector("#ex-create-group"),re=e.querySelector("#ex-create-students-wrap"),Y=e.querySelector("#ex-create-students-list"),z=e.querySelector("#ex-students-summary"),F=new Set,K=()=>{z&&(F.size===0?(z.textContent="Вся группа (или отметьте конкретных 1, 2, 3… учеников)",z.style.color="var(--ink)"):(z.textContent=`✓ Назначено лично выбранным ученикам: ${F.size} чел.`,z.style.color="var(--brand)"))};V?.addEventListener("change",async()=>{const A=V.value;if(F.clear(),K(),!A){re&&(re.style.display="none"),Y&&(Y.innerHTML="");return}re&&(re.style.display=""),Y&&(Y.innerHTML='<span class="small muted">Загрузка списка учеников…</span>');try{const W=await Ht(A);if(!Y)return;if(!W.length){Y.innerHTML='<span class="small muted">В этой группе пока нет учеников.</span>';return}Y.innerHTML=W.map(G=>`
                  <label class="row small" style="gap:8px;cursor:pointer">
                    <input type="checkbox" class="ex-student-cb" value="${s(G.student_id)}" style="width:16px;height:16px;accent-color:var(--brand)" />
                    <span><b>${s(G.full_name||"Ученик")}</b> <span class="muted">(${s(G.level_title||"L0")})</span></span>
                  </label>
                `).join(""),Y.querySelectorAll(".ex-student-cb").forEach(G=>{G.addEventListener("change",()=>{G.checked?F.add(G.value):F.delete(G.value),K()})})}catch(W){Y&&(Y.innerHTML=`<span class="small" style="color:var(--danger)">Не удалось загрузить учеников: ${s(W.message)}</span>`)}}),e.querySelector("#ex-students-clear")?.addEventListener("click",()=>{F.clear(),Y?.querySelectorAll(".ex-student-cb").forEach(A=>{A.checked=!1}),K()}),e.querySelector("#ex-students-all")?.addEventListener("click",()=>{Y?.querySelectorAll(".ex-student-cb").forEach(A=>{A.checked=!0,F.add(A.value)}),K()}),e.querySelectorAll("[data-del-exam]").forEach(A=>{A.addEventListener("click",async()=>{const W=A.dataset.delExam||"",G=A.dataset.delExamTitle||"экзамен";if(W&&window.confirm(`Удалить авторский экзамен «${G}»?`))try{await vn(W),this.flash=`Экзамен «${G}» удалён.`,await p()}catch(H){this.flash=`Ошибка удаления экзамена: ${H.message}`,f()}})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async A=>{A.preventDefault();const W=new FormData(A.currentTarget);try{const G=W.get("chapter_id")?Number(W.get("chapter_id")):null;let H=W.get("module_id")?Number(W.get("module_id")):null,Z=W.get("level_id")?Number(W.get("level_id")):null;if(G&&t.overview){const fe=t.overview.chapters.find(ve=>ve.id===G);fe&&(H=fe.module_id)}if(H&&!Z&&t.overview){const fe=t.overview.modules.find(ve=>ve.id===H);fe&&(Z=fe.level_id)}const se=String(W.get("title")||"").trim(),ne=String(W.get("group_id")||"").trim()||null,B=ne&&F.size>0?[...F]:null,xe=W.get("notify_students")!==null;if(await gn({scope:String(W.get("scope")||"group_custom"),title:se,level_id:Z,module_id:H,chapter_id:G,group_id:ne,student_ids:B,question_count:Number(W.get("question_count")||10),time_limit_min:Number(W.get("time_limit_min")||15),pass_pct:Number(W.get("pass_pct")||80),status:"published",created_by:t.studentId}),ne&&xe)try{if(B&&B.length>0)for(const fe of B)await Wt({title:`Назначен экзамен: ${se}`,body:`Преподаватель назначил вам экзамен «${se}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"student",audienceRef:fe});else await Wt({title:`Новый экзамен: ${se}`,body:`Преподаватель открыл экзамен «${se}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"group",audienceRef:ne})}catch{}this.flash=B&&B.length>0?`✓ Экзамен назначен лично выбранным ученикам (${B.length} чел.)!`:ne?"✓ Экзамен опубликован для выбранной группы!":"✓ Новый экзамен создан и опубликован!",await p()}catch(G){this.flash=`Ошибка создания экзамена: ${G.message}`,f()}})};if(t.autoStartPlacement){t.onClearAutoStartPlacement?.();const c=d.find(h=>h.scope==="placement"&&h.status==="published");if(c){await m(c);return}}f()}catch(d){e.innerHTML=`<div class="card"><p style="color:var(--danger)">${s(a("ex_load_err"))}: ${s(d.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const Ns={ru:{title:"Рейтинг группы",week:"Неделя",today:"Сегодня",all:"Всё время",words:"выучено слов",you:"Вы",showAll:"Показать всю группу",showTop:"Свернуть до Топ-5",weekNote:"Очки с понедельника. Каждую неделю рейтинг начинается заново.",todayNote:"Очки, набранные учениками группы за сегодняшний день.",allNote:"Общий рейтинг группы за всё время обучения.",empty:"В группе пока нет участников.",loading:"Загрузка рейтинга…"},tt:{title:"Төркем рейтингы",week:"Атна",today:"Бүген",all:"Бөтен вакыт",words:"өйрәнелгән сүз",you:"Сез",showAll:"Бөтен төркемне күрсәтү",showTop:"Топ-5 кә калдыру",weekNote:"Очколар дүшәмбедән санала. Һәр атна саен рейтинг яңадан башлана.",todayNote:"Төркем укучылары бүген җыйган очколар.",allNote:"Бөтен уку дәверендәге гомуми төркем рейтингы.",empty:"Төркемдә әлегә катнашучылар юк.",loading:"Рейтинг йөкләнә…"},uz:{title:"Guruh reytingi",week:"Hafta",today:"Bugun",all:"Barcha vaqt",words:"oʻrganilgan soʻz",you:"Siz",showAll:"Butun guruhni koʻrsatish",showTop:"Top-5 ga yigʻish",weekNote:"Ballar dushanbadan hisoblanadi. Har hafta reyting qaytadan boshlanadi.",todayNote:"Guruh oʻquvchilari bugun toʻplagan ballar.",allNote:"Barcha oʻqish davridagi umumiy guruh reytingi.",empty:"Guruhda hozircha ishtirokchilar yoʻq.",loading:"Reyting yuklanmoqda…"},"uz-Cyrl":{title:"Гуруҳ рейтинги",week:"Ҳафта",today:"Бугун",all:"Барча вақт",words:"ўрганилган сўз",you:"Сиз",showAll:"Бутун гуруҳни кўрсатиш",showTop:"Топ-5 га йиғиш",weekNote:"Баллар душанбадан ҳисобланади. Ҳар ҳафта рейтинг қайтадан бошланади.",todayNote:"Гуруҳ ўқувчилари бугун тўплаган баллар.",allNote:"Барча ўқиш давридаги умумий гуруҳ рейтинги.",empty:"Гуруҳда ҳозирча иштирокчилар йўқ.",loading:"Рейтинг юкланмоқда…"},tg:{title:"Рейтинги гурӯҳ",week:"Ҳафта",today:"Имрӯз",all:"Ҳама вақт",words:"калимаи омӯхташуда",you:"Шумо",showAll:"Нишон додани тамоми гурӯҳ",showTop:"Ҷамъ кардан то Топ-5",weekNote:"Имтиёзҳо аз рӯзи душанбе ҳисоб мешаванд. Ҳар ҳафта рейтинг аз нав оғоз мешавад.",todayNote:"Имтиёзҳое, ки шогирдони гурӯҳ имрӯз ба даст овардаанд.",allNote:"Рейтинги умумии гурӯҳ барои тамоми давраи омӯзиш.",empty:"Дар гурӯҳ ҳанӯз иштирокчиён нестанд.",loading:"Боркунии рейтинг…"}};function wn(i){return i===1?"🥇":i===2?"🥈":i===3?"🥉":String(i)}async function $n(i,e){if(!e){i.innerHTML="";return}const{data:t,error:a}=await x.from("group_members").select("group_id, groups(id, name, archived_at)").eq("student_id",e);if(a||!t?.length){i.innerHTML="";return}const d=[];for(const c of t)c.groups&&!c.groups.archived_at&&d.push({id:c.groups.id,name:c.groups.name});if(!d.length){i.innerHTML="";return}let n=d[0].id,l="week",r=!1,u=[],p=!0;const m=async()=>{p=!0,f();const{data:c,error:h}=await x.rpc("get_group_leaderboard",{p_group_id:n,p_period:l});p=!1,u=!h&&Array.isArray(c)?c:[],f()},o=(c,h,v)=>{const w=v?"border-color:var(--gold);background:rgba(228,173,59,.14)":"border-color:var(--border);background:var(--bg)",y=c.is_me?`${c.full_name} (${h.you})`:c.full_name;return`
      <div class="row" style="justify-content:space-between;padding:10px 14px;border-radius:14px;border:1px solid;${w}">
        <div class="row" style="gap:12px;min-width:0">
          <div style="min-width:26px;text-align:center;font-weight:800;font-size:${c.rank<=3?"18px":"15px"}">
            ${wn(c.rank)}
          </div>
          <div style="min-width:0">
            <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s(y)}</div>
            <div class="small muted">${s(h.words)}: ${c.words_learned}</div>
          </div>
        </div>
        <div style="font-weight:800;font-size:17px;color:${v?"var(--gold)":"var(--brand)"};flex-shrink:0">
          ${c.xp}
        </div>
      </div>
    `},f=()=>{const c=Ns[P.prefs.lang]||Ns.ru,h=d.find(S=>S.id===n)??d[0],v=r?u:u.slice(0,5),w=u.find(S=>S.is_me),y=!r&&w&&!v.some(S=>S.is_me),L=l==="week"?c.weekNote:l==="today"?c.todayNote:c.allNote;i.innerHTML=`
      <section class="card" style="margin-top:16px;margin-bottom:16px">
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <h3 style="margin:0;font-size:19px">🏆 ${s(c.title)} «${s(h.name)}»</h3>
          ${d.length>1?`<select id="lb-group-select" class="admin-select" style="width:auto;padding:4px 10px;font-size:13px">
                   ${d.map(S=>`<option value="${S.id}" ${S.id===n?"selected":""}>${s(S.name)}</option>`).join("")}
                 </select>`:""}
        </div>

        <div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap">
          <button type="button" class="seg-btn ${l==="week"?"active":""}" data-lb-period="week">${s(c.week)}</button>
          <button type="button" class="seg-btn ${l==="today"?"active":""}" data-lb-period="today">${s(c.today)}</button>
          <button type="button" class="seg-btn ${l==="all"?"active":""}" data-lb-period="all">${s(c.all)}</button>
        </div>

        ${p?`<p class="small muted" style="margin:0">${s(c.loading)}</p>`:u.length===0?`<p class="small muted" style="margin:0">${s(c.empty)}</p>`:`
          <div class="list-stack" style="gap:8px">
            ${v.map(S=>o(S,c,S.is_me)).join("")}
            ${y&&w?`<div style="margin-top:4px">${o(w,c,!0)}</div>`:""}
          </div>
          ${u.length>5?`<button type="button" class="btn outline sm" id="lb-toggle-all" style="margin-top:10px;width:100%">
                   ${s(r?c.showTop:`${c.showAll} (${u.length})`)}
                 </button>`:""}
          <p class="small muted" style="margin:10px 0 0">${s(L)}</p>
        `}
      </section>
    `,i.querySelector("#lb-group-select")?.addEventListener("change",S=>{n=S.target.value||d[0].id,r=!1,m()}),i.querySelectorAll("[data-lb-period]").forEach(S=>{S.addEventListener("click",()=>{const b=S.dataset.lbPeriod||"week";b!==l&&(l=b,m())})}),i.querySelector("#lb-toggle-all")?.addEventListener("click",()=>{r=!r,f()})};await m()}const ga="ar_last_lesson_id",xn="ar_placement_done";function kn(i){try{localStorage.setItem(ga,String(i))}catch{}}function Sn(){try{const i=localStorage.getItem(ga),e=i?Number(i):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function Ln(i,e){const t=e.overview,a=t?.levels??[],d=t?.modules??[],n=t?.chapters??[],l=(t?.lessons??[]).filter(j=>j.status==="published"),r=new Set(l.map(j=>j.id)),u=e.profile,p=Xt(),m=new Set,o=new Set;for(const[j,U]of Object.entries(p)){const X=Number(j);r.has(X)&&(U.best_score>=he&&m.add(X),U.golden&&o.add(X))}let f=0,c=0,h=!1;if(e.userId){const j=Zt(u?.tz||"Europe/Moscow"),U=`home_stats:${e.userId}`,X=ae=>{if(ae){for(const le of ae.completedIds)r.has(le)&&m.add(le);for(const le of ae.goldenIds)r.has(le)&&o.add(le);f=ae.learnedWords,c=ae.passedExams,h=ae.dayIso===j?ae.normDoneToday:!1}};if(!ie())X(await we(U));else try{const[ae,le,be,$e]=await Promise.all([x.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),x.from("word_progress").select("stage, known").eq("student_id",e.userId),x.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),x.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",j).maybeSingle()]);for(const ue of ae.data??[])r.has(ue.lesson_id)&&((ue.best_score>=he||ue.completed_at)&&m.add(ue.lesson_id),ue.golden&&o.add(ue.lesson_id));f=(le.data??[]).filter(ue=>tt(ue)).length,c=(be.data??[]).filter(ue=>ue.passed&&ue.exams?.scope!=="placement").length,h=!!$e.data?.completed_at,it(U,{completedIds:[...m],goldenIds:[...o],learnedWords:f,passedExams:c,normDoneToday:h,dayIso:j})}catch{X(await we(U))}}const v=e.progression??null,w=j=>!v||v.unlockedLessonIds.has(j),y=u?.current_level_id?a.find(j=>j.id===u.current_level_id):void 0,L=Sn(),S=L&&w(L)?l.find(j=>j.id===L):void 0,b=(()=>{if(!S)return;const j=n.find(X=>X.id===S.chapter_id),U=j?d.find(X=>X.id===j.module_id):void 0;return U?a.find(X=>X.id===U.level_id):void 0})(),$=a.find(j=>d.some(U=>U.level_id===j.id)&&(!v||v.unlockedLevelIds.has(j.id))),R=a.find(j=>d.some(U=>U.level_id===j.id)),T=(y&&(!v||v.unlockedLevelIds.has(y.id))?y:void 0)??b??$??R??a[0]??null,M=T?d.filter(j=>j.level_id===T.id):[],C=M.flatMap(j=>n.filter(U=>U.module_id===j.id).flatMap(U=>l.filter(X=>X.chapter_id===U.id))),D=C.filter(j=>m.has(j.id)).length,O=Math.max(1,C.length),N=C.length>0?Math.min(100,Math.round(D/O*100)):0,_=C.filter(j=>w(j.id)),k=l.filter(j=>w(j.id));let E;if(S&&!m.has(S.id))E=S;else if(S&&m.has(S.id)){const j=_.findIndex(U=>U.id===S.id);j>=0&&(E=_.slice(j+1).find(U=>!m.has(U.id))||_.find(U=>!m.has(U.id)))}E||(E=_.find(j=>!m.has(j.id))||k.find(j=>!m.has(j.id))||S||_[_.length-1]||k[0]||l[0]);const I=(()=>{const j=C.length>0?C:l,U=j.filter(le=>w(le.id)&&!m.has(le.id)),X=j.find(le=>!w(le.id)),ae=[...U.slice(0,3)];return X&&ae.length<3&&ae.push(X),ae.length>0?ae:_.slice(0,3)})(),V=(()=>{try{return localStorage.getItem(xn)==="1"}catch{return!1}})(),re=!u?.placement_completed_at&&!V&&u?.study_mode!=="group"&&m.size===0;let Y="Следующий шаг",z=E?E.title:"Выберите модуль для старта",F="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",K="Продолжить урок →",A=()=>{E?e.onOpenLesson(E):e.onOpenStudyAll()};const W=M.flatMap(j=>n.filter(U=>U.module_id===j.id)),G=v?W.find(j=>{const U=v.chapters.get(j.id);return!!(U&&U.unlocked&&!U.completed)}):void 0,H=G?v?.chapters.get(G.id):void 0,Z=v?M.find(j=>{const U=v.modules.get(j.id);return!!(U&&U.unlocked&&U.chaptersOk&&!U.completed)}):void 0,se=Z?v?.modules.get(Z.id):void 0,ne=P.prefs.lang,B=j=>q(ne,j);re&&m.size===0?(Y=B("home_rec_start_badge"),z=B("home_rec_start_title"),F=B("home_rec_start_desc"),K=B("home_rec_start_cta"),A=e.onOpenPlacement):se?.moduleExamId&&e.onOpenExamId?(Y="Рубеж модуля",z=se.moduleExamTitle||"Сдайте итоговый экзамен модуля",F="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",K="Сдать экзамен модуля →",A=()=>e.onOpenExamId?.(se.moduleExamId)):G&&H&&H.lessonsOk&&!H.wordsOk?(Y="Рубеж главы · Слова",z=`Закрепите 70% слов: ${G.title}`,F=`Все уроки главы сданы! В Практике освоено ${H.wordsPracticed} из ${H.wordsTotal} слов (нужно минимум ${H.wordsRequired}).`,K="Закрепить слова главы →",A=()=>{if(e.onPracticeChapterWords){const j=H.unpracticedWordIds.length>0?H.unpracticedWordIds:H.wordIds;e.onPracticeChapterWords(G.title,j,H.wordIds)}else e.onOpenDailyNorm()}):H&&H.examReady&&!H.examPassed&&H.chapterExamId?(Y="Рубеж главы · Экзамен",z=H.chapterExamTitle||"Сдайте экзамен главы",F="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",K="Сдать экзамен главы →",A=()=>{e.onOpenExamId?e.onOpenExamId(H.chapterExamId):e.onOpenExams()}):e.userId&&!h?(Y=B("home_rec_daily_badge"),z=u?.daily_goal?B("home_rec_daily_title").replace("{n}",String(u.daily_goal)):B("home_rec_daily_setup"),F=B("home_rec_daily_desc"),K=B("home_rec_daily_cta"),A=e.onOpenDailyNorm):C.length>0&&D>=C.length&&(Y="Аттестация уровня",z="Все уроки текущего уровня пройдены",F="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",K="Открыть экзамены →",A=e.onOpenExams);const xe=[{label:B("home_lessons_passed"),value:`${m.size} ${o.size>0?`(${B("study_golden")}: ${o.size})`:""}`.trim(),accent:m.size>0},{label:B("home_words_and_exams"),value:`${f} ${B("home_unit_words")} · ${c} ${B("home_unit_exams")}`,accent:f>0||c>0},{label:B("home_streak_and_xp"),value:`${u?.streak??0} ${B("home_unit_days")} · ${u?.xp??0} XP`,accent:(u?.streak??0)>0||(u?.xp??0)>0}],fe=u?.role==="teacher"||u?.role==="admin",ve=u?.role==="admin";Y==="Следующий шаг"&&(Y=B("home_next_step")),K==="Продолжить урок →"&&(K=B("home_continue_lesson"));const Pe=(e.profile?.full_name||"").trim().split(/\s+/)[0]||"",Oe=`${B("home_hero_title")}${Pe?`, ${Pe}`:""}!`;i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${s(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${s(B("home_badge"))}</span>
          ${T?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   ${s(B("home_cur_level"))}: ${s(T.code)} · ${s(T.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>${s(Oe)}</h1>
        <p class="hero-sub">
          ${s(B("home_hero_sub"))}
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>${s(B("home_progress_level"))} (${s(T?.code||"L1")})</span>
            <b>${D} / ${C.length} · ${N}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${N}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${E?`<button type="button" class="btn gold" id="home-btn-continue" title="${s(E.title)}">
                   ${s(B("home_continue"))}
                 </button>`:`<button type="button" class="btn gold" id="home-btn-study">${s(B("home_goto_study"))}</button>`}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">${s(B("home_daily_norm"))}</button>
          ${re?`<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">${s(B("home_placement"))}</button>`:""}
        </div>
        ${E?`<div class="small" style="margin-top:10px;opacity:0.88">
                 ${s(B("home_cur_lesson"))}: <b>${s(E.title)}</b>
               </div>`:""}
      </div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${h?"ok":""}">${s(B(h?"home_daily_norm_done":"home_daily_norm"))}</span>
          <span class="small muted">${u?.daily_goal?`${u.daily_goal} ${s(B("home_unit_words_day"))}`:""}</span>
        </div>
        <h3 style="margin:10px 0 4px">${s(B(h?"home_great_streak":"home_words_of_day"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${s(B("prac_sub"))}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">${s(B("home_open_words_practice"))}</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${s(Y)}</span>
        <h3 style="margin:10px 0 4px">${s(z)}</h3>
        <p class="small muted" style="margin:0 0 12px">${s(F)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${s(K)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">${s(B("home_achievements"))}</span>
        <div class="home-ach-list">
          ${xe.map(j=>`
            <div class="home-ach-row">
              <span class="small muted">${s(j.label)}</span>
              <b class="small ${j.accent?"text-brand":""}">${s(j.value)}</b>
            </div>
          `).join("")}
        </div>
      </article>
    </div>

    <!-- Рейтинг учебной группы (виден только участникам группы) -->
    <div id="home-group-leaderboard-slot"></div>

    ${fe?`
      <section class="card home-staff-bar">
        <div class="row" style="justify-content:space-between;width:100%">
          <div>
            <b>${s(B(ve?"home_staff_admin":"home_staff_teacher"))}</b>
            <div class="small muted">${s(B(ve?"home_staff_desc_admin":"home_staff_desc_teacher"))}</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">${s(B("home_btn_teacher"))}</button>
            ${ve?`<button type="button" class="btn sm" id="home-open-admin">${s(B("home_btn_admin"))}</button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Текущий уровень обучения и список модулей (п. 6 ТЗ) -->
    ${T?`
      <div class="home-section-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ok">${s(T.code)}${T.cefr_hint?` · ${s(T.cefr_hint)}`:""}</span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${sa(T.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${s(T.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">${s(B("home_all_levels"))}</button>
      </div>

      <div class="modules-grid">
        ${M.map(j=>{const U=v?.modules.get(j.id),X=!U||U.unlocked,ae=n.filter(ye=>ye.module_id===j.id),le=ae.flatMap(ye=>l.filter(Ue=>Ue.chapter_id===ye.id)),be=le.filter(ye=>m.has(ye.id)).length,$e=le.length>0?Math.round(be/le.length*100):0;return`
              <button
                type="button"
                class="card module-card ${X?"":"is-locked"}"
                data-home-module="${j.id}"
                ${X?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${ae.length} ${s(B("home_unit_ch"))} · ${le.length} ${s(B("home_unit_les"))}</span>
                  ${X?U?.completed?`<span class="badge ok">${Kt} <span>${s(B("home_completed"))}</span></span>`:`<span class="badge ${be>0?"ok":""}">${$e}%</span>`:`<span class="badge lock-badge">${me} <span>${s(B("home_in_order"))}</span></span>`}
                </div>
                <div class="module-card-title">${s(j.title)}</div>
                ${j.title_ar?`<div class="ar module-card-ar">${s(j.title_ar)}</div>`:""}
                ${j.description?`<p class="small muted module-card-desc">${s(j.description)}</p>`:""}
                <div class="module-card-footer">
                  ${!X&&U?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${me} <span>${s(U.lockReason)}</span></div>`:""}
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${$e}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">${s(B("home_passed_of"))}: <b>${be}</b> / ${le.length}</span>
                    <span class="module-card-cta">${s(B(X?"home_open_module":"home_locked"))}</span>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `:""}

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${I.length>0?`
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">${s(B("home_upcoming_title"))}</h2>
          <p class="small muted" style="margin:2px 0 0">${s(B("home_upcoming_sub"))}</p>
        </div>
      </div>
      <div class="list-stack">
        ${I.map(j=>{const U=v?.lessons.get(j.id),X=!U||U.unlocked,ae=j.lesson_type==="alphabet"?"Письменность":j.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
              <button
                type="button"
                class="lesson-row-btn ${X?"":"is-locked"}"
                data-home-lesson="${j.id}"
                ${X?"":"disabled"}
              >
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${ae}</span>
                    <span class="small muted">~${j.estimated_min} мин</span>
                    ${m.has(j.id)?'<span class="badge ok">Пройден</span>':X?"":`<span class="badge lock-badge">${me} <span>Следующий по очереди</span></span>`}
                  </div>
                  <div class="lesson-row-title">${s(j.title)}</div>
                  ${j.title_ar?`<div class="ar small muted lesson-row-ar">${s(j.title_ar)}</div>`:""}
                  ${!X&&U?.lockReason?`<div class="small muted" style="margin-top:3px">${s(U.lockReason)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">${X?"→":me}</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,i.querySelector("#home-btn-continue")?.addEventListener("click",()=>{E&&e.onOpenLesson(E)}),i.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),i.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#widget-rec-action")?.addEventListener("click",A),i.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.());const nt=i.querySelector("#home-group-leaderboard-slot");nt&&e.userId&&ie()&&$n(nt,e.userId),i.querySelectorAll("[data-home-module]").forEach(j=>{j.addEventListener("click",()=>{const U=Number(j.dataset.homeModule);v&&v.modules.get(U)?.unlocked===!1||T&&U&&e.onOpenModuleInStudy(T.id,U)})}),i.querySelectorAll("[data-home-lesson]").forEach(j=>{j.addEventListener("click",()=>{const U=Number(j.dataset.homeLesson);if(v&&v.lessons.get(U)?.unlocked===!1)return;const X=l.find(ae=>ae.id===U);X&&e.onOpenLesson(X)})})}const Ye="https://live.darulmaarif.ru";async function En(){const{data:i}=await x.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=i?.value?.trim();return e?e.replace(/\/+$/,""):Ye}async function qn(i){const{data:e,error:t}=await x.rpc("set_live_server_url",{p_url:i});if(t)throw t;return String(e||Ye)}async function An(){const{data:i,error:e}=await x.rpc("live_whoami");if(e)throw e;return i??null}async function Qt(){const{data:i,error:e}=await x.rpc("live_audience_get");if(e)throw e;const t=i??{};return{male:t.male??{mode:"all",students:[]},female:t.female??{mode:"all",students:[]}}}async function In(i,e,t){const{error:a}=await x.rpc("live_audience_set",{p_section:i,p_mode:e,p_ids:e==="selected"?t:[]});if(a)throw a}async function Tn(i){const{data:e,error:t}=await x.rpc("live_notify",{p_title:i.title,p_body:i.body,p_section:i.section});if(t)throw t;const d=(Array.isArray(e)?e:[]).reduce((n,l)=>n+Number(l.count??0),0);return(async()=>{try{const n=await Qt(),l=p=>p.students.filter(m=>p.mode==="all"||m.on).map(m=>m.id),r=new Set;(i.section==="male"||i.section===null)&&l(n.male).forEach(p=>r.add(p)),(i.section==="female"||i.section===null)&&l(n.female).forEach(p=>r.add(p));const u=[...r];u.length>0&&await x.functions.invoke("send-push",{body:{student_ids:u,title:i.title,body:i.body,data:{target:"live"}}})}catch{}})(),d}function Mn(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class Cn{liveFrame=null;liveOrigin=Ye;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,t=!1){if(!(e===this.keepAwakeActive&&!t)){this.keepAwakeActive=e;try{const a=window.Capacitor?.Plugins?.KeepAwake;a&&(e?await a.keepAwake():await a.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const a=this.wakeLock;this.wakeLock=null,await a.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await x.auth.getSession(),t=e.session?.access_token;t&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:t},this.liveOrigin)}catch{}}async mount(e,t){if(this.unmount(),!t.userId||!t.profile){e.innerHTML=`
        <section class="card" style="max-width:580px;margin:0 auto;text-align:center">
          <div style="font-size:38px;margin-bottom:6px">📹</div>
          <h2 style="margin:0 0 8px">Онлайн-уроки и Видеокласс</h2>
          <p class="small muted" style="margin:0 0 16px">
            Войдите в свой аккаунт Arabic Room, чтобы подключаться к живым онлайн-урокам с преподавателем.
          </p>
          <button type="button" class="btn" id="live-signin-btn">Войти в аккаунт</button>
        </section>
      `,e.querySelector("#live-signin-btn")?.addEventListener("click",t.onRequireSignIn);return}if(!ie()){e.innerHTML=`
        <section class="card" style="max-width:560px;margin:0 auto;text-align:center;padding:28px 20px">
          <div style="font-size:38px;margin-bottom:8px">📡</div>
          <h2 style="margin:0 0 8px">Нет подключения к интернету</h2>
          <p class="small muted" style="margin:0 0 16px;line-height:1.5">
            Прямой эфир (Видеокласс) работает только при наличии интернета. Подключитесь к сети и обновите страницу.
          </p>
          <button type="button" class="btn" id="live-offline-retry">Повторить</button>
        </section>
      `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,t)});return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const a=t.profile.role==="admin",d=a||t.profile.role==="teacher";let n=Ye,l=null;try{[n,l]=await Promise.all([En(),An()])}catch(c){const h=String(c?.message||"").toLowerCase(),v=!ie()||h.includes("load failed")||h.includes("failed to fetch");e.innerHTML=v?`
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
            <p class="small muted" style="margin:0">${s(c.message)}</p>
          </div>
        `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,t)});return}if(!d){const c=l?.classes??[];if(c.length===0){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">👨‍🏫</div>
            <h2 style="margin:0 0 8px">Прямой эфир доступен участникам учебных групп</h2>
            <p class="small muted" style="margin:0 0 16px">
              Чтобы заходить на живые онлайн-трансляции уроков, введите 6-значный код приглашения вашей мужской или женской группы в Личном кабинете.
            </p>
            <button type="button" class="btn gold" id="live-join-grp-btn">Ввести код группы в Личном кабинете →</button>
          </section>
        `,e.querySelector("#live-join-grp-btn")?.addEventListener("click",t.onOpenJoinGroup);return}if(!c.some(v=>v.live)){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px">Эфир сейчас закрыт или идёт для отдельной подгруппы</h2>
            <p class="small muted" style="margin:0">
              Преподаватель включил выборочный доступ к текущему эфиру. Когда начнётся урок для вашей группы, вам придёт уведомление в колокольчик 🔔.
            </p>
          </section>
        `;return}}try{this.liveOrigin=new URL(n).origin}catch{this.liveOrigin=Ye}const r=Mn()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
      ${this.flash?`<div class="card" style="margin-bottom:12px;border-color:var(--brand);background:var(--brand-soft)"><b>${s(this.flash)}</b></div>`:""}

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
            <a href="${s(n)}/" target="_blank" rel="noopener" class="btn outline sm">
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
              🌐 Настройка адреса видеосервера (текущий: ${s(n)})
            </summary>
            <form id="form-live-url" class="row" style="margin-top:8px">
              <input
                name="url"
                value="${s(n)}"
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
    `;const u=e.querySelector("#live-iframe-host");if(u){const c=document.createElement("iframe");c.title=d?"Видеокласс":"Прямой эфир",c.allow=r,c.src=`${n}/`,u.appendChild(c),this.liveFrame=c,c.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=c=>{if(c.origin!==this.liveOrigin||!this.liveFrame||c.source!==this.liveFrame.contentWindow||!c.data)return;const h=c.data.type;h==="vk-ready"?this.sendVkAuthToken():h==="vk-need-auth"&&x.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:p}=x.auth.onAuthStateChange(c=>{(c==="TOKEN_REFRESHED"||c==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>p.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",t.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${n}/`)});const m=e.querySelector("#live-stage-wrap"),o=e.querySelector("#live-exit-fs"),f=c=>{this.fullscreenMode=c,m?.classList.toggle("fullscreen",c),document.body.classList.toggle("live-fullscreen-on",c),o&&(o.hidden=!c)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{f(!this.fullscreenMode)}),o?.addEventListener("click",()=>f(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async c=>{c.preventDefault();const h=new FormData(c.target),v=String(h.get("url")||"").trim();if(v)try{const w=await qn(v);this.flash=`✓ Адрес видеосервера обновлён: ${w}`,await this.mount(e,t)}catch(w){this.flash=`Ошибка сохранения адреса: ${w.message}`,await this.mount(e,t)}})}}const ss="ar_listening_comp_progress_v1";function He(){try{const i=localStorage.getItem(ss);if(!i)return{};const e=JSON.parse(i);return e&&typeof e=="object"?e:{}}catch{return{}}}function zs(i,e,t,a){if(!(!i||t<=0))try{const d=He(),n=d[i];d[i]={bestCorrect:Math.max(n?.bestCorrect??0,e),total:t,xpAwarded:!!(n?.xpAwarded||a),updatedAt:new Date().toISOString()},localStorage.setItem(ss,JSON.stringify(d))}catch{}}async function va(i){if(i)try{const{data:e,error:t}=await x.from("listening_progress").select("code, best_correct, total, xp_awarded, updated_at").eq("student_id",i);if(t||!e)return;const a=He();for(const d of e){const n=a[d.code];a[d.code]={bestCorrect:Math.max(n?.bestCorrect??0,Number(d.best_correct||0)),total:Number(d.total||4),xpAwarded:!!(n?.xpAwarded||d.xp_awarded),updatedAt:d.updated_at||n?.updatedAt||new Date().toISOString()}}localStorage.setItem(ss,JSON.stringify(a))}catch{}}function as(i){const e=i.payload;if(!e||!Array.isArray(e.questions)||!Array.isArray(e.transcript))return null;const t=String(e.audio_url||i.audio_url||"").trim();return t?{code:String(e.code||`ex_${i.id}`),title_ar:String(e.title_ar||i.prompt_ar||""),title_ru:String(e.title_ru||i.prompt_ru||""),title_i18n:e.title_i18n??void 0,mode:e.mode==="monolog"?"monolog":"dialog",audio_url:t,transcript:e.transcript,questions:e.questions}:null}function ba(i,e){return i.title_i18n?.[e]||i.title_ru||i.title_ar}function Rn(i,e){return i.tr_i18n?.[e]||i.ru||""}function Nn(i,e){if(i.length<2)return{options:[...i],correctIdx:e};const t=i.map((a,d)=>({text:a,origIdx:d}));for(let a=0;a<8;a++){const d=[...t];for(let n=d.length-1;n>0;n--){const l=Math.floor(Math.random()*(n+1));[d[n],d[l]]=[d[l],d[n]]}if(d.some((n,l)=>n.origIdx!==l)||a===7)return{options:d.map(n=>n.text),correctIdx:d.findIndex(n=>n.origIdx===e)}}return{options:[...i],correctIdx:e}}function ot(i){if(!Number.isFinite(i)||i<0)return"0:00";const e=Math.floor(i),t=Math.floor(e/60),a=e%60;return`${t}:${a<10?"0":""}${a}`}let Re=null;function Ee(){if(Re){try{Re.pause(),Re.currentTime=0}catch{}Re=null}}class ya{audio=null;speed=1;answers=new Map;checked=!1;awardedXpNow=0;prepared=[];unmount(){if(this.audio){try{this.audio.pause()}catch{}Re===this.audio&&(Re=null),this.audio=null}}mount(e,t){Ee(),this.unmount();const a=as(t.exercise);if(!a){e.innerHTML='<div class="card"><p class="muted" style="margin:0">Аудирование недоступно.</p></div>';return}const d=()=>{this.answers=new Map,this.checked=!1,this.awardedXpNow=0,this.prepared=a.questions.map(u=>{if(u.kind==="tf")return{id:u.id,kind:"tf",prompt_ar:u.prompt_ar,options:[...u.options_ar],correctIdx:u.correct_index};const p=Nn(u.options_ar,u.correct_index);return{id:u.id,kind:"mcq",prompt_ar:u.prompt_ar,options:p.options,correctIdx:p.correctIdx}})};d();const n=new Audio(a.audio_url);n.preload="metadata",this.audio=n,Re=n;const l=()=>{if(!e.isConnected){this.unmount();return}const u=e.querySelector("#lc-play"),p=e.querySelector("#lc-seek"),m=e.querySelector("#lc-time"),o=!n.paused&&!n.ended,f=P.prefs.lang;u&&(u.innerHTML=o?`${vt} <span>${s(q(f,"lc_pause"))}</span>`:`${bt} <span>${s(q(f,"lc_play"))}</span>`,u.classList.toggle("gold",o));const c=Number.isFinite(n.duration)&&n.duration>0?n.duration:0,h=Number.isFinite(n.currentTime)?n.currentTime:0;p&&(p.max=String(c>0?Math.round(c*10):100),p.value=String(c>0?Math.round(h*10):0)),m&&(m.textContent=`${ot(h)} / ${ot(c)}`)};n.addEventListener("play",()=>{n.playbackRate=this.speed,l()}),n.addEventListener("pause",l),n.addEventListener("ended",l),n.addEventListener("loadedmetadata",l),n.addEventListener("timeupdate",l);const r=()=>{const u=P.prefs.lang,p=b=>q(u,b),m=ba(a,u),o=this.prepared.length,f=this.answers.size,c=f>=o&&o>0,h=this.checked?this.prepared.filter(b=>this.answers.get(b.id)===b.correctIdx).length:0,v=!n.paused&&!n.ended,w=Number.isFinite(n.duration)&&n.duration>0?n.duration:0,y=Number.isFinite(n.currentTime)?n.currentTime:0,L=t.harakatMode;e.innerHTML=`
        <div class="card lc-card">
          <div class="lc-head">
            <div>
              <div class="row" style="gap:6px;flex-wrap:wrap">
                <span class="badge ok">🎧 ${s(p("lc_badge"))}</span>
                <span class="badge">${s(a.mode==="dialog"?p("lc_mode_dialog"):p("lc_mode_monolog"))}</span>
              </div>
              <div class="ar lc-title-ar" dir="rtl">${s(te(a.title_ar,L))}</div>
              <div class="small muted">${s(m)}</div>
            </div>
          </div>

          <div class="lc-player">
            <div class="lc-player-top">
              <button type="button" class="btn sm ${v?"gold":""}" id="lc-play">
                ${v?`${vt} <span>${s(p("lc_pause"))}</span>`:`${bt} <span>${s(p("lc_play"))}</span>`}
              </button>
              <button type="button" class="btn outline sm" id="lc-restart">↺ ${s(p("lc_from_start"))}</button>
              <div class="seg-group lc-speed-seg" role="group" aria-label="Playback speed">
                <button type="button" class="seg-btn ${this.speed===1?"active":""}" data-lc-speed="1">1.0×</button>
                <button type="button" class="seg-btn ${this.speed===.85?"active":""}" data-lc-speed="0.85">0.85×</button>
              </div>
            </div>
            <div class="lc-seek-row">
              <input
                type="range"
                id="lc-seek"
                class="lc-seek"
                min="0"
                max="${w>0?Math.round(w*10):100}"
                value="${w>0?Math.round(y*10):0}"
                step="1"
              />
              <span class="small muted lc-time" id="lc-time">${ot(y)} / ${ot(w)}</span>
            </div>
            <p class="small muted" style="margin:8px 0 0">${s(p("lc_hint"))}</p>
          </div>

          ${this.checked?`
            <div class="feedback-box ${h===o||h>=Math.ceil(o*.75)?"ok":"bad"}" style="margin-bottom:16px">
              <div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
                <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">
                  <b>${s(p("lc_result").replace("{c}",String(h)).replace("{t}",String(o)))}</b>
                  ${this.awardedXpNow>0?`<span class="badge ok">★ ${s(p("lc_xp_awarded"))}</span>`:""}
                </div>
                <button type="button" class="btn outline sm" id="lc-retry">↻ ${s(p("lc_retry"))}</button>
              </div>
              ${h*100<o*75&&!He()[a.code]?.xpAwarded?`<div class="small muted" style="margin-top:6px">${s(p("lc_xp_need_pass"))}</div>`:""}
            </div>
          `:""}

          <div class="lc-questions">
            ${this.prepared.map((b,$)=>{const R=this.answers.get(b.id);return`
                  <div class="lc-q-box">
                    <div class="lc-q-prompt" dir="rtl">
                      <span class="lc-q-num">${$+1}.</span>
                      <span class="ar">${s(te(b.prompt_ar,L))}</span>
                    </div>
                    <div class="lc-q-opts ${b.kind==="tf"?"is-tf":""}" dir="rtl">
                      ${b.options.map((T,M)=>{let C="opt-btn lc-opt-btn";return R===M&&(C+=" selected"),this.checked&&(M===b.correctIdx?C+=" correct":R===M&&(C+=" wrong")),`
                            <button
                              type="button"
                              class="${C}"
                              data-lc-q="${b.id}"
                              data-lc-opt="${M}"
                              ${this.checked?"disabled":""}
                            >
                              <span class="ar" dir="rtl">${s(te(T,L))}</span>
                            </button>
                          `}).join("")}
                    </div>
                  </div>
                `}).join("")}
          </div>

          ${this.checked?`
            <div class="lc-transcript-box">
              <div class="lc-transcript-head">
                <span class="ar" dir="rtl" style="font-size:21px;color:var(--brand)">النَّصُّ الْمَسْمُوعُ</span>
                <span class="small muted">${s(p("lc_transcript_title"))}</span>
              </div>
              <div class="lc-transcript-lines">
                ${a.transcript.map(b=>`
                  <div class="lc-t-line" dir="rtl">
                    ${a.mode==="dialog"&&b.speaker_ar?`<span class="lc-t-speaker ar">${s(te(b.speaker_ar,L))}:</span> `:""}
                    <span class="ar lc-t-ar">${s(te(b.ar_vocalized,L))}</span>
                  </div>
                `).join("")}
              </div>

              <details class="lc-tr-details">
                <summary class="btn outline sm lc-tr-summary">${s(p("lc_show_translation"))}</summary>
                <div class="lc-tr-list">
                  ${a.transcript.map(b=>`
                    <div class="lc-tr-line">
                      ${a.mode==="dialog"&&b.speaker_ru?`<b>${s(b.speaker_ru)}:</b> `:""}
                      <span>${s(Rn(b,u))}</span>
                    </div>
                  `).join("")}
                </div>
              </details>
            </div>
          `:`
            <div class="ex-footer" style="margin-top:18px">
              <button type="button" class="btn" id="lc-check" style="width:100%" ${c?"":"disabled"}>
                ${s(p("lc_check_answers"))} (${f} / ${o})
              </button>
            </div>
          `}
        </div>
      `,e.querySelector("#lc-play")?.addEventListener("click",()=>{n.paused||n.ended?(Q.stop(),n.playbackRate=this.speed,n.play().catch(()=>{})):n.pause()}),e.querySelector("#lc-restart")?.addEventListener("click",()=>{Q.stop(),n.currentTime=0,n.playbackRate=this.speed,n.play().catch(()=>{})}),e.querySelectorAll("[data-lc-speed]").forEach(b=>{b.addEventListener("click",()=>{const $=Number(b.dataset.lcSpeed)===.85?.85:1;this.speed=$,n.playbackRate=$,e.querySelectorAll("[data-lc-speed]").forEach(R=>{R.classList.toggle("active",Number(R.dataset.lcSpeed)===$)})})});const S=e.querySelector("#lc-seek");S?.addEventListener("input",()=>{const b=Number(S.value)/10;Number.isFinite(b)&&(n.currentTime=b)}),e.querySelectorAll("[data-lc-q]").forEach(b=>{b.addEventListener("click",()=>{if(this.checked)return;const $=Number(b.dataset.lcQ),R=Number(b.dataset.lcOpt);this.answers.set($,R),r()})}),e.querySelector("#lc-check")?.addEventListener("click",()=>{if(!c)return;this.checked=!0;const b=this.prepared.filter($=>this.answers.get($.id)===$.correctIdx).length;zs(a.code,b,o),t.onChecked?.(b,o),r(),window.requestAnimationFrame(()=>{e.querySelector(".lc-transcript-box")?.scrollIntoView({behavior:"smooth",block:"nearest"})}),t.studentId&&x.rpc("complete_listening_comprehension",{p_code:a.code,p_correct:b,p_total:o}).then(async({data:$,error:R})=>{if(R||!$)return;const T=$;zs(a.code,Number(T.best_correct??b),Number(T.total??o),!!T.xp_awarded);const M=Number(T.awarded_now??0);M>0&&(this.awardedXpNow=M,r(),await t.onProfileUpdated?.())})}),e.querySelector("#lc-retry")?.addEventListener("click",()=>{n.pause(),n.currentTime=0,d(),r()})};r()}}function zn(i){try{return new Intl.DateTimeFormat("en-CA",{timeZone:i||"Europe/Moscow"}).format(new Date)}catch{return new Date().toISOString().slice(0,10)}}function Ps(i){if(i.length<2)return[...i];const e=i.map(t=>t.id);for(let t=0;t<10;t++){const a=[...i];for(let d=a.length-1;d>0;d--){const n=Math.floor(Math.random()*(d+1));[a[d],a[n]]=[a[n],a[d]]}if(a.some((d,n)=>d.id!==e[n]))return a}return[...i.slice(1),i[0]]}class _a{direction="ar2tr";queue=[];idx=0;knownIds=new Set;flipped=!1;claimedDirs=new Set;awardedXpNow=0;completionSubmittedForDir=null;mount(e,t){const a=t.words.length;if(!a)return;this.direction=t.initialDirection??"ar2tr",this.queue=[...t.words],this.idx=0,this.knownIds=new Set,this.flipped=!1,this.claimedDirs=new Set,this.awardedXpNow=0,this.completionSubmittedForDir=null;const d=et(),n=c=>t.rewardScope?t.rewardScope==="lesson"&&t.lessonId?`lesson:${t.lessonId}:${c}`:t.rewardScope==="practice"?`practice:${zn(t.tz)}:${c}`:null:null,l=async()=>{if(!t.studentId||!t.rewardScope)return;const c=n("ar2tr"),h=n("tr2ar");if(!(!c||!h))try{const{data:v}=await x.from("flashcard_rewards").select("reward_key").eq("student_id",t.studentId).in("reward_key",[c,h]);if(!v||!e.isConnected)return;let w=!1;for(const y of v)y.reward_key===c&&!this.claimedDirs.has("ar2tr")&&(this.claimedDirs.add("ar2tr"),w=!0),y.reward_key===h&&!this.claimedDirs.has("tr2ar")&&(this.claimedDirs.add("tr2ar"),w=!0);w&&f()}catch{}},r=()=>{if(!t.studentId||!t.rewardScope||this.completionSubmittedForDir===this.direction)return;const c=this.direction;this.completionSubmittedForDir=c,x.rpc("complete_flashcards",{p_scope:t.rewardScope,p_direction:c,p_lesson_id:t.rewardScope==="lesson"?t.lessonId??null:null,p_cards_count:a}).then(async({data:h,error:v})=>{if(v||!h||!e.isConnected)return;const w=h;this.claimedDirs.add(c);const y=c==="ar2tr"?"tr2ar":"ar2tr";w.opposite_claimed&&this.claimedDirs.add(y);const L=Number(w.awarded_now??0);L>0&&(this.awardedXpNow=L,await t.onProfileUpdated?.()),this.queue.length===0&&e.isConnected&&f()})},u=(c,h=!1)=>{Q.stop(),this.direction=c,t.onDirectionChange?.(c),this.queue=h?Ps(t.words):[...t.words],this.idx=0,this.knownIds=new Set,this.flipped=!1,this.awardedXpNow=0,this.completionSubmittedForDir=null,f()},p=()=>{const c=P.prefs.lang,h=w=>q(c,w);if(this.flipped)return`
          <div class="fc-rate-row">
            <button type="button" class="btn outline fc-btn-repeat" id="fc-repeat">${s(h("fc_repeat_again"))}</button>
            <button type="button" class="btn fc-btn-know" id="fc-know">${s(h("fc_know"))}</button>
          </div>
        `;const v=this.queue.length<=1;return`
        <div class="fc-nav-row">
          <button type="button" class="btn outline fc-nav-arrow" id="fc-prev" aria-label="Previous" ${v?"disabled":""}>←</button>
          <button type="button" class="btn fc-btn-flip" id="fc-flip-btn">${s(h("fc_show_answer"))}</button>
          <button type="button" class="btn outline fc-nav-arrow" id="fc-next" aria-label="Next" ${v?"disabled":""}>→</button>
        </div>
      `},m=()=>{e.querySelector("#fc-flip-btn")?.addEventListener("click",()=>{o(!0)}),e.querySelector("#fc-prev")?.addEventListener("click",()=>{this.queue.length<=1||(Q.stop(),this.idx=(this.idx-1+this.queue.length)%this.queue.length,this.flipped=!1,f())}),e.querySelector("#fc-next")?.addEventListener("click",()=>{this.queue.length<=1||(Q.stop(),this.idx=(this.idx+1)%this.queue.length,this.flipped=!1,f())}),e.querySelector("#fc-repeat")?.addEventListener("click",()=>{if(Q.stop(),this.queue.length>1){const[c]=this.queue.splice(this.idx,1);this.queue.push(c),this.idx>=this.queue.length&&(this.idx=0)}this.flipped=!1,f()}),e.querySelector("#fc-know")?.addEventListener("click",()=>{Q.stop();const c=this.queue[this.idx];c&&(this.knownIds.add(c.id),this.queue.splice(this.idx,1),this.idx>=this.queue.length&&(this.idx=0)),this.flipped=!1,f()})},o=c=>{if(this.flipped===c)return;this.flipped=c,e.querySelector(".fc-card-inner")?.classList.toggle("is-flipped",this.flipped);const v=e.querySelector("#fc-actions-slot");v&&(v.innerHTML=p(),m())},f=()=>{const c=P.prefs.lang,h=_=>q(c,_),v=this.knownIds.size,w=Math.round(v/a*100),y=t.studentId&&t.rewardScope?this.claimedDirs.has("ar2tr")?" ✓":" · +5 XP":"",L=t.studentId&&t.rewardScope?this.claimedDirs.has("tr2ar")?" ✓":" · +5 XP":"",S=`
        <div class="fc-toolbar">
          <div class="seg-group fc-dir-seg" role="group">
            <button type="button" class="seg-btn ${this.direction==="ar2tr"?"active":""}" data-fc-dir="ar2tr">
              ${s(h("fc_dir_ar2tr"))}${y}
            </button>
            <button type="button" class="seg-btn ${this.direction==="tr2ar"?"active":""}" data-fc-dir="tr2ar">
              ${s(h("fc_dir_tr2ar"))}${L}
            </button>
          </div>
          ${this.queue.length>1?`<button type="button" class="btn outline sm" id="fc-shuffle">${s(h("fc_shuffle"))}</button>`:""}
        </div>
      `;if(this.queue.length===0){r();const _=this.direction==="ar2tr"?"tr2ar":"ar2tr",k=h(_==="ar2tr"?"fc_dir_ar2tr":"fc_dir_tr2ar"),E=!!(t.studentId&&t.rewardScope&&!this.claimedDirs.has(_)),I=!!(t.studentId&&t.rewardScope&&this.claimedDirs.has("ar2tr")&&this.claimedDirs.has("tr2ar"));e.innerHTML=`
          <div class="fc-wrap">
            ${S}
            <div class="card fc-done-card">
              <div class="srs-done-check">✓</div>
              <h2 style="margin:10px 0 6px">${s(h("fc_done_title"))}</h2>
              ${this.awardedXpNow>0||I?`<div class="row" style="justify-content:center;gap:8px;margin-bottom:10px;flex-wrap:wrap">
                       ${this.awardedXpNow>0?`<span class="badge ok">★ ${s(h("fc_xp_awarded"))}</span>`:""}
                       ${I?`<span class="badge ok">${s(h("fc_xp_both_done"))}</span>`:""}
                     </div>`:""}
              <p class="small muted" style="margin:0 0 18px">
                ${s(E?h("fc_xp_other_dir"):h("fc_done_sub").replace("{t}",String(a)))}
              </p>
              <div class="list-stack">
                <button type="button" class="btn gold" id="fc-done-switch" style="width:100%">
                  ${s(h("fc_switch_dir").replace("{dir}",k))}${E?" (+5 XP)":""}
                </button>
                <button type="button" class="btn outline" id="fc-done-restart" style="width:100%">
                  ${s(h("fc_restart"))}
                </button>
              </div>
            </div>
          </div>
        `,e.querySelectorAll("[data-fc-dir]").forEach(V=>{V.addEventListener("click",()=>{const re=V.dataset.fcDir||"ar2tr";u(re)})}),e.querySelector("#fc-done-switch")?.addEventListener("click",()=>{u(_)}),e.querySelector("#fc-done-restart")?.addEventListener("click",()=>{u(this.direction,!0)});return}const b=this.queue[this.idx],$=d.has(b.id),R=te(b.ar_vocalized,t.harakatMode),T=b.transcription?kt(b.transcription,c):"",M=b.examples?.[0]??null,C=`
        <div class="row" style="gap:6px">
          ${b.part_of_speech?`<span class="badge">${s(St(b.part_of_speech))}</span>`:""}
          ${b.gender?`<span class="badge">${s(q(c,b.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
        </div>
      `,D=this.direction==="ar2tr"?`
            <div class="fc-face-top">
              ${C}
              <button type="button" class="icon-btn ${$?"fav-active":""}" data-fc-fav="${b.id}" data-no-flip="1" aria-label="Favorite">
                ${$?"★":"☆"}
              </button>
            </div>
            <div class="fc-face-center">
              <div class="ar fc-ar-main" dir="rtl">${s(R)}</div>
              <button type="button" class="btn outline sm fc-say-btn" data-fc-say="word" data-no-flip="1">
                ${oe} <span>${s(h("les_listen"))}</span>
              </button>
            </div>
            <div class="fc-tap-hint small muted">${s(h("fc_tap_flip"))}</div>
          `:`
            <div class="fc-face-top">
              ${C}
              <button type="button" class="icon-btn ${$?"fav-active":""}" data-fc-fav="${b.id}" data-no-flip="1" aria-label="Favorite">
                ${$?"★":"☆"}
              </button>
            </div>
            <div class="fc-face-center">
              <div class="fc-tr-main">${s(b.ru)}</div>
            </div>
            <div class="fc-tap-hint small muted">${s(h("fc_tap_flip"))}</div>
          `,O=`
        <div class="fc-face-top">
          ${C}
          <button type="button" class="icon-btn ${$?"fav-active":""}" data-fc-fav="${b.id}" data-no-flip="1" aria-label="Favorite">
            ${$?"★":"☆"}
          </button>
        </div>
        <div class="fc-face-center">
          ${this.direction==="ar2tr"?`
                <div class="fc-tr-answer">${s(b.ru)}</div>
                <div class="ar fc-ar-sub" dir="rtl">${s(R)}</div>
              `:`
                <div class="ar fc-ar-main" dir="rtl">${s(R)}</div>
                <div class="fc-tr-sub muted">${s(b.ru)}</div>
              `}
          ${T?`<div class="small muted">[${s(T)}]</div>`:""}
          <button type="button" class="btn outline sm fc-say-btn" data-fc-say="word" data-no-flip="1">
            ${oe} <span>${s(h("les_listen"))}</span>
          </button>
          ${b.root||b.plural_ar?`
                <div class="fc-meta-row small">
                  ${b.root?`<span><span class="muted">${s(h("srs_root"))}:</span> <b class="ar">${s(b.root)}</b></span>`:""}
                  ${b.plural_ar?`<span><span class="muted">${s(h("srs_plural"))}:</span> <b class="ar">${s(te(b.plural_ar,t.harakatMode))}</b></span>`:""}
                </div>
              `:""}
          ${M?`
                <div class="fc-example-box" data-fc-say="example" data-no-flip="1" role="button" tabindex="0">
                  <div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px">
                    <div class="ar" dir="rtl" style="font-size:19px">${s(te(M.ar_vocalized,t.harakatMode))}</div>
                    <span class="muted" style="opacity:.75;flex-shrink:0">${oe}</span>
                  </div>
                  <div class="small muted" style="margin-top:3px">${s(M.ru)}</div>
                </div>
              `:""}
        </div>
      `;e.innerHTML=`
        <div class="fc-wrap">
          ${S}

          <div class="fc-progress-meta small muted">
            <span>${s(h("fc_known_stat").replace("{k}",String(v)).replace("{t}",String(a)))}</span>
            <b>${this.idx+1} / ${this.queue.length}</b>
          </div>
          <div class="progress-track" style="margin:6px 0 16px"><i style="width:${w}%"></i></div>

          <div class="fc-card" id="fc-card">
            <div class="fc-card-inner ${this.flipped?"is-flipped":""}">
              <div class="card fc-face fc-face-front">${D}</div>
              <div class="card fc-face fc-face-back">${O}</div>
            </div>
          </div>

          <div id="fc-actions-slot" style="margin-top:16px">
            ${p()}
          </div>
        </div>
      `,e.querySelectorAll("[data-fc-dir]").forEach(_=>{_.addEventListener("click",()=>{const k=_.dataset.fcDir||"ar2tr";k!==this.direction&&u(k)})}),e.querySelector("#fc-shuffle")?.addEventListener("click",()=>{Q.stop(),this.queue=Ps(this.queue),this.idx=0,this.flipped=!1,f()}),e.querySelectorAll('[data-fc-say="word"]').forEach(_=>{_.addEventListener("click",k=>{k.stopPropagation(),Q.speakArabic(b.ar_vocalized,"m",b.audio_url)})}),e.querySelectorAll('[data-fc-say="example"]').forEach(_=>{_.addEventListener("click",k=>{k.stopPropagation(),M&&Q.speakArabic(M.ar_vocalized,"m",M.audio_url)})}),e.querySelectorAll("[data-fc-fav]").forEach(_=>{_.addEventListener("click",async k=>{k.stopPropagation();const E=Number(_.dataset.fcFav),I=await es(t.studentId,E,d.has(E));I?d.add(E):d.delete(E),e.querySelectorAll(`[data-fc-fav="${E}"]`).forEach(V=>{V.textContent=I?"★":"☆",V.classList.toggle("fav-active",I)})})});const N=e.querySelector("#fc-card");if(N){let _=0,k=0,E=!1;N.addEventListener("touchstart",I=>{I.touches.length===1&&(_=I.touches[0].clientX,k=I.touches[0].clientY,E=!1)},{passive:!0}),N.addEventListener("touchend",I=>{if(I.changedTouches.length!==1||this.queue.length<=1)return;const V=I.changedTouches[0].clientX-_,re=I.changedTouches[0].clientY-k;Math.abs(V)>55&&Math.abs(V)>Math.abs(re)*1.4&&(E=!0,Q.stop(),this.idx=V<0?(this.idx+1)%this.queue.length:(this.idx-1+this.queue.length)%this.queue.length,this.flipped=!1,f())},{passive:!0}),N.addEventListener("click",I=>{if(E){E=!1;return}I.target?.closest("[data-no-flip], button, a")||o(!this.flipped)})}m()};f(),l()}}function Pn(i,e){if(e==="all"||i.length<=e)return[...i];const t=[...i];for(let a=t.length-1;a>0;a--){const d=Math.floor(Math.random()*(a+1));[t[a],t[d]]=[t[d],t[a]]}return t.slice(0,e)}function On(i,e){if(!i||e.length===0)return[];const t=new Set(e.map(u=>u.id)),a=new Map;for(const u of i.levels)a.set(u.id,u.number);const d=new Map;for(const u of i.modules){const p=a.get(u.level_id);p!==void 0&&d.set(u.id,p)}const n=new Map;for(const u of i.chapters){const p=d.get(u.module_id);p!==void 0&&n.set(u.id,p)}const l=new Map;for(const u of i.lessons){const p=n.get(u.chapter_id);p!==void 0&&l.set(u.id,p)}const r=new Map;for(const u of i.lessonWordLinks){if(!t.has(u.word_id))continue;const p=l.get(u.lesson_id);if(p===void 0||p<1)continue;let m=r.get(p);m||(m=new Set,r.set(p,m)),m.add(u.word_id)}return[...r.entries()].filter(([,u])=>u.size>0).sort((u,p)=>u[0]-p[0]).map(([u,p])=>({levelNumber:u,wordIds:p}))}class jn{filter="all";selectedLevels=new Set;deckSize=15;direction="ar2tr";harakat=null;mountSeq=0;async mount(e,t){const a=++this.mountSeq,d=P.prefs.lang,n=l=>q(d,l);this.harakat||(this.harakat=t.harakatMode),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(n("srs_loading"))}</p></div>`;try{const l=await Dt(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null);if(a!==this.mountSeq)return;const r=On(t.overview,l.words),u=new Set(r.map(f=>f.levelNumber));for(const f of[...this.selectedLevels])u.has(f)||this.selectedLevels.delete(f);const p=new Map(r.map(f=>[f.levelNumber,f.wordIds])),m=()=>{if(this.selectedLevels.size===0||r.length<2)return l.words;const f=new Set;for(const c of this.selectedLevels){const h=p.get(c);if(h)for(const v of h)f.add(v)}return l.words.filter(c=>f.has(c.id))},o=()=>{Q.stop();const f=P.prefs.lang,c=C=>q(f,C),h=this.harakat??t.harakatMode,v=m(),w=v.filter(C=>l.favorites.has(C.id)),y=v.filter(C=>_t(l.progressMap.get(C.id))),L=v.filter(C=>{const D=l.progressMap.get(C.id);return!!(D&&D.stage>0&&D.stage<3&&!D.known)}),S=v.filter(C=>tt(l.progressMap.get(C.id))),b=this.filter==="favorites"?w:this.filter==="difficult"?y:this.filter==="learning"?L:this.filter==="learned"?S:v,$=Pn(b,this.deckSize),R=b.length>15,T=this.deckSize!=="all"&&b.length>this.deckSize;e.innerHTML=`
          <div class="card fc-practice-filters">
            ${r.length>=2?`
              <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                <span class="small muted">${s(c("prac_cards_levels_label"))}</span>
                <button type="button" class="seg-btn ${this.selectedLevels.size===0?"active":""}" data-pfc-level="all">
                  ${s(c("prac_cards_levels_all"))}
                </button>
                ${r.map(({levelNumber:C})=>`
                  <button type="button" class="seg-btn ${this.selectedLevels.has(C)?"active":""}" data-pfc-level="${C}">
                    ${s(c("prac_cards_level_short").replace("{n}",String(C)))}
                  </button>
                `).join("")}
              </div>
            `:""}

            <div class="row" style="gap:6px;flex-wrap:wrap">
              <button type="button" class="seg-btn ${this.filter==="all"?"active":""}" data-pfc-filter="all">
                ${s(c("prac_cards_open_lessons"))} (${v.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="favorites"?"active":""}" data-pfc-filter="favorites">
                ${s(c("srs_filter_fav"))} (${w.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="difficult"?"active":""}" data-pfc-filter="difficult">
                ${s(c("srs_filter_hard"))} (${y.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="learning"?"active":""}" data-pfc-filter="learning">
                ${s(c("srs_filter_learning"))} (${L.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="learned"?"active":""}" data-pfc-filter="learned">
                ${s(c("srs_filter_learned"))} (${S.length})
              </button>
            </div>

            <div class="fc-practice-subrow">
              ${R?`
                <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                  <span class="small muted">${s(c("prac_cards_pack"))}</span>
                  <div class="seg-group" role="group">
                    <button type="button" class="seg-btn ${this.deckSize===15?"active":""}" data-pfc-size="15">15</button>
                    ${b.length>30?`<button type="button" class="seg-btn ${this.deckSize===30?"active":""}" data-pfc-size="30">30</button>`:""}
                    <button type="button" class="seg-btn ${this.deckSize==="all"?"active":""}" data-pfc-size="all">${s(c("prac_cards_levels_all"))} (${b.length})</button>
                  </div>
                  ${T?`<button type="button" class="btn outline sm" id="pfc-new-pack">${s(c("prac_cards_new_pack"))}</button>`:""}
                </div>
              `:""}

              <div class="seg-group" role="group">
                ${[["full",c("les_harakat_full")],["endings",c("les_harakat_endings")],["plain",c("les_harakat_plain")]].map(([C,D])=>`<button type="button" class="seg-btn ${h===C?"active":""}" data-pfc-harakat="${C}">${s(D)}</button>`).join("")}
              </div>
            </div>
          </div>

          <div id="pfc-deck-slot" style="margin-top:16px"></div>
        `,e.querySelectorAll("[data-pfc-level]").forEach(C=>{C.addEventListener("click",()=>{const D=C.dataset.pfcLevel;if(D==="all"){this.selectedLevels.size>0&&(this.selectedLevels.clear(),o());return}const O=Number(D);Number.isFinite(O)&&(this.selectedLevels.has(O)?this.selectedLevels.delete(O):this.selectedLevels.add(O),o())})}),e.querySelectorAll("[data-pfc-filter]").forEach(C=>{C.addEventListener("click",()=>{const D=C.dataset.pfcFilter||"all";D!==this.filter&&(this.filter=D,o())})}),e.querySelectorAll("[data-pfc-size]").forEach(C=>{C.addEventListener("click",()=>{const D=C.dataset.pfcSize,O=D==="all"?"all":D==="30"?30:15;O!==this.deckSize&&(this.deckSize=O,o())})}),e.querySelector("#pfc-new-pack")?.addEventListener("click",()=>{o()}),e.querySelectorAll("[data-pfc-harakat]").forEach(C=>{C.addEventListener("click",()=>{const D=C.dataset.pfcHarakat||"full";D!==this.harakat&&(this.harakat=D,o())})});const M=e.querySelector("#pfc-deck-slot");if(M){if($.length===0){M.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(c("srs_empty_cat"))}</p></div>`;return}new _a().mount(M,{words:$,harakatMode:h,studentId:t.studentId,tz:t.profile?.tz??null,rewardScope:"practice",initialDirection:this.direction,onDirectionChange:C=>{this.direction=C},onProfileUpdated:t.onProfileUpdated})}};o()}catch(l){if(a!==this.mountSeq)return;e.innerHTML=`<div class="card"><p style="color:var(--danger);margin:0">${s(l.message)}</p></div>`}}}const Fn=new jn,Os=[{key:"listening",icon:dn,titleKey:"skill_listening",descKey:"skill_listening_desc"},{key:"speaking",icon:cn,titleKey:"skill_speaking",descKey:"skill_speaking_desc"},{key:"reading",icon:un,titleKey:"skill_reading",descKey:"skill_reading_desc"},{key:"writing",icon:pn,titleKey:"skill_writing",descKey:"skill_writing_desc"},{key:"grammar_vocab",icon:mn,titleKey:"skill_grammar",descKey:"skill_grammar_desc"}];function Dn(i,e){Ee();const t=P.prefs.lang,a=n=>q(t,n);if(e.subTab==="skills"&&e.activeSkill==="listening"&&e.listeningCompExercises.length>0){Bn(i,e);return}if(e.subTab==="skills"&&e.activeSkill){const n=Os.find(r=>r.key===e.activeSkill);i.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${s(a("prac_back_all"))}</button>
        <span class="badge ok">${s(n?a(n.titleKey):"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,i.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const l=i.querySelector("#practice-skill-runner");l&&new Ne().mount(l,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}i.innerHTML=`
    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">${s(a("prac_title"))}</h1>
        <p class="small muted" style="margin:0">
          ${s(a("prac_sub"))}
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
        ${s(a("prac_sub_words"))}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${e.subTab==="skills"}"
        class="practice-subbtn ${e.subTab==="skills"?"active":""}"
        data-practice-sub="skills"
      >
        ${s(a("prac_sub_skills"))}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${e.subTab==="cards"}"
        class="practice-subbtn ${e.subTab==="cards"?"active":""}"
        data-practice-sub="cards"
      >
        ${s(a("prac_sub_cards"))}
      </button>
    </div>

    <div id="practice-sub-slot"></div>
  `,i.querySelectorAll("[data-practice-sub]").forEach(n=>{n.addEventListener("click",()=>{const l=n.dataset.practiceSub||"words";e.onChangeSubTab(l)})});const d=i.querySelector("#practice-sub-slot");if(d){if(e.subTab==="words"){e.wordsSrsView.mount(d,{studentId:e.studentId,profile:e.profile,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onRequireSignIn:e.onRequireSignIn,onProfileUpdated:e.onProfileUpdated});return}if(e.subTab==="cards"){Fn.mount(d,{studentId:e.studentId,profile:e.profile,overview:e.overview,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onProfileUpdated:e.onProfileUpdated});return}d.innerHTML=`
    <div class="grid" style="margin-top:0">
      ${Os.map(n=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${n.icon}</div>
          <h3>${s(a(n.titleKey))}</h3>
          <p class="small muted" style="margin:6px 0 14px">${s(a(n.descKey))}</p>
          <button type="button" class="btn outline sm" data-start-skill="${n.key}">${s(a("prac_start_ex"))}</button>
        </article>
      `).join("")}
    </div>
  `,d.querySelectorAll("[data-start-skill]").forEach(n=>{n.addEventListener("click",()=>{e.onStartSkill(n.dataset.startSkill)})})}}function Bn(i,e){let t="hub",a=null;const d=new Map;if(e.overview){const l=new Map(e.overview.chapters.map(r=>[r.id,r.title]));for(const r of e.overview.lessons){const u=l.get(r.chapter_id);u&&d.set(r.id,u)}}const n=()=>{Ee(),Q.stop();const l=P.prefs.lang,r=p=>q(l,p);if(t==="comp"&&a){i.innerHTML=`
        <div class="row" style="justify-content:space-between;margin-bottom:14px">
          <button type="button" class="btn outline sm" id="lc-hub-back">${s(r("lc_back_list"))}</button>
          <span class="badge ok">🎧 ${s(r("lc_badge"))}</span>
        </div>
        <div id="lc-hub-runner"></div>
      `,i.querySelector("#lc-hub-back")?.addEventListener("click",()=>{t="hub",a=null,n()});const p=i.querySelector("#lc-hub-runner");p&&new ya().mount(p,{exercise:a,harakatMode:e.harakatMode,studentId:e.studentId,onProfileUpdated:e.onProfileUpdated});return}if(t==="drill"){i.innerHTML=`
        <div class="row" style="justify-content:space-between;margin-bottom:14px">
          <button type="button" class="btn outline sm" id="lc-hub-back">${s(r("lc_back_list"))}</button>
          <span class="badge ok">${s(r("skill_listening"))}</span>
        </div>
        <div id="lc-hub-runner"></div>
      `,i.querySelector("#lc-hub-back")?.addEventListener("click",()=>{t="hub",n()});const p=i.querySelector("#lc-hub-runner");p&&new Ne().mount(p,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}const u=He();i.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${s(r("prac_back_all"))}</button>
        <span class="badge ok">${s(r("skill_listening"))}</span>
      </div>

      <div class="section-page-head" style="margin-bottom:12px">
        <div>
          <h2 style="margin:0 0 4px;font-size:21px">🎧 ${s(r("lc_practice_title"))}</h2>
          <p class="small muted" style="margin:0">${s(r("lc_practice_sub"))}</p>
        </div>
      </div>

      <div class="grid" style="margin-top:0">
        ${e.listeningCompExercises.map((p,m)=>{const o=as(p);if(!o)return"";const f=u[o.code],c=p.lesson_id?d.get(p.lesson_id):void 0,h=ba(o,l);return`
              <article class="card lc-hub-card">
                <div class="row" style="justify-content:space-between;gap:6px;margin-bottom:8px;flex-wrap:wrap">
                  <span class="badge">${s(o.mode==="dialog"?r("lc_mode_dialog"):r("lc_mode_monolog"))}</span>
                  ${f?`<span class="badge ok">✓ ${s(r("lc_status_done").replace("{c}",String(f.bestCorrect)).replace("{t}",String(f.total)))}</span>`:`<span class="badge warn">${s(r("lc_status_new"))}</span>`}
                </div>
                ${c?`<div class="small muted" style="margin-bottom:4px">${s(c)}</div>`:""}
                <div class="ar" dir="rtl" style="font-size:22px;color:var(--brand);margin-bottom:4px">${s(te(o.title_ar,e.harakatMode))}</div>
                <div style="font-weight:700;margin-bottom:14px">${s(h)}</div>
                <button type="button" class="btn outline sm" data-open-lc="${m}">${s(r("lc_open_btn"))}</button>
              </article>
            `}).join("")}
      </div>

      ${e.skillExercises.length>0?`
        <div class="card" style="margin-top:18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
          <div>
            <h3 style="margin:0 0 4px">🎯 ${s(r("lc_short_drill_title"))}</h3>
            <p class="small muted" style="margin:0">${s(r("lc_short_drill_sub"))}</p>
          </div>
          <button type="button" class="btn sm" id="lc-start-short-drill">
            ${s(r("lc_short_drill_btn").replace("{n}",String(e.skillExercises.length)))}
          </button>
        </div>
      `:""}
    `,i.querySelector("#practice-skill-back")?.addEventListener("click",()=>{Ee(),e.onClearActiveSkill()}),i.querySelectorAll("[data-open-lc]").forEach(p=>{p.addEventListener("click",()=>{const m=Number(p.dataset.openLc),o=e.listeningCompExercises[m];o&&(a=o,t="comp",n())})}),i.querySelector("#lc-start-short-drill")?.addEventListener("click",()=>{t="drill",n()})};n(),e.studentId&&va(e.studentId).then(()=>{t==="hub"&&i.isConnected&&n()})}class Hn{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,t){const a=P.prefs.lang,d=n=>q(a,n);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(d("srs_loading"))}</p></div>`;try{let n=await Dt(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null);const l=async()=>{await t.onProfileUpdated(),n=await Dt(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null),r()},r=()=>{const u=n.words.filter(f=>_t(n.progressMap.get(f.id))),p=n.words.filter(f=>n.favorites.has(f.id)),m=n.words.filter(f=>{const c=n.progressMap.get(f.id);return!!(c&&c.stage>0&&c.stage<3&&!c.known)}),o=n.words.filter(f=>tt(n.progressMap.get(f.id)));e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)"><b>${s(this.flash)}</b></div>`:""}

          <!-- Верхний блок: Ежедневная норма + Тренировка дня (точно по эталону движка) -->
          <div class="srs-top-cards">
            ${this.renderDailyNormCard(n,t)}
            ${this.renderTrainingOfDayCard(n,t)}
          </div>

          <!-- Переключатель разделов Части 7 ТЗ: Личный словарь / Статистика и история -->
          <nav class="lesson-tabs" style="margin:22px 0 14px">
            <button type="button" class="ltab ${this.subTab==="dictionary"?"active":""}" data-srs-sub="dictionary">
              ${s(d("srs_dict_tab"))} (${n.words.length}${n.totalProgramWords>n.words.length?` / ${n.totalProgramWords}`:""})
            </button>
            <button type="button" class="ltab ${this.subTab==="stats"?"active":""}" data-srs-sub="stats">
              ${s(d("srs_stats_tab"))} (${n.history.length})
            </button>
          </nav>

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(n,t,{favWords:p,difficultWords:u,learningWords:m,learnedWords:o}):this.renderRetentionStatsAndHistory(n,t,{favCount:p.length,difficultCount:u.length,learningCount:m.length,learnedCount:o.length})}
        `,this.bindEvents(e,n,t,r,l,{favWords:p,difficultWords:u,learningWords:m,learnedWords:o})};r()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${s(n.message)}</p></div>`}}renderDailyNormCard(e,t){const a=t.profile?.daily_goal||null,d=Math.max(1,Rt(e.words,e.progressMap));if(!a||this.choosingGoal){const $=P.prefs.lang,R=T=>q($,T);return`
        <section class="card srs-norm-card">
          <span class="badge warn">${s(R("home_daily_norm"))}</span>
          <h2 style="margin:10px 0 6px;font-size:22px">${s(R("srs_how_many_words"))}</h2>
          <p class="muted small" style="margin:0 0 14px">
            ${s(R("srs_pick_tier_sub"))}
          </p>

          <div class="srs-goals-grid">
            ${ai.map(T=>{const M=T.goal===3?R("srs_tier_3"):T.goal===5?R("srs_tier_5"):T.goal===7?R("srs_tier_7"):R("srs_tier_10");return`
              <button
                type="button"
                class="srs-goal-card ${a===T.goal?"active":""}"
                data-pick-goal="${T.goal}"
              >
                <b style="font-size:18px">${s(M)}</b>
                <span style="font-weight:600">${T.goal} ${s(R("home_unit_words_day"))}</span>
                <span class="small muted">
                  ${s(R("srs_approx_min").replace("{m}",String(T.minutes)))} · ${Math.ceil(d/T.goal)} ${s(R("home_unit_days"))}
                </span>
              </button>
            `}).join("")}
          </div>

          ${a?`<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">${s(R("srs_cancel"))}</button></div>`:""}
        </section>
      `}const n=P.prefs.lang,l=$=>q(n,$),r=$=>l($===3?"srs_tier_3":$===5?"srs_tier_5":$===7?"srs_tier_7":"srs_tier_10"),u=$=>$==="intro"?l("srs_step_intro"):$==="speak"?l("srs_step_speak"):$==="practice"?l("srs_step_practice"):$==="review"?l("srs_step_review"):$==="final"?l("srs_step_final"):ii[$]||$,p=e.words.filter($=>tt(e.progressMap.get($.id))).length,m=e.words.filter($=>li(e.progressMap.get($.id))).length,o=Qe(e.words,e.progressMap,e.todayStr,999).length,f=e.todayLog,c=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${s(r(a))} · ${a} ${s(l("home_unit_words_day"))}</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">${s(l("srs_change_goal"))}</button>
      </div>
    `,h=`
      <p class="muted small" style="margin:12px 0 0">
        ${s(l("srs_total_learned"))}: <b style="color:var(--ink)">${p}</b> / ${e.words.length} · ${s(l("srs_due_today"))}: <b style="color:var(--ink)">${o}</b><br />
        ${s(l("srs_confirmed"))}: <b style="color:var(--ink)">${m}</b>
      </p>
      <div style="margin-top:8px">
        ${o>0?`<span class="badge ${o>dt?"danger-badge":"warn"}">${s(l("srs_waiting_review"))}: <b>${o}</b></span>`:`<span class="badge ok">${s(l("srs_no_reviews"))}</span>`}
      </div>
      ${o>dt?`<p class="muted small" style="margin:8px 0 0">
               ${s(l("srs_waiting_review"))}: ${o}
             </p>`:""}
    `;if(f?.completed_at){const $=Rt(e.words,e.progressMap)>0&&o<=dt;return`
        <section class="card srs-norm-card">
          ${c}
          <div style="margin-top:12px">
            <span class="badge ok">${s(l("srs_norm_done_badge"))}</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            ${f.new_ids.length} / ${f.review_ids.length}${f.accuracy!=null?` · ${f.accuracy}%`:""}
          </h3>
          ${h}
          ${$?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">${s(l("srs_extra_3"))}</button>
                 </div>`:""}
        </section>
      `}let v=0,w=0,y=[];if(f?(v=f.new_ids.length,w=f.review_ids.length,y=Bt(f.new_ids,f.review_ids).map($=>[u($),!!f.steps[$]])):(v=ct(e.words,e.progressMap,_s(a,o)).length,w=Qe(e.words,e.progressMap,e.todayStr,bs[a]).length,y=Bt(Array.from({length:v},($,R)=>R),Array.from({length:w},($,R)=>R)).map($=>[u($),!1])),v===0&&w===0){const $=e.totalProgramWords>e.words.length;return`
        <section class="card srs-norm-card">
          ${c}
          <h3 style="margin:14px 0 4px">${$?"Все слова открытых уроков уже взяты в изучение!":"Все доступные слова программы освоены!"}</h3>
          <p class="muted small" style="margin:0">${$?"Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.":"Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра."}</p>
          ${h}
        </section>
      `}const L=y.filter(([,$])=>$).length,S=Math.max(1,y.length),b=2*Math.PI*34;return`
      <section class="card srs-norm-card">
        ${c}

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
                stroke-dasharray="${b*L/S} ${b}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${L}/${S}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              ${s(w>0?l("srs_today_plan_rev").replace("{n}",String(v)).replace("{r}",String(w)):l("srs_today_plan").replace("{n}",String(v)))}
            </h3>
            <p class="muted small" style="margin:0">${s(l("srs_pass_steps_hint"))}</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${y.map(([$,R])=>`
            <span class="srs-step-chip ${R?"done":""}">
              <i>${R?"✓":"•"}</i> ${s($)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${s(L>0?l("srs_continue_norm"):l("srs_start_norm"))}
        </button>

        ${h}
      </section>
    `}renderTrainingOfDayCard(e,t){const a=r=>q(P.prefs.lang,r),d=ws(e),n=!!e.todayTraining,l=d.length;return`
      <section class="card srs-train-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge warn">${s(a("srs_train_badge"))}</span>
          ${n?`<span class="badge ok">${s(a("srs_train_done"))}</span>`:""}
        </div>

        ${t.studentId?l===0&&!n?`<p class="muted small" style="margin:12px 0 0">
                 ${s(a("srs_empty_cat"))}
               </p>`:`<p class="muted small" style="margin:12px 0 16px">
                 ${l>0?s(a("srs_train_desc").replace("{n}",String(l))):s(a("srs_no_reviews"))}
               </p>
               ${l>0?`<button type="button" class="btn ${n?"outline":""}" id="srs-start-training">
                        ${s(a(n?"srs_train_again":"srs_train_btn"))}
                      </button>`:""}`:`<p class="muted small" style="margin:12px 0 14px">
                 ${s(a("auth_desc_signin"))}
               </p>
               <button type="button" class="btn outline sm" id="srs-goto-signin">${s(a("sign_in"))}</button>`}
      </section>
    `}renderPersonalDictionary(e,t,a){const d=this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:e.words,n=this.searchQuery.trim().toLowerCase(),l=n?d.filter(u=>u.ru.toLowerCase().includes(n)||u.ar_vocalized.includes(n)||u.ar_plain.includes(n)||u.root&&u.root.includes(n)||u.transcription&&u.transcription.toLowerCase().includes(n)):d,r=u=>q(P.prefs.lang,u);return`
      <div class="card" style="margin-bottom:14px">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div class="row" style="gap:6px">
            <button type="button" class="seg-btn ${this.filter==="all"?"active":""}" data-dict-filter="all">
              ${s(r("srs_filter_all"))} (${e.words.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="favorites"?"active":""}" data-dict-filter="favorites">
              ${s(r("srs_filter_fav"))} (${a.favWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="difficult"?"active":""}" data-dict-filter="difficult">
              ${s(r("srs_filter_hard"))} (${a.difficultWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learning"?"active":""}" data-dict-filter="learning">
              ${s(r("srs_filter_learning"))} (${a.learningWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learned"?"active":""}" data-dict-filter="learned">
              ${s(r("srs_filter_learned"))} (${a.learnedWords.length})
            </button>
          </div>

          ${l.length>=2?`<button type="button" class="btn gold sm" id="srs-custom-drill">
                   ${s(r("srs_drill_list"))} (${Math.min(12,l.length)})
                 </button>`:""}
        </div>

        <div style="margin-top:12px">
          <input
            type="search"
            id="srs-dict-search"
            class="admin-select"
            placeholder="${s(r("srs_search_ph"))}"
            value="${s(this.searchQuery)}"
          />
        </div>
      </div>

      ${l.length===0?`<div class="card"><p class="muted" style="margin:0">${s(r("srs_empty_cat"))}</p></div>`:`
        <div class="vocab-grid">
          ${l.map(u=>{const p=e.progressMap.get(u.id),m=e.favorites.has(u.id);return this.renderWordCard(u,p,m,t.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,t,a,d){const n=u=>q(P.prefs.lang,u);let l=`<span class="badge">${s(n("srs_badge_new"))}</span>`;t?.known||t&&t.stage>=3?l=`<span class="badge ok">${s(n("srs_badge_learned"))}${t.interval_days?` · ${t.interval_days} ${s(n("home_unit_days"))}`:""}</span>`:t&&t.stage>0&&(l=`<span class="badge warn">${s(n("srs_badge_stage"))} ${t.stage}/5${t.next_review?` · ${s(n("srs_badge_rev"))} ${t.next_review.slice(5)}`:""}</span>`);const r=_t(t)?`<span class="badge danger-badge">${s(n("srs_badge_hard"))}</span>`:"";return`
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

        <div class="ar vocab-ar">${s(te(e.ar_vocalized,d))}</div>
        ${e.transcription?`<div class="small muted">[${s(kt(e.transcription,P.prefs.lang))}]</div>`:""}
        <div class="vocab-ru">${s(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${s(St(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>${s(n("srs_root"))}: <b class="ar">${s(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>${s(n("srs_plural"))}: <b class="ar">${s(te(e.plural_ar,d))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,t,a){const d=m=>q(P.prefs.lang,m),n=Math.max(1,e.words.length),l=Math.max(0,e.words.length-a.learningCount-a.learnedCount),r=e.history.filter(m=>m.is_correct).length,u=e.history.length>0?Math.round(r/e.history.length*100):100,p=new Map(e.words.map(m=>[m.id,m]));return`
      <div class="grid" style="margin-top:0;margin-bottom:16px">
        <div class="card">
          <div class="small muted">${s(d("stat_mastered"))}</div>
          <div style="font-size:30px;font-weight:800;color:var(--ok)">${a.learnedCount}</div>
          <div class="small muted">${s(d("stat_of_avail").replace("{n}",String(e.words.length)))}</div>
        </div>
        <div class="card">
          <div class="small muted">${s(d("stat_interval"))}</div>
          <div style="font-size:30px;font-weight:800">${a.learningCount}</div>
          <div class="small muted">${s(d("stat_hard_fav").replace("{h}",String(a.difficultCount)).replace("{f}",String(a.favCount)))}</div>
        </div>
        <div class="card">
          <div class="small muted">${s(d("stat_accuracy"))}</div>
          <div style="font-size:30px;font-weight:800;color:var(--brand)">${u}%</div>
          <div class="small muted">${s(d("stat_streak_xp").replace("{s}",String(t.profile?.streak??0)).replace("{x}",String(t.profile?.xp??0)))}</div>
        </div>
      </div>

      <section class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 10px">${s(d("stat_memory_dist"))}</h3>
        <div class="list-stack" style="gap:10px">
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${s(d("stat_mem_long"))}</span>
              <b>${a.learnedCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(a.learnedCount/n*100)}%;background:var(--ok)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${s(d("stat_mem_short"))}</span>
              <b>${a.learningCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(a.learningCount/n*100)}%;background:var(--gold)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${s(d("stat_mem_new"))}</span>
              <b>${l}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(l/n*100)}%"></i></div>
          </div>
        </div>
      </section>

      <section class="card">
        <h3 style="margin:0 0 10px">${s(d("stat_history_title"))} (${e.history.length})</h3>
        ${e.history.length===0?`<p class="small muted" style="margin:0">${s(d("stat_history_empty"))}</p>`:`
          <div class="table-wrap">
            <table class="gram-table">
              <thead>
                <tr>
                  <th>${s(d("stat_col_word"))}</th>
                  <th>${s(d("stat_col_tr"))}</th>
                  <th>${s(d("stat_col_res"))}</th>
                  <th>${s(d("stat_col_stage"))}</th>
                  <th>${s(d("stat_col_date"))}</th>
                </tr>
              </thead>
              <tbody>
                ${e.history.map(m=>{const o=m.word_id?p.get(m.word_id):void 0,f=new Date(m.reviewed_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                      <tr>
                        <td class="ar" style="font-size:21px">${s(o?te(o.ar_vocalized,t.harakatMode):"—")}</td>
                        <td>${s(o?.ru||"—")}</td>
                        <td>${m.is_correct?`<span class="badge ok">${s(d("stat_res_ok"))}${m.rating===3?` · ${s(d("quiz_rate_easy"))}`:m.rating===1?` · ${s(d("quiz_rate_hard"))}`:""}</span>`:`<span class="badge danger-badge">${s(d("stat_res_err"))}</span>`}</td>
                        <td class="small muted">${m.stage_before??0} → <b>${m.stage_after??0}</b></td>
                        <td class="small muted">${s(f)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,t,a,d,n,l){e.querySelectorAll("[data-srs-sub]").forEach(p=>{p.addEventListener("click",()=>{this.subTab=p.dataset.srsSub||"dictionary",d()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",a.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,d()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,d()}),e.querySelectorAll("[data-pick-goal]").forEach(p=>{p.addEventListener("click",async()=>{if(!a.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",a.onRequireSignIn();return}const m=Number(p.dataset.pickGoal);try{await ri(m),this.choosingGoal=!1,this.flash=t.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${m} ${ni(m,["новое слово","новых слова","новых слов"])} в день!`,await n()}catch(o){this.flash=`Ошибка сохранения уровня: ${o.message}`,await n()}})});const r=()=>{const p=ct(t.words,t.progressMap,3,t.todayLog?.new_ids??[]);if(!p.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,a);return}Xe.openDailyNorm({log:{student_id:a.studentId||"",day:t.todayStr,goal:3,new_ids:p.map(m=>m.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile?.streak??0,onFinished:n})};e.querySelector("#srs-start-extra")?.addEventListener("click",r),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!a.studentId||!a.profile?.daily_goal){a.onRequireSignIn();return}try{let p=t.todayLog;if(!p){const m=a.profile.daily_goal,o=Qe(t.words,t.progressMap,t.todayStr,999).length,f=ct(t.words,t.progressMap,_s(m,o)),c=Qe(t.words,t.progressMap,t.todayStr,bs[m]);p=await oi(f.map(h=>h.id),c.map(h=>h.id))}Xe.openDailyNorm({log:p,extraMode:!1,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile.streak,onFinished:n,onStartExtra:Rt(t.words,t.progressMap)>p.new_ids.length?r:void 0})}catch(p){this.flash=`Не удалось запустить норму: ${p.message}`,await n()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const p=ws(t);p.length&&Xe.openWorkout({title:q(P.prefs.lang,"srs_train_badge"),targetWords:p,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!t.todayTraining,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-filter]").forEach(p=>{p.addEventListener("click",()=>{this.filter=p.dataset.dictFilter||"all",d()})});const u=e.querySelector("#srs-dict-search");u?.addEventListener("input",()=>{this.searchQuery=u.value;const p=u.selectionStart??this.searchQuery.length;d();const m=e.querySelector("#srs-dict-search");m&&(m.focus(),m.setSelectionRange(p,p))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const m=(this.filter==="favorites"?l.favWords:this.filter==="difficult"?l.difficultWords:this.filter==="learning"?l.learningWords:this.filter==="learned"?l.learnedWords:t.words).slice(0,12);m.length<2||Xe.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:m,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-say]").forEach(p=>{p.addEventListener("click",()=>{const m=t.words.find(o=>o.id===Number(p.dataset.dictSay));m&&Q.speakArabic(m.ar_vocalized,"m",m.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(p=>{p.addEventListener("click",async()=>{const m=Number(p.dataset.toggleFav),o=t.favorites.has(m),f=await es(a.studentId,m,o);f?t.favorites.add(m):t.favorites.delete(m),p.textContent=f?"★":"☆",p.classList.toggle("fav-active",f)})})}}async function Wn(i,e){let t={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},a=null,d=[],n={},l=null,r={};const u=async()=>{t=await Ci(e.studentId),n={};for(const[m,o]of Object.entries(t.writtenSubs))o.files?.length&&(n[m]=await pa(o.files))},p=()=>{if(a){const m=a;i.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${s(Be[m.type])}</span>
              <h3 style="margin:6px 0 0">${s(m.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,i.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{a=null,p()});const o=i.querySelector("#hw-runner-slot");o&&new Ne().mount(o,{exercises:d,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(f,c)=>{await zi(m.id,f,c),a=null,l=`✓ Домашнее задание «${m.title}» сдано (${f}%)! Начислено +25 XP за первое выполнение.`,await u(),p(),await e.onChanged()}});return}i.innerHTML=`
      ${l?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${s(l)}</b></div>`:""}

      <div class="srs-top-cards" style="margin-bottom:16px">
        <!-- Мои группы + Вход по коду приглашения -->
        <section class="card">
          <h3 style="margin:0 0 8px">${s(q(P.prefs.lang,"hw_group_title"))}</h3>
          ${t.groups.length===0?`<p class="small muted" style="margin:0 0 12px">
                   ${s(q(P.prefs.lang,"hw_group_solo_desc"))}
                 </p>`:`
                <div class="list-stack" style="margin-bottom:12px">
                  ${t.groups.map(m=>`
                    <div class="admin-item-row" style="padding:10px 12px">
                      <div>
                        <b>${s(m.name)}</b>
                        <div class="small muted">${s(ut(m.section))}</div>
                      </div>
                      <button type="button" class="btn outline sm" data-leave-group="${m.id}" data-group-name="${s(m.name)}">Выйти</button>
                    </div>
                  `).join("")}
                </div>
                <p class="small muted" style="margin:0 0 8px">Присоединиться к ещё одной группе:</p>
              `}
          <form id="join-group-form" class="row">
            <input
              name="code"
              placeholder="${s(q(P.prefs.lang,"hw_group_code_ph"))}"
              maxlength="12"
              class="admin-select"
              style="width:170px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">${s(q(P.prefs.lang,"hw_group_join"))}</button>
          </form>
        </section>

        ${t.groups.length===0&&t.assignments.length===0?"":`<!-- Сводка по домашним заданиям -->
        <section class="card">
          <h3 style="margin:0 0 8px">📝 Мои домашние задания (${t.assignments.length})</h3>
          ${t.assignments.length===0?`<p class="small muted" style="margin:0">
                   Преподаватель пока не назначил новых домашних заданий вашей группе.
                 </p>`:`
                <p class="small muted" style="margin:0">
                  За каждое сданное домашнее задание начисляется <b>+25 очков опыта (XP)</b>. В письменных заданиях можно прикрепить фото своей тетради (JPEG, PNG, WebP или PDF).
                </p>
              `}
        </section>`}
      </div>

      ${t.assignments.length>0?`
        <section class="card" style="margin-bottom:16px">
          <h3 style="margin:0 0 12px">Список заданий группы</h3>
          <div class="list-stack">
            ${t.assignments.map(m=>{const o=t.groups.find(c=>c.id===m.group_id)?.name||"Группа";if(m.type==="written"){const c=t.writtenSubs[m.id],h=n[m.id]??[],v=t.refs[m.id],w=c?c.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':c.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${s(o)}</span>
                          <span class="badge">${s(Be[m.type])}</span>
                          ${m.due_date?`<span class="small muted">Срок: <b>${s(m.due_date)}</b></span>`:""}
                        </div>
                        ${w}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${s(m.title)}</h4>
                      ${m.instructions?`<p class="small muted" style="margin:0 0 10px">${s(m.instructions)}</p>`:""}

                      ${c?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>Комментарий преподавателя:</b> ${s(c.teacher_comment)}
                             </div>`:""}

                      ${c&&v?`<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>🔑 Эталон для самопроверки:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${s(v)}</div>
                             </div>`:""}

                      ${h.length?`<div class="small muted" style="margin-bottom:6px">Ваши загруженные фото тетради (${h.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${h.map(y=>y.name.toLowerCase().endsWith(".pdf")?`<a href="${s(y.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${s(y.name)}</a>`:`<a href="${s(y.url)}" target="_blank" rel="noopener">
                                          <img src="${s(y.url)}" alt="${s(y.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
                                        </a>`).join("")}
                             </div>`:""}

                      ${r[m.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>${s(r[m.id])}</b>
                             </div>`:""}

                      <details ${!c||c.status==="redo"?"open":""}>
                        <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                          ${c?"Обновить ответ или прикрепить новые фото тетради":"✍️ Сдать письменную работу / фото тетради (+25 XP)"}
                        </summary>
                        <form class="form-submit-written" data-asg-id="${m.id}" style="margin-top:10px">
                          <div class="field">
                            <label class="small">Письменный ответ или комментарий к работе</label>
                            <textarea
                              name="note"
                              rows="2"
                              class="admin-textarea"
                              placeholder="Можете написать арабский текст или комментарий к фото тетради..."
                            >${s(c?.note||"")}</textarea>
                          </div>
                          <div class="field">
                            <label class="small">Фото тетради или PDF (до 10 файлов, до 10 МБ)</label>
                            <input type="file" name="files" accept="image/jpeg,image/png,image/webp,application/pdf" multiple />
                          </div>
                          <button type="submit" class="btn sm">Отправить работу преподавателю</button>
                        </form>
                      </details>
                    </div>
                  `}const f=t.quizSubs[m.id];return`
                  <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                    <div class="row" style="justify-content:space-between;margin-bottom:6px">
                      <div class="row" style="gap:6px">
                        <span class="badge">${s(o)}</span>
                        <span class="badge">${s(Be[m.type])}</span>
                        ${m.due_date?`<span class="small muted">Срок: <b>${s(m.due_date)}</b></span>`:""}
                      </div>
                      ${f?`<span class="badge ok">✓ Сдано: ${f.score}%</span>`:`<span class="badge">Вопросов: ${m.question_count}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${s(m.title)}</h4>
                    ${m.instructions?`<p class="small muted" style="margin:0 0 10px">${s(m.instructions)}</p>`:""}
                    ${f?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${s(f.teacher_comment)}
                           </div>`:""}
                    ${r[m.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>${s(r[m.id])}</b>
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${m.id}">
                      ${f?"Пройти повторно для улучшения балла":"▶ Начать выполнение (+25 XP)"}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,i.querySelectorAll("[data-leave-group]").forEach(m=>{m.addEventListener("click",async()=>{const o=m.dataset.leaveGroup||"",f=m.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${f}»?`)&&(await Ri(o),l=`Вы покинули группу «${f}».`,await u(),p(),await e.onChanged())})}),i.querySelectorAll("[data-start-hw-quiz]").forEach(m=>{m.addEventListener("click",async()=>{const o=m.dataset.startHwQuiz||"",f=t.assignments.find(c=>c.id===o);if(f){m.setAttribute("disabled","true"),m.textContent="Загрузка заданий…";try{delete r[o];const c=await Ni(o);if(!c.length){r[o]="В выбранном уроке пока нет опубликованных тестовых упражнений.",p();return}a=f,d=c,p()}catch(c){r[o]=`Ошибка загрузки задания: ${c.message}`,p()}}})}),i.querySelectorAll(".form-submit-written").forEach(m=>{m.addEventListener("submit",async o=>{o.preventDefault();const f=m.dataset.asgId||"",c=m.querySelector('textarea[name="note"]'),h=m.querySelector('input[type="file"]'),v=m.querySelector('button[type="submit"]'),w=(c?.value||"").trim(),y=h?.files,L=t.writtenSubs[f]?.files??[];if(!w&&(!y||y.length===0)&&L.length===0){r[f]="Напишите ответ или прикрепите хотя бы одно фото тетради.",p();return}v&&(v.disabled=!0,v.textContent="Загрузка файлов в защищённое хранилище…");try{let S=[...L];if(y&&y.length>0){const b=await Pi(e.studentId,f,y);S=[...L,...b].slice(-10)}await Oi({assignmentId:f,note:w,files:S}),r[f]="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await u(),p(),await e.onChanged()}catch(S){r[f]=`Не удалось отправить работу: ${S.message}`,p()}})})};await u(),p()}const Un={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function Vn(i,e){const t=e.profile,a=e.overview,d=Zt(t?.tz||"Europe/Moscow"),n=`cabinet_snap:${e.userId}`;let l={lp:[],wp:[],att:[],xp:[],day:null};if(ie())try{const[z,F,K,A,W]=await Promise.all([x.from("lesson_progress").select("*").eq("student_id",e.userId),x.from("word_progress").select("*").eq("student_id",e.userId),x.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),x.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),x.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",d).maybeSingle()]);l={lp:z.data??[],wp:F.data??[],att:K.data??[],xp:A.data??[],day:W.data??null},it(n,l)}catch{l=await we(n)??l}else l=await we(n)??l;const r={data:l.lp},u={data:l.wp},p={data:l.att},m={data:l.xp};l.day;const o=Xt(),f=r.data??[],c=(a?.lessons??[]).filter(z=>z.status==="published"),h=new Set(c.map(z=>z.id)),v=new Set,w=new Set;for(const[z,F]of Object.entries(o)){const K=Number(z);h.has(K)&&(F.best_score>=he&&v.add(K),F.golden&&w.add(K))}for(const z of f)h.has(z.lesson_id)&&((z.best_score>=he||z.completed_at)&&v.add(z.lesson_id),z.golden&&w.add(z.lesson_id));const y=Math.max(1,c.length),L=Math.min(100,Math.round(v.size/y*100)),S=u.data??[],b=S.filter(z=>tt(z)).length,$=S.filter(z=>z.stage>0&&z.stage<3&&!z.known).length,R=p.data??[],T=R.filter(z=>z.passed&&z.exams?.scope!=="placement").length,M=m.data??[],C=M.filter(z=>z.day===d).reduce((z,F)=>z+F.amount,0),D=a?.levels.find(z=>z.id===t?.current_level_id)||a?.levels.find(z=>z.number===1)||a?.levels.find(z=>z.number===0)||null,O=a?.modules.find(z=>z.id===t?.current_module_id)||a?.modules.find(z=>z.level_id===D?.id)||null,N=P.prefs.lang,_=z=>q(N,z),k=z=>z==="norm"?_("src_norm"):z==="training"?_("src_training"):z==="lesson_check"?_("src_lesson"):z==="skill"?_("src_skill"):z==="exam"?_("src_exam"):z==="hw"?_("src_hw"):Un[z]||z,E=[{title:_("ach_1_t"),sub:_("ach_1_s"),unlocked:v.size>=1},{title:_("ach_2_t"),sub:_("ach_2_s"),unlocked:w.size>=1},{title:_("ach_3_t"),sub:_("ach_3_s"),unlocked:(t?.streak??0)>=3},{title:_("ach_4_t"),sub:_("ach_4_s"),unlocked:b>=25},{title:_("ach_5_t"),sub:_("ach_5_s"),unlocked:T>=1},{title:_("ach_6_t"),sub:_("ach_6_s"),unlocked:v.size>=12}],I=t?.role==="teacher"||t?.role==="admin",V=t?.role==="admin",re=V?_("role_admin"):t?.role==="teacher"?_("role_teacher"):_("role_student");i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${s(e.flash)}</div>`:""}

    <!-- Шапка профиля -->
    <section class="card" style="margin-bottom:16px">
      <div>
        <div class="row" style="gap:8px">
          <span class="badge ok">${s(t?.study_mode==="group"?_("prof_mode_group"):_("prof_mode_solo"))}</span>
          <span class="badge">${s(re)}</span>
        </div>
        <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${s(t?.full_name||e.userEmail)}</h1>
        <p class="small muted" style="margin:0">${s(e.userEmail)}</p>
        <p class="small muted" style="margin:4px 0 0">
          ${s(_("home_cur_level"))}: <b style="color:var(--ink)">${s(D?.title||"L1")}</b>
          ${O?` · ${s(_("study_module_word"))}: <b style="color:var(--ink)">${s(O.title)}</b>`:""}
        </p>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>${s(_("prof_total_prog"))}</span>
          <b>${v.size} / ${c.length} (${L}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${L}%"></div></div>
      </div>
    </section>

    ${I?`
      <!-- Ролевая панель управления (отображается ТОЛЬКО преподавателю и администратору — п. 5 ТЗ) -->
      <section class="card" style="margin-bottom:16px;border-color:var(--brand)">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div>
            <span class="badge ok">${s(_("prof_staff_badge"))}</span>
            <h3 style="margin:8px 0 4px">${s(_(V?"prof_staff_title_admin":"home_btn_teacher"))}</h3>
            <p class="small muted" style="margin:0">
              ${s(_(V?"prof_staff_desc_admin":"prof_staff_desc_teacher"))}
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${ha} <span>${s(_("home_btn_teacher"))}</span>
            </button>
            ${V?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${fa} <span>${s(_("home_btn_admin"))}</span>
                   </button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Статистика обучения -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">${s(_("home_lessons_passed"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${v.size}</div>
        <div class="small muted">${s(_("prof_golden_lessons"))}: <b>${w.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${s(_("prof_vocab_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--ok);margin:4px 0">${b}</div>
        <div class="small muted">${s(_("prof_vocab_sub"))}: <b>${$}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${s(_("prof_exams_title"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${T}</div>
        <div class="small muted">${s(_("prof_exams_sub"))}: <b>${R.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${s(_("prof_activity_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${t?.streak??0} ${s(_("home_unit_days"))}</div>
        <div class="small muted">${s(_("prof_activity_sub").replace("{x}",String(t?.xp??0)).replace("{t}",String(C)))}</div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">${s(_("prof_achievements"))}</h3>
        <span class="badge ok">${s(_("prof_opened_of"))}: ${E.filter(z=>z.unlocked).length} / ${E.length}</span>
      </div>
      <div class="ach-grid">
        ${E.map(z=>`
          <div class="ach-chip ${z.unlocked?"unlocked":""}">
            <div class="ach-dot">${z.unlocked?"✓":"•"}</div>
            <div>
              <div class="ach-title">${s(z.title)}</div>
              <div class="small muted">${s(z.sub)}</div>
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
          <span style="font-size:18px;font-weight:800">${s(_("prof_history_title"))}</span>
          <span class="badge">${M.length} ▾</span>
        </summary>
        <div style="margin-top:12px">
          ${M.length===0&&R.length===0?`<p class="small muted" style="margin:0">${s(_("prof_history_empty"))}</p>`:`
            <div class="list-stack" id="cab-history-list">
              ${M.map((z,F)=>{const K=new Date(z.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                    <div class="admin-item-row" ${F>=5?'data-hist-extra="1" style="display:none;padding:10px 12px"':'style="padding:10px 12px"'}>
                      <div>
                        <b>${s(k(z.source))}</b>
                        <div class="small muted">${s(K)}</div>
                      </div>
                      <span class="badge ok">+${z.amount} XP</span>
                    </div>
                  `}).join("")}
            </div>
            ${M.length>5?`<button type="button" class="btn outline sm" id="cab-history-more" style="margin-top:10px;width:100%">Показать все (${M.length})</button>`:""}
          `}
        </div>
      </details>
    </section>
  `,i.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),i.querySelector("#cab-history-more")?.addEventListener("click",z=>{i.querySelectorAll('[data-hist-extra="1"]').forEach(F=>{F.style.display=""}),z.currentTarget.remove()});const Y=i.querySelector("#student-groups-hw-slot");Y&&await Wn(Y,{studentId:e.userId,harakatMode:t?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}function de(i){const e=[...i];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function js(i){return(i||"").trim().split(/\s+/).map(e=>e.replace(/^[.,!?:;،؛؟«»"()[\]…–—-]+|[.,!?:;،؛؟«»"()[\]…–—-]+$/g,"").trim()).filter(e=>e.length>0&&/[\u0600-\u06FF]/.test(e))}function Fs(i,e,t,a=3){const d=t==="ru"?i.ru.trim().toLowerCase():Se(i.ar_vocalized),n=new Set([d]),l=[];for(const r of de(e)){const u=(t==="ru"?r.ru:r.ar_vocalized).trim();if(!u)continue;const p=t==="ru"?u.toLowerCase():Se(u);if(!(!p||n.has(p))&&(n.add(p),l.push(u),l.length>=a))break}return l}function Gn(i,e,t=3){const a=i.ru.trim().toLowerCase(),d=new Set([a]),n=[];for(const l of de(e)){const r=(l.ru||"").trim();if(!r)continue;const u=r.toLowerCase();if(!d.has(u)&&(d.add(u),n.push(r),n.length>=t))break}return n}function Ds(i,e){const t=b=>q(e,b),a=i.lesson.id,d=i.lesson.lesson_type==="alphabet"||i.lines.length<2,n=d?10:12,l=i.words.filter(b=>b.ar_vocalized?.trim()&&b.ru?.trim()),r=i.lines.filter(b=>b.ar_vocalized?.trim()&&b.ru?.trim()),u=i.exercises.filter(b=>b.type!=="pronunciation_repeat"&&b.type!=="listening_comprehension");let p=-1e3;const m=()=>--p,o=[],f=new Set,c=new Set,h=new Set,v=new Set,w=b=>{const $=Fs(b,l,"ru",3);return $.length<2?null:(f.add(b.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"listening",type:"listen_pick",prompt_ru:t("fc_listen_word"),prompt_ar:b.ar_vocalized,audio_url:b.audio_url,payload:{tts_text:b.ar_vocalized,options:[b.ru.trim(),...$],correct:0},explanation:`${b.ar_vocalized} — ${b.ru.trim()}`,difficulty:1,is_exam_pool:!1,status:"published",sort:0})},y=b=>{const $=Fs(b,l,"ar_vocalized",3);return $.length<2?null:(c.add(b.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"grammar_vocab",type:"ru2ar",prompt_ru:t("fc_ru2ar_word").replace("{meaning}",b.ru.trim()),prompt_ar:null,audio_url:null,payload:{options:[b.ar_vocalized.trim(),...$],correct:0},explanation:`${b.ar_vocalized} — ${b.ru.trim()}`,difficulty:1,is_exam_pool:!1,status:"published",sort:0})},L=b=>{const $=js(b.ar_vocalized);return $.length<3||$.length>8?null:(h.add(b.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"writing",type:"build_sentence",prompt_ru:t("fc_build_phrase").replace("{meaning}",b.ru.trim()),prompt_ar:null,audio_url:null,payload:{target_tokens:$,distractors:[]},explanation:`${b.ar_vocalized} — ${b.ru.trim()}`,difficulty:2,is_exam_pool:!1,status:"published",sort:0})},S=b=>{const $=Gn(b,r,3);return $.length<2?null:(h.add(b.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"listening",type:"listen_pick",prompt_ru:t("fc_listen_phrase"),prompt_ar:b.ar_vocalized,audio_url:b.audio_url,payload:{tts_text:b.ar_vocalized,options:[b.ru.trim(),...$],correct:0},explanation:`${b.ar_vocalized} — ${b.ru.trim()}`,difficulty:2,is_exam_pool:!1,status:"published",sort:0})};if(d){for(const $ of de(l)){if(f.size>=2)break;const R=w($);R&&o.push(R)}const b=de(l).filter($=>!f.has($.id));for(const $ of[...b,...de(l)]){if(c.size>=2)break;if(c.has($.id))continue;const R=y($);R&&o.push(R)}for(const $ of de(u)){if(o.length>=n)break;v.add($.id),o.push($)}}else{const b=[...de(l.filter(N=>!!N.audio_url)),...de(l.filter(N=>!N.audio_url))];for(const N of b){if(f.size>=3)break;if(f.has(N.id))continue;const _=w(N);_&&o.push(_)}const $=[...de(l.filter(N=>!f.has(N.id))),...de(l.filter(N=>f.has(N.id)))];for(const N of $){if(c.size>=3)break;if(c.has(N.id))continue;const _=y(N);_&&o.push(_)}let R=0;const T=de(r.filter(N=>{const _=js(N.ar_vocalized).length;return _>=3&&_<=8}));for(const N of T){if(R>=2)break;const _=L(N);_&&(o.push(_),R++)}const M=[...de(r.filter(N=>!h.has(N.id)&&!!N.audio_url)),...de(r.filter(N=>!h.has(N.id)&&!N.audio_url)),...de(r.filter(N=>h.has(N.id)))];for(const N of M){const _=S(N);if(_){o.push(_);break}}const C=new Set(["grammar_choice","reading_comprehension","dialog_comprehension","fill_blank","translate_sentence","matching"]),D=[...de(u.filter(N=>C.has(N.type))),...de(u.filter(N=>!C.has(N.type)))];let O=0;for(const N of D){if(O>=3||o.length>=n)break;v.add(N.id),o.push(N),O++}}for(const b of de(u)){if(o.length>=n)break;v.has(b.id)||(v.add(b.id),o.push(b))}for(const b of de(l)){if(o.length>=n)break;if(!f.has(b.id)){const $=w(b);$&&o.push($)}if(o.length>=n)break;if(!c.has(b.id)){const $=y(b);$&&o.push($)}}for(const b of de(r)){if(o.length>=n)break;if(h.has(b.id))continue;const $=S(b);$&&o.push($)}return de(o)}function pe(i,e){let t=q(document.documentElement.lang,i);if(e)for(const[a,d]of Object.entries(e))t=t.replace(`{${a}}`,d);return t}class Kn{selectedIndex=0;selectedForm="isolated";mount(e,t){const a=t.letters??[],d=t.harakat??[],n=t.audio_map??{};if(!a.length){e.innerHTML=`<p class="muted">${s(pe("alpha_empty"))}</p>`;return}const l=()=>{const r=a[this.selectedIndex]||a[0],u=[["isolated",pe("alpha_form_isolated")],["initial",pe("alpha_form_initial")],["medial",pe("alpha_form_medial")],["final",pe("alpha_form_final")]],p=r.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${a.map((o,f)=>`
            <button type="button" class="alpha-tab ${f===this.selectedIndex?"active":""}" data-letter-idx="${f}">
              <span class="ar alpha-tab-char">${s(o.char)}</span>
              <span>${s(o.name_ru)}</span>
            </button>
          `).join("")}
        </div>

        <div class="card alpha-spotlight">
          <div class="alpha-main">
            <div class="alpha-glyph-box">
              <div class="ar alpha-big-glyph">${s(r.char)}</div>
              <button type="button" class="btn outline sm" data-speak="${s(r.name_ar)}">
                ${oe} <span>${s(r.name_ru)} (${s(r.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${r.connects_left?"ok":"warn"}">
                  ${s(r.connects_left?pe("alpha_connects_both"):pe("alpha_no_connect_left"))}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">${s(pe("alpha_sound_prefix"))}: ${s(r.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${s(r.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">${s(pe("alpha_positions_title"))}</div>
              <div class="forms-grid">
                ${u.map(([o,f])=>`
                  <button type="button" class="form-box ${this.selectedForm===o?"active":""}" data-form-key="${o}">
                    <span class="ar form-glyph">${s(r.forms[o])}</span>
                    <span class="small muted">${s(f)}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">${s(pe("alpha_syllables_title"))}</div>
              <div class="row">
                ${r.syllables.map(o=>`
                  <button type="button" class="syllable-btn" data-speak="${s(o)}">
                    <span class="ar">${s(o)}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top:14px">
          <div class="row" style="justify-content:space-between;margin-bottom:10px">
            <div>
              <h3 style="margin:0">${s(pe("alpha_tracing_title"))}</h3>
              <p class="small muted" style="margin:2px 0 0">${s(pe("alpha_tracing_hint",{g:p}))}</p>
            </div>
            <div class="row">
              <button type="button" class="btn outline sm" id="canvas-clear">${s(pe("alpha_clear_sheet"))}</button>
            </div>
          </div>
          <div class="canvas-wrap">
            <canvas id="trace-canvas" width="640" height="220"></canvas>
          </div>
        </div>

        ${d.length?`
          <h3 style="margin:22px 0 10px">${s(pe("alpha_harakat_title"))}</h3>
          <div class="grid" style="margin-top:0">
            ${d.map(o=>`
              <div class="card">
                <div class="row" style="justify-content:space-between">
                  <b>${s(o.name)}</b>
                  <button type="button" class="syllable-btn sm" data-speak="${s(o.sample)}">
                    <span class="ar">${s(o.sample)}</span>
                  </button>
                </div>
                <p class="small muted" style="margin:8px 0 0">${s(o.desc)}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      `,e.querySelectorAll("[data-letter-idx]").forEach(o=>{o.addEventListener("click",()=>{this.selectedIndex=Number(o.dataset.letterIdx||0),this.selectedForm="isolated",l()})}),e.querySelectorAll("[data-form-key]").forEach(o=>{o.addEventListener("click",()=>{this.selectedForm=o.dataset.formKey||"isolated",l()})}),e.querySelectorAll("[data-speak]").forEach(o=>{o.addEventListener("click",()=>{const f=o.dataset.speak||"";Q.speakArabic(f,"m",n[f]||null)})});const m=e.querySelector("#trace-canvas");m&&(this.initTracingCanvas(m,p),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(m,p)}))};l()}initTracingCanvas(e,t){const a=e.getContext("2d");if(!a)return;const d=e.width,n=e.height;a.clearRect(0,0,d,n),a.save(),a.strokeStyle="rgba(15, 110, 86, 0.25)",a.setLineDash([8,6]),a.lineWidth=2,a.beginPath(),a.moveTo(32,n*.68),a.lineTo(d-32,n*.68),a.stroke(),a.setLineDash([]),a.fillStyle="rgba(15, 110, 86, 0.55)",a.font="600 13px Manrope, sans-serif",a.textAlign="right",a.fillText(pe("alpha_rtl_arrow"),d-36,26),a.fillStyle="rgba(15, 110, 86, 0.16)",a.font='700 126px "Noto Naskh Arabic", "Amiri", serif',a.textAlign="center",a.textBaseline="alphabetic",a.direction="rtl",a.fillText(t,d/2,n*.68),a.restore();let l=!1;const r=p=>{const m=e.getBoundingClientRect();return{x:(p.clientX-m.left)*e.width/m.width,y:(p.clientY-m.top)*e.height/m.height}};e.onpointerdown=p=>{l=!0,e.setPointerCapture(p.pointerId);const m=r(p);a.strokeStyle="#0f6e56",a.lineWidth=7,a.lineCap="round",a.lineJoin="round",a.beginPath(),a.moveTo(m.x,m.y)},e.onpointermove=p=>{if(!l)return;const m=r(p);a.lineTo(m.x,m.y),a.stroke()};const u=()=>{l=!1};e.onpointerup=u,e.onpointercancel=u}}class Qn{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;cardDirection="ar2tr";exercisesSubMode="regular";playingSectionId=null;activeLineId=null;mount(e,t){this.harakat=t.initialHarakat,this.tab="main",this.rootFilter=null,this.exercisesSubMode="regular";const{bundle:a}=t,d=a.lesson.lesson_type==="alphabet",n=a.sections.some(f=>f.kind==="dialog"),l=a.sections.some(f=>f.kind==="text")||a.lesson.lesson_type==="reading",r=P.prefs.lang,u=f=>q(r,f),p=u(d?"les_tab_alphabet":l&&!n?"les_tab_reading":l&&n?"les_tab_dialog_text":"les_tab_dialog"),m=new Map(t.characters.map(f=>[f.id,f])),o=()=>{Q.stop(),Ee(),this.playingSectionId=null,this.activeLineId=null;const f=[["main",p],["vocabulary",`${u("les_tab_vocab")} (${a.words.length})`],...a.words.length>0?[["cards",u("les_tab_cards")]]:[],["grammar",u("les_tab_grammar")],["exercises",`${u("les_tab_exercises")} (${a.exercises.length})`],["final_check",u("les_tab_final")]];e.innerHTML=`
        <div class="lesson-topbar">
          <button type="button" class="btn outline sm" id="lesson-back">${s(u("les_back"))}</button>
          <div class="row">
            <div class="seg-group" role="group">
              ${[["full",u("les_harakat_full")],["endings",u("les_harakat_endings")],["plain",u("les_harakat_plain")]].map(([h,v])=>`<button type="button" class="seg-btn ${this.harakat===h?"active":""}" data-harakat="${h}">${s(v)}</button>`).join("")}
            </div>
            <button type="button" class="seg-btn ${this.showTranslation?"active":""}" id="toggle-tr">
              ${s(this.showTranslation?u("les_tr_on"):u("les_tr_off"))}
            </button>
          </div>
        </div>

        <section class="card lesson-banner">
          <div class="row" style="justify-content:space-between">
            <span class="badge ok">${s(u(d?"les_tab_alphabet":l&&!n?"les_tab_reading":"les_main_course"))} · ~${a.lesson.estimated_min} ${s(u("study_min"))}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${s(a.lesson.title)}</h1>
          ${a.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${s(te(a.lesson.title_ar,this.harakat))}</div>`:""}
          ${a.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${s(a.lesson.summary)}</p>`:""}
        </section>

        ${a.sources.length?this.renderIslamicSources(a.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${f.map(([h,v])=>`<button type="button" class="ltab ${this.tab===h?"active":""}" data-ltab="${h}">${v}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{Q.stop(),Ee(),t.onBack()}),e.querySelectorAll("[data-harakat]").forEach(h=>{h.addEventListener("click",()=>{this.harakat=h.dataset.harakat||"full",o()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,o()}),e.querySelectorAll("[data-ltab]").forEach(h=>{h.addEventListener("click",()=>{this.tab=h.dataset.ltab||"main",o()})}),e.querySelectorAll("[data-speak-source]").forEach(h=>{h.addEventListener("click",()=>{const v=h.dataset.speakSource||"",w=h.dataset.sourceAudio||null,y=h.dataset.sourceType==="quran";Q.speakArabic(v,"m",w,!y)})});const c=e.querySelector("#lesson-tab-body");if(c)if(this.tab==="main")if(d){const h=a.sections.find(v=>v.kind==="alphabet");new Kn().mount(c,h?.config||{})}else this.renderDialogs(c,a,m);else if(this.tab==="vocabulary")this.renderVocabulary(c,a,t.studentId,t);else if(this.tab==="cards")new _a().mount(c,{words:a.words,harakatMode:this.harakat,studentId:t.studentId,rewardScope:"lesson",lessonId:a.lesson.id,initialDirection:this.cardDirection,onDirectionChange:h=>{this.cardDirection=h},onProfileUpdated:t.onProgressUpdated});else if(this.tab==="grammar")this.renderGrammar(c,a);else if(this.tab==="exercises"){const h=a.exercises.filter(w=>w.type!=="listening_comprehension"),v=a.exercises.filter(w=>w.type==="listening_comprehension");v.length===0?new Ne().mount(c,{exercises:h,harakatMode:this.harakat,finalCheckMode:!1}):this.renderExercisesWithListening(c,h,v,t)}else this.tab==="final_check"&&this.renderFinalCheck(c,t)};o()}renderIslamicSources(e){return e.map(t=>{let a=t.title;const d=P.prefs.lang;if(t.source_type==="quran"&&t.surah_name_ru&&t.ayah_from){const n=t.ayah_to&&t.ayah_to!==t.ayah_from?`${t.ayah_from}–${t.ayah_to}`:`${t.ayah_from}`;a=q(d,"les_quran_cite").replace("{num}",String(t.surah_number??"")).replace("{name}",t.surah_name_ru).replace("{ayah}",n)}else if(t.source_type==="hadith"&&t.collection_name){const n=t.authenticity_grade==="sahih"?q(d,"les_hadith_sahih"):t.authenticity_grade||"";a=q(d,"les_hadith_cite").replace("{col}",t.collection_name).replace("{num}",t.hadith_number?`, № ${t.hadith_number}`:"").replace("{grade}",n)}return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">${s(q(P.prefs.lang,"les_source_verified"))}</span>
                ${t.source_type==="quran"?`<span class="badge">${s(q(P.prefs.lang,"les_reciter_husary"))}</span>`:""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${s(t.ar_text)}"
                data-source-audio="${s(t.audio_url||"")}"
                data-source-type="${s(t.source_type)}"
              >
                ${oe} <span>${s(q(P.prefs.lang,"les_listen"))}</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${s(te(t.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${s(t.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${s(a)}</div>
          </aside>
        `}).join("")}renderDialogs(e,t,a){const d=t.sections.filter(p=>p.kind==="dialog"||p.kind==="text"),n=t.lesson.lesson_type==="reading",l=d.length>0?d.map(p=>({id:p.id,kind:p.kind==="text"||n?"text":"dialog",title:p.title,titleAr:p.title_ar,lines:t.lines.filter(m=>m.section_id===p.id)})):[{id:0,kind:n?"text":"dialog",title:n?"Текст для чтения":"Диалог урока",titleAr:null,lines:t.lines}],r=l.every(p=>p.kind==="text"),u=()=>{const p=P.prefs.lang,m=o=>q(p,o);e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${s(m(r?"les_reading_hint":"les_dialog_hint"))}
        </p>
        ${l.map(o=>o.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${s(o.title)}</h3>
                      ${o.titleAr?`<div class="ar small muted">${s(te(o.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">${s(m("les_tr_paragraph"))}</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">${s(m("les_tr_sentences"))}</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===o.id?"gold":""}" data-play-scene="${o.id}">
                        ${this.playingSectionId===o.id?`${vt} <span>${s(m("les_stop"))}</span>`:`${bt} <span>${s(m("les_play_all_text"))}</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${o.lines.map((f,c)=>`
                            <div class="reading-sentence-row ${this.activeLineId===f.id?"speaking":""}" data-line-id="${f.id}">
                              <div class="reading-sentence-num">${c+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${s(te(f.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${s(f.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${o.lines.map(f=>`<span class="reading-sentence ${this.activeLineId===f.id?"speaking":""}" data-line-id="${f.id}" title="Нажмите, чтобы прослушать это предложение">${s(te(f.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>${s(m("les_tr_divider"))}</span></div>
                        <div class="reading-tr-prose">
                          ${o.lines.map(f=>`<span class="reading-tr-sentence ${this.activeLineId===f.id?"speaking":""}" data-line-id="${f.id}">${s(f.ru)}</span>`).join(" ")}
                        </div>
                      `:""}
                    </div>
                  `}
                </article>
              `:`
              <div class="card" style="margin-bottom:16px">
                <div class="row" style="justify-content:space-between;margin-bottom:14px">
                  <div>
                    <h3 style="margin:0">${s(o.title)}</h3>
                    ${o.titleAr?`<div class="ar small muted">${s(te(o.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===o.id?"gold":""}" data-play-scene="${o.id}">
                    ${this.playingSectionId===o.id?`${vt} <span>${s(m("les_stop"))}</span>`:`${bt} <span>${s(m("les_play_all_dialog"))}</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${o.lines.map(f=>{const c=f.character_id?a.get(f.character_id):void 0,h=c?.name_ru||"",v=f.speaker_name_ar||c?.name_ar||"",w=this.activeLineId===f.id;return`
                        <div class="dlg-line slot-${f.speaker_slot} ${w?"speaking":""}" data-line-id="${f.id}">
                          <div class="dlg-avatar slot-${f.speaker_slot}">
                            <span class="ar">${s((v||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${s(h)}</span>
                              ${v?`<span class="ar small muted">${s(te(v,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${s(te(f.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${s(f.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(o=>{o.addEventListener("click",()=>{this.readingTrMode=o.dataset.trMode||"paragraph",u()})}),e.querySelectorAll("[data-line-id]").forEach(o=>{o.addEventListener("click",()=>{const f=Number(o.dataset.lineId),c=t.lines.find(h=>h.id===f);c&&(this.playingSectionId=null,this.activeLineId=c.id,u(),Q.speakArabic(c.ar_vocalized,c.voice,c.audio_url).then(()=>{this.activeLineId===c.id&&(this.activeLineId=null,u())}))})}),e.querySelectorAll("[data-play-scene]").forEach(o=>{o.addEventListener("click",()=>{const f=Number(o.dataset.playScene);if(this.playingSectionId===f){Q.stop(),this.playingSectionId=null,this.activeLineId=null,u();return}const c=l.find(h=>h.id===f);c&&(this.playingSectionId=f,Q.playDialogSequence(c.lines,h=>{this.activeLineId=h,h===null&&(this.playingSectionId=null),u()}))})})};u()}renderVocabulary(e,t,a,d){const n=[...new Set(t.words.map(o=>o.root).filter(o=>!!o))],l=this.rootFilter?t.words.filter(o=>o.root===this.rootFilter):t.words,r=et(),u=d?.practicedWordIds??new Set,p=t.words.filter(o=>u.has(o.id)).length,m=o=>q(P.prefs.lang,o);e.innerHTML=`
      ${t.words.length>0&&d?.onPracticeLessonWords?`
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <b>${s(m("les_vocab_practice_title"))}</b>
            <div class="small muted"><b>${p}</b> / <b>${t.words.length}</b> (≥ 70%)</div>
          </div>
          <button type="button" class="btn sm" id="lesson-practice-words">${s(m("les_vocab_practice_btn"))}</button>
        </div>
      `:""}
      ${n.length?`
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">${s(m("les_roots_nav"))}</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter===null?"active":""}" data-root="">${s(m("srs_filter_all"))} (${t.words.length})</button>
            ${n.map(o=>`<button type="button" class="seg-btn ${this.rootFilter===o?"active":""}" data-root="${s(o)}"><span class="ar">${s(o)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${l.map(o=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${o.part_of_speech?`<span class="badge">${s(St(o.part_of_speech))}</span>`:""}
                ${o.gender?`<span class="badge">${s(q(P.prefs.lang,o.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
                ${u.has(o.id)?`<span class="badge ok">${s(m("les_in_practice"))}</span>`:""}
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

            <div class="ar vocab-ar">${s(te(o.ar_vocalized,this.harakat))}</div>
            ${o.transcription?`<div class="small muted">[${s(kt(o.transcription,P.prefs.lang))}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${s(o.ru)}</div>`:""}

            <div class="vocab-meta">
              ${o.plural_ar?`<div><span class="muted">${s(m("srs_plural"))}:</span> <span class="ar" style="font-size:18px">${s(te(o.plural_ar,this.harakat))}</span></div>`:""}
              ${o.root?`<div><span class="muted">${s(m("srs_root"))}:</span> <button type="button" class="link-chip ar" data-root="${s(o.root)}">${s(o.root)}</button></div>`:""}
            </div>

            ${o.grammar_notes?`<p class="small muted" style="margin:8px 0 0" dir="ltr">${this.renderMixedArabic(o.grammar_notes)}</p>`:""}

            ${o.examples.length?`
              <div class="vocab-examples">
                ${o.examples.map(f=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${s(f.ar_vocalized)}" data-speak-we-url="${s(f.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${s(te(f.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${oe}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${s(f.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{d?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(o=>{o.addEventListener("click",()=>{const f=o.dataset.root||"";this.rootFilter=f||null,this.renderVocabulary(e,t,a,d)})}),e.querySelectorAll("[data-fav-word]").forEach(o=>{o.addEventListener("click",async()=>{const f=Number(o.dataset.favWord),c=await es(a,f,r.has(f));c?r.add(f):r.delete(f),o.textContent=c?"★":"☆",o.classList.toggle("fav-active",c)})}),e.querySelectorAll("[data-speak-word]").forEach(o=>{o.addEventListener("click",()=>{const f=Number(o.dataset.speakWord),c=t.words.find(h=>h.id===f);c&&Q.speakArabic(c.ar_vocalized,"m",c.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(o=>{o.addEventListener("click",()=>{const f=o.dataset.speakWe||"",c=o.dataset.speakWeUrl||null;Q.speakArabic(f,"m",c)})})}renderGrammar(e,t){if(!t.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=t.grammar.map(a=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${s(a.title)}</h2>
        ${a.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${s(a.title_ar)}</div>`:""}
        <div class="gram-prose">${Ta(a.explanation_md)}</div>

        ${(a.tables_json||[]).map(d=>`
          <div class="table-wrap" style="margin-top:16px">
            ${d.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${s(d.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${d.headers.map(n=>`<th>${s(n)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${d.rows.map(n=>`<tr>${n.map(l=>{const r=/[\u0600-\u06FF]/.test(l),u=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(l);return r&&!u?`<td class="ar" dir="rtl" style="font-size:20px">${s(te(l,this.harakat))}</td>`:r?`<td dir="ltr">${this.renderMixedArabic(l)}</td>`:`<td>${s(l)}</td>`}).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(a.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">${s(q(P.prefs.lang,"les_gram_compare"))}</h3>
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
          <h3 style="margin:18px 0 8px">${s(q(P.prefs.lang,"les_gram_examples"))}</h3>
          <div class="list-stack">
            ${a.examples_json.map(d=>`
              <div class="gram-example" data-speak-gram="${s(d.ar)}" data-speak-gram-url="${s(d.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${s(te(d.ar,this.harakat))}</div>
                  <span class="muted">${oe}</span>
                </div>
                <div class="muted small">${s(d.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(a=>{a.addEventListener("click",()=>{Q.speakArabic(a.dataset.speakGram||"","m",a.dataset.speakGramUrl||null)})})}renderExercisesWithListening(e,t,a,d){const n=()=>{Ee(),Q.stop();const l=P.prefs.lang,r=f=>q(l,f),u=a[0],p=as(u),m=p?He()[p.code]:void 0;e.innerHTML=`
        <div class="lc-lesson-subnav">
          <button type="button" class="seg-btn ${this.exercisesSubMode==="regular"?"active":""}" data-ex-sub="regular">
            ${s(r("les_tab_exercises"))} (${t.length})
          </button>
          <button type="button" class="seg-btn ${this.exercisesSubMode==="listening"?"active":""}" data-ex-sub="listening">
            🎧 ${s(r("lc_lesson_tab"))}${m?` · ✓ ${m.bestCorrect}/${m.total}`:""}
          </button>
        </div>
        <div id="lesson-ex-sub-slot" style="margin-top:14px"></div>
      `,e.querySelectorAll("[data-ex-sub]").forEach(f=>{f.addEventListener("click",()=>{const c=f.dataset.exSub==="listening"?"listening":"regular";c!==this.exercisesSubMode&&(this.exercisesSubMode=c,n())})});const o=e.querySelector("#lesson-ex-sub-slot");o&&(this.exercisesSubMode==="listening"?new ya().mount(o,{exercise:u,harakatMode:this.harakat,studentId:d.studentId,onProfileUpdated:d.onProgressUpdated,onChecked:()=>{const f=e.querySelector('[data-ex-sub="listening"]'),c=p?He()[p.code]:void 0;f&&c&&(f.textContent=`🎧 ${r("lc_lesson_tab")} · ✓ ${c.bestCorrect}/${c.total}`)}}):new Ne().mount(o,{exercises:t,harakatMode:this.harakat,finalCheckMode:!1}))};n()}renderFinalCheck(e,t){const a=P.prefs.lang,d=u=>q(a,u);let n=Ds(t.bundle,a);e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">${s(d("les_final_title"))}</h3>
        <p class="small muted" style="margin:0 0 6px">${s(d("les_final_desc"))}</p>
        <p class="small muted" style="margin:0 0 12px">
          ≥ <b>${he}%</b> (≥ <b>90%</b> — ${s(d("study_golden"))})
        </p>
        <button type="button" class="btn gold" id="start-final-check">${s(d("les_final_start"))} (${n.length})</button>
      </div>
      <div id="final-runner-slot"></div>
    `;const l=u=>{const p=e.querySelector("#final-runner-slot");if(!p)return;const m=u?n:Ds(t.bundle,P.prefs.lang);n=m,new Ne().mount(p,{exercises:m,harakatMode:this.harakat,finalCheckMode:!0,onRestart:()=>l(!1),onComplete:async(o,f)=>{await Ma(t.studentId,t.bundle.lesson.id,o,f.map(w=>({prompt:w.prompt,yours:w.yours,expected:w.expected}))),await t.onProgressUpdated();const c=o>=he,h=P.prefs.lang,v=document.createElement("div");v.className="card",v.style.marginBottom="14px",v.style.borderColor=c?"var(--ok)":"var(--danger)",v.innerHTML=`
            <span class="badge ${c?"ok":"danger-badge"}">
              ${s((c?q(h,"les_passed_badge"):q(h,"les_failed_badge")).replace("{pct}",String(o)).replace("{need}",String(he)))}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${s((c?q(h,"les_passed_desc"):q(h,"les_failed_desc")).replace("{need}",String(he)))}
            </p>
            <div class="row" style="gap:8px">
              ${t.bundle.words.length>0&&t.onPracticeLessonWords?`<button type="button" class="btn sm" id="final-practice-words">${s(q(h,"les_practice_words_btn"))}</button>`:""}
              <button type="button" class="btn outline sm" id="final-back-module">${s(q(h,"les_back_module_btn"))}</button>
            </div>
          `,p.prepend(v),v.querySelector("#final-practice-words")?.addEventListener("click",()=>{t.onPracticeLessonWords?.()}),v.querySelector("#final-back-module")?.addEventListener("click",()=>{Q.stop(),t.onBack()})}})};let r=!1;e.querySelector("#start-final-check")?.addEventListener("click",()=>{l(!r),r=!0})}renderMixedArabic(e){const t=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;let a="",d=0;for(const n of e.matchAll(t)){const l=n.index??0;l>d&&(a+=s(e.slice(d,l))),a+=`<span class="ar-inline" dir="rtl">${s(te(n[0],this.harakat))}</span>`,d=l+n[0].length}return d<e.length&&(a+=s(e.slice(d))),a}renderCompareSide(e){const t=/[\u0600-\u06FF]/.test(e),a=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(e);return t&&!a?`<div class="ar" dir="rtl" style="font-size:20px">${s(te(e,this.harakat))}</div>`:t?`<div dir="ltr" style="font-size:15px;line-height:1.5">${this.renderMixedArabic(e)}</div>`:`<div style="font-size:15px">${s(e)}</div>`}}const Bs='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',Xn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';function wa(i){return`ar_inbox_cache_${i}`}function Jn(i){try{const e=localStorage.getItem(wa(i));if(!e)return null;const t=JSON.parse(e);return Array.isArray(t)?t:null}catch{return null}}function Te(i,e){try{localStorage.setItem(wa(i),JSON.stringify(e))}catch{}}async function $a(i){document.getElementById("ar-notif-backdrop")?.remove();const e=Jn(i.studentId);let t=e?[...e]:[];const a=document.createElement("div");a.id="ar-notif-backdrop",a.className="settings-backdrop",a.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top" aria-label="Закрыть">✕</button>
      </div>
      <div id="notif-body-slot"></div>
    </div>
  `;const d=()=>{a.remove()};a.addEventListener("click",r=>{r.target===a&&d()}),a.querySelector("#notif-close-top")?.addEventListener("click",d);const n=a.querySelector("#notif-body-slot");if(!n)return;const l=(r=!1)=>{const u=t.filter(p=>!p.read_at).length;if(i.onUnreadChanged(u),r&&t.length===0){n.innerHTML=`
        <p class="small muted" style="margin:8px 0 16px">Загрузка уведомлений…</p>
        <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
      `,n.querySelector("#notif-done-btn")?.addEventListener("click",d);return}if(!t.length){n.innerHTML=`
        <p class="small muted" style="margin:8px 0 16px">
          У вас пока нет уведомлений. Здесь будут появляться сообщения от преподавателя, новые домашние задания и результаты проверки ваших письменных работ.
        </p>
        <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
      `,n.querySelector("#notif-done-btn")?.addEventListener("click",d);return}n.innerHTML=`
      <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px">
        <span class="small muted">Непрочитанных: <b>${u}</b></span>
        <div class="row" style="gap:6px">
          ${u>0?'<button type="button" class="btn outline sm" id="notif-read-all">Прочитать все</button>':""}
          <button type="button" class="btn outline sm" id="notif-clear-all" style="color:var(--danger);border-color:color-mix(in srgb, var(--danger) 35%, var(--border))">Очистить все</button>
        </div>
      </div>
      <div class="list-stack" style="max-height:58vh;overflow-y:auto;margin-bottom:14px">
        ${t.map(p=>{const m=!p.read_at;return`
              <div
                class="notif-card ${m?"unread":""}"
                data-notif-id="${s(p.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${m?"var(--brand)":"var(--border)"};background:${m?"var(--brand-soft)":"var(--bg)"}"
              >
                <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
                  <div class="row" style="gap:6px;flex-wrap:wrap;min-width:0">
                    ${m?'<span class="badge ok">Новое</span>':""}
                    ${p.audience_label?`<span class="badge">${s(p.audience_label)}</span>`:""}
                  </div>
                  <div class="row" style="gap:8px;flex-shrink:0;align-items:center">
                    <span class="small muted">${new Date(p.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}</span>
                    <button
                      type="button"
                      class="notif-del-btn"
                      data-del-notif="${s(p.message_id)}"
                      title="Удалить уведомление"
                      aria-label="Удалить уведомление"
                      style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--muted);cursor:pointer;padding:0"
                    >${Xn}</button>
                  </div>
                </div>
                <div style="font-weight:800;margin-bottom:4px">${s(p.title)}</div>
                ${p.body?`<div class="small" style="white-space:pre-wrap;opacity:.92">${s(p.body)}</div>`:""}
                ${p.assignment_id?`<div style="margin-top:8px">
                         <button type="button" class="btn sm" data-goto-hw="${s(p.message_id)}">Открыть задание →</button>
                       </div>`:p.audience_label&&p.audience_label.includes("эфир")||p.body.includes("#live")?`<div style="margin-top:8px">
                         <button type="button" class="btn gold sm" data-goto-live="${s(p.message_id)}">📹 Войти в прямой эфир →</button>
                       </div>`:""}
              </div>
            `}).join("")}
      </div>
      <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
    `,n.querySelector("#notif-done-btn")?.addEventListener("click",d),n.querySelector("#notif-read-all")?.addEventListener("click",async()=>{const p=new Date().toISOString();t=t.map(m=>({...m,read_at:m.read_at||p})),Te(i.studentId,t),l(),ie()&&await Fi().catch(()=>{})}),n.querySelector("#notif-clear-all")?.addEventListener("click",async()=>{t=[],Te(i.studentId,t),l(),ie()&&await Bi().catch(()=>{})}),n.querySelectorAll("[data-del-notif]").forEach(p=>{p.addEventListener("click",async m=>{m.stopPropagation();const o=p.dataset.delNotif||"";o&&(t=t.filter(f=>f.message_id!==o),Te(i.studentId,t),l(),ie()&&await Di(o).catch(()=>{}))})}),n.querySelectorAll("[data-notif-id]").forEach(p=>{p.addEventListener("click",async()=>{const m=p.dataset.notifId||"",o=t.find(f=>f.message_id===m);o&&!o.read_at&&(o.read_at=new Date().toISOString(),Te(i.studentId,t),l(),ie()&&await Pt(m).catch(()=>{}))})}),n.querySelectorAll("[data-goto-hw]").forEach(p=>{p.addEventListener("click",async m=>{m.stopPropagation();const o=p.dataset.gotoHw||"",f=t.find(c=>c.message_id===o);f&&!f.read_at&&(f.read_at=new Date().toISOString(),Te(i.studentId,t)),i.onUnreadChanged(t.filter(c=>!c.read_at&&c.message_id!==o).length),d(),ie()&&Pt(o).catch(()=>{}),i.onOpenHomework()})}),n.querySelectorAll("[data-goto-live]").forEach(p=>{p.addEventListener("click",async m=>{m.stopPropagation();const o=p.dataset.gotoLive||"",f=t.find(c=>c.message_id===o);f&&!f.read_at&&(f.read_at=new Date().toISOString(),Te(i.studentId,t)),i.onUnreadChanged(t.filter(c=>!c.read_at&&c.message_id!==o).length),d(),ie()&&Pt(o).catch(()=>{}),i.onOpenLive&&i.onOpenLive()})})};if(l(e===null&&ie()),document.body.appendChild(a),!!ie())try{const r=await ji(i.studentId),u=JSON.stringify(t),p=JSON.stringify(r);t=r,Te(i.studentId,t),a.isConnected&&(e===null||u!==p)?l(!1):i.onUnreadChanged(t.filter(m=>!m.read_at).length)}catch(r){if(e===null&&a.isConnected){const u=String(r?.message||"").toLowerCase();!ie()||u.includes("load failed")||u.includes("failed to fetch")?l(!1):(n.innerHTML=`
          <p class="small muted">Не удалось загрузить уведомления: ${s(r.message)}</p>
          <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
        `,n.querySelector("#notif-done-btn")?.addEventListener("click",d))}}}function Yn(i,e){const t=P.prefs.lang,a=y=>q(t,y),d=e.overview,n=e.progression,l=d?.lessons??[],r=d?.chapters??[],u=d?.modules??[],p=d?.levels??[];let m=e.selectedLevelId;if(m===null||!p.some(y=>y.id===m)){const y=e.profile?.current_level_id?p.find(b=>b.id===e.profile?.current_level_id&&(!n||n.unlockedLevelIds.has(b.id))):void 0,L=p.find(b=>u.some($=>$.level_id===b.id)&&(!n||n.unlockedLevelIds.has(b.id))),S=p.find(b=>u.some($=>$.level_id===b.id));m=(y??L??S??p[0])?.id??null}const o=e.activeModuleId!==null?u.find(y=>y.id===e.activeModuleId):void 0,f=o?n?.modules.get(o.id):void 0;if(o&&(!f||f.unlocked)){const y=p.find(T=>T.id===o.level_id),L=r.filter(T=>T.module_id===o.id),S=L.flatMap(T=>l.filter(M=>M.chapter_id===T.id)),b=S.filter(T=>!!n?.lessons.get(T.id)?.passed).length,$=S.length>0?Math.round(b/S.length*100):0,R=Array.isArray(o.objectives)?o.objectives:[];i.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${s(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">${s(a("study_all_modules"))}</button>
        <div class="row" style="gap:8px">
          ${y?`<span class="badge">${s(y.code)} · ${s(y.title)}</span>`:""}
          <span class="badge ok">${s(a("study_credited"))}: ${b}/${S.length} (${$}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${s(o.title)}</h1>
        ${o.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${s(o.title_ar)}</div>`:""}
        ${o.description?`<p class="small muted" style="margin:8px 0 0">${s(o.description)}</p>`:""}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${$}%"></div>
        </div>
        ${R.length>0&&t==="ru"?`
          <details class="mod-objectives">
            <summary class="small">${s(a("study_objectives"))} (${R.length})</summary>
            <ul>
              ${R.map(T=>`<li class="small muted">${s(String(T))}</li>`).join("")}
            </ul>
          </details>
        `:""}
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${L.map(T=>{const M=n?.chapters.get(T.id),C=!M||M.unlocked,D=l.filter(N=>N.chapter_id===T.id),O=D.filter(N=>!!n?.lessons.get(N.id)?.passed).length;return`
              <section class="card chapter-group-card ${C?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${s(T.title)}</div>
                      ${C?M?.completed?`<span class="badge ok">${Kt} <span>${s(a("study_chapter_done"))}</span></span>`:"":`<span class="badge lock-badge">${me} <span>${s(a("home_in_order"))}</span></span>`}
                    </div>
                    ${T.theme?`<div class="small muted">${s(T.theme)}</div>`:""}
                  </div>
                  <span class="badge ${O===D.length&&D.length>0?"ok":""}">
                    ${O}/${D.length} ${s(a("home_unit_les"))}
                  </span>
                </div>

                ${!C&&M?.lockReason?`<div class="gate-lock-note">${me} <span>${s(M.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${D.map(N=>{const _=n?.lessons.get(N.id),k=!_||_.unlocked,E=N.lesson_type==="alphabet"?a("study_lesson_alphabet"):N.lesson_type==="reading"?a("study_lesson_reading"):a("study_lesson_dialog");return`
                        <button
                          type="button"
                          class="lesson-row-btn ${k?"":"is-locked"}"
                          data-study-lesson="${N.id}"
                          ${k?"":"disabled"}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${s(E)}</span>
                              <span class="small muted">~${N.estimated_min} ${s(a("study_min"))}</span>
                              ${_&&_.bestScore>0?_.golden?`<span class="badge ok">${s(a("study_golden"))} · ${_.bestScore}%</span>`:_.passed?`<span class="badge ok">${s(a("study_passed"))} · ${_.bestScore}%</span>`:`<span class="badge warn">${_.bestScore}% (≥ ${he}%)</span>`:k?"":`<span class="badge lock-badge">${me} <span>${s(a("home_locked"))}</span></span>`}
                            </div>
                            <div class="lesson-row-title">${s(N.title)}</div>
                            ${N.title_ar?`<div class="ar small muted lesson-row-ar">${s(N.title_ar)}</div>`:""}
                            ${!k&&C&&_?.lockReason?`<div class="small muted" style="margin-top:3px">${s(_.lockReason)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${k?"→":me}</span>
                        </button>
                      `}).join("")}
                </div>

                ${C&&M?`
                  <div class="chapter-gate-box">
                    <div class="chapter-gate-title">${s(a("study_chapter_gate"))}</div>
                    <div class="chapter-gate-steps">
                      <div class="gate-step-chip ${M.lessonsOk?"done":""}">
                        <span>${M.lessonsOk?"✓":"1."} ${s(a("gate_ch_lessons"))} (≥ ${he}%): <b>${M.lessonsPassed}/${M.lessonsTotal}</b></span>
                      </div>
                      <div class="gate-step-chip ${M.wordsOk?"done":""}">
                        <span>${M.wordsOk?"✓":"2."} ${s(a("gate_ch_words"))} (≥ 70%): <b>${M.wordsPracticed}/${M.wordsTotal}</b> (${M.wordsPct}%)</span>
                      </div>
                      ${M.chapterExamId?`<div class="gate-step-chip ${M.examPassed?"done":""}">
                               <span>${M.examPassed?"✓":"3."} ${s(a("gate_ch_exam"))} (≥ 80%): <b>${s(M.examPassed?a("gate_exam_passed"):M.examReady?a("gate_exam_open"):a("home_in_order"))}</b></span>
                             </div>`:""}
                    </div>
                    <div class="row" style="margin-top:10px;gap:8px">
                      ${M.wordsTotal>0&&e.onPracticeChapterWords?`<button
                               type="button"
                               class="btn ${!M.wordsOk&&M.lessonsOk?"":"outline"} sm"
                               data-practice-chapter="${T.id}"
                             >
                               ${s(M.wordsOk?a("study_repeat_ch_words"):`${a("study_practice_ch_words")} (${a("gate_need_more").replace("{n}",String(Math.max(1,M.wordsRequired-M.wordsPracticed)))})`)}
                             </button>`:""}
                      ${M.chapterExamId&&e.onOpenExam?M.examReady?`<button
                                 type="button"
                                 class="btn ${M.examPassed?"outline":"gold"} sm"
                                 data-open-exam="${s(M.chapterExamId)}"
                               >
                                 ${s(M.examPassed?a("study_retake_ch_exam"):a("study_take_ch_exam"))}
                               </button>`:`<span class="small muted">${s(a("gate_ch_exam_hint"))}</span>`:""}
                    </div>
                  </div>
                `:""}
              </section>
            `}).join("")}
      </div>

      ${f?.moduleExamId&&e.onOpenExam?`
        <section class="card module-exam-gate-card" style="margin-top:16px">
          <div class="row" style="justify-content:space-between;gap:12px">
            <div>
              <span class="badge ${f.examPassed?"ok":f.examReady?"warn":"lock-badge"}">
                ${f.examPassed?"✓ Итоговый рубеж модуля пройден":f.examReady?"Рубеж модуля открыт":"Итоговый рубеж модуля"}
              </span>
              <h3 style="margin:8px 0 4px">${s(f.moduleExamTitle||"Итоговый экзамен модуля")}</h3>
              <p class="small muted" style="margin:0">
                ${f.examPassed?"Экзамен модуля успешно сдан (80%+). Следующий модуль программы разблокирован!":f.examReady?"Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.":`Завершите все главы модуля (${f.chaptersCompleted} из ${f.chaptersTotal}), чтобы получить допуск к итоговому экзамену модуля.`}
              </p>
            </div>
            ${f.examReady?`<button type="button" class="btn ${f.examPassed?"outline":"gold"} sm" data-open-exam="${s(f.moduleExamId)}">
                     ${f.examPassed?"Пройти ещё раз":"Сдать экзамен модуля →"}
                   </button>`:""}
          </div>
        </section>
      `:""}
    `,i.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),i.querySelectorAll("[data-study-lesson]").forEach(T=>{T.addEventListener("click",()=>{const M=Number(T.dataset.studyLesson),C=n?.lessons.get(M);if(C&&!C.unlocked)return;const D=l.find(O=>O.id===M);D&&e.onOpenLesson(D)})}),i.querySelectorAll("[data-practice-chapter]").forEach(T=>{T.addEventListener("click",()=>{const M=Number(T.dataset.practiceChapter),C=L.find(N=>N.id===M),D=n?.chapters.get(M);if(!C||!D||!e.onPracticeChapterWords)return;const O=D.unpracticedWordIds.length>0?D.unpracticedWordIds:D.wordIds;e.onPracticeChapterWords(C.title,O,D.wordIds)})}),i.querySelectorAll("[data-open-exam]").forEach(T=>{T.addEventListener("click",()=>{const M=T.dataset.openExam;M&&e.onOpenExam&&e.onOpenExam(M)})});return}const c=p.find(y=>y.id===m)??p[0],h=c?n?.levels.get(c.id):void 0,v=c?u.filter(y=>y.level_id===c.id):[],w=v.flatMap(y=>r.filter(L=>L.module_id===y.id).flatMap(L=>l.filter(S=>S.chapter_id===L.id)));i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${s(e.flash)}</div>`:""}

    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">${s(a("study_title"))}</h1>
        <p class="small muted" style="margin:0">${s(a("study_sub"))}</p>
      </div>
    </div>

    ${p.length>1?`
      <div class="level-switcher-wrap" style="margin-top:12px">
        <div class="level-pills" role="tablist" aria-label="Уровни программы">
          ${p.map(y=>{const L=u.filter(T=>T.level_id===y.id).length,S=c?.id===y.id,b=n?.levels.get(y.id),$=!b||b.unlocked,R=y.status==="published"&&L>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${S}"
                  class="level-pill ${S?"active":""} ${R?"":"soon"}"
                  data-study-level="${y.id}"
                >
                  <span class="level-pill-code">${$?"":`${me} `}${s(y.code)}</span>
                  <span class="level-pill-name">${s(y.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
                  ${R?`<span class="level-pill-cnt">${L} мод.</span>`:'<span class="level-pill-cnt">Скоро</span>'}
                </button>
              `}).join("")}
        </div>
      </div>
    `:""}

    ${c?`
      <div class="active-level-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ${c.status==="published"&&v.length>0?"ok":""}">
              ${c.cefr_hint?s(c.cefr_hint)+" · ":""}${c.status==="published"&&v.length>0?`${w.length} ${s(a("study_lessons_in_prog"))}`:"…"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${sa(c.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${s(c.title)}</h2>
          ${c.description?`<p class="small muted" style="margin:4px 0 0">${s(c.description)}</p>`:""}
        </div>
      </div>

      ${h&&!h.unlocked&&h.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${me} <span>${s(h.lockReason)}</span></div></div>`:""}

      ${v.length>0?`
        <div class="modules-grid">
          ${v.map(y=>{const L=n?.modules.get(y.id),S=!L||L.unlocked,b=r.filter(C=>C.module_id===y.id),$=b.flatMap(C=>l.filter(D=>D.chapter_id===C.id)),R=$.filter(C=>!!n?.lessons.get(C.id)?.passed).length,T=$.filter(C=>!!n?.lessons.get(C.id)?.golden).length,M=$.length>0?Math.round(R/$.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${S?"":"is-locked"}"
                  data-study-module="${y.id}"
                  ${S?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${b.length} ${s(a("home_unit_ch"))} · ${$.length} ${s(a("home_unit_les"))}</span>
                    ${S?L?.completed?`<span class="badge ok">${Kt} <span>${s(a("home_completed"))}</span></span>`:T>0?`<span class="badge ok">${s(a("study_golden"))}: ${T}</span>`:R>0?`<span class="badge ok">${M}%</span>`:`<span class="small muted">${s(a("study_module_word"))} ${y.number}</span>`:`<span class="badge lock-badge">${me} <span>${s(a("home_in_order"))}</span></span>`}
                  </div>
                  <div class="module-card-title">${s(y.title)}</div>
                  ${y.title_ar?`<div class="ar module-card-ar">${s(y.title_ar)}</div>`:""}
                  ${y.description?`<p class="small muted module-card-desc">${s(y.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!S&&L?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${me} <span>${s(L.lockReason)}</span></div>`:""}
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${M}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">${s(a("home_passed_of"))}: <b>${R}</b> / ${$.length}</span>
                      <span class="module-card-cta">${s(a(S?"study_open_lessons":"home_locked"))}</span>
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
                  ${s(h.examPassed?a("gate_level_exam_done"):h.examReady?a("gate_level_exam_open"):a("gate_level_exam_badge"))}
                </span>
                <h3 style="margin:8px 0 4px">${s(h.levelExamTitle||a("ex_scope_level"))}</h3>
                <p class="small muted" style="margin:0">
                  ${s(h.examPassed?a("gate_level_exam_done"):h.examReady?a("gate_level_exam_open"):a("gate_complete_mods").replace("{done}",String(h.modulesCompleted)).replace("{tot}",String(h.modulesTotal)))}
                </p>
              </div>
              ${h.examReady?`<button type="button" class="btn ${h.examPassed?"outline":"gold"} sm" data-open-level-exam="${s(h.levelExamId)}">
                       ${h.examPassed?"Пройти ещё раз":"Сдать выпускной экзамен →"}
                     </button>`:""}
            </div>
          </section>
        `:""}
      `:`
        <div class="card" style="margin-top:12px">
          <p class="muted" style="margin:0">
            Модули для <b>${s(c.title)}</b> готовятся к публикации по утверждённой методической программе.
          </p>
        </div>
      `}
    `:""}
  `,i.querySelectorAll("[data-study-level]").forEach(y=>{y.addEventListener("click",()=>{e.onSelectLevel(Number(y.dataset.studyLevel))})}),i.querySelectorAll("[data-study-module]").forEach(y=>{y.addEventListener("click",()=>{const L=Number(y.dataset.studyModule),S=n?.modules.get(L);S&&!S.unlocked||(e.onSelectModule(L),window.scrollTo(0,0))})}),i.querySelector("[data-open-level-exam]")?.addEventListener("click",y=>{const L=y.currentTarget.dataset.openLevelExam;L&&e.onOpenExam&&e.onOpenExam(L)})}const jt={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function Zn(i,e){i.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let t;try{t=await Qt()}catch(o){i.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${s(o.message)}</p></div>`;return}const a={male:{mode:t.male.mode,selected:new Set(t.male.students.filter(o=>o.on).map(o=>o.id)),query:"",inviteText:"",dirty:!1},female:{mode:t.female.mode,selected:new Set(t.female.students.filter(o=>o.on).map(o=>o.id)),query:"",inviteText:"",dirty:!1}};let d=null;const n=o=>{const f=a[o],c=t[o].students;return[f.mode==="all"?c.length:c.filter(v=>f.selected.has(v.id)).length,c.length]},l=o=>{const[f,c]=n(o);return c===0?"В этом отделении пока нет учеников":f>0?`Доступ к эфиру и ссылку получат: ${f} из ${c}`:"Никто из отделения не получит доступ к эфиру"},r=`${window.location.origin}${window.location.pathname}#live`,u=o=>{const f=a[o],c=t[o].students,h=f.mode==="selected",[v]=n(o),w=f.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${o}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${s(jt[o])}</h3>
          <span class="badge ${v>0?"ok":""}">${v} уч.</span>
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
              value="${s(f.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${o}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${o}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${o}">
            ${c.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':c.map(y=>{const L=w&&!y.name.toLowerCase().includes(w);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${s(y.name.toLowerCase())}"
                          ${L?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${o}"
                            value="${s(y.id)}"
                            ${f.selected.has(y.id)?"checked":""}
                          />
                          <span style="font-weight:700;flex:1">${s(y.name)}</span>
                          <span class="badge">${s(y.group)}</span>
                        </label>
                      `}).join("")}
          </div>
        `:`<p class="small muted" style="margin:0 0 10px">
                 Доступ к прямому эфиру открыт всем ученикам групп этого отделения, включая новых участников.
               </p>`}

        <div
          class="small"
          data-lv-counter="${o}"
          style="font-weight:700;margin:10px 0;color:${v>0?"var(--ok)":"var(--danger)"}"
        >
          ${s(l(o))}
        </div>

        <button
          type="button"
          class="btn sm"
          data-lv-save="${o}"
          style="width:100%;margin-bottom:14px"
          ${f.dirty?"":"disabled"}
        >
          ${f.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены"}
        </button>

        <div style="padding-top:12px;border-top:1px solid var(--border)">
          <div class="small" style="font-weight:800;margin-bottom:6px">Отправить ссылку на эфир сейчас</div>
          <div class="field" style="margin-bottom:8px">
            <input
              type="text"
              maxlength="300"
              placeholder="Комментарий, например: эфир начнётся в 19:00 (необязательно)"
              data-lv-msg="${o}"
              value="${s(f.inviteText)}"
            />
          </div>
          <button
            type="button"
            class="btn gold sm"
            data-lv-send="${o}"
            style="width:100%"
            ${v>0&&!f.dirty?"":"disabled"}
          >
            ${f.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${v} уч.`}
          </button>
        </div>
      </section>
    `},p=o=>{const f=a[o],[c]=n(o),h=i.querySelector(`[data-lv-counter="${o}"]`);h&&(h.textContent=l(o),h.style.color=c>0?"var(--ok)":"var(--danger)");const v=i.querySelector(`[data-lv-save="${o}"]`);v&&(v.disabled=!f.dirty,v.textContent=f.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const w=i.querySelector(`[data-lv-send="${o}"]`);w&&(w.disabled=!(c>0&&!f.dirty),w.textContent=f.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${c} уч.`)},m=()=>{i.innerHTML=`
      ${d?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${s(d)}</b></div>`:""}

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
        ${u("male")}
        ${u("female")}
      </div>
    `,i.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),i.querySelectorAll("[data-lv-mode]").forEach(o=>{o.addEventListener("click",()=>{const f=o.dataset.lvMode,c=o.dataset.val;a[f].mode!==c&&(a[f].mode=c,a[f].dirty=!0,m())})}),i.querySelectorAll("[data-lv-search]").forEach(o=>{o.addEventListener("input",()=>{const f=o.dataset.lvSearch;a[f].query=o.value;const c=o.value.trim().toLowerCase();i.querySelectorAll(`[data-lv-list="${f}"] .lv-student-row`).forEach(h=>{const v=h.dataset.stName||"";h.hidden=!!c&&!v.includes(c)})})}),i.querySelectorAll("[data-lv-msg]").forEach(o=>{o.addEventListener("input",()=>{const f=o.dataset.lvMsg;a[f].inviteText=o.value})}),i.querySelectorAll("[data-lv-check]").forEach(o=>{o.addEventListener("change",()=>{const f=o.dataset.lvCheck;o.checked?a[f].selected.add(o.value):a[f].selected.delete(o.value),a[f].dirty=!0,p(f)})}),i.querySelectorAll("[data-lv-bulk]").forEach(o=>{o.addEventListener("click",()=>{const f=o.dataset.sec,c=o.dataset.lvBulk==="all";i.querySelectorAll(`[data-lv-list="${f}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(h=>{h.checked=c,c?a[f].selected.add(h.value):a[f].selected.delete(h.value)}),a[f].dirty=!0,p(f)})}),i.querySelectorAll("[data-lv-save]").forEach(o=>{o.addEventListener("click",async()=>{const f=o.dataset.lvSave,c=a[f];o.disabled=!0,o.textContent="Сохранение…";try{await In(f,c.mode,[...c.selected]),t=await Qt(),c.mode=t[f].mode,c.selected=new Set(t[f].students.filter(h=>h.on).map(h=>h.id)),c.dirty=!1,d=`✓ Настройки допуска к эфиру (${jt[f]}) сохранены.`,m()}catch(h){d=`Ошибка сохранения: ${h.message}`,m()}})}),i.querySelectorAll("[data-lv-send]").forEach(o=>{o.addEventListener("click",async()=>{const f=o.dataset.lvSend,c=a[f],[h]=n(f);if(!(c.dirty||h===0)&&window.confirm(`Отправить приглашение на прямой эфир (${h} уч. · ${jt[f]})?`)){o.disabled=!0,o.textContent="Отправка…";try{const v=c.inviteText.trim(),w=(v?`${v}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${r}`,y=await Tn({title:"🔴 Прямой эфир урока в Видеоклассе",body:w,section:f});c.inviteText="",d=`✓ Приглашение на эфир отправлено допущенным ученикам (${y} уч.).`,m()}catch(v){d=`Ошибка рассылки: ${v.message}`,m()}}})})};m()}class el{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,t){const a=t.profile?.role==="admin";if(!(a||t.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let n=[],l=[],r=[],u={quiz:[],written:[]},p={},m=[];const o=async()=>{n=await ca(t.userId,a);const h=n.filter(v=>!v.archived_at);if((!this.selectedGroupId||!n.some(v=>v.id===this.selectedGroupId))&&(this.selectedGroupId=h[0]?.id??n[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?l=await Ht(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(l=await Ht(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(r=await Li(this.selectedGroupId),this.selectedAssignmentId&&!r.some(v=>v.id===this.selectedAssignmentId)?this.selectedAssignmentId=r[0]?.id??null:!this.selectedAssignmentId&&r.length>0&&(this.selectedAssignmentId=r[0].id),this.selectedAssignmentId){u=await Ai(this.selectedAssignmentId),p={};for(const v of u.written)v.files?.length&&(p[v.id]=await pa(v.files))}else u={quiz:[],written:[]},p={};this.subTab==="messages"&&(m=await Mi(t.userId))},f=async()=>{try{await o(),c()}catch(h){this.flash=`Ошибка: ${h.message}`,c()}},c=()=>{const h=t.overview?.levels??[],v=n.find(y=>y.id===this.selectedGroupId)??null;e.innerHTML=`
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
              ${t.onOpenCourses?'<button type="button" class="btn outline sm" id="tch-goto-courses">Курсы</button>':""}
              ${t.onOpenExams?'<button type="button" class="btn outline sm" id="tch-goto-exams">Экзамены</button>':""}
              <button type="button" class="btn sm" id="tch-goto-live">Открыть эфир</button>
            </div>
          </div>

          <div class="lesson-tabs" style="margin-top:14px">
            <button type="button" class="ltab ${this.subTab==="groups"?"active":""}" data-t-tab="groups">
              👥 Учебные группы (${n.filter(y=>!y.archived_at).length})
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
                 <b>${s(this.flash)}</b>
               </div>`:""}

        <div id="teacher-sub-slot"></div>
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>t.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>t.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>t.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(y=>{y.addEventListener("click",()=>{this.subTab=y.dataset.tTab||"groups",this.flash=null,f()})});const w=e.querySelector("#teacher-sub-slot");w&&(this.subTab==="groups"?this.renderGroupsTab(w,n,h,t.userId,a,f):this.subTab==="gradebook"?this.renderGradebookTab(w,n,v,h,l,f):this.subTab==="homework"?this.renderHomeworkTab(w,n,v,t.overview,r,u,p,f):this.subTab==="live_audience"?Zn(w,{onEnterLiveClassroom:()=>{t.onOpenLiveClassroom&&t.onOpenLiveClassroom()}}):this.renderMessagesTab(w,n,l,m,f))};await f()}renderGroupsTab(e,t,a,d,n,l){e.innerHTML=`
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
                  ${a.map(r=>`<option value="${r.id}">${s(r.title)}</option>`).join("")}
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

      <h3 style="margin:20px 0 10px">Ваши учебные группы (${t.length})</h3>
      ${t.length===0?'<div class="card"><p class="small muted" style="margin:0">У вас пока нет созданных групп. Создайте первую группу в форме выше.</p></div>':`
        <div class="grid" style="margin-top:0">
          ${t.map(r=>{const u=a.find(m=>m.id===r.current_level_id),p=!!r.archived_at;return`
                <article class="card" style="${p?"opacity:.68":""}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${p?"":"ok"}">${p?"В архиве":s(ut(r.section))}</span>
                    <span class="small muted">${new Date(r.created_at).toLocaleDateString("ru-RU")}</span>
                  </div>
                  <h3 style="margin:0 0 4px">${s(r.name)}</h3>
                  <div class="small muted" style="margin-bottom:12px">
                    Уровень: <b>${s(u?.title||"Любой уровень")}</b>
                  </div>

                  <div style="padding:10px 12px;border-radius:12px;background:var(--bg);border:1.5px dashed var(--brand);margin-bottom:12px">
                    <div class="small muted">Код приглашения для учеников:</div>
                    <div class="row" style="justify-content:space-between;margin-top:4px">
                      <code style="font-size:22px;font-weight:800;letter-spacing:2px;color:var(--brand)">${s(r.invite_code)}</code>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" data-copy-code="${s(r.invite_code)}">Код</button>
                        <button type="button" class="btn outline sm" data-copy-link="${s(r.invite_code)}" title="Скопировать ссылку-приглашение">Ссылка</button>
                        <button type="button" class="btn outline sm" title="Сгенерировать новый код" data-regen-code="${r.id}">↻</button>
                      </div>
                    </div>
                  </div>

                  <div class="row" style="gap:8px;flex-wrap:wrap">
                    <button type="button" class="btn sm" data-open-gradebook="${r.id}">📊 Журнал</button>
                    <button type="button" class="btn outline sm" data-open-hw="${r.id}">✍️ Задания</button>
                    <button type="button" class="btn outline sm" data-edit-group="${r.id}">✏️ Изменить</button>
                    <button type="button" class="btn outline sm" data-toggle-archive="${r.id}" data-archived="${p?"1":"0"}">
                      ${p?"Вернуть из архива":"В архив"}
                    </button>
                    <button type="button" class="btn outline sm" data-delete-group="${r.id}" style="color:var(--danger);border-color:color-mix(in srgb, var(--danger) 40%, var(--border))">
                      🗑 Удалить
                    </button>
                  </div>

                  <form class="form-edit-group" data-edit-form="${r.id}" style="display:none;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);gap:8px">
                    <label class="field" style="margin:0">
                      <span class="small muted">Название группы</span>
                      <input type="text" name="name" required maxlength="80" value="${s(r.name)}" />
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
                          ${a.map(m=>`<option value="${m.id}" ${r.current_level_id===m.id?"selected":""}>${s(m.title)}</option>`).join("")}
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
    `,e.querySelector("#btn-open-family-chat-modal")?.addEventListener("click",()=>{this.openFamilyChatModal(l)}),e.querySelector("#form-create-group")?.addEventListener("submit",async r=>{r.preventDefault();const u=new FormData(r.target),p=String(u.get("name")||"").trim(),m=String(u.get("section")||""),o=m==="male"||m==="female"?m:null,f=String(u.get("level_id")||""),c=f?Number(f):null;if(p)try{const h=await yi({teacherId:d,name:p,section:o,currentLevelId:c});this.selectedGroupId=h.id,this.flash=`✓ Группа «${h.name}» создана! Код приглашения для учеников: ${h.invite_code}`,await l()}catch(h){this.flash=`Ошибка создания группы: ${h.message}`,await l()}}),e.querySelectorAll("[data-copy-code]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.copyCode||"";try{await navigator.clipboard.writeText(u),r.textContent="✓ Код",window.setTimeout(()=>{r.textContent="Код"},1500)}catch{this.flash=`Код приглашения: ${u}`,await l()}})}),e.querySelectorAll("[data-copy-link]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.copyLink||"",p=`${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(u)}`;try{await navigator.clipboard.writeText(p),r.textContent="✓ Ссылка",window.setTimeout(()=>{r.textContent="Ссылка"},1500)}catch{this.flash=`Ссылка-приглашение: ${p}`,await l()}})}),e.querySelectorAll("[data-regen-code]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.regenCode||"";if(!u)return;const p=await wi(u);this.flash=`✓ Выпущен новый код приглашения группы: ${p}`,await l()})}),e.querySelectorAll("[data-open-gradebook]").forEach(r=>{r.addEventListener("click",()=>{this.selectedGroupId=r.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,l()})}),e.querySelectorAll("[data-open-hw]").forEach(r=>{r.addEventListener("click",()=>{this.selectedGroupId=r.dataset.openHw||null,this.subTab="homework",this.flash=null,l()})}),e.querySelectorAll("[data-toggle-archive]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.toggleArchive||"",p=r.dataset.archived==="1";await ks(u,{archived_at:p?null:new Date().toISOString()}),this.flash=p?"Группа возвращена из архива.":"Группа перенесена в архив.",await l()})}),e.querySelectorAll("[data-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.editGroup||"",p=e.querySelector(`[data-edit-form="${u}"]`);if(!p)return;const m=p.style.display==="none";p.style.display=m?"grid":"none",m&&p.querySelector('input[name="name"]')?.focus()})}),e.querySelectorAll("[data-cancel-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.cancelEditGroup||"",p=e.querySelector(`[data-edit-form="${u}"]`);p&&(p.style.display="none")})}),e.querySelectorAll("[data-edit-form]").forEach(r=>{r.addEventListener("submit",async u=>{u.preventDefault();const p=r.dataset.editForm||"",m=new FormData(r),o=String(m.get("name")||"").trim(),f=String(m.get("section")||""),c=f==="male"||f==="female"?f:null,h=String(m.get("level_id")||""),v=h?Number(h):null;if(!(!p||!o))try{await ks(p,{name:o,section:c,current_level_id:v}),this.flash=`✓ Группа «${o}» обновлена.`,await l()}catch(w){this.flash=`Ошибка обновления группы: ${w.message}`,await l()}})}),e.querySelectorAll("[data-delete-group]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.deleteGroup||"",p=t.find(f=>f.id===u);if(!u||!p)return;document.getElementById("ar-confirm-delete-group")?.remove();const m=document.createElement("div");m.id="ar-confirm-delete-group",m.className="settings-backdrop",m.innerHTML=`
          <div class="settings-sheet" role="dialog" aria-modal="true" style="max-width:420px;text-align:center">
            <div style="font-size:34px;margin-bottom:6px">🗑</div>
            <h3 style="margin:0 0 8px">Вы точно хотите удалить группу?</h3>
            <p class="small muted" style="margin:0 0 18px;line-height:1.5">
              Группа <b>«${s(p.name)}»</b>, её чат, задания и список участников будут удалены без возможности восстановления.
            </p>
            <div class="row" style="gap:10px;justify-content:center">
              <button type="button" class="btn outline" id="btn-cancel-del-grp" style="flex:1">Отмена</button>
              <button type="button" class="btn" id="btn-confirm-del-grp" style="flex:1;background:var(--danger);border-color:var(--danger);color:#fff">Удалить</button>
            </div>
          </div>
        `;const o=()=>m.remove();m.addEventListener("click",f=>{f.target===m&&o()}),m.querySelector("#btn-cancel-del-grp")?.addEventListener("click",o),m.querySelector("#btn-confirm-del-grp")?.addEventListener("click",async()=>{const f=m.querySelector("#btn-confirm-del-grp");f&&(f.disabled=!0,f.textContent="Удаление…");try{await _i(u),o(),this.selectedGroupId===u&&(this.selectedGroupId=null),this.flash=`✓ Группа «${p.name}» удалена.`,await l()}catch(c){o(),this.flash=`Ошибка удаления группы: ${c.message}`,await l()}}),document.body.appendChild(m)})})}renderGradebookTab(e,t,a,d,n,l){const r=d.filter(o=>o.status==="published").sort((o,f)=>o.number-f.number);if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const u=n.reduce((o,f)=>o+f.words_learned,0),p=n.length?Math.round(u/n.length):0,m=n.reduce((o,f)=>o+f.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${t.map(o=>`<option value="${o.id}" ${o.id===a?.id?"selected":""}>${s(o.name)} · код ${s(o.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${a?`<span class="badge ok">Код входа: ${s(a.invite_code)} · ${s(ut(a.section))}</span>`:""}
        </div>
        ${a&&n.length>0&&r.length>0?`
          <div class="row" style="gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap">
            <span class="small muted" style="font-weight:700">Перевести всю группу на уровень:</span>
            <select id="gb-bulk-level" class="admin-select" style="width:auto">
              ${r.map(o=>`<option value="${o.id}" ${o.id===a.current_level_id?"selected":""}>${s(o.title)}</option>`).join("")}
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
                 Передайте ученикам код приглашения <b>${s(a?.invite_code||"")}</b> — после ввода кода в Личном кабинете они появятся в этом журнале.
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
                    <b>${s(o.full_name||"Ученик")}</b>
                    <div class="small muted">В группе с ${new Date(o.joined_at).toLocaleDateString("ru-RU")}</div>
                  </td>
                  <td>
                    <select class="admin-select" style="width:auto;min-width:155px;padding:4px 8px;font-size:13px" data-st-level="${o.student_id}" data-st-name="${s(o.full_name||"Ученик")}">
                      ${r.map(f=>`<option value="${f.id}" ${f.id===o.current_level_id?"selected":""}>${s(f.title)}</option>`).join("")}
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
                    ${o.last_active?`<div class="small muted">был(а): ${s(o.last_active)}</div>`:""}
                  </td>
                  <td>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" title="Изменить имя ученика" data-rename-student="${o.student_id}" data-rename-name="${s(o.full_name||"Ученик")}">✏️</button>
                      ${t.filter(f=>!f.archived_at&&f.id!==a?.id).length>0?`<button type="button" class="btn outline sm" title="Перевести в другую группу" data-transfer-student="${o.student_id}" data-transfer-name="${s(o.full_name||"Ученик")}">⇄</button>`:""}
                      <button type="button" class="btn outline sm" title="Написать сообщение" data-dm-student="${o.student_id}" data-dm-name="${s(o.full_name||"Ученик")}">✉️</button>
                      <button type="button" class="btn outline sm" title="Исключить из группы" data-kick-student="${o.student_id}" data-kick-name="${s(o.full_name||"Ученик")}">✕</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `}
    `,e.querySelector("#gb-group-select")?.addEventListener("change",o=>{this.selectedGroupId=o.target.value||null,l()}),e.querySelector("#gb-apply-group-level")?.addEventListener("click",async()=>{if(!a)return;const o=e.querySelector("#gb-bulk-level"),f=Number(o?.value||0),c=r.find(h=>h.id===f)?.title||"выбранный уровень";if(f&&window.confirm(`Перевести всех учеников группы «${a.name}» (${n.length} чел.) на «${c}»?`)){try{const h=await xi(a.id,f);this.flash=`✓ Группа «${a.name}» (${h} уч.) переведена на «${c}»!`}catch(h){this.flash=`Ошибка перевода группы: ${h.message}`}await l()}}),e.querySelectorAll("[data-st-level]").forEach(o=>{o.addEventListener("change",async()=>{const f=o.dataset.stLevel||"",c=o.dataset.stName||"Ученик",h=Number(o.value||0),v=r.find(w=>w.id===h)?.title||"выбранный уровень";if(!(!f||!h)){if(!window.confirm(`Перевести ученика «${c}» на «${v}»?`)){await l();return}try{await ua(f,h),this.flash=`✓ Ученик «${c}» переведён на «${v}»!`}catch(w){this.flash=`Ошибка смены уровня: ${w.message}`}await l()}})}),e.querySelectorAll("[data-rename-student]").forEach(o=>{o.addEventListener("click",async()=>{const f=o.dataset.renameStudent||"",c=o.dataset.renameName||"";if(!f)return;const h=window.prompt("Введите правильное имя ученика:",c);if(h===null)return;const v=h.trim();if(!(!v||v===c)){try{const w=await ki(f,v);this.flash=`✓ Имя ученика изменено на «${w}».`}catch(w){this.flash=`Ошибка изменения имени: ${w.message}`}await l()}})}),e.querySelectorAll("[data-transfer-student]").forEach(o=>{o.addEventListener("click",()=>{if(!a)return;const f=o.dataset.transferStudent||"",c=o.dataset.transferName||"Ученик",h=t.filter(y=>!y.archived_at&&y.id!==a.id);if(!f||!h.length)return;document.getElementById("transfer-student-overlay")?.remove();const v=document.createElement("div");v.id="transfer-student-overlay",v.className="settings-backdrop",v.innerHTML=`
          <div class="settings-modal" style="max-width:440px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0">⇄ Перевести ученика</h3>
              <button type="button" class="btn outline sm" id="tr-close">✕</button>
            </div>
            <p class="small muted" style="margin:0 0 12px">
              Ученик: <b style="color:var(--ink)">${s(c)}</b><br/>
              Текущая группа: <b style="color:var(--ink)">${s(a.name)}</b>
            </p>
            <div class="field">
              <label class="small">Выберите новую группу</label>
              <select id="tr-target-group" class="admin-select">
                ${h.map(y=>`<option value="${y.id}">${s(y.name)} (${s(ut(y.section))})</option>`).join("")}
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
        `;const w=()=>v.remove();v.addEventListener("click",y=>{y.target===v&&w()}),v.querySelector("#tr-close")?.addEventListener("click",w),v.querySelector("#tr-cancel")?.addEventListener("click",w),v.querySelector("#tr-confirm")?.addEventListener("click",async y=>{const L=y.currentTarget,S=v.querySelector("#tr-target-group")?.value||"",b=h.find($=>$.id===S)?.name||"новую группу";if(S){L.disabled=!0,L.textContent="Перевод…";try{await Si(f,a.id,S),this.flash=`✓ Ученик «${c}» переведён в группу «${b}»!`,w(),await l()}catch($){this.flash=`Ошибка перевода: ${$.message}`,w(),await l()}}}),document.body.appendChild(v)})}),e.querySelectorAll("[data-dm-student]").forEach(o=>{o.addEventListener("click",()=>{this.dmTargetStudent={id:o.dataset.dmStudent||"",name:o.dataset.dmName||"Ученик"},this.subTab="messages",l()})}),e.querySelectorAll("[data-kick-student]").forEach(o=>{o.addEventListener("click",()=>{if(!a)return;const f=o.dataset.kickStudent||"",c=o.dataset.kickName||"Ученик";if(!f)return;document.getElementById("kick-student-overlay")?.remove();const h=document.createElement("div");h.id="kick-student-overlay",h.className="settings-backdrop",h.innerHTML=`
          <div class="settings-modal" style="max-width:420px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0;color:var(--danger)">Исключить из группы?</h3>
              <button type="button" class="btn outline sm" id="kick-close">✕</button>
            </div>
            <p class="small" style="margin:0 0 10px;line-height:1.5">
              Вы точно хотите исключить ученика <b>«${s(c)}»</b> из группы <b>«${s(a.name)}»</b>?
            </p>
            <p class="small muted" style="margin:0 0 16px">
              Его пройденные уроки и слова останутся в профиле, но он больше не будет видеть задания и рейтинг этой группы.
            </p>
            <div class="row" style="justify-content:flex-end;gap:8px">
              <button type="button" class="btn outline sm" id="kick-cancel">Отмена</button>
              <button type="button" class="btn sm" id="kick-confirm" style="background:var(--danger);border-color:var(--danger);color:#fff">Да, исключить</button>
            </div>
          </div>
        `;const v=()=>h.remove();h.addEventListener("click",w=>{w.target===h&&v()}),h.querySelector("#kick-close")?.addEventListener("click",v),h.querySelector("#kick-cancel")?.addEventListener("click",v),h.querySelector("#kick-confirm")?.addEventListener("click",async w=>{const y=w.currentTarget;y.disabled=!0,y.textContent="Исключение…";try{await $i(a.id,f),this.flash=`Ученик «${c}» исключён из группы «${a.name}».`}catch(L){this.flash=`Ошибка исключения: ${L.message}`}v(),await l()}),document.body.appendChild(h)})})}renderHomeworkTab(e,t,a,d,n,l,r,u){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const p=(d?.levels??[]).filter(_=>_.status==="published").sort((_,k)=>_.number-k.number),m=(d?.modules??[]).filter(_=>_.status==="published"),o=(d?.chapters??[]).filter(_=>_.status==="published"),f=(d?.lessons??[]).filter(_=>_.status==="published"),c=new Map(f.map(_=>[_.id,_])),h=(a?.current_level_id&&p.some(_=>_.id===a.current_level_id)?a.current_level_id:p[0]?.id)??null,v=(_,k)=>{if(!_)return'<p class="small muted" style="margin:6px 0">Нет доступных опубликованных уроков.</p>';const E=m.filter(I=>I.level_id===_).sort((I,V)=>(I.sort??I.number)-(V.sort??V.number));return E.length?E.map(I=>{const re=o.filter(Y=>Y.module_id===I.id).sort((Y,z)=>(Y.sort??Y.number)-(z.sort??z.number)).map(Y=>{const z=f.filter(K=>K.chapter_id===Y.id).sort((K,A)=>(K.sort??K.number)-(A.sort??A.number));if(!z.length)return"";const F=z.map(K=>K.id).join(",");return`
                <div style="margin:8px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:6px">
                    <span class="small" style="font-weight:700;color:var(--brand)">${s(Y.title)}</span>
                    <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" data-hw-toggle-ch="${F}">
                      Вся глава
                    </button>
                  </div>
                  <div style="display:grid;gap:5px">
                    ${z.map(K=>`
                          <label class="row small" style="gap:8px;cursor:pointer;align-items:flex-start;line-height:1.35">
                            <input type="checkbox" class="hw-lesson-cb" value="${K.id}" ${k.has(K.id)?"checked":""} style="margin-top:2px;width:16px;height:16px;accent-color:var(--brand);flex-shrink:0" />
                            <span>${s(K.title)}</span>
                          </label>
                        `).join("")}
                  </div>
                </div>
              `}).join("");return re?`
            <div style="margin-bottom:10px">
              <div class="small muted" style="font-weight:800;text-transform:uppercase;letter-spacing:.03em;margin-bottom:4px">
                ${s(I.title)}
              </div>
              ${re}
            </div>
          `:""}).join(""):'<p class="small muted" style="margin:6px 0">В этом уровне пока нет опубликованных модулей.</p>'},w=_=>{const k=_.lesson_ids?.length?_.lesson_ids:_.lesson_id?[_.lesson_id]:[];if(!k.length)return"";if(k.length===1){const V=c.get(k[0]);return V?`<div class="small muted">Урок: ${s(V.title)}</div>`:""}const E=k.map(V=>c.get(V)).filter(Boolean).map(V=>`Ур. ${V.number}`),I=E.length?E.join(", "):`${k.length} ур.`;return`<div class="small muted">Уроки (${k.length}): ${s(I)}</div>`},y=n.find(_=>_.id===this.selectedAssignmentId)??null,L=t.filter(_=>!_.archived_at);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Группа для домашних заданий:</label>
            <select id="hw-group-select" class="admin-select">
              ${t.map(_=>`<option value="${_.id}" ${_.id===a?.id?"selected":""}>${s(_.name)}</option>`).join("")}
            </select>
          </div>
          <span class="badge">Всего заданий группы: ${n.length}</span>
        </div>

        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
            + Назначить новое домашнее задание группе «${s(a?.name||"")}»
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
                  ${L.map(_=>`
                        <label class="row small" style="gap:6px;cursor:pointer">
                          <input type="checkbox" class="hw-target-group-cb" value="${s(_.id)}" ${_.id===a?.id?"checked":""} style="width:16px;height:16px;accent-color:var(--brand)" />
                          <span><b>${s(_.name)}</b></span>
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
                  ${bi.map(_=>`<option value="${_}">${s(Be[_])}</option>`).join("")}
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
                      ${p.map(_=>`<option value="${_.id}" ${_.id===h?"selected":""}>${s(_.title)}</option>`).join("")}
                    </select>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" id="hw-lessons-clear">По всему уровню</button>
                      <button type="button" class="btn outline sm" id="hw-lessons-all">Выбрать все</button>
                    </div>
                  </div>
                  <div id="hw-lessons-list" style="max-height:300px;overflow-y:auto;padding-right:4px">
                    ${v(h,new Set)}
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
              ${n.map(_=>{const k=_.id===y?.id;return`
                    <div class="admin-item-row" style="cursor:pointer;border-color:${k?"var(--brand)":"var(--border)"};background:${k?"var(--brand-soft)":"var(--bg)"}" data-pick-asg="${_.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${s(Be[_.type]||_.type)}</span>
                          ${_.due_date?`<span class="small muted">до ${s(_.due_date)}</span>`:""}
                        </div>
                        <b>${s(_.title)}</b>
                        ${w(_)}
                      </div>
                      <button type="button" class="btn outline sm" title="Удалить задание" data-del-asg="${_.id}">🗑</button>
                    </div>
                  `}).join("")}
            </div>
          </section>

          <!-- Правая колонка: работы учеников по выбранному заданию -->
          <section class="card">
            ${y?`
              <div class="row" style="justify-content:space-between;margin-bottom:8px">
                <span class="badge ok">${s(Be[y.type])}</span>
                ${y.due_date?`<span class="small muted">Срок: <b>${s(y.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${s(y.title)}</h3>
              ${y.instructions?`<p class="small muted" style="margin:0 0 14px">${s(y.instructions)}</p>`:""}

              ${y.type==="written"?this.renderWrittenSubmissionsReview(l.written,r):this.renderQuizSubmissionsReview(l.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",_=>{this.selectedGroupId=_.target.value||null,this.selectedAssignmentId=null,u()});const S=new Set,b=e.querySelector("#hw-lessons-summary"),$=e.querySelector("#hw-lessons-list"),R=e.querySelector("#hw-level-filter"),T=()=>{if(!b)return;if(S.size===0){b.textContent="По всему уровню группы (нажмите, чтобы выбрать конкретные уроки)",b.style.color="var(--text)";return}const _=[...S].map(I=>c.get(I)).filter(Boolean).sort((I,V)=>(I.sort??I.number)-(V.sort??V.number)),k=_.slice(0,6).map(I=>`Ур. ${I.number}`).join(", "),E=_.length>6?` и ещё ${_.length-6}`:"";b.textContent=`✓ Выбрано уроков: ${S.size} (${k}${E})`,b.style.color="var(--brand)"},M=()=>{$&&($.querySelectorAll(".hw-lesson-cb").forEach(_=>{_.addEventListener("change",()=>{const k=Number(_.value);_.checked?S.add(k):S.delete(k),T()})}),$.querySelectorAll("[data-hw-toggle-ch]").forEach(_=>{_.addEventListener("click",()=>{const k=(_.dataset.hwToggleCh||"").split(",").map(Number).filter(I=>Number.isFinite(I)&&I>0),E=k.every(I=>S.has(I));for(const I of k)E?S.delete(I):S.add(I);$.querySelectorAll(".hw-lesson-cb").forEach(I=>{I.checked=S.has(Number(I.value))}),T()})}))};M(),R?.addEventListener("change",()=>{const _=Number(R.value)||null;$&&($.innerHTML=v(_,S),M())}),e.querySelector("#hw-lessons-clear")?.addEventListener("click",()=>{S.clear(),$?.querySelectorAll(".hw-lesson-cb").forEach(_=>{_.checked=!1}),T()}),e.querySelector("#hw-lessons-all")?.addEventListener("click",()=>{$?.querySelectorAll(".hw-lesson-cb").forEach(_=>{_.checked=!0,S.add(Number(_.value))}),T()});const C=e.querySelector("#hw-type-select"),D=e.querySelector("#hw-qcount-field"),O=e.querySelector("#hw-ref-field"),N=()=>{const _=(C?.value||"written")==="written";D&&(D.style.display=_?"none":""),O&&(O.style.display=_?"":"none")};N(),C?.addEventListener("change",N),e.querySelector("#hw-target-groups-all")?.addEventListener("click",()=>{const _=Array.from(e.querySelectorAll(".hw-target-group-cb")),k=_.every(E=>E.checked);_.forEach(E=>{E.checked=!k||E.value===a?.id})}),e.querySelector("#form-create-hw")?.addEventListener("submit",async _=>{if(_.preventDefault(),!a)return;const k=new FormData(_.target),E=String(k.get("title")||"").trim(),I=String(k.get("type")||"written")||"written",V=[...S],re=V.length>0?V[0]:null,Y=Number(k.get("question_count")||8),z=String(k.get("due_date")||"").trim()||null,F=String(k.get("instructions")||"").trim(),K=String(k.get("ref_body")||"").trim(),A=k.get("notify")!==null;if(!E)return;const W=Array.from(e.querySelectorAll(".hw-target-group-cb:checked")).map(Z=>Z.value),G=W.length>0?W:[a.id];let H=null;for(const Z of G){const se=await Ei({groupId:Z,lessonId:re,lessonIds:V,title:E,type:I,questionCount:Y,instructions:F,dueDate:z,refBody:K,notify:A});Z===a.id&&(H=se)}H&&(this.selectedAssignmentId=H.id),this.flash=G.length>1?`✓ Домашнее задание «${E}» опубликовано сразу для ${G.length} групп${A?" и отправлено ученикам в уведомления":""}!`:`✓ Домашнее задание «${E}» опубликовано${A?" и отправлено ученикам в уведомления":""}!`,await u()}),e.querySelectorAll("[data-pick-asg]").forEach(_=>{_.addEventListener("click",k=>{k.target.closest("[data-del-asg]")||(this.selectedAssignmentId=_.dataset.pickAsg||null,u())})}),e.querySelectorAll("[data-del-asg]").forEach(_=>{_.addEventListener("click",async k=>{k.stopPropagation();const E=_.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await qi(E),this.selectedAssignmentId===E&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await u())})}),e.querySelectorAll("[data-review-ws]").forEach(_=>{_.addEventListener("click",async()=>{const k=_.dataset.reviewWs||"",E=_.dataset.status||"checked",V=e.querySelector(`#ws-comment-${k}`)?.value||"";await Ii({submissionId:k,status:E,comment:V}),this.flash=E==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await u()})}),e.querySelectorAll("[data-save-qcomment]").forEach(_=>{_.addEventListener("click",async()=>{const k=_.dataset.saveQcomment||"",E=e.querySelector(`#qz-comment-${k}`);await Ti(k,E?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await u()})})}renderWrittenSubmissionsReview(e,t){return e.length?`
      <div class="list-stack">
        ${e.map(a=>{const d=t[a.id]??[],n=a.status==="checked"?'<span class="badge ok">✓ Зачтено</span>':a.status==="redo"?'<span class="badge danger-badge">↻ На доработку</span>':'<span class="badge">⏳ Ждёт проверки</span>';return`
              <div style="padding:14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
                <div class="row" style="justify-content:space-between;margin-bottom:6px">
                  <b>${s(a.profiles?.full_name||"Ученик")}</b>
                  <div class="row" style="gap:6px">
                    ${a.late?'<span class="badge danger-badge">Сдано после срока</span>':""}
                    ${n}
                  </div>
                </div>
                <div class="small muted" style="margin-bottom:8px">
                  Отправлено: ${new Date(a.updated_at).toLocaleString("ru-RU")}
                </div>
                ${a.note?`<div style="padding:10px 12px;border-radius:10px;background:var(--surface);border:1px solid var(--border);margin-bottom:10px;white-space:pre-wrap">${s(a.note)}</div>`:""}
                ${d.length?`<div class="small muted" style="margin-bottom:6px">Прикреплённые фото тетради / файлы (${d.length}):</div>
                       <div class="row" style="gap:10px;margin-bottom:10px">
                         ${d.map(l=>l.name.toLowerCase().endsWith(".pdf")?`<a href="${s(l.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${s(l.name)}</a>`:`<a href="${s(l.url)}" target="_blank" rel="noopener" title="Открыть фото в полном размере">
                                    <img src="${s(l.url)}" alt="${s(l.name)}" style="width:96px;height:96px;object-fit:cover;border-radius:10px;border:1.5px solid var(--border)" />
                                  </a>`).join("")}
                       </div>`:""}
                <div class="field" style="margin-bottom:8px">
                  <input
                    id="ws-comment-${a.id}"
                    value="${s(a.teacher_comment||"")}"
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
        ${e.map(t=>`
          <div style="padding:12px 14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
            <div class="row" style="justify-content:space-between;margin-bottom:6px">
              <b>${s(t.profiles?.full_name||"Ученик")}</b>
              <span class="badge ${t.score>=75?"ok":"danger-badge"}">Результат: ${t.score}%</span>
            </div>
            <div class="small muted" style="margin-bottom:8px">
              Сдано: ${new Date(t.submitted_at).toLocaleString("ru-RU")}
            </div>
            <div class="row" style="gap:8px">
              <input
                id="qz-comment-${t.id}"
                value="${s(t.teacher_comment||"")}"
                placeholder="Комментарий преподавателя..."
                style="flex:1;padding:8px 11px;border-radius:10px;border:1px solid var(--border);background:var(--surface)"
              />
              <button type="button" class="btn outline sm" data-save-qcomment="${t.id}">Сохранить</button>
            </div>
          </div>
        `).join("")}
      </div>
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прошёл этот тест.</p>'}renderMessagesTab(e,t,a,d,n){const l=this.dmTargetStudent;e.innerHTML=`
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
                ${l?`<option value="student:${s(l.id)}" selected>Лично ученику: ${s(l.name)}</option>`:""}
                ${t.filter(r=>!r.archived_at).map(r=>`<option value="group:${r.id}">Группа: ${s(r.name)}</option>`).join("")}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${a.filter(r=>!l||r.student_id!==l.id).map(r=>`<option value="student:${r.student_id}">Лично: ${s(r.full_name||"Ученик")}</option>`).join("")}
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
                    <span class="badge">${s(r.audience_label||r.audience)}</span>
                    <span class="small muted">${new Date(r.created_at).toLocaleString("ru-RU")}</span>
                  </div>
                  <b>${s(r.title)}</b>
                  ${r.body?`<div class="small muted" style="margin-top:4px;white-space:pre-wrap">${s(r.body)}</div>`:""}
                </div>
              `).join("")}
            </div>
          `}
        </section>
      </div>
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async r=>{r.preventDefault();const u=new FormData(r.target),p=String(u.get("audience_combo")||"all:"),[m,o]=p.split(":"),f=m||"all",c=o||null,h=String(u.get("title")||"").trim(),v=String(u.get("body")||"").trim();if(!h)return;const w=await Wt({title:h,body:v,audience:f,audienceRef:c});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${h}» отправлено (получателей: ${w}).`,await n()})}async openFamilyChatModal(e){document.getElementById("ar-family-chat-modal")?.remove();const t=document.createElement("div");t.id="ar-family-chat-modal",t.className="settings-backdrop";let a=[],d=[],n="create",l=null,r=!0,u=!1,p=null,m=null,o="",f="";const c=new Set,h=()=>t.remove(),v=async()=>{const[y,L]=await Promise.all([Ca(),Ra()]);a=y,d=L},w=()=>{const y=l&&d.find(O=>O.room_id===l)||null,L=new Set(y?.member_ids||[]),S=f.trim().toLowerCase(),b=y?a.filter(O=>!L.has(O.user_id)):a,$=S?b.filter(O=>O.full_name.toLowerCase().includes(S)||O.group_name.toLowerCase().includes(S)):b,R=$.filter(O=>O.section==="male"),T=$.filter(O=>O.section==="female"),M=$.filter(O=>O.section!=="male"&&O.section!=="female"),C=(O,N)=>N.length?`
          <div class="small muted" style="font-weight:700;margin:10px 0 6px">${s(O)}</div>
          <div style="display:grid;gap:6px">
            ${N.map(_=>{const k=c.has(_.user_id);return`
                  <label style="display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:12px;border:1.5px solid ${k?"var(--brand)":"var(--border)"};background:var(--surface-alt);cursor:pointer">
                    <input type="checkbox" data-fam-uid="${_.user_id}" ${k?"checked":""} style="width:18px;height:18px;accent-color:var(--brand)" />
                    <div style="min-width:0;flex:1">
                      <div style="font-weight:700;font-size:14.5px">${s(_.full_name)}</div>
                      <div class="small muted">${s(_.group_name)}</div>
                    </div>
                  </label>
                `}).join("")}
          </div>
        `:"";t.innerHTML=`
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

          ${p?`<div class="chat-error-bar" style="border-radius:10px;margin-bottom:10px">${s(p)}</div>`:""}
          ${m?`<div class="card" style="padding:10px 12px;margin-bottom:10px;border-color:var(--brand);background:var(--brand-soft);font-size:13.5px;font-weight:700">${s(m)}</div>`:""}

          ${n==="manage"&&!y?`<div style="max-height:340px;overflow-y:auto;display:grid;gap:10px">
                   ${r?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка…</p>':d.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Семейных чатов пока нет. Создайте первый во вкладке «+ Создать новый».</p>':d.map(O=>`
                               <div class="card" style="padding:12px 14px">
                                 <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                                   <strong style="font-size:15px">👨‍👩‍👧 ${s(O.title)}</strong>
                                   <button type="button" class="btn outline sm" data-fam-add-to="${O.room_id}">+ Добавить участника</button>
                                 </div>
                                 <div class="small muted">
                                   Участники (${O.member_names.length}): ${s(O.member_names.join(", ")||"—")}
                                 </div>
                               </div>
                             `).join("")}
                 </div>`:`
                ${y?`<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px;padding:8px 12px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border)">
                         <span class="small"><b>Добавление в:</b> ${s(y.title)}</span>
                         <button type="button" class="btn outline sm" id="fam-back-list">← Назад</button>
                       </div>`:`<div class="field" style="margin-bottom:10px">
                         <label class="small">Название семейного чата *</label>
                         <input type="text" id="fam-title-input" value="${s(o)}" maxlength="80" placeholder="Например: Семья Ахмадовых" style="font-size:16px" />
                       </div>`}

                <div class="field" style="margin-bottom:8px">
                  <input type="search" id="fam-search-input" value="${s(f)}" placeholder="🔍 Поиск ученика по имени или группе…" style="font-size:16px" />
                </div>

                <div style="max-height:240px;overflow-y:auto;padding-right:2px;margin-bottom:14px">
                  ${r?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка учеников…</p>':$.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Нет доступных учеников</p>':`${C("Мужские группы",R)}${C("Женские группы",T)}${C("Другие группы",M)}`}
                </div>

                <div class="row" style="justify-content:space-between;align-items:center;gap:10px">
                  <span class="small muted">Выбрано: <b>${c.size}</b></span>
                  <button type="button" class="btn" id="fam-create-submit" ${u?"disabled":""}>
                    ${u?"Сохранение…":y?"Добавить в семейный чат":"Создать семейный чат"}
                  </button>
                </div>
              `}
        </div>
      `,t.querySelector("#fam-modal-close")?.addEventListener("click",h),t.querySelector("#fam-tab-create")?.addEventListener("click",()=>{n="create",l=null,c.clear(),p=null,m=null,w()}),t.querySelector("#fam-tab-manage")?.addEventListener("click",()=>{n="manage",l=null,c.clear(),p=null,m=null,w()}),t.querySelector("#fam-back-list")?.addEventListener("click",()=>{l=null,c.clear(),f="",p=null,w()}),t.querySelectorAll("[data-fam-add-to]").forEach(O=>{O.addEventListener("click",()=>{l=O.dataset.famAddTo||null,c.clear(),f="",p=null,m=null,w()})}),t.querySelector("#fam-title-input")?.addEventListener("input",O=>{o=O.target.value}),t.querySelector("#fam-search-input")?.addEventListener("input",O=>{f=O.target.value,w();const N=t.querySelector("#fam-search-input");N&&(N.focus(),N.setSelectionRange(f.length,f.length))}),t.querySelectorAll("[data-fam-uid]").forEach(O=>{O.addEventListener("change",()=>{const N=O.dataset.famUid;N&&(O.checked?c.add(N):c.delete(N),w())})}),t.querySelector("#fam-create-submit")?.addEventListener("click",async()=>{if(y){if(c.size<1){p="Выберите хотя бы 1 ученика для добавления",w();return}u=!0,p=null,w();try{const N=await Na(y.room_id,[...c]);await v(),l=null,c.clear(),f="",u=!1,m=`✓ В чат «${y.title}» добавлено участников: ${N}`,w()}catch(N){u=!1,p=N.message,w()}return}const O=o.trim();if(O.length<2){p="Введите название чата (минимум 2 символа)",w();return}if(c.size<2){p="Выберите минимум 2 членов семьи",w();return}u=!0,p=null,w();try{await za(O,[...c]),h(),this.flash=`✓ Приватный семейный чат «${O}» создан (участников: ${c.size}). Он уже появился в их чатах.`,await e()}catch(N){u=!1,p=N.message,w()}})};t.addEventListener("click",y=>{y.target===t&&h()}),document.body.appendChild(t),w();try{await v()}catch(y){p=y.message}finally{r=!1,w()}}}const tl=new en,sl=new Hn,al=new _n,Hs=new el,De=new Cn;let pt=null;function is(i){const e=document.getElementById("chat-open-btn");e&&(e.innerHTML=`<span class="chat-pill-label">Чат</span>${i>0?`<span class="bell-badge">${i>99?"99+":i}</span>`:""}`)}let mt=null;function at(){Ha(),pt&&(pt(),pt=null),mt&&(mt(),mt=null)}function il(){if(at(),!g.userId)return;const i=g.profile?.hide_online_status;Wa(g.userId,i),mt=Ua(g.userId),pt=Va(async()=>{if(!g.userId)return;const e=await Js();g.unreadChat=e,is(e)},g.userId)}const Ws=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function xa(i){switch(i.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"cards":return{tab:"practice",practiceSub:"cards"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function wt(i){if(window.location.hash.includes("type=recovery"))return;const e=i==="home"?"":`#${i}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const Us=xa(window.location.hash),g={loading:!0,tab:Ws?"profile":Us.tab,practiceSubTab:Us.practiceSub??"words",overview:null,progression:null,focusExamId:null,autoStartPlacement:!1,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],listeningCompExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,unreadChat:0,authMode:"signin",passwordRecoveryMode:Ws,flash:null},We={ru:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Всё в порядке, интернет есть",offlineMsg:"Работает в офлайн-режиме"},tt:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Барысы да тәртиптә, интернет бар",offlineMsg:"Офлайн-режимда эшли"},uz:{online:"Onlayn",offline:"Oflayn",onlineMsg:"Hammasi joyida, internet bor",offlineMsg:"Oflayn rejimda ishlayapti"},"uz-Cyrl":{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳаммаси жойида, интернет бор",offlineMsg:"Офлайн режимда ишлаяпти"},tg:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳамааш хуб, интернет ҳаст",offlineMsg:"Дар режими офлайн кор мекунад"}};let ht=null,ft=null;function Ft(){ht!==null&&(window.clearTimeout(ht),ht=null),ft&&(ft(),ft=null),document.getElementById("ar-net-toast")?.remove()}function nl(i){Ft();const e=We[P.prefs.lang]||We.ru,t=document.createElement("div");t.id="ar-net-toast",t.className=`ar-net-toast ${i?"online":"offline"}`,t.setAttribute("role","status"),t.innerHTML=`<span class="topbar-net-dot" aria-hidden="true"></span><span>${s(i?e.onlineMsg:e.offlineMsg)}</span>`,document.body.appendChild(t);const a=d=>{d.target?.closest("#ar-net-status-btn")||Ft()};window.setTimeout(()=>{document.addEventListener("pointerdown",a,{capture:!0,passive:!0}),ft=()=>{document.removeEventListener("pointerdown",a,{capture:!0})}},40),ht=window.setTimeout(()=>{Ft()},3e3)}function ll(i,e){const t=document.getElementById("ar-net-status-btn");if(!t)return;const a=We[P.prefs.lang]||We.ru;t.classList.toggle("online",i),t.classList.toggle("offline",!i),t.classList.toggle("syncing",e);const d=t.querySelector(".topbar-net-label");d&&(d.textContent=i?a.online:a.offline),t.setAttribute("aria-label",i?a.onlineMsg:a.offlineMsg)}function rl(i,e){return i==="admin"?q(e,"role_admin"):i==="teacher"?q(e,"role_teacher"):q(e,"role_student")}function J(i,e){Q.stop(),Ee(),g.tab==="live"&&i!=="live"&&De.unmount(),e?.practiceSub&&(g.practiceSubTab=e.practiceSub),(e?.resetModule||i==="study"&&g.tab==="study")&&(g.activeModuleId=null),g.activeLesson=null,g.activeSkill=null,g.tab=i,wt(i),ee(),window.scrollTo(0,0)}async function Ce(){if(g.userId){const{data:i}=await x.from("profiles").select("*").eq("id",g.userId).maybeSingle();i&&(g.profile=i),va(g.userId)}g.progression=await st(g.overview,g.userId,g.profile)}function $t(){P.openModal({userId:g.userId,userEmail:g.userEmail,profile:g.profile,onProfileNameUpdated:i=>{g.profile&&(g.profile.full_name=i),ee()},onLanguageChanged:async i=>{if(g.profile&&(g.profile.lang=i),g.overview=await Yt(i),g.progression=await st(g.overview,g.userId,g.profile),g.activeLesson){const e=g.overview.lessons.find(t=>t.id===g.activeLesson.lesson.id)??g.activeLesson.lesson;g.activeLesson=await Jt(e,!0,i)}ee()},onSignOut:async()=>{g.userId&&await Promise.all([Zs(g.userId),ea()]).catch(()=>{}),await x.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,yt(),at(),g.flash=q(P.prefs.lang,"auth_signed_out"),ee()},onAccountDeleted:async()=>{g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,yt(),at(),g.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",J("home")}})}const Lt="arabic_room_pending_invite_v1";function ol(){try{const i=new URLSearchParams(window.location.search),e=(i.get("invite")||"").trim().toUpperCase();if(e&&e.length>=4){localStorage.setItem(Lt,e),i.delete("invite");const t=i.toString();history.replaceState(null,"",`${window.location.pathname}${t?`?${t}`:""}${window.location.hash}`)}}catch{}}function ka(){try{return(localStorage.getItem(Lt)||"").trim().toUpperCase()}catch{return""}}function Vs(){try{localStorage.removeItem(Lt)}catch{}}let ke=0,Ze=null;function Gs(i){if(!g.userId||!g.overview){Ze=i;return}if(Ze=null,i.lessonId){const e=g.overview.lessons.find(t=>t.id===i.lessonId);e?xt(e,"study"):J("study");return}if(i.examId){g.focusExamId=i.examId,J("exams");return}switch(i.target){case"chat":g.userId&&Ys({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,initialRoomId:i.roomId,onUnreadChanged:e=>{g.unreadChat=e,is(e)}});return;case"live":J("live");return;case"exams":J("exams");return;case"study":J("study");return;case"practice":J("practice");return;case"homework":case"profile":J("profile");return;case"notifications":default:g.userId&&$a({studentId:g.userId,onUnreadChanged:e=>{g.unreadNotifications=e,ee()},onOpenHomework:()=>J("profile"),onOpenLive:()=>J("live")});return}}async function ze(){const i=++ke;ol(),Pa({onOAuthCompleted:()=>{g.flash=null,ze()},onPasswordRecovery:()=>{g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",ee()},onInviteCodeReceived:e=>{try{localStorage.setItem(Lt,e)}catch{}ze()},onPushTapped:e=>{Gs(e)},onBackButton:()=>{if(Ga())return!0;const e=document.getElementById("ar-notif-backdrop");if(e)return e.remove(),!0;if(document.getElementById("arabic-room-settings-overlay"))return P.closeModal(),!0;const t=document.querySelector(".settings-backdrop, .modal-backdrop, .srs-modal-backdrop");return t?(t.remove(),!0):g.activeLesson?(Q.stop(),g.activeLesson=null,g.tab=g.activeLessonReturnTab,wt(g.tab),ee(),!0):g.activeSkill?(Q.stop(),g.activeSkill=null,g.skillExercises=[],ee(),!0):g.tab!=="home"?(g.tab="home",wt("home"),ee(),!0):!1}}),P.init(),Oa(()=>{g.overview&&g.userId&&st(g.overview,g.userId,g.profile).then(e=>{g.progression=e,ee()})}),ja(({online:e,syncing:t})=>{ll(e,t)}),g.loading=!0,ee();try{const{data:e}=await x.auth.getSession(),t=e.session?.user??null;if(g.userId=t?.id??null,g.userEmail=t?.email??null,t&&g.flash===q(P.prefs.lang,"auth_signed_out")&&(g.flash=null),!t){g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,yt(),at();const u=new URLSearchParams(window.location.search),p=u.get("error_description")||u.get("error");p&&(g.flash=`Ошибка входа через Google: ${p}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}let a=null;if(ie())try{const u=await x.from("profiles").select("*").eq("id",t.id).maybeSingle();if(i!==ke)return;a=u.data??null,a&&Fa(t.id,a)}catch{a=await hs(t.id)}else a=await hs(t.id);if(i!==ke)return;g.profile=a;try{const u=localStorage.getItem("arabic_room_preauth_lang");if(u&&Xs.some(p=>p.code===u)&&(P.prefs.lang=u,g.profile))if(g.profile.lang!==u){g.profile.lang=u;const{error:p}=await x.from("profiles").update({lang:u}).eq("id",t.id);p||localStorage.removeItem("arabic_room_preauth_lang")}else localStorage.removeItem("arabic_room_preauth_lang")}catch{}if(i!==ke)return;P.syncFromProfile(g.profile);const d=P.prefs.lang,[n,l,r]=await Promise.all([Yt(d),ie()?x.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",t.id).is("read_at",null).then(u=>u.count??0,()=>0):Promise.resolve(0),ie()?Js().catch(()=>0):Promise.resolve(0)]);if(i!==ke||(g.overview=n,g.progression=await st(n,g.userId,g.profile),i!==ke))return;g.unreadNotifications=l,g.unreadChat=r,ie()&&(il(),Da(t.id))}catch(e){if(i!==ke)return;g.flash=`Ошибка загрузки данных: ${e.message}`}finally{if(i===ke&&(g.loading=!1,ee(),Ze&&g.userId&&g.overview)){const e=Ze;Ze=null,Gs(e)}}}async function xt(i,e){if(g.progression&&!g.progression.bypassLocks){const t=g.progression.lessons.get(i.id);if(t&&!t.unlocked){g.flash=t.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",ee();return}}if(kn(i.id),g.activeLessonReturnTab=e??(g.tab==="home"?"home":"study"),g.overview){const t=g.overview.chapters.find(a=>a.id===i.chapter_id);if(t){g.activeModuleId=t.module_id;const a=g.overview.modules.find(d=>d.id===t.module_id);a&&(g.selectedLevelId=a.level_id)}}g.loading=!0,ee();try{g.activeLesson=await Jt(i,!1,P.prefs.lang)}catch(t){g.flash=`Не удалось открыть урок: ${t.message}`}finally{g.loading=!1,ee(),window.scrollTo(0,0)}}async function dl(i){g.loading=!0,ee();try{const e=(g.overview?.lessons??[]).map(o=>o.id),t=g.progression&&!g.progression.bypassLocks?e.filter(o=>g.progression.unlockedLessonIds.has(o)):e;let a=x.from("exercises").select("*").eq("skill",i).neq("type","listening_comprehension").eq("status","published").eq("is_exam_pool",!1);t.length>0&&(a=a.in("lesson_id",t));let d=[];if(i==="listening"){let o=x.from("exercises").select("*").eq("type","listening_comprehension").eq("status","published");t.length>0&&(o=o.in("lesson_id",t));const{data:f}=await o,c=new Map((g.overview?.lessons??[]).map(h=>[h.id,h.sort]));d=[...f??[]].sort((h,v)=>(c.get(h.lesson_id??0)??999)-(c.get(v.lesson_id??0)??999))}const{data:n,error:l}=await a.order("sort").limit(48);if(l)throw l;const r=[...n??[]];for(let o=r.length-1;o>0;o--){const f=Math.floor(Math.random()*(o+1));[r[o],r[f]]=[r[f],r[o]]}const u=r.slice(0,12),p=P.prefs.lang;let m=u;if(p!=="ru"&&u.length>0){const{data:o}=await x.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",p).eq("status","published").in("entity_id",u.map(f=>String(f.id)));if(o?.length){const f=new Map;for(const c of o)c.text&&f.set(`${c.entity_id}:${c.field}`,c.text);m=u.map(c=>({...c,prompt_ru:f.get(`${c.id}:prompt_ru`)??f.get(`${c.id}:text`)??c.prompt_ru,explanation:f.get(`${c.id}:explanation`)??c.explanation,payload:Qs(c.payload,f.get(`${c.id}:payload_json`))}))}}m.length===0&&d.length===0?(g.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",g.activeSkill=null,g.skillExercises=[],g.listeningCompExercises=[]):(g.flash=null,g.activeSkill=i,g.skillExercises=m,g.listeningCompExercises=d)}catch(e){g.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{g.loading=!1,ee()}}function ee(){const i=document.getElementById("app");if(!i)return;const e=g.profile,t=P.prefs.lang,a=e?.role==="teacher"||e?.role==="admin",d=e?.role==="admin",n=a||e?.study_mode==="group",l=!g.userId||g.passwordRecoveryMode,r=!!(g.profile?.onboarding_completed_at||g.profile?.study_mode==="group"||(g.profile?.xp??0)>0),u=!!(!l&&g.profile&&g.profile.role==="student"&&(!r||ka())),p=l||u,m=g.tab==="teacher"||g.tab==="admin"?"profile":g.tab;i.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        ${p?"":(()=>{const h=ie(),v=We[t]||We.ru;return`<button
                  type="button"
                  class="topbar-net-pill ${h?"online":"offline"}"
                  id="ar-net-status-btn"
                  aria-label="${s(h?v.onlineMsg:v.offlineMsg)}"
                >
                  <span class="topbar-net-dot" aria-hidden="true"></span>
                  <span class="topbar-net-label">${s(h?v.online:v.offline)}</span>
                </button>`})()}

        ${p||!n?"":`<button
                 type="button"
                 class="topbar-live-pill ${g.tab==="live"?"active":""}"
                 data-goto-tab="live"
                 title="${s(a?q(t,"nav_live_teacher"):q(t,"nav_live_student"))}"
               >
                 ${on}
                 <span>${s(a?q(t,"nav_live_teacher"):q(t,"nav_live_student"))}</span>
               </button>`}

        ${g.userEmail&&!p?`<span class="topbar-user-meta small muted">${s(e?.full_name||g.userEmail)} · <b>${s(rl(e?.role,t))}</b></span>`:""}

        ${g.userId&&!p&&n?`<button type="button" class="bell-btn" id="chat-open-btn" title="Чат" aria-label="Чат">
                 <span class="chat-pill-label">Чат</span>
                 ${g.unreadChat>0?`<span class="bell-badge">${g.unreadChat>99?"99+":g.unreadChat}</span>`:""}
               </button>
               <button type="button" class="bell-btn" id="notif-bell-btn" title="${s(q(t,"notifications"))}" aria-label="${s(q(t,"notifications"))}">
                 ${Bs}
                 ${g.unreadNotifications>0?`<span class="bell-badge">${g.unreadNotifications>99?"99+":g.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${s(q(t,"settings"))}" aria-label="${s(q(t,"settings"))}">
          ${Ba}
        </button>
      </div>

      ${g.activeLesson||p?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${g.tab==="home"?"active":""}" data-goto-tab="home">
            ${Es}<span>${s(q(t,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="study"?"active":""}" data-goto-tab="study">
            ${qs}<span>${s(q(t,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${As}<span>${s(q(t,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${Is}<span>${s(q(t,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${Ts}<span>${s(q(t,"nav_profile"))}</span>
          </button>
          ${a?`<button type="button" class="nav-tab ${g.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${ha}<span>${s(q(t,"nav_teacher"))}</span>
                 </button>`:""}
          ${d?`<button type="button" class="nav-tab ${g.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${fa}<span>${s(q(t,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${g.activeLesson?"container-lesson":""} ${p?"container-auth-gate":""}" id="main-slot"></main>

    ${g.activeLesson||p?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${m==="home"?"active":""}" data-goto-tab="home">
          ${Es}
          <span>${s(q(t,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="study"?"active":""}" data-goto-tab="study">
          ${qs}
          <span>${s(q(t,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="practice"?"active":""}" data-goto-tab="practice">
          ${As}
          <span>${s(q(t,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="exams"?"active":""}" data-goto-tab="exams">
          ${Is}
          <span>${s(q(t,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="profile"?"active":""}" data-goto-tab="profile">
          ${Ts}
          <span>${s(q(t,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,i.querySelector("#brand-home")?.addEventListener("click",()=>{J("home",{resetModule:!0})}),i.querySelector("#ar-net-status-btn")?.addEventListener("click",h=>{h.stopPropagation(),nl(ie())}),i.querySelector("#chat-open-btn")?.addEventListener("click",()=>{g.userId&&Ys({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,onUnreadChanged:h=>{g.unreadChat=h,is(h)}})}),i.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{g.userId&&$a({studentId:g.userId,onUnreadChanged:h=>{g.unreadNotifications=h;const v=document.getElementById("notif-bell-btn");v&&(v.innerHTML=`${Bs}${h>0?`<span class="bell-badge">${h>99?"99+":h}</span>`:""}`)},onOpenHomework:()=>{J("profile")},onOpenLive:()=>{J("live")}})}),i.querySelector("#settings-btn")?.addEventListener("click",$t),i.querySelectorAll("[data-goto-tab]").forEach(h=>{h.addEventListener("click",()=>{const v=h.dataset.gotoTab||"home";J(v)})});const o=i.querySelector("#main-slot");if(!o)return;if(g.loading){o.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(q(t,"loading"))}</p></div>`;return}if(l){gt(o);return}if(u){cl(o);return}if(g.activeLesson&&g.overview){const h=g.activeLesson;new Qn().mount(o,{bundle:h,characters:g.overview.characters,studentId:g.userId,initialHarakat:g.profile?.harakat_mode||"full",practicedWordIds:g.progression?.practicedWordIds,onPracticeLessonWords:()=>{const v=h.words.map(w=>w.id);xs({title:`Слова урока: ${h.lesson.title}`,targetWordIds:v,fallbackAllWordIds:[...g.progression?.unlockedWordIds??v],harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await Ce(),ee()}})},onBack:()=>{g.activeLesson=null,g.tab=g.activeLessonReturnTab,wt(g.tab),ee()},onProgressUpdated:async()=>{await Ce()}});return}const f=(h,v,w)=>{xs({title:`Слова главы: ${h}`,targetWordIds:v,fallbackAllWordIds:w,harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await Ce(),ee()}})},c=h=>{g.focusExamId=h,J("exams")};if(g.tab==="home")Ln(o,{userId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onOpenLesson:h=>xt(h,"home"),onOpenModuleInStudy:(h,v)=>{g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(v)?.unlocked===!1||(g.selectedLevelId=h,g.activeModuleId=v,J("study"))},onOpenStudyAll:()=>J("study",{resetModule:!0}),onOpenDailyNorm:()=>J("practice",{practiceSub:"words"}),onOpenPlacement:()=>{g.autoStartPlacement=!0,J("exams")},onOpenExams:()=>J("exams"),onOpenExamId:c,onPracticeChapterWords:f,onOpenLive:()=>J("live"),onOpenTeacher:()=>J("teacher"),onOpenAdmin:()=>J("admin")});else if(g.tab==="study")Yn(o,{overview:g.overview,profile:g.profile,progression:g.progression,selectedLevelId:g.selectedLevelId,activeModuleId:g.activeModuleId,flash:g.flash,onSelectLevel:h=>{g.selectedLevelId=h,g.activeModuleId=null,ee()},onSelectModule:h=>{h!==null&&g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(h)?.unlocked===!1||(g.activeModuleId=h,ee())},onOpenLesson:h=>xt(h,"study"),onPracticeChapterWords:f,onOpenExam:c});else if(g.tab==="practice"){const h=!!(g.progression&&!g.progression.bypassLocks);Dn(o,{subTab:g.practiceSubTab,activeSkill:g.activeSkill,skillExercises:g.skillExercises,listeningCompExercises:g.listeningCompExercises,studentId:g.userId,profile:g.profile,overview:g.overview,harakatMode:g.profile?.harakat_mode||"full",unlockedWordIds:h?g.progression.unlockedWordIds:null,unlockedLessonsCount:h?g.progression.unlockedLessonIds.size:void 0,totalLessonsCount:g.overview?.lessons.length,wordsSrsView:sl,onChangeSubTab:v=>{g.practiceSubTab=v,g.activeSkill=null,ee()},onStartSkill:v=>dl(v),onClearActiveSkill:()=>{g.activeSkill=null,ee()},onRequireSignIn:()=>J("profile"),onProfileUpdated:async()=>{await Ce()}})}else if(g.tab==="exams")al.mount(o,{studentId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,focusExamId:g.focusExamId,onClearFocusExam:()=>{g.focusExamId=null},autoStartPlacement:g.autoStartPlacement,onClearAutoStartPlacement:()=>{g.autoStartPlacement=!1},harakatMode:g.profile?.harakat_mode||"full",onRequireSignIn:()=>J("profile"),onProfileUpdated:async()=>{await Ce()},onPlacementApplied:(h,v)=>{h&&(g.selectedLevelId=h,g.activeModuleId=null),g.flash=`${q(P.prefs.lang,"ex_diag_applied")}: ${v}!`,J("study")}});else if(g.tab==="live"){if(!n){o.innerHTML=`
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
      `,o.querySelector("#solo-live-goto-profile")?.addEventListener("click",()=>J("profile")),o.querySelector("#solo-live-goto-home")?.addEventListener("click",()=>J("home"));return}De.mount(o,{userId:g.userId,profile:g.profile,onRequireSignIn:()=>{De.unmount(),J("profile")},onOpenJoinGroup:()=>{De.unmount(),J("profile")},onOpenAudienceSettings:()=>{De.unmount(),Hs.selectSubTab("live_audience"),J("teacher")}})}else g.tab==="teacher"?g.userId?a?Hs.mount(o,{userId:g.userId,profile:g.profile,overview:g.overview,onOpenLiveClassroom:()=>J("live"),onOpenCourses:()=>J("study",{resetModule:!0}),onOpenExams:()=>J("exams")}):Sa(o,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):gt(o):g.tab==="admin"?ul(o):gt(o)}function Sa(i,e){i.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${s(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,i.querySelector("#denied-go-home")?.addEventListener("click",()=>J("home"))}function cl(i){const e=P.prefs.lang,t=ka();i.innerHTML=`
    ${g.flash?`<div class="card" style="margin:0 auto 16px;max-width:720px;border-color:var(--brand)">${s(g.flash)}</div>`:""}
    <div class="onboarding-wrap">
      <div class="auth-gate-hero">
        <div class="auth-gate-emblem">ض</div>
        <h1 class="auth-gate-title">${s(q(e,"ob_title"))}</h1>
        <p class="auth-gate-subtitle">${s(q(e,"ob_subtitle"))}</p>
      </div>

      ${t?`<div class="card" style="border-color:var(--brand);text-align:center;padding:12px 16px">
               <b>${s(q(e,"ob_invite_detected"))}</b>
             </div>`:""}

      <div class="onboarding-grid">
        <section class="card onboarding-card ${t?"":"onboarding-card-featured"}">
          <div class="onboarding-icon">🧭</div>
          <h3 style="margin:0 0 8px">${s(q(e,"ob_solo_title"))}</h3>
          <p class="small muted" style="margin:0 0 18px;flex:1">${s(q(e,"ob_solo_desc"))}</p>
          <button type="button" class="btn ${t?"outline":""}" id="ob-choose-solo" style="width:100%">
            ${s(q(e,"ob_solo_cta"))}
          </button>
        </section>

        <section class="card onboarding-card ${t?"onboarding-card-featured":""}">
          <div class="onboarding-icon">🎓</div>
          <h3 style="margin:0 0 8px">${s(q(e,"ob_group_title"))}</h3>
          <p class="small muted" style="margin:0 0 14px;flex:1">${s(q(e,"ob_group_desc"))}</p>
          <form id="ob-group-form" style="display:flex;flex-direction:column;gap:10px">
            <input
              name="invite_code"
              value="${s(t)}"
              maxlength="12"
              required
              autocomplete="off"
              style="text-transform:uppercase;letter-spacing:2px;font-weight:700;text-align:center"
              placeholder="${s(q(e,"ob_code_placeholder"))}"
            />
            <button type="submit" class="btn ${t?"":"outline"}" style="width:100%">
              ${s(q(e,"ob_code_submit"))}
            </button>
          </form>
        </section>
      </div>

      <p class="small muted" style="text-align:center;margin:0">${s(q(e,"ob_footer_note"))}</p>
    </div>
  `,i.querySelector("#ob-choose-solo")?.addEventListener("click",async a=>{const d=a.currentTarget;d.disabled=!0,Vs();const n=new Date().toISOString();if(g.userId){const{error:l}=await x.rpc("complete_onboarding",{p_mode:"solo"});if(l){d.disabled=!1,g.flash=`Не удалось сохранить выбор: ${l.message}`,ee();return}g.profile&&(g.profile.study_mode="solo",g.profile.onboarding_completed_at=n)}g.flash=null,J("home")}),i.querySelector("#ob-group-form")?.addEventListener("submit",async a=>{a.preventDefault();const d=a.currentTarget,n=d.querySelector('button[type="submit"]'),l=new FormData(d),r=String(l.get("invite_code")||"").trim().toUpperCase();if(!r)return;n&&(n.disabled=!0);const{error:u}=await x.rpc("join_group",{p_code:r});if(u){n&&(n.disabled=!1),g.flash=`Не удалось присоединиться к группе: ${u.message}`,ee();return}Vs(),g.userId&&(await x.rpc("complete_onboarding",{p_mode:"group"}),await Ce()),g.flash="✓ Вы успешно присоединились к учебной группе преподавателя!",J("home")})}function gt(i){if(g.passwordRecoveryMode){i.innerHTML=`
      ${g.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${s(g.flash)}</div>`:""}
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
    `,i.querySelector("#cancel-recovery")?.addEventListener("click",()=>{g.passwordRecoveryMode=!1,g.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),ee()});return}if(!g.userEmail||!g.userId){const e=g.authMode==="signup",t=g.authMode==="forgot",a=P.prefs.lang;i.innerHTML=`
      ${g.flash?`<div class="auth-flash">${s(g.flash)}</div>`:""}
      <div class="auth-gate-wrap">
        <div class="auth-gate-left">
          <div class="auth-gate-hero">
            <div class="auth-gate-emblem">ض</div>
            <h1 class="auth-gate-title">Arabic Room</h1>
            <p class="auth-gate-subtitle">${s(q(a,"auth_subtitle"))}</p>
          </div>

          <div class="auth-lang-box">
            <div class="auth-lang-label">${s(q(a,"auth_choose_lang"))}</div>
            <div class="auth-lang-bar" role="group" aria-label="${s(q(a,"auth_choose_lang"))}">
              ${Xs.map(d=>`<button type="button" class="auth-lang-pill ${a===d.code?"active":""}" data-auth-lang="${d.code}">${s(d.native)}</button>`).join("")}
            </div>
          </div>
        </div>

        <section class="card auth-gate-card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">
              ${t?s(q(a,"auth_title_forgot")):e?s(q(a,"auth_title_signup")):s(q(a,"auth_title_signin"))}
            </h3>
            ${t?`<button class="btn outline sm" type="button" id="back-to-signin">${s(q(a,"auth_back_signin"))}</button>`:`<button class="btn outline sm" type="button" id="toggle-auth">
                     ${e?s(q(a,"auth_toggle_signin")):s(q(a,"auth_toggle_signup"))}
                   </button>`}
          </div>
          <p class="small muted" style="margin:0 0 14px">
            ${t?s(q(a,"auth_desc_forgot")):s(q(a,"auth_desc_signin"))}
          </p>
          ${t?"":`<button class="btn-google" type="button" id="google-auth-btn">
                   <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                     <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                     <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                     <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                     <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                   </svg>
                   <span>${s(q(a,"auth_btn_google"))}</span>
                 </button>
                 ${Ke()==="ios"?`<button class="btn-apple" type="button" id="apple-auth-btn" style="margin-top:8px">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                          </svg>
                          <span>Sign in with Apple</span>
                        </button>`:""}
                 <div class="auth-divider"><span>${s(q(a,"auth_or_email"))}</span></div>`}
          <form id="auth-form">
            ${e?`<div class="field"><label class="small">${s(q(a,"auth_label_name"))}</label><input name="full_name" required minlength="2" placeholder="Ясир Ахмадов" /></div>`:""}
            <div class="field"><label class="small">${s(q(a,"auth_label_email"))}</label><input name="email" type="email" required placeholder="name@example.com" /></div>
            ${t?"":`<div class="field"><label class="small">${s(q(a,"auth_label_pass"))}</label><input name="password" type="password" required minlength="6" placeholder="••••••••" /></div>`}
            <button class="btn" type="submit" style="width:100%">
              ${t?s(q(a,"auth_btn_forgot")):e?s(q(a,"auth_btn_signup")):s(q(a,"auth_btn_signin"))}
            </button>
            ${!e&&!t?`<div class="row" style="justify-content:space-between;margin-top:12px">
                     <button type="button" class="btn outline sm" id="goto-forgot">${s(q(a,"auth_forgot_link"))}</button>
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${s(q(a,"auth_privacy"))}</a>
                   </div>`:`<div style="text-align:center;margin-top:12px">
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${s(q(a,"auth_privacy"))}</a>
                   </div>`}
          </form>
        </section>
      </div>
    `,i.querySelectorAll("[data-auth-lang]").forEach(d=>{d.addEventListener("click",()=>{const n=d.dataset.authLang;if(n){P.prefs.lang=n;try{localStorage.setItem("arabic_room_prefs_v1",JSON.stringify(P.prefs)),localStorage.setItem("arabic_room_preauth_lang",n)}catch{}document.documentElement.lang=n,ee()}})}),i.querySelector("#google-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",P.prefs.lang)}catch{}const{error:l}=await fs("google");l&&(n.disabled=!1,g.flash=`Не удалось войти через Google: ${l}`,ee())}),i.querySelector("#apple-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",P.prefs.lang)}catch{}const{error:l}=await fs("apple");l&&(n.disabled=!1,g.flash=`Не удалось войти через Apple: ${l}`,ee())}),i.querySelector("#toggle-auth")?.addEventListener("click",()=>{g.authMode=g.authMode==="signin"?"signup":"signin",g.flash=null,ee()}),i.querySelector("#goto-forgot")?.addEventListener("click",()=>{g.authMode="forgot",g.flash=null,ee()}),i.querySelector("#back-to-signin")?.addEventListener("click",()=>{g.authMode="signin",g.flash=null,ee()}),i.querySelector("#guest-open-settings")?.addEventListener("click",$t),i.querySelector("#guest-open-live")?.addEventListener("click",()=>J("live"));return}i.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',Vn(i,{userId:g.userId,userEmail:g.userEmail,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onSignOut:async()=>{g.userId&&await Promise.all([Zs(g.userId),ea()]).catch(()=>{}),await x.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,yt(),at(),g.flash=q(P.prefs.lang,"auth_signed_out"),ee()},onOpenSettings:$t,onOpenLive:()=>J("live"),onOpenTeacher:()=>J("teacher"),onOpenAdmin:()=>J("admin"),onOpenTab:e=>{g.flash=null,J(e)},onOpenLesson:e=>{g.flash=null,xt(e,"profile")},onProfileRefresh:async()=>{await Ce()}})}function ul(i){if(g.profile?.role==="admin"){tl.mount(i,{profile:g.profile,onCurriculumChanged:async()=>{g.overview=await Yt(P.prefs.lang),g.progression=await st(g.overview,g.userId,g.profile)},onOpenExamsManager:()=>J("exams"),onOpenLiveConfig:()=>J("live"),onOpenPlatformSettings:$t});return}if(!g.userId){gt(i);return}Sa(i,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async i=>{const e=i.target;if(e.id==="auth-form"){i.preventDefault();const t=new FormData(e),a=String(t.get("email")||"").trim(),d=String(t.get("password")||""),n=String(t.get("full_name")||"").trim();if(g.authMode==="forgot"){const l=gs(),{error:r}=await x.auth.resetPasswordForEmail(a,{redirectTo:l});g.flash=r?`Не удалось отправить письмо: ${r.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",g.authMode="signin",ee();return}if(g.authMode==="signup"){const{error:l}=await x.auth.signUp({email:a,password:d,options:{emailRedirectTo:gs(),data:{full_name:n,lang:P.prefs.lang}}});g.flash=l?`Ошибка регистрации: ${l.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:l}=await x.auth.signInWithPassword({email:a,password:d});g.flash=l?`Ошибка входа: ${l.message}`:null}await ze()}else if(e.id==="new-password-form"){i.preventDefault();const t=new FormData(e),a=String(t.get("new_password")||""),d=String(t.get("confirm_password")||"");if(a.length<6){g.flash="Пароль должен содержать не менее 6 символов.",ee();return}if(a!==d){g.flash="Введённые пароли не совпадают.",ee();return}const{error:n}=await x.auth.updateUser({password:a});if(n){g.flash=`Ошибка обновления пароля: ${n.message}`,ee();return}g.passwordRecoveryMode=!1,g.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await ze()}else if(e.id==="join-group-form"){i.preventDefault();const t=new FormData(e),a=String(t.get("code")||"").trim();if(!a)return;const{error:d}=await x.rpc("join_group",{p_code:a});g.flash=d?`Ошибка: ${d.message}`:"Вы успешно присоединились к учебной группе!",await ze()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const i=xa(window.location.hash);i.practiceSub&&(g.practiceSubTab=i.practiceSub),g.tab!==i.tab&&(g.tab==="live"&&i.tab!=="live"&&De.unmount(),g.activeLesson=null,g.activeSkill=null,g.tab=i.tab,ee())});x.auth.onAuthStateChange((i,e)=>{if(i==="PASSWORD_RECOVERY"){g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",ee();return}i==="SIGNED_IN"&&e?.user&&(g.flash=null,window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),g.userId!==e.user.id&&ze())});ze();
