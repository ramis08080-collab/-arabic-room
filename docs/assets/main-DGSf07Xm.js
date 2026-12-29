import{f as ba,g as We,h as ya,p as as,i as is,j as ie,k as St,l as Bs,s as x,m as _e,a as j,n as we,q as De,r as et,e as s,t as A,I as re,v as vt,w as Ht,x as Wt,y as bt,z as Ds,A as _a,B as ns,C as ls,D as wa,E as $a,F as xa,G as ka,H as Sa,J as La,K as Ea,L as qa,c as pt,M as Aa,N as rs,O as Hs,P as Ut,Q as Ws,R as Ia,S as Ta,o as Us,T as Ca,U as Ma,b as Ra,V as Na,u as Gs,d as Vs,W as os,X as Oa,Y as ds}from"./ChatOverlay-C5lMbT29.js";const za=1200,Pa=12e3,ja=15e5,cs="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";function Lt(i){const e=new Uint8Array(i),t=32768;let a="";for(let d=0;d<e.length;d+=t){const n=e.subarray(d,Math.min(d+t,e.length));a+=String.fromCharCode.apply(null,Array.from(n))}return btoa(a)}class Fa{sharedAudio=null;sharedAudioUnlocked=!1;currentSource=null;audioCtx=null;activeCleanup=null;stopTimer=null;sequenceToken=0;lifecycleBound=!1;studioRate=1;fallbackTtsRate=.9;constructor(){this.bindLifecycleListeners()}bindLifecycleListeners(){if(this.lifecycleBound||typeof document>"u")return;this.lifecycleBound=!0;const e=()=>{if(document.visibilityState==="hidden")return;const t=this.audioCtx;t&&(t.state==="suspended"||t.state==="interrupted")&&t.resume().catch(()=>{})};document.addEventListener("visibilitychange",e),window.addEventListener("pageshow",e)}getSharedAudio(){if(typeof Audio>"u")return null;if(!this.sharedAudio){const e=new Audio;e.preload="auto",e.setAttribute?.("playsinline","true"),this.sharedAudio=e}return this.sharedAudio}unlockSharedAudioSync(){if(this.sharedAudioUnlocked)return;const e=this.getSharedAudio();if(e){this.sharedAudioUnlocked=!0;try{e.src=cs;const t=e.play();t&&typeof t.then=="function"&&t.then(()=>{e.src===cs&&e.pause()}).catch(()=>{this.sharedAudioUnlocked=!1})}catch{this.sharedAudioUnlocked=!1}}}createFreshAudioContext(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;if(this.audioCtx&&this.audioCtx.state!=="closed"){const t=this.audioCtx;this.audioCtx=null,t.close().catch(()=>{})}return this.audioCtx=new e,this.audioCtx}catch{return this.audioCtx=null,null}}ensureAudioContextSync(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;(!this.audioCtx||this.audioCtx.state==="closed")&&(this.audioCtx=new e);const t=this.audioCtx.state;return(t==="suspended"||t==="interrupted")&&this.audioCtx.resume().catch(()=>{}),this.audioCtx}catch{return null}}async resumeWithTimeout(e){const t=e.state;if(t==="running")return!0;if(t==="closed")return!1;try{return await Promise.race([e.resume().then(()=>e.state==="running"),new Promise(d=>window.setTimeout(()=>d(e.state==="running"),za))])}catch{return!1}}async getRunningAudioContext(){let e=this.ensureAudioContextSync();return e?await this.resumeWithTimeout(e)?e:(e=this.createFreshAudioContext(),e&&await this.resumeWithTimeout(e)?e:null):null}stopSharedAudioElement(){const e=this.sharedAudio;if(e)try{e.onended=null,e.onerror=null,e.onabort=null,e.oncanplay=null,e.pause()}catch{}}stop(){if(this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.currentSource){try{this.currentSource.onended=null,this.currentSource.stop(),this.currentSource.disconnect()}catch{}this.currentSource=null}if(this.stopSharedAudioElement(),ba(),this.activeCleanup){const e=this.activeCleanup;this.activeCleanup=null,e()}if("speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}async speakArabic(e,t="m",a,d=!0){this.stop(),We()!=="ios"&&this.unlockSharedAudioSync();const n=this.sequenceToken;return this.playSingleInternal(e,t,a,n,d)}playSrcViaHtmlAudio(e,t){if(t!==this.sequenceToken)return Promise.resolve("aborted");const a=this.getSharedAudio();return a?new Promise(d=>{let n=!1,r=null;const o=l=>{n||(n=!0,r!==null&&(window.clearTimeout(r),r=null),this.activeCleanup===c&&(this.activeCleanup=null),t===this.sequenceToken&&(a.onended=null,a.onerror=null,a.oncanplay=null),d(l))},c=()=>o("aborted");this.activeCleanup=c,r=window.setTimeout(()=>{this.stopSharedAudioElement(),o("failed")},Pa),a.onended=null,a.onerror=null,a.oncanplay=null;try{a.pause()}catch{}const p=Math.max(.5,Math.min(2,this.studioRate||1));a.src=e,a.playbackRate=p,a.oncanplay=()=>{r!==null&&(window.clearTimeout(r),r=null)},a.onended=()=>o("played"),a.onerror=()=>o("failed");const u=a.play();u&&typeof u.then=="function"&&u.then(()=>{this.sharedAudioUnlocked=!0,r!==null&&(window.clearTimeout(r),r=null)}).catch(()=>o("failed"))}):Promise.resolve("failed")}async playBufferViaWebAudio(e,t){const a=await this.getRunningAudioContext();if(t!==this.sequenceToken)return"aborted";if(!a)return"context_unavailable";let d;try{d=await a.decodeAudioData(e.slice(0))}catch{return"decode_failed"}return t!==this.sequenceToken?"aborted":!d||d.duration<=0?"decode_failed":new Promise(n=>{let r=!1;const o=m=>{if(!r){r=!0,this.activeCleanup===c&&(this.activeCleanup=null),h!==null&&(window.clearTimeout(h),h=null),this.currentSource===p&&(this.currentSource=null);try{p.onended=null,p.disconnect()}catch{}n(m)}},c=()=>o("aborted");this.activeCleanup=c;const p=a.createBufferSource();p.buffer=d;const u=Math.max(.5,Math.min(2,this.studioRate||1));p.playbackRate.value=u,p.connect(a.destination),this.currentSource=p;const l=Math.ceil(d.duration/u*1e3)+2500;let h=window.setTimeout(()=>o("played"),l);p.onended=()=>o("played");try{p.start(0)}catch{o("context_unavailable")}})}async playSingleInternal(e,t,a,d,n=!0){if(d===this.sequenceToken){if(a){let r=!1;const o=await ya(a);if(d!==this.sequenceToken)return;if(o){if(We()==="ios"){const u=Lt(o.buffer),l=await as(u,this.studioRate);if(l==="played"||l==="aborted"||d!==this.sequenceToken)return;l==="decode_failed"&&(r=!0,await is(a))}if(d!==this.sequenceToken)return;if(!r&&o.buffer.byteLength<=ja)try{const u=`data:${o.mime||"audio/mpeg"};base64,${Lt(o.buffer)}`,l=await this.playSrcViaHtmlAudio(u,d);if(l==="played"||l==="aborted"||d!==this.sequenceToken)return}catch{}if(d!==this.sequenceToken)return;if(!r){const u=await this.playBufferViaWebAudio(o.buffer,d);if(u==="played"||u==="aborted"||d!==this.sequenceToken)return;r=!0,await is(a)}}if(d!==this.sequenceToken)return;if(!ie())return n?this.speakWithBrowserTts(e,t,d):void 0;if(We()==="ios"){const u=await St(a,{bypassHttpCache:r});if(d!==this.sequenceToken)return;if(u){const l=await as(Lt(u.buffer),this.studioRate);if(l==="played"||l==="aborted"||d!==this.sequenceToken)return}}if(d!==this.sequenceToken)return;St(a,{bypassHttpCache:r});const c=await this.playSrcViaHtmlAudio(a,d);if(c==="played"||c==="aborted"||d!==this.sequenceToken)return;const p=await St(a,{bypassHttpCache:r});if(d!==this.sequenceToken)return;if(p){const u=await this.playBufferViaWebAudio(p.buffer,d);if(u==="played"||u==="aborted"||d!==this.sequenceToken)return}return n?this.speakWithBrowserTts(e,t,d):void 0}if(n)return this.speakWithBrowserTts(e,t,d)}}speakWithBrowserTts(e,t,a){return a!==this.sequenceToken||!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(d=>{let n=!1;const r=()=>{n||(n=!0,this.activeCleanup===r&&(this.activeCleanup=null),d())};this.activeCleanup=r;try{window.speechSynthesis.cancel();const o=e.replace(/___/g," ").trim(),c=new SpeechSynthesisUtterance(o);c.lang="ar-SA",c.rate=this.fallbackTtsRate,c.pitch=t==="f"?1.08:.98;const u=window.speechSynthesis.getVoices().filter(l=>l.lang.toLowerCase().startsWith("ar"));u.length>0&&(c.voice=u[0]),c.onend=r,c.onerror=r,window.speechSynthesis.speak(c)}catch{r()}})}async playDialogSequence(e,t){this.stop(),We()!=="ios"&&this.unlockSharedAudioSync();const a=this.sequenceToken;for(const d of e){if(a!==this.sequenceToken||(t(d.id),await this.playSingleInternal(d.ar_vocalized,d.voice,d.audio_url,a,!0),a!==this.sequenceToken))break;await new Promise(n=>{let r=!1;const o=()=>{r||(r=!0,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.activeCleanup===o&&(this.activeCleanup=null),n())};this.activeCleanup=o,this.stopTimer=window.setTimeout(o,300)})}a===this.sequenceToken&&t(null)}}const K=new Fa,Ba=/[\u061C\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,Da=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,Ha=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function Ks(i){return(i||"").replace(Da,"")}function ae(i,e="full"){return i?e==="plain"?Ks(i):e==="endings"?i.replace(Ha,""):i:""}function Se(i){return Ks((i||"").normalize("NFKC").replace(Ba,"")).replace(/[أإآٱ]/g,"ا").replace(/[ىی]/g,"ي").replace(/ک/g,"ك").replace(/[ةھہە]/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function Qs(i){return String(i).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}class Js{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;await Bs(!1),this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=t=>{t.data&&t.data.size>0&&this.chunks.push(t.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,t)=>{const a=this.mediaRecorder;if(!a){t(new Error("Запись не была запущена"));return}a.onstop=async()=>{const d=a.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const n=new Blob(this.chunks,{type:d}),r=await Wa(n,24e3),o=URL.createObjectURL(r.blob);e({blob:r.blob,url:o,durationSec:r.durationSec})}catch(n){t(n)}},a.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function Wa(i,e){const t=await i.arrayBuffer(),a=window.AudioContext||window.webkitAudioContext,d=new a;try{const n=await d.decodeAudioData(t.slice(0)),r=n.getChannelData(0),o=n.numberOfChannels>1?n.getChannelData(1):null,c=new Float32Array(n.length);for(let w=0;w<n.length;w++)c[w]=o?(r[w]+o[w])*.5:r[w];const p=n.sampleRate/e,u=Math.max(1,Math.round(c.length/p)),l=new Float32Array(u);for(let w=0;w<u;w++){const $=Math.min(c.length-1,Math.floor(w*p));l[w]=c[$]}const h=.012,m=Math.round(e*.08);let f=0,v=l.length-1;for(;f<v&&Math.abs(l[f])<h;)f++;for(;v>f&&Math.abs(l[v])<h;)v--;f=Math.max(0,f-m),v=Math.min(l.length-1,v+m);const _=v>f+400?l.subarray(f,v+1):l;let b=0;for(let w=0;w<_.length;w++){const $=Math.abs(_[w]);$>b&&(b=$)}const E=b>.02?Math.min(3.2,.89/b):1,k=Ua(_,e,E);return{blob:new Blob([k],{type:"audio/wav"}),durationSec:Number((_.length/e).toFixed(2))}}finally{await d.close().catch(()=>{})}}function Ua(i,e,t){const a=i.length*2,d=new ArrayBuffer(44+a),n=new DataView(d),r=(c,p)=>{for(let u=0;u<p.length;u++)n.setUint8(c+u,p.charCodeAt(u))};r(0,"RIFF"),n.setUint32(4,36+a,!0),r(8,"WAVE"),r(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,e,!0),n.setUint32(28,e*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),r(36,"data"),n.setUint32(40,a,!0);let o=44;for(let c=0;c<i.length;c++){const p=Math.max(-1,Math.min(1,i[c]*t));n.setInt16(o,p<0?p*32768:p*32767,!0),o+=2}return d}const Ga=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],us={3:8,5:12,7:15,10:20},it=20,Va={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function Ka(i,e){const t=Math.abs(i)%10,a=Math.abs(i)%100;return t===1&&a!==11?e[0]:t>=2&&t<=4&&(a<10||a>=20)?e[1]:e[2]}function Gt(i="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:i})}catch{return new Date().toISOString().slice(0,10)}}const Xs="arabic_room_fav_words_v1";function Je(){try{const i=localStorage.getItem(Xs);return i?new Set(JSON.parse(i)):new Set}catch{return new Set}}function Ys(i){try{localStorage.setItem(Xs,JSON.stringify([...i]))}catch{}}async function Vt(i,e,t){const a=!t,d=Je();return a?d.add(e):d.delete(e),Ys(d),i&&(a?await x.from("favorite_words").upsert({student_id:i,word_id:e}):await x.from("favorite_words").delete().eq("student_id",i).eq("word_id",e)),a}async function ps(i,e="Europe/Moscow",t=null){const a=Gt(e),d=j.prefs.lang,n=`srs_snap_v2:${i||"anon"}:${d}`,r=o=>({words:o.words,totalProgramWords:o.totalProgramWords,progressMap:new Map(o.progressEntries),favorites:new Set(o.favorites),todayStr:a,todayLog:o.todayStr===a?o.todayLog:null,todayTraining:o.todayStr===a?o.todayTraining:null,history:o.history});if(!ie()){const o=await we(n);return o?r(o):{words:[],totalProgramWords:0,progressMap:new Map,favorites:Je(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}try{const[o,c,p,u,l,h,m]=await Promise.all([De(()=>x.from("words").select("*").eq("status","published").order("id")),De(()=>x.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort").order("word_id")),x.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),x.from("chapters").select("id, module_id").eq("status","published"),x.from("modules").select("id, level_id").eq("status","published"),x.from("levels").select("id").eq("status","published"),d!=="ru"?De(()=>x.from("translations").select("entity_id, field, text").eq("entity_type","word").eq("lang",d).eq("status","published").in("field",["ru","text"]).order("id")):Promise.resolve({data:[],error:null})]);if(o.error)throw o.error;const f=new Map;for(const z of m.data??[])z.text&&(z.field==="text"||z.field==="ru")&&f.set(z.entity_id,z.text);const v=new Map((o.data??[]).map(z=>[z.id,f.has(String(z.id))?{...z,ru:f.get(String(z.id))}:z])),_=new Set((h.data??[]).map(z=>z.id)),b=new Set((l.data??[]).filter(z=>_.has(z.level_id)).map(z=>z.id)),E=new Set((u.data??[]).filter(z=>b.has(z.module_id)).map(z=>z.id)),k=(p.data??[]).filter(z=>E.has(z.chapter_id)),w=new Set(k.map(z=>z.id)),$=[],R=new Set,T=new Map;k.forEach((z,V)=>T.set(z.id,V));const P=(c.data??[]).filter(z=>w.has(z.lesson_id)).sort((z,V)=>(T.get(z.lesson_id)??9999)-(T.get(V.lesson_id)??9999)||z.sort-V.sort);for(const z of P){const V=v.get(z.word_id);V&&!R.has(V.id)&&(R.add(V.id),$.push(V))}const D=$.length,N=Kt();if(!i){const z=new Map;for(const q of N)z.set(q,{student_id:"guest",word_id:q,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:a,next_review:null,last_rating:2,learned_at:a,updated_at:a});return{words:t?$.filter(q=>t.has(q.id)||N.has(q.id)):$,totalProgramWords:D,progressMap:z,favorites:Je(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}const[I,y,S,L,F]=await Promise.all([De(()=>x.from("word_progress").select("*").eq("student_id",i).order("word_id")),De(()=>x.from("favorite_words").select("word_id").eq("student_id",i).order("word_id")),x.from("daily_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),x.from("training_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),x.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",i).order("reviewed_at",{ascending:!1}).limit(40)]),Y=new Map((I.data??[]).map(z=>[z.word_id,z])),oe=new Set((y.data??[]).map(z=>z.word_id));Ys(oe);const X=t?$.filter(z=>{if(t.has(z.id))return!0;const V=Y.get(z.id);return!!(V&&(V.stage>0||V.known))}):$,M={words:X,totalProgramWords:D,progressMap:Y,favorites:oe,todayStr:a,todayLog:S.data??null,todayTraining:L.data??null,history:F.data??[]};return et(n,{words:X,totalProgramWords:D,progressEntries:[...Y.entries()],favorites:[...oe],todayStr:a,todayLog:M.todayLog,todayTraining:M.todayTraining,history:M.history}),M}catch(o){const c=await we(n);if(c)return r(c);throw o}}function ms(i){return!!(i&&(i.stage>0||i.known))}function mt(i){return!!(i&&(i.stage>=3||i.known))}function Qa(i){return!!(i&&i.stage>=3)}function Rt(i){return!!(i&&i.stage>0&&(i.mistakes>=2||i.lapses>=1))}function Ue(i,e,t,a=999){return i.filter(d=>{const n=e.get(d.id);return!!(n&&n.stage>0&&n.next_review&&n.next_review<=t)}).sort((d,n)=>{const r=e.get(d.id),o=e.get(n.id),c=(r.next_review||"").localeCompare(o.next_review||"");return c!==0?c:(o.mistakes||0)-(r.mistakes||0)}).slice(0,a)}function nt(i,e,t,a=[]){const d=new Set(a),n=new Set;for(const o of i)ms(e.get(o.id))&&n.add(`${o.ar_plain}|${o.ru}`);const r=[];for(const o of i){if(r.length>=t)break;if(d.has(o.id)||ms(e.get(o.id)))continue;const c=`${o.ar_plain}|${o.ru}`;n.has(c)||(n.add(c),r.push(o))}return r}function Et(i,e){return nt(i,e,99999).length}function hs(i,e){return e>it?Math.max(3,Math.ceil(i/2)):i}function Nt(i,e){const t=[];return i.length>0&&t.push("intro","speak","practice"),e.length>0&&t.push("review"),i.length>0&&t.push("final"),t}function fs(i){const{words:e,progressMap:t,todayStr:a,todayLog:d}=i,n=new Set(d?.review_ids??[]),r=[],o=new Set,c=u=>{r.length>=10||o.has(u.id)||(o.add(u.id),r.push(u))},p=!!d?.completed_at;for(const u of e){const l=t.get(u.id);if(!l||l.stage<=0||l.first_seen!==a)continue;const h=l.learned_at?Date.now()-Date.parse(l.learned_at):0;(p||h>=4*3600*1e3)&&c(u)}for(const u of Ue(e,t,a,30))n.has(u.id)||c(u);for(const u of e)Rt(t.get(u.id))&&c(u);for(const u of e)i.favorites.has(u.id)&&(t.get(u.id)?.stage??0)>0&&c(u);return r}async function Ja(i){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}});return}try{const{error:e}=await x.rpc("set_daily_goal",{g:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}})}}async function Xa(i,e){const{data:t,error:a}=await x.rpc("start_day",{p_new:i,p_review:e});if(a)throw a;return t}async function Ya(i){const{data:e,error:t}=await x.rpc("day_step",{p_step:i});if(t)throw t;return e}async function Za(i){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}});return}try{const{error:e}=await x.rpc("mark_word_known",{p_word_id:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}})}}async function qt(i){if(i.length){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}});return}try{const{error:e}=await x.rpc("record_words",{items:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}})}}}async function ei(i){if(!ie())return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i};try{const{data:e,error:t}=await x.rpc("complete_day",{p_accuracy:i});if(t)throw t;return e}catch{return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i}}}async function ti(i,e){if(!ie())return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e};try{const{data:t,error:a}=await x.rpc("complete_training",{p_words:i,p_accuracy:e});if(a)throw a;return t}catch{return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e}}}function Te(i){const e=[...i];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function si(i,e,t){const a=t==="ar"?i.ar_vocalized:i.ru,d=Te(e.filter(o=>o.id!==i.id).map(o=>t==="ar"?o.ar_vocalized:o.ru).filter(o=>o&&o!==a)),n=[];for(const o of d)if(n.includes(o)||n.push(o),n.length>=3)break;const r=Te([a,...n]);return{options:r,correctIdx:r.indexOf(a)}}function He(i,e,t){const a=i==="listen"&&!e.audio_url?"ar2ru":i,{options:d,correctIdx:n}=si(e,t,a==="ru2ar"?"ar":"ru");return{kind:a,word:e,options:d,correctIdx:n}}class ai{recorder=new Js;clip=null;openDailyNorm(e){this.close();const t=this.createBackdrop(),a=new Map(e.allWords.map(v=>[v.id,v]));let d={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},n=d.accuracy??null;const r=v=>v.map(_=>a.get(_)).filter(_=>!!_),o=()=>{const v=Nt(d.new_ids,d.review_ids),_=v.find(k=>!d.steps[k]);if(!_){f();return}const b=v.indexOf(_)+1,E=v.length;if(_==="intro")h("intro",b,E);else if(_==="speak")h("speak",b,E);else if(_==="practice"){const k=r(d.new_ids),w=Te(k).map((R,T)=>He(T%2===0?"listen":"ar2ru",R,e.allWords)),$=Te(k).map(R=>He("ru2ar",R,e.allWords));w.length>1&&$[0]?.word.id===w[w.length-1]?.word.id&&$.push($.shift()),m("practice",[...w,...$],b,E,!1)}else if(_==="review"){const k=r(d.review_ids),w=["ar2ru","ru2ar","listen"],$=Te(k).map((R,T)=>He(w[T%3],R,e.allWords));m("review",$,b,E,!0)}else{const k=r(d.new_ids),w=Te(k).map($=>He("ru2ar",$,e.allWords));m("final",w,b,E,!1)}},c=async v=>{e.extraMode?d.steps[v]=!0:d=await Ya(v)},p=(v,_,b)=>{const E=Math.round((v-1)/Math.max(1,_)*100);return`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="${s(u("modal_close"))}">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${E}%"></i></div>
          <span class="small muted" style="font-weight:700">${v}/${_} · ${s(b)}</span>
        </div>
      `},u=v=>A(j.prefs.lang,v),l=v=>u(v==="intro"?"srs_step_intro":v==="speak"?"srs_step_speak":v==="practice"?"srs_step_practice":v==="review"?"srs_step_review":"srs_step_final"),h=(v,_,b)=>{let E=0;const k=()=>{const w=r(d.new_ids);if(E>=w.length){c(v).then(o);return}const $=w[E];this.clearClip(),t.innerHTML=`
          <div class="card srs-modal">
            ${p(_,b,l(v))}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${s(u(v==="intro"?"quiz_new_word":"quiz_pron_word"))} ${E+1} / ${w.length}
            </div>

            <div class="ar srs-big-word">${s(ae($.ar_vocalized,e.harakatMode))}</div>
            ${$.transcription?`<div class="small muted" style="text-align:center">[${s(vt($.transcription,j.prefs.lang))}]</div>`:""}
            <div class="srs-word-ru">${s($.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="${s(u("les_listen"))}">
                ${re}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${$.root?`<span class="small muted">${s(u("srs_root"))}: <b class="ar" style="font-size:18px">${s($.root)}</b></span>`:""}
              ${$.plural_ar?`<span class="small muted">${s(u("srs_plural"))}: <b class="ar" style="font-size:18px">${s(ae($.plural_ar,e.harakatMode))}</b></span>`:""}
            </div>

            ${v==="speak"?`
              <div class="speak-box" style="margin-bottom:14px">
                <p class="small muted" style="margin:0 0 10px">
                  ${s(u("quiz_speak_hint"))}
                </p>
                <button type="button" class="btn outline sm" id="srs-rec-btn">${s(u("quiz_rec_self"))}</button>
                <div id="srs-rec-slot" style="margin-top:10px"></div>
              </div>
            `:""}

            <div class="list-stack" style="margin-top:14px">
              <button type="button" class="btn" id="srs-card-next" style="width:100%">
                ${s(E+1<w.length?u("quiz_next"):u(v==="intro"?"quiz_to_speak":"quiz_to_practice"))}
              </button>
              ${v==="intro"&&!e.extraMode&&w.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       ${s(u("quiz_know_already"))}
                     </button>`:""}
            </div>
          </div>
        `,t.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),t.querySelector("#srs-say-word")?.addEventListener("click",()=>{K.speakArabic($.ar_vocalized,"m",$.audio_url)}),v==="intro"&&K.speakArabic($.ar_vocalized,"m",$.audio_url);const R=t.querySelector("#srs-rec-btn");R?.addEventListener("click",async()=>{if(this.recorder.isRecording){R.disabled=!0,R.textContent=u("quiz_rec_processing");try{this.clip=await this.recorder.stop();const T=t.querySelector("#srs-rec-slot");T&&this.clip&&(T.innerHTML=`<audio controls autoplay src="${s(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}R.disabled=!1,R.textContent=u("quiz_rec_again");return}try{K.stop(),await this.recorder.start(),R.textContent=u("quiz_rec_stop")}catch{R.textContent=u("quiz_rec_no_mic")}}),t.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{At([$.id]),await Za($.id),d.new_ids=d.new_ids.filter(T=>T!==$.id),k()}),t.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),E++,k()})};k()},m=(v,_,b,E,k)=>{this.mountQuizLoop({backdrop:t,questions:_,harakatMode:e.harakatMode,headerHtml:w=>p(b,E,`${l(v)} (${w+1}/${_.length})`),askSelfRating:k,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(w,$)=>{t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${s(u("quiz_saving"))}</p></div>`;const R=w.size,T=[...w.values()].filter(Boolean).length;if(v==="review"){const C=[...w.entries()].map(([P,D])=>({id:P,ok:D,r:D?$.get(P)??2:0}));await qt(C)}else if(v==="final"){n=R>0?Math.round(T/R*100):100;const C=[...w.entries()].map(([P,D])=>({id:P,ok:D,new:!0}));await qt(C)}await c(v),o()}})},f=async()=>{t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${s(u("srs_finishing_day"))}</p></div>`,At([...d.new_ids,...d.review_ids]);let v=e.currentStreak;!e.extraMode&&!d.completed_at&&(d=await ei(n??100),v=Math.max(1,e.currentStreak||1));const _=r(d.new_ids);t.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${s(e.extraMode?u("quiz_extra_done_title"):u("quiz_norm_done_title"))}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`${_.length}`:`${_.length} / ${d.review_ids.length}${d.accuracy!=null?` · ${d.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${v} ${s(u("home_unit_days"))}</span>
                   <span class="badge ok">+50 XP</span>
                 </div>`}

          ${_.length?`
            <h3 style="text-align:left;margin:20px 0 8px">${s(u("quiz_session_words"))}</h3>
            <div class="list-stack" style="text-align:left">
              ${_.map(b=>`
                <div class="admin-item-row" style="padding:10px 14px">
                  <div class="row">
                    <button type="button" class="icon-btn" data-done-say="${b.id}">${re}</button>
                    <b>${s(b.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${s(ae(b.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?`<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">${s(u("srs_extra_3"))}</button>`:""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">${s(u("set_done"))}</button>
          </div>
        </div>
      `,t.querySelectorAll("[data-done-say]").forEach(b=>{b.addEventListener("click",()=>{const E=a.get(Number(b.dataset.doneSay));E&&K.speakArabic(E.ar_vocalized,"m",E.audio_url)})}),t.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),t.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};o()}openWorkout(e){this.close();const t=this.createBackdrop(),a=["ar2ru","ru2ar","listen"],d=e.allWords.length>=4?e.allWords:e.targetWords,n=Te(e.targetWords).map((r,o)=>He(a[o%3],r,d));this.mountQuizLoop({backdrop:t,questions:n,harakatMode:e.harakatMode,headerHtml:r=>{const o=Math.round(r/Math.max(1,n.length)*100);return`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="${s(A(j.prefs.lang,"modal_close"))}">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${o}%"></i></div>
            <span class="small muted" style="font-weight:700">${r+1}/${n.length} · ${s(e.title)}</span>
          </div>
        `},askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(r,o)=>{const c=r.size,p=[...r.values()].filter(Boolean).length,u=c>0?Math.round(p/c*100):100,l=[...r.entries()].filter(([,m])=>m).map(([m])=>m);At(l.length>0?l:[...r.keys()]);const h=m=>A(j.prefs.lang,m);if(e.studentSignedIn){t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${s(h("quiz_saving"))}</p></div>`;const m=[...r.entries()].map(([f,v])=>({id:f,ok:v,r:v?o.get(f)??2:0}));await qt(m),e.isOfficialDailyTraining&&await ti(c,u)}t.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${s(e.title)} — ${s(h("quiz_done"))}</h2>
            <p class="muted" style="margin:0">${s(h("quiz_correct_of"))}: <b>${p}</b> / <b>${c}</b> · ${s(h("quiz_accuracy"))} <b>${u}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 XP</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">${s(h("set_done"))}</button>
          </div>
        `,t.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let t=0,a=null;const d=new Map,n=new Map,r=()=>{if(t>=e.questions.length){e.onComplete(d,n);return}const o=l=>A(j.prefs.lang,l),c=e.questions[t],p=a!==null,u=p&&a===c.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(t)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${s(c.kind==="listen"?o("quiz_listen_pick"):c.kind==="ar2ru"?o("quiz_pick_tr"):o("quiz_how_ar"))}
          </div>

          ${c.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${re}</button>
                 </div>`:c.kind==="ar2ru"?`<div class="ar srs-big-word">${s(ae(c.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${re} ${s(o("les_listen"))}</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${s(c.word.ru)}</div>`}

          <div class="options-grid">
            ${c.options.map((l,h)=>{let m="opt-btn";p&&(h===c.correctIdx?m+=" correct":h===a&&(m+=" wrong"));const f=/[\u0600-\u06FF]/.test(l),v=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(l);let _=s(l);if(f&&!v)_=`<span class="ar" dir="rtl" style="font-size:24px">${s(ae(l,e.harakatMode))}</span>`;else if(f){const b=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g,E=ae(l,e.harakatMode);let k="",w=0;for(const $ of E.matchAll(b)){const R=$.index??0;R>w&&(k+=s(E.slice(w,R))),k+=`<span class="ar-inline" dir="rtl">${s($[0])}</span>`,w=R+$[0].length}w<E.length&&(k+=s(E.slice(w))),_=k}return`
                  <button type="button" class="${m}" data-srs-opt="${h}" ${p?"disabled":""}>
                    ${_}
                  </button>
                `}).join("")}
          </div>

          ${p?e.askSelfRating&&u?`
                <div style="margin-top:16px;text-align:center">
                  <p class="small muted" style="margin:0 0 8px">
                    ${s(o("quiz_rate_prompt"))}
                  </p>
                  <div class="srs-rate-row">
                    <button type="button" class="btn outline sm" data-srs-rate="1">${s(o("quiz_rate_hard"))}</button>
                    <button type="button" class="btn sm" data-srs-rate="2">${s(o("quiz_rate_ok"))}</button>
                    <button type="button" class="btn gold sm" data-srs-rate="3">${s(o("quiz_rate_easy"))}</button>
                  </div>
                </div>
              `:`
                <div class="ex-footer">
                  <button type="button" class="btn" id="srs-q-next" style="width:100%">${s(o("quiz_next"))}</button>
                </div>
              `:""}
        </div>
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{K.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url)}),!p&&c.kind==="listen"&&K.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(l=>{l.addEventListener("click",()=>{a=Number(l.dataset.srsOpt);const h=a===c.correctIdx;d.has(c.word.id)?h||d.set(c.word.id,!1):d.set(c.word.id,h),K.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),r()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(l=>{l.addEventListener("click",()=>{n.set(c.word.id,Number(l.dataset.srsRate)),a=null,t++,r()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{a=null,t++,r()})};r()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),K.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const Ge=new ai,he=75,ii=.7,Zs="arabic_room_local_practiced_words_v1",ea="arabic_room_local_passed_exams_v1",ta="ar_placement_level_num";function Kt(){try{const i=localStorage.getItem(Zs);return i?new Set(JSON.parse(i).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function At(i){try{const e=Kt();for(const t of i)typeof t=="number"&&t>0&&e.add(t);localStorage.setItem(Zs,JSON.stringify([...e]))}catch{}}function sa(){try{const i=localStorage.getItem(ea);return i?new Set(JSON.parse(i).filter(Boolean)):new Set}catch{return new Set}}function ni(i){if(i)try{const e=sa();e.add(i),localStorage.setItem(ea,JSON.stringify([...e]))}catch{}}function li(){try{const i=localStorage.getItem(ta);if(i===null||i==="")return null;const e=Number(i);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function gs(i){try{localStorage.setItem(ta,String(i))}catch{}}async function Xe(i,e,t){const a=t?.role==="admin"||t?.role==="teacher",d=Ht(),n=new Map;for(const[S,L]of Object.entries(d)){const F=Number(S);Number.isFinite(F)&&n.set(F,{bestScore:L.best_score??0,golden:!!L.golden})}const r=Kt(),o=sa();let c={exams:[],lp:[],wp:[],att:[]};const p=`prog_snap:${e||"anon"}`;if(ie())try{const[S,L,F,Y]=await Promise.all([x.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?x.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?x.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?x.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);c={exams:S.data??[],lp:L.data??[],wp:F.data??[],att:Y.data??[]},et(p,c)}catch{c=await we(p)??c}else c=await we(p)??c;const u={data:c.exams};for(const S of c.lp){const L=n.get(S.lesson_id);n.set(S.lesson_id,{bestScore:Math.max(L?.bestScore??0,S.best_score??0),golden:!!(L?.golden||S.golden)})}for(const S of c.wp)(S.stage>0||S.known)&&r.add(S.word_id);for(const S of c.att)S.passed&&o.add(S.exam_id);const l=new Map,h=new Map,m=new Map,f=new Map,v=new Set,_=new Set,b=new Set,E=new Set,k=new Set(r);if(!i)return{bypassLocks:a,levels:l,modules:h,chapters:m,lessons:f,unlockedLevelIds:v,unlockedModuleIds:_,unlockedChapterIds:b,unlockedLessonIds:E,unlockedWordIds:k,practicedWordIds:r,passedExamIds:o,isExamUnlocked:()=>({unlocked:!0,reason:null})};const w=j.prefs.lang,$=S=>A(w,S);let R=u.data??[];if(w!=="ru"&&R.length>0){const{data:S}=await x.from("translations").select("entity_id, text").eq("entity_type","exam").eq("field","title").eq("lang",w).eq("status","published").in("entity_id",R.map(L=>L.id));if(S?.length){const L=new Map;for(const F of S)F.text&&L.set(F.entity_id,F.text);R=R.map(F=>({...F,title:L.get(F.id)??F.title}))}}const T=new Map,C=new Map,P=new Map;for(const S of R)S.scope==="chapter"&&S.chapter_id!==null&&!T.has(S.chapter_id)?T.set(S.chapter_id,S):S.scope==="module"&&S.module_id!==null&&!C.has(S.module_id)?C.set(S.module_id,S):S.scope==="level"&&S.level_id!==null&&!P.has(S.level_id)&&P.set(S.level_id,S);const D=new Map;for(const S of i.lessonWordLinks){const L=D.get(S.lesson_id)??[];L.push(S.word_id),D.set(S.lesson_id,L)}let N=null;if(t?.current_level_id){const S=i.levels.find(L=>L.id===t.current_level_id);S&&(N=S.number)}if(N===null){const S=li();S!==null&&(N=S)}const I=[...i.levels];for(let S=0;S<I.length;S++){const L=I[S],F=N!==null&&L.number<N;let Y=a||S===0||N!==null&&L.number<=N,oe=null;if(!Y&&S>0){const Z=I[S-1];l.get(Z.id)?.completed?Y=!0:oe=$("gate_open_after").replace("{name}",Z.title)}const X=i.modules.filter(Z=>Z.level_id===L.id);let M=0;for(let Z=0;Z<X.length;Z++){const te=X[Z];let ne=a||F,B=null;if(!ne)if(!Y)ne=!1,B=oe;else if(Z===0)ne=!0;else{const Q=X[Z-1],se=h.get(Q.id);se?.completed?ne=!0:se&&!se.chaptersOk?B=$("gate_open_after").replace("{name}",`${Q.title} (${se.chaptersCompleted}/${se.chaptersTotal})`):B=$("gate_open_after").replace("{name}",Q.title)}const xe=i.chapters.filter(Q=>Q.module_id===te.id);let fe=0;for(let Q=0;Q<xe.length;Q++){const se=xe[Q];let le=a||F,be=null;if(!le)if(!ne)le=!1,be=B;else if(Q===0)le=!0;else{const ge=xe[Q-1],ce=m.get(ge.id);if(ce?.completed)le=!0;else if(ce){const qe=[];ce.lessonsOk||qe.push(`${$("gate_ch_lessons")} ≥ ${he}% (${ce.lessonsPassed}/${ce.lessonsTotal})`),ce.wordsOk||qe.push(`${$("gate_ch_words")} 70% (${ce.wordsPracticed}/${ce.wordsRequired})`),!ce.examPassed&&ce.chapterExamId&&qe.push(`${$("gate_ch_exam")} ≥ 80%`),be=`${ge.title}: ${qe.join(" · ")}.`}}const $e=i.lessons.filter(ge=>ge.chapter_id===se.id);let ye=0;const Be=new Set;for(let ge=0;ge<$e.length;ge++){const ce=$e[ge],qe=D.get(ce.id)??[];for(const Ne of qe)Be.add(Ne);const es=n.get(ce.id),ts=es?.bestScore??0,va=!!es?.golden,ss=F||ts>=he;ss&&ye++;let Ae=a||F,kt=null;if(!Ae)if(!le)Ae=!1,kt=be;else if(ge===0)Ae=!0;else{const Ne=$e[ge-1];f.get(Ne.id)?.passed?Ae=!0:kt=$("gate_pass_lesson").replace("{name}",Ne.title).replace("{pct}",String(he))}if(Ae){E.add(ce.id);for(const Ne of qe)k.add(Ne)}f.set(ce.id,{lessonId:ce.id,chapterId:se.id,unlocked:Ae,lockReason:Ae?null:kt,passed:ss,golden:va,bestScore:ts})}const ue=[...Be],Jt=ue.filter(ge=>!r.has(ge)),Ee=ue.length,_t=F?Ee:Ee-Jt.length,Xt=Math.ceil(Ee*ii),fa=Ee>0?Math.round(_t/Ee*100):100,wt=F||Ee===0||_t>=Xt,$t=$e.length,xt=F||$t===0||ye>=$t,st=T.get(se.id)??null,ga=xt&&wt,Yt=F||!st||o.has(st.id),Zt=xt&&wt&&Yt;le&&b.add(se.id),Zt&&fe++,m.set(se.id,{chapterId:se.id,moduleId:te.id,unlocked:le,lockReason:le?null:be,lessonsPassed:ye,lessonsTotal:$t,lessonsOk:xt,wordIds:ue,unpracticedWordIds:Jt,wordsPracticed:_t,wordsRequired:Xt,wordsTotal:Ee,wordsPct:fa,wordsOk:wt,chapterExamId:st?.id??null,chapterExamTitle:st?.title??null,examReady:ga,examPassed:Yt,completed:Zt})}const ve=xe.length,Me=F||ve>0&&fe>=ve,Re=C.get(te.id)??null,tt=Me,O=F||!Re||o.has(Re.id),U=Me&&O;ne&&_.add(te.id),U&&M++,h.set(te.id,{moduleId:te.id,levelId:L.id,unlocked:ne,lockReason:ne?null:B,chaptersCompleted:fe,chaptersTotal:ve,chaptersOk:Me,moduleExamId:Re?.id??null,moduleExamTitle:Re?.title??null,examReady:tt,examPassed:O,completed:U})}const z=X.length,V=F||z>0&&M>=z,q=P.get(L.id)??null,W=V,G=F||!q||o.has(q.id),H=V&&G;Y&&v.add(L.id),l.set(L.id,{levelId:L.id,levelNumber:L.number,unlocked:Y,lockReason:Y?null:oe,modulesCompleted:M,modulesTotal:z,modulesOk:V,levelExamId:q?.id??null,levelExamTitle:q?.title??null,examReady:W,examPassed:G,completed:H})}return{bypassLocks:a,levels:l,modules:h,chapters:m,lessons:f,unlockedLevelIds:v,unlockedModuleIds:_,unlockedChapterIds:b,unlockedLessonIds:E,unlockedWordIds:k,practicedWordIds:r,passedExamIds:o,isExamUnlocked:S=>{if(a||S.scope==="placement"||S.scope==="group_custom")return{unlocked:!0,reason:null};if(o.has(S.id))return{unlocked:!0,reason:null};if(S.scope==="chapter"&&S.chapter_id!==null){const L=m.get(S.chapter_id);if(!L)return{unlocked:!0,reason:null};if(!L.unlocked)return{unlocked:!1,reason:$("gate_reach_ch")};if(!L.lessonsOk||!L.wordsOk){const F=[];return L.lessonsOk||F.push(`${$("gate_ch_lessons")} ≥ ${he}% (${L.lessonsPassed}/${L.lessonsTotal})`),L.wordsOk||F.push(`${$("gate_ch_words")} 70% (${L.wordsPracticed}/${L.wordsRequired})`),{unlocked:!1,reason:F.join(" · ")}}return{unlocked:!0,reason:null}}if(S.scope==="module"&&S.module_id!==null){const L=h.get(S.module_id);return L?L.unlocked?L.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`${$("gate_ch_lessons")} (${L.chaptersCompleted}/${L.chaptersTotal})`}:{unlocked:!1,reason:$("gate_reach_mod")}:{unlocked:!0,reason:null}}if(S.scope==="level"&&S.level_id!==null){const L=l.get(S.level_id);return L?!L.unlocked||!L.modulesOk?{unlocked:!1,reason:$("gate_complete_mods").replace("{done}",String(L.modulesCompleted)).replace("{tot}",String(L.modulesTotal))}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function vs(i){const e=[...new Set([...i.targetWordIds,...i.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:t}=await x.from("words").select("*").in("id",e).eq("status","published"),a=t??[];if(a.length===0)return;const d=new Map(a.map(r=>[r.id,r])),n=i.targetWordIds.map(r=>d.get(r)).filter(r=>!!r).slice(0,14);n.length!==0&&Ge.openWorkout({title:i.title,targetWords:n,allWords:a.length>=4?a:n,harakatMode:i.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:i.studentSignedIn,onFinished:i.onFinished})}const je={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",grammar:"📘 Грамматика (выбор и пропуски)",translate:"🌍 Перевод предложений (русский → арабский)",ar2ru:"📖 Словарь (арабский → русский и пары)",reading:"📄 Чтение и понимание текста",listen_pick:"🎧 Аудирование (Уровни 0–2)",build_sentence:"🧱 Сборка предложений (Уровни 0–2)",ru2ar:"🌍 Перевод (русский → арабский)",cards:"🧩 Интерактивный тест по уроку (микс)"},ri=["written","mix","grammar","translate","ar2ru","reading","listen_pick","build_sentence"];function lt(i){return i==="male"?"Мужская группа":i==="female"?"Женская группа":"Общая группа"}async function aa(i,e){let t=x.from("groups").select("*").order("created_at",{ascending:!1});e||(t=t.eq("teacher_id",i));const{data:a,error:d}=await t;if(d)throw d;return a??[]}async function oi(i){const{data:e,error:t}=await x.from("groups").insert({teacher_id:i.teacherId,name:i.name.trim(),section:i.section,current_level_id:i.currentLevelId}).select("*").single();if(t)throw t;return e}async function bs(i,e){const{error:t}=await x.from("groups").update(e).eq("id",i);if(t)throw t;e.name&&await x.from("chat_rooms").update({title:e.name.trim()}).eq("group_id",i)}async function di(i){const{error:e}=await x.from("groups").delete().eq("id",i);if(e)throw e}async function ci(i){const{data:e,error:t}=await x.rpc("regenerate_group_invite_code",{p_group_id:i});if(t)throw t;return String(e||"")}async function ui(i,e){const{error:t}=await x.from("group_members").delete().eq("group_id",i).eq("student_id",e);if(t)throw t}async function ia(i,e){const{error:t}=await x.rpc("teacher_set_student_level",{p_student_id:i,p_level_id:e});if(t)throw t}async function pi(i,e){const{data:t,error:a}=await x.rpc("teacher_set_group_students_level",{p_group_id:i,p_level_id:e});if(a)throw a;return Number(t??0)}async function mi(i,e){const{data:t,error:a}=await x.rpc("teacher_rename_student",{p_student_id:i,p_full_name:e});if(a)throw a;return String(t??e)}async function hi(i,e,t){const{error:a}=await x.rpc("teacher_transfer_student_group",{p_student_id:i,p_from_group_id:e,p_to_group_id:t});if(a)throw a}async function Ot(i){const{data:e,error:t}=await x.rpc("get_group_gradebook",{p_group_id:i});if(t)throw t;return Array.isArray(e)?e:[]}async function fi(i){const{data:e,error:t}=await x.from("assignments").select("*").eq("group_id",i).order("created_at",{ascending:!1});if(t)throw t;return e??[]}async function gi(i){const{data:e,error:t}=await x.rpc("create_group_assignment",{p_group_id:i.groupId,p_lesson_id:i.lessonId,p_title:i.title,p_type:i.type,p_question_count:i.questionCount,p_instructions:i.instructions||null,p_due_date:i.dueDate||null,p_ref_body:i.refBody||null,p_notify:i.notify,p_lesson_ids:i.lessonIds&&i.lessonIds.length>0?i.lessonIds:null});if(t)throw t;return e}async function vi(i){const{error:e}=await x.from("assignments").delete().eq("id",i);if(e)throw e}async function bi(i){const[e,t]=await Promise.all([x.from("submissions").select("*, profiles(full_name)").eq("assignment_id",i).order("submitted_at",{ascending:!1}),x.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",i).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(t.error)throw t.error;return{quiz:e.data??[],written:t.data??[]}}async function yi(i){const{data:e,error:t}=await x.rpc("review_written_homework",{p_submission_id:i.submissionId,p_status:i.status,p_comment:i.comment});if(t)throw t;return e}async function _i(i,e){const{error:t}=await x.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",i);if(t)throw t}async function na(i){if(!i.length)return[];const e=[];for(const t of i){const{data:a}=await x.storage.from("homework").createSignedUrl(t,3600);if(a?.signedUrl){const d=t.split("/");e.push({path:t,url:a.signedUrl,name:d[d.length-1]||"Файл"})}}return e}async function zt(i){const{data:e,error:t}=await x.rpc("send_teacher_message",{p_title:i.title,p_body:i.body,p_audience:i.audience,p_audience_ref:i.audienceRef,p_assignment_id:null});if(t)throw t;return(async()=>{try{let a=[];if(i.audience==="student"&&i.audienceRef)a=[i.audienceRef];else if(i.audience==="group"&&i.audienceRef){const{data:d}=await x.from("group_members").select("student_id").eq("group_id",i.audienceRef);a=(d??[]).map(n=>n.student_id)}a.length>0&&await x.functions.invoke("send-push",{body:{student_ids:a,title:i.title,body:i.body,data:{target:"notifications",audience:i.audience}}})}catch{}})(),Number(e??0)}async function wi(i){const{data:e,error:t}=await x.from("messages").select("*").eq("sender_id",i).order("created_at",{ascending:!1}).limit(25);if(t)throw t;return e??[]}async function $i(i){const{data:e,error:t}=await x.from("group_members").select("group_id, groups(*)").eq("student_id",i);if(t)throw t;const a=[];for(const m of e??[])m.groups&&!m.groups.archived_at&&a.push(m.groups);if(!a.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const d=a.map(m=>m.id),[n,r,o,c]=await Promise.all([x.from("assignments").select("*").in("group_id",d).order("created_at",{ascending:!1}),x.from("submissions").select("*").eq("student_id",i),x.from("written_subs").select("*").eq("student_id",i),x.from("assignment_refs").select("assignment_id, body")]),p=n.data??[],u={};for(const m of r.data??[])u[m.assignment_id]=m;const l={};for(const m of o.data??[])l[m.assignment_id]=m;const h={};for(const m of c.data??[])m.body&&(h[m.assignment_id]=m.body);return{groups:a,assignments:p,quizSubs:u,writtenSubs:l,refs:h}}async function xi(i){const{error:e}=await x.rpc("leave_group",{p_group_id:i});if(e)throw e}async function ki(i){const{data:e,error:t}=await x.rpc("get_homework_questions",{p_assignment_id:i});if(t)throw t;return e??[]}async function Si(i,e,t){const{data:a,error:d}=await x.rpc("submit_homework_quiz",{p_assignment_id:i,p_score:Math.round(e),p_answers:t??[]});if(d)throw d;return a}async function Li(i,e,t){const a=Array.from(t).slice(0,10),d=[];for(let n=0;n<a.length;n++){const r=a[n],o=r.name.replace(/[^a-zA-Z0-9._-]/g,"_"),c=`${i}/${e}/${Date.now()}_${n+1}_${o}`,{error:p}=await x.storage.from("homework").upload(c,r,{upsert:!0,contentType:r.type||"image/jpeg"});if(p)throw p;d.push(c)}return d}async function Ei(i){const{data:e,error:t}=await x.rpc("submit_written_homework",{p_assignment_id:i.assignmentId,p_note:i.note,p_files:i.files});if(t)throw t;return e}async function qi(i){const{data:e,error:t}=await x.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",i).order("message_id",{ascending:!1}).limit(30);if(t)throw t;const a=[];for(const d of e??[])d.messages&&a.push({message_id:d.message_id,read_at:d.read_at,title:d.messages.title,body:d.messages.body,audience_label:d.messages.audience_label,assignment_id:d.messages.assignment_id,created_at:d.messages.created_at});return a.sort((d,n)=>d.created_at<n.created_at?1:-1),a}async function It(i){await x.rpc("mark_message_read",{p_message_id:i})}async function Ai(){await x.rpc("mark_all_messages_read")}async function Ii(i){const{error:e}=await x.rpc("delete_my_notification",{p_message_id:i});if(e)throw e}async function Ti(){const{error:i}=await x.rpc("clear_my_notifications");if(i)throw i}const Pt=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function Le(i){const{data:e}=await x.from("lessons").select("content_version").eq("id",i).maybeSingle();e&&await x.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",i)}async function ys(i){const e=String(i.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),t=`human/${i.targetKind}/${e}.${i.ext}`,a=await x.storage.from("audio").upload(t,i.fileOrBlob,{contentType:i.contentType,upsert:!0});if(a.error)throw a.error;const d=`${x.storage.from("audio").getPublicUrl(t).data.publicUrl}?v=${Date.now()}`;if(i.targetKind==="w"){const{error:n}=await x.from("words").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="we"){const{error:n}=await x.from("word_examples").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="l"){const{error:n}=await x.from("dialog_lines").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="ex"){const{error:n}=await x.from("exercises").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="source"){const{error:n}=await x.from("islamic_sources").update({audio_url:d}).eq("id",String(i.targetId));if(n)throw n}else if(i.targetKind==="alpha"&&i.lessonId&&i.alphaKey){const{data:n,error:r}=await x.from("lesson_sections").select("id, config").eq("lesson_id",i.lessonId).eq("kind","alphabet").maybeSingle();if(r)throw r;if(n){const o=n.config||{},c={...o.audio_map||{},[i.alphaKey]:d},{error:p}=await x.from("lesson_sections").update({config:{...o,audio_map:c}}).eq("id",n.id);if(p)throw p}}return i.lessonId&&await Le(i.lessonId),d}async function jt(i){const{data:e,error:t}=await x.functions.invoke("tts",{body:i});if(t)throw new Error(t.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function _s(){const[i,e,t,a,d]=await Promise.all([x.from("levels").select("*").order("sort").order("number"),x.from("modules").select("*").order("sort").order("number"),x.from("chapters").select("*").order("sort").order("number"),x.from("lessons").select("*").order("sort").order("number"),x.from("characters").select("*").order("id")]);if(i.error)throw i.error;return{levels:i.data??[],modules:e.data??[],chapters:t.data??[],lessons:a.data??[],characters:d.data??[]}}async function Ci(){const[i,e]=await Promise.all([x.from("islamic_sources").select("*").order("created_at",{ascending:!1}),x.from("content_source_links").select("*").order("id",{ascending:!1})]);if(i.error)throw i.error;return{sources:i.data??[],links:e.data??[]}}async function Mi(){const[i,e]=await Promise.all([x.from("languages").select("*").order("sort"),x.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(i.error)throw i.error;return{languages:i.data??[],translations:e.data??[]}}async function Ri(){const[i,e,t,a,d,n,r,o]=await Promise.all([x.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),x.from("levels").select("id",{count:"exact",head:!0}),x.from("modules").select("id",{count:"exact",head:!0}),x.from("chapters").select("id",{count:"exact",head:!0}),x.from("lessons").select("id",{count:"exact",head:!0}),x.from("words").select("id",{count:"exact",head:!0}),x.from("exercises").select("id",{count:"exact",head:!0}),x.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:i.data??[],counts:{levels:e.count??0,modules:t.count??0,chapters:a.count??0,lessons:d.count??0,words:n.count??0,exercises:r.count??0,verifiedSources:o.count??0}}}async function Ni(i,e){const{error:t}=await x.from("profiles").update({role:e}).eq("id",i);if(t)throw t}const Oi=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat"]),zi=new Set(["listening","speaking","reading","writing","grammar_vocab"]),Pi=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function ji(i){const e=i.replace(/\r\n/g,`
`).split(`
`).map(r=>r.trim()).filter(r=>r.length>0);if(e.length<2)return[];const t=e[0],a=t.split(";").length>t.split(",").length?";":",",d=r=>{const o=[];let c="",p=!1;for(let u=0;u<r.length;u++){const l=r[u];l==='"'?p&&r[u+1]==='"'?(c+='"',u++):p=!p:l===a&&!p?(o.push(c.trim()),c=""):c+=l}return o.push(c.trim()),o},n=d(t).map(r=>r.replace(/^\uFEFF/,"").trim());return e.slice(1).map(r=>{const o=d(r),c={};return n.forEach((p,u)=>{p&&(c[p]=o[u]??"")}),c})}function Fi(i,e,t){let a=[];if(e==="json"){const r=JSON.parse(t);if(!Array.isArray(r))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");a=r}else if(a=ji(t),!a.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const d=a.map((r,o)=>{const c=[],p=o+1;if(i==="words"){const v=String(r.ar_vocalized??r.ar??"").trim(),_=String(r.ru??"").trim(),b=String(r.part_of_speech??"").trim()||null,E=String(r.gender??"").trim()||null;return v?/[\u0600-\u06FF]/.test(v)||c.push("Поле ar_vocalized не содержит арабских букв"):c.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),_||c.push("Отсутствует русский перевод (ru)"),b&&!Pi.has(b)&&c.push(`Недопустимая часть речи: ${b}`),E&&E!=="m"&&E!=="f"&&c.push("Пол (gender) должен быть m, f или пустым"),{rowNum:p,valid:c.length===0,errors:c,summaryAr:v||"—",summaryRu:_||"—",normalized:{ar_vocalized:v,ru:_,transcription:String(r.transcription??"").trim()||null,part_of_speech:b,gender:E,plural_ar:String(r.plural_ar??"").trim()||null,root:String(r.root??"").trim()||null,grammar_notes:String(r.grammar_notes??"").trim()||null,tts_hint:String(r.tts_hint??"").trim()||null,status:r.status==="published"||r.status==="reviewed"?r.status:"published"}}}if(i==="dialog_lines"){const v=String(r.ar_vocalized??r.ar??"").trim(),_=String(r.ru??"").trim(),b=String(r.speaker_slot??"a").trim(),E=String(r.voice??"m").trim();return v||c.push("Отсутствует арабская реплика (ar_vocalized)"),_||c.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(b)||c.push("speaker_slot должен быть a, b, c или narrator"),E!=="m"&&E!=="f"&&c.push("voice должен быть m или f"),{rowNum:p,valid:c.length===0,errors:c,summaryAr:v||"—",summaryRu:_||"—",normalized:{speaker_slot:b,speaker_name_ar:String(r.speaker_name_ar??"").trim()||null,voice:E,ar_vocalized:v,ru:_,tts_hint:String(r.tts_hint??"").trim()||null,sort:Number(r.sort??p)}}}const u=String(r.type??"").trim(),l=String(r.skill??"grammar_vocab").trim(),h=String(r.prompt_ru??"").trim(),m=String(r.prompt_ar??"").trim()||null;let f={};if(Oi.has(u)||c.push(`Неизвестный тип упражнения: "${u}"`),zi.has(l)||c.push(`Неизвестный навык (skill): "${l}"`),h||c.push("Отсутствует формулировка задания (prompt_ru)"),typeof r.payload=="object"&&r.payload!==null)f=r.payload;else if(typeof r.payload=="string"&&r.payload.trim())try{f=JSON.parse(r.payload)}catch{c.push("Поле payload содержит некорректный JSON")}else typeof r.options=="string"&&r.options.trim()&&(f={options:r.options.split("|").map(v=>v.trim()),correct:Number(r.correct??0)});return{rowNum:p,valid:c.length===0,errors:c,summaryAr:m||u,summaryRu:h||"—",normalized:{type:u,skill:l,prompt_ru:h,prompt_ar:m,payload:f,explanation:String(r.explanation??"").trim()||null,difficulty:Number(r.difficulty??1),status:"published",sort:Number(r.sort??p)}}}),n=d.filter(r=>r.valid).length;return{kind:i,total:d.length,validCount:n,errorCount:d.length-n,rows:d}}async function Bi(i,e,t){if(t.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const a=t.rows.map(r=>r.normalized);if(!a.length)return 0;if(t.kind==="words"){const{data:r,error:o}=await x.from("words").insert(a).select("id");if(o)throw o;const c=(r??[]).map((p,u)=>({lesson_id:i,word_id:p.id,is_new:!0,sort:u+1}));if(c.length){const{error:p}=await x.from("lesson_words").insert(c);if(p)throw p}return await Le(i),c.length}if(t.kind==="dialog_lines"){const r=a.map(c=>({...c,lesson_id:i,section_id:e})),{error:o}=await x.from("dialog_lines").insert(r);if(o)throw o;return await Le(i),r.length}const d=a.map(r=>({...r,lesson_id:i,section_id:e})),{error:n}=await x.from("exercises").insert(d);if(n)throw n;return await Le(i),d.length}function Ve(i){return i?i.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':i.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':i.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class Di{recorder=new Js;clip=null;timerHandle=null;elapsedSec=0;open(e,t){this.close();const a=document.createElement("div");a.className="studio-backdrop",a.id="arabic-room-audio-studio";let d=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",n="-12%",r=e.currentTtsHint??"",o="",c=!1;const p=()=>{a.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${s(e.label)}</b>
              ${Ve(e.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${s(e.arText)}</div>
            ${e.currentAudioUrl?`<button type="button" class="btn outline sm" id="studio-play-current">
                     ${re} <span>Прослушать текущую запись</span>
                   </button>`:""}
          </div>

          ${o?`<div class="studio-status">${s(o)}</div>`:""}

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
                  <audio controls src="${s(this.clip.url)}" style="width:100%;height:38px"></audio>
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
                    value="${s(r)}"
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
                      ${Pt.map(f=>`<option value="${s(f.id)}" ${f.id===d?"selected":""}>${s(f.label)}</option>`).join("")}
                    </select>
                    <button type="button" class="btn outline sm" id="studio-audition-voice" title="Послушать образец голоса диктора">
                      ${re} Образец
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
      `,a.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),a.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&K.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const u=a.querySelector("#studio-tts-hint");u?.addEventListener("input",()=>{r=u.value}),a.querySelector("#ins-ana")?.addEventListener("click",()=>{r=(r?r+" ":"")+"{ph:ˈʔa.na|أَنَا}",p()}),a.querySelector("#ins-break")?.addEventListener("click",()=>{r=r+"{br:240}",p()}),a.querySelector("#ins-clear")?.addEventListener("click",()=>{r="",p()});const l=a.querySelector("#studio-voice-sel");l?.addEventListener("change",()=>{d=l.value}),a.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const f=Pt.find(v=>v.id===d);f&&K.speakArabic("",f.gender,f.sampleUrl,!1)});const h=a.querySelector("#studio-rate-sel");h?.addEventListener("change",()=>{n=h.value}),a.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{o="Обработка и нормализация WAV…",p(),this.clip=await this.recorder.stop(),o="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(f){o=`Ошибка обработки записи: ${f.message}`}p();return}try{K.stop(),await this.recorder.start(),this.elapsedSec=0,o="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,p()},1e3),p()}catch(f){o=`Не удалось получить доступ к микрофону: ${f.message}`,p()}}),a.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){c=!0,o="Загрузка живой записи WAV в Supabase Storage…",p();try{const f=await ys({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=f,o="✓ Живая запись диктора сохранена и подключена к уроку!",c=!1,p(),t(f)}catch(f){c=!1,o=`Ошибка сохранения: ${f.message}`,p()}}});const m=a.querySelector("#studio-file-input");m?.addEventListener("change",async()=>{const f=m.files?.[0];if(f){c=!0,o=`Загрузка файла «${f.name}» в Supabase Storage…`,p();try{const v=(f.name.split(".").pop()||"mp3").toLowerCase(),_=await ys({fileOrBlob:f,ext:v,contentType:f.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=_,o="✓ Аудиофайл успешно загружен и привязан к уроку!",c=!1,p(),t(_)}catch(v){c=!1,o=`Ошибка загрузки файла: ${v.message}`,p()}}}),a.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{c=!0,o="Генерация озвучки через облачный Azure Neural TTS…",p();try{const f=`${e.kind}:${e.id}`,v=await jt({item:f,tts_hint:r,voice_override:d,rate:n});if(v.errors.length)throw new Error(v.errors.join("; "));const _=v.urls[f];_&&(e.currentAudioUrl=_,e.currentTtsHint=r||null,K.speakArabic(e.arText,e.defaultGender||"m",_,!1),t(_)),c=!1,o="✓ Новая озвучка сгенерирована и воспроизводится!",p()}catch(f){c=!1,o=`Ошибка синтеза TTS: ${f.message}`,p()}})};document.body.appendChild(a),p()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const Oe=new Di;class Hi{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,t){const a=t.profile?.role;if(a!=="admin"&&a!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const d=a==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const n=await _s();if(!this.selectedLessonId&&n.lessons.length>0){const o=n.lessons.find(c=>c.lesson_type==="standard")||n.lessons[0];this.selectedLessonId=o.id}const r=async()=>{const o=await _s(),c=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",d],["sources","🕌 Исламские источники",d],["translations","🌍 Переводы",d],["import","📥 Массовый импорт (Dry-Run)",d],["stats","📊 Статистика и роли",d]];e.innerHTML=`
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
            ${c.filter(([,,u])=>u).map(([u,l])=>`<button type="button" class="ltab ${this.tab===u?"active":""}" data-admin-tab="${u}">${l}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>t.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>t.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>t.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(u=>{u.addEventListener("click",()=>{K.stop(),this.tab=u.dataset.adminTab||"lesson_studio",this.flash=null,r()})});const p=e.querySelector("#admin-tab-slot");p&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(p,o,d,t,r):this.tab==="tree"?this.renderTreeTab(p,o,t,r):this.tab==="sources"?await this.renderSourcesTab(p,o.lessons,t.profile?.id||null,r):this.tab==="translations"?await this.renderTranslationsTab(p,r):this.tab==="import"?this.renderImportTab(p,o.lessons,t,r):this.tab==="stats"&&await this.renderStatsTab(p,t.profile?.id||"",o.levels,r))};await r()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${s(n.message)}</p></div>`}}async renderLessonStudioTab(e,t,a,d,n){if(!t.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const r=t.lessons.find(m=>m.id===this.selectedLessonId)||t.lessons[0];this.selectedLessonId=r.id,this.bundle=await Wt(r,!0);const o=this.bundle,p=o.sections.find(m=>m.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${t.lessons.map(m=>`<option value="${m.id}" ${m.id===r.id?"selected":""}>[${m.status.toUpperCase()}] #${m.id} · ${s(m.title)}</option>`).join("")}
            </select>
          </div>

          <div class="row">
            ${a?`
              <select id="adm-lesson-status" class="admin-select">
                <option value="draft" ${r.status==="draft"?"selected":""}>Статус: Черновик (draft)</option>
                <option value="reviewed" ${r.status==="reviewed"?"selected":""}>Статус: Проверен (reviewed)</option>
                <option value="published" ${r.status==="published"?"selected":""}>Статус: Опубликован (published)</option>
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
            ${Pt.map(m=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${s(m.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${s(m.sampleUrl)}">${re} Слушать</button>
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
            ${Object.entries(p).map(([m,f])=>`
              <div class="row" style="gap:6px;padding:6px 10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <button type="button" class="icon-btn" data-quick-play="${s(f)}" title="Слушать">${re}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${s(m)}</span>
                ${f.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${s(m)}" data-alpha-url="${s(f)}">🎙</button>
              </div>
            `).join("")}
          </div>
        </section>
      `:""}

      <!-- Реплики диалога -->
      <section class="card" style="margin-bottom:16px">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📖 Диалоги и тексты урока (${o.lines.length} реплик)</h3>
        </div>

        <div class="list-stack">
          ${o.lines.map(m=>`
            <div class="admin-item-row">
              <div style="flex:1;min-width:260px">
                <div class="row" style="gap:8px;margin-bottom:4px">
                  <span class="badge">Реплика #${m.sort} · ${m.voice==="f"?"Жен.":"Муж."}</span>
                  ${Ve(m.audio_url)}
                  ${m.tts_hint?`<span class="badge" title="${s(m.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${s(m.ar_vocalized)}</div>
                <div class="small muted">${s(m.ru)}</div>
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-line="${m.id}" title="Слушать текущую запись">${re}</button>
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
                    ${o.sections.filter(m=>m.kind==="dialog"||m.kind==="text").map(m=>`<option value="${m.id}">${s(m.title)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${t.characters.map(m=>`<option value="${m.id}" data-gender="${m.gender}">${s(m.name_ru)} (${s(m.name_ar)})</option>`).join("")}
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
        <h3 style="margin:0 0 10px">🔤 Словарь урока (${o.words.length} слов)</h3>
        <div class="list-stack">
          ${o.words.map(m=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:8px;margin-bottom:2px">
                  ${m.part_of_speech?`<span class="badge">${s(bt(m.part_of_speech))}</span>`:""}
                  ${m.root?`<span class="badge ar">${s(m.root)}</span>`:""}
                  ${Ve(m.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${s(m.ar_vocalized)}</span>
                  <span>— <b>${s(m.ru)}</b></span>
                  ${m.transcription?`<span class="small muted">[${s(m.transcription)}]</span>`:""}
                </div>
                ${m.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${m.examples.map(f=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${s(f.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${f.id}" data-we-ar="${s(f.ar_vocalized)}" data-we-url="${s(f.audio_url||"")}">🎙 пример</button>
                                </span>`).join("")}
                       </div>`:""}
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-word="${m.id}" title="Слушать слово">${re}</button>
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
        <h3 style="margin:0 0 10px">🧩 Упражнения урока (${o.exercises.length})</h3>
        <div class="list-stack">
          ${o.exercises.map(m=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:6px;margin-bottom:2px">
                  <span class="badge">${s(m.type)} · ${s(m.skill)}</span>
                  ${m.audio_url?Ve(m.audio_url):""}
                </div>
                <div style="font-weight:700">${s(m.prompt_ru)}</div>
                ${m.prompt_ar?`<div class="ar" style="font-size:21px">${s(m.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${m.audio_url?`<button type="button" class="icon-btn" data-quick-play="${s(m.audio_url)}">${re}</button>`:""}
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
    `;const u=e.querySelector("#adm-lesson-picker");u?.addEventListener("change",()=>{this.selectedLessonId=Number(u.value),n()});const l=e.querySelector("#adm-lesson-status");l?.addEventListener("change",async()=>{const m=l.value,{error:f}=await x.from("lessons").update({status:m}).eq("id",r.id);f?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${f.message}`:(this.flash=`Статус урока обновлён на «${m}».`,await d.onCurriculumChanged()),n()});const h=async m=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await n();try{const f=await jt({lesson_id:r.id,force:m});this.flash=f.errors.length?`Озвучено: ${f.done}, ошибки: ${f.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${f.done}!`,await d.onCurriculumChanged()}catch(f){this.flash=`Ошибка пакетной озвучки: ${f.message}`}await n()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>h(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>h(!0)),e.querySelectorAll("[data-audition-url]").forEach(m=>{m.addEventListener("click",()=>{K.speakArabic("","m",m.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(m=>{m.addEventListener("click",()=>{K.speakArabic("","m",m.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.openAlphaStudio||"",v=m.dataset.alphaUrl||null;Oe.open({kind:"alpha",id:`l${r.id}_${f}`,label:`Буква / слог «${f}»`,arText:f,currentAudioUrl:v,lessonId:r.id,alphaKey:f},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-play-line]").forEach(m=>{m.addEventListener("click",()=>{const f=o.lines.find(v=>v.id===Number(m.dataset.playLine));f&&K.speakArabic(f.ar_vocalized,f.voice,f.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(m=>{m.addEventListener("click",()=>{const f=o.lines.find(v=>v.id===Number(m.dataset.studioLine));f&&Oe.open({kind:"l",id:f.id,label:`Реплика #${f.sort}`,arText:f.ar_vocalized,currentAudioUrl:f.audio_url,currentTtsHint:f.tts_hint,defaultGender:f.voice,lessonId:r.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-del-line]").forEach(m=>{m.addEventListener("click",async()=>{const f=Number(m.dataset.delLine);await x.from("dialog_lines").delete().eq("id",f),await Le(r.id),this.flash="Реплика удалена.",n()})}),e.querySelectorAll("[data-play-word]").forEach(m=>{m.addEventListener("click",()=>{const f=o.words.find(v=>v.id===Number(m.dataset.playWord));f&&K.speakArabic(f.ar_vocalized,"m",f.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(m=>{m.addEventListener("click",()=>{const f=o.words.find(v=>v.id===Number(m.dataset.studioWord));f&&Oe.open({kind:"w",id:f.id,label:`Слово «${f.ru}»`,arText:f.ar_vocalized,currentAudioUrl:f.audio_url,currentTtsHint:f.tts_hint,defaultGender:"m",lessonId:r.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-we]").forEach(m=>{m.addEventListener("click",()=>{const f=Number(m.dataset.studioWe),v=m.dataset.weAr||"",_=m.dataset.weUrl||null;Oe.open({kind:"we",id:f,label:"Пример к слову",arText:v,currentAudioUrl:_,defaultGender:"m",lessonId:r.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-ex]").forEach(m=>{m.addEventListener("click",()=>{const f=o.exercises.find(_=>_.id===Number(m.dataset.studioEx));if(!f)return;const v=String(f.payload?.tts_text||f.prompt_ar||"");Oe.open({kind:"ex",id:f.id,label:`Упражнение #${f.sort}`,arText:v||f.prompt_ru,currentAudioUrl:f.audio_url,currentTtsHint:typeof f.payload?.tts_text=="string"?f.payload.tts_text:null,defaultGender:"m",lessonId:r.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async m=>{m.preventDefault();const f=new FormData(m.currentTarget),v=(o.lines[o.lines.length-1]?.sort??0)+1,{error:_}=await x.from("dialog_lines").insert({lesson_id:r.id,section_id:f.get("section_id")?Number(f.get("section_id")):null,character_id:f.get("character_id")?Number(f.get("character_id")):null,speaker_slot:String(f.get("speaker_slot")||"a"),voice:String(f.get("voice")||"m"),ar_vocalized:String(f.get("ar_vocalized")||"").trim(),ru:String(f.get("ru")||"").trim(),tts_hint:String(f.get("tts_hint")||"").trim()||null,sort:v});this.flash=_?`Ошибка: ${_.message}`:"✓ Реплика добавлена в урок!",_||await Le(r.id),n()}),e.querySelector("#form-add-word")?.addEventListener("submit",async m=>{m.preventDefault();const f=new FormData(m.currentTarget),{data:v,error:_}=await x.from("words").insert({ar_vocalized:String(f.get("ar_vocalized")||"").trim(),ru:String(f.get("ru")||"").trim(),transcription:String(f.get("transcription")||"").trim()||null,root:String(f.get("root")||"").trim()||null,plural_ar:String(f.get("plural_ar")||"").trim()||null,part_of_speech:String(f.get("part_of_speech")||"noun"),gender:String(f.get("gender")||"")||null,grammar_notes:String(f.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(_||!v){this.flash=`Ошибка сохранения слова: ${_?.message||""}`,n();return}await x.from("lesson_words").insert({lesson_id:r.id,word_id:v.id,is_new:!0,sort:o.words.length+1}),await Le(r.id),this.flash="✓ Слово добавлено в словарь урока!",n()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async m=>{m.preventDefault();const f=new FormData(m.currentTarget),v=String(f.get("options_pipe")||"").split("|").map(w=>w.trim()).filter(Boolean),_=String(f.get("type")||"ar2ru"),b=String(f.get("prompt_ar")||"").trim()||null,E={options:v,correct:0};_==="listen_pick"&&b&&(E.tts_text=b);const{error:k}=await x.from("exercises").insert({lesson_id:r.id,type:_,skill:String(f.get("skill")||"grammar_vocab"),prompt_ru:String(f.get("prompt_ru")||"").trim(),prompt_ar:_==="listen_pick"?null:b,payload:E,explanation:String(f.get("explanation")||"").trim()||null,status:"published",sort:o.exercises.length+1});this.flash=k?`Ошибка: ${k.message}`:"✓ Упражнение создано!",k||await Le(r.id),n()})}renderTreeTab(e,t,a,d){e.innerHTML=`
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
          ${t.levels.map(n=>{const r=t.modules.filter(o=>o.level_id===n.id);return`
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
                  ${r.map(o=>{const c=t.chapters.filter(p=>p.module_id===o.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${s(o.title)} <span class="badge">${o.status}</span></div>
                          ${c.map(p=>{const u=t.lessons.filter(l=>l.chapter_id===p.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${s(p.title)}:</span>
                                  ${u.map(l=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${l.id}">
                                           ${s(l.title)} [${l.status}]
                                         </button>`).join("")}
                                </div>
                              `}).join("")}
                        </div>
                      `}).join("")}
                </div>
              `}).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-lv-status]").forEach(n=>{n.addEventListener("change",async()=>{const r=n.value,o=n.dataset.lvTitle||"Уровень";await x.from("levels").update({status:r}).eq("id",Number(n.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=r==="published"?`✓ «${o}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${o}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await a.onCurriculumChanged(),d()})}),e.querySelectorAll("[data-jump-lesson]").forEach(n=>{n.addEventListener("click",()=>{this.selectedLessonId=Number(n.dataset.jumpLesson),this.tab="lesson_studio",d()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async n=>{n.preventDefault();const r=new FormData(n.currentTarget),o=Number(r.get("number")||1),{error:c}=await x.from("modules").insert({level_id:Number(r.get("level_id")),number:o,title:String(r.get("title")||"").trim(),title_ar:String(r.get("title_ar")||"").trim()||null,status:String(r.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Модуль создан!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async n=>{n.preventDefault();const r=new FormData(n.currentTarget),o=Number(r.get("number")||1),{error:c}=await x.from("chapters").insert({module_id:Number(r.get("module_id")),number:o,title:String(r.get("title")||"").trim(),theme:String(r.get("theme")||"").trim()||null,status:String(r.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Глава создана!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async n=>{n.preventDefault();const r=new FormData(n.currentTarget),o=Number(r.get("number")||1),c=String(r.get("lesson_type")||"standard"),{data:p,error:u}=await x.from("lessons").insert({chapter_id:Number(r.get("chapter_id")),number:o,title:String(r.get("title")||"").trim(),title_ar:String(r.get("title_ar")||"").trim()||null,lesson_type:c,status:"draft",sort:o}).select("id").single();if(u||!p){this.flash=`Ошибка: ${u?.message||""}`,d();return}await x.from("lesson_sections").insert([{lesson_id:p.id,kind:c==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:p.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:p.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:p.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:p.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=p.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await a.onCurriculumChanged(),d()})}async renderSourcesTab(e,t,a,d){const{sources:n,links:r}=await Ci();e.innerHTML=`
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
                ${t.map(o=>`<option value="${o.id}">#${o.id} · ${s(o.title)}</option>`).join("")}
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
        ${n.map(o=>{const c=r.filter(u=>u.source_id===o.id).map(u=>t.find(l=>l.id===u.lesson_id)?.title||`Урок #${u.lesson_id}`),p=o.source_type==="quran"&&o.surah_number&&o.ayah_from?`${String(o.surah_number).padStart(3,"0")}${String(o.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${o.verification_status==="verified"?"ok":"warn"}">
                      ${o.verification_status==="verified"?"✓ Проверено редактором":o.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${s(o.source_type)}</span>
                    ${Ve(o.audio_url)}
                  </div>
                  <div class="row">
                    ${o.audio_url?`<button type="button" class="icon-btn" data-play-src="${s(o.audio_url)}">${re}</button>`:""}
                    ${p?`<button type="button" class="btn outline sm" data-mirror-husary="${s(o.id)}" data-ayah-code="${p}">
                             🕌 Загрузить чтение аль-Хусари (${p})
                           </button>`:""}
                    <button type="button" class="btn gold sm" data-studio-src="${s(o.id)}">🎙 Загрузить запись</button>
                  </div>
                </div>

                <h3 style="margin:8px 0 4px">${s(o.title)}</h3>
                <div class="ar" style="font-size:24px;margin:6px 0">${s(o.ar_text)}</div>
                <div class="small">«${s(o.ru_translation)}»</div>
                <div class="small muted" style="margin-top:6px">
                  ${o.source_type==="quran"?`Сура ${o.surah_number} «${s(o.surah_name_ru||"")}», аят ${o.ayah_from}`:`Сборник: ${s(o.collection_name||"—")} № ${s(o.hadith_number||"—")} (${s(o.authenticity_grade||"—")})`}
                  ${c.length?` · Привязан к: <b>${s(c.join(", "))}</b>`:""}
                </div>

                <!-- 6 обязательных пунктов проверки редактора (п. 9.6 ТЗ) -->
                <details style="margin-top:12px">
                  <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                    📋 Лист редакционной проверки (6 пунктов ТЗ п. 9.6) и утверждение публикации
                  </summary>
                  <form class="admin-form-box" data-verify-form="${s(o.id)}">
                    <div class="list-stack" style="gap:6px;margin-bottom:10px">
                      <label class="small"><input type="checkbox" required ${o.verification_status==="verified"?"checked":""} /> 1. Арабский оригинал и огласовки сверены по мусхафу / первоисточнику</label>
                      <label class="small"><input type="checkbox" required ${o.verification_status==="verified"?"checked":""} /> 2. Точно указан первоисточник (сура/аят или сборник/номер)</label>
                      <label class="small"><input type="checkbox" required ${o.verification_status==="verified"?"checked":""} /> 3. Проверена достоверность (слабые/вымышленные хадисы не выдаются за достоверные)</label>
                      <label class="small"><input type="checkbox" name="aqeedah" required ${o.aqeedah_checked?"checked":""} /> 4. Полное соответствие акыде ахлю-с-Сунна валь-Джамаа (понимание праведных предшественников)</label>
                      <label class="small"><input type="checkbox" required ${o.verification_status==="verified"?"checked":""} /> 5. Русский смысловой перевод точен и не искажает смысл</label>
                      <label class="small"><input type="checkbox" required ${o.verification_status==="verified"?"checked":""} /> 6. Оформление библиографической ссылки корректно</label>
                    </div>
                    <div class="field">
                      <label class="small">Заключение / комментарий ответственного редактора *</label>
                      <input name="reviewer_notes" required value="${s(o.reviewer_notes||"")}" placeholder="Сверено по первоисточнику, одобрено к публикации." />
                    </div>
                    <div class="row">
                      <button type="submit" class="btn sm">✓ Подтвердить проверку (Verified)</button>
                      <button type="button" class="btn outline sm" data-set-draft="${s(o.id)}">Вернуть в Draft</button>
                    </div>
                  </form>
                </details>
              </article>
            `}).join("")}
      </div>
    `,e.querySelectorAll("[data-play-src]").forEach(o=>{o.addEventListener("click",()=>{K.speakArabic("","m",o.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.mirrorHusary||"",p=o.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${p}) в наш Supabase Storage…`,await d();try{const u=await jt({quran_sources:[{source_id:c,ayah_code:p}]});this.flash=u.errors.length?`Ошибка загрузки: ${u.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${p}) сохранена в Supabase Storage!`}catch(u){this.flash=`Ошибка: ${u.message}`}await d()})}),e.querySelectorAll("[data-studio-src]").forEach(o=>{o.addEventListener("click",()=>{const c=n.find(p=>p.id===o.dataset.studioSrc);c&&Oe.open({kind:"source",id:c.id,label:c.title,arText:c.ar_text,currentAudioUrl:c.audio_url,disableAiTts:c.source_type==="quran"},()=>d())})}),e.querySelectorAll("[data-verify-form]").forEach(o=>{o.addEventListener("submit",async c=>{c.preventDefault();const p=o.dataset.verifyForm||"",u=new FormData(o),{error:l}=await x.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:a,reviewed_at:new Date().toISOString(),reviewer_notes:String(u.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",p);this.flash=l?`Ошибка верификации: ${l.message}`:"✓ Источник верифицирован и разрешён к публикации!",d()})}),e.querySelectorAll("[data-set-draft]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.setDraft||"",{error:p}=await x.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",c);this.flash=p?`Ошибка: ${p.message}`:"Источник переведён в статус Draft.",d()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.currentTarget),u={source_type:String(c.get("source_type")||"quran"),title:String(c.get("title")||"").trim(),ar_text:String(c.get("ar_text")||"").trim(),ru_translation:String(c.get("ru_translation")||"").trim(),surah_number:c.get("surah_number")?Number(c.get("surah_number")):null,surah_name_ru:String(c.get("surah_name_ru")||"").trim()||null,ayah_from:c.get("ayah_from")?Number(c.get("ayah_from")):null,ayah_to:c.get("ayah_from")?Number(c.get("ayah_from")):null,collection_name:String(c.get("collection_name")||"").trim()||null,hadith_number:String(c.get("hadith_number")||"").trim()||null,authenticity_grade:String(c.get("authenticity_grade")||"")||null,bibliography_ref:String(c.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:l,error:h}=await x.from("islamic_sources").insert(u).select("id").single();if(h||!l){this.flash=`Ошибка сохранения источника: ${h?.message||""}`,d();return}const m=Number(c.get("lesson_id")||0);m>0&&await x.from("content_source_links").insert({source_id:l.id,lesson_id:m,target_type:"lesson",target_id:m}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",d()})}async renderTranslationsTab(e,t){const{languages:a,translations:d}=await Mi();e.innerHTML=`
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
    `,e.querySelectorAll("[data-toggle-lang]").forEach(n=>{n.addEventListener("change",async()=>{await x.from("languages").update({is_active:n.checked}).eq("code",n.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",t()})}),e.querySelectorAll("[data-tr-entity]").forEach(n=>{n.addEventListener("change",async()=>{await x.from("translations").update({status:n.value,updated_at:new Date().toISOString()}).eq("entity_type",n.dataset.trEntity||"").eq("entity_id",n.dataset.trId||"").eq("field",n.dataset.trField||"").eq("lang",n.dataset.trLang||""),this.flash="Статус перевода обновлён.",t()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async n=>{n.preventDefault();const r=new FormData(n.currentTarget),{error:o}=await x.from("translations").upsert({lang:String(r.get("lang")),entity_type:String(r.get("entity_type")),entity_id:String(r.get("entity_id")).trim(),field:String(r.get("field")).trim(),text:String(r.get("text")).trim(),status:String(r.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=o?`Ошибка: ${o.message}`:"✓ Перевод сохранён!",t()})}renderImportTab(e,t,a,d){const n=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),r=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
              ${t.map(h=>`<option value="${h.id}" ${h.id===this.selectedLessonId?"selected":""}>#${h.id} · ${s(h.title)}</option>`).join("")}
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
                ${this.dryRunReport.rows.map(h=>`
                  <tr>
                    <td>${h.rowNum}</td>
                    <td>${h.valid?'<span class="badge ok">✓ OK</span>':'<span class="badge" style="color:var(--danger)">✕ Ошибка</span>'}</td>
                    <td class="ar" style="font-size:20px">${s(h.summaryAr)}</td>
                    <td>${s(h.summaryRu)}</td>
                    <td class="small" style="color:var(--danger)">${s(h.errors.join("; "))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `:""}
    `;const o=e.querySelector("#imp-lesson"),c=e.querySelector("#imp-kind"),p=e.querySelector("#imp-format"),u=e.querySelector("#imp-textarea");o?.addEventListener("change",()=>{this.selectedLessonId=Number(o.value)}),c?.addEventListener("change",()=>{this.importKind=c.value,this.dryRunReport=null,d()}),p?.addEventListener("change",()=>{this.importFormat=p.value,this.dryRunReport=null,d()}),u?.addEventListener("input",()=>{this.importRawText=u.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?r:n,this.dryRunReport=null,d()});const l=e.querySelector("#imp-file");l?.addEventListener("change",async()=>{const h=l.files?.[0];h&&(this.importFormat=h.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await h.text(),this.dryRunReport=null,d())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=Fi(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(h){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${h.message}`}d()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const h=await Bi(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${h}!`,this.dryRunReport=null,await a.onCurriculumChanged()}catch(h){this.flash=`Ошибка записи в БД: ${h.message}`}d()}})}async renderStatsTab(e,t,a,d){const{profiles:n,counts:r}=await Ri(),o=a.filter(c=>c.status==="published").sort((c,p)=>c.number-p.number);e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <div class="card">
          <div class="small muted">Структура программы</div>
          <div style="font-size:28px;font-weight:800">${r.levels} уровней · ${r.lessons} уроков</div>
          <div class="small muted">Модулей: ${r.modules} · Глав: ${r.chapters}</div>
        </div>
        <div class="card">
          <div class="small muted">Учебная база</div>
          <div style="font-size:28px;font-weight:800">${r.words} слов · ${r.exercises} заданий</div>
          <div class="small muted">Верифицированных исламских источников: <b>${r.verifiedSources}</b></div>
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
                <b>${s(c.full_name||"Без имени")}</b>
                <div class="small muted">ID: ${s(c.id.slice(0,8))}… · XP: ${c.xp} · Серия: ${c.streak} дн.</div>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap">
                <select class="admin-select" data-level-user="${s(c.id)}" data-level-uname="${s(c.full_name||"Ученик")}" style="width:auto">
                  ${o.map(p=>`<option value="${p.id}" ${p.id===c.current_level_id?"selected":""}>${s(p.title)}</option>`).join("")}
                </select>
                <select class="admin-select" data-role-user="${s(c.id)}" style="width:auto" ${c.id===t?'disabled title="Нельзя снять роль администратора с самого себя"':""}>
                  <option value="student" ${c.role==="student"?"selected":""}>Ученик (student)</option>
                  <option value="teacher" ${c.role==="teacher"?"selected":""}>Преподаватель (teacher)</option>
                  <option value="admin" ${c.role==="admin"?"selected":""}>Администратор (admin)</option>
                </select>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-level-user]").forEach(c=>{c.addEventListener("change",async()=>{const p=c.dataset.levelUser||"",u=c.dataset.levelUname||"Ученик",l=Number(c.value||0),h=o.find(m=>m.id===l)?.title||"выбранный уровень";if(!(!p||!l)){if(!window.confirm(`Перевести пользователя «${u}» на «${h}»?`)){d();return}try{await ia(p,l),this.flash=`✓ Пользователь «${u}» переведён на «${h}».`}catch(m){this.flash=`Ошибка изменения уровня: ${m.message}`}d()}})}),e.querySelectorAll("[data-role-user]").forEach(c=>{c.addEventListener("change",async()=>{try{await Ni(c.dataset.roleUser||"",c.value),this.flash="Роль пользователя успешно обновлена."}catch(p){this.flash=`Ошибка изменения роли: ${p.message}`}d()})})}}function Wi(i){return/[\u0600-\u06FF]/.test(i)&&!/[A-Za-zА-Яа-яЁё]/.test(i)&&i.includes("→")?i.replace(/→/g,"←"):i}const Ui=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],Gi=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function la(i){const e=[...i];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function at(i,e=t=>String(t)){if(i.length<2)return[...i];const t=i.map(e);if(new Set(t).size<2)return[...i];for(let a=0;a<12;a++){const d=la(i);if(d.some((n,r)=>e(n)!==t[r]))return d}return[...i.slice(1),i[0]]}function Ft(i){return/[\u0600-\u06FF]/.test(i)}function Vi(i){return/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(i)}const Ki=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;function Tt(i,e,t=22){if(!Ft(i))return s(i);const a=Wi(ae(i,e));if(!Vi(a))return`<span class="ar" dir="rtl" style="font-size:${t}px">${s(a)}</span>`;let d="",n=0;for(const r of a.matchAll(Ki)){const o=r.index??0;o>n&&(d+=s(a.slice(n,o))),d+=`<span class="ar-inline" dir="rtl">${s(r[0])}</span>`,n=o+r[0].length}return n<a.length&&(d+=s(a.slice(n))),d}function Qi(i){const e=j.prefs.lang,t={ar2ru:"ex_type_ar2ru",ru2ar:"ex_type_ru2ar",listen_pick:"ex_type_listen",build_sentence:"ex_type_build",fill_blank:"ex_type_fill",compose_sentence:"ex_type_compose",matching:"ex_type_match",grammar_choice:"ex_type_grammar",dialog_comprehension:"ex_type_dlg_comp",reading_comprehension:"ex_type_read_comp",translate_sentence:"ex_type_translate",writing_prompt:"ex_type_writing",pronunciation_repeat:"ex_type_pron"};return t[i]?A(e,t[i]):i}class Ye{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;shuffledOptions=[];shuffledCorrectIdx=0;tilesPool=[];hintWordsPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,t){const a=t.exercises;if(!a.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(a[0],t.finalCheckMode);const d=()=>{if(this.index>=a.length){this.renderSummary(e,a.length,t,()=>{this.mount(e,t)});return}const n=a[this.index],r=Math.round(this.index/a.length*100),o=t.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${o?s(A(j.prefs.lang,"ex_final_badge")):s(Qi(n.type))}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} / ${a.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${r}%"></i></div>

          <h3 class="ex-prompt">${s(n.prompt_ru)}</h3>

          ${this.renderPromptStimulus(n,t)}
          ${this.renderInteractiveArea(n,t)}
          ${this.renderFeedbackAndActions(n,t,a.length)}
        </div>
      `,this.bindEvents(e,n,t,d),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};d()}prepareQuestion(e,t){this.answered=null,this.lastExpected="",this.selectedOption=null,this.shuffledOptions=[],this.shuffledCorrectIdx=0,this.tilesPool=[],this.hintWordsPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const a=e.payload;if(Array.isArray(a.options)){const d=a.options.map(p=>String(p)),n=Number(a.correct??0),r=d.map((p,u)=>({text:p,origIdx:u})),o=r.length>1?la(r):r;this.shuffledOptions=o.map(p=>p.text);const c=o.findIndex(p=>p.origIdx===n);this.shuffledCorrectIdx=c>=0?c:0}if(e.type==="build_sentence"||e.type==="compose_sentence"){const d=a.target_tokens||[],n=a.distractors||[];this.tilesPool=at([...d,...n])}else if(e.type==="dictation"){const d=a.tiles||[];this.tilesPool=t?[]:at(d)}else if(e.type==="matching"){const d=a.pairs||[];this.matchRightPool=at(d.map(n=>n.right))}if(!t&&(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt")&&Array.isArray(a.hint_words)){const d=a.hint_words.map(n=>String(n).trim()).filter(Boolean);this.hintWordsPool=at(d)}if(e.type==="listen_pick"||e.type==="dictation"){const d=String(a.tts_text||e.prompt_ar||"");(d||e.audio_url)&&window.setTimeout(()=>{K.speakArabic(d,"m",e.audio_url)},220)}}renderPromptStimulus(e,t){const a=n=>A(j.prefs.lang,n),d=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const n=String(d.tts_text||e.prompt_ar||"");return`
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${s(n)}">
            ${re} <span>${s(a("ex_play_audio"))}</span>
          </button>
        </div>
      `}if(e.type==="reading_comprehension"&&e.prompt_ar){const n=!t.finalCheckMode&&d.passage_ru?String(d.passage_ru):"";return`
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">${s(a("ex_reading_text"))}</span>
            ${e.audio_url?`<button type="button" class="btn outline sm" data-play-stimulus="${s(e.prompt_ar)}">${re} <span>${s(a("ex_play_text"))}</span></button>`:""}
          </div>
          <div class="ar" style="font-size:24px">${s(ae(e.prompt_ar,t.harakatMode))}</div>
          ${n?`<div class="small muted" style="margin-top:8px">${s(n)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const n=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${s(ae(e.prompt_ar,t.harakatMode))}</span>
          ${n?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${s(e.prompt_ar)}">
                   ${re}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,t){const a=e.payload,d=this.answered!==null;if(Array.isArray(a.options)){const n=this.shuffledOptions.length?this.shuffledOptions:a.options,r=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(a.correct??0);return`
        <div class="options-grid">
          ${n.map((o,c)=>{let p="opt-btn";this.selectedOption===c&&(p+=" selected"),d&&!t.finalCheckMode&&(c===r?p+=" correct":c===this.selectedOption&&(p+=" wrong"));const u=Tt(o,t.harakatMode,22);return`<button type="button" class="${p}" data-opt="${c}" ${d?"disabled":""}>${u}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((n,r)=>`<button type="button" class="word-tile active" data-unpick="${r}" ${d?"disabled":""}>${s(ae(this.tilesPool[n],t.harakatMode))}</button>`).join(""):`<span class="small muted" dir="ltr">${s(A(j.prefs.lang,"ex_tap_order"))}</span>`}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((n,r)=>{const o=this.builtIndices.includes(r);return`<button type="button" class="word-tile ${o?"used":""}" data-pick-tile="${r}" ${o||d?"disabled":""}>${s(ae(n,t.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const n=a.pairs||[],r=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${n.map((o,c)=>{const p=this.matchedPairs.has(c);return`
                  <button type="button" class="match-item ${this.matchLeftPick===c?"active":""} ${p?"matched":""}" data-match-left="${c}" ${d?"disabled":""}>
                    ${Tt(o.left,t.harakatMode,21)}
                    ${p?`<span class="match-tag">#${c+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((o,c)=>{let p=null;for(const[u,l]of this.matchedPairs.entries())l===c&&(p=u+1);return`
                  <button type="button" class="match-item ${r.has(c)?"matched":""}" data-match-right="${c}" ${d?"disabled":""}>
                    ${p?`<span class="match-tag">#${p}</span>`:""}
                    ${Tt(o,t.harakatMode,21)}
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

          ${e.type==="dictation"&&this.tilesPool.length?`<div class="small muted" style="margin-top:10px">${s(A(j.prefs.lang,"ex_syllables_label"))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool.map(r=>`<button type="button" class="word-tile" data-insert-syllable="${s(r)}" ${d?"disabled":""}><span class="ar">${s(r)}</span></button>`).join("")}
                 </div>`:""}

          ${n.length?`<div class="small muted" style="margin-top:10px">${s(A(j.prefs.lang,"ex_hint_words_label"))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${n.map(r=>`<button type="button" class="word-tile" data-insert-word="${s(r)}" ${d?"disabled":""}><span class="ar">${s(r)}</span></button>`).join("")}
                 </div>`:""}

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen?"open":""}>
            <summary class="small muted" style="cursor:pointer;user-select:none">${s(A(j.prefs.lang,"ex_kbd"))}</summary>
            <div class="ar-kbd" dir="rtl">
              ${Ui.map(r=>`<button type="button" class="kbd-key ar" data-kbd="${r}" ${d?"disabled":""}>${r}</button>`).join("")}
              ${Gi.map(r=>`<button type="button" class="kbd-key ar" title="${s(r.title)}" data-kbd="${r.char}" ${d?"disabled":""}>${r.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${d?"disabled":""}>${s(A(j.prefs.lang,"ex_space"))}</button>
              <button type="button" class="kbd-key" data-kbd="BACK" ${d?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" data-kbd="CLEAR" ${d?"disabled":""}>${s(A(j.prefs.lang,"ex_clear"))}</button>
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
      `}return""}renderFeedbackAndActions(e,t,a){const d=r=>A(j.prefs.lang,r),n=this.canSubmitCurrent(e);return this.answered===null?`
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
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">${s(d("ex_right_answer"))}: <b class="${Ft(this.lastExpected)?"ar":""}">${s(this.lastExpected)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${s(e.explanation)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${s(this.index+1<a?d("quiz_next"):d("ex_show_result"))}
        </button>
      </div>
    `}canSubmitCurrent(e){const t=e.payload;if(Array.isArray(t.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const a=t.pairs||[];return this.matchedPairs.size===a.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const t=e.payload;let a=!1,d="",n="";if(Array.isArray(t.options)){const r=this.shuffledOptions.length?this.shuffledOptions:t.options,o=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(t.correct??0);d=this.selectedOption!==null?r[this.selectedOption]:"—",n=r[o]??"",a=this.selectedOption===o}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const r=(t.target_tokens||[]).join(" ");d=this.builtIndices.map(o=>this.tilesPool[o]).join(" "),n=r,a=Se(d)===Se(r)}else if(e.type==="matching"){const r=t.pairs||[];a=r.every((o,c)=>{const p=this.matchedPairs.get(c);return p!==void 0&&this.matchRightPool[p]===o.right}),d=a?"Все пары верны":"Допущена ошибка в сопоставлении пар",n=r.map(o=>`${o.left} → ${o.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const r=t.accepted||[];d=this.textAnswer.trim(),n=r[0]||"";const o=Se(d);a=r.some(c=>Se(c)===o)}else if(e.type==="writing_prompt"){const r=Number(t.min_words||2),o=t.required_any||[];d=this.textAnswer.trim(),n=String(t.sample_answer||"");const c=Se(d),p=c.split(" ").filter(Boolean).length,u=o.length===0||o.some(l=>c.includes(Se(l)));a=p>=r&&u}else e.type==="pronunciation_repeat"&&(a=!0);this.answered=a,this.lastExpected=n,a?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:d,expected:n,explanation:e.explanation})}bindEvents(e,t,a,d){e.querySelectorAll("[data-play-stimulus]").forEach(p=>{p.addEventListener("click",()=>{K.speakArabic(p.dataset.playStimulus||"","m",t.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(p=>{p.addEventListener("click",()=>{this.selectedOption=Number(p.dataset.opt),d()})}),e.querySelectorAll("[data-pick-tile]").forEach(p=>{p.addEventListener("click",()=>{this.builtIndices.push(Number(p.dataset.pickTile)),d()})}),e.querySelectorAll("[data-unpick]").forEach(p=>{p.addEventListener("click",()=>{this.builtIndices.splice(Number(p.dataset.unpick),1),d()})}),e.querySelectorAll("[data-match-left]").forEach(p=>{p.addEventListener("click",()=>{const u=Number(p.dataset.matchLeft);this.matchedPairs.has(u)?this.matchedPairs.delete(u):this.matchLeftPick=u,d()})}),e.querySelectorAll("[data-match-right]").forEach(p=>{p.addEventListener("click",()=>{const u=Number(p.dataset.matchRight);if(this.matchLeftPick!==null){for(const[l,h]of this.matchedPairs.entries())h===u&&this.matchedPairs.delete(l);this.matchedPairs.set(this.matchLeftPick,u),this.matchLeftPick=null,d()}})});const n=e.querySelector("#ar-input"),r=e.querySelector("#ar-kbd-details");r&&r.addEventListener("toggle",()=>{this.keyboardOpen=r.open});const o=(p,u)=>{if(this.textAnswer=p,n){n.value=p;const h=u??p.length;n.focus();try{n.setSelectionRange(h,h)}catch{}}const l=e.querySelector("#ex-submit");l&&(l.disabled=!this.canSubmitCurrent(t))};n&&n.addEventListener("input",()=>{this.textAnswer=n.value;const p=e.querySelector("#ex-submit");p&&(p.disabled=!this.canSubmitCurrent(t))}),e.querySelectorAll("[data-insert-word]").forEach(p=>{p.addEventListener("mousedown",u=>u.preventDefault()),p.addEventListener("click",()=>{const u=(p.dataset.insertWord||"").trim();if(!u)return;const l=n?n.value:this.textAnswer,h=n?n.selectionStart??l.length:l.length,m=n?n.selectionEnd??l.length:l.length,f=l.slice(0,h),v=l.slice(m),_=f.length>0&&!/\s$/.test(f),b=v.length===0||!/^\s/.test(v),E=`${_?" ":""}${u}${b?" ":""}`,k=f+E+v;o(k,f.length+E.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(p=>{p.addEventListener("mousedown",u=>u.preventDefault()),p.addEventListener("click",()=>{const u=p.dataset.insertSyllable||"";if(!u)return;const l=n?n.value:this.textAnswer,h=n?n.selectionStart??l.length:l.length,m=n?n.selectionEnd??l.length:l.length,f=l.slice(0,h),v=l.slice(m),_=f+u+v;o(_,f.length+u.length)})}),e.querySelectorAll("[data-kbd]").forEach(p=>{p.addEventListener("mousedown",u=>u.preventDefault()),p.addEventListener("click",()=>{const u=p.dataset.kbd||"",l=n?n.value:this.textAnswer,h=n?n.selectionStart??l.length:l.length,m=n?n.selectionEnd??l.length:l.length;if(u==="CLEAR"){o("",0);return}if(u==="BACK"){if(h!==m){const b=l.slice(0,h)+l.slice(m);o(b,h)}else if(h>0){const b=Array.from(l.slice(0,h));b.pop();const E=b.join("");o(E+l.slice(m),E.length)}return}const f=l.slice(0,h),v=l.slice(m),_=f+u+v;o(_,f.length+u.length)})});const c=e.querySelector("#rec-toggle");c&&c.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{await Bs(!1);const p=await navigator.mediaDevices.getUserMedia({audio:!0}),u=new MediaRecorder(p),l=[];u.ondataavailable=h=>l.push(h.data),u.onstop=()=>{p.getTracks().forEach(m=>m.stop());const h=new Blob(l,{type:u.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(h),d()},this.mediaRecorder=u,u.start(),c.textContent="■ Остановить запись"}catch{c.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(t),a.finalCheckMode&&(this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],!0)),d()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],a.finalCheckMode),d(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,t,a,d){const n=t>0?Math.round(this.correctCount/t*100):100,r=n>=90;a.onComplete&&a.onComplete(n,this.mistakes);const o=j.prefs.lang,c=p=>A(o,p);e.innerHTML=`
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${r?"ok":"warn"}">
          ${s(a.finalCheckMode?c(r?"ex_golden_badge":"ex_check_done_badge"):c("ex_practice_done_badge"))}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${n}%</div>
        <p class="muted" style="margin:0 0 16px">
          ${s(c("ex_correct_of").replace("{ok}",String(this.correctCount)).replace("{tot}",String(t)))}
          ${a.finalCheckMode&&!r?` ${s(c("ex_golden_hint"))}`:""}
        </p>
        <div class="row" style="justify-content:center">
          <button type="button" class="btn" id="ex-restart">${s(c("srs_train_again"))}</button>
        </div>
      </div>

      ${this.mistakes.length?`
        <h3 style="margin:22px 0 10px">${s(c("ex_mistakes_title").replace("{n}",String(this.mistakes.length)))}</h3>
        <div class="list-stack">
          ${this.mistakes.map(p=>`
            <div class="card">
              <div style="font-weight:700;margin-bottom:6px">${s(p.prompt)}</div>
              <div class="small muted">${s(c("ex_your_answer"))}: <span style="color:var(--danger)">${s(p.yours)}</span></div>
              <div class="small">${s(c("ex_correct_answer"))}: <b class="${Ft(p.expected)?"ar":""}">${s(p.expected)}</b></div>
              ${p.explanation?`<div class="small muted" style="margin-top:6px">${s(p.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",()=>{a.onRestart?a.onRestart():d()})}}const ws='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',$s='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',xs='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',ks='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',Ss='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',Ji='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',ra='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',oa='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',Xi='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',Yi='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',Zi='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',en='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',tn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',me='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',Bt='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function Ls(i){const e=j.prefs.lang;return i==="placement"?A(e,"ex_scope_placement"):i==="chapter"?A(e,"ex_scope_chapter"):i==="module"?A(e,"ex_scope_module"):i==="level"?A(e,"ex_scope_level"):A(e,"ex_scope_custom")}async function Es(i){const e=j.prefs.lang,t=`exams_snap:${i||"anon"}:${e}`;if(!ie())return await we(t)??{exams:[],attempts:[],levels:[]};try{const[a,d,n,r,o]=await Promise.all([x.from("exams").select("*").order("created_at",{ascending:!0}),x.from("levels").select("*").order("number"),x.from("modules").select("id, level_id, status"),x.from("chapters").select("id, module_id, status"),i?x.from("exam_attempts").select("*").eq("student_id",i).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(a.error)throw a.error;const c=(d.data??[]).filter(b=>b.status==="published"),p=new Set(c.map(b=>b.id)),u=new Set((n.data??[]).filter(b=>b.status==="published"&&p.has(b.level_id)).map(b=>b.id)),l=new Set((r.data??[]).filter(b=>b.status==="published"&&u.has(b.module_id)).map(b=>b.id)),h=(a.data??[]).filter(b=>b.status==="published"&&(b.level_id===null||p.has(b.level_id))&&(b.module_id===null||u.has(b.module_id))&&(b.chapter_id===null||l.has(b.chapter_id))),m=j.prefs.lang;let f=h,v=c;if(m!=="ru"&&(h.length>0||c.length>0)){const b=[...h.map(k=>k.id),...c.map(k=>String(k.id))],{data:E}=await x.from("translations").select("entity_type, entity_id, field, text").eq("lang",m).eq("status","published").in("entity_type",["exam","level"]).in("entity_id",b);if(E?.length){const k=new Map;for(const w of E)w.text&&k.set(`${w.entity_type}:${w.entity_id}:${w.field}`,w.text);f=h.map(w=>({...w,title:k.get(`exam:${w.id}:title`)??w.title})),v=c.map(w=>({...w,title:k.get(`level:${w.id}:title`)??w.title}))}}const _={exams:f,attempts:o.data??[],levels:v};return et(t,_),_}catch(a){const d=await we(t);if(d)return d;if(!ie())return{exams:[],attempts:[],levels:[]};throw a}}async function sn(i){const{data:e,error:t}=await x.rpc("get_exam_questions",{p_exam_id:i});if(t)throw t;const a=e??[],d=j.prefs.lang;if(d==="ru"||!a.length)return a;const{data:n}=await x.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",d).eq("status","published").in("entity_id",a.map(o=>String(o.id)));if(!n?.length)return a;const r=new Map;for(const o of n)o.text&&r.set(`${o.entity_id}:${o.field}`,o.text);return a.map(o=>({...o,prompt_ru:r.get(`${o.id}:prompt_ru`)??r.get(`${o.id}:text`)??o.prompt_ru,explanation:r.get(`${o.id}:explanation`)??o.explanation,payload:Ds(o.payload,r.get(`${o.id}:payload_json`))}))}async function qs(i){const{data:e,error:t}=await x.rpc("submit_exam_attempt",{p_exam_id:i.examId,p_score_pct:i.scorePct,p_answers:i.mistakes,p_breakdown:i.breakdown,p_recommended_level_num:i.recommendedLevelNumber??null});if(t)throw t;return e}async function an(i){const{error:e}=await x.rpc("apply_placement_level",{p_level_number:i});if(e)throw e}async function nn(i){const{data:e,error:t}=await x.from("exams").insert({scope:i.scope,title:i.title,level_id:i.level_id,module_id:i.module_id,chapter_id:i.chapter_id,group_id:i.group_id??null,student_ids:i.student_ids&&i.student_ids.length>0?i.student_ids:null,config:{question_count:i.question_count},time_limit_min:i.time_limit_min,pass_pct:i.pass_pct,status:i.status,created_by:i.created_by,show_results:!0}).select("id").single();if(t)throw t;return e?.id??null}async function ln(i){const{error:e}=await x.from("exams").delete().eq("id",i);if(e)throw e}async function rn(i,e,t){const{data:a,error:d}=await x.rpc("count_exam_pool_questions",{p_level_id:i,p_module_id:e,p_chapter_id:t});if(d)throw d;return Number(a??0)}function on(i,e,t=!0){const a={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}};let d=0,n=0,r=0,o=0,c=0,p=0,u=0,l=0;for(const _ of i){const b=Number(_.payload?.placement_tier??0),E=!e.has(_.prompt_ru);b===0?(n++,E&&d++,a.t0.total++,E&&a.t0.correct++):b===1?(o++,E&&r++,a.t1.total++,E&&a.t1.correct++):b===2?(p++,E&&c++,a.t2.total++,E&&a.t2.correct++):(l++,E&&u++,a.t35.total++,E&&a.t35.correct++)}let h=t?0:1,m=t?"Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.":"Рекомендуем начать с Уровня 1 (Начальный I), чтобы последовательно освоить приветствия, именное предложение, базовые диалоги и словарь.";(!t||n===0||d>=Math.ceil(n*.75))&&(t&&n>0&&(h=1,m="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I)."),o>0&&r>=Math.ceil(o*.75)&&(h=2,m="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",p>0&&c>=Math.ceil(p*.66)&&(h=3,m="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",l>0&&u>=3&&(h=u===l?5:4,m=h===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II)."))));const v=t&&n>0?[a.t0,a.t1,a.t2,a.t35]:[a.t1,a.t2,a.t35];return{recommendedLevelNumber:h,tierScores:v,summaryText:m}}class dn{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,t){this.stopTimer();const a=d=>A(j.prefs.lang,d);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(a("ex_loading"))}</p></div>`;try{let{exams:d,attempts:n,levels:r}=await Es(t.studentId);const o=t.profile?.role==="admin"||t.profile?.role==="teacher";let c=[];if(o&&t.studentId)try{c=(await aa(t.studentId,t.profile?.role==="admin")).filter(f=>!f.archived_at)}catch{c=[]}const p=async()=>{await t.onProfileUpdated();const m=await Es(t.studentId);d=m.exams,n=m.attempts,r=m.levels,h()},u=async m=>{const f=t.progression?.isExamUnlocked(m)??{unlocked:!0,reason:null};if(!f.unlocked){this.flash=f.reason||a("ex_card_locked_btn"),h();return}t.onClearFocusExam?.(),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(a("ex_preparing"))}</p></div>`;try{const v=await sn(m.id);if(!v.length){this.flash=a("ex_no_questions"),h();return}this.activeExam=m,this.activeQuestions=v,this.remainingSec=m.time_limit_min*60,l()}catch(v){this.flash=`${a("ex_start_err")}: ${v.message}`,h()}},l=()=>{const m=this.activeExam;if(!m)return;this.stopTimer();const f=w=>{const $=Math.floor(Math.max(0,w)/60),R=Math.max(0,w)%60;return`${String($).padStart(2,"0")}:${String(R).padStart(2,"0")}`},v=r.some(w=>w.number===0),_=v?m.title:m.title.replace(/Уровни\s*0[–-]5/gi,"Уровни 1–5");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${s(a("ex_abort"))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${s(Ls(m.scope))}</span>
              ${m.scope!=="placement"?`<span class="badge warn">${s(a("ex_pass_pct"))}: ${m.pass_pct}%</span>`:`<span class="badge ok">${s(a("ex_placement_badge"))} (${v?"0":"1"}–5)</span>`}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${f(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${s(_)}</h2>
            <p class="small muted" style="margin:0">
              ${s(a("ex_active_hint").replace("{n}",String(this.activeQuestions.length)))}
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),K.stop(),this.activeExam=null,h()});let b=!1;const E=async(w,$)=>{if(b)return;b=!0,this.stopTimer();const R=e.querySelector("#exam-runner-slot");if(!R)return;if(m.scope==="placement"){try{localStorage.setItem("ar_placement_done","1")}catch{}const D=new Set($.map(L=>L.prompt)),N=r.some(L=>L.number===0),I=on(this.activeQuestions,D,N),y=r.find(L=>L.number===I.recommendedLevelNumber);if(t.studentId)try{await qs({examId:m.id,scorePct:w,mistakes:$.map(L=>({prompt:L.prompt,yours:L.yours,expected:L.expected})),breakdown:{tiers:I.tierScores},recommendedLevelNumber:I.recommendedLevelNumber}),await t.onProfileUpdated()}catch{}const S=document.createElement("div");S.className="card",S.style.marginBottom="16px",S.style.borderColor="var(--brand)",S.innerHTML=`
              <span class="badge ok">${s(a("ex_diag_result"))}</span>
              <h2 style="margin:8px 0 6px">
                ${s(a("ex_diag_rec_start"))}: ${s(y?y.title:`L${I.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${s(I.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${I.tierScores.map(L=>{const F=L.total>0?Math.round(L.correct/L.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${s(L.label)}</span>
                          <b>${L.correct} ${s(a("ex_diag_of"))} ${L.total} (${F}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${F}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${t.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ${s(a("ex_diag_apply").replace("{lv}",y?y.title:`L${I.recommendedLevelNumber}`))}
                       </button>`:`<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ${s(a("ex_diag_guest_apply").replace("{lv}",y?y.title:`L${I.recommendedLevelNumber}`))}
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         ${s(a("ex_diag_signin"))}
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">${s(a("ex_back_hub"))}</button>
              </div>
            `,R.prepend(S),S.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{gs(I.recommendedLevelNumber),await an(I.recommendedLevelNumber),this.activeExam=null;const L=y?y.title:`L${I.recommendedLevelNumber}`;if(await t.onProfileUpdated(),t.onPlacementApplied){t.onPlacementApplied(y?.id??null,L);return}this.flash=`${a("ex_diag_applied")}: ${L}!`,await p()}),S.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{gs(I.recommendedLevelNumber),this.activeExam=null;const L=y?y.title:`L${I.recommendedLevelNumber}`;if(t.onPlacementApplied){t.onPlacementApplied(y?.id??null,L);return}this.flash=`${a("ex_diag_guest_applied")}: ${L}!`,await p()}),S.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,t.onRequireSignIn()}),S.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,p()});return}const T=w>=m.pass_pct;T&&ni(m.id);let C=null;if(t.studentId)try{C=await qs({examId:m.id,scorePct:w,mistakes:$.map(D=>({prompt:D.prompt,yours:D.yours,expected:D.expected})),breakdown:{total:this.activeQuestions.length,mistakes:$.length}})}catch{}T&&await t.onProfileUpdated();const P=document.createElement("div");P.className="card",P.style.marginBottom="16px",P.style.borderColor=T?"var(--ok)":"var(--danger)",P.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${T?"ok":"danger-badge"}">
                ${s(a(T?"ex_passed_banner":"ex_failed_banner").replace("{pct}",String(m.pass_pct)))}
              </span>
              ${C?`<span class="small muted">${s(a("ex_attempt_saved").replace("{n}",String(C.attempt_no)))}</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${s(a(T?"ex_passed_desc":"ex_failed_desc"))}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">${s(a("ex_return_list"))}</button>
          `,R.prepend(P),P.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,p()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const w=e.querySelector("#exam-timer-badge");w&&(w.textContent=`⏱ ${f(this.remainingSec)}`,this.remainingSec<=60&&(w.classList.remove("ok"),w.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),E(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}]))},1e3);const k=e.querySelector("#exam-runner-slot");k&&new Ye().mount(k,{exercises:this.activeQuestions,harakatMode:t.harakatMode,finalCheckMode:!0,onComplete:E})},h=()=>{const m=r.some(q=>q.number===0),f=r[0]?.number??(m?0:1),v=d.filter(q=>q.scope!=="placement"),_=this.scopeFilter==="all"?v:v.filter(q=>q.scope===this.scopeFilter),b=t.profile?.role==="admin"||t.profile?.role==="teacher",E=[...r].sort((q,W)=>q.number-W.number),k=new Map(E.map(q=>[q.id,q.number])),w=[...t.overview?.modules??[]].filter(q=>q.status==="published").sort((q,W)=>{const G=k.get(q.level_id)??99,H=k.get(W.level_id)??99;return G!==H?G-H:(q.sort??q.number)-(W.sort??W.number)}),$=new Map(w.map(q=>[q.id,q])),R=[...t.overview?.chapters??[]].filter(q=>q.status==="published").sort((q,W)=>{const G=$.get(q.module_id),H=$.get(W.module_id),Z=G?k.get(G.level_id)??99:99,te=H?k.get(H.level_id)??99:99;if(Z!==te)return Z-te;const ne=G?G.sort??G.number:99,B=H?H.sort??H.number:99;return ne!==B?ne-B:(q.sort??q.number)-(W.sort??W.number)}),T=q=>['<option value="">Все модули</option>',...(q?w.filter(G=>G.level_id===q):w).map(G=>{const H=k.get(G.level_id),Z=!q&&H!==void 0?`L${H} · `:"";return`<option value="${G.id}">${s(Z+G.title)}</option>`})].join(""),C=(q,W)=>['<option value="">Все главы выбранного уровня/модуля</option>',...R.filter(H=>{const Z=$.get(H.module_id);return!(W&&H.module_id!==W||q&&Z?.level_id!==q)}).map(H=>{const Z=$.get(H.module_id),te=Z?k.get(Z.level_id):void 0,ne=!q&&te!==void 0?`L${te} · `:"";return`<option value="${H.id}">${s(ne+H.title)}</option>`})].join(""),P=t.focusExamId?v.find(q=>q.id===t.focusExamId):void 0,D=P?t.progression?.isExamUnlocked(P)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${s(this.flash)}</b></div>`:""}

          ${P&&D?.unlocked?`
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">${s(a("ex_ready_badge"))}</span>
                <h3 style="margin:6px 0 2px">${s(P.title)}</h3>
                <div class="small muted">${s(a("ex_ready_desc").replace("{min}",String(P.time_limit_min)).replace("{pct}",String(P.pass_pct)))}</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${s(P.id)}">${s(a("ex_start_now"))}</button>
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
                      ${E.map(q=>`<option value="${q.id}">${s(q.title)}</option>`).join("")}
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
                      ${C(null,null)}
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
                      ${c.map(q=>`<option value="${q.id}">${s(q.name)}</option>`).join("")}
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
            ${_.map(q=>{const W=n.filter(ne=>ne.exam_id===q.id),G=W.reduce((ne,B)=>Math.max(ne,B.score_pct??0),0),H=W.some(ne=>ne.passed)||!!t.progression?.passedExamIds.has(q.id),Z=q.config?.question_count??10,te=t.progression?.isExamUnlocked(q)??{unlocked:!0,reason:null};return`
                  <article class="card ${te.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${s(Ls(q.scope))}</span>
                        <div class="row" style="gap:6px">
                          ${te.unlocked?H?`<span class="badge ok">${s(a("ex_passed_badge"))}${G>0?` · ${G}%`:""}</span>`:W.length>0?`<span class="badge warn">${s(a("ex_best_badge"))}: ${G}%</span>`:"":`<span class="badge lock-badge">${me} <span>${s(a("home_in_order"))}</span></span>`}
                          ${b&&q.scope==="group_custom"?`<button type="button" class="btn outline sm" style="padding:2px 8px" title="Удалить авторский экзамен" data-del-exam="${s(q.id)}" data-del-exam-title="${s(q.title)}">🗑</button>`:""}
                        </div>
                      </div>
                      <h3 style="margin:10px 0 6px">${s(q.title)}</h3>
                      ${b&&q.group_id?`<div class="small muted" style="margin:0 0 6px">👥 ${s(c.find(ne=>ne.id===q.group_id)?.name||"Учебная группа")}${q.student_ids&&q.student_ids.length>0?` · лично для ${q.student_ids.length} уч.`:" · вся группа"}</div>`:""}
                      <p class="small muted" style="margin:0 0 12px">
                        ${s(a("ex_card_meta").replace("{q}",String(Z)).replace("{m}",String(q.time_limit_min)).replace("{p}",String(q.pass_pct)))}
                      </p>
                      ${!te.unlocked&&te.reason?`<div class="gate-lock-note" style="margin:0 0 12px">${me} <span>${s(te.reason)}</span></div>`:""}
                    </div>
                    <button
                      type="button"
                      class="btn ${te.unlocked?H?"outline":"":"outline"} sm"
                      data-start-exam="${s(q.id)}"
                      ${te.unlocked?"":"disabled"}
                    >
                      ${s(te.unlocked?W.length>0||H?a("ex_card_retake_btn"):a("ex_card_start_btn"):a("ex_card_locked_btn"))}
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
                    ${n.map(q=>{const W=d.find(Z=>Z.id===q.exam_id),G=q.recommended_level_id?r.find(Z=>Z.id===q.recommended_level_id):void 0,H=q.finished_at?new Date(q.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${s(W?.title||a("ex_default_name"))}</b></td>
                            <td>#${q.attempt_no}</td>
                            <td><b>${q.score_pct??0}%</b></td>
                            <td>
                              ${W?.scope==="placement"?`<span class="badge ok">${s(a("ex_rec_badge"))}: ${s(G?.code||`L${f}`)}</span>`:q.passed?`<span class="badge ok">${s(a("ex_status_passed"))}</span>`:`<span class="badge danger-badge">${s(a("ex_status_failed"))}</span>`}
                            </td>
                            <td class="small muted">${s(H)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:`<p class="small muted" style="margin:0">${s(a("auth_desc_signin"))}</p>`}
          </section>
        `,e.querySelectorAll("[data-ex-filter]").forEach(q=>{q.addEventListener("click",()=>{this.scopeFilter=q.dataset.exFilter||"all",h()})}),e.querySelectorAll("[data-start-exam]").forEach(q=>{q.addEventListener("click",()=>{const W=d.find(G=>G.id===q.dataset.startExam);W&&u(W)})});const N=e.querySelector("#ex-create-level"),I=e.querySelector("#ex-create-module"),y=e.querySelector("#ex-create-chapter"),S=e.querySelector("#ex-create-qcount"),L=e.querySelector("#ex-pool-hint"),F=async()=>{if(!L||!S)return;const q=Number(N?.value||0)||null,W=Number(I?.value||0)||null,G=Number(y?.value||0)||null;L.textContent="Подсчёт доступных вопросов…";try{const H=await rn(q,W,G),Z=Math.max(3,Math.min(100,H));S.max=String(Z),H>0&&Number(S.value)>Z&&(S.value=String(Z)),H===0?L.innerHTML='<span style="color:var(--danger)">В выбранной области пока нет опубликованных вопросов.</span>':H>=100?L.innerHTML=`Доступно вопросов: <b style="color:var(--ok)">${H}</b> (можно задать до 100)`:L.innerHTML=`Доступно вопросов: <b style="color:var(--brand)">${H}</b> (максимум здесь: ${H})`}catch{L.textContent="Можно задать от 3 до 100 вопросов."}};b&&F(),N?.addEventListener("change",()=>{const q=Number(N.value)||null;I&&(I.innerHTML=T(q)),y&&(y.innerHTML=C(q,null)),F()}),I?.addEventListener("change",()=>{const q=Number(N?.value||0)||null,W=Number(I.value)||null;y&&(y.innerHTML=C(q,W)),F()}),y?.addEventListener("change",()=>{F()});const Y=e.querySelector("#ex-create-group"),oe=e.querySelector("#ex-create-students-wrap"),X=e.querySelector("#ex-create-students-list"),M=e.querySelector("#ex-students-summary"),z=new Set,V=()=>{M&&(z.size===0?(M.textContent="Вся группа (или отметьте конкретных 1, 2, 3… учеников)",M.style.color="var(--ink)"):(M.textContent=`✓ Назначено лично выбранным ученикам: ${z.size} чел.`,M.style.color="var(--brand)"))};Y?.addEventListener("change",async()=>{const q=Y.value;if(z.clear(),V(),!q){oe&&(oe.style.display="none"),X&&(X.innerHTML="");return}oe&&(oe.style.display=""),X&&(X.innerHTML='<span class="small muted">Загрузка списка учеников…</span>');try{const W=await Ot(q);if(!X)return;if(!W.length){X.innerHTML='<span class="small muted">В этой группе пока нет учеников.</span>';return}X.innerHTML=W.map(G=>`
                  <label class="row small" style="gap:8px;cursor:pointer">
                    <input type="checkbox" class="ex-student-cb" value="${s(G.student_id)}" style="width:16px;height:16px;accent-color:var(--brand)" />
                    <span><b>${s(G.full_name||"Ученик")}</b> <span class="muted">(${s(G.level_title||"L0")})</span></span>
                  </label>
                `).join(""),X.querySelectorAll(".ex-student-cb").forEach(G=>{G.addEventListener("change",()=>{G.checked?z.add(G.value):z.delete(G.value),V()})})}catch(W){X&&(X.innerHTML=`<span class="small" style="color:var(--danger)">Не удалось загрузить учеников: ${s(W.message)}</span>`)}}),e.querySelector("#ex-students-clear")?.addEventListener("click",()=>{z.clear(),X?.querySelectorAll(".ex-student-cb").forEach(q=>{q.checked=!1}),V()}),e.querySelector("#ex-students-all")?.addEventListener("click",()=>{X?.querySelectorAll(".ex-student-cb").forEach(q=>{q.checked=!0,z.add(q.value)}),V()}),e.querySelectorAll("[data-del-exam]").forEach(q=>{q.addEventListener("click",async()=>{const W=q.dataset.delExam||"",G=q.dataset.delExamTitle||"экзамен";if(W&&window.confirm(`Удалить авторский экзамен «${G}»?`))try{await ln(W),this.flash=`Экзамен «${G}» удалён.`,await p()}catch(H){this.flash=`Ошибка удаления экзамена: ${H.message}`,h()}})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async q=>{q.preventDefault();const W=new FormData(q.currentTarget);try{const G=W.get("chapter_id")?Number(W.get("chapter_id")):null;let H=W.get("module_id")?Number(W.get("module_id")):null,Z=W.get("level_id")?Number(W.get("level_id")):null;if(G&&t.overview){const fe=t.overview.chapters.find(ve=>ve.id===G);fe&&(H=fe.module_id)}if(H&&!Z&&t.overview){const fe=t.overview.modules.find(ve=>ve.id===H);fe&&(Z=fe.level_id)}const te=String(W.get("title")||"").trim(),ne=String(W.get("group_id")||"").trim()||null,B=ne&&z.size>0?[...z]:null,xe=W.get("notify_students")!==null;if(await nn({scope:String(W.get("scope")||"group_custom"),title:te,level_id:Z,module_id:H,chapter_id:G,group_id:ne,student_ids:B,question_count:Number(W.get("question_count")||10),time_limit_min:Number(W.get("time_limit_min")||15),pass_pct:Number(W.get("pass_pct")||80),status:"published",created_by:t.studentId}),ne&&xe)try{if(B&&B.length>0)for(const fe of B)await zt({title:`Назначен экзамен: ${te}`,body:`Преподаватель назначил вам экзамен «${te}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"student",audienceRef:fe});else await zt({title:`Новый экзамен: ${te}`,body:`Преподаватель открыл экзамен «${te}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"group",audienceRef:ne})}catch{}this.flash=B&&B.length>0?`✓ Экзамен назначен лично выбранным ученикам (${B.length} чел.)!`:ne?"✓ Экзамен опубликован для выбранной группы!":"✓ Новый экзамен создан и опубликован!",await p()}catch(G){this.flash=`Ошибка создания экзамена: ${G.message}`,h()}})};if(t.autoStartPlacement){t.onClearAutoStartPlacement?.();const m=d.find(f=>f.scope==="placement"&&f.status==="published");if(m){await u(m);return}}h()}catch(d){e.innerHTML=`<div class="card"><p style="color:var(--danger)">${s(a("ex_load_err"))}: ${s(d.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const As={ru:{title:"Рейтинг группы",week:"Неделя",today:"Сегодня",all:"Всё время",words:"выучено слов",you:"Вы",showAll:"Показать всю группу",showTop:"Свернуть до Топ-5",weekNote:"Очки с понедельника. Каждую неделю рейтинг начинается заново.",todayNote:"Очки, набранные учениками группы за сегодняшний день.",allNote:"Общий рейтинг группы за всё время обучения.",empty:"В группе пока нет участников.",loading:"Загрузка рейтинга…"},tt:{title:"Төркем рейтингы",week:"Атна",today:"Бүген",all:"Бөтен вакыт",words:"өйрәнелгән сүз",you:"Сез",showAll:"Бөтен төркемне күрсәтү",showTop:"Топ-5 кә калдыру",weekNote:"Очколар дүшәмбедән санала. Һәр атна саен рейтинг яңадан башлана.",todayNote:"Төркем укучылары бүген җыйган очколар.",allNote:"Бөтен уку дәверендәге гомуми төркем рейтингы.",empty:"Төркемдә әлегә катнашучылар юк.",loading:"Рейтинг йөкләнә…"},uz:{title:"Guruh reytingi",week:"Hafta",today:"Bugun",all:"Barcha vaqt",words:"oʻrganilgan soʻz",you:"Siz",showAll:"Butun guruhni koʻrsatish",showTop:"Top-5 ga yigʻish",weekNote:"Ballar dushanbadan hisoblanadi. Har hafta reyting qaytadan boshlanadi.",todayNote:"Guruh oʻquvchilari bugun toʻplagan ballar.",allNote:"Barcha oʻqish davridagi umumiy guruh reytingi.",empty:"Guruhda hozircha ishtirokchilar yoʻq.",loading:"Reyting yuklanmoqda…"},"uz-Cyrl":{title:"Гуруҳ рейтинги",week:"Ҳафта",today:"Бугун",all:"Барча вақт",words:"ўрганилган сўз",you:"Сиз",showAll:"Бутун гуруҳни кўрсатиш",showTop:"Топ-5 га йиғиш",weekNote:"Баллар душанбадан ҳисобланади. Ҳар ҳафта рейтинг қайтадан бошланади.",todayNote:"Гуруҳ ўқувчилари бугун тўплаган баллар.",allNote:"Барча ўқиш давридаги умумий гуруҳ рейтинги.",empty:"Гуруҳда ҳозирча иштирокчилар йўқ.",loading:"Рейтинг юкланмоқда…"},tg:{title:"Рейтинги гурӯҳ",week:"Ҳафта",today:"Имрӯз",all:"Ҳама вақт",words:"калимаи омӯхташуда",you:"Шумо",showAll:"Нишон додани тамоми гурӯҳ",showTop:"Ҷамъ кардан то Топ-5",weekNote:"Имтиёзҳо аз рӯзи душанбе ҳисоб мешаванд. Ҳар ҳафта рейтинг аз нав оғоз мешавад.",todayNote:"Имтиёзҳое, ки шогирдони гурӯҳ имрӯз ба даст овардаанд.",allNote:"Рейтинги умумии гурӯҳ барои тамоми давраи омӯзиш.",empty:"Дар гурӯҳ ҳанӯз иштирокчиён нестанд.",loading:"Боркунии рейтинг…"}};function cn(i){return i===1?"🥇":i===2?"🥈":i===3?"🥉":String(i)}async function un(i,e){if(!e){i.innerHTML="";return}const{data:t,error:a}=await x.from("group_members").select("group_id, groups(id, name, archived_at)").eq("student_id",e);if(a||!t?.length){i.innerHTML="";return}const d=[];for(const m of t)m.groups&&!m.groups.archived_at&&d.push({id:m.groups.id,name:m.groups.name});if(!d.length){i.innerHTML="";return}let n=d[0].id,r="week",o=!1,c=[],p=!0;const u=async()=>{p=!0,h();const{data:m,error:f}=await x.rpc("get_group_leaderboard",{p_group_id:n,p_period:r});p=!1,c=!f&&Array.isArray(m)?m:[],h()},l=(m,f,v)=>{const _=v?"border-color:var(--gold);background:rgba(228,173,59,.14)":"border-color:var(--border);background:var(--bg)",b=m.is_me?`${m.full_name} (${f.you})`:m.full_name;return`
      <div class="row" style="justify-content:space-between;padding:10px 14px;border-radius:14px;border:1px solid;${_}">
        <div class="row" style="gap:12px;min-width:0">
          <div style="min-width:26px;text-align:center;font-weight:800;font-size:${m.rank<=3?"18px":"15px"}">
            ${cn(m.rank)}
          </div>
          <div style="min-width:0">
            <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s(b)}</div>
            <div class="small muted">${s(f.words)}: ${m.words_learned}</div>
          </div>
        </div>
        <div style="font-weight:800;font-size:17px;color:${v?"var(--gold)":"var(--brand)"};flex-shrink:0">
          ${m.xp}
        </div>
      </div>
    `},h=()=>{const m=As[j.prefs.lang]||As.ru,f=d.find(k=>k.id===n)??d[0],v=o?c:c.slice(0,5),_=c.find(k=>k.is_me),b=!o&&_&&!v.some(k=>k.is_me),E=r==="week"?m.weekNote:r==="today"?m.todayNote:m.allNote;i.innerHTML=`
      <section class="card" style="margin-top:16px;margin-bottom:16px">
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <h3 style="margin:0;font-size:19px">🏆 ${s(m.title)} «${s(f.name)}»</h3>
          ${d.length>1?`<select id="lb-group-select" class="admin-select" style="width:auto;padding:4px 10px;font-size:13px">
                   ${d.map(k=>`<option value="${k.id}" ${k.id===n?"selected":""}>${s(k.name)}</option>`).join("")}
                 </select>`:""}
        </div>

        <div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap">
          <button type="button" class="seg-btn ${r==="week"?"active":""}" data-lb-period="week">${s(m.week)}</button>
          <button type="button" class="seg-btn ${r==="today"?"active":""}" data-lb-period="today">${s(m.today)}</button>
          <button type="button" class="seg-btn ${r==="all"?"active":""}" data-lb-period="all">${s(m.all)}</button>
        </div>

        ${p?`<p class="small muted" style="margin:0">${s(m.loading)}</p>`:c.length===0?`<p class="small muted" style="margin:0">${s(m.empty)}</p>`:`
          <div class="list-stack" style="gap:8px">
            ${v.map(k=>l(k,m,k.is_me)).join("")}
            ${b&&_?`<div style="margin-top:4px">${l(_,m,!0)}</div>`:""}
          </div>
          ${c.length>5?`<button type="button" class="btn outline sm" id="lb-toggle-all" style="margin-top:10px;width:100%">
                   ${s(o?m.showTop:`${m.showAll} (${c.length})`)}
                 </button>`:""}
          <p class="small muted" style="margin:10px 0 0">${s(E)}</p>
        `}
      </section>
    `,i.querySelector("#lb-group-select")?.addEventListener("change",k=>{n=k.target.value||d[0].id,o=!1,u()}),i.querySelectorAll("[data-lb-period]").forEach(k=>{k.addEventListener("click",()=>{const w=k.dataset.lbPeriod||"week";w!==r&&(r=w,u())})}),i.querySelector("#lb-toggle-all")?.addEventListener("click",()=>{o=!o,h()})};await u()}const da="ar_last_lesson_id",pn="ar_placement_done";function mn(i){try{localStorage.setItem(da,String(i))}catch{}}function hn(){try{const i=localStorage.getItem(da),e=i?Number(i):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function fn(i,e){const t=e.overview,a=t?.levels??[],d=t?.modules??[],n=t?.chapters??[],r=(t?.lessons??[]).filter(O=>O.status==="published"),o=new Set(r.map(O=>O.id)),c=e.profile,p=Ht(),u=new Set,l=new Set;for(const[O,U]of Object.entries(p)){const Q=Number(O);o.has(Q)&&(U.best_score>=he&&u.add(Q),U.golden&&l.add(Q))}let h=0,m=0,f=!1;if(e.userId){const O=Gt(c?.tz||"Europe/Moscow"),U=`home_stats:${e.userId}`,Q=se=>{if(se){for(const le of se.completedIds)o.has(le)&&u.add(le);for(const le of se.goldenIds)o.has(le)&&l.add(le);h=se.learnedWords,m=se.passedExams,f=se.dayIso===O?se.normDoneToday:!1}};if(!ie())Q(await we(U));else try{const[se,le,be,$e]=await Promise.all([x.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),x.from("word_progress").select("stage, known").eq("student_id",e.userId),x.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),x.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",O).maybeSingle()]);for(const ue of se.data??[])o.has(ue.lesson_id)&&((ue.best_score>=he||ue.completed_at)&&u.add(ue.lesson_id),ue.golden&&l.add(ue.lesson_id));h=(le.data??[]).filter(ue=>mt(ue)).length,m=(be.data??[]).filter(ue=>ue.passed&&ue.exams?.scope!=="placement").length,f=!!$e.data?.completed_at,et(U,{completedIds:[...u],goldenIds:[...l],learnedWords:h,passedExams:m,normDoneToday:f,dayIso:O})}catch{Q(await we(U))}}const v=e.progression??null,_=O=>!v||v.unlockedLessonIds.has(O),b=c?.current_level_id?a.find(O=>O.id===c.current_level_id):void 0,E=hn(),k=E&&_(E)?r.find(O=>O.id===E):void 0,w=(()=>{if(!k)return;const O=n.find(Q=>Q.id===k.chapter_id),U=O?d.find(Q=>Q.id===O.module_id):void 0;return U?a.find(Q=>Q.id===U.level_id):void 0})(),$=a.find(O=>d.some(U=>U.level_id===O.id)&&(!v||v.unlockedLevelIds.has(O.id))),R=a.find(O=>d.some(U=>U.level_id===O.id)),T=(b&&(!v||v.unlockedLevelIds.has(b.id))?b:void 0)??w??$??R??a[0]??null,C=T?d.filter(O=>O.level_id===T.id):[],P=C.flatMap(O=>n.filter(U=>U.module_id===O.id).flatMap(U=>r.filter(Q=>Q.chapter_id===U.id))),D=P.filter(O=>u.has(O.id)).length,N=Math.max(1,P.length),I=P.length>0?Math.min(100,Math.round(D/N*100)):0,y=P.filter(O=>_(O.id)),S=r.filter(O=>_(O.id));let L;if(k&&!u.has(k.id))L=k;else if(k&&u.has(k.id)){const O=y.findIndex(U=>U.id===k.id);O>=0&&(L=y.slice(O+1).find(U=>!u.has(U.id))||y.find(U=>!u.has(U.id)))}L||(L=y.find(O=>!u.has(O.id))||S.find(O=>!u.has(O.id))||k||y[y.length-1]||S[0]||r[0]);const F=(()=>{const O=P.length>0?P:r,U=O.filter(le=>_(le.id)&&!u.has(le.id)),Q=O.find(le=>!_(le.id)),se=[...U.slice(0,3)];return Q&&se.length<3&&se.push(Q),se.length>0?se:y.slice(0,3)})(),Y=(()=>{try{return localStorage.getItem(pn)==="1"}catch{return!1}})(),oe=!c?.placement_completed_at&&!Y&&c?.study_mode!=="group"&&u.size===0;let X="Следующий шаг",M=L?L.title:"Выберите модуль для старта",z="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",V="Продолжить урок →",q=()=>{L?e.onOpenLesson(L):e.onOpenStudyAll()};const W=C.flatMap(O=>n.filter(U=>U.module_id===O.id)),G=v?W.find(O=>{const U=v.chapters.get(O.id);return!!(U&&U.unlocked&&!U.completed)}):void 0,H=G?v?.chapters.get(G.id):void 0,Z=v?C.find(O=>{const U=v.modules.get(O.id);return!!(U&&U.unlocked&&U.chaptersOk&&!U.completed)}):void 0,te=Z?v?.modules.get(Z.id):void 0,ne=j.prefs.lang,B=O=>A(ne,O);oe&&u.size===0?(X=B("home_rec_start_badge"),M=B("home_rec_start_title"),z=B("home_rec_start_desc"),V=B("home_rec_start_cta"),q=e.onOpenPlacement):te?.moduleExamId&&e.onOpenExamId?(X="Рубеж модуля",M=te.moduleExamTitle||"Сдайте итоговый экзамен модуля",z="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",V="Сдать экзамен модуля →",q=()=>e.onOpenExamId?.(te.moduleExamId)):G&&H&&H.lessonsOk&&!H.wordsOk?(X="Рубеж главы · Слова",M=`Закрепите 70% слов: ${G.title}`,z=`Все уроки главы сданы! В Практике освоено ${H.wordsPracticed} из ${H.wordsTotal} слов (нужно минимум ${H.wordsRequired}).`,V="Закрепить слова главы →",q=()=>{if(e.onPracticeChapterWords){const O=H.unpracticedWordIds.length>0?H.unpracticedWordIds:H.wordIds;e.onPracticeChapterWords(G.title,O,H.wordIds)}else e.onOpenDailyNorm()}):H&&H.examReady&&!H.examPassed&&H.chapterExamId?(X="Рубеж главы · Экзамен",M=H.chapterExamTitle||"Сдайте экзамен главы",z="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",V="Сдать экзамен главы →",q=()=>{e.onOpenExamId?e.onOpenExamId(H.chapterExamId):e.onOpenExams()}):e.userId&&!f?(X=B("home_rec_daily_badge"),M=c?.daily_goal?B("home_rec_daily_title").replace("{n}",String(c.daily_goal)):B("home_rec_daily_setup"),z=B("home_rec_daily_desc"),V=B("home_rec_daily_cta"),q=e.onOpenDailyNorm):P.length>0&&D>=P.length&&(X="Аттестация уровня",M="Все уроки текущего уровня пройдены",z="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",V="Открыть экзамены →",q=e.onOpenExams);const xe=[{label:B("home_lessons_passed"),value:`${u.size} ${l.size>0?`(${B("study_golden")}: ${l.size})`:""}`.trim(),accent:u.size>0},{label:B("home_words_and_exams"),value:`${h} ${B("home_unit_words")} · ${m} ${B("home_unit_exams")}`,accent:h>0||m>0},{label:B("home_streak_and_xp"),value:`${c?.streak??0} ${B("home_unit_days")} · ${c?.xp??0} XP`,accent:(c?.streak??0)>0||(c?.xp??0)>0}],fe=c?.role==="teacher"||c?.role==="admin",ve=c?.role==="admin";X==="Следующий шаг"&&(X=B("home_next_step")),V==="Продолжить урок →"&&(V=B("home_continue_lesson"));const Me=(e.profile?.full_name||"").trim().split(/\s+/)[0]||"",Re=`${B("home_hero_title")}${Me?`, ${Me}`:""}!`;i.innerHTML=`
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
        <h1>${s(Re)}</h1>
        <p class="hero-sub">
          ${s(B("home_hero_sub"))}
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>${s(B("home_progress_level"))} (${s(T?.code||"L1")})</span>
            <b>${D} / ${P.length} · ${I}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${I}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${L?`<button type="button" class="btn gold" id="home-btn-continue" title="${s(L.title)}">
                   ${s(B("home_continue"))}
                 </button>`:`<button type="button" class="btn gold" id="home-btn-study">${s(B("home_goto_study"))}</button>`}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">${s(B("home_daily_norm"))}</button>
          ${oe?`<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">${s(B("home_placement"))}</button>`:""}
        </div>
        ${L?`<div class="small" style="margin-top:10px;opacity:0.88">
                 ${s(B("home_cur_lesson"))}: <b>${s(L.title)}</b>
               </div>`:""}
      </div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${f?"ok":""}">${s(B(f?"home_daily_norm_done":"home_daily_norm"))}</span>
          <span class="small muted">${c?.daily_goal?`${c.daily_goal} ${s(B("home_unit_words_day"))}`:""}</span>
        </div>
        <h3 style="margin:10px 0 4px">${s(B(f?"home_great_streak":"home_words_of_day"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${s(B("prac_sub"))}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">${s(B("home_open_words_practice"))}</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${s(X)}</span>
        <h3 style="margin:10px 0 4px">${s(M)}</h3>
        <p class="small muted" style="margin:0 0 12px">${s(z)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${s(V)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">${s(B("home_achievements"))}</span>
        <div class="home-ach-list">
          ${xe.map(O=>`
            <div class="home-ach-row">
              <span class="small muted">${s(O.label)}</span>
              <b class="small ${O.accent?"text-brand":""}">${s(O.value)}</b>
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
            <span class="ar" style="font-size:20px;color:var(--brand)">${Qs(T.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${s(T.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">${s(B("home_all_levels"))}</button>
      </div>

      <div class="modules-grid">
        ${C.map(O=>{const U=v?.modules.get(O.id),Q=!U||U.unlocked,se=n.filter(ye=>ye.module_id===O.id),le=se.flatMap(ye=>r.filter(Be=>Be.chapter_id===ye.id)),be=le.filter(ye=>u.has(ye.id)).length,$e=le.length>0?Math.round(be/le.length*100):0;return`
              <button
                type="button"
                class="card module-card ${Q?"":"is-locked"}"
                data-home-module="${O.id}"
                ${Q?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${se.length} ${s(B("home_unit_ch"))} · ${le.length} ${s(B("home_unit_les"))}</span>
                  ${Q?U?.completed?`<span class="badge ok">${Bt} <span>${s(B("home_completed"))}</span></span>`:`<span class="badge ${be>0?"ok":""}">${$e}%</span>`:`<span class="badge lock-badge">${me} <span>${s(B("home_in_order"))}</span></span>`}
                </div>
                <div class="module-card-title">${s(O.title)}</div>
                ${O.title_ar?`<div class="ar module-card-ar">${s(O.title_ar)}</div>`:""}
                ${O.description?`<p class="small muted module-card-desc">${s(O.description)}</p>`:""}
                <div class="module-card-footer">
                  ${!Q&&U?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${me} <span>${s(U.lockReason)}</span></div>`:""}
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${$e}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">${s(B("home_passed_of"))}: <b>${be}</b> / ${le.length}</span>
                    <span class="module-card-cta">${s(B(Q?"home_open_module":"home_locked"))}</span>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `:""}

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${F.length>0?`
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">${s(B("home_upcoming_title"))}</h2>
          <p class="small muted" style="margin:2px 0 0">${s(B("home_upcoming_sub"))}</p>
        </div>
      </div>
      <div class="list-stack">
        ${F.map(O=>{const U=v?.lessons.get(O.id),Q=!U||U.unlocked,se=O.lesson_type==="alphabet"?"Письменность":O.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
              <button
                type="button"
                class="lesson-row-btn ${Q?"":"is-locked"}"
                data-home-lesson="${O.id}"
                ${Q?"":"disabled"}
              >
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${se}</span>
                    <span class="small muted">~${O.estimated_min} мин</span>
                    ${u.has(O.id)?'<span class="badge ok">Пройден</span>':Q?"":`<span class="badge lock-badge">${me} <span>Следующий по очереди</span></span>`}
                  </div>
                  <div class="lesson-row-title">${s(O.title)}</div>
                  ${O.title_ar?`<div class="ar small muted lesson-row-ar">${s(O.title_ar)}</div>`:""}
                  ${!Q&&U?.lockReason?`<div class="small muted" style="margin-top:3px">${s(U.lockReason)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">${Q?"→":me}</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,i.querySelector("#home-btn-continue")?.addEventListener("click",()=>{L&&e.onOpenLesson(L)}),i.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),i.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#widget-rec-action")?.addEventListener("click",q),i.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.());const tt=i.querySelector("#home-group-leaderboard-slot");tt&&e.userId&&ie()&&un(tt,e.userId),i.querySelectorAll("[data-home-module]").forEach(O=>{O.addEventListener("click",()=>{const U=Number(O.dataset.homeModule);v&&v.modules.get(U)?.unlocked===!1||T&&U&&e.onOpenModuleInStudy(T.id,U)})}),i.querySelectorAll("[data-home-lesson]").forEach(O=>{O.addEventListener("click",()=>{const U=Number(O.dataset.homeLesson);if(v&&v.lessons.get(U)?.unlocked===!1)return;const Q=r.find(se=>se.id===U);Q&&e.onOpenLesson(Q)})})}const Ke="https://live.darulmaarif.ru";async function gn(){const{data:i}=await x.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=i?.value?.trim();return e?e.replace(/\/+$/,""):Ke}async function vn(i){const{data:e,error:t}=await x.rpc("set_live_server_url",{p_url:i});if(t)throw t;return String(e||Ke)}async function bn(){const{data:i,error:e}=await x.rpc("live_whoami");if(e)throw e;return i??null}async function Dt(){const{data:i,error:e}=await x.rpc("live_audience_get");if(e)throw e;const t=i??{};return{male:t.male??{mode:"all",students:[]},female:t.female??{mode:"all",students:[]}}}async function yn(i,e,t){const{error:a}=await x.rpc("live_audience_set",{p_section:i,p_mode:e,p_ids:e==="selected"?t:[]});if(a)throw a}async function _n(i){const{data:e,error:t}=await x.rpc("live_notify",{p_title:i.title,p_body:i.body,p_section:i.section});if(t)throw t;const d=(Array.isArray(e)?e:[]).reduce((n,r)=>n+Number(r.count??0),0);return(async()=>{try{const n=await Dt(),r=p=>p.students.filter(u=>p.mode==="all"||u.on).map(u=>u.id),o=new Set;(i.section==="male"||i.section===null)&&r(n.male).forEach(p=>o.add(p)),(i.section==="female"||i.section===null)&&r(n.female).forEach(p=>o.add(p));const c=[...o];c.length>0&&await x.functions.invoke("send-push",{body:{student_ids:c,title:i.title,body:i.body,data:{target:"live"}}})}catch{}})(),d}function wn(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class $n{liveFrame=null;liveOrigin=Ke;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,t=!1){if(!(e===this.keepAwakeActive&&!t)){this.keepAwakeActive=e;try{const a=window.Capacitor?.Plugins?.KeepAwake;a&&(e?await a.keepAwake():await a.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const a=this.wakeLock;this.wakeLock=null,await a.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await x.auth.getSession(),t=e.session?.access_token;t&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:t},this.liveOrigin)}catch{}}async mount(e,t){if(this.unmount(),!t.userId||!t.profile){e.innerHTML=`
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
      `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,t)});return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const a=t.profile.role==="admin",d=a||t.profile.role==="teacher";let n=Ke,r=null;try{[n,r]=await Promise.all([gn(),bn()])}catch(m){const f=String(m?.message||"").toLowerCase(),v=!ie()||f.includes("load failed")||f.includes("failed to fetch");e.innerHTML=v?`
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
            <p class="small muted" style="margin:0">${s(m.message)}</p>
          </div>
        `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,t)});return}if(!d){const m=r?.classes??[];if(m.length===0){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">👨‍🏫</div>
            <h2 style="margin:0 0 8px">Прямой эфир доступен участникам учебных групп</h2>
            <p class="small muted" style="margin:0 0 16px">
              Чтобы заходить на живые онлайн-трансляции уроков, введите 6-значный код приглашения вашей мужской или женской группы в Личном кабинете.
            </p>
            <button type="button" class="btn gold" id="live-join-grp-btn">Ввести код группы в Личном кабинете →</button>
          </section>
        `,e.querySelector("#live-join-grp-btn")?.addEventListener("click",t.onOpenJoinGroup);return}if(!m.some(v=>v.live)){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px">Эфир сейчас закрыт или идёт для отдельной подгруппы</h2>
            <p class="small muted" style="margin:0">
              Преподаватель включил выборочный доступ к текущему эфиру. Когда начнётся урок для вашей группы, вам придёт уведомление в колокольчик 🔔.
            </p>
          </section>
        `;return}}try{this.liveOrigin=new URL(n).origin}catch{this.liveOrigin=Ke}const o=wn()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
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
    `;const c=e.querySelector("#live-iframe-host");if(c){const m=document.createElement("iframe");m.title=d?"Видеокласс":"Прямой эфир",m.allow=o,m.src=`${n}/`,c.appendChild(m),this.liveFrame=m,m.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=m=>{if(m.origin!==this.liveOrigin||!this.liveFrame||m.source!==this.liveFrame.contentWindow||!m.data)return;const f=m.data.type;f==="vk-ready"?this.sendVkAuthToken():f==="vk-need-auth"&&x.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:p}=x.auth.onAuthStateChange(m=>{(m==="TOKEN_REFRESHED"||m==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>p.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",t.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${n}/`)});const u=e.querySelector("#live-stage-wrap"),l=e.querySelector("#live-exit-fs"),h=m=>{this.fullscreenMode=m,u?.classList.toggle("fullscreen",m),document.body.classList.toggle("live-fullscreen-on",m),l&&(l.hidden=!m)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{h(!this.fullscreenMode)}),l?.addEventListener("click",()=>h(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async m=>{m.preventDefault();const f=new FormData(m.target),v=String(f.get("url")||"").trim();if(v)try{const _=await vn(v);this.flash=`✓ Адрес видеосервера обновлён: ${_}`,await this.mount(e,t)}catch(_){this.flash=`Ошибка сохранения адреса: ${_.message}`,await this.mount(e,t)}})}}const Is=[{key:"listening",icon:Xi,titleKey:"skill_listening",descKey:"skill_listening_desc"},{key:"speaking",icon:Yi,titleKey:"skill_speaking",descKey:"skill_speaking_desc"},{key:"reading",icon:Zi,titleKey:"skill_reading",descKey:"skill_reading_desc"},{key:"writing",icon:en,titleKey:"skill_writing",descKey:"skill_writing_desc"},{key:"grammar_vocab",icon:tn,titleKey:"skill_grammar",descKey:"skill_grammar_desc"}];function xn(i,e){const t=j.prefs.lang,a=n=>A(t,n);if(e.subTab==="skills"&&e.activeSkill){const n=Is.find(o=>o.key===e.activeSkill);i.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${s(a("prac_back_all"))}</button>
        <span class="badge ok">${s(n?a(n.titleKey):"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,i.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const r=i.querySelector("#practice-skill-runner");r&&new Ye().mount(r,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}i.innerHTML=`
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
    </div>

    <div id="practice-sub-slot"></div>
  `,i.querySelectorAll("[data-practice-sub]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.practiceSub||"words";e.onChangeSubTab(r)})});const d=i.querySelector("#practice-sub-slot");if(d){if(e.subTab==="words"){e.wordsSrsView.mount(d,{studentId:e.studentId,profile:e.profile,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onRequireSignIn:e.onRequireSignIn,onProfileUpdated:e.onProfileUpdated});return}d.innerHTML=`
    <div class="grid" style="margin-top:0">
      ${Is.map(n=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${n.icon}</div>
          <h3>${s(a(n.titleKey))}</h3>
          <p class="small muted" style="margin:6px 0 14px">${s(a(n.descKey))}</p>
          <button type="button" class="btn outline sm" data-start-skill="${n.key}">${s(a("prac_start_ex"))}</button>
        </article>
      `).join("")}
    </div>
  `,d.querySelectorAll("[data-start-skill]").forEach(n=>{n.addEventListener("click",()=>{e.onStartSkill(n.dataset.startSkill)})})}}class kn{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,t){const a=j.prefs.lang,d=n=>A(a,n);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(d("srs_loading"))}</p></div>`;try{let n=await ps(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null);const r=async()=>{await t.onProfileUpdated(),n=await ps(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null),o()},o=()=>{const c=n.words.filter(h=>Rt(n.progressMap.get(h.id))),p=n.words.filter(h=>n.favorites.has(h.id)),u=n.words.filter(h=>{const m=n.progressMap.get(h.id);return!!(m&&m.stage>0&&m.stage<3&&!m.known)}),l=n.words.filter(h=>mt(n.progressMap.get(h.id)));e.innerHTML=`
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

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(n,t,{favWords:p,difficultWords:c,learningWords:u,learnedWords:l}):this.renderRetentionStatsAndHistory(n,t,{favCount:p.length,difficultCount:c.length,learningCount:u.length,learnedCount:l.length})}
        `,this.bindEvents(e,n,t,o,r,{favWords:p,difficultWords:c,learningWords:u,learnedWords:l})};o()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${s(n.message)}</p></div>`}}renderDailyNormCard(e,t){const a=t.profile?.daily_goal||null,d=Math.max(1,Et(e.words,e.progressMap));if(!a||this.choosingGoal){const $=j.prefs.lang,R=T=>A($,T);return`
        <section class="card srs-norm-card">
          <span class="badge warn">${s(R("home_daily_norm"))}</span>
          <h2 style="margin:10px 0 6px;font-size:22px">${s(R("srs_how_many_words"))}</h2>
          <p class="muted small" style="margin:0 0 14px">
            ${s(R("srs_pick_tier_sub"))}
          </p>

          <div class="srs-goals-grid">
            ${Ga.map(T=>{const C=T.goal===3?R("srs_tier_3"):T.goal===5?R("srs_tier_5"):T.goal===7?R("srs_tier_7"):R("srs_tier_10");return`
              <button
                type="button"
                class="srs-goal-card ${a===T.goal?"active":""}"
                data-pick-goal="${T.goal}"
              >
                <b style="font-size:18px">${s(C)}</b>
                <span style="font-weight:600">${T.goal} ${s(R("home_unit_words_day"))}</span>
                <span class="small muted">
                  ${s(R("srs_approx_min").replace("{m}",String(T.minutes)))} · ${Math.ceil(d/T.goal)} ${s(R("home_unit_days"))}
                </span>
              </button>
            `}).join("")}
          </div>

          ${a?`<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">${s(R("srs_cancel"))}</button></div>`:""}
        </section>
      `}const n=j.prefs.lang,r=$=>A(n,$),o=$=>r($===3?"srs_tier_3":$===5?"srs_tier_5":$===7?"srs_tier_7":"srs_tier_10"),c=$=>$==="intro"?r("srs_step_intro"):$==="speak"?r("srs_step_speak"):$==="practice"?r("srs_step_practice"):$==="review"?r("srs_step_review"):$==="final"?r("srs_step_final"):Va[$]||$,p=e.words.filter($=>mt(e.progressMap.get($.id))).length,u=e.words.filter($=>Qa(e.progressMap.get($.id))).length,l=Ue(e.words,e.progressMap,e.todayStr,999).length,h=e.todayLog,m=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${s(o(a))} · ${a} ${s(r("home_unit_words_day"))}</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">${s(r("srs_change_goal"))}</button>
      </div>
    `,f=`
      <p class="muted small" style="margin:12px 0 0">
        ${s(r("srs_total_learned"))}: <b style="color:var(--ink)">${p}</b> / ${e.words.length} · ${s(r("srs_due_today"))}: <b style="color:var(--ink)">${l}</b><br />
        ${s(r("srs_confirmed"))}: <b style="color:var(--ink)">${u}</b>
      </p>
      <div style="margin-top:8px">
        ${l>0?`<span class="badge ${l>it?"danger-badge":"warn"}">${s(r("srs_waiting_review"))}: <b>${l}</b></span>`:`<span class="badge ok">${s(r("srs_no_reviews"))}</span>`}
      </div>
      ${l>it?`<p class="muted small" style="margin:8px 0 0">
               ${s(r("srs_waiting_review"))}: ${l}
             </p>`:""}
    `;if(h?.completed_at){const $=Et(e.words,e.progressMap)>0&&l<=it;return`
        <section class="card srs-norm-card">
          ${m}
          <div style="margin-top:12px">
            <span class="badge ok">${s(r("srs_norm_done_badge"))}</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            ${h.new_ids.length} / ${h.review_ids.length}${h.accuracy!=null?` · ${h.accuracy}%`:""}
          </h3>
          ${f}
          ${$?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">${s(r("srs_extra_3"))}</button>
                 </div>`:""}
        </section>
      `}let v=0,_=0,b=[];if(h?(v=h.new_ids.length,_=h.review_ids.length,b=Nt(h.new_ids,h.review_ids).map($=>[c($),!!h.steps[$]])):(v=nt(e.words,e.progressMap,hs(a,l)).length,_=Ue(e.words,e.progressMap,e.todayStr,us[a]).length,b=Nt(Array.from({length:v},($,R)=>R),Array.from({length:_},($,R)=>R)).map($=>[c($),!1])),v===0&&_===0){const $=e.totalProgramWords>e.words.length;return`
        <section class="card srs-norm-card">
          ${m}
          <h3 style="margin:14px 0 4px">${$?"Все слова открытых уроков уже взяты в изучение!":"Все доступные слова программы освоены!"}</h3>
          <p class="muted small" style="margin:0">${$?"Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.":"Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра."}</p>
          ${f}
        </section>
      `}const E=b.filter(([,$])=>$).length,k=Math.max(1,b.length),w=2*Math.PI*34;return`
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
                stroke-dasharray="${w*E/k} ${w}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${E}/${k}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              ${s(_>0?r("srs_today_plan_rev").replace("{n}",String(v)).replace("{r}",String(_)):r("srs_today_plan").replace("{n}",String(v)))}
            </h3>
            <p class="muted small" style="margin:0">${s(r("srs_pass_steps_hint"))}</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${b.map(([$,R])=>`
            <span class="srs-step-chip ${R?"done":""}">
              <i>${R?"✓":"•"}</i> ${s($)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${s(E>0?r("srs_continue_norm"):r("srs_start_norm"))}
        </button>

        ${f}
      </section>
    `}renderTrainingOfDayCard(e,t){const a=o=>A(j.prefs.lang,o),d=fs(e),n=!!e.todayTraining,r=d.length;return`
      <section class="card srs-train-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge warn">${s(a("srs_train_badge"))}</span>
          ${n?`<span class="badge ok">${s(a("srs_train_done"))}</span>`:""}
        </div>

        ${t.studentId?r===0&&!n?`<p class="muted small" style="margin:12px 0 0">
                 ${s(a("srs_empty_cat"))}
               </p>`:`<p class="muted small" style="margin:12px 0 16px">
                 ${r>0?s(a("srs_train_desc").replace("{n}",String(r))):s(a("srs_no_reviews"))}
               </p>
               ${r>0?`<button type="button" class="btn ${n?"outline":""}" id="srs-start-training">
                        ${s(a(n?"srs_train_again":"srs_train_btn"))}
                      </button>`:""}`:`<p class="muted small" style="margin:12px 0 14px">
                 ${s(a("auth_desc_signin"))}
               </p>
               <button type="button" class="btn outline sm" id="srs-goto-signin">${s(a("sign_in"))}</button>`}
      </section>
    `}renderPersonalDictionary(e,t,a){const d=this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:e.words,n=this.searchQuery.trim().toLowerCase(),r=n?d.filter(c=>c.ru.toLowerCase().includes(n)||c.ar_vocalized.includes(n)||c.ar_plain.includes(n)||c.root&&c.root.includes(n)||c.transcription&&c.transcription.toLowerCase().includes(n)):d,o=c=>A(j.prefs.lang,c);return`
      <div class="card" style="margin-bottom:14px">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div class="row" style="gap:6px">
            <button type="button" class="seg-btn ${this.filter==="all"?"active":""}" data-dict-filter="all">
              ${s(o("srs_filter_all"))} (${e.words.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="favorites"?"active":""}" data-dict-filter="favorites">
              ${s(o("srs_filter_fav"))} (${a.favWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="difficult"?"active":""}" data-dict-filter="difficult">
              ${s(o("srs_filter_hard"))} (${a.difficultWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learning"?"active":""}" data-dict-filter="learning">
              ${s(o("srs_filter_learning"))} (${a.learningWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learned"?"active":""}" data-dict-filter="learned">
              ${s(o("srs_filter_learned"))} (${a.learnedWords.length})
            </button>
          </div>

          ${r.length>=2?`<button type="button" class="btn gold sm" id="srs-custom-drill">
                   ${s(o("srs_drill_list"))} (${Math.min(12,r.length)})
                 </button>`:""}
        </div>

        <div style="margin-top:12px">
          <input
            type="search"
            id="srs-dict-search"
            class="admin-select"
            placeholder="${s(o("srs_search_ph"))}"
            value="${s(this.searchQuery)}"
          />
        </div>
      </div>

      ${r.length===0?`<div class="card"><p class="muted" style="margin:0">${s(o("srs_empty_cat"))}</p></div>`:`
        <div class="vocab-grid">
          ${r.map(c=>{const p=e.progressMap.get(c.id),u=e.favorites.has(c.id);return this.renderWordCard(c,p,u,t.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,t,a,d){const n=c=>A(j.prefs.lang,c);let r=`<span class="badge">${s(n("srs_badge_new"))}</span>`;t?.known||t&&t.stage>=3?r=`<span class="badge ok">${s(n("srs_badge_learned"))}${t.interval_days?` · ${t.interval_days} ${s(n("home_unit_days"))}`:""}</span>`:t&&t.stage>0&&(r=`<span class="badge warn">${s(n("srs_badge_stage"))} ${t.stage}/5${t.next_review?` · ${s(n("srs_badge_rev"))} ${t.next_review.slice(5)}`:""}</span>`);const o=Rt(t)?`<span class="badge danger-badge">${s(n("srs_badge_hard"))}</span>`:"";return`
      <article class="card vocab-card">
        <div class="row" style="justify-content:space-between">
          <div class="row" style="gap:6px">
            ${r}
            ${o}
          </div>
          <div class="row" style="gap:6px">
            <button
              type="button"
              class="icon-btn ${a?"fav-active":""}"
              title="${a?"Убрать из избранного":"В избранное"}"
              data-toggle-fav="${e.id}"
            >${a?"★":"☆"}</button>
            <button type="button" class="icon-btn" title="Прослушать" data-dict-say="${e.id}">
              ${re}
            </button>
          </div>
        </div>

        <div class="ar vocab-ar">${s(ae(e.ar_vocalized,d))}</div>
        ${e.transcription?`<div class="small muted">[${s(vt(e.transcription,j.prefs.lang))}]</div>`:""}
        <div class="vocab-ru">${s(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${s(bt(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>${s(n("srs_root"))}: <b class="ar">${s(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>${s(n("srs_plural"))}: <b class="ar">${s(ae(e.plural_ar,d))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,t,a){const d=u=>A(j.prefs.lang,u),n=Math.max(1,e.words.length),r=Math.max(0,e.words.length-a.learningCount-a.learnedCount),o=e.history.filter(u=>u.is_correct).length,c=e.history.length>0?Math.round(o/e.history.length*100):100,p=new Map(e.words.map(u=>[u.id,u]));return`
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
          <div style="font-size:30px;font-weight:800;color:var(--brand)">${c}%</div>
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
              <b>${r}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(r/n*100)}%"></i></div>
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
                ${e.history.map(u=>{const l=u.word_id?p.get(u.word_id):void 0,h=new Date(u.reviewed_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                      <tr>
                        <td class="ar" style="font-size:21px">${s(l?ae(l.ar_vocalized,t.harakatMode):"—")}</td>
                        <td>${s(l?.ru||"—")}</td>
                        <td>${u.is_correct?`<span class="badge ok">${s(d("stat_res_ok"))}${u.rating===3?` · ${s(d("quiz_rate_easy"))}`:u.rating===1?` · ${s(d("quiz_rate_hard"))}`:""}</span>`:`<span class="badge danger-badge">${s(d("stat_res_err"))}</span>`}</td>
                        <td class="small muted">${u.stage_before??0} → <b>${u.stage_after??0}</b></td>
                        <td class="small muted">${s(h)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,t,a,d,n,r){e.querySelectorAll("[data-srs-sub]").forEach(p=>{p.addEventListener("click",()=>{this.subTab=p.dataset.srsSub||"dictionary",d()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",a.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,d()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,d()}),e.querySelectorAll("[data-pick-goal]").forEach(p=>{p.addEventListener("click",async()=>{if(!a.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",a.onRequireSignIn();return}const u=Number(p.dataset.pickGoal);try{await Ja(u),this.choosingGoal=!1,this.flash=t.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${u} ${Ka(u,["новое слово","новых слова","новых слов"])} в день!`,await n()}catch(l){this.flash=`Ошибка сохранения уровня: ${l.message}`,await n()}})});const o=()=>{const p=nt(t.words,t.progressMap,3,t.todayLog?.new_ids??[]);if(!p.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,a);return}Ge.openDailyNorm({log:{student_id:a.studentId||"",day:t.todayStr,goal:3,new_ids:p.map(u=>u.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile?.streak??0,onFinished:n})};e.querySelector("#srs-start-extra")?.addEventListener("click",o),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!a.studentId||!a.profile?.daily_goal){a.onRequireSignIn();return}try{let p=t.todayLog;if(!p){const u=a.profile.daily_goal,l=Ue(t.words,t.progressMap,t.todayStr,999).length,h=nt(t.words,t.progressMap,hs(u,l)),m=Ue(t.words,t.progressMap,t.todayStr,us[u]);p=await Xa(h.map(f=>f.id),m.map(f=>f.id))}Ge.openDailyNorm({log:p,extraMode:!1,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile.streak,onFinished:n,onStartExtra:Et(t.words,t.progressMap)>p.new_ids.length?o:void 0})}catch(p){this.flash=`Не удалось запустить норму: ${p.message}`,await n()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const p=fs(t);p.length&&Ge.openWorkout({title:A(j.prefs.lang,"srs_train_badge"),targetWords:p,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!t.todayTraining,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-filter]").forEach(p=>{p.addEventListener("click",()=>{this.filter=p.dataset.dictFilter||"all",d()})});const c=e.querySelector("#srs-dict-search");c?.addEventListener("input",()=>{this.searchQuery=c.value;const p=c.selectionStart??this.searchQuery.length;d();const u=e.querySelector("#srs-dict-search");u&&(u.focus(),u.setSelectionRange(p,p))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const u=(this.filter==="favorites"?r.favWords:this.filter==="difficult"?r.difficultWords:this.filter==="learning"?r.learningWords:this.filter==="learned"?r.learnedWords:t.words).slice(0,12);u.length<2||Ge.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:u,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-say]").forEach(p=>{p.addEventListener("click",()=>{const u=t.words.find(l=>l.id===Number(p.dataset.dictSay));u&&K.speakArabic(u.ar_vocalized,"m",u.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(p=>{p.addEventListener("click",async()=>{const u=Number(p.dataset.toggleFav),l=t.favorites.has(u),h=await Vt(a.studentId,u,l);h?t.favorites.add(u):t.favorites.delete(u),p.textContent=h?"★":"☆",p.classList.toggle("fav-active",h)})})}}async function Sn(i,e){let t={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},a=null,d=[],n={},r=null,o={};const c=async()=>{t=await $i(e.studentId),n={};for(const[u,l]of Object.entries(t.writtenSubs))l.files?.length&&(n[u]=await na(l.files))},p=()=>{if(a){const u=a;i.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${s(je[u.type])}</span>
              <h3 style="margin:6px 0 0">${s(u.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,i.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{a=null,p()});const l=i.querySelector("#hw-runner-slot");l&&new Ye().mount(l,{exercises:d,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(h,m)=>{await Si(u.id,h,m),a=null,r=`✓ Домашнее задание «${u.title}» сдано (${h}%)! Начислено +25 XP за первое выполнение.`,await c(),p(),await e.onChanged()}});return}i.innerHTML=`
      ${r?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${s(r)}</b></div>`:""}

      <div class="srs-top-cards" style="margin-bottom:16px">
        <!-- Мои группы + Вход по коду приглашения -->
        <section class="card">
          <h3 style="margin:0 0 8px">${s(A(j.prefs.lang,"hw_group_title"))}</h3>
          ${t.groups.length===0?`<p class="small muted" style="margin:0 0 12px">
                   ${s(A(j.prefs.lang,"hw_group_solo_desc"))}
                 </p>`:`
                <div class="list-stack" style="margin-bottom:12px">
                  ${t.groups.map(u=>`
                    <div class="admin-item-row" style="padding:10px 12px">
                      <div>
                        <b>${s(u.name)}</b>
                        <div class="small muted">${s(lt(u.section))}</div>
                      </div>
                      <button type="button" class="btn outline sm" data-leave-group="${u.id}" data-group-name="${s(u.name)}">Выйти</button>
                    </div>
                  `).join("")}
                </div>
                <p class="small muted" style="margin:0 0 8px">Присоединиться к ещё одной группе:</p>
              `}
          <form id="join-group-form" class="row">
            <input
              name="code"
              placeholder="${s(A(j.prefs.lang,"hw_group_code_ph"))}"
              maxlength="12"
              class="admin-select"
              style="width:170px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">${s(A(j.prefs.lang,"hw_group_join"))}</button>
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
            ${t.assignments.map(u=>{const l=t.groups.find(m=>m.id===u.group_id)?.name||"Группа";if(u.type==="written"){const m=t.writtenSubs[u.id],f=n[u.id]??[],v=t.refs[u.id],_=m?m.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':m.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${s(l)}</span>
                          <span class="badge">${s(je[u.type])}</span>
                          ${u.due_date?`<span class="small muted">Срок: <b>${s(u.due_date)}</b></span>`:""}
                        </div>
                        ${_}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${s(u.title)}</h4>
                      ${u.instructions?`<p class="small muted" style="margin:0 0 10px">${s(u.instructions)}</p>`:""}

                      ${m?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>Комментарий преподавателя:</b> ${s(m.teacher_comment)}
                             </div>`:""}

                      ${m&&v?`<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>🔑 Эталон для самопроверки:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${s(v)}</div>
                             </div>`:""}

                      ${f.length?`<div class="small muted" style="margin-bottom:6px">Ваши загруженные фото тетради (${f.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${f.map(b=>b.name.toLowerCase().endsWith(".pdf")?`<a href="${s(b.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${s(b.name)}</a>`:`<a href="${s(b.url)}" target="_blank" rel="noopener">
                                          <img src="${s(b.url)}" alt="${s(b.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
                                        </a>`).join("")}
                             </div>`:""}

                      ${o[u.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>${s(o[u.id])}</b>
                             </div>`:""}

                      <details ${!m||m.status==="redo"?"open":""}>
                        <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                          ${m?"Обновить ответ или прикрепить новые фото тетради":"✍️ Сдать письменную работу / фото тетради (+25 XP)"}
                        </summary>
                        <form class="form-submit-written" data-asg-id="${u.id}" style="margin-top:10px">
                          <div class="field">
                            <label class="small">Письменный ответ или комментарий к работе</label>
                            <textarea
                              name="note"
                              rows="2"
                              class="admin-textarea"
                              placeholder="Можете написать арабский текст или комментарий к фото тетради..."
                            >${s(m?.note||"")}</textarea>
                          </div>
                          <div class="field">
                            <label class="small">Фото тетради или PDF (до 10 файлов, до 10 МБ)</label>
                            <input type="file" name="files" accept="image/jpeg,image/png,image/webp,application/pdf" multiple />
                          </div>
                          <button type="submit" class="btn sm">Отправить работу преподавателю</button>
                        </form>
                      </details>
                    </div>
                  `}const h=t.quizSubs[u.id];return`
                  <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                    <div class="row" style="justify-content:space-between;margin-bottom:6px">
                      <div class="row" style="gap:6px">
                        <span class="badge">${s(l)}</span>
                        <span class="badge">${s(je[u.type])}</span>
                        ${u.due_date?`<span class="small muted">Срок: <b>${s(u.due_date)}</b></span>`:""}
                      </div>
                      ${h?`<span class="badge ok">✓ Сдано: ${h.score}%</span>`:`<span class="badge">Вопросов: ${u.question_count}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${s(u.title)}</h4>
                    ${u.instructions?`<p class="small muted" style="margin:0 0 10px">${s(u.instructions)}</p>`:""}
                    ${h?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${s(h.teacher_comment)}
                           </div>`:""}
                    ${o[u.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>${s(o[u.id])}</b>
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${u.id}">
                      ${h?"Пройти повторно для улучшения балла":"▶ Начать выполнение (+25 XP)"}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,i.querySelectorAll("[data-leave-group]").forEach(u=>{u.addEventListener("click",async()=>{const l=u.dataset.leaveGroup||"",h=u.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${h}»?`)&&(await xi(l),r=`Вы покинули группу «${h}».`,await c(),p(),await e.onChanged())})}),i.querySelectorAll("[data-start-hw-quiz]").forEach(u=>{u.addEventListener("click",async()=>{const l=u.dataset.startHwQuiz||"",h=t.assignments.find(m=>m.id===l);if(h){u.setAttribute("disabled","true"),u.textContent="Загрузка заданий…";try{delete o[l];const m=await ki(l);if(!m.length){o[l]="В выбранном уроке пока нет опубликованных тестовых упражнений.",p();return}a=h,d=m,p()}catch(m){o[l]=`Ошибка загрузки задания: ${m.message}`,p()}}})}),i.querySelectorAll(".form-submit-written").forEach(u=>{u.addEventListener("submit",async l=>{l.preventDefault();const h=u.dataset.asgId||"",m=u.querySelector('textarea[name="note"]'),f=u.querySelector('input[type="file"]'),v=u.querySelector('button[type="submit"]'),_=(m?.value||"").trim(),b=f?.files,E=t.writtenSubs[h]?.files??[];if(!_&&(!b||b.length===0)&&E.length===0){o[h]="Напишите ответ или прикрепите хотя бы одно фото тетради.",p();return}v&&(v.disabled=!0,v.textContent="Загрузка файлов в защищённое хранилище…");try{let k=[...E];if(b&&b.length>0){const w=await Li(e.studentId,h,b);k=[...E,...w].slice(-10)}await Ei({assignmentId:h,note:_,files:k}),o[h]="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await c(),p(),await e.onChanged()}catch(k){o[h]=`Не удалось отправить работу: ${k.message}`,p()}})})};await c(),p()}const Ln={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function En(i,e){const t=e.profile,a=e.overview,d=Gt(t?.tz||"Europe/Moscow"),n=`cabinet_snap:${e.userId}`;let r={lp:[],wp:[],att:[],xp:[],day:null};if(ie())try{const[M,z,V,q,W]=await Promise.all([x.from("lesson_progress").select("*").eq("student_id",e.userId),x.from("word_progress").select("*").eq("student_id",e.userId),x.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),x.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),x.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",d).maybeSingle()]);r={lp:M.data??[],wp:z.data??[],att:V.data??[],xp:q.data??[],day:W.data??null},et(n,r)}catch{r=await we(n)??r}else r=await we(n)??r;const o={data:r.lp},c={data:r.wp},p={data:r.att},u={data:r.xp};r.day;const l=Ht(),h=o.data??[],m=(a?.lessons??[]).filter(M=>M.status==="published"),f=new Set(m.map(M=>M.id)),v=new Set,_=new Set;for(const[M,z]of Object.entries(l)){const V=Number(M);f.has(V)&&(z.best_score>=he&&v.add(V),z.golden&&_.add(V))}for(const M of h)f.has(M.lesson_id)&&((M.best_score>=he||M.completed_at)&&v.add(M.lesson_id),M.golden&&_.add(M.lesson_id));const b=Math.max(1,m.length),E=Math.min(100,Math.round(v.size/b*100)),k=c.data??[],w=k.filter(M=>mt(M)).length,$=k.filter(M=>M.stage>0&&M.stage<3&&!M.known).length,R=p.data??[],T=R.filter(M=>M.passed&&M.exams?.scope!=="placement").length,C=u.data??[],P=C.filter(M=>M.day===d).reduce((M,z)=>M+z.amount,0),D=a?.levels.find(M=>M.id===t?.current_level_id)||a?.levels.find(M=>M.number===1)||a?.levels.find(M=>M.number===0)||null,N=a?.modules.find(M=>M.id===t?.current_module_id)||a?.modules.find(M=>M.level_id===D?.id)||null,I=j.prefs.lang,y=M=>A(I,M),S=M=>M==="norm"?y("src_norm"):M==="training"?y("src_training"):M==="lesson_check"?y("src_lesson"):M==="skill"?y("src_skill"):M==="exam"?y("src_exam"):M==="hw"?y("src_hw"):Ln[M]||M,L=[{title:y("ach_1_t"),sub:y("ach_1_s"),unlocked:v.size>=1},{title:y("ach_2_t"),sub:y("ach_2_s"),unlocked:_.size>=1},{title:y("ach_3_t"),sub:y("ach_3_s"),unlocked:(t?.streak??0)>=3},{title:y("ach_4_t"),sub:y("ach_4_s"),unlocked:w>=25},{title:y("ach_5_t"),sub:y("ach_5_s"),unlocked:T>=1},{title:y("ach_6_t"),sub:y("ach_6_s"),unlocked:v.size>=12}],F=t?.role==="teacher"||t?.role==="admin",Y=t?.role==="admin",oe=Y?y("role_admin"):t?.role==="teacher"?y("role_teacher"):y("role_student");i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${s(e.flash)}</div>`:""}

    <!-- Шапка профиля -->
    <section class="card" style="margin-bottom:16px">
      <div>
        <div class="row" style="gap:8px">
          <span class="badge ok">${s(t?.study_mode==="group"?y("prof_mode_group"):y("prof_mode_solo"))}</span>
          <span class="badge">${s(oe)}</span>
        </div>
        <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${s(t?.full_name||e.userEmail)}</h1>
        <p class="small muted" style="margin:0">${s(e.userEmail)}</p>
        <p class="small muted" style="margin:4px 0 0">
          ${s(y("home_cur_level"))}: <b style="color:var(--ink)">${s(D?.title||"L1")}</b>
          ${N?` · ${s(y("study_module_word"))}: <b style="color:var(--ink)">${s(N.title)}</b>`:""}
        </p>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>${s(y("prof_total_prog"))}</span>
          <b>${v.size} / ${m.length} (${E}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${E}%"></div></div>
      </div>
    </section>

    ${F?`
      <!-- Ролевая панель управления (отображается ТОЛЬКО преподавателю и администратору — п. 5 ТЗ) -->
      <section class="card" style="margin-bottom:16px;border-color:var(--brand)">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div>
            <span class="badge ok">${s(y("prof_staff_badge"))}</span>
            <h3 style="margin:8px 0 4px">${s(y(Y?"prof_staff_title_admin":"home_btn_teacher"))}</h3>
            <p class="small muted" style="margin:0">
              ${s(y(Y?"prof_staff_desc_admin":"prof_staff_desc_teacher"))}
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${ra} <span>${s(y("home_btn_teacher"))}</span>
            </button>
            ${Y?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${oa} <span>${s(y("home_btn_admin"))}</span>
                   </button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Статистика обучения -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">${s(y("home_lessons_passed"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${v.size}</div>
        <div class="small muted">${s(y("prof_golden_lessons"))}: <b>${_.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${s(y("prof_vocab_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--ok);margin:4px 0">${w}</div>
        <div class="small muted">${s(y("prof_vocab_sub"))}: <b>${$}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${s(y("prof_exams_title"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${T}</div>
        <div class="small muted">${s(y("prof_exams_sub"))}: <b>${R.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${s(y("prof_activity_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${t?.streak??0} ${s(y("home_unit_days"))}</div>
        <div class="small muted">${s(y("prof_activity_sub").replace("{x}",String(t?.xp??0)).replace("{t}",String(P)))}</div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">${s(y("prof_achievements"))}</h3>
        <span class="badge ok">${s(y("prof_opened_of"))}: ${L.filter(M=>M.unlocked).length} / ${L.length}</span>
      </div>
      <div class="ach-grid">
        ${L.map(M=>`
          <div class="ach-chip ${M.unlocked?"unlocked":""}">
            <div class="ach-dot">${M.unlocked?"✓":"•"}</div>
            <div>
              <div class="ach-title">${s(M.title)}</div>
              <div class="small muted">${s(M.sub)}</div>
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
          <span style="font-size:18px;font-weight:800">${s(y("prof_history_title"))}</span>
          <span class="badge">${C.length} ▾</span>
        </summary>
        <div style="margin-top:12px">
          ${C.length===0&&R.length===0?`<p class="small muted" style="margin:0">${s(y("prof_history_empty"))}</p>`:`
            <div class="list-stack" id="cab-history-list">
              ${C.map((M,z)=>{const V=new Date(M.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                    <div class="admin-item-row" ${z>=5?'data-hist-extra="1" style="display:none;padding:10px 12px"':'style="padding:10px 12px"'}>
                      <div>
                        <b>${s(S(M.source))}</b>
                        <div class="small muted">${s(V)}</div>
                      </div>
                      <span class="badge ok">+${M.amount} XP</span>
                    </div>
                  `}).join("")}
            </div>
            ${C.length>5?`<button type="button" class="btn outline sm" id="cab-history-more" style="margin-top:10px;width:100%">Показать все (${C.length})</button>`:""}
          `}
        </div>
      </details>
    </section>
  `,i.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),i.querySelector("#cab-history-more")?.addEventListener("click",M=>{i.querySelectorAll('[data-hist-extra="1"]').forEach(z=>{z.style.display=""}),M.currentTarget.remove()});const X=i.querySelector("#student-groups-hw-slot");X&&await Sn(X,{studentId:e.userId,harakatMode:t?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}function de(i){const e=[...i];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function Ts(i){return(i||"").trim().split(/\s+/).map(e=>e.replace(/^[.,!?:;،؛؟«»"()[\]…–—-]+|[.,!?:;،؛؟«»"()[\]…–—-]+$/g,"").trim()).filter(e=>e.length>0&&/[\u0600-\u06FF]/.test(e))}function Cs(i,e,t,a=3){const d=t==="ru"?i.ru.trim().toLowerCase():Se(i.ar_vocalized),n=new Set([d]),r=[];for(const o of de(e)){const c=(t==="ru"?o.ru:o.ar_vocalized).trim();if(!c)continue;const p=t==="ru"?c.toLowerCase():Se(c);if(!(!p||n.has(p))&&(n.add(p),r.push(c),r.length>=a))break}return r}function qn(i,e,t=3){const a=i.ru.trim().toLowerCase(),d=new Set([a]),n=[];for(const r of de(e)){const o=(r.ru||"").trim();if(!o)continue;const c=o.toLowerCase();if(!d.has(c)&&(d.add(c),n.push(o),n.length>=t))break}return n}function Ms(i,e){const t=w=>A(e,w),a=i.lesson.id,d=i.lesson.lesson_type==="alphabet"||i.lines.length<2,n=d?10:12,r=i.words.filter(w=>w.ar_vocalized?.trim()&&w.ru?.trim()),o=i.lines.filter(w=>w.ar_vocalized?.trim()&&w.ru?.trim()),c=i.exercises.filter(w=>w.type!=="pronunciation_repeat");let p=-1e3;const u=()=>--p,l=[],h=new Set,m=new Set,f=new Set,v=new Set,_=w=>{const $=Cs(w,r,"ru",3);return $.length<2?null:(h.add(w.id),{id:u(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"listening",type:"listen_pick",prompt_ru:t("fc_listen_word"),prompt_ar:w.ar_vocalized,audio_url:w.audio_url,payload:{tts_text:w.ar_vocalized,options:[w.ru.trim(),...$],correct:0},explanation:`${w.ar_vocalized} — ${w.ru.trim()}`,difficulty:1,is_exam_pool:!1,status:"published",sort:0})},b=w=>{const $=Cs(w,r,"ar_vocalized",3);return $.length<2?null:(m.add(w.id),{id:u(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"grammar_vocab",type:"ru2ar",prompt_ru:t("fc_ru2ar_word").replace("{meaning}",w.ru.trim()),prompt_ar:null,audio_url:null,payload:{options:[w.ar_vocalized.trim(),...$],correct:0},explanation:`${w.ar_vocalized} — ${w.ru.trim()}`,difficulty:1,is_exam_pool:!1,status:"published",sort:0})},E=w=>{const $=Ts(w.ar_vocalized);return $.length<3||$.length>8?null:(f.add(w.id),{id:u(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"writing",type:"build_sentence",prompt_ru:t("fc_build_phrase").replace("{meaning}",w.ru.trim()),prompt_ar:null,audio_url:null,payload:{target_tokens:$,distractors:[]},explanation:`${w.ar_vocalized} — ${w.ru.trim()}`,difficulty:2,is_exam_pool:!1,status:"published",sort:0})},k=w=>{const $=qn(w,o,3);return $.length<2?null:(f.add(w.id),{id:u(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"listening",type:"listen_pick",prompt_ru:t("fc_listen_phrase"),prompt_ar:w.ar_vocalized,audio_url:w.audio_url,payload:{tts_text:w.ar_vocalized,options:[w.ru.trim(),...$],correct:0},explanation:`${w.ar_vocalized} — ${w.ru.trim()}`,difficulty:2,is_exam_pool:!1,status:"published",sort:0})};if(d){for(const $ of de(r)){if(h.size>=2)break;const R=_($);R&&l.push(R)}const w=de(r).filter($=>!h.has($.id));for(const $ of[...w,...de(r)]){if(m.size>=2)break;if(m.has($.id))continue;const R=b($);R&&l.push(R)}for(const $ of de(c)){if(l.length>=n)break;v.add($.id),l.push($)}}else{const w=[...de(r.filter(I=>!!I.audio_url)),...de(r.filter(I=>!I.audio_url))];for(const I of w){if(h.size>=3)break;if(h.has(I.id))continue;const y=_(I);y&&l.push(y)}const $=[...de(r.filter(I=>!h.has(I.id))),...de(r.filter(I=>h.has(I.id)))];for(const I of $){if(m.size>=3)break;if(m.has(I.id))continue;const y=b(I);y&&l.push(y)}let R=0;const T=de(o.filter(I=>{const y=Ts(I.ar_vocalized).length;return y>=3&&y<=8}));for(const I of T){if(R>=2)break;const y=E(I);y&&(l.push(y),R++)}const C=[...de(o.filter(I=>!f.has(I.id)&&!!I.audio_url)),...de(o.filter(I=>!f.has(I.id)&&!I.audio_url)),...de(o.filter(I=>f.has(I.id)))];for(const I of C){const y=k(I);if(y){l.push(y);break}}const P=new Set(["grammar_choice","reading_comprehension","dialog_comprehension","fill_blank","translate_sentence","matching"]),D=[...de(c.filter(I=>P.has(I.type))),...de(c.filter(I=>!P.has(I.type)))];let N=0;for(const I of D){if(N>=3||l.length>=n)break;v.add(I.id),l.push(I),N++}}for(const w of de(c)){if(l.length>=n)break;v.has(w.id)||(v.add(w.id),l.push(w))}for(const w of de(r)){if(l.length>=n)break;if(!h.has(w.id)){const $=_(w);$&&l.push($)}if(l.length>=n)break;if(!m.has(w.id)){const $=b(w);$&&l.push($)}}for(const w of de(o)){if(l.length>=n)break;if(f.has(w.id))continue;const $=k(w);$&&l.push($)}return de(l)}function pe(i,e){let t=A(document.documentElement.lang,i);if(e)for(const[a,d]of Object.entries(e))t=t.replace(`{${a}}`,d);return t}class An{selectedIndex=0;selectedForm="isolated";mount(e,t){const a=t.letters??[],d=t.harakat??[],n=t.audio_map??{};if(!a.length){e.innerHTML=`<p class="muted">${s(pe("alpha_empty"))}</p>`;return}const r=()=>{const o=a[this.selectedIndex]||a[0],c=[["isolated",pe("alpha_form_isolated")],["initial",pe("alpha_form_initial")],["medial",pe("alpha_form_medial")],["final",pe("alpha_form_final")]],p=o.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${a.map((l,h)=>`
            <button type="button" class="alpha-tab ${h===this.selectedIndex?"active":""}" data-letter-idx="${h}">
              <span class="ar alpha-tab-char">${s(l.char)}</span>
              <span>${s(l.name_ru)}</span>
            </button>
          `).join("")}
        </div>

        <div class="card alpha-spotlight">
          <div class="alpha-main">
            <div class="alpha-glyph-box">
              <div class="ar alpha-big-glyph">${s(o.char)}</div>
              <button type="button" class="btn outline sm" data-speak="${s(o.name_ar)}">
                ${re} <span>${s(o.name_ru)} (${s(o.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${o.connects_left?"ok":"warn"}">
                  ${s(o.connects_left?pe("alpha_connects_both"):pe("alpha_no_connect_left"))}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">${s(pe("alpha_sound_prefix"))}: ${s(o.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${s(o.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">${s(pe("alpha_positions_title"))}</div>
              <div class="forms-grid">
                ${c.map(([l,h])=>`
                  <button type="button" class="form-box ${this.selectedForm===l?"active":""}" data-form-key="${l}">
                    <span class="ar form-glyph">${s(o.forms[l])}</span>
                    <span class="small muted">${s(h)}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">${s(pe("alpha_syllables_title"))}</div>
              <div class="row">
                ${o.syllables.map(l=>`
                  <button type="button" class="syllable-btn" data-speak="${s(l)}">
                    <span class="ar">${s(l)}</span>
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
            ${d.map(l=>`
              <div class="card">
                <div class="row" style="justify-content:space-between">
                  <b>${s(l.name)}</b>
                  <button type="button" class="syllable-btn sm" data-speak="${s(l.sample)}">
                    <span class="ar">${s(l.sample)}</span>
                  </button>
                </div>
                <p class="small muted" style="margin:8px 0 0">${s(l.desc)}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      `,e.querySelectorAll("[data-letter-idx]").forEach(l=>{l.addEventListener("click",()=>{this.selectedIndex=Number(l.dataset.letterIdx||0),this.selectedForm="isolated",r()})}),e.querySelectorAll("[data-form-key]").forEach(l=>{l.addEventListener("click",()=>{this.selectedForm=l.dataset.formKey||"isolated",r()})}),e.querySelectorAll("[data-speak]").forEach(l=>{l.addEventListener("click",()=>{const h=l.dataset.speak||"";K.speakArabic(h,"m",n[h]||null)})});const u=e.querySelector("#trace-canvas");u&&(this.initTracingCanvas(u,p),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(u,p)}))};r()}initTracingCanvas(e,t){const a=e.getContext("2d");if(!a)return;const d=e.width,n=e.height;a.clearRect(0,0,d,n),a.save(),a.strokeStyle="rgba(15, 110, 86, 0.25)",a.setLineDash([8,6]),a.lineWidth=2,a.beginPath(),a.moveTo(32,n*.68),a.lineTo(d-32,n*.68),a.stroke(),a.setLineDash([]),a.fillStyle="rgba(15, 110, 86, 0.55)",a.font="600 13px Manrope, sans-serif",a.textAlign="right",a.fillText(pe("alpha_rtl_arrow"),d-36,26),a.fillStyle="rgba(15, 110, 86, 0.16)",a.font='700 126px "Noto Naskh Arabic", "Amiri", serif',a.textAlign="center",a.textBaseline="alphabetic",a.direction="rtl",a.fillText(t,d/2,n*.68),a.restore();let r=!1;const o=p=>{const u=e.getBoundingClientRect();return{x:(p.clientX-u.left)*e.width/u.width,y:(p.clientY-u.top)*e.height/u.height}};e.onpointerdown=p=>{r=!0,e.setPointerCapture(p.pointerId);const u=o(p);a.strokeStyle="#0f6e56",a.lineWidth=7,a.lineCap="round",a.lineJoin="round",a.beginPath(),a.moveTo(u.x,u.y)},e.onpointermove=p=>{if(!r)return;const u=o(p);a.lineTo(u.x,u.y),a.stroke()};const c=()=>{r=!1};e.onpointerup=c,e.onpointercancel=c}}function Rs(i){if(i.length<2)return[...i];const e=i.map(t=>t.id);for(let t=0;t<10;t++){const a=[...i];for(let d=a.length-1;d>0;d--){const n=Math.floor(Math.random()*(d+1));[a[d],a[n]]=[a[n],a[d]]}if(a.some((d,n)=>d.id!==e[n]))return a}return[...i.slice(1),i[0]]}class In{direction="ar2tr";queue=[];idx=0;knownIds=new Set;flipped=!1;mount(e,t){const a=t.words.length;if(!a)return;this.direction=t.initialDirection??"ar2tr",this.queue=[...t.words],this.idx=0,this.knownIds=new Set,this.flipped=!1;const d=Je(),n=(u,l=!1)=>{K.stop(),this.direction=u,t.onDirectionChange?.(u),this.queue=l?Rs(t.words):[...t.words],this.idx=0,this.knownIds=new Set,this.flipped=!1,p()},r=()=>{const u=j.prefs.lang,l=m=>A(u,m);if(this.flipped)return`
          <div class="fc-rate-row">
            <button type="button" class="btn outline fc-btn-repeat" id="fc-repeat">${s(l("fc_repeat_again"))}</button>
            <button type="button" class="btn fc-btn-know" id="fc-know">${s(l("fc_know"))}</button>
          </div>
        `;const h=this.queue.length<=1;return`
        <div class="fc-nav-row">
          <button type="button" class="btn outline fc-nav-arrow" id="fc-prev" aria-label="Previous" ${h?"disabled":""}>←</button>
          <button type="button" class="btn fc-btn-flip" id="fc-flip-btn">${s(l("fc_show_answer"))}</button>
          <button type="button" class="btn outline fc-nav-arrow" id="fc-next" aria-label="Next" ${h?"disabled":""}>→</button>
        </div>
      `},o=()=>{e.querySelector("#fc-flip-btn")?.addEventListener("click",()=>{c(!0)}),e.querySelector("#fc-prev")?.addEventListener("click",()=>{this.queue.length<=1||(K.stop(),this.idx=(this.idx-1+this.queue.length)%this.queue.length,this.flipped=!1,p())}),e.querySelector("#fc-next")?.addEventListener("click",()=>{this.queue.length<=1||(K.stop(),this.idx=(this.idx+1)%this.queue.length,this.flipped=!1,p())}),e.querySelector("#fc-repeat")?.addEventListener("click",()=>{if(K.stop(),this.queue.length>1){const[u]=this.queue.splice(this.idx,1);this.queue.push(u),this.idx>=this.queue.length&&(this.idx=0)}this.flipped=!1,p()}),e.querySelector("#fc-know")?.addEventListener("click",()=>{K.stop();const u=this.queue[this.idx];u&&(this.knownIds.add(u.id),this.queue.splice(this.idx,1),this.idx>=this.queue.length&&(this.idx=0)),this.flipped=!1,p()})},c=u=>{if(this.flipped===u)return;this.flipped=u,e.querySelector(".fc-card-inner")?.classList.toggle("is-flipped",this.flipped);const h=e.querySelector("#fc-actions-slot");h&&(h.innerHTML=r(),o())},p=()=>{const u=j.prefs.lang,l=C=>A(u,C),h=this.knownIds.size,m=Math.round(h/a*100),f=`
        <div class="fc-toolbar">
          <div class="seg-group fc-dir-seg" role="group">
            <button type="button" class="seg-btn ${this.direction==="ar2tr"?"active":""}" data-fc-dir="ar2tr">
              ${s(l("fc_dir_ar2tr"))}
            </button>
            <button type="button" class="seg-btn ${this.direction==="tr2ar"?"active":""}" data-fc-dir="tr2ar">
              ${s(l("fc_dir_tr2ar"))}
            </button>
          </div>
          ${this.queue.length>1?`<button type="button" class="btn outline sm" id="fc-shuffle">${s(l("fc_shuffle"))}</button>`:""}
        </div>
      `;if(this.queue.length===0){const C=this.direction==="ar2tr"?"tr2ar":"ar2tr",P=l(C==="ar2tr"?"fc_dir_ar2tr":"fc_dir_tr2ar");e.innerHTML=`
          <div class="fc-wrap">
            ${f}
            <div class="card fc-done-card">
              <div class="srs-done-check">✓</div>
              <h2 style="margin:10px 0 6px">${s(l("fc_done_title"))}</h2>
              <p class="small muted" style="margin:0 0 18px">
                ${s(l("fc_done_sub").replace("{t}",String(a)))}
              </p>
              <div class="list-stack">
                <button type="button" class="btn gold" id="fc-done-switch" style="width:100%">
                  ${s(l("fc_switch_dir").replace("{dir}",P))}
                </button>
                <button type="button" class="btn outline" id="fc-done-restart" style="width:100%">
                  ${s(l("fc_restart"))}
                </button>
              </div>
            </div>
          </div>
        `,e.querySelectorAll("[data-fc-dir]").forEach(D=>{D.addEventListener("click",()=>{const N=D.dataset.fcDir||"ar2tr";n(N)})}),e.querySelector("#fc-done-switch")?.addEventListener("click",()=>{n(C)}),e.querySelector("#fc-done-restart")?.addEventListener("click",()=>{n(this.direction,!0)});return}const v=this.queue[this.idx],_=d.has(v.id),b=ae(v.ar_vocalized,t.harakatMode),E=v.transcription?vt(v.transcription,u):"",k=v.examples?.[0]??null,w=`
        <div class="row" style="gap:6px">
          ${v.part_of_speech?`<span class="badge">${s(bt(v.part_of_speech))}</span>`:""}
          ${v.gender?`<span class="badge">${s(A(u,v.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
        </div>
      `,$=this.direction==="ar2tr"?`
            <div class="fc-face-top">
              ${w}
              <button type="button" class="icon-btn ${_?"fav-active":""}" data-fc-fav="${v.id}" data-no-flip="1" aria-label="Favorite">
                ${_?"★":"☆"}
              </button>
            </div>
            <div class="fc-face-center">
              <div class="ar fc-ar-main" dir="rtl">${s(b)}</div>
              <button type="button" class="btn outline sm fc-say-btn" data-fc-say="word" data-no-flip="1">
                ${re} <span>${s(l("les_listen"))}</span>
              </button>
            </div>
            <div class="fc-tap-hint small muted">${s(l("fc_tap_flip"))}</div>
          `:`
            <div class="fc-face-top">
              ${w}
              <button type="button" class="icon-btn ${_?"fav-active":""}" data-fc-fav="${v.id}" data-no-flip="1" aria-label="Favorite">
                ${_?"★":"☆"}
              </button>
            </div>
            <div class="fc-face-center">
              <div class="fc-tr-main">${s(v.ru)}</div>
            </div>
            <div class="fc-tap-hint small muted">${s(l("fc_tap_flip"))}</div>
          `,R=`
        <div class="fc-face-top">
          ${w}
          <button type="button" class="icon-btn ${_?"fav-active":""}" data-fc-fav="${v.id}" data-no-flip="1" aria-label="Favorite">
            ${_?"★":"☆"}
          </button>
        </div>
        <div class="fc-face-center">
          ${this.direction==="ar2tr"?`
                <div class="fc-tr-answer">${s(v.ru)}</div>
                <div class="ar fc-ar-sub" dir="rtl">${s(b)}</div>
              `:`
                <div class="ar fc-ar-main" dir="rtl">${s(b)}</div>
                <div class="fc-tr-sub muted">${s(v.ru)}</div>
              `}
          ${E?`<div class="small muted">[${s(E)}]</div>`:""}
          <button type="button" class="btn outline sm fc-say-btn" data-fc-say="word" data-no-flip="1">
            ${re} <span>${s(l("les_listen"))}</span>
          </button>
          ${v.root||v.plural_ar?`
                <div class="fc-meta-row small">
                  ${v.root?`<span><span class="muted">${s(l("srs_root"))}:</span> <b class="ar">${s(v.root)}</b></span>`:""}
                  ${v.plural_ar?`<span><span class="muted">${s(l("srs_plural"))}:</span> <b class="ar">${s(ae(v.plural_ar,t.harakatMode))}</b></span>`:""}
                </div>
              `:""}
          ${k?`
                <div class="fc-example-box" data-fc-say="example" data-no-flip="1" role="button" tabindex="0">
                  <div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px">
                    <div class="ar" dir="rtl" style="font-size:19px">${s(ae(k.ar_vocalized,t.harakatMode))}</div>
                    <span class="muted" style="opacity:.75;flex-shrink:0">${re}</span>
                  </div>
                  <div class="small muted" style="margin-top:3px">${s(k.ru)}</div>
                </div>
              `:""}
        </div>
      `;e.innerHTML=`
        <div class="fc-wrap">
          ${f}

          <div class="fc-progress-meta small muted">
            <span>${s(l("fc_known_stat").replace("{k}",String(h)).replace("{t}",String(a)))}</span>
            <b>${this.idx+1} / ${this.queue.length}</b>
          </div>
          <div class="progress-track" style="margin:6px 0 16px"><i style="width:${m}%"></i></div>

          <div class="fc-card" id="fc-card">
            <div class="fc-card-inner ${this.flipped?"is-flipped":""}">
              <div class="card fc-face fc-face-front">${$}</div>
              <div class="card fc-face fc-face-back">${R}</div>
            </div>
          </div>

          <div id="fc-actions-slot" style="margin-top:16px">
            ${r()}
          </div>
        </div>
      `,e.querySelectorAll("[data-fc-dir]").forEach(C=>{C.addEventListener("click",()=>{const P=C.dataset.fcDir||"ar2tr";P!==this.direction&&n(P)})}),e.querySelector("#fc-shuffle")?.addEventListener("click",()=>{K.stop(),this.queue=Rs(this.queue),this.idx=0,this.flipped=!1,p()}),e.querySelectorAll('[data-fc-say="word"]').forEach(C=>{C.addEventListener("click",P=>{P.stopPropagation(),K.speakArabic(v.ar_vocalized,"m",v.audio_url)})}),e.querySelectorAll('[data-fc-say="example"]').forEach(C=>{C.addEventListener("click",P=>{P.stopPropagation(),k&&K.speakArabic(k.ar_vocalized,"m",k.audio_url)})}),e.querySelectorAll("[data-fc-fav]").forEach(C=>{C.addEventListener("click",async P=>{P.stopPropagation();const D=Number(C.dataset.fcFav),N=await Vt(t.studentId,D,d.has(D));N?d.add(D):d.delete(D),e.querySelectorAll(`[data-fc-fav="${D}"]`).forEach(I=>{I.textContent=N?"★":"☆",I.classList.toggle("fav-active",N)})})});const T=e.querySelector("#fc-card");if(T){let C=0,P=0,D=!1;T.addEventListener("touchstart",N=>{N.touches.length===1&&(C=N.touches[0].clientX,P=N.touches[0].clientY,D=!1)},{passive:!0}),T.addEventListener("touchend",N=>{if(N.changedTouches.length!==1||this.queue.length<=1)return;const I=N.changedTouches[0].clientX-C,y=N.changedTouches[0].clientY-P;Math.abs(I)>55&&Math.abs(I)>Math.abs(y)*1.4&&(D=!0,K.stop(),this.idx=I<0?(this.idx+1)%this.queue.length:(this.idx-1+this.queue.length)%this.queue.length,this.flipped=!1,p())},{passive:!0}),T.addEventListener("click",N=>{if(D){D=!1;return}N.target?.closest("[data-no-flip], button, a")||c(!this.flipped)})}o()};p()}}class Tn{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;cardDirection="ar2tr";playingSectionId=null;activeLineId=null;mount(e,t){this.harakat=t.initialHarakat,this.tab="main",this.rootFilter=null;const{bundle:a}=t,d=a.lesson.lesson_type==="alphabet",n=a.sections.some(h=>h.kind==="dialog"),r=a.sections.some(h=>h.kind==="text")||a.lesson.lesson_type==="reading",o=j.prefs.lang,c=h=>A(o,h),p=c(d?"les_tab_alphabet":r&&!n?"les_tab_reading":r&&n?"les_tab_dialog_text":"les_tab_dialog"),u=new Map(t.characters.map(h=>[h.id,h])),l=()=>{K.stop(),this.playingSectionId=null,this.activeLineId=null;const h=[["main",p],["vocabulary",`${c("les_tab_vocab")} (${a.words.length})`],...a.words.length>0?[["cards",c("les_tab_cards")]]:[],["grammar",c("les_tab_grammar")],["exercises",`${c("les_tab_exercises")} (${a.exercises.length})`],["final_check",c("les_tab_final")]];e.innerHTML=`
        <div class="lesson-topbar">
          <button type="button" class="btn outline sm" id="lesson-back">${s(c("les_back"))}</button>
          <div class="row">
            <div class="seg-group" role="group">
              ${[["full",c("les_harakat_full")],["endings",c("les_harakat_endings")],["plain",c("les_harakat_plain")]].map(([f,v])=>`<button type="button" class="seg-btn ${this.harakat===f?"active":""}" data-harakat="${f}">${s(v)}</button>`).join("")}
            </div>
            <button type="button" class="seg-btn ${this.showTranslation?"active":""}" id="toggle-tr">
              ${s(this.showTranslation?c("les_tr_on"):c("les_tr_off"))}
            </button>
          </div>
        </div>

        <section class="card lesson-banner">
          <div class="row" style="justify-content:space-between">
            <span class="badge ok">${s(c(d?"les_tab_alphabet":r&&!n?"les_tab_reading":"les_main_course"))} · ~${a.lesson.estimated_min} ${s(c("study_min"))}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${s(a.lesson.title)}</h1>
          ${a.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${s(ae(a.lesson.title_ar,this.harakat))}</div>`:""}
          ${a.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${s(a.lesson.summary)}</p>`:""}
        </section>

        ${a.sources.length?this.renderIslamicSources(a.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${h.map(([f,v])=>`<button type="button" class="ltab ${this.tab===f?"active":""}" data-ltab="${f}">${v}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{K.stop(),t.onBack()}),e.querySelectorAll("[data-harakat]").forEach(f=>{f.addEventListener("click",()=>{this.harakat=f.dataset.harakat||"full",l()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,l()}),e.querySelectorAll("[data-ltab]").forEach(f=>{f.addEventListener("click",()=>{this.tab=f.dataset.ltab||"main",l()})}),e.querySelectorAll("[data-speak-source]").forEach(f=>{f.addEventListener("click",()=>{const v=f.dataset.speakSource||"",_=f.dataset.sourceAudio||null,b=f.dataset.sourceType==="quran";K.speakArabic(v,"m",_,!b)})});const m=e.querySelector("#lesson-tab-body");if(m)if(this.tab==="main")if(d){const f=a.sections.find(v=>v.kind==="alphabet");new An().mount(m,f?.config||{})}else this.renderDialogs(m,a,u);else this.tab==="vocabulary"?this.renderVocabulary(m,a,t.studentId,t):this.tab==="cards"?new In().mount(m,{words:a.words,harakatMode:this.harakat,studentId:t.studentId,initialDirection:this.cardDirection,onDirectionChange:f=>{this.cardDirection=f}}):this.tab==="grammar"?this.renderGrammar(m,a):this.tab==="exercises"?new Ye().mount(m,{exercises:a.exercises,harakatMode:this.harakat,finalCheckMode:!1}):this.tab==="final_check"&&this.renderFinalCheck(m,t)};l()}renderIslamicSources(e){return e.map(t=>{let a=t.title;const d=j.prefs.lang;if(t.source_type==="quran"&&t.surah_name_ru&&t.ayah_from){const n=t.ayah_to&&t.ayah_to!==t.ayah_from?`${t.ayah_from}–${t.ayah_to}`:`${t.ayah_from}`;a=A(d,"les_quran_cite").replace("{num}",String(t.surah_number??"")).replace("{name}",t.surah_name_ru).replace("{ayah}",n)}else if(t.source_type==="hadith"&&t.collection_name){const n=t.authenticity_grade==="sahih"?A(d,"les_hadith_sahih"):t.authenticity_grade||"";a=A(d,"les_hadith_cite").replace("{col}",t.collection_name).replace("{num}",t.hadith_number?`, № ${t.hadith_number}`:"").replace("{grade}",n)}return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">${s(A(j.prefs.lang,"les_source_verified"))}</span>
                ${t.source_type==="quran"?`<span class="badge">${s(A(j.prefs.lang,"les_reciter_husary"))}</span>`:""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${s(t.ar_text)}"
                data-source-audio="${s(t.audio_url||"")}"
                data-source-type="${s(t.source_type)}"
              >
                ${re} <span>${s(A(j.prefs.lang,"les_listen"))}</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${s(ae(t.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${s(t.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${s(a)}</div>
          </aside>
        `}).join("")}renderDialogs(e,t,a){const d=t.sections.filter(p=>p.kind==="dialog"||p.kind==="text"),n=t.lesson.lesson_type==="reading",r=d.length>0?d.map(p=>({id:p.id,kind:p.kind==="text"||n?"text":"dialog",title:p.title,titleAr:p.title_ar,lines:t.lines.filter(u=>u.section_id===p.id)})):[{id:0,kind:n?"text":"dialog",title:n?"Текст для чтения":"Диалог урока",titleAr:null,lines:t.lines}],o=r.every(p=>p.kind==="text"),c=()=>{const p=j.prefs.lang,u=l=>A(p,l);e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${s(u(o?"les_reading_hint":"les_dialog_hint"))}
        </p>
        ${r.map(l=>l.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${s(l.title)}</h3>
                      ${l.titleAr?`<div class="ar small muted">${s(ae(l.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">${s(u("les_tr_paragraph"))}</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">${s(u("les_tr_sentences"))}</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===l.id?"gold":""}" data-play-scene="${l.id}">
                        ${this.playingSectionId===l.id?`${ns} <span>${s(u("les_stop"))}</span>`:`${ls} <span>${s(u("les_play_all_text"))}</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${l.lines.map((h,m)=>`
                            <div class="reading-sentence-row ${this.activeLineId===h.id?"speaking":""}" data-line-id="${h.id}">
                              <div class="reading-sentence-num">${m+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${s(ae(h.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${s(h.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${l.lines.map(h=>`<span class="reading-sentence ${this.activeLineId===h.id?"speaking":""}" data-line-id="${h.id}" title="Нажмите, чтобы прослушать это предложение">${s(ae(h.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>${s(u("les_tr_divider"))}</span></div>
                        <div class="reading-tr-prose">
                          ${l.lines.map(h=>`<span class="reading-tr-sentence ${this.activeLineId===h.id?"speaking":""}" data-line-id="${h.id}">${s(h.ru)}</span>`).join(" ")}
                        </div>
                      `:""}
                    </div>
                  `}
                </article>
              `:`
              <div class="card" style="margin-bottom:16px">
                <div class="row" style="justify-content:space-between;margin-bottom:14px">
                  <div>
                    <h3 style="margin:0">${s(l.title)}</h3>
                    ${l.titleAr?`<div class="ar small muted">${s(ae(l.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===l.id?"gold":""}" data-play-scene="${l.id}">
                    ${this.playingSectionId===l.id?`${ns} <span>${s(u("les_stop"))}</span>`:`${ls} <span>${s(u("les_play_all_dialog"))}</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${l.lines.map(h=>{const m=h.character_id?a.get(h.character_id):void 0,f=m?.name_ru||"",v=h.speaker_name_ar||m?.name_ar||"",_=this.activeLineId===h.id;return`
                        <div class="dlg-line slot-${h.speaker_slot} ${_?"speaking":""}" data-line-id="${h.id}">
                          <div class="dlg-avatar slot-${h.speaker_slot}">
                            <span class="ar">${s((v||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${s(f)}</span>
                              ${v?`<span class="ar small muted">${s(ae(v,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${s(ae(h.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${s(h.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(l=>{l.addEventListener("click",()=>{this.readingTrMode=l.dataset.trMode||"paragraph",c()})}),e.querySelectorAll("[data-line-id]").forEach(l=>{l.addEventListener("click",()=>{const h=Number(l.dataset.lineId),m=t.lines.find(f=>f.id===h);m&&(this.playingSectionId=null,this.activeLineId=m.id,c(),K.speakArabic(m.ar_vocalized,m.voice,m.audio_url).then(()=>{this.activeLineId===m.id&&(this.activeLineId=null,c())}))})}),e.querySelectorAll("[data-play-scene]").forEach(l=>{l.addEventListener("click",()=>{const h=Number(l.dataset.playScene);if(this.playingSectionId===h){K.stop(),this.playingSectionId=null,this.activeLineId=null,c();return}const m=r.find(f=>f.id===h);m&&(this.playingSectionId=h,K.playDialogSequence(m.lines,f=>{this.activeLineId=f,f===null&&(this.playingSectionId=null),c()}))})})};c()}renderVocabulary(e,t,a,d){const n=[...new Set(t.words.map(l=>l.root).filter(l=>!!l))],r=this.rootFilter?t.words.filter(l=>l.root===this.rootFilter):t.words,o=Je(),c=d?.practicedWordIds??new Set,p=t.words.filter(l=>c.has(l.id)).length,u=l=>A(j.prefs.lang,l);e.innerHTML=`
      ${t.words.length>0&&d?.onPracticeLessonWords?`
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <b>${s(u("les_vocab_practice_title"))}</b>
            <div class="small muted"><b>${p}</b> / <b>${t.words.length}</b> (≥ 70%)</div>
          </div>
          <button type="button" class="btn sm" id="lesson-practice-words">${s(u("les_vocab_practice_btn"))}</button>
        </div>
      `:""}
      ${n.length?`
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">${s(u("les_roots_nav"))}</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter===null?"active":""}" data-root="">${s(u("srs_filter_all"))} (${t.words.length})</button>
            ${n.map(l=>`<button type="button" class="seg-btn ${this.rootFilter===l?"active":""}" data-root="${s(l)}"><span class="ar">${s(l)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${r.map(l=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${l.part_of_speech?`<span class="badge">${s(bt(l.part_of_speech))}</span>`:""}
                ${l.gender?`<span class="badge">${s(A(j.prefs.lang,l.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
                ${c.has(l.id)?`<span class="badge ok">${s(u("les_in_practice"))}</span>`:""}
              </div>
              <div class="row" style="gap:6px">
                <button
                  type="button"
                  class="icon-btn ${o.has(l.id)?"fav-active":""}"
                  title="${o.has(l.id)?"Убрать из избранного":"В избранное"}"
                  data-fav-word="${l.id}"
                >${o.has(l.id)?"★":"☆"}</button>
                <button type="button" class="icon-btn" title="Прослушать слово" data-speak-word="${l.id}">
                  ${re}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${s(ae(l.ar_vocalized,this.harakat))}</div>
            ${l.transcription?`<div class="small muted">[${s(vt(l.transcription,j.prefs.lang))}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${s(l.ru)}</div>`:""}

            <div class="vocab-meta">
              ${l.plural_ar?`<div><span class="muted">${s(u("srs_plural"))}:</span> <span class="ar" style="font-size:18px">${s(ae(l.plural_ar,this.harakat))}</span></div>`:""}
              ${l.root?`<div><span class="muted">${s(u("srs_root"))}:</span> <button type="button" class="link-chip ar" data-root="${s(l.root)}">${s(l.root)}</button></div>`:""}
            </div>

            ${l.grammar_notes?`<p class="small muted" style="margin:8px 0 0" dir="ltr">${this.renderMixedArabic(l.grammar_notes)}</p>`:""}

            ${l.examples.length?`
              <div class="vocab-examples">
                ${l.examples.map(h=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${s(h.ar_vocalized)}" data-speak-we-url="${s(h.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${s(ae(h.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${re}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${s(h.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{d?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(l=>{l.addEventListener("click",()=>{const h=l.dataset.root||"";this.rootFilter=h||null,this.renderVocabulary(e,t,a,d)})}),e.querySelectorAll("[data-fav-word]").forEach(l=>{l.addEventListener("click",async()=>{const h=Number(l.dataset.favWord),m=await Vt(a,h,o.has(h));m?o.add(h):o.delete(h),l.textContent=m?"★":"☆",l.classList.toggle("fav-active",m)})}),e.querySelectorAll("[data-speak-word]").forEach(l=>{l.addEventListener("click",()=>{const h=Number(l.dataset.speakWord),m=t.words.find(f=>f.id===h);m&&K.speakArabic(m.ar_vocalized,"m",m.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(l=>{l.addEventListener("click",()=>{const h=l.dataset.speakWe||"",m=l.dataset.speakWeUrl||null;K.speakArabic(h,"m",m)})})}renderGrammar(e,t){if(!t.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=t.grammar.map(a=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${s(a.title)}</h2>
        ${a.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${s(a.title_ar)}</div>`:""}
        <div class="gram-prose">${_a(a.explanation_md)}</div>

        ${(a.tables_json||[]).map(d=>`
          <div class="table-wrap" style="margin-top:16px">
            ${d.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${s(d.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${d.headers.map(n=>`<th>${s(n)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${d.rows.map(n=>`<tr>${n.map(r=>{const o=/[\u0600-\u06FF]/.test(r),c=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(r);return o&&!c?`<td class="ar" dir="rtl" style="font-size:20px">${s(ae(r,this.harakat))}</td>`:o?`<td dir="ltr">${this.renderMixedArabic(r)}</td>`:`<td>${s(r)}</td>`}).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(a.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">${s(A(j.prefs.lang,"les_gram_compare"))}</h3>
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
          <h3 style="margin:18px 0 8px">${s(A(j.prefs.lang,"les_gram_examples"))}</h3>
          <div class="list-stack">
            ${a.examples_json.map(d=>`
              <div class="gram-example" data-speak-gram="${s(d.ar)}" data-speak-gram-url="${s(d.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${s(ae(d.ar,this.harakat))}</div>
                  <span class="muted">${re}</span>
                </div>
                <div class="muted small">${s(d.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(a=>{a.addEventListener("click",()=>{K.speakArabic(a.dataset.speakGram||"","m",a.dataset.speakGramUrl||null)})})}renderFinalCheck(e,t){const a=j.prefs.lang,d=c=>A(a,c);let n=Ms(t.bundle,a);e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">${s(d("les_final_title"))}</h3>
        <p class="small muted" style="margin:0 0 6px">${s(d("les_final_desc"))}</p>
        <p class="small muted" style="margin:0 0 12px">
          ≥ <b>${he}%</b> (≥ <b>90%</b> — ${s(d("study_golden"))})
        </p>
        <button type="button" class="btn gold" id="start-final-check">${s(d("les_final_start"))} (${n.length})</button>
      </div>
      <div id="final-runner-slot"></div>
    `;const r=c=>{const p=e.querySelector("#final-runner-slot");if(!p)return;const u=c?n:Ms(t.bundle,j.prefs.lang);n=u,new Ye().mount(p,{exercises:u,harakatMode:this.harakat,finalCheckMode:!0,onRestart:()=>r(!1),onComplete:async(l,h)=>{await wa(t.studentId,t.bundle.lesson.id,l,h.map(_=>({prompt:_.prompt,yours:_.yours,expected:_.expected}))),await t.onProgressUpdated();const m=l>=he,f=j.prefs.lang,v=document.createElement("div");v.className="card",v.style.marginBottom="14px",v.style.borderColor=m?"var(--ok)":"var(--danger)",v.innerHTML=`
            <span class="badge ${m?"ok":"danger-badge"}">
              ${s((m?A(f,"les_passed_badge"):A(f,"les_failed_badge")).replace("{pct}",String(l)).replace("{need}",String(he)))}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${s((m?A(f,"les_passed_desc"):A(f,"les_failed_desc")).replace("{need}",String(he)))}
            </p>
            <div class="row" style="gap:8px">
              ${t.bundle.words.length>0&&t.onPracticeLessonWords?`<button type="button" class="btn sm" id="final-practice-words">${s(A(f,"les_practice_words_btn"))}</button>`:""}
              <button type="button" class="btn outline sm" id="final-back-module">${s(A(f,"les_back_module_btn"))}</button>
            </div>
          `,p.prepend(v),v.querySelector("#final-practice-words")?.addEventListener("click",()=>{t.onPracticeLessonWords?.()}),v.querySelector("#final-back-module")?.addEventListener("click",()=>{K.stop(),t.onBack()})}})};let o=!1;e.querySelector("#start-final-check")?.addEventListener("click",()=>{r(!o),o=!0})}renderMixedArabic(e){const t=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;let a="",d=0;for(const n of e.matchAll(t)){const r=n.index??0;r>d&&(a+=s(e.slice(d,r))),a+=`<span class="ar-inline" dir="rtl">${s(ae(n[0],this.harakat))}</span>`,d=r+n[0].length}return d<e.length&&(a+=s(e.slice(d))),a}renderCompareSide(e){const t=/[\u0600-\u06FF]/.test(e),a=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(e);return t&&!a?`<div class="ar" dir="rtl" style="font-size:20px">${s(ae(e,this.harakat))}</div>`:t?`<div dir="ltr" style="font-size:15px;line-height:1.5">${this.renderMixedArabic(e)}</div>`:`<div style="font-size:15px">${s(e)}</div>`}}const Ns='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',Cn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';function ca(i){return`ar_inbox_cache_${i}`}function Mn(i){try{const e=localStorage.getItem(ca(i));if(!e)return null;const t=JSON.parse(e);return Array.isArray(t)?t:null}catch{return null}}function Ie(i,e){try{localStorage.setItem(ca(i),JSON.stringify(e))}catch{}}async function ua(i){document.getElementById("ar-notif-backdrop")?.remove();const e=Mn(i.studentId);let t=e?[...e]:[];const a=document.createElement("div");a.id="ar-notif-backdrop",a.className="settings-backdrop",a.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top" aria-label="Закрыть">✕</button>
      </div>
      <div id="notif-body-slot"></div>
    </div>
  `;const d=()=>{a.remove()};a.addEventListener("click",o=>{o.target===a&&d()}),a.querySelector("#notif-close-top")?.addEventListener("click",d);const n=a.querySelector("#notif-body-slot");if(!n)return;const r=(o=!1)=>{const c=t.filter(p=>!p.read_at).length;if(i.onUnreadChanged(c),o&&t.length===0){n.innerHTML=`
        <p class="small muted" style="margin:8px 0 16px">Загрузка уведомлений…</p>
        <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
      `,n.querySelector("#notif-done-btn")?.addEventListener("click",d);return}if(!t.length){n.innerHTML=`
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
        ${t.map(p=>{const u=!p.read_at;return`
              <div
                class="notif-card ${u?"unread":""}"
                data-notif-id="${s(p.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${u?"var(--brand)":"var(--border)"};background:${u?"var(--brand-soft)":"var(--bg)"}"
              >
                <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
                  <div class="row" style="gap:6px;flex-wrap:wrap;min-width:0">
                    ${u?'<span class="badge ok">Новое</span>':""}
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
                    >${Cn}</button>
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
    `,n.querySelector("#notif-done-btn")?.addEventListener("click",d),n.querySelector("#notif-read-all")?.addEventListener("click",async()=>{const p=new Date().toISOString();t=t.map(u=>({...u,read_at:u.read_at||p})),Ie(i.studentId,t),r(),ie()&&await Ai().catch(()=>{})}),n.querySelector("#notif-clear-all")?.addEventListener("click",async()=>{t=[],Ie(i.studentId,t),r(),ie()&&await Ti().catch(()=>{})}),n.querySelectorAll("[data-del-notif]").forEach(p=>{p.addEventListener("click",async u=>{u.stopPropagation();const l=p.dataset.delNotif||"";l&&(t=t.filter(h=>h.message_id!==l),Ie(i.studentId,t),r(),ie()&&await Ii(l).catch(()=>{}))})}),n.querySelectorAll("[data-notif-id]").forEach(p=>{p.addEventListener("click",async()=>{const u=p.dataset.notifId||"",l=t.find(h=>h.message_id===u);l&&!l.read_at&&(l.read_at=new Date().toISOString(),Ie(i.studentId,t),r(),ie()&&await It(u).catch(()=>{}))})}),n.querySelectorAll("[data-goto-hw]").forEach(p=>{p.addEventListener("click",async u=>{u.stopPropagation();const l=p.dataset.gotoHw||"",h=t.find(m=>m.message_id===l);h&&!h.read_at&&(h.read_at=new Date().toISOString(),Ie(i.studentId,t)),i.onUnreadChanged(t.filter(m=>!m.read_at&&m.message_id!==l).length),d(),ie()&&It(l).catch(()=>{}),i.onOpenHomework()})}),n.querySelectorAll("[data-goto-live]").forEach(p=>{p.addEventListener("click",async u=>{u.stopPropagation();const l=p.dataset.gotoLive||"",h=t.find(m=>m.message_id===l);h&&!h.read_at&&(h.read_at=new Date().toISOString(),Ie(i.studentId,t)),i.onUnreadChanged(t.filter(m=>!m.read_at&&m.message_id!==l).length),d(),ie()&&It(l).catch(()=>{}),i.onOpenLive&&i.onOpenLive()})})};if(r(e===null&&ie()),document.body.appendChild(a),!!ie())try{const o=await qi(i.studentId),c=JSON.stringify(t),p=JSON.stringify(o);t=o,Ie(i.studentId,t),a.isConnected&&(e===null||c!==p)?r(!1):i.onUnreadChanged(t.filter(u=>!u.read_at).length)}catch(o){if(e===null&&a.isConnected){const c=String(o?.message||"").toLowerCase();!ie()||c.includes("load failed")||c.includes("failed to fetch")?r(!1):(n.innerHTML=`
          <p class="small muted">Не удалось загрузить уведомления: ${s(o.message)}</p>
          <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
        `,n.querySelector("#notif-done-btn")?.addEventListener("click",d))}}}function Rn(i,e){const t=j.prefs.lang,a=b=>A(t,b),d=e.overview,n=e.progression,r=d?.lessons??[],o=d?.chapters??[],c=d?.modules??[],p=d?.levels??[];let u=e.selectedLevelId;if(u===null||!p.some(b=>b.id===u)){const b=e.profile?.current_level_id?p.find(w=>w.id===e.profile?.current_level_id&&(!n||n.unlockedLevelIds.has(w.id))):void 0,E=p.find(w=>c.some($=>$.level_id===w.id)&&(!n||n.unlockedLevelIds.has(w.id))),k=p.find(w=>c.some($=>$.level_id===w.id));u=(b??E??k??p[0])?.id??null}const l=e.activeModuleId!==null?c.find(b=>b.id===e.activeModuleId):void 0,h=l?n?.modules.get(l.id):void 0;if(l&&(!h||h.unlocked)){const b=p.find(T=>T.id===l.level_id),E=o.filter(T=>T.module_id===l.id),k=E.flatMap(T=>r.filter(C=>C.chapter_id===T.id)),w=k.filter(T=>!!n?.lessons.get(T.id)?.passed).length,$=k.length>0?Math.round(w/k.length*100):0,R=Array.isArray(l.objectives)?l.objectives:[];i.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${s(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">${s(a("study_all_modules"))}</button>
        <div class="row" style="gap:8px">
          ${b?`<span class="badge">${s(b.code)} · ${s(b.title)}</span>`:""}
          <span class="badge ok">${s(a("study_credited"))}: ${w}/${k.length} (${$}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${s(l.title)}</h1>
        ${l.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${s(l.title_ar)}</div>`:""}
        ${l.description?`<p class="small muted" style="margin:8px 0 0">${s(l.description)}</p>`:""}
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
        ${E.map(T=>{const C=n?.chapters.get(T.id),P=!C||C.unlocked,D=r.filter(I=>I.chapter_id===T.id),N=D.filter(I=>!!n?.lessons.get(I.id)?.passed).length;return`
              <section class="card chapter-group-card ${P?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${s(T.title)}</div>
                      ${P?C?.completed?`<span class="badge ok">${Bt} <span>${s(a("study_chapter_done"))}</span></span>`:"":`<span class="badge lock-badge">${me} <span>${s(a("home_in_order"))}</span></span>`}
                    </div>
                    ${T.theme?`<div class="small muted">${s(T.theme)}</div>`:""}
                  </div>
                  <span class="badge ${N===D.length&&D.length>0?"ok":""}">
                    ${N}/${D.length} ${s(a("home_unit_les"))}
                  </span>
                </div>

                ${!P&&C?.lockReason?`<div class="gate-lock-note">${me} <span>${s(C.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${D.map(I=>{const y=n?.lessons.get(I.id),S=!y||y.unlocked,L=I.lesson_type==="alphabet"?a("study_lesson_alphabet"):I.lesson_type==="reading"?a("study_lesson_reading"):a("study_lesson_dialog");return`
                        <button
                          type="button"
                          class="lesson-row-btn ${S?"":"is-locked"}"
                          data-study-lesson="${I.id}"
                          ${S?"":"disabled"}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${s(L)}</span>
                              <span class="small muted">~${I.estimated_min} ${s(a("study_min"))}</span>
                              ${y&&y.bestScore>0?y.golden?`<span class="badge ok">${s(a("study_golden"))} · ${y.bestScore}%</span>`:y.passed?`<span class="badge ok">${s(a("study_passed"))} · ${y.bestScore}%</span>`:`<span class="badge warn">${y.bestScore}% (≥ ${he}%)</span>`:S?"":`<span class="badge lock-badge">${me} <span>${s(a("home_locked"))}</span></span>`}
                            </div>
                            <div class="lesson-row-title">${s(I.title)}</div>
                            ${I.title_ar?`<div class="ar small muted lesson-row-ar">${s(I.title_ar)}</div>`:""}
                            ${!S&&P&&y?.lockReason?`<div class="small muted" style="margin-top:3px">${s(y.lockReason)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${S?"→":me}</span>
                        </button>
                      `}).join("")}
                </div>

                ${P&&C?`
                  <div class="chapter-gate-box">
                    <div class="chapter-gate-title">${s(a("study_chapter_gate"))}</div>
                    <div class="chapter-gate-steps">
                      <div class="gate-step-chip ${C.lessonsOk?"done":""}">
                        <span>${C.lessonsOk?"✓":"1."} ${s(a("gate_ch_lessons"))} (≥ ${he}%): <b>${C.lessonsPassed}/${C.lessonsTotal}</b></span>
                      </div>
                      <div class="gate-step-chip ${C.wordsOk?"done":""}">
                        <span>${C.wordsOk?"✓":"2."} ${s(a("gate_ch_words"))} (≥ 70%): <b>${C.wordsPracticed}/${C.wordsTotal}</b> (${C.wordsPct}%)</span>
                      </div>
                      ${C.chapterExamId?`<div class="gate-step-chip ${C.examPassed?"done":""}">
                               <span>${C.examPassed?"✓":"3."} ${s(a("gate_ch_exam"))} (≥ 80%): <b>${s(C.examPassed?a("gate_exam_passed"):C.examReady?a("gate_exam_open"):a("home_in_order"))}</b></span>
                             </div>`:""}
                    </div>
                    <div class="row" style="margin-top:10px;gap:8px">
                      ${C.wordsTotal>0&&e.onPracticeChapterWords?`<button
                               type="button"
                               class="btn ${!C.wordsOk&&C.lessonsOk?"":"outline"} sm"
                               data-practice-chapter="${T.id}"
                             >
                               ${s(C.wordsOk?a("study_repeat_ch_words"):`${a("study_practice_ch_words")} (${a("gate_need_more").replace("{n}",String(Math.max(1,C.wordsRequired-C.wordsPracticed)))})`)}
                             </button>`:""}
                      ${C.chapterExamId&&e.onOpenExam?C.examReady?`<button
                                 type="button"
                                 class="btn ${C.examPassed?"outline":"gold"} sm"
                                 data-open-exam="${s(C.chapterExamId)}"
                               >
                                 ${s(C.examPassed?a("study_retake_ch_exam"):a("study_take_ch_exam"))}
                               </button>`:`<span class="small muted">${s(a("gate_ch_exam_hint"))}</span>`:""}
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
              <h3 style="margin:8px 0 4px">${s(h.moduleExamTitle||"Итоговый экзамен модуля")}</h3>
              <p class="small muted" style="margin:0">
                ${h.examPassed?"Экзамен модуля успешно сдан (80%+). Следующий модуль программы разблокирован!":h.examReady?"Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.":`Завершите все главы модуля (${h.chaptersCompleted} из ${h.chaptersTotal}), чтобы получить допуск к итоговому экзамену модуля.`}
              </p>
            </div>
            ${h.examReady?`<button type="button" class="btn ${h.examPassed?"outline":"gold"} sm" data-open-exam="${s(h.moduleExamId)}">
                     ${h.examPassed?"Пройти ещё раз":"Сдать экзамен модуля →"}
                   </button>`:""}
          </div>
        </section>
      `:""}
    `,i.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),i.querySelectorAll("[data-study-lesson]").forEach(T=>{T.addEventListener("click",()=>{const C=Number(T.dataset.studyLesson),P=n?.lessons.get(C);if(P&&!P.unlocked)return;const D=r.find(N=>N.id===C);D&&e.onOpenLesson(D)})}),i.querySelectorAll("[data-practice-chapter]").forEach(T=>{T.addEventListener("click",()=>{const C=Number(T.dataset.practiceChapter),P=E.find(I=>I.id===C),D=n?.chapters.get(C);if(!P||!D||!e.onPracticeChapterWords)return;const N=D.unpracticedWordIds.length>0?D.unpracticedWordIds:D.wordIds;e.onPracticeChapterWords(P.title,N,D.wordIds)})}),i.querySelectorAll("[data-open-exam]").forEach(T=>{T.addEventListener("click",()=>{const C=T.dataset.openExam;C&&e.onOpenExam&&e.onOpenExam(C)})});return}const m=p.find(b=>b.id===u)??p[0],f=m?n?.levels.get(m.id):void 0,v=m?c.filter(b=>b.level_id===m.id):[],_=v.flatMap(b=>o.filter(E=>E.module_id===b.id).flatMap(E=>r.filter(k=>k.chapter_id===E.id)));i.innerHTML=`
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
          ${p.map(b=>{const E=c.filter(T=>T.level_id===b.id).length,k=m?.id===b.id,w=n?.levels.get(b.id),$=!w||w.unlocked,R=b.status==="published"&&E>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${k}"
                  class="level-pill ${k?"active":""} ${R?"":"soon"}"
                  data-study-level="${b.id}"
                >
                  <span class="level-pill-code">${$?"":`${me} `}${s(b.code)}</span>
                  <span class="level-pill-name">${s(b.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
                  ${R?`<span class="level-pill-cnt">${E} мод.</span>`:'<span class="level-pill-cnt">Скоро</span>'}
                </button>
              `}).join("")}
        </div>
      </div>
    `:""}

    ${m?`
      <div class="active-level-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ${m.status==="published"&&v.length>0?"ok":""}">
              ${m.cefr_hint?s(m.cefr_hint)+" · ":""}${m.status==="published"&&v.length>0?`${_.length} ${s(a("study_lessons_in_prog"))}`:"…"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Qs(m.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${s(m.title)}</h2>
          ${m.description?`<p class="small muted" style="margin:4px 0 0">${s(m.description)}</p>`:""}
        </div>
      </div>

      ${f&&!f.unlocked&&f.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${me} <span>${s(f.lockReason)}</span></div></div>`:""}

      ${v.length>0?`
        <div class="modules-grid">
          ${v.map(b=>{const E=n?.modules.get(b.id),k=!E||E.unlocked,w=o.filter(P=>P.module_id===b.id),$=w.flatMap(P=>r.filter(D=>D.chapter_id===P.id)),R=$.filter(P=>!!n?.lessons.get(P.id)?.passed).length,T=$.filter(P=>!!n?.lessons.get(P.id)?.golden).length,C=$.length>0?Math.round(R/$.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${k?"":"is-locked"}"
                  data-study-module="${b.id}"
                  ${k?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${w.length} ${s(a("home_unit_ch"))} · ${$.length} ${s(a("home_unit_les"))}</span>
                    ${k?E?.completed?`<span class="badge ok">${Bt} <span>${s(a("home_completed"))}</span></span>`:T>0?`<span class="badge ok">${s(a("study_golden"))}: ${T}</span>`:R>0?`<span class="badge ok">${C}%</span>`:`<span class="small muted">${s(a("study_module_word"))} ${b.number}</span>`:`<span class="badge lock-badge">${me} <span>${s(a("home_in_order"))}</span></span>`}
                  </div>
                  <div class="module-card-title">${s(b.title)}</div>
                  ${b.title_ar?`<div class="ar module-card-ar">${s(b.title_ar)}</div>`:""}
                  ${b.description?`<p class="small muted module-card-desc">${s(b.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!k&&E?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${me} <span>${s(E.lockReason)}</span></div>`:""}
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${C}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">${s(a("home_passed_of"))}: <b>${R}</b> / ${$.length}</span>
                      <span class="module-card-cta">${s(a(k?"study_open_lessons":"home_locked"))}</span>
                    </div>
                  </div>
                </button>
              `}).join("")}
        </div>

        ${f?.levelExamId&&e.onOpenExam?`
          <section class="card module-exam-gate-card" style="margin-top:16px">
            <div class="row" style="justify-content:space-between;gap:12px">
              <div>
                <span class="badge ${f.examPassed?"ok":f.examReady?"warn":"lock-badge"}">
                  ${s(f.examPassed?a("gate_level_exam_done"):f.examReady?a("gate_level_exam_open"):a("gate_level_exam_badge"))}
                </span>
                <h3 style="margin:8px 0 4px">${s(f.levelExamTitle||a("ex_scope_level"))}</h3>
                <p class="small muted" style="margin:0">
                  ${s(f.examPassed?a("gate_level_exam_done"):f.examReady?a("gate_level_exam_open"):a("gate_complete_mods").replace("{done}",String(f.modulesCompleted)).replace("{tot}",String(f.modulesTotal)))}
                </p>
              </div>
              ${f.examReady?`<button type="button" class="btn ${f.examPassed?"outline":"gold"} sm" data-open-level-exam="${s(f.levelExamId)}">
                       ${f.examPassed?"Пройти ещё раз":"Сдать выпускной экзамен →"}
                     </button>`:""}
            </div>
          </section>
        `:""}
      `:`
        <div class="card" style="margin-top:12px">
          <p class="muted" style="margin:0">
            Модули для <b>${s(m.title)}</b> готовятся к публикации по утверждённой методической программе.
          </p>
        </div>
      `}
    `:""}
  `,i.querySelectorAll("[data-study-level]").forEach(b=>{b.addEventListener("click",()=>{e.onSelectLevel(Number(b.dataset.studyLevel))})}),i.querySelectorAll("[data-study-module]").forEach(b=>{b.addEventListener("click",()=>{const E=Number(b.dataset.studyModule),k=n?.modules.get(E);k&&!k.unlocked||(e.onSelectModule(E),window.scrollTo(0,0))})}),i.querySelector("[data-open-level-exam]")?.addEventListener("click",b=>{const E=b.currentTarget.dataset.openLevelExam;E&&e.onOpenExam&&e.onOpenExam(E)})}const Ct={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function Nn(i,e){i.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let t;try{t=await Dt()}catch(l){i.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${s(l.message)}</p></div>`;return}const a={male:{mode:t.male.mode,selected:new Set(t.male.students.filter(l=>l.on).map(l=>l.id)),query:"",inviteText:"",dirty:!1},female:{mode:t.female.mode,selected:new Set(t.female.students.filter(l=>l.on).map(l=>l.id)),query:"",inviteText:"",dirty:!1}};let d=null;const n=l=>{const h=a[l],m=t[l].students;return[h.mode==="all"?m.length:m.filter(v=>h.selected.has(v.id)).length,m.length]},r=l=>{const[h,m]=n(l);return m===0?"В этом отделении пока нет учеников":h>0?`Доступ к эфиру и ссылку получат: ${h} из ${m}`:"Никто из отделения не получит доступ к эфиру"},o=`${window.location.origin}${window.location.pathname}#live`,c=l=>{const h=a[l],m=t[l].students,f=h.mode==="selected",[v]=n(l),_=h.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${l}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${s(Ct[l])}</h3>
          <span class="badge ${v>0?"ok":""}">${v} уч.</span>
        </div>

        <div class="row" style="gap:8px;margin-bottom:12px">
          <button
            type="button"
            class="seg-btn ${f?"":"active"}"
            data-lv-mode="${l}"
            data-val="all"
          >
            Всем ученикам класса
          </button>
          <button
            type="button"
            class="seg-btn ${f?"active":""}"
            data-lv-mode="${l}"
            data-val="selected"
          >
            Выбранным
          </button>
        </div>

        ${f?`
          <div class="field" style="margin-bottom:8px">
            <input
              type="search"
              placeholder="Поиск ученика по имени…"
              data-lv-search="${l}"
              value="${s(h.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${l}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${l}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${l}">
            ${m.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':m.map(b=>{const E=_&&!b.name.toLowerCase().includes(_);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${s(b.name.toLowerCase())}"
                          ${E?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${l}"
                            value="${s(b.id)}"
                            ${h.selected.has(b.id)?"checked":""}
                          />
                          <span style="font-weight:700;flex:1">${s(b.name)}</span>
                          <span class="badge">${s(b.group)}</span>
                        </label>
                      `}).join("")}
          </div>
        `:`<p class="small muted" style="margin:0 0 10px">
                 Доступ к прямому эфиру открыт всем ученикам групп этого отделения, включая новых участников.
               </p>`}

        <div
          class="small"
          data-lv-counter="${l}"
          style="font-weight:700;margin:10px 0;color:${v>0?"var(--ok)":"var(--danger)"}"
        >
          ${s(r(l))}
        </div>

        <button
          type="button"
          class="btn sm"
          data-lv-save="${l}"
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
              data-lv-msg="${l}"
              value="${s(h.inviteText)}"
            />
          </div>
          <button
            type="button"
            class="btn gold sm"
            data-lv-send="${l}"
            style="width:100%"
            ${v>0&&!h.dirty?"":"disabled"}
          >
            ${h.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${v} уч.`}
          </button>
        </div>
      </section>
    `},p=l=>{const h=a[l],[m]=n(l),f=i.querySelector(`[data-lv-counter="${l}"]`);f&&(f.textContent=r(l),f.style.color=m>0?"var(--ok)":"var(--danger)");const v=i.querySelector(`[data-lv-save="${l}"]`);v&&(v.disabled=!h.dirty,v.textContent=h.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const _=i.querySelector(`[data-lv-send="${l}"]`);_&&(_.disabled=!(m>0&&!h.dirty),_.textContent=h.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${m} уч.`)},u=()=>{i.innerHTML=`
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
        ${c("male")}
        ${c("female")}
      </div>
    `,i.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),i.querySelectorAll("[data-lv-mode]").forEach(l=>{l.addEventListener("click",()=>{const h=l.dataset.lvMode,m=l.dataset.val;a[h].mode!==m&&(a[h].mode=m,a[h].dirty=!0,u())})}),i.querySelectorAll("[data-lv-search]").forEach(l=>{l.addEventListener("input",()=>{const h=l.dataset.lvSearch;a[h].query=l.value;const m=l.value.trim().toLowerCase();i.querySelectorAll(`[data-lv-list="${h}"] .lv-student-row`).forEach(f=>{const v=f.dataset.stName||"";f.hidden=!!m&&!v.includes(m)})})}),i.querySelectorAll("[data-lv-msg]").forEach(l=>{l.addEventListener("input",()=>{const h=l.dataset.lvMsg;a[h].inviteText=l.value})}),i.querySelectorAll("[data-lv-check]").forEach(l=>{l.addEventListener("change",()=>{const h=l.dataset.lvCheck;l.checked?a[h].selected.add(l.value):a[h].selected.delete(l.value),a[h].dirty=!0,p(h)})}),i.querySelectorAll("[data-lv-bulk]").forEach(l=>{l.addEventListener("click",()=>{const h=l.dataset.sec,m=l.dataset.lvBulk==="all";i.querySelectorAll(`[data-lv-list="${h}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(f=>{f.checked=m,m?a[h].selected.add(f.value):a[h].selected.delete(f.value)}),a[h].dirty=!0,p(h)})}),i.querySelectorAll("[data-lv-save]").forEach(l=>{l.addEventListener("click",async()=>{const h=l.dataset.lvSave,m=a[h];l.disabled=!0,l.textContent="Сохранение…";try{await yn(h,m.mode,[...m.selected]),t=await Dt(),m.mode=t[h].mode,m.selected=new Set(t[h].students.filter(f=>f.on).map(f=>f.id)),m.dirty=!1,d=`✓ Настройки допуска к эфиру (${Ct[h]}) сохранены.`,u()}catch(f){d=`Ошибка сохранения: ${f.message}`,u()}})}),i.querySelectorAll("[data-lv-send]").forEach(l=>{l.addEventListener("click",async()=>{const h=l.dataset.lvSend,m=a[h],[f]=n(h);if(!(m.dirty||f===0)&&window.confirm(`Отправить приглашение на прямой эфир (${f} уч. · ${Ct[h]})?`)){l.disabled=!0,l.textContent="Отправка…";try{const v=m.inviteText.trim(),_=(v?`${v}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${o}`,b=await _n({title:"🔴 Прямой эфир урока в Видеоклассе",body:_,section:h});m.inviteText="",d=`✓ Приглашение на эфир отправлено допущенным ученикам (${b} уч.).`,u()}catch(v){d=`Ошибка рассылки: ${v.message}`,u()}}})})};u()}class On{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,t){const a=t.profile?.role==="admin";if(!(a||t.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let n=[],r=[],o=[],c={quiz:[],written:[]},p={},u=[];const l=async()=>{n=await aa(t.userId,a);const f=n.filter(v=>!v.archived_at);if((!this.selectedGroupId||!n.some(v=>v.id===this.selectedGroupId))&&(this.selectedGroupId=f[0]?.id??n[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?r=await Ot(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(r=await Ot(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(o=await fi(this.selectedGroupId),this.selectedAssignmentId&&!o.some(v=>v.id===this.selectedAssignmentId)?this.selectedAssignmentId=o[0]?.id??null:!this.selectedAssignmentId&&o.length>0&&(this.selectedAssignmentId=o[0].id),this.selectedAssignmentId){c=await bi(this.selectedAssignmentId),p={};for(const v of c.written)v.files?.length&&(p[v.id]=await na(v.files))}else c={quiz:[],written:[]},p={};this.subTab==="messages"&&(u=await wi(t.userId))},h=async()=>{try{await l(),m()}catch(f){this.flash=`Ошибка: ${f.message}`,m()}},m=()=>{const f=t.overview?.levels??[],v=n.find(b=>b.id===this.selectedGroupId)??null;e.innerHTML=`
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
                 <b>${s(this.flash)}</b>
               </div>`:""}

        <div id="teacher-sub-slot"></div>
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>t.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>t.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>t.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(b=>{b.addEventListener("click",()=>{this.subTab=b.dataset.tTab||"groups",this.flash=null,h()})});const _=e.querySelector("#teacher-sub-slot");_&&(this.subTab==="groups"?this.renderGroupsTab(_,n,f,t.userId,a,h):this.subTab==="gradebook"?this.renderGradebookTab(_,n,v,f,r,h):this.subTab==="homework"?this.renderHomeworkTab(_,n,v,t.overview,o,c,p,h):this.subTab==="live_audience"?Nn(_,{onEnterLiveClassroom:()=>{t.onOpenLiveClassroom&&t.onOpenLiveClassroom()}}):this.renderMessagesTab(_,n,r,u,h))};await h()}renderGroupsTab(e,t,a,d,n,r){e.innerHTML=`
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
                  ${a.map(o=>`<option value="${o.id}">${s(o.title)}</option>`).join("")}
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
          ${t.map(o=>{const c=a.find(u=>u.id===o.current_level_id),p=!!o.archived_at;return`
                <article class="card" style="${p?"opacity:.68":""}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${p?"":"ok"}">${p?"В архиве":s(lt(o.section))}</span>
                    <span class="small muted">${new Date(o.created_at).toLocaleDateString("ru-RU")}</span>
                  </div>
                  <h3 style="margin:0 0 4px">${s(o.name)}</h3>
                  <div class="small muted" style="margin-bottom:12px">
                    Уровень: <b>${s(c?.title||"Любой уровень")}</b>
                  </div>

                  <div style="padding:10px 12px;border-radius:12px;background:var(--bg);border:1.5px dashed var(--brand);margin-bottom:12px">
                    <div class="small muted">Код приглашения для учеников:</div>
                    <div class="row" style="justify-content:space-between;margin-top:4px">
                      <code style="font-size:22px;font-weight:800;letter-spacing:2px;color:var(--brand)">${s(o.invite_code)}</code>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" data-copy-code="${s(o.invite_code)}">Код</button>
                        <button type="button" class="btn outline sm" data-copy-link="${s(o.invite_code)}" title="Скопировать ссылку-приглашение">Ссылка</button>
                        <button type="button" class="btn outline sm" title="Сгенерировать новый код" data-regen-code="${o.id}">↻</button>
                      </div>
                    </div>
                  </div>

                  <div class="row" style="gap:8px;flex-wrap:wrap">
                    <button type="button" class="btn sm" data-open-gradebook="${o.id}">📊 Журнал</button>
                    <button type="button" class="btn outline sm" data-open-hw="${o.id}">✍️ Задания</button>
                    <button type="button" class="btn outline sm" data-edit-group="${o.id}">✏️ Изменить</button>
                    <button type="button" class="btn outline sm" data-toggle-archive="${o.id}" data-archived="${p?"1":"0"}">
                      ${p?"Вернуть из архива":"В архив"}
                    </button>
                    <button type="button" class="btn outline sm" data-delete-group="${o.id}" style="color:var(--danger);border-color:color-mix(in srgb, var(--danger) 40%, var(--border))">
                      🗑 Удалить
                    </button>
                  </div>

                  <form class="form-edit-group" data-edit-form="${o.id}" style="display:none;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);gap:8px">
                    <label class="field" style="margin:0">
                      <span class="small muted">Название группы</span>
                      <input type="text" name="name" required maxlength="80" value="${s(o.name)}" />
                    </label>
                    <div class="row" style="gap:8px;flex-wrap:wrap">
                      <label class="field" style="margin:0;flex:1;min-width:140px">
                        <span class="small muted">Раздел</span>
                        <select name="section">
                          <option value="male" ${o.section==="male"?"selected":""}>Мужская группа</option>
                          <option value="female" ${o.section==="female"?"selected":""}>Женская группа</option>
                          <option value="" ${o.section?"":"selected"}>Общая группа</option>
                        </select>
                      </label>
                      <label class="field" style="margin:0;flex:1;min-width:160px">
                        <span class="small muted">Уровень</span>
                        <select name="level_id">
                          <option value="">Любой уровень</option>
                          ${a.map(u=>`<option value="${u.id}" ${o.current_level_id===u.id?"selected":""}>${s(u.title)}</option>`).join("")}
                        </select>
                      </label>
                    </div>
                    <div class="row" style="gap:8px">
                      <button type="submit" class="btn sm">Сохранить</button>
                      <button type="button" class="btn outline sm" data-cancel-edit-group="${o.id}">Отмена</button>
                    </div>
                  </form>
                </article>
              `}).join("")}
        </div>
      `}
    `,e.querySelector("#btn-open-family-chat-modal")?.addEventListener("click",()=>{this.openFamilyChatModal(r)}),e.querySelector("#form-create-group")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.target),p=String(c.get("name")||"").trim(),u=String(c.get("section")||""),l=u==="male"||u==="female"?u:null,h=String(c.get("level_id")||""),m=h?Number(h):null;if(p)try{const f=await oi({teacherId:d,name:p,section:l,currentLevelId:m});this.selectedGroupId=f.id,this.flash=`✓ Группа «${f.name}» создана! Код приглашения для учеников: ${f.invite_code}`,await r()}catch(f){this.flash=`Ошибка создания группы: ${f.message}`,await r()}}),e.querySelectorAll("[data-copy-code]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.copyCode||"";try{await navigator.clipboard.writeText(c),o.textContent="✓ Код",window.setTimeout(()=>{o.textContent="Код"},1500)}catch{this.flash=`Код приглашения: ${c}`,await r()}})}),e.querySelectorAll("[data-copy-link]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.copyLink||"",p=`${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(c)}`;try{await navigator.clipboard.writeText(p),o.textContent="✓ Ссылка",window.setTimeout(()=>{o.textContent="Ссылка"},1500)}catch{this.flash=`Ссылка-приглашение: ${p}`,await r()}})}),e.querySelectorAll("[data-regen-code]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.regenCode||"";if(!c)return;const p=await ci(c);this.flash=`✓ Выпущен новый код приглашения группы: ${p}`,await r()})}),e.querySelectorAll("[data-open-gradebook]").forEach(o=>{o.addEventListener("click",()=>{this.selectedGroupId=o.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,r()})}),e.querySelectorAll("[data-open-hw]").forEach(o=>{o.addEventListener("click",()=>{this.selectedGroupId=o.dataset.openHw||null,this.subTab="homework",this.flash=null,r()})}),e.querySelectorAll("[data-toggle-archive]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.toggleArchive||"",p=o.dataset.archived==="1";await bs(c,{archived_at:p?null:new Date().toISOString()}),this.flash=p?"Группа возвращена из архива.":"Группа перенесена в архив.",await r()})}),e.querySelectorAll("[data-edit-group]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.editGroup||"",p=e.querySelector(`[data-edit-form="${c}"]`);if(!p)return;const u=p.style.display==="none";p.style.display=u?"grid":"none",u&&p.querySelector('input[name="name"]')?.focus()})}),e.querySelectorAll("[data-cancel-edit-group]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.cancelEditGroup||"",p=e.querySelector(`[data-edit-form="${c}"]`);p&&(p.style.display="none")})}),e.querySelectorAll("[data-edit-form]").forEach(o=>{o.addEventListener("submit",async c=>{c.preventDefault();const p=o.dataset.editForm||"",u=new FormData(o),l=String(u.get("name")||"").trim(),h=String(u.get("section")||""),m=h==="male"||h==="female"?h:null,f=String(u.get("level_id")||""),v=f?Number(f):null;if(!(!p||!l))try{await bs(p,{name:l,section:m,current_level_id:v}),this.flash=`✓ Группа «${l}» обновлена.`,await r()}catch(_){this.flash=`Ошибка обновления группы: ${_.message}`,await r()}})}),e.querySelectorAll("[data-delete-group]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.deleteGroup||"",p=t.find(h=>h.id===c);if(!c||!p)return;document.getElementById("ar-confirm-delete-group")?.remove();const u=document.createElement("div");u.id="ar-confirm-delete-group",u.className="settings-backdrop",u.innerHTML=`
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
        `;const l=()=>u.remove();u.addEventListener("click",h=>{h.target===u&&l()}),u.querySelector("#btn-cancel-del-grp")?.addEventListener("click",l),u.querySelector("#btn-confirm-del-grp")?.addEventListener("click",async()=>{const h=u.querySelector("#btn-confirm-del-grp");h&&(h.disabled=!0,h.textContent="Удаление…");try{await di(c),l(),this.selectedGroupId===c&&(this.selectedGroupId=null),this.flash=`✓ Группа «${p.name}» удалена.`,await r()}catch(m){l(),this.flash=`Ошибка удаления группы: ${m.message}`,await r()}}),document.body.appendChild(u)})})}renderGradebookTab(e,t,a,d,n,r){const o=d.filter(l=>l.status==="published").sort((l,h)=>l.number-h.number);if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const c=n.reduce((l,h)=>l+h.words_learned,0),p=n.length?Math.round(c/n.length):0,u=n.reduce((l,h)=>l+h.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${t.map(l=>`<option value="${l.id}" ${l.id===a?.id?"selected":""}>${s(l.name)} · код ${s(l.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${a?`<span class="badge ok">Код входа: ${s(a.invite_code)} · ${s(lt(a.section))}</span>`:""}
        </div>
        ${a&&n.length>0&&o.length>0?`
          <div class="row" style="gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap">
            <span class="small muted" style="font-weight:700">Перевести всю группу на уровень:</span>
            <select id="gb-bulk-level" class="admin-select" style="width:auto">
              ${o.map(l=>`<option value="${l.id}" ${l.id===a.current_level_id?"selected":""}>${s(l.title)}</option>`).join("")}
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
          <div style="font-size:28px;font-weight:800;color:${u>0?"var(--brand)":"var(--ink)"}">${u}</div>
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
              ${n.map(l=>`
                <tr>
                  <td>
                    <b>${s(l.full_name||"Ученик")}</b>
                    <div class="small muted">В группе с ${new Date(l.joined_at).toLocaleDateString("ru-RU")}</div>
                  </td>
                  <td>
                    <select class="admin-select" style="width:auto;min-width:155px;padding:4px 8px;font-size:13px" data-st-level="${l.student_id}" data-st-name="${s(l.full_name||"Ученик")}">
                      ${o.map(h=>`<option value="${h.id}" ${h.id===l.current_level_id?"selected":""}>${s(h.title)}</option>`).join("")}
                    </select>
                  </td>
                  <td>
                    <b>${l.lessons_completed}</b> (${l.golden_lessons} ⭐)
                    ${l.avg_lesson_score>0?`<div class="small muted">ср. балл ${l.avg_lesson_score}%</div>`:""}
                  </td>
                  <td>
                    <b style="color:var(--ok)">${l.words_learned}</b> / ${l.words_learning}
                  </td>
                  <td>
                    <b>${l.exams_passed}</b>
                    ${l.best_exam_score!==null?`<div class="small muted">лучший: ${l.best_exam_score}%</div>`:""}
                  </td>
                  <td>
                    <b>${l.hw_submitted}</b>
                    ${l.written_pending>0?`<span class="badge danger-badge" style="margin-left:4px">ждёт: ${l.written_pending}</span>`:""}
                  </td>
                  <td>
                    <b>${l.xp} XP</b> · 🔥 ${l.streak} дн.
                    ${l.last_active?`<div class="small muted">был(а): ${s(l.last_active)}</div>`:""}
                  </td>
                  <td>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" title="Изменить имя ученика" data-rename-student="${l.student_id}" data-rename-name="${s(l.full_name||"Ученик")}">✏️</button>
                      ${t.filter(h=>!h.archived_at&&h.id!==a?.id).length>0?`<button type="button" class="btn outline sm" title="Перевести в другую группу" data-transfer-student="${l.student_id}" data-transfer-name="${s(l.full_name||"Ученик")}">⇄</button>`:""}
                      <button type="button" class="btn outline sm" title="Написать сообщение" data-dm-student="${l.student_id}" data-dm-name="${s(l.full_name||"Ученик")}">✉️</button>
                      <button type="button" class="btn outline sm" title="Исключить из группы" data-kick-student="${l.student_id}" data-kick-name="${s(l.full_name||"Ученик")}">✕</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `}
    `,e.querySelector("#gb-group-select")?.addEventListener("change",l=>{this.selectedGroupId=l.target.value||null,r()}),e.querySelector("#gb-apply-group-level")?.addEventListener("click",async()=>{if(!a)return;const l=e.querySelector("#gb-bulk-level"),h=Number(l?.value||0),m=o.find(f=>f.id===h)?.title||"выбранный уровень";if(h&&window.confirm(`Перевести всех учеников группы «${a.name}» (${n.length} чел.) на «${m}»?`)){try{const f=await pi(a.id,h);this.flash=`✓ Группа «${a.name}» (${f} уч.) переведена на «${m}»!`}catch(f){this.flash=`Ошибка перевода группы: ${f.message}`}await r()}}),e.querySelectorAll("[data-st-level]").forEach(l=>{l.addEventListener("change",async()=>{const h=l.dataset.stLevel||"",m=l.dataset.stName||"Ученик",f=Number(l.value||0),v=o.find(_=>_.id===f)?.title||"выбранный уровень";if(!(!h||!f)){if(!window.confirm(`Перевести ученика «${m}» на «${v}»?`)){await r();return}try{await ia(h,f),this.flash=`✓ Ученик «${m}» переведён на «${v}»!`}catch(_){this.flash=`Ошибка смены уровня: ${_.message}`}await r()}})}),e.querySelectorAll("[data-rename-student]").forEach(l=>{l.addEventListener("click",async()=>{const h=l.dataset.renameStudent||"",m=l.dataset.renameName||"";if(!h)return;const f=window.prompt("Введите правильное имя ученика:",m);if(f===null)return;const v=f.trim();if(!(!v||v===m)){try{const _=await mi(h,v);this.flash=`✓ Имя ученика изменено на «${_}».`}catch(_){this.flash=`Ошибка изменения имени: ${_.message}`}await r()}})}),e.querySelectorAll("[data-transfer-student]").forEach(l=>{l.addEventListener("click",()=>{if(!a)return;const h=l.dataset.transferStudent||"",m=l.dataset.transferName||"Ученик",f=t.filter(b=>!b.archived_at&&b.id!==a.id);if(!h||!f.length)return;document.getElementById("transfer-student-overlay")?.remove();const v=document.createElement("div");v.id="transfer-student-overlay",v.className="settings-backdrop",v.innerHTML=`
          <div class="settings-modal" style="max-width:440px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0">⇄ Перевести ученика</h3>
              <button type="button" class="btn outline sm" id="tr-close">✕</button>
            </div>
            <p class="small muted" style="margin:0 0 12px">
              Ученик: <b style="color:var(--ink)">${s(m)}</b><br/>
              Текущая группа: <b style="color:var(--ink)">${s(a.name)}</b>
            </p>
            <div class="field">
              <label class="small">Выберите новую группу</label>
              <select id="tr-target-group" class="admin-select">
                ${f.map(b=>`<option value="${b.id}">${s(b.name)} (${s(lt(b.section))})</option>`).join("")}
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
        `;const _=()=>v.remove();v.addEventListener("click",b=>{b.target===v&&_()}),v.querySelector("#tr-close")?.addEventListener("click",_),v.querySelector("#tr-cancel")?.addEventListener("click",_),v.querySelector("#tr-confirm")?.addEventListener("click",async b=>{const E=b.currentTarget,k=v.querySelector("#tr-target-group")?.value||"",w=f.find($=>$.id===k)?.name||"новую группу";if(k){E.disabled=!0,E.textContent="Перевод…";try{await hi(h,a.id,k),this.flash=`✓ Ученик «${m}» переведён в группу «${w}»!`,_(),await r()}catch($){this.flash=`Ошибка перевода: ${$.message}`,_(),await r()}}}),document.body.appendChild(v)})}),e.querySelectorAll("[data-dm-student]").forEach(l=>{l.addEventListener("click",()=>{this.dmTargetStudent={id:l.dataset.dmStudent||"",name:l.dataset.dmName||"Ученик"},this.subTab="messages",r()})}),e.querySelectorAll("[data-kick-student]").forEach(l=>{l.addEventListener("click",()=>{if(!a)return;const h=l.dataset.kickStudent||"",m=l.dataset.kickName||"Ученик";if(!h)return;document.getElementById("kick-student-overlay")?.remove();const f=document.createElement("div");f.id="kick-student-overlay",f.className="settings-backdrop",f.innerHTML=`
          <div class="settings-modal" style="max-width:420px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0;color:var(--danger)">Исключить из группы?</h3>
              <button type="button" class="btn outline sm" id="kick-close">✕</button>
            </div>
            <p class="small" style="margin:0 0 10px;line-height:1.5">
              Вы точно хотите исключить ученика <b>«${s(m)}»</b> из группы <b>«${s(a.name)}»</b>?
            </p>
            <p class="small muted" style="margin:0 0 16px">
              Его пройденные уроки и слова останутся в профиле, но он больше не будет видеть задания и рейтинг этой группы.
            </p>
            <div class="row" style="justify-content:flex-end;gap:8px">
              <button type="button" class="btn outline sm" id="kick-cancel">Отмена</button>
              <button type="button" class="btn sm" id="kick-confirm" style="background:var(--danger);border-color:var(--danger);color:#fff">Да, исключить</button>
            </div>
          </div>
        `;const v=()=>f.remove();f.addEventListener("click",_=>{_.target===f&&v()}),f.querySelector("#kick-close")?.addEventListener("click",v),f.querySelector("#kick-cancel")?.addEventListener("click",v),f.querySelector("#kick-confirm")?.addEventListener("click",async _=>{const b=_.currentTarget;b.disabled=!0,b.textContent="Исключение…";try{await ui(a.id,h),this.flash=`Ученик «${m}» исключён из группы «${a.name}».`}catch(E){this.flash=`Ошибка исключения: ${E.message}`}v(),await r()}),document.body.appendChild(f)})})}renderHomeworkTab(e,t,a,d,n,r,o,c){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const p=(d?.levels??[]).filter(y=>y.status==="published").sort((y,S)=>y.number-S.number),u=(d?.modules??[]).filter(y=>y.status==="published"),l=(d?.chapters??[]).filter(y=>y.status==="published"),h=(d?.lessons??[]).filter(y=>y.status==="published"),m=new Map(h.map(y=>[y.id,y])),f=(a?.current_level_id&&p.some(y=>y.id===a.current_level_id)?a.current_level_id:p[0]?.id)??null,v=(y,S)=>{if(!y)return'<p class="small muted" style="margin:6px 0">Нет доступных опубликованных уроков.</p>';const L=u.filter(F=>F.level_id===y).sort((F,Y)=>(F.sort??F.number)-(Y.sort??Y.number));return L.length?L.map(F=>{const oe=l.filter(X=>X.module_id===F.id).sort((X,M)=>(X.sort??X.number)-(M.sort??M.number)).map(X=>{const M=h.filter(V=>V.chapter_id===X.id).sort((V,q)=>(V.sort??V.number)-(q.sort??q.number));if(!M.length)return"";const z=M.map(V=>V.id).join(",");return`
                <div style="margin:8px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:6px">
                    <span class="small" style="font-weight:700;color:var(--brand)">${s(X.title)}</span>
                    <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" data-hw-toggle-ch="${z}">
                      Вся глава
                    </button>
                  </div>
                  <div style="display:grid;gap:5px">
                    ${M.map(V=>`
                          <label class="row small" style="gap:8px;cursor:pointer;align-items:flex-start;line-height:1.35">
                            <input type="checkbox" class="hw-lesson-cb" value="${V.id}" ${S.has(V.id)?"checked":""} style="margin-top:2px;width:16px;height:16px;accent-color:var(--brand);flex-shrink:0" />
                            <span>${s(V.title)}</span>
                          </label>
                        `).join("")}
                  </div>
                </div>
              `}).join("");return oe?`
            <div style="margin-bottom:10px">
              <div class="small muted" style="font-weight:800;text-transform:uppercase;letter-spacing:.03em;margin-bottom:4px">
                ${s(F.title)}
              </div>
              ${oe}
            </div>
          `:""}).join(""):'<p class="small muted" style="margin:6px 0">В этом уровне пока нет опубликованных модулей.</p>'},_=y=>{const S=y.lesson_ids?.length?y.lesson_ids:y.lesson_id?[y.lesson_id]:[];if(!S.length)return"";if(S.length===1){const Y=m.get(S[0]);return Y?`<div class="small muted">Урок: ${s(Y.title)}</div>`:""}const L=S.map(Y=>m.get(Y)).filter(Boolean).map(Y=>`Ур. ${Y.number}`),F=L.length?L.join(", "):`${S.length} ур.`;return`<div class="small muted">Уроки (${S.length}): ${s(F)}</div>`},b=n.find(y=>y.id===this.selectedAssignmentId)??null,E=t.filter(y=>!y.archived_at);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Группа для домашних заданий:</label>
            <select id="hw-group-select" class="admin-select">
              ${t.map(y=>`<option value="${y.id}" ${y.id===a?.id?"selected":""}>${s(y.name)}</option>`).join("")}
            </select>
          </div>
          <span class="badge">Всего заданий группы: ${n.length}</span>
        </div>

        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
            + Назначить новое домашнее задание группе «${s(a?.name||"")}»
          </summary>
          <form id="form-create-hw" class="admin-form-box">
            ${E.length>1?`
              <div class="field" style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--surface);margin-bottom:12px">
                <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                  <label class="small" style="margin:0;font-weight:700">Отправить группам *</label>
                  <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" id="hw-target-groups-all">
                    Выбрать все группы (${E.length})
                  </button>
                </div>
                <div class="row" style="gap:12px;flex-wrap:wrap">
                  ${E.map(y=>`
                        <label class="row small" style="gap:6px;cursor:pointer">
                          <input type="checkbox" class="hw-target-group-cb" value="${s(y.id)}" ${y.id===a?.id?"checked":""} style="width:16px;height:16px;accent-color:var(--brand)" />
                          <span><b>${s(y.name)}</b></span>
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
                  ${ri.map(y=>`<option value="${y}">${s(je[y])}</option>`).join("")}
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
                      ${p.map(y=>`<option value="${y.id}" ${y.id===f?"selected":""}>${s(y.title)}</option>`).join("")}
                    </select>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" id="hw-lessons-clear">По всему уровню</button>
                      <button type="button" class="btn outline sm" id="hw-lessons-all">Выбрать все</button>
                    </div>
                  </div>
                  <div id="hw-lessons-list" style="max-height:300px;overflow-y:auto;padding-right:4px">
                    ${v(f,new Set)}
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
              ${n.map(y=>{const S=y.id===b?.id;return`
                    <div class="admin-item-row" style="cursor:pointer;border-color:${S?"var(--brand)":"var(--border)"};background:${S?"var(--brand-soft)":"var(--bg)"}" data-pick-asg="${y.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${s(je[y.type]||y.type)}</span>
                          ${y.due_date?`<span class="small muted">до ${s(y.due_date)}</span>`:""}
                        </div>
                        <b>${s(y.title)}</b>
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
                <span class="badge ok">${s(je[b.type])}</span>
                ${b.due_date?`<span class="small muted">Срок: <b>${s(b.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${s(b.title)}</h3>
              ${b.instructions?`<p class="small muted" style="margin:0 0 14px">${s(b.instructions)}</p>`:""}

              ${b.type==="written"?this.renderWrittenSubmissionsReview(r.written,o):this.renderQuizSubmissionsReview(r.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",y=>{this.selectedGroupId=y.target.value||null,this.selectedAssignmentId=null,c()});const k=new Set,w=e.querySelector("#hw-lessons-summary"),$=e.querySelector("#hw-lessons-list"),R=e.querySelector("#hw-level-filter"),T=()=>{if(!w)return;if(k.size===0){w.textContent="По всему уровню группы (нажмите, чтобы выбрать конкретные уроки)",w.style.color="var(--text)";return}const y=[...k].map(F=>m.get(F)).filter(Boolean).sort((F,Y)=>(F.sort??F.number)-(Y.sort??Y.number)),S=y.slice(0,6).map(F=>`Ур. ${F.number}`).join(", "),L=y.length>6?` и ещё ${y.length-6}`:"";w.textContent=`✓ Выбрано уроков: ${k.size} (${S}${L})`,w.style.color="var(--brand)"},C=()=>{$&&($.querySelectorAll(".hw-lesson-cb").forEach(y=>{y.addEventListener("change",()=>{const S=Number(y.value);y.checked?k.add(S):k.delete(S),T()})}),$.querySelectorAll("[data-hw-toggle-ch]").forEach(y=>{y.addEventListener("click",()=>{const S=(y.dataset.hwToggleCh||"").split(",").map(Number).filter(F=>Number.isFinite(F)&&F>0),L=S.every(F=>k.has(F));for(const F of S)L?k.delete(F):k.add(F);$.querySelectorAll(".hw-lesson-cb").forEach(F=>{F.checked=k.has(Number(F.value))}),T()})}))};C(),R?.addEventListener("change",()=>{const y=Number(R.value)||null;$&&($.innerHTML=v(y,k),C())}),e.querySelector("#hw-lessons-clear")?.addEventListener("click",()=>{k.clear(),$?.querySelectorAll(".hw-lesson-cb").forEach(y=>{y.checked=!1}),T()}),e.querySelector("#hw-lessons-all")?.addEventListener("click",()=>{$?.querySelectorAll(".hw-lesson-cb").forEach(y=>{y.checked=!0,k.add(Number(y.value))}),T()});const P=e.querySelector("#hw-type-select"),D=e.querySelector("#hw-qcount-field"),N=e.querySelector("#hw-ref-field"),I=()=>{const y=(P?.value||"written")==="written";D&&(D.style.display=y?"none":""),N&&(N.style.display=y?"":"none")};I(),P?.addEventListener("change",I),e.querySelector("#hw-target-groups-all")?.addEventListener("click",()=>{const y=Array.from(e.querySelectorAll(".hw-target-group-cb")),S=y.every(L=>L.checked);y.forEach(L=>{L.checked=!S||L.value===a?.id})}),e.querySelector("#form-create-hw")?.addEventListener("submit",async y=>{if(y.preventDefault(),!a)return;const S=new FormData(y.target),L=String(S.get("title")||"").trim(),F=String(S.get("type")||"written")||"written",Y=[...k],oe=Y.length>0?Y[0]:null,X=Number(S.get("question_count")||8),M=String(S.get("due_date")||"").trim()||null,z=String(S.get("instructions")||"").trim(),V=String(S.get("ref_body")||"").trim(),q=S.get("notify")!==null;if(!L)return;const W=Array.from(e.querySelectorAll(".hw-target-group-cb:checked")).map(Z=>Z.value),G=W.length>0?W:[a.id];let H=null;for(const Z of G){const te=await gi({groupId:Z,lessonId:oe,lessonIds:Y,title:L,type:F,questionCount:X,instructions:z,dueDate:M,refBody:V,notify:q});Z===a.id&&(H=te)}H&&(this.selectedAssignmentId=H.id),this.flash=G.length>1?`✓ Домашнее задание «${L}» опубликовано сразу для ${G.length} групп${q?" и отправлено ученикам в уведомления":""}!`:`✓ Домашнее задание «${L}» опубликовано${q?" и отправлено ученикам в уведомления":""}!`,await c()}),e.querySelectorAll("[data-pick-asg]").forEach(y=>{y.addEventListener("click",S=>{S.target.closest("[data-del-asg]")||(this.selectedAssignmentId=y.dataset.pickAsg||null,c())})}),e.querySelectorAll("[data-del-asg]").forEach(y=>{y.addEventListener("click",async S=>{S.stopPropagation();const L=y.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await vi(L),this.selectedAssignmentId===L&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await c())})}),e.querySelectorAll("[data-review-ws]").forEach(y=>{y.addEventListener("click",async()=>{const S=y.dataset.reviewWs||"",L=y.dataset.status||"checked",Y=e.querySelector(`#ws-comment-${S}`)?.value||"";await yi({submissionId:S,status:L,comment:Y}),this.flash=L==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await c()})}),e.querySelectorAll("[data-save-qcomment]").forEach(y=>{y.addEventListener("click",async()=>{const S=y.dataset.saveQcomment||"",L=e.querySelector(`#qz-comment-${S}`);await _i(S,L?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await c()})})}renderWrittenSubmissionsReview(e,t){return e.length?`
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
                         ${d.map(r=>r.name.toLowerCase().endsWith(".pdf")?`<a href="${s(r.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${s(r.name)}</a>`:`<a href="${s(r.url)}" target="_blank" rel="noopener" title="Открыть фото в полном размере">
                                    <img src="${s(r.url)}" alt="${s(r.name)}" style="width:96px;height:96px;object-fit:cover;border-radius:10px;border:1.5px solid var(--border)" />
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
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прошёл этот тест.</p>'}renderMessagesTab(e,t,a,d,n){const r=this.dmTargetStudent;e.innerHTML=`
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
                ${r?`<option value="student:${s(r.id)}" selected>Лично ученику: ${s(r.name)}</option>`:""}
                ${t.filter(o=>!o.archived_at).map(o=>`<option value="group:${o.id}">Группа: ${s(o.name)}</option>`).join("")}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${a.filter(o=>!r||o.student_id!==r.id).map(o=>`<option value="student:${o.student_id}">Лично: ${s(o.full_name||"Ученик")}</option>`).join("")}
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
              ${d.map(o=>`
                <div style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;margin-bottom:4px">
                    <span class="badge">${s(o.audience_label||o.audience)}</span>
                    <span class="small muted">${new Date(o.created_at).toLocaleString("ru-RU")}</span>
                  </div>
                  <b>${s(o.title)}</b>
                  ${o.body?`<div class="small muted" style="margin-top:4px;white-space:pre-wrap">${s(o.body)}</div>`:""}
                </div>
              `).join("")}
            </div>
          `}
        </section>
      </div>
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.target),p=String(c.get("audience_combo")||"all:"),[u,l]=p.split(":"),h=u||"all",m=l||null,f=String(c.get("title")||"").trim(),v=String(c.get("body")||"").trim();if(!f)return;const _=await zt({title:f,body:v,audience:h,audienceRef:m});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${f}» отправлено (получателей: ${_}).`,await n()})}async openFamilyChatModal(e){document.getElementById("ar-family-chat-modal")?.remove();const t=document.createElement("div");t.id="ar-family-chat-modal",t.className="settings-backdrop";let a=[],d=[],n="create",r=null,o=!0,c=!1,p=null,u=null,l="",h="";const m=new Set,f=()=>t.remove(),v=async()=>{const[b,E]=await Promise.all([$a(),xa()]);a=b,d=E},_=()=>{const b=r&&d.find(N=>N.room_id===r)||null,E=new Set(b?.member_ids||[]),k=h.trim().toLowerCase(),w=b?a.filter(N=>!E.has(N.user_id)):a,$=k?w.filter(N=>N.full_name.toLowerCase().includes(k)||N.group_name.toLowerCase().includes(k)):w,R=$.filter(N=>N.section==="male"),T=$.filter(N=>N.section==="female"),C=$.filter(N=>N.section!=="male"&&N.section!=="female"),P=(N,I)=>I.length?`
          <div class="small muted" style="font-weight:700;margin:10px 0 6px">${s(N)}</div>
          <div style="display:grid;gap:6px">
            ${I.map(y=>{const S=m.has(y.user_id);return`
                  <label style="display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:12px;border:1.5px solid ${S?"var(--brand)":"var(--border)"};background:var(--surface-alt);cursor:pointer">
                    <input type="checkbox" data-fam-uid="${y.user_id}" ${S?"checked":""} style="width:18px;height:18px;accent-color:var(--brand)" />
                    <div style="min-width:0;flex:1">
                      <div style="font-weight:700;font-size:14.5px">${s(y.full_name)}</div>
                      <div class="small muted">${s(y.group_name)}</div>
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
          ${u?`<div class="card" style="padding:10px 12px;margin-bottom:10px;border-color:var(--brand);background:var(--brand-soft);font-size:13.5px;font-weight:700">${s(u)}</div>`:""}

          ${n==="manage"&&!b?`<div style="max-height:340px;overflow-y:auto;display:grid;gap:10px">
                   ${o?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка…</p>':d.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Семейных чатов пока нет. Создайте первый во вкладке «+ Создать новый».</p>':d.map(N=>`
                               <div class="card" style="padding:12px 14px">
                                 <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                                   <strong style="font-size:15px">👨‍👩‍👧 ${s(N.title)}</strong>
                                   <button type="button" class="btn outline sm" data-fam-add-to="${N.room_id}">+ Добавить участника</button>
                                 </div>
                                 <div class="small muted">
                                   Участники (${N.member_names.length}): ${s(N.member_names.join(", ")||"—")}
                                 </div>
                               </div>
                             `).join("")}
                 </div>`:`
                ${b?`<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px;padding:8px 12px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border)">
                         <span class="small"><b>Добавление в:</b> ${s(b.title)}</span>
                         <button type="button" class="btn outline sm" id="fam-back-list">← Назад</button>
                       </div>`:`<div class="field" style="margin-bottom:10px">
                         <label class="small">Название семейного чата *</label>
                         <input type="text" id="fam-title-input" value="${s(l)}" maxlength="80" placeholder="Например: Семья Ахмадовых" style="font-size:16px" />
                       </div>`}

                <div class="field" style="margin-bottom:8px">
                  <input type="search" id="fam-search-input" value="${s(h)}" placeholder="🔍 Поиск ученика по имени или группе…" style="font-size:16px" />
                </div>

                <div style="max-height:240px;overflow-y:auto;padding-right:2px;margin-bottom:14px">
                  ${o?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка учеников…</p>':$.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Нет доступных учеников</p>':`${P("Мужские группы",R)}${P("Женские группы",T)}${P("Другие группы",C)}`}
                </div>

                <div class="row" style="justify-content:space-between;align-items:center;gap:10px">
                  <span class="small muted">Выбрано: <b>${m.size}</b></span>
                  <button type="button" class="btn" id="fam-create-submit" ${c?"disabled":""}>
                    ${c?"Сохранение…":b?"Добавить в семейный чат":"Создать семейный чат"}
                  </button>
                </div>
              `}
        </div>
      `,t.querySelector("#fam-modal-close")?.addEventListener("click",f),t.querySelector("#fam-tab-create")?.addEventListener("click",()=>{n="create",r=null,m.clear(),p=null,u=null,_()}),t.querySelector("#fam-tab-manage")?.addEventListener("click",()=>{n="manage",r=null,m.clear(),p=null,u=null,_()}),t.querySelector("#fam-back-list")?.addEventListener("click",()=>{r=null,m.clear(),h="",p=null,_()}),t.querySelectorAll("[data-fam-add-to]").forEach(N=>{N.addEventListener("click",()=>{r=N.dataset.famAddTo||null,m.clear(),h="",p=null,u=null,_()})}),t.querySelector("#fam-title-input")?.addEventListener("input",N=>{l=N.target.value}),t.querySelector("#fam-search-input")?.addEventListener("input",N=>{h=N.target.value,_();const I=t.querySelector("#fam-search-input");I&&(I.focus(),I.setSelectionRange(h.length,h.length))}),t.querySelectorAll("[data-fam-uid]").forEach(N=>{N.addEventListener("change",()=>{const I=N.dataset.famUid;I&&(N.checked?m.add(I):m.delete(I),_())})}),t.querySelector("#fam-create-submit")?.addEventListener("click",async()=>{if(b){if(m.size<1){p="Выберите хотя бы 1 ученика для добавления",_();return}c=!0,p=null,_();try{const I=await ka(b.room_id,[...m]);await v(),r=null,m.clear(),h="",c=!1,u=`✓ В чат «${b.title}» добавлено участников: ${I}`,_()}catch(I){c=!1,p=I.message,_()}return}const N=l.trim();if(N.length<2){p="Введите название чата (минимум 2 символа)",_();return}if(m.size<2){p="Выберите минимум 2 членов семьи",_();return}c=!0,p=null,_();try{await Sa(N,[...m]),f(),this.flash=`✓ Приватный семейный чат «${N}» создан (участников: ${m.size}). Он уже появился в их чатах.`,await e()}catch(I){c=!1,p=I.message,_()}})};t.addEventListener("click",b=>{b.target===t&&f()}),document.body.appendChild(t),_();try{await v()}catch(b){p=b.message}finally{o=!1,_()}}}const zn=new Hi,Pn=new kn,jn=new dn,Os=new On,Pe=new $n;let rt=null;function Qt(i){const e=document.getElementById("chat-open-btn");e&&(e.innerHTML=`<span class="chat-pill-label">Чат</span>${i>0?`<span class="bell-badge">${i>99?"99+":i}</span>`:""}`)}let ot=null;function Ze(){Ca(),rt&&(rt(),rt=null),ot&&(ot(),ot=null)}function Fn(){if(Ze(),!g.userId)return;const i=g.profile?.hide_online_status;Ma(g.userId,i),ot=Ra(g.userId),rt=Na(async()=>{if(!g.userId)return;const e=await Ws();g.unreadChat=e,Qt(e)},g.userId)}const zs=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function pa(i){switch(i.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function ht(i){if(window.location.hash.includes("type=recovery"))return;const e=i==="home"?"":`#${i}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const Ps=pa(window.location.hash),g={loading:!0,tab:zs?"profile":Ps.tab,practiceSubTab:Ps.practiceSub??"words",overview:null,progression:null,focusExamId:null,autoStartPlacement:!1,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,unreadChat:0,authMode:"signin",passwordRecoveryMode:zs,flash:null},Fe={ru:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Всё в порядке, интернет есть",offlineMsg:"Работает в офлайн-режиме"},tt:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Барысы да тәртиптә, интернет бар",offlineMsg:"Офлайн-режимда эшли"},uz:{online:"Onlayn",offline:"Oflayn",onlineMsg:"Hammasi joyida, internet bor",offlineMsg:"Oflayn rejimda ishlayapti"},"uz-Cyrl":{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳаммаси жойида, интернет бор",offlineMsg:"Офлайн режимда ишлаяпти"},tg:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳамааш хуб, интернет ҳаст",offlineMsg:"Дар режими офлайн кор мекунад"}};let dt=null,ct=null;function Mt(){dt!==null&&(window.clearTimeout(dt),dt=null),ct&&(ct(),ct=null),document.getElementById("ar-net-toast")?.remove()}function Bn(i){Mt();const e=Fe[j.prefs.lang]||Fe.ru,t=document.createElement("div");t.id="ar-net-toast",t.className=`ar-net-toast ${i?"online":"offline"}`,t.setAttribute("role","status"),t.innerHTML=`<span class="topbar-net-dot" aria-hidden="true"></span><span>${s(i?e.onlineMsg:e.offlineMsg)}</span>`,document.body.appendChild(t);const a=d=>{d.target?.closest("#ar-net-status-btn")||Mt()};window.setTimeout(()=>{document.addEventListener("pointerdown",a,{capture:!0,passive:!0}),ct=()=>{document.removeEventListener("pointerdown",a,{capture:!0})}},40),dt=window.setTimeout(()=>{Mt()},3e3)}function Dn(i,e){const t=document.getElementById("ar-net-status-btn");if(!t)return;const a=Fe[j.prefs.lang]||Fe.ru;t.classList.toggle("online",i),t.classList.toggle("offline",!i),t.classList.toggle("syncing",e);const d=t.querySelector(".topbar-net-label");d&&(d.textContent=i?a.online:a.offline),t.setAttribute("aria-label",i?a.onlineMsg:a.offlineMsg)}function Hn(i,e){return i==="admin"?A(e,"role_admin"):i==="teacher"?A(e,"role_teacher"):A(e,"role_student")}function J(i,e){K.stop(),g.tab==="live"&&i!=="live"&&Pe.unmount(),e?.practiceSub&&(g.practiceSubTab=e.practiceSub),(e?.resetModule||i==="study"&&g.tab==="study")&&(g.activeModuleId=null),g.activeLesson=null,g.activeSkill=null,g.tab=i,ht(i),ee(),window.scrollTo(0,0)}async function ze(){if(g.userId){const{data:i}=await x.from("profiles").select("*").eq("id",g.userId).maybeSingle();i&&(g.profile=i)}g.progression=await Xe(g.overview,g.userId,g.profile)}function ft(){j.openModal({userId:g.userId,userEmail:g.userEmail,profile:g.profile,onProfileNameUpdated:i=>{g.profile&&(g.profile.full_name=i),ee()},onLanguageChanged:async i=>{if(g.profile&&(g.profile.lang=i),g.overview=await Ut(i),g.progression=await Xe(g.overview,g.userId,g.profile),g.activeLesson){const e=g.overview.lessons.find(t=>t.id===g.activeLesson.lesson.id)??g.activeLesson.lesson;g.activeLesson=await Wt(e,!0,i)}ee()},onSignOut:async()=>{g.userId&&await Promise.all([Gs(g.userId),Vs()]).catch(()=>{}),await x.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,pt(),Ze(),g.flash=A(j.prefs.lang,"auth_signed_out"),ee()},onAccountDeleted:async()=>{g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,pt(),Ze(),g.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",J("home")}})}const yt="arabic_room_pending_invite_v1";function Wn(){try{const i=new URLSearchParams(window.location.search),e=(i.get("invite")||"").trim().toUpperCase();if(e&&e.length>=4){localStorage.setItem(yt,e),i.delete("invite");const t=i.toString();history.replaceState(null,"",`${window.location.pathname}${t?`?${t}`:""}${window.location.hash}`)}}catch{}}function ma(){try{return(localStorage.getItem(yt)||"").trim().toUpperCase()}catch{return""}}function js(){try{localStorage.removeItem(yt)}catch{}}let ke=0,Qe=null;function Fs(i){if(!g.userId||!g.overview){Qe=i;return}if(Qe=null,i.lessonId){const e=g.overview.lessons.find(t=>t.id===i.lessonId);e?gt(e,"study"):J("study");return}if(i.examId){g.focusExamId=i.examId,J("exams");return}switch(i.target){case"chat":g.userId&&Us({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,initialRoomId:i.roomId,onUnreadChanged:e=>{g.unreadChat=e,Qt(e)}});return;case"live":J("live");return;case"exams":J("exams");return;case"study":J("study");return;case"practice":J("practice");return;case"homework":case"profile":J("profile");return;case"notifications":default:g.userId&&ua({studentId:g.userId,onUnreadChanged:e=>{g.unreadNotifications=e,ee()},onOpenHomework:()=>J("profile"),onOpenLive:()=>J("live")});return}}async function Ce(){const i=++ke;Wn(),La({onOAuthCompleted:()=>{g.flash=null,Ce()},onPasswordRecovery:()=>{g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",ee()},onInviteCodeReceived:e=>{try{localStorage.setItem(yt,e)}catch{}Ce()},onPushTapped:e=>{Fs(e)},onBackButton:()=>{if(Oa())return!0;const e=document.getElementById("ar-notif-backdrop");if(e)return e.remove(),!0;if(document.getElementById("arabic-room-settings-overlay"))return j.closeModal(),!0;const t=document.querySelector(".settings-backdrop, .modal-backdrop, .srs-modal-backdrop");return t?(t.remove(),!0):g.activeLesson?(K.stop(),g.activeLesson=null,g.tab=g.activeLessonReturnTab,ht(g.tab),ee(),!0):g.activeSkill?(K.stop(),g.activeSkill=null,g.skillExercises=[],ee(),!0):g.tab!=="home"?(g.tab="home",ht("home"),ee(),!0):!1}}),j.init(),Ea(()=>{g.overview&&g.userId&&Xe(g.overview,g.userId,g.profile).then(e=>{g.progression=e,ee()})}),qa(({online:e,syncing:t})=>{Dn(e,t)}),g.loading=!0,ee();try{const{data:e}=await x.auth.getSession(),t=e.session?.user??null;if(g.userId=t?.id??null,g.userEmail=t?.email??null,t&&g.flash===A(j.prefs.lang,"auth_signed_out")&&(g.flash=null),!t){g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,pt(),Ze();const c=new URLSearchParams(window.location.search),p=c.get("error_description")||c.get("error");p&&(g.flash=`Ошибка входа через Google: ${p}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}let a=null;if(ie())try{const c=await x.from("profiles").select("*").eq("id",t.id).maybeSingle();if(i!==ke)return;a=c.data??null,a&&Aa(t.id,a)}catch{a=await rs(t.id)}else a=await rs(t.id);if(i!==ke)return;g.profile=a;try{const c=localStorage.getItem("arabic_room_preauth_lang");if(c&&Hs.some(p=>p.code===c)&&(j.prefs.lang=c,g.profile))if(g.profile.lang!==c){g.profile.lang=c;const{error:p}=await x.from("profiles").update({lang:c}).eq("id",t.id);p||localStorage.removeItem("arabic_room_preauth_lang")}else localStorage.removeItem("arabic_room_preauth_lang")}catch{}if(i!==ke)return;j.syncFromProfile(g.profile);const d=j.prefs.lang,[n,r,o]=await Promise.all([Ut(d),ie()?x.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",t.id).is("read_at",null).then(c=>c.count??0,()=>0):Promise.resolve(0),ie()?Ws().catch(()=>0):Promise.resolve(0)]);if(i!==ke||(g.overview=n,g.progression=await Xe(n,g.userId,g.profile),i!==ke))return;g.unreadNotifications=r,g.unreadChat=o,ie()&&(Fn(),Ia(t.id))}catch(e){if(i!==ke)return;g.flash=`Ошибка загрузки данных: ${e.message}`}finally{if(i===ke&&(g.loading=!1,ee(),Qe&&g.userId&&g.overview)){const e=Qe;Qe=null,Fs(e)}}}async function gt(i,e){if(g.progression&&!g.progression.bypassLocks){const t=g.progression.lessons.get(i.id);if(t&&!t.unlocked){g.flash=t.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",ee();return}}if(mn(i.id),g.activeLessonReturnTab=e??(g.tab==="home"?"home":"study"),g.overview){const t=g.overview.chapters.find(a=>a.id===i.chapter_id);if(t){g.activeModuleId=t.module_id;const a=g.overview.modules.find(d=>d.id===t.module_id);a&&(g.selectedLevelId=a.level_id)}}g.loading=!0,ee();try{g.activeLesson=await Wt(i,!1,j.prefs.lang)}catch(t){g.flash=`Не удалось открыть урок: ${t.message}`}finally{g.loading=!1,ee(),window.scrollTo(0,0)}}async function Un(i){g.loading=!0,ee();try{const e=(g.overview?.lessons??[]).map(u=>u.id),t=g.progression&&!g.progression.bypassLocks?e.filter(u=>g.progression.unlockedLessonIds.has(u)):e;let a=x.from("exercises").select("*").eq("skill",i).eq("status","published").eq("is_exam_pool",!1);t.length>0&&(a=a.in("lesson_id",t));const{data:d,error:n}=await a.order("sort").limit(48);if(n)throw n;const r=[...d??[]];for(let u=r.length-1;u>0;u--){const l=Math.floor(Math.random()*(u+1));[r[u],r[l]]=[r[l],r[u]]}const o=r.slice(0,12),c=j.prefs.lang;let p=o;if(c!=="ru"&&o.length>0){const{data:u}=await x.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",c).eq("status","published").in("entity_id",o.map(l=>String(l.id)));if(u?.length){const l=new Map;for(const h of u)h.text&&l.set(`${h.entity_id}:${h.field}`,h.text);p=o.map(h=>({...h,prompt_ru:l.get(`${h.id}:prompt_ru`)??l.get(`${h.id}:text`)??h.prompt_ru,explanation:l.get(`${h.id}:explanation`)??h.explanation,payload:Ds(h.payload,l.get(`${h.id}:payload_json`))}))}}p.length===0?(g.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",g.activeSkill=null,g.skillExercises=[]):(g.flash=null,g.activeSkill=i,g.skillExercises=p)}catch(e){g.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{g.loading=!1,ee()}}function ee(){const i=document.getElementById("app");if(!i)return;const e=g.profile,t=j.prefs.lang,a=e?.role==="teacher"||e?.role==="admin",d=e?.role==="admin",n=a||e?.study_mode==="group",r=!g.userId||g.passwordRecoveryMode,o=!!(g.profile?.onboarding_completed_at||g.profile?.study_mode==="group"||(g.profile?.xp??0)>0),c=!!(!r&&g.profile&&g.profile.role==="student"&&(!o||ma())),p=r||c,u=g.tab==="teacher"||g.tab==="admin"?"profile":g.tab;i.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        ${p?"":(()=>{const f=ie(),v=Fe[t]||Fe.ru;return`<button
                  type="button"
                  class="topbar-net-pill ${f?"online":"offline"}"
                  id="ar-net-status-btn"
                  aria-label="${s(f?v.onlineMsg:v.offlineMsg)}"
                >
                  <span class="topbar-net-dot" aria-hidden="true"></span>
                  <span class="topbar-net-label">${s(f?v.online:v.offline)}</span>
                </button>`})()}

        ${p||!n?"":`<button
                 type="button"
                 class="topbar-live-pill ${g.tab==="live"?"active":""}"
                 data-goto-tab="live"
                 title="${s(a?A(t,"nav_live_teacher"):A(t,"nav_live_student"))}"
               >
                 ${Ji}
                 <span>${s(a?A(t,"nav_live_teacher"):A(t,"nav_live_student"))}</span>
               </button>`}

        ${g.userEmail&&!p?`<span class="topbar-user-meta small muted">${s(e?.full_name||g.userEmail)} · <b>${s(Hn(e?.role,t))}</b></span>`:""}

        ${g.userId&&!p&&n?`<button type="button" class="bell-btn" id="chat-open-btn" title="Чат" aria-label="Чат">
                 <span class="chat-pill-label">Чат</span>
                 ${g.unreadChat>0?`<span class="bell-badge">${g.unreadChat>99?"99+":g.unreadChat}</span>`:""}
               </button>
               <button type="button" class="bell-btn" id="notif-bell-btn" title="${s(A(t,"notifications"))}" aria-label="${s(A(t,"notifications"))}">
                 ${Ns}
                 ${g.unreadNotifications>0?`<span class="bell-badge">${g.unreadNotifications>99?"99+":g.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${s(A(t,"settings"))}" aria-label="${s(A(t,"settings"))}">
          ${Ta}
        </button>
      </div>

      ${g.activeLesson||p?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${g.tab==="home"?"active":""}" data-goto-tab="home">
            ${ws}<span>${s(A(t,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="study"?"active":""}" data-goto-tab="study">
            ${$s}<span>${s(A(t,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${xs}<span>${s(A(t,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${ks}<span>${s(A(t,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${Ss}<span>${s(A(t,"nav_profile"))}</span>
          </button>
          ${a?`<button type="button" class="nav-tab ${g.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${ra}<span>${s(A(t,"nav_teacher"))}</span>
                 </button>`:""}
          ${d?`<button type="button" class="nav-tab ${g.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${oa}<span>${s(A(t,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${g.activeLesson?"container-lesson":""} ${p?"container-auth-gate":""}" id="main-slot"></main>

    ${g.activeLesson||p?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${u==="home"?"active":""}" data-goto-tab="home">
          ${ws}
          <span>${s(A(t,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${u==="study"?"active":""}" data-goto-tab="study">
          ${$s}
          <span>${s(A(t,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${u==="practice"?"active":""}" data-goto-tab="practice">
          ${xs}
          <span>${s(A(t,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${u==="exams"?"active":""}" data-goto-tab="exams">
          ${ks}
          <span>${s(A(t,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${u==="profile"?"active":""}" data-goto-tab="profile">
          ${Ss}
          <span>${s(A(t,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,i.querySelector("#brand-home")?.addEventListener("click",()=>{J("home",{resetModule:!0})}),i.querySelector("#ar-net-status-btn")?.addEventListener("click",f=>{f.stopPropagation(),Bn(ie())}),i.querySelector("#chat-open-btn")?.addEventListener("click",()=>{g.userId&&Us({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,onUnreadChanged:f=>{g.unreadChat=f,Qt(f)}})}),i.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{g.userId&&ua({studentId:g.userId,onUnreadChanged:f=>{g.unreadNotifications=f;const v=document.getElementById("notif-bell-btn");v&&(v.innerHTML=`${Ns}${f>0?`<span class="bell-badge">${f>99?"99+":f}</span>`:""}`)},onOpenHomework:()=>{J("profile")},onOpenLive:()=>{J("live")}})}),i.querySelector("#settings-btn")?.addEventListener("click",ft),i.querySelectorAll("[data-goto-tab]").forEach(f=>{f.addEventListener("click",()=>{const v=f.dataset.gotoTab||"home";J(v)})});const l=i.querySelector("#main-slot");if(!l)return;if(g.loading){l.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(A(t,"loading"))}</p></div>`;return}if(r){ut(l);return}if(c){Gn(l);return}if(g.activeLesson&&g.overview){const f=g.activeLesson;new Tn().mount(l,{bundle:f,characters:g.overview.characters,studentId:g.userId,initialHarakat:g.profile?.harakat_mode||"full",practicedWordIds:g.progression?.practicedWordIds,onPracticeLessonWords:()=>{const v=f.words.map(_=>_.id);vs({title:`Слова урока: ${f.lesson.title}`,targetWordIds:v,fallbackAllWordIds:[...g.progression?.unlockedWordIds??v],harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await ze(),ee()}})},onBack:()=>{g.activeLesson=null,g.tab=g.activeLessonReturnTab,ht(g.tab),ee()},onProgressUpdated:async()=>{await ze()}});return}const h=(f,v,_)=>{vs({title:`Слова главы: ${f}`,targetWordIds:v,fallbackAllWordIds:_,harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await ze(),ee()}})},m=f=>{g.focusExamId=f,J("exams")};if(g.tab==="home")fn(l,{userId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onOpenLesson:f=>gt(f,"home"),onOpenModuleInStudy:(f,v)=>{g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(v)?.unlocked===!1||(g.selectedLevelId=f,g.activeModuleId=v,J("study"))},onOpenStudyAll:()=>J("study",{resetModule:!0}),onOpenDailyNorm:()=>J("practice",{practiceSub:"words"}),onOpenPlacement:()=>{g.autoStartPlacement=!0,J("exams")},onOpenExams:()=>J("exams"),onOpenExamId:m,onPracticeChapterWords:h,onOpenLive:()=>J("live"),onOpenTeacher:()=>J("teacher"),onOpenAdmin:()=>J("admin")});else if(g.tab==="study")Rn(l,{overview:g.overview,profile:g.profile,progression:g.progression,selectedLevelId:g.selectedLevelId,activeModuleId:g.activeModuleId,flash:g.flash,onSelectLevel:f=>{g.selectedLevelId=f,g.activeModuleId=null,ee()},onSelectModule:f=>{f!==null&&g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(f)?.unlocked===!1||(g.activeModuleId=f,ee())},onOpenLesson:f=>gt(f,"study"),onPracticeChapterWords:h,onOpenExam:m});else if(g.tab==="practice"){const f=!!(g.progression&&!g.progression.bypassLocks);xn(l,{subTab:g.practiceSubTab,activeSkill:g.activeSkill,skillExercises:g.skillExercises,studentId:g.userId,profile:g.profile,harakatMode:g.profile?.harakat_mode||"full",unlockedWordIds:f?g.progression.unlockedWordIds:null,unlockedLessonsCount:f?g.progression.unlockedLessonIds.size:void 0,totalLessonsCount:g.overview?.lessons.length,wordsSrsView:Pn,onChangeSubTab:v=>{g.practiceSubTab=v,g.activeSkill=null,ee()},onStartSkill:v=>Un(v),onClearActiveSkill:()=>{g.activeSkill=null,ee()},onRequireSignIn:()=>J("profile"),onProfileUpdated:async()=>{await ze()}})}else if(g.tab==="exams")jn.mount(l,{studentId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,focusExamId:g.focusExamId,onClearFocusExam:()=>{g.focusExamId=null},autoStartPlacement:g.autoStartPlacement,onClearAutoStartPlacement:()=>{g.autoStartPlacement=!1},harakatMode:g.profile?.harakat_mode||"full",onRequireSignIn:()=>J("profile"),onProfileUpdated:async()=>{await ze()},onPlacementApplied:(f,v)=>{f&&(g.selectedLevelId=f,g.activeModuleId=null),g.flash=`${A(j.prefs.lang,"ex_diag_applied")}: ${v}!`,J("study")}});else if(g.tab==="live"){if(!n){l.innerHTML=`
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
      `,l.querySelector("#solo-live-goto-profile")?.addEventListener("click",()=>J("profile")),l.querySelector("#solo-live-goto-home")?.addEventListener("click",()=>J("home"));return}Pe.mount(l,{userId:g.userId,profile:g.profile,onRequireSignIn:()=>{Pe.unmount(),J("profile")},onOpenJoinGroup:()=>{Pe.unmount(),J("profile")},onOpenAudienceSettings:()=>{Pe.unmount(),Os.selectSubTab("live_audience"),J("teacher")}})}else g.tab==="teacher"?g.userId?a?Os.mount(l,{userId:g.userId,profile:g.profile,overview:g.overview,onOpenLiveClassroom:()=>J("live"),onOpenCourses:()=>J("study",{resetModule:!0}),onOpenExams:()=>J("exams")}):ha(l,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):ut(l):g.tab==="admin"?Vn(l):ut(l)}function ha(i,e){i.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${s(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,i.querySelector("#denied-go-home")?.addEventListener("click",()=>J("home"))}function Gn(i){const e=j.prefs.lang,t=ma();i.innerHTML=`
    ${g.flash?`<div class="card" style="margin:0 auto 16px;max-width:720px;border-color:var(--brand)">${s(g.flash)}</div>`:""}
    <div class="onboarding-wrap">
      <div class="auth-gate-hero">
        <div class="auth-gate-emblem">ض</div>
        <h1 class="auth-gate-title">${s(A(e,"ob_title"))}</h1>
        <p class="auth-gate-subtitle">${s(A(e,"ob_subtitle"))}</p>
      </div>

      ${t?`<div class="card" style="border-color:var(--brand);text-align:center;padding:12px 16px">
               <b>${s(A(e,"ob_invite_detected"))}</b>
             </div>`:""}

      <div class="onboarding-grid">
        <section class="card onboarding-card ${t?"":"onboarding-card-featured"}">
          <div class="onboarding-icon">🧭</div>
          <h3 style="margin:0 0 8px">${s(A(e,"ob_solo_title"))}</h3>
          <p class="small muted" style="margin:0 0 18px;flex:1">${s(A(e,"ob_solo_desc"))}</p>
          <button type="button" class="btn ${t?"outline":""}" id="ob-choose-solo" style="width:100%">
            ${s(A(e,"ob_solo_cta"))}
          </button>
        </section>

        <section class="card onboarding-card ${t?"onboarding-card-featured":""}">
          <div class="onboarding-icon">🎓</div>
          <h3 style="margin:0 0 8px">${s(A(e,"ob_group_title"))}</h3>
          <p class="small muted" style="margin:0 0 14px;flex:1">${s(A(e,"ob_group_desc"))}</p>
          <form id="ob-group-form" style="display:flex;flex-direction:column;gap:10px">
            <input
              name="invite_code"
              value="${s(t)}"
              maxlength="12"
              required
              autocomplete="off"
              style="text-transform:uppercase;letter-spacing:2px;font-weight:700;text-align:center"
              placeholder="${s(A(e,"ob_code_placeholder"))}"
            />
            <button type="submit" class="btn ${t?"":"outline"}" style="width:100%">
              ${s(A(e,"ob_code_submit"))}
            </button>
          </form>
        </section>
      </div>

      <p class="small muted" style="text-align:center;margin:0">${s(A(e,"ob_footer_note"))}</p>
    </div>
  `,i.querySelector("#ob-choose-solo")?.addEventListener("click",async a=>{const d=a.currentTarget;d.disabled=!0,js();const n=new Date().toISOString();if(g.userId){const{error:r}=await x.rpc("complete_onboarding",{p_mode:"solo"});if(r){d.disabled=!1,g.flash=`Не удалось сохранить выбор: ${r.message}`,ee();return}g.profile&&(g.profile.study_mode="solo",g.profile.onboarding_completed_at=n)}g.flash=null,J("home")}),i.querySelector("#ob-group-form")?.addEventListener("submit",async a=>{a.preventDefault();const d=a.currentTarget,n=d.querySelector('button[type="submit"]'),r=new FormData(d),o=String(r.get("invite_code")||"").trim().toUpperCase();if(!o)return;n&&(n.disabled=!0);const{error:c}=await x.rpc("join_group",{p_code:o});if(c){n&&(n.disabled=!1),g.flash=`Не удалось присоединиться к группе: ${c.message}`,ee();return}js();const p=new Date().toISOString();g.userId&&(await x.rpc("complete_onboarding",{p_mode:"group"}),g.profile&&(g.profile.study_mode="group",g.profile.onboarding_completed_at=p)),g.flash="✓ Вы успешно присоединились к учебной группе преподавателя!",J("home")})}function ut(i){if(g.passwordRecoveryMode){i.innerHTML=`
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
    `,i.querySelector("#cancel-recovery")?.addEventListener("click",()=>{g.passwordRecoveryMode=!1,g.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),ee()});return}if(!g.userEmail||!g.userId){const e=g.authMode==="signup",t=g.authMode==="forgot",a=j.prefs.lang;i.innerHTML=`
      ${g.flash?`<div class="auth-flash">${s(g.flash)}</div>`:""}
      <div class="auth-gate-wrap">
        <div class="auth-gate-left">
          <div class="auth-gate-hero">
            <div class="auth-gate-emblem">ض</div>
            <h1 class="auth-gate-title">Arabic Room</h1>
            <p class="auth-gate-subtitle">${s(A(a,"auth_subtitle"))}</p>
          </div>

          <div class="auth-lang-box">
            <div class="auth-lang-label">${s(A(a,"auth_choose_lang"))}</div>
            <div class="auth-lang-bar" role="group" aria-label="${s(A(a,"auth_choose_lang"))}">
              ${Hs.map(d=>`<button type="button" class="auth-lang-pill ${a===d.code?"active":""}" data-auth-lang="${d.code}">${s(d.native)}</button>`).join("")}
            </div>
          </div>
        </div>

        <section class="card auth-gate-card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">
              ${t?s(A(a,"auth_title_forgot")):e?s(A(a,"auth_title_signup")):s(A(a,"auth_title_signin"))}
            </h3>
            ${t?`<button class="btn outline sm" type="button" id="back-to-signin">${s(A(a,"auth_back_signin"))}</button>`:`<button class="btn outline sm" type="button" id="toggle-auth">
                     ${e?s(A(a,"auth_toggle_signin")):s(A(a,"auth_toggle_signup"))}
                   </button>`}
          </div>
          <p class="small muted" style="margin:0 0 14px">
            ${t?s(A(a,"auth_desc_forgot")):s(A(a,"auth_desc_signin"))}
          </p>
          ${t?"":`<button class="btn-google" type="button" id="google-auth-btn">
                   <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                     <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                     <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                     <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                     <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                   </svg>
                   <span>${s(A(a,"auth_btn_google"))}</span>
                 </button>
                 ${We()==="ios"?`<button class="btn-apple" type="button" id="apple-auth-btn" style="margin-top:8px">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                          </svg>
                          <span>Sign in with Apple</span>
                        </button>`:""}
                 <div class="auth-divider"><span>${s(A(a,"auth_or_email"))}</span></div>`}
          <form id="auth-form">
            ${e?`<div class="field"><label class="small">${s(A(a,"auth_label_name"))}</label><input name="full_name" required minlength="2" placeholder="Ясир Ахмадов" /></div>`:""}
            <div class="field"><label class="small">${s(A(a,"auth_label_email"))}</label><input name="email" type="email" required placeholder="name@example.com" /></div>
            ${t?"":`<div class="field"><label class="small">${s(A(a,"auth_label_pass"))}</label><input name="password" type="password" required minlength="6" placeholder="••••••••" /></div>`}
            <button class="btn" type="submit" style="width:100%">
              ${t?s(A(a,"auth_btn_forgot")):e?s(A(a,"auth_btn_signup")):s(A(a,"auth_btn_signin"))}
            </button>
            ${!e&&!t?`<div class="row" style="justify-content:space-between;margin-top:12px">
                     <button type="button" class="btn outline sm" id="goto-forgot">${s(A(a,"auth_forgot_link"))}</button>
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${s(A(a,"auth_privacy"))}</a>
                   </div>`:`<div style="text-align:center;margin-top:12px">
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${s(A(a,"auth_privacy"))}</a>
                   </div>`}
          </form>
        </section>
      </div>
    `,i.querySelectorAll("[data-auth-lang]").forEach(d=>{d.addEventListener("click",()=>{const n=d.dataset.authLang;if(n){j.prefs.lang=n;try{localStorage.setItem("arabic_room_prefs_v1",JSON.stringify(j.prefs)),localStorage.setItem("arabic_room_preauth_lang",n)}catch{}document.documentElement.lang=n,ee()}})}),i.querySelector("#google-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",j.prefs.lang)}catch{}const{error:r}=await os("google");r&&(n.disabled=!1,g.flash=`Не удалось войти через Google: ${r}`,ee())}),i.querySelector("#apple-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",j.prefs.lang)}catch{}const{error:r}=await os("apple");r&&(n.disabled=!1,g.flash=`Не удалось войти через Apple: ${r}`,ee())}),i.querySelector("#toggle-auth")?.addEventListener("click",()=>{g.authMode=g.authMode==="signin"?"signup":"signin",g.flash=null,ee()}),i.querySelector("#goto-forgot")?.addEventListener("click",()=>{g.authMode="forgot",g.flash=null,ee()}),i.querySelector("#back-to-signin")?.addEventListener("click",()=>{g.authMode="signin",g.flash=null,ee()}),i.querySelector("#guest-open-settings")?.addEventListener("click",ft),i.querySelector("#guest-open-live")?.addEventListener("click",()=>J("live"));return}i.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',En(i,{userId:g.userId,userEmail:g.userEmail,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onSignOut:async()=>{g.userId&&await Promise.all([Gs(g.userId),Vs()]).catch(()=>{}),await x.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,pt(),Ze(),g.flash=A(j.prefs.lang,"auth_signed_out"),ee()},onOpenSettings:ft,onOpenLive:()=>J("live"),onOpenTeacher:()=>J("teacher"),onOpenAdmin:()=>J("admin"),onOpenTab:e=>{g.flash=null,J(e)},onOpenLesson:e=>{g.flash=null,gt(e,"profile")},onProfileRefresh:async()=>{await ze()}})}function Vn(i){if(g.profile?.role==="admin"){zn.mount(i,{profile:g.profile,onCurriculumChanged:async()=>{g.overview=await Ut(j.prefs.lang),g.progression=await Xe(g.overview,g.userId,g.profile)},onOpenExamsManager:()=>J("exams"),onOpenLiveConfig:()=>J("live"),onOpenPlatformSettings:ft});return}if(!g.userId){ut(i);return}ha(i,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async i=>{const e=i.target;if(e.id==="auth-form"){i.preventDefault();const t=new FormData(e),a=String(t.get("email")||"").trim(),d=String(t.get("password")||""),n=String(t.get("full_name")||"").trim();if(g.authMode==="forgot"){const r=ds(),{error:o}=await x.auth.resetPasswordForEmail(a,{redirectTo:r});g.flash=o?`Не удалось отправить письмо: ${o.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",g.authMode="signin",ee();return}if(g.authMode==="signup"){const{error:r}=await x.auth.signUp({email:a,password:d,options:{emailRedirectTo:ds(),data:{full_name:n,lang:j.prefs.lang}}});g.flash=r?`Ошибка регистрации: ${r.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:r}=await x.auth.signInWithPassword({email:a,password:d});g.flash=r?`Ошибка входа: ${r.message}`:null}await Ce()}else if(e.id==="new-password-form"){i.preventDefault();const t=new FormData(e),a=String(t.get("new_password")||""),d=String(t.get("confirm_password")||"");if(a.length<6){g.flash="Пароль должен содержать не менее 6 символов.",ee();return}if(a!==d){g.flash="Введённые пароли не совпадают.",ee();return}const{error:n}=await x.auth.updateUser({password:a});if(n){g.flash=`Ошибка обновления пароля: ${n.message}`,ee();return}g.passwordRecoveryMode=!1,g.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await Ce()}else if(e.id==="join-group-form"){i.preventDefault();const t=new FormData(e),a=String(t.get("code")||"").trim();if(!a)return;const{error:d}=await x.rpc("join_group",{p_code:a});g.flash=d?`Ошибка: ${d.message}`:"Вы успешно присоединились к учебной группе!",await Ce()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const i=pa(window.location.hash);i.practiceSub&&(g.practiceSubTab=i.practiceSub),g.tab!==i.tab&&(g.tab==="live"&&i.tab!=="live"&&Pe.unmount(),g.activeLesson=null,g.activeSkill=null,g.tab=i.tab,ee())});x.auth.onAuthStateChange((i,e)=>{if(i==="PASSWORD_RECOVERY"){g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",ee();return}i==="SIGNED_IN"&&e?.user&&(g.flash=null,window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),g.userId!==e.user.id&&Ce())});Ce();
