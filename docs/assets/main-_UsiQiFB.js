import{f as ya,g as We,h as _a,p as is,i as ns,j as ie,k as Lt,l as Bs,s as x,m as _e,a as F,n as we,q as De,r as tt,e as s,t as A,I as re,v as bt,w as Wt,x as Ut,y as yt,z as Ds,A as wa,B as ls,C as rs,D as $a,E as xa,F as ka,G as Sa,H as La,J as Ea,K as qa,L as Aa,c as mt,M as Ia,N as os,O as Hs,P as Vt,Q as Ws,R as Ta,S as Ma,o as Us,T as Ca,U as Ra,b as za,V as Na,u as Vs,d as Gs,W as ds,X as Oa,Y as cs}from"./ChatOverlay-DHo953J6.js";const Pa=1200,ja=12e3,Fa=15e5,us="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";function Et(i){const e=new Uint8Array(i),t=32768;let a="";for(let d=0;d<e.length;d+=t){const n=e.subarray(d,Math.min(d+t,e.length));a+=String.fromCharCode.apply(null,Array.from(n))}return btoa(a)}class Ba{sharedAudio=null;sharedAudioUnlocked=!1;currentSource=null;audioCtx=null;activeCleanup=null;stopTimer=null;sequenceToken=0;lifecycleBound=!1;studioRate=1;fallbackTtsRate=.9;constructor(){this.bindLifecycleListeners()}bindLifecycleListeners(){if(this.lifecycleBound||typeof document>"u")return;this.lifecycleBound=!0;const e=()=>{if(document.visibilityState==="hidden")return;const t=this.audioCtx;t&&(t.state==="suspended"||t.state==="interrupted")&&t.resume().catch(()=>{})};document.addEventListener("visibilitychange",e),window.addEventListener("pageshow",e)}getSharedAudio(){if(typeof Audio>"u")return null;if(!this.sharedAudio){const e=new Audio;e.preload="auto",e.setAttribute?.("playsinline","true"),this.sharedAudio=e}return this.sharedAudio}unlockSharedAudioSync(){if(this.sharedAudioUnlocked)return;const e=this.getSharedAudio();if(e){this.sharedAudioUnlocked=!0;try{e.src=us;const t=e.play();t&&typeof t.then=="function"&&t.then(()=>{e.src===us&&e.pause()}).catch(()=>{this.sharedAudioUnlocked=!1})}catch{this.sharedAudioUnlocked=!1}}}createFreshAudioContext(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;if(this.audioCtx&&this.audioCtx.state!=="closed"){const t=this.audioCtx;this.audioCtx=null,t.close().catch(()=>{})}return this.audioCtx=new e,this.audioCtx}catch{return this.audioCtx=null,null}}ensureAudioContextSync(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;(!this.audioCtx||this.audioCtx.state==="closed")&&(this.audioCtx=new e);const t=this.audioCtx.state;return(t==="suspended"||t==="interrupted")&&this.audioCtx.resume().catch(()=>{}),this.audioCtx}catch{return null}}async resumeWithTimeout(e){const t=e.state;if(t==="running")return!0;if(t==="closed")return!1;try{return await Promise.race([e.resume().then(()=>e.state==="running"),new Promise(d=>window.setTimeout(()=>d(e.state==="running"),Pa))])}catch{return!1}}async getRunningAudioContext(){let e=this.ensureAudioContextSync();return e?await this.resumeWithTimeout(e)?e:(e=this.createFreshAudioContext(),e&&await this.resumeWithTimeout(e)?e:null):null}stopSharedAudioElement(){const e=this.sharedAudio;if(e)try{e.onended=null,e.onerror=null,e.onabort=null,e.oncanplay=null,e.pause()}catch{}}stop(){if(this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.currentSource){try{this.currentSource.onended=null,this.currentSource.stop(),this.currentSource.disconnect()}catch{}this.currentSource=null}if(this.stopSharedAudioElement(),ya(),this.activeCleanup){const e=this.activeCleanup;this.activeCleanup=null,e()}if("speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}async speakArabic(e,t="m",a,d=!0){this.stop(),We()!=="ios"&&this.unlockSharedAudioSync();const n=this.sequenceToken;return this.playSingleInternal(e,t,a,n,d)}playSrcViaHtmlAudio(e,t){if(t!==this.sequenceToken)return Promise.resolve("aborted");const a=this.getSharedAudio();return a?new Promise(d=>{let n=!1,l=null;const o=r=>{n||(n=!0,l!==null&&(window.clearTimeout(l),l=null),this.activeCleanup===c&&(this.activeCleanup=null),t===this.sequenceToken&&(a.onended=null,a.onerror=null,a.oncanplay=null),d(r))},c=()=>o("aborted");this.activeCleanup=c,l=window.setTimeout(()=>{this.stopSharedAudioElement(),o("failed")},ja),a.onended=null,a.onerror=null,a.oncanplay=null;try{a.pause()}catch{}const u=Math.max(.5,Math.min(2,this.studioRate||1));a.src=e,a.playbackRate=u,a.oncanplay=()=>{l!==null&&(window.clearTimeout(l),l=null)},a.onended=()=>o("played"),a.onerror=()=>o("failed");const m=a.play();m&&typeof m.then=="function"&&m.then(()=>{this.sharedAudioUnlocked=!0,l!==null&&(window.clearTimeout(l),l=null)}).catch(()=>o("failed"))}):Promise.resolve("failed")}async playBufferViaWebAudio(e,t){const a=await this.getRunningAudioContext();if(t!==this.sequenceToken)return"aborted";if(!a)return"context_unavailable";let d;try{d=await a.decodeAudioData(e.slice(0))}catch{return"decode_failed"}return t!==this.sequenceToken?"aborted":!d||d.duration<=0?"decode_failed":new Promise(n=>{let l=!1;const o=p=>{if(!l){l=!0,this.activeCleanup===c&&(this.activeCleanup=null),h!==null&&(window.clearTimeout(h),h=null),this.currentSource===u&&(this.currentSource=null);try{u.onended=null,u.disconnect()}catch{}n(p)}},c=()=>o("aborted");this.activeCleanup=c;const u=a.createBufferSource();u.buffer=d;const m=Math.max(.5,Math.min(2,this.studioRate||1));u.playbackRate.value=m,u.connect(a.destination),this.currentSource=u;const r=Math.ceil(d.duration/m*1e3)+2500;let h=window.setTimeout(()=>o("played"),r);u.onended=()=>o("played");try{u.start(0)}catch{o("context_unavailable")}})}async playSingleInternal(e,t,a,d,n=!0){if(d===this.sequenceToken){if(a){let l=!1;const o=await _a(a);if(d!==this.sequenceToken)return;if(o){if(We()==="ios"){const m=Et(o.buffer),r=await is(m,this.studioRate);if(r==="played"||r==="aborted"||d!==this.sequenceToken)return;r==="decode_failed"&&(l=!0,await ns(a))}if(d!==this.sequenceToken)return;if(!l&&o.buffer.byteLength<=Fa)try{const m=`data:${o.mime||"audio/mpeg"};base64,${Et(o.buffer)}`,r=await this.playSrcViaHtmlAudio(m,d);if(r==="played"||r==="aborted"||d!==this.sequenceToken)return}catch{}if(d!==this.sequenceToken)return;if(!l){const m=await this.playBufferViaWebAudio(o.buffer,d);if(m==="played"||m==="aborted"||d!==this.sequenceToken)return;l=!0,await ns(a)}}if(d!==this.sequenceToken)return;if(!ie())return n?this.speakWithBrowserTts(e,t,d):void 0;if(We()==="ios"){const m=await Lt(a,{bypassHttpCache:l});if(d!==this.sequenceToken)return;if(m){const r=await is(Et(m.buffer),this.studioRate);if(r==="played"||r==="aborted"||d!==this.sequenceToken)return}}if(d!==this.sequenceToken)return;Lt(a,{bypassHttpCache:l});const c=await this.playSrcViaHtmlAudio(a,d);if(c==="played"||c==="aborted"||d!==this.sequenceToken)return;const u=await Lt(a,{bypassHttpCache:l});if(d!==this.sequenceToken)return;if(u){const m=await this.playBufferViaWebAudio(u.buffer,d);if(m==="played"||m==="aborted"||d!==this.sequenceToken)return}return n?this.speakWithBrowserTts(e,t,d):void 0}if(n)return this.speakWithBrowserTts(e,t,d)}}speakWithBrowserTts(e,t,a){return a!==this.sequenceToken||!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(d=>{let n=!1;const l=()=>{n||(n=!0,this.activeCleanup===l&&(this.activeCleanup=null),d())};this.activeCleanup=l;try{window.speechSynthesis.cancel();const o=e.replace(/___/g," ").trim(),c=new SpeechSynthesisUtterance(o);c.lang="ar-SA",c.rate=this.fallbackTtsRate,c.pitch=t==="f"?1.08:.98;const m=window.speechSynthesis.getVoices().filter(r=>r.lang.toLowerCase().startsWith("ar"));m.length>0&&(c.voice=m[0]),c.onend=l,c.onerror=l,window.speechSynthesis.speak(c)}catch{l()}})}async playDialogSequence(e,t){this.stop(),We()!=="ios"&&this.unlockSharedAudioSync();const a=this.sequenceToken;for(const d of e){if(a!==this.sequenceToken||(t(d.id),await this.playSingleInternal(d.ar_vocalized,d.voice,d.audio_url,a,!0),a!==this.sequenceToken))break;await new Promise(n=>{let l=!1;const o=()=>{l||(l=!0,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.activeCleanup===o&&(this.activeCleanup=null),n())};this.activeCleanup=o,this.stopTimer=window.setTimeout(o,300)})}a===this.sequenceToken&&t(null)}}const K=new Ba,Da=/[\u061C\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,Ha=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,Wa=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function Ks(i){return(i||"").replace(Ha,"")}function ae(i,e="full"){return i?e==="plain"?Ks(i):e==="endings"?i.replace(Wa,""):i:""}function Se(i){return Ks((i||"").normalize("NFKC").replace(Da,"")).replace(/[أإآٱ]/g,"ا").replace(/[ىی]/g,"ي").replace(/ک/g,"ك").replace(/[ةھہە]/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function Qs(i){return String(i).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}class Js{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;await Bs(!1),this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=t=>{t.data&&t.data.size>0&&this.chunks.push(t.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,t)=>{const a=this.mediaRecorder;if(!a){t(new Error("Запись не была запущена"));return}a.onstop=async()=>{const d=a.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const n=new Blob(this.chunks,{type:d}),l=await Ua(n,24e3),o=URL.createObjectURL(l.blob);e({blob:l.blob,url:o,durationSec:l.durationSec})}catch(n){t(n)}},a.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function Ua(i,e){const t=await i.arrayBuffer(),a=window.AudioContext||window.webkitAudioContext,d=new a;try{const n=await d.decodeAudioData(t.slice(0)),l=n.getChannelData(0),o=n.numberOfChannels>1?n.getChannelData(1):null,c=new Float32Array(n.length);for(let w=0;w<n.length;w++)c[w]=o?(l[w]+o[w])*.5:l[w];const u=n.sampleRate/e,m=Math.max(1,Math.round(c.length/u)),r=new Float32Array(m);for(let w=0;w<m;w++){const $=Math.min(c.length-1,Math.floor(w*u));r[w]=c[$]}const h=.012,p=Math.round(e*.08);let f=0,v=r.length-1;for(;f<v&&Math.abs(r[f])<h;)f++;for(;v>f&&Math.abs(r[v])<h;)v--;f=Math.max(0,f-p),v=Math.min(r.length-1,v+p);const _=v>f+400?r.subarray(f,v+1):r;let b=0;for(let w=0;w<_.length;w++){const $=Math.abs(_[w]);$>b&&(b=$)}const L=b>.02?Math.min(3.2,.89/b):1,k=Va(_,e,L);return{blob:new Blob([k],{type:"audio/wav"}),durationSec:Number((_.length/e).toFixed(2))}}finally{await d.close().catch(()=>{})}}function Va(i,e,t){const a=i.length*2,d=new ArrayBuffer(44+a),n=new DataView(d),l=(c,u)=>{for(let m=0;m<u.length;m++)n.setUint8(c+m,u.charCodeAt(m))};l(0,"RIFF"),n.setUint32(4,36+a,!0),l(8,"WAVE"),l(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,e,!0),n.setUint32(28,e*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),l(36,"data"),n.setUint32(40,a,!0);let o=44;for(let c=0;c<i.length;c++){const u=Math.max(-1,Math.min(1,i[c]*t));n.setInt16(o,u<0?u*32768:u*32767,!0),o+=2}return d}const Ga=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],ps={3:8,5:12,7:15,10:20},nt=20,Ka={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function Qa(i,e){const t=Math.abs(i)%10,a=Math.abs(i)%100;return t===1&&a!==11?e[0]:t>=2&&t<=4&&(a<10||a>=20)?e[1]:e[2]}function Gt(i="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:i})}catch{return new Date().toISOString().slice(0,10)}}const Xs="arabic_room_fav_words_v1";function Je(){try{const i=localStorage.getItem(Xs);return i?new Set(JSON.parse(i)):new Set}catch{return new Set}}function Ys(i){try{localStorage.setItem(Xs,JSON.stringify([...i]))}catch{}}async function Kt(i,e,t){const a=!t,d=Je();return a?d.add(e):d.delete(e),Ys(d),i&&(a?await x.from("favorite_words").upsert({student_id:i,word_id:e}):await x.from("favorite_words").delete().eq("student_id",i).eq("word_id",e)),a}async function zt(i,e="Europe/Moscow",t=null){const a=Gt(e),d=F.prefs.lang,n=`srs_snap_v2:${i||"anon"}:${d}`,l=o=>({words:o.words,totalProgramWords:o.totalProgramWords,progressMap:new Map(o.progressEntries),favorites:new Set(o.favorites),todayStr:a,todayLog:o.todayStr===a?o.todayLog:null,todayTraining:o.todayStr===a?o.todayTraining:null,history:o.history});if(!ie()){const o=await we(n);return o?l(o):{words:[],totalProgramWords:0,progressMap:new Map,favorites:Je(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}try{const[o,c,u,m,r,h,p]=await Promise.all([De(()=>x.from("words").select("*").eq("status","published").order("id")),De(()=>x.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort").order("word_id")),x.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),x.from("chapters").select("id, module_id").eq("status","published"),x.from("modules").select("id, level_id").eq("status","published"),x.from("levels").select("id").eq("status","published"),d!=="ru"?De(()=>x.from("translations").select("entity_id, field, text").eq("entity_type","word").eq("lang",d).eq("status","published").in("field",["ru","text"]).order("id")):Promise.resolve({data:[],error:null})]);if(o.error)throw o.error;const f=new Map;for(const j of p.data??[])j.text&&(j.field==="text"||j.field==="ru")&&f.set(j.entity_id,j.text);const v=new Map((o.data??[]).map(j=>[j.id,f.has(String(j.id))?{...j,ru:f.get(String(j.id))}:j])),_=new Set((h.data??[]).map(j=>j.id)),b=new Set((r.data??[]).filter(j=>_.has(j.level_id)).map(j=>j.id)),L=new Set((m.data??[]).filter(j=>b.has(j.module_id)).map(j=>j.id)),k=(u.data??[]).filter(j=>L.has(j.chapter_id)),w=new Set(k.map(j=>j.id)),$=[],N=new Set,C=new Map;k.forEach((j,G)=>C.set(j.id,G));const I=(c.data??[]).filter(j=>w.has(j.lesson_id)).sort((j,G)=>(C.get(j.lesson_id)??9999)-(C.get(G.lesson_id)??9999)||j.sort-G.sort);for(const j of I){const G=v.get(j.word_id);G&&!N.has(G.id)&&(N.add(G.id),$.push(G))}const P=$.length,R=Qt();if(!i){const j=new Map;for(const q of R)j.set(q,{student_id:"guest",word_id:q,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:a,next_review:null,last_rating:2,learned_at:a,updated_at:a});return{words:t?$.filter(q=>t.has(q.id)||R.has(q.id)):$,totalProgramWords:P,progressMap:j,favorites:Je(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}const[T,y,S,E,B]=await Promise.all([De(()=>x.from("word_progress").select("*").eq("student_id",i).order("word_id")),De(()=>x.from("favorite_words").select("word_id").eq("student_id",i).order("word_id")),x.from("daily_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),x.from("training_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),x.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",i).order("reviewed_at",{ascending:!1}).limit(40)]),Y=new Map((T.data??[]).map(j=>[j.word_id,j])),oe=new Set((y.data??[]).map(j=>j.word_id));Ys(oe);const X=t?$.filter(j=>{if(t.has(j.id))return!0;const G=Y.get(j.id);return!!(G&&(G.stage>0||G.known))}):$,z={words:X,totalProgramWords:P,progressMap:Y,favorites:oe,todayStr:a,todayLog:S.data??null,todayTraining:E.data??null,history:B.data??[]};return tt(n,{words:X,totalProgramWords:P,progressEntries:[...Y.entries()],favorites:[...oe],todayStr:a,todayLog:z.todayLog,todayTraining:z.todayTraining,history:z.history}),z}catch(o){const c=await we(n);if(c)return l(c);throw o}}function ms(i){return!!(i&&(i.stage>0||i.known))}function Xe(i){return!!(i&&(i.stage>=3||i.known))}function Ja(i){return!!(i&&i.stage>=3)}function ht(i){return!!(i&&i.stage>0&&(i.mistakes>=2||i.lapses>=1))}function Ue(i,e,t,a=999){return i.filter(d=>{const n=e.get(d.id);return!!(n&&n.stage>0&&n.next_review&&n.next_review<=t)}).sort((d,n)=>{const l=e.get(d.id),o=e.get(n.id),c=(l.next_review||"").localeCompare(o.next_review||"");return c!==0?c:(o.mistakes||0)-(l.mistakes||0)}).slice(0,a)}function lt(i,e,t,a=[]){const d=new Set(a),n=new Set;for(const o of i)ms(e.get(o.id))&&n.add(`${o.ar_plain}|${o.ru}`);const l=[];for(const o of i){if(l.length>=t)break;if(d.has(o.id)||ms(e.get(o.id)))continue;const c=`${o.ar_plain}|${o.ru}`;n.has(c)||(n.add(c),l.push(o))}return l}function qt(i,e){return lt(i,e,99999).length}function hs(i,e){return e>nt?Math.max(3,Math.ceil(i/2)):i}function Nt(i,e){const t=[];return i.length>0&&t.push("intro","speak","practice"),e.length>0&&t.push("review"),i.length>0&&t.push("final"),t}function fs(i){const{words:e,progressMap:t,todayStr:a,todayLog:d}=i,n=new Set(d?.review_ids??[]),l=[],o=new Set,c=m=>{l.length>=10||o.has(m.id)||(o.add(m.id),l.push(m))},u=!!d?.completed_at;for(const m of e){const r=t.get(m.id);if(!r||r.stage<=0||r.first_seen!==a)continue;const h=r.learned_at?Date.now()-Date.parse(r.learned_at):0;(u||h>=4*3600*1e3)&&c(m)}for(const m of Ue(e,t,a,30))n.has(m.id)||c(m);for(const m of e)ht(t.get(m.id))&&c(m);for(const m of e)i.favorites.has(m.id)&&(t.get(m.id)?.stage??0)>0&&c(m);return l}async function Xa(i){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}});return}try{const{error:e}=await x.rpc("set_daily_goal",{g:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}})}}async function Ya(i,e){const{data:t,error:a}=await x.rpc("start_day",{p_new:i,p_review:e});if(a)throw a;return t}async function Za(i){const{data:e,error:t}=await x.rpc("day_step",{p_step:i});if(t)throw t;return e}async function ei(i){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}});return}try{const{error:e}=await x.rpc("mark_word_known",{p_word_id:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}})}}async function At(i){if(i.length){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}});return}try{const{error:e}=await x.rpc("record_words",{items:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}})}}}async function ti(i){if(!ie())return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i};try{const{data:e,error:t}=await x.rpc("complete_day",{p_accuracy:i});if(t)throw t;return e}catch{return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i}}}async function si(i,e){if(!ie())return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e};try{const{data:t,error:a}=await x.rpc("complete_training",{p_words:i,p_accuracy:e});if(a)throw a;return t}catch{return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e}}}function Te(i){const e=[...i];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function ai(i,e,t){const a=t==="ar"?i.ar_vocalized:i.ru,d=Te(e.filter(o=>o.id!==i.id).map(o=>t==="ar"?o.ar_vocalized:o.ru).filter(o=>o&&o!==a)),n=[];for(const o of d)if(n.includes(o)||n.push(o),n.length>=3)break;const l=Te([a,...n]);return{options:l,correctIdx:l.indexOf(a)}}function He(i,e,t){const a=i==="listen"&&!e.audio_url?"ar2ru":i,{options:d,correctIdx:n}=ai(e,t,a==="ru2ar"?"ar":"ru");return{kind:a,word:e,options:d,correctIdx:n}}class ii{recorder=new Js;clip=null;openDailyNorm(e){this.close();const t=this.createBackdrop(),a=new Map(e.allWords.map(v=>[v.id,v]));let d={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},n=d.accuracy??null;const l=v=>v.map(_=>a.get(_)).filter(_=>!!_),o=()=>{const v=Nt(d.new_ids,d.review_ids),_=v.find(k=>!d.steps[k]);if(!_){f();return}const b=v.indexOf(_)+1,L=v.length;if(_==="intro")h("intro",b,L);else if(_==="speak")h("speak",b,L);else if(_==="practice"){const k=l(d.new_ids),w=Te(k).map((N,C)=>He(C%2===0?"listen":"ar2ru",N,e.allWords)),$=Te(k).map(N=>He("ru2ar",N,e.allWords));w.length>1&&$[0]?.word.id===w[w.length-1]?.word.id&&$.push($.shift()),p("practice",[...w,...$],b,L,!1)}else if(_==="review"){const k=l(d.review_ids),w=["ar2ru","ru2ar","listen"],$=Te(k).map((N,C)=>He(w[C%3],N,e.allWords));p("review",$,b,L,!0)}else{const k=l(d.new_ids),w=Te(k).map($=>He("ru2ar",$,e.allWords));p("final",w,b,L,!1)}},c=async v=>{e.extraMode?d.steps[v]=!0:d=await Za(v)},u=(v,_,b)=>{const L=Math.round((v-1)/Math.max(1,_)*100);return`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="${s(m("modal_close"))}">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${L}%"></i></div>
          <span class="small muted" style="font-weight:700">${v}/${_} · ${s(b)}</span>
        </div>
      `},m=v=>A(F.prefs.lang,v),r=v=>m(v==="intro"?"srs_step_intro":v==="speak"?"srs_step_speak":v==="practice"?"srs_step_practice":v==="review"?"srs_step_review":"srs_step_final"),h=(v,_,b)=>{let L=0;const k=()=>{const w=l(d.new_ids);if(L>=w.length){c(v).then(o);return}const $=w[L];this.clearClip(),t.innerHTML=`
          <div class="card srs-modal">
            ${u(_,b,r(v))}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${s(m(v==="intro"?"quiz_new_word":"quiz_pron_word"))} ${L+1} / ${w.length}
            </div>

            <div class="ar srs-big-word">${s(ae($.ar_vocalized,e.harakatMode))}</div>
            ${$.transcription?`<div class="small muted" style="text-align:center">[${s(bt($.transcription,F.prefs.lang))}]</div>`:""}
            <div class="srs-word-ru">${s($.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="${s(m("les_listen"))}">
                ${re}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${$.root?`<span class="small muted">${s(m("srs_root"))}: <b class="ar" style="font-size:18px">${s($.root)}</b></span>`:""}
              ${$.plural_ar?`<span class="small muted">${s(m("srs_plural"))}: <b class="ar" style="font-size:18px">${s(ae($.plural_ar,e.harakatMode))}</b></span>`:""}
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
                ${s(L+1<w.length?m("quiz_next"):m(v==="intro"?"quiz_to_speak":"quiz_to_practice"))}
              </button>
              ${v==="intro"&&!e.extraMode&&w.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       ${s(m("quiz_know_already"))}
                     </button>`:""}
            </div>
          </div>
        `,t.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),t.querySelector("#srs-say-word")?.addEventListener("click",()=>{K.speakArabic($.ar_vocalized,"m",$.audio_url)}),v==="intro"&&K.speakArabic($.ar_vocalized,"m",$.audio_url);const N=t.querySelector("#srs-rec-btn");N?.addEventListener("click",async()=>{if(this.recorder.isRecording){N.disabled=!0,N.textContent=m("quiz_rec_processing");try{this.clip=await this.recorder.stop();const C=t.querySelector("#srs-rec-slot");C&&this.clip&&(C.innerHTML=`<audio controls autoplay src="${s(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}N.disabled=!1,N.textContent=m("quiz_rec_again");return}try{K.stop(),await this.recorder.start(),N.textContent=m("quiz_rec_stop")}catch{N.textContent=m("quiz_rec_no_mic")}}),t.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{It([$.id]),await ei($.id),d.new_ids=d.new_ids.filter(C=>C!==$.id),k()}),t.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),L++,k()})};k()},p=(v,_,b,L,k)=>{this.mountQuizLoop({backdrop:t,questions:_,harakatMode:e.harakatMode,headerHtml:w=>u(b,L,`${r(v)} (${w+1}/${_.length})`),askSelfRating:k,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(w,$)=>{t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${s(m("quiz_saving"))}</p></div>`;const N=w.size,C=[...w.values()].filter(Boolean).length;if(v==="review"){const M=[...w.entries()].map(([I,P])=>({id:I,ok:P,r:P?$.get(I)??2:0}));await At(M)}else if(v==="final"){n=N>0?Math.round(C/N*100):100;const M=[...w.entries()].map(([I,P])=>({id:I,ok:P,new:!0}));await At(M)}await c(v),o()}})},f=async()=>{t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${s(m("srs_finishing_day"))}</p></div>`,It([...d.new_ids,...d.review_ids]);let v=e.currentStreak;!e.extraMode&&!d.completed_at&&(d=await ti(n??100),v=Math.max(1,e.currentStreak||1));const _=l(d.new_ids);t.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${s(e.extraMode?m("quiz_extra_done_title"):m("quiz_norm_done_title"))}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`${_.length}`:`${_.length} / ${d.review_ids.length}${d.accuracy!=null?` · ${d.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${v} ${s(m("home_unit_days"))}</span>
                   <span class="badge ok">+50 XP</span>
                 </div>`}

          ${_.length?`
            <h3 style="text-align:left;margin:20px 0 8px">${s(m("quiz_session_words"))}</h3>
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
            ${e.onStartExtra?`<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">${s(m("srs_extra_3"))}</button>`:""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">${s(m("set_done"))}</button>
          </div>
        </div>
      `,t.querySelectorAll("[data-done-say]").forEach(b=>{b.addEventListener("click",()=>{const L=a.get(Number(b.dataset.doneSay));L&&K.speakArabic(L.ar_vocalized,"m",L.audio_url)})}),t.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),t.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};o()}openWorkout(e){this.close();const t=this.createBackdrop(),a=["ar2ru","ru2ar","listen"],d=e.allWords.length>=4?e.allWords:e.targetWords,n=Te(e.targetWords).map((l,o)=>He(a[o%3],l,d));this.mountQuizLoop({backdrop:t,questions:n,harakatMode:e.harakatMode,headerHtml:l=>{const o=Math.round(l/Math.max(1,n.length)*100);return`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="${s(A(F.prefs.lang,"modal_close"))}">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${o}%"></i></div>
            <span class="small muted" style="font-weight:700">${l+1}/${n.length} · ${s(e.title)}</span>
          </div>
        `},askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(l,o)=>{const c=l.size,u=[...l.values()].filter(Boolean).length,m=c>0?Math.round(u/c*100):100,r=[...l.entries()].filter(([,p])=>p).map(([p])=>p);It(r.length>0?r:[...l.keys()]);const h=p=>A(F.prefs.lang,p);if(e.studentSignedIn){t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${s(h("quiz_saving"))}</p></div>`;const p=[...l.entries()].map(([f,v])=>({id:f,ok:v,r:v?o.get(f)??2:0}));await At(p),e.isOfficialDailyTraining&&await si(c,m)}t.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${s(e.title)} — ${s(h("quiz_done"))}</h2>
            <p class="muted" style="margin:0">${s(h("quiz_correct_of"))}: <b>${u}</b> / <b>${c}</b> · ${s(h("quiz_accuracy"))} <b>${m}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 XP</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">${s(h("set_done"))}</button>
          </div>
        `,t.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let t=0,a=null;const d=new Map,n=new Map,l=()=>{if(t>=e.questions.length){e.onComplete(d,n);return}const o=r=>A(F.prefs.lang,r),c=e.questions[t],u=a!==null,m=u&&a===c.correctIdx;e.backdrop.innerHTML=`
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
            ${c.options.map((r,h)=>{let p="opt-btn";u&&(h===c.correctIdx?p+=" correct":h===a&&(p+=" wrong"));const f=/[\u0600-\u06FF]/.test(r),v=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(r);let _=s(r);if(f&&!v)_=`<span class="ar" dir="rtl" style="font-size:24px">${s(ae(r,e.harakatMode))}</span>`;else if(f){const b=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g,L=ae(r,e.harakatMode);let k="",w=0;for(const $ of L.matchAll(b)){const N=$.index??0;N>w&&(k+=s(L.slice(w,N))),k+=`<span class="ar-inline" dir="rtl">${s($[0])}</span>`,w=N+$[0].length}w<L.length&&(k+=s(L.slice(w))),_=k}return`
                  <button type="button" class="${p}" data-srs-opt="${h}" ${u?"disabled":""}>
                    ${_}
                  </button>
                `}).join("")}
          </div>

          ${u?e.askSelfRating&&m?`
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
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{K.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url)}),!u&&c.kind==="listen"&&K.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(r=>{r.addEventListener("click",()=>{a=Number(r.dataset.srsOpt);const h=a===c.correctIdx;d.has(c.word.id)?h||d.set(c.word.id,!1):d.set(c.word.id,h),K.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),l()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(r=>{r.addEventListener("click",()=>{n.set(c.word.id,Number(r.dataset.srsRate)),a=null,t++,l()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{a=null,t++,l()})};l()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),K.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const Ve=new ii,he=75,ni=.7,Zs="arabic_room_local_practiced_words_v1",ea="arabic_room_local_passed_exams_v1",ta="ar_placement_level_num";function Qt(){try{const i=localStorage.getItem(Zs);return i?new Set(JSON.parse(i).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function It(i){try{const e=Qt();for(const t of i)typeof t=="number"&&t>0&&e.add(t);localStorage.setItem(Zs,JSON.stringify([...e]))}catch{}}function sa(){try{const i=localStorage.getItem(ea);return i?new Set(JSON.parse(i).filter(Boolean)):new Set}catch{return new Set}}function li(i){if(i)try{const e=sa();e.add(i),localStorage.setItem(ea,JSON.stringify([...e]))}catch{}}function ri(){try{const i=localStorage.getItem(ta);if(i===null||i==="")return null;const e=Number(i);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function gs(i){try{localStorage.setItem(ta,String(i))}catch{}}async function Ye(i,e,t){const a=t?.role==="admin"||t?.role==="teacher",d=Wt(),n=new Map;for(const[S,E]of Object.entries(d)){const B=Number(S);Number.isFinite(B)&&n.set(B,{bestScore:E.best_score??0,golden:!!E.golden})}const l=Qt(),o=sa();let c={exams:[],lp:[],wp:[],att:[]};const u=`prog_snap:${e||"anon"}`;if(ie())try{const[S,E,B,Y]=await Promise.all([x.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?x.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?x.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?x.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);c={exams:S.data??[],lp:E.data??[],wp:B.data??[],att:Y.data??[]},tt(u,c)}catch{c=await we(u)??c}else c=await we(u)??c;const m={data:c.exams};for(const S of c.lp){const E=n.get(S.lesson_id);n.set(S.lesson_id,{bestScore:Math.max(E?.bestScore??0,S.best_score??0),golden:!!(E?.golden||S.golden)})}for(const S of c.wp)(S.stage>0||S.known)&&l.add(S.word_id);for(const S of c.att)S.passed&&o.add(S.exam_id);const r=new Map,h=new Map,p=new Map,f=new Map,v=new Set,_=new Set,b=new Set,L=new Set,k=new Set(l);if(!i)return{bypassLocks:a,levels:r,modules:h,chapters:p,lessons:f,unlockedLevelIds:v,unlockedModuleIds:_,unlockedChapterIds:b,unlockedLessonIds:L,unlockedWordIds:k,practicedWordIds:l,passedExamIds:o,isExamUnlocked:()=>({unlocked:!0,reason:null})};const w=F.prefs.lang,$=S=>A(w,S);let N=m.data??[];if(w!=="ru"&&N.length>0){const{data:S}=await x.from("translations").select("entity_id, text").eq("entity_type","exam").eq("field","title").eq("lang",w).eq("status","published").in("entity_id",N.map(E=>E.id));if(S?.length){const E=new Map;for(const B of S)B.text&&E.set(B.entity_id,B.text);N=N.map(B=>({...B,title:E.get(B.id)??B.title}))}}const C=new Map,M=new Map,I=new Map;for(const S of N)S.scope==="chapter"&&S.chapter_id!==null&&!C.has(S.chapter_id)?C.set(S.chapter_id,S):S.scope==="module"&&S.module_id!==null&&!M.has(S.module_id)?M.set(S.module_id,S):S.scope==="level"&&S.level_id!==null&&!I.has(S.level_id)&&I.set(S.level_id,S);const P=new Map;for(const S of i.lessonWordLinks){const E=P.get(S.lesson_id)??[];E.push(S.word_id),P.set(S.lesson_id,E)}let R=null;if(t?.current_level_id){const S=i.levels.find(E=>E.id===t.current_level_id);S&&(R=S.number)}if(R===null){const S=ri();S!==null&&(R=S)}const T=[...i.levels];for(let S=0;S<T.length;S++){const E=T[S],B=R!==null&&E.number<R;let Y=a||S===0||R!==null&&E.number<=R,oe=null;if(!Y&&S>0){const Z=T[S-1];r.get(Z.id)?.completed?Y=!0:oe=$("gate_open_after").replace("{name}",Z.title)}const X=i.modules.filter(Z=>Z.level_id===E.id);let z=0;for(let Z=0;Z<X.length;Z++){const te=X[Z];let ne=a||B,D=null;if(!ne)if(!Y)ne=!1,D=oe;else if(Z===0)ne=!0;else{const Q=X[Z-1],se=h.get(Q.id);se?.completed?ne=!0:se&&!se.chaptersOk?D=$("gate_open_after").replace("{name}",`${Q.title} (${se.chaptersCompleted}/${se.chaptersTotal})`):D=$("gate_open_after").replace("{name}",Q.title)}const xe=i.chapters.filter(Q=>Q.module_id===te.id);let fe=0;for(let Q=0;Q<xe.length;Q++){const se=xe[Q];let le=a||B,be=null;if(!le)if(!ne)le=!1,be=D;else if(Q===0)le=!0;else{const ge=xe[Q-1],ce=p.get(ge.id);if(ce?.completed)le=!0;else if(ce){const qe=[];ce.lessonsOk||qe.push(`${$("gate_ch_lessons")} ≥ ${he}% (${ce.lessonsPassed}/${ce.lessonsTotal})`),ce.wordsOk||qe.push(`${$("gate_ch_words")} 70% (${ce.wordsPracticed}/${ce.wordsRequired})`),!ce.examPassed&&ce.chapterExamId&&qe.push(`${$("gate_ch_exam")} ≥ 80%`),be=`${ge.title}: ${qe.join(" · ")}.`}}const $e=i.lessons.filter(ge=>ge.chapter_id===se.id);let ye=0;const Be=new Set;for(let ge=0;ge<$e.length;ge++){const ce=$e[ge],qe=P.get(ce.id)??[];for(const ze of qe)Be.add(ze);const ts=n.get(ce.id),ss=ts?.bestScore??0,ba=!!ts?.golden,as=B||ss>=he;as&&ye++;let Ae=a||B,St=null;if(!Ae)if(!le)Ae=!1,St=be;else if(ge===0)Ae=!0;else{const ze=$e[ge-1];f.get(ze.id)?.passed?Ae=!0:St=$("gate_pass_lesson").replace("{name}",ze.title).replace("{pct}",String(he))}if(Ae){L.add(ce.id);for(const ze of qe)k.add(ze)}f.set(ce.id,{lessonId:ce.id,chapterId:se.id,unlocked:Ae,lockReason:Ae?null:St,passed:as,golden:ba,bestScore:ss})}const ue=[...Be],Xt=ue.filter(ge=>!l.has(ge)),Ee=ue.length,wt=B?Ee:Ee-Xt.length,Yt=Math.ceil(Ee*ni),ga=Ee>0?Math.round(wt/Ee*100):100,$t=B||Ee===0||wt>=Yt,xt=$e.length,kt=B||xt===0||ye>=xt,at=C.get(se.id)??null,va=kt&&$t,Zt=B||!at||o.has(at.id),es=kt&&$t&&Zt;le&&b.add(se.id),es&&fe++,p.set(se.id,{chapterId:se.id,moduleId:te.id,unlocked:le,lockReason:le?null:be,lessonsPassed:ye,lessonsTotal:xt,lessonsOk:kt,wordIds:ue,unpracticedWordIds:Xt,wordsPracticed:wt,wordsRequired:Yt,wordsTotal:Ee,wordsPct:ga,wordsOk:$t,chapterExamId:at?.id??null,chapterExamTitle:at?.title??null,examReady:va,examPassed:Zt,completed:es})}const ve=xe.length,Ce=B||ve>0&&fe>=ve,Re=M.get(te.id)??null,st=Ce,O=B||!Re||o.has(Re.id),U=Ce&&O;ne&&_.add(te.id),U&&z++,h.set(te.id,{moduleId:te.id,levelId:E.id,unlocked:ne,lockReason:ne?null:D,chaptersCompleted:fe,chaptersTotal:ve,chaptersOk:Ce,moduleExamId:Re?.id??null,moduleExamTitle:Re?.title??null,examReady:st,examPassed:O,completed:U})}const j=X.length,G=B||j>0&&z>=j,q=I.get(E.id)??null,W=G,V=B||!q||o.has(q.id),H=G&&V;Y&&v.add(E.id),r.set(E.id,{levelId:E.id,levelNumber:E.number,unlocked:Y,lockReason:Y?null:oe,modulesCompleted:z,modulesTotal:j,modulesOk:G,levelExamId:q?.id??null,levelExamTitle:q?.title??null,examReady:W,examPassed:V,completed:H})}return{bypassLocks:a,levels:r,modules:h,chapters:p,lessons:f,unlockedLevelIds:v,unlockedModuleIds:_,unlockedChapterIds:b,unlockedLessonIds:L,unlockedWordIds:k,practicedWordIds:l,passedExamIds:o,isExamUnlocked:S=>{if(a||S.scope==="placement"||S.scope==="group_custom")return{unlocked:!0,reason:null};if(o.has(S.id))return{unlocked:!0,reason:null};if(S.scope==="chapter"&&S.chapter_id!==null){const E=p.get(S.chapter_id);if(!E)return{unlocked:!0,reason:null};if(!E.unlocked)return{unlocked:!1,reason:$("gate_reach_ch")};if(!E.lessonsOk||!E.wordsOk){const B=[];return E.lessonsOk||B.push(`${$("gate_ch_lessons")} ≥ ${he}% (${E.lessonsPassed}/${E.lessonsTotal})`),E.wordsOk||B.push(`${$("gate_ch_words")} 70% (${E.wordsPracticed}/${E.wordsRequired})`),{unlocked:!1,reason:B.join(" · ")}}return{unlocked:!0,reason:null}}if(S.scope==="module"&&S.module_id!==null){const E=h.get(S.module_id);return E?E.unlocked?E.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`${$("gate_ch_lessons")} (${E.chaptersCompleted}/${E.chaptersTotal})`}:{unlocked:!1,reason:$("gate_reach_mod")}:{unlocked:!0,reason:null}}if(S.scope==="level"&&S.level_id!==null){const E=r.get(S.level_id);return E?!E.unlocked||!E.modulesOk?{unlocked:!1,reason:$("gate_complete_mods").replace("{done}",String(E.modulesCompleted)).replace("{tot}",String(E.modulesTotal))}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function vs(i){const e=[...new Set([...i.targetWordIds,...i.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:t}=await x.from("words").select("*").in("id",e).eq("status","published"),a=t??[];if(a.length===0)return;const d=new Map(a.map(l=>[l.id,l])),n=i.targetWordIds.map(l=>d.get(l)).filter(l=>!!l).slice(0,14);n.length!==0&&Ve.openWorkout({title:i.title,targetWords:n,allWords:a.length>=4?a:n,harakatMode:i.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:i.studentSignedIn,onFinished:i.onFinished})}const je={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",grammar:"📘 Грамматика (выбор и пропуски)",translate:"🌍 Перевод предложений (русский → арабский)",ar2ru:"📖 Словарь (арабский → русский и пары)",reading:"📄 Чтение и понимание текста",listen_pick:"🎧 Аудирование (Уровни 0–2)",build_sentence:"🧱 Сборка предложений (Уровни 0–2)",ru2ar:"🌍 Перевод (русский → арабский)",cards:"🧩 Интерактивный тест по уроку (микс)"},oi=["written","mix","grammar","translate","ar2ru","reading","listen_pick","build_sentence"];function rt(i){return i==="male"?"Мужская группа":i==="female"?"Женская группа":"Общая группа"}async function aa(i,e){let t=x.from("groups").select("*").order("created_at",{ascending:!1});e||(t=t.eq("teacher_id",i));const{data:a,error:d}=await t;if(d)throw d;return a??[]}async function di(i){const{data:e,error:t}=await x.from("groups").insert({teacher_id:i.teacherId,name:i.name.trim(),section:i.section,current_level_id:i.currentLevelId}).select("*").single();if(t)throw t;return e}async function bs(i,e){const{error:t}=await x.from("groups").update(e).eq("id",i);if(t)throw t;e.name&&await x.from("chat_rooms").update({title:e.name.trim()}).eq("group_id",i)}async function ci(i){const{error:e}=await x.from("groups").delete().eq("id",i);if(e)throw e}async function ui(i){const{data:e,error:t}=await x.rpc("regenerate_group_invite_code",{p_group_id:i});if(t)throw t;return String(e||"")}async function pi(i,e){const{error:t}=await x.from("group_members").delete().eq("group_id",i).eq("student_id",e);if(t)throw t}async function ia(i,e){const{error:t}=await x.rpc("teacher_set_student_level",{p_student_id:i,p_level_id:e});if(t)throw t}async function mi(i,e){const{data:t,error:a}=await x.rpc("teacher_set_group_students_level",{p_group_id:i,p_level_id:e});if(a)throw a;return Number(t??0)}async function hi(i,e){const{data:t,error:a}=await x.rpc("teacher_rename_student",{p_student_id:i,p_full_name:e});if(a)throw a;return String(t??e)}async function fi(i,e,t){const{error:a}=await x.rpc("teacher_transfer_student_group",{p_student_id:i,p_from_group_id:e,p_to_group_id:t});if(a)throw a}async function Ot(i){const{data:e,error:t}=await x.rpc("get_group_gradebook",{p_group_id:i});if(t)throw t;return Array.isArray(e)?e:[]}async function gi(i){const{data:e,error:t}=await x.from("assignments").select("*").eq("group_id",i).order("created_at",{ascending:!1});if(t)throw t;return e??[]}async function vi(i){const{data:e,error:t}=await x.rpc("create_group_assignment",{p_group_id:i.groupId,p_lesson_id:i.lessonId,p_title:i.title,p_type:i.type,p_question_count:i.questionCount,p_instructions:i.instructions||null,p_due_date:i.dueDate||null,p_ref_body:i.refBody||null,p_notify:i.notify,p_lesson_ids:i.lessonIds&&i.lessonIds.length>0?i.lessonIds:null});if(t)throw t;return e}async function bi(i){const{error:e}=await x.from("assignments").delete().eq("id",i);if(e)throw e}async function yi(i){const[e,t]=await Promise.all([x.from("submissions").select("*, profiles(full_name)").eq("assignment_id",i).order("submitted_at",{ascending:!1}),x.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",i).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(t.error)throw t.error;return{quiz:e.data??[],written:t.data??[]}}async function _i(i){const{data:e,error:t}=await x.rpc("review_written_homework",{p_submission_id:i.submissionId,p_status:i.status,p_comment:i.comment});if(t)throw t;return e}async function wi(i,e){const{error:t}=await x.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",i);if(t)throw t}async function na(i){if(!i.length)return[];const e=[];for(const t of i){const{data:a}=await x.storage.from("homework").createSignedUrl(t,3600);if(a?.signedUrl){const d=t.split("/");e.push({path:t,url:a.signedUrl,name:d[d.length-1]||"Файл"})}}return e}async function Pt(i){const{data:e,error:t}=await x.rpc("send_teacher_message",{p_title:i.title,p_body:i.body,p_audience:i.audience,p_audience_ref:i.audienceRef,p_assignment_id:null});if(t)throw t;return(async()=>{try{let a=[];if(i.audience==="student"&&i.audienceRef)a=[i.audienceRef];else if(i.audience==="group"&&i.audienceRef){const{data:d}=await x.from("group_members").select("student_id").eq("group_id",i.audienceRef);a=(d??[]).map(n=>n.student_id)}a.length>0&&await x.functions.invoke("send-push",{body:{student_ids:a,title:i.title,body:i.body,data:{target:"notifications",audience:i.audience}}})}catch{}})(),Number(e??0)}async function $i(i){const{data:e,error:t}=await x.from("messages").select("*").eq("sender_id",i).order("created_at",{ascending:!1}).limit(25);if(t)throw t;return e??[]}async function xi(i){const{data:e,error:t}=await x.from("group_members").select("group_id, groups(*)").eq("student_id",i);if(t)throw t;const a=[];for(const p of e??[])p.groups&&!p.groups.archived_at&&a.push(p.groups);if(!a.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const d=a.map(p=>p.id),[n,l,o,c]=await Promise.all([x.from("assignments").select("*").in("group_id",d).order("created_at",{ascending:!1}),x.from("submissions").select("*").eq("student_id",i),x.from("written_subs").select("*").eq("student_id",i),x.from("assignment_refs").select("assignment_id, body")]),u=n.data??[],m={};for(const p of l.data??[])m[p.assignment_id]=p;const r={};for(const p of o.data??[])r[p.assignment_id]=p;const h={};for(const p of c.data??[])p.body&&(h[p.assignment_id]=p.body);return{groups:a,assignments:u,quizSubs:m,writtenSubs:r,refs:h}}async function ki(i){const{error:e}=await x.rpc("leave_group",{p_group_id:i});if(e)throw e}async function Si(i){const{data:e,error:t}=await x.rpc("get_homework_questions",{p_assignment_id:i});if(t)throw t;return e??[]}async function Li(i,e,t){const{data:a,error:d}=await x.rpc("submit_homework_quiz",{p_assignment_id:i,p_score:Math.round(e),p_answers:t??[]});if(d)throw d;return a}async function Ei(i,e,t){const a=Array.from(t).slice(0,10),d=[];for(let n=0;n<a.length;n++){const l=a[n],o=l.name.replace(/[^a-zA-Z0-9._-]/g,"_"),c=`${i}/${e}/${Date.now()}_${n+1}_${o}`,{error:u}=await x.storage.from("homework").upload(c,l,{upsert:!0,contentType:l.type||"image/jpeg"});if(u)throw u;d.push(c)}return d}async function qi(i){const{data:e,error:t}=await x.rpc("submit_written_homework",{p_assignment_id:i.assignmentId,p_note:i.note,p_files:i.files});if(t)throw t;return e}async function Ai(i){const{data:e,error:t}=await x.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",i).order("message_id",{ascending:!1}).limit(30);if(t)throw t;const a=[];for(const d of e??[])d.messages&&a.push({message_id:d.message_id,read_at:d.read_at,title:d.messages.title,body:d.messages.body,audience_label:d.messages.audience_label,assignment_id:d.messages.assignment_id,created_at:d.messages.created_at});return a.sort((d,n)=>d.created_at<n.created_at?1:-1),a}async function Tt(i){await x.rpc("mark_message_read",{p_message_id:i})}async function Ii(){await x.rpc("mark_all_messages_read")}async function Ti(i){const{error:e}=await x.rpc("delete_my_notification",{p_message_id:i});if(e)throw e}async function Mi(){const{error:i}=await x.rpc("clear_my_notifications");if(i)throw i}const jt=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function Le(i){const{data:e}=await x.from("lessons").select("content_version").eq("id",i).maybeSingle();e&&await x.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",i)}async function ys(i){const e=String(i.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),t=`human/${i.targetKind}/${e}.${i.ext}`,a=await x.storage.from("audio").upload(t,i.fileOrBlob,{contentType:i.contentType,upsert:!0});if(a.error)throw a.error;const d=`${x.storage.from("audio").getPublicUrl(t).data.publicUrl}?v=${Date.now()}`;if(i.targetKind==="w"){const{error:n}=await x.from("words").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="we"){const{error:n}=await x.from("word_examples").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="l"){const{error:n}=await x.from("dialog_lines").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="ex"){const{error:n}=await x.from("exercises").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="source"){const{error:n}=await x.from("islamic_sources").update({audio_url:d}).eq("id",String(i.targetId));if(n)throw n}else if(i.targetKind==="alpha"&&i.lessonId&&i.alphaKey){const{data:n,error:l}=await x.from("lesson_sections").select("id, config").eq("lesson_id",i.lessonId).eq("kind","alphabet").maybeSingle();if(l)throw l;if(n){const o=n.config||{},c={...o.audio_map||{},[i.alphaKey]:d},{error:u}=await x.from("lesson_sections").update({config:{...o,audio_map:c}}).eq("id",n.id);if(u)throw u}}return i.lessonId&&await Le(i.lessonId),d}async function Ft(i){const{data:e,error:t}=await x.functions.invoke("tts",{body:i});if(t)throw new Error(t.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function _s(){const[i,e,t,a,d]=await Promise.all([x.from("levels").select("*").order("sort").order("number"),x.from("modules").select("*").order("sort").order("number"),x.from("chapters").select("*").order("sort").order("number"),x.from("lessons").select("*").order("sort").order("number"),x.from("characters").select("*").order("id")]);if(i.error)throw i.error;return{levels:i.data??[],modules:e.data??[],chapters:t.data??[],lessons:a.data??[],characters:d.data??[]}}async function Ci(){const[i,e]=await Promise.all([x.from("islamic_sources").select("*").order("created_at",{ascending:!1}),x.from("content_source_links").select("*").order("id",{ascending:!1})]);if(i.error)throw i.error;return{sources:i.data??[],links:e.data??[]}}async function Ri(){const[i,e]=await Promise.all([x.from("languages").select("*").order("sort"),x.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(i.error)throw i.error;return{languages:i.data??[],translations:e.data??[]}}async function zi(){const[i,e,t,a,d,n,l,o]=await Promise.all([x.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),x.from("levels").select("id",{count:"exact",head:!0}),x.from("modules").select("id",{count:"exact",head:!0}),x.from("chapters").select("id",{count:"exact",head:!0}),x.from("lessons").select("id",{count:"exact",head:!0}),x.from("words").select("id",{count:"exact",head:!0}),x.from("exercises").select("id",{count:"exact",head:!0}),x.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:i.data??[],counts:{levels:e.count??0,modules:t.count??0,chapters:a.count??0,lessons:d.count??0,words:n.count??0,exercises:l.count??0,verifiedSources:o.count??0}}}async function Ni(i,e){const{error:t}=await x.from("profiles").update({role:e}).eq("id",i);if(t)throw t}const Oi=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat"]),Pi=new Set(["listening","speaking","reading","writing","grammar_vocab"]),ji=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function Fi(i){const e=i.replace(/\r\n/g,`
`).split(`
`).map(l=>l.trim()).filter(l=>l.length>0);if(e.length<2)return[];const t=e[0],a=t.split(";").length>t.split(",").length?";":",",d=l=>{const o=[];let c="",u=!1;for(let m=0;m<l.length;m++){const r=l[m];r==='"'?u&&l[m+1]==='"'?(c+='"',m++):u=!u:r===a&&!u?(o.push(c.trim()),c=""):c+=r}return o.push(c.trim()),o},n=d(t).map(l=>l.replace(/^\uFEFF/,"").trim());return e.slice(1).map(l=>{const o=d(l),c={};return n.forEach((u,m)=>{u&&(c[u]=o[m]??"")}),c})}function Bi(i,e,t){let a=[];if(e==="json"){const l=JSON.parse(t);if(!Array.isArray(l))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");a=l}else if(a=Fi(t),!a.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const d=a.map((l,o)=>{const c=[],u=o+1;if(i==="words"){const v=String(l.ar_vocalized??l.ar??"").trim(),_=String(l.ru??"").trim(),b=String(l.part_of_speech??"").trim()||null,L=String(l.gender??"").trim()||null;return v?/[\u0600-\u06FF]/.test(v)||c.push("Поле ar_vocalized не содержит арабских букв"):c.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),_||c.push("Отсутствует русский перевод (ru)"),b&&!ji.has(b)&&c.push(`Недопустимая часть речи: ${b}`),L&&L!=="m"&&L!=="f"&&c.push("Пол (gender) должен быть m, f или пустым"),{rowNum:u,valid:c.length===0,errors:c,summaryAr:v||"—",summaryRu:_||"—",normalized:{ar_vocalized:v,ru:_,transcription:String(l.transcription??"").trim()||null,part_of_speech:b,gender:L,plural_ar:String(l.plural_ar??"").trim()||null,root:String(l.root??"").trim()||null,grammar_notes:String(l.grammar_notes??"").trim()||null,tts_hint:String(l.tts_hint??"").trim()||null,status:l.status==="published"||l.status==="reviewed"?l.status:"published"}}}if(i==="dialog_lines"){const v=String(l.ar_vocalized??l.ar??"").trim(),_=String(l.ru??"").trim(),b=String(l.speaker_slot??"a").trim(),L=String(l.voice??"m").trim();return v||c.push("Отсутствует арабская реплика (ar_vocalized)"),_||c.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(b)||c.push("speaker_slot должен быть a, b, c или narrator"),L!=="m"&&L!=="f"&&c.push("voice должен быть m или f"),{rowNum:u,valid:c.length===0,errors:c,summaryAr:v||"—",summaryRu:_||"—",normalized:{speaker_slot:b,speaker_name_ar:String(l.speaker_name_ar??"").trim()||null,voice:L,ar_vocalized:v,ru:_,tts_hint:String(l.tts_hint??"").trim()||null,sort:Number(l.sort??u)}}}const m=String(l.type??"").trim(),r=String(l.skill??"grammar_vocab").trim(),h=String(l.prompt_ru??"").trim(),p=String(l.prompt_ar??"").trim()||null;let f={};if(Oi.has(m)||c.push(`Неизвестный тип упражнения: "${m}"`),Pi.has(r)||c.push(`Неизвестный навык (skill): "${r}"`),h||c.push("Отсутствует формулировка задания (prompt_ru)"),typeof l.payload=="object"&&l.payload!==null)f=l.payload;else if(typeof l.payload=="string"&&l.payload.trim())try{f=JSON.parse(l.payload)}catch{c.push("Поле payload содержит некорректный JSON")}else typeof l.options=="string"&&l.options.trim()&&(f={options:l.options.split("|").map(v=>v.trim()),correct:Number(l.correct??0)});return{rowNum:u,valid:c.length===0,errors:c,summaryAr:p||m,summaryRu:h||"—",normalized:{type:m,skill:r,prompt_ru:h,prompt_ar:p,payload:f,explanation:String(l.explanation??"").trim()||null,difficulty:Number(l.difficulty??1),status:"published",sort:Number(l.sort??u)}}}),n=d.filter(l=>l.valid).length;return{kind:i,total:d.length,validCount:n,errorCount:d.length-n,rows:d}}async function Di(i,e,t){if(t.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const a=t.rows.map(l=>l.normalized);if(!a.length)return 0;if(t.kind==="words"){const{data:l,error:o}=await x.from("words").insert(a).select("id");if(o)throw o;const c=(l??[]).map((u,m)=>({lesson_id:i,word_id:u.id,is_new:!0,sort:m+1}));if(c.length){const{error:u}=await x.from("lesson_words").insert(c);if(u)throw u}return await Le(i),c.length}if(t.kind==="dialog_lines"){const l=a.map(c=>({...c,lesson_id:i,section_id:e})),{error:o}=await x.from("dialog_lines").insert(l);if(o)throw o;return await Le(i),l.length}const d=a.map(l=>({...l,lesson_id:i,section_id:e})),{error:n}=await x.from("exercises").insert(d);if(n)throw n;return await Le(i),d.length}function Ge(i){return i?i.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':i.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':i.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class Hi{recorder=new Js;clip=null;timerHandle=null;elapsedSec=0;open(e,t){this.close();const a=document.createElement("div");a.className="studio-backdrop",a.id="arabic-room-audio-studio";let d=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",n="-12%",l=e.currentTtsHint??"",o="",c=!1;const u=()=>{a.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${s(e.label)}</b>
              ${Ge(e.currentAudioUrl)}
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
                      ${jt.map(f=>`<option value="${s(f.id)}" ${f.id===d?"selected":""}>${s(f.label)}</option>`).join("")}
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
      `,a.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),a.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&K.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const m=a.querySelector("#studio-tts-hint");m?.addEventListener("input",()=>{l=m.value}),a.querySelector("#ins-ana")?.addEventListener("click",()=>{l=(l?l+" ":"")+"{ph:ˈʔa.na|أَنَا}",u()}),a.querySelector("#ins-break")?.addEventListener("click",()=>{l=l+"{br:240}",u()}),a.querySelector("#ins-clear")?.addEventListener("click",()=>{l="",u()});const r=a.querySelector("#studio-voice-sel");r?.addEventListener("change",()=>{d=r.value}),a.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const f=jt.find(v=>v.id===d);f&&K.speakArabic("",f.gender,f.sampleUrl,!1)});const h=a.querySelector("#studio-rate-sel");h?.addEventListener("change",()=>{n=h.value}),a.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{o="Обработка и нормализация WAV…",u(),this.clip=await this.recorder.stop(),o="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(f){o=`Ошибка обработки записи: ${f.message}`}u();return}try{K.stop(),await this.recorder.start(),this.elapsedSec=0,o="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,u()},1e3),u()}catch(f){o=`Не удалось получить доступ к микрофону: ${f.message}`,u()}}),a.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){c=!0,o="Загрузка живой записи WAV в Supabase Storage…",u();try{const f=await ys({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=f,o="✓ Живая запись диктора сохранена и подключена к уроку!",c=!1,u(),t(f)}catch(f){c=!1,o=`Ошибка сохранения: ${f.message}`,u()}}});const p=a.querySelector("#studio-file-input");p?.addEventListener("change",async()=>{const f=p.files?.[0];if(f){c=!0,o=`Загрузка файла «${f.name}» в Supabase Storage…`,u();try{const v=(f.name.split(".").pop()||"mp3").toLowerCase(),_=await ys({fileOrBlob:f,ext:v,contentType:f.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=_,o="✓ Аудиофайл успешно загружен и привязан к уроку!",c=!1,u(),t(_)}catch(v){c=!1,o=`Ошибка загрузки файла: ${v.message}`,u()}}}),a.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{c=!0,o="Генерация озвучки через облачный Azure Neural TTS…",u();try{const f=`${e.kind}:${e.id}`,v=await Ft({item:f,tts_hint:l,voice_override:d,rate:n});if(v.errors.length)throw new Error(v.errors.join("; "));const _=v.urls[f];_&&(e.currentAudioUrl=_,e.currentTtsHint=l||null,K.speakArabic(e.arText,e.defaultGender||"m",_,!1),t(_)),c=!1,o="✓ Новая озвучка сгенерирована и воспроизводится!",u()}catch(f){c=!1,o=`Ошибка синтеза TTS: ${f.message}`,u()}})};document.body.appendChild(a),u()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const Ne=new Hi;class Wi{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,t){const a=t.profile?.role;if(a!=="admin"&&a!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const d=a==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const n=await _s();if(!this.selectedLessonId&&n.lessons.length>0){const o=n.lessons.find(c=>c.lesson_type==="standard")||n.lessons[0];this.selectedLessonId=o.id}const l=async()=>{const o=await _s(),c=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",d],["sources","🕌 Исламские источники",d],["translations","🌍 Переводы",d],["import","📥 Массовый импорт (Dry-Run)",d],["stats","📊 Статистика и роли",d]];e.innerHTML=`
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
            ${c.filter(([,,m])=>m).map(([m,r])=>`<button type="button" class="ltab ${this.tab===m?"active":""}" data-admin-tab="${m}">${r}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>t.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>t.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>t.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(m=>{m.addEventListener("click",()=>{K.stop(),this.tab=m.dataset.adminTab||"lesson_studio",this.flash=null,l()})});const u=e.querySelector("#admin-tab-slot");u&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(u,o,d,t,l):this.tab==="tree"?this.renderTreeTab(u,o,t,l):this.tab==="sources"?await this.renderSourcesTab(u,o.lessons,t.profile?.id||null,l):this.tab==="translations"?await this.renderTranslationsTab(u,l):this.tab==="import"?this.renderImportTab(u,o.lessons,t,l):this.tab==="stats"&&await this.renderStatsTab(u,t.profile?.id||"",o.levels,l))};await l()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${s(n.message)}</p></div>`}}async renderLessonStudioTab(e,t,a,d,n){if(!t.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const l=t.lessons.find(p=>p.id===this.selectedLessonId)||t.lessons[0];this.selectedLessonId=l.id,this.bundle=await Ut(l,!0);const o=this.bundle,u=o.sections.find(p=>p.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${t.lessons.map(p=>`<option value="${p.id}" ${p.id===l.id?"selected":""}>[${p.status.toUpperCase()}] #${p.id} · ${s(p.title)}</option>`).join("")}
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
            ${jt.map(p=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${s(p.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${s(p.sampleUrl)}">${re} Слушать</button>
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
            ${Object.entries(u).map(([p,f])=>`
              <div class="row" style="gap:6px;padding:6px 10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <button type="button" class="icon-btn" data-quick-play="${s(f)}" title="Слушать">${re}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${s(p)}</span>
                ${f.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${s(p)}" data-alpha-url="${s(f)}">🎙</button>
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
          ${o.lines.map(p=>`
            <div class="admin-item-row">
              <div style="flex:1;min-width:260px">
                <div class="row" style="gap:8px;margin-bottom:4px">
                  <span class="badge">Реплика #${p.sort} · ${p.voice==="f"?"Жен.":"Муж."}</span>
                  ${Ge(p.audio_url)}
                  ${p.tts_hint?`<span class="badge" title="${s(p.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${s(p.ar_vocalized)}</div>
                <div class="small muted">${s(p.ru)}</div>
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-line="${p.id}" title="Слушать текущую запись">${re}</button>
                <button type="button" class="btn gold sm" data-studio-line="${p.id}">🎙 Аудиостудия</button>
                ${a?`<button type="button" class="btn outline sm" data-del-line="${p.id}" title="Удалить реплику">✕</button>`:""}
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
                    ${o.sections.filter(p=>p.kind==="dialog"||p.kind==="text").map(p=>`<option value="${p.id}">${s(p.title)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${t.characters.map(p=>`<option value="${p.id}" data-gender="${p.gender}">${s(p.name_ru)} (${s(p.name_ar)})</option>`).join("")}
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
          ${o.words.map(p=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:8px;margin-bottom:2px">
                  ${p.part_of_speech?`<span class="badge">${s(yt(p.part_of_speech))}</span>`:""}
                  ${p.root?`<span class="badge ar">${s(p.root)}</span>`:""}
                  ${Ge(p.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${s(p.ar_vocalized)}</span>
                  <span>— <b>${s(p.ru)}</b></span>
                  ${p.transcription?`<span class="small muted">[${s(p.transcription)}]</span>`:""}
                </div>
                ${p.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${p.examples.map(f=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${s(f.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${f.id}" data-we-ar="${s(f.ar_vocalized)}" data-we-url="${s(f.audio_url||"")}">🎙 пример</button>
                                </span>`).join("")}
                       </div>`:""}
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-word="${p.id}" title="Слушать слово">${re}</button>
                <button type="button" class="btn gold sm" data-studio-word="${p.id}">🎙 Аудиостудия</button>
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
          ${o.exercises.map(p=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:6px;margin-bottom:2px">
                  <span class="badge">${s(p.type)} · ${s(p.skill)}</span>
                  ${p.audio_url?Ge(p.audio_url):""}
                </div>
                <div style="font-weight:700">${s(p.prompt_ru)}</div>
                ${p.prompt_ar?`<div class="ar" style="font-size:21px">${s(p.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${p.audio_url?`<button type="button" class="icon-btn" data-quick-play="${s(p.audio_url)}">${re}</button>`:""}
                <button type="button" class="btn gold sm" data-studio-ex="${p.id}">🎙 Аудио</button>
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
    `;const m=e.querySelector("#adm-lesson-picker");m?.addEventListener("change",()=>{this.selectedLessonId=Number(m.value),n()});const r=e.querySelector("#adm-lesson-status");r?.addEventListener("change",async()=>{const p=r.value,{error:f}=await x.from("lessons").update({status:p}).eq("id",l.id);f?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${f.message}`:(this.flash=`Статус урока обновлён на «${p}».`,await d.onCurriculumChanged()),n()});const h=async p=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await n();try{const f=await Ft({lesson_id:l.id,force:p});this.flash=f.errors.length?`Озвучено: ${f.done}, ошибки: ${f.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${f.done}!`,await d.onCurriculumChanged()}catch(f){this.flash=`Ошибка пакетной озвучки: ${f.message}`}await n()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>h(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>h(!0)),e.querySelectorAll("[data-audition-url]").forEach(p=>{p.addEventListener("click",()=>{K.speakArabic("","m",p.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(p=>{p.addEventListener("click",()=>{K.speakArabic("","m",p.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.openAlphaStudio||"",v=p.dataset.alphaUrl||null;Ne.open({kind:"alpha",id:`l${l.id}_${f}`,label:`Буква / слог «${f}»`,arText:f,currentAudioUrl:v,lessonId:l.id,alphaKey:f},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-play-line]").forEach(p=>{p.addEventListener("click",()=>{const f=o.lines.find(v=>v.id===Number(p.dataset.playLine));f&&K.speakArabic(f.ar_vocalized,f.voice,f.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(p=>{p.addEventListener("click",()=>{const f=o.lines.find(v=>v.id===Number(p.dataset.studioLine));f&&Ne.open({kind:"l",id:f.id,label:`Реплика #${f.sort}`,arText:f.ar_vocalized,currentAudioUrl:f.audio_url,currentTtsHint:f.tts_hint,defaultGender:f.voice,lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-del-line]").forEach(p=>{p.addEventListener("click",async()=>{const f=Number(p.dataset.delLine);await x.from("dialog_lines").delete().eq("id",f),await Le(l.id),this.flash="Реплика удалена.",n()})}),e.querySelectorAll("[data-play-word]").forEach(p=>{p.addEventListener("click",()=>{const f=o.words.find(v=>v.id===Number(p.dataset.playWord));f&&K.speakArabic(f.ar_vocalized,"m",f.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(p=>{p.addEventListener("click",()=>{const f=o.words.find(v=>v.id===Number(p.dataset.studioWord));f&&Ne.open({kind:"w",id:f.id,label:`Слово «${f.ru}»`,arText:f.ar_vocalized,currentAudioUrl:f.audio_url,currentTtsHint:f.tts_hint,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-we]").forEach(p=>{p.addEventListener("click",()=>{const f=Number(p.dataset.studioWe),v=p.dataset.weAr||"",_=p.dataset.weUrl||null;Ne.open({kind:"we",id:f,label:"Пример к слову",arText:v,currentAudioUrl:_,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-ex]").forEach(p=>{p.addEventListener("click",()=>{const f=o.exercises.find(_=>_.id===Number(p.dataset.studioEx));if(!f)return;const v=String(f.payload?.tts_text||f.prompt_ar||"");Ne.open({kind:"ex",id:f.id,label:`Упражнение #${f.sort}`,arText:v||f.prompt_ru,currentAudioUrl:f.audio_url,currentTtsHint:typeof f.payload?.tts_text=="string"?f.payload.tts_text:null,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async p=>{p.preventDefault();const f=new FormData(p.currentTarget),v=(o.lines[o.lines.length-1]?.sort??0)+1,{error:_}=await x.from("dialog_lines").insert({lesson_id:l.id,section_id:f.get("section_id")?Number(f.get("section_id")):null,character_id:f.get("character_id")?Number(f.get("character_id")):null,speaker_slot:String(f.get("speaker_slot")||"a"),voice:String(f.get("voice")||"m"),ar_vocalized:String(f.get("ar_vocalized")||"").trim(),ru:String(f.get("ru")||"").trim(),tts_hint:String(f.get("tts_hint")||"").trim()||null,sort:v});this.flash=_?`Ошибка: ${_.message}`:"✓ Реплика добавлена в урок!",_||await Le(l.id),n()}),e.querySelector("#form-add-word")?.addEventListener("submit",async p=>{p.preventDefault();const f=new FormData(p.currentTarget),{data:v,error:_}=await x.from("words").insert({ar_vocalized:String(f.get("ar_vocalized")||"").trim(),ru:String(f.get("ru")||"").trim(),transcription:String(f.get("transcription")||"").trim()||null,root:String(f.get("root")||"").trim()||null,plural_ar:String(f.get("plural_ar")||"").trim()||null,part_of_speech:String(f.get("part_of_speech")||"noun"),gender:String(f.get("gender")||"")||null,grammar_notes:String(f.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(_||!v){this.flash=`Ошибка сохранения слова: ${_?.message||""}`,n();return}await x.from("lesson_words").insert({lesson_id:l.id,word_id:v.id,is_new:!0,sort:o.words.length+1}),await Le(l.id),this.flash="✓ Слово добавлено в словарь урока!",n()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async p=>{p.preventDefault();const f=new FormData(p.currentTarget),v=String(f.get("options_pipe")||"").split("|").map(w=>w.trim()).filter(Boolean),_=String(f.get("type")||"ar2ru"),b=String(f.get("prompt_ar")||"").trim()||null,L={options:v,correct:0};_==="listen_pick"&&b&&(L.tts_text=b);const{error:k}=await x.from("exercises").insert({lesson_id:l.id,type:_,skill:String(f.get("skill")||"grammar_vocab"),prompt_ru:String(f.get("prompt_ru")||"").trim(),prompt_ar:_==="listen_pick"?null:b,payload:L,explanation:String(f.get("explanation")||"").trim()||null,status:"published",sort:o.exercises.length+1});this.flash=k?`Ошибка: ${k.message}`:"✓ Упражнение создано!",k||await Le(l.id),n()})}renderTreeTab(e,t,a,d){e.innerHTML=`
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
          ${t.levels.map(n=>{const l=t.modules.filter(o=>o.level_id===n.id);return`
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
                  ${l.map(o=>{const c=t.chapters.filter(u=>u.module_id===o.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${s(o.title)} <span class="badge">${o.status}</span></div>
                          ${c.map(u=>{const m=t.lessons.filter(r=>r.chapter_id===u.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${s(u.title)}:</span>
                                  ${m.map(r=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${r.id}">
                                           ${s(r.title)} [${r.status}]
                                         </button>`).join("")}
                                </div>
                              `}).join("")}
                        </div>
                      `}).join("")}
                </div>
              `}).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-lv-status]").forEach(n=>{n.addEventListener("change",async()=>{const l=n.value,o=n.dataset.lvTitle||"Уровень";await x.from("levels").update({status:l}).eq("id",Number(n.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=l==="published"?`✓ «${o}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${o}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await a.onCurriculumChanged(),d()})}),e.querySelectorAll("[data-jump-lesson]").forEach(n=>{n.addEventListener("click",()=>{this.selectedLessonId=Number(n.dataset.jumpLesson),this.tab="lesson_studio",d()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),o=Number(l.get("number")||1),{error:c}=await x.from("modules").insert({level_id:Number(l.get("level_id")),number:o,title:String(l.get("title")||"").trim(),title_ar:String(l.get("title_ar")||"").trim()||null,status:String(l.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Модуль создан!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),o=Number(l.get("number")||1),{error:c}=await x.from("chapters").insert({module_id:Number(l.get("module_id")),number:o,title:String(l.get("title")||"").trim(),theme:String(l.get("theme")||"").trim()||null,status:String(l.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Глава создана!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),o=Number(l.get("number")||1),c=String(l.get("lesson_type")||"standard"),{data:u,error:m}=await x.from("lessons").insert({chapter_id:Number(l.get("chapter_id")),number:o,title:String(l.get("title")||"").trim(),title_ar:String(l.get("title_ar")||"").trim()||null,lesson_type:c,status:"draft",sort:o}).select("id").single();if(m||!u){this.flash=`Ошибка: ${m?.message||""}`,d();return}await x.from("lesson_sections").insert([{lesson_id:u.id,kind:c==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:u.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:u.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:u.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:u.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=u.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await a.onCurriculumChanged(),d()})}async renderSourcesTab(e,t,a,d){const{sources:n,links:l}=await Ci();e.innerHTML=`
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
        ${n.map(o=>{const c=l.filter(m=>m.source_id===o.id).map(m=>t.find(r=>r.id===m.lesson_id)?.title||`Урок #${m.lesson_id}`),u=o.source_type==="quran"&&o.surah_number&&o.ayah_from?`${String(o.surah_number).padStart(3,"0")}${String(o.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${o.verification_status==="verified"?"ok":"warn"}">
                      ${o.verification_status==="verified"?"✓ Проверено редактором":o.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${s(o.source_type)}</span>
                    ${Ge(o.audio_url)}
                  </div>
                  <div class="row">
                    ${o.audio_url?`<button type="button" class="icon-btn" data-play-src="${s(o.audio_url)}">${re}</button>`:""}
                    ${u?`<button type="button" class="btn outline sm" data-mirror-husary="${s(o.id)}" data-ayah-code="${u}">
                             🕌 Загрузить чтение аль-Хусари (${u})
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
    `,e.querySelectorAll("[data-play-src]").forEach(o=>{o.addEventListener("click",()=>{K.speakArabic("","m",o.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.mirrorHusary||"",u=o.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${u}) в наш Supabase Storage…`,await d();try{const m=await Ft({quran_sources:[{source_id:c,ayah_code:u}]});this.flash=m.errors.length?`Ошибка загрузки: ${m.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${u}) сохранена в Supabase Storage!`}catch(m){this.flash=`Ошибка: ${m.message}`}await d()})}),e.querySelectorAll("[data-studio-src]").forEach(o=>{o.addEventListener("click",()=>{const c=n.find(u=>u.id===o.dataset.studioSrc);c&&Ne.open({kind:"source",id:c.id,label:c.title,arText:c.ar_text,currentAudioUrl:c.audio_url,disableAiTts:c.source_type==="quran"},()=>d())})}),e.querySelectorAll("[data-verify-form]").forEach(o=>{o.addEventListener("submit",async c=>{c.preventDefault();const u=o.dataset.verifyForm||"",m=new FormData(o),{error:r}=await x.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:a,reviewed_at:new Date().toISOString(),reviewer_notes:String(m.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",u);this.flash=r?`Ошибка верификации: ${r.message}`:"✓ Источник верифицирован и разрешён к публикации!",d()})}),e.querySelectorAll("[data-set-draft]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.setDraft||"",{error:u}=await x.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",c);this.flash=u?`Ошибка: ${u.message}`:"Источник переведён в статус Draft.",d()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.currentTarget),m={source_type:String(c.get("source_type")||"quran"),title:String(c.get("title")||"").trim(),ar_text:String(c.get("ar_text")||"").trim(),ru_translation:String(c.get("ru_translation")||"").trim(),surah_number:c.get("surah_number")?Number(c.get("surah_number")):null,surah_name_ru:String(c.get("surah_name_ru")||"").trim()||null,ayah_from:c.get("ayah_from")?Number(c.get("ayah_from")):null,ayah_to:c.get("ayah_from")?Number(c.get("ayah_from")):null,collection_name:String(c.get("collection_name")||"").trim()||null,hadith_number:String(c.get("hadith_number")||"").trim()||null,authenticity_grade:String(c.get("authenticity_grade")||"")||null,bibliography_ref:String(c.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:r,error:h}=await x.from("islamic_sources").insert(m).select("id").single();if(h||!r){this.flash=`Ошибка сохранения источника: ${h?.message||""}`,d();return}const p=Number(c.get("lesson_id")||0);p>0&&await x.from("content_source_links").insert({source_id:r.id,lesson_id:p,target_type:"lesson",target_id:p}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",d()})}async renderTranslationsTab(e,t){const{languages:a,translations:d}=await Ri();e.innerHTML=`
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
    `,e.querySelectorAll("[data-toggle-lang]").forEach(n=>{n.addEventListener("change",async()=>{await x.from("languages").update({is_active:n.checked}).eq("code",n.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",t()})}),e.querySelectorAll("[data-tr-entity]").forEach(n=>{n.addEventListener("change",async()=>{await x.from("translations").update({status:n.value,updated_at:new Date().toISOString()}).eq("entity_type",n.dataset.trEntity||"").eq("entity_id",n.dataset.trId||"").eq("field",n.dataset.trField||"").eq("lang",n.dataset.trLang||""),this.flash="Статус перевода обновлён.",t()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),{error:o}=await x.from("translations").upsert({lang:String(l.get("lang")),entity_type:String(l.get("entity_type")),entity_id:String(l.get("entity_id")).trim(),field:String(l.get("field")).trim(),text:String(l.get("text")).trim(),status:String(l.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=o?`Ошибка: ${o.message}`:"✓ Перевод сохранён!",t()})}renderImportTab(e,t,a,d){const n=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),l=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
    `;const o=e.querySelector("#imp-lesson"),c=e.querySelector("#imp-kind"),u=e.querySelector("#imp-format"),m=e.querySelector("#imp-textarea");o?.addEventListener("change",()=>{this.selectedLessonId=Number(o.value)}),c?.addEventListener("change",()=>{this.importKind=c.value,this.dryRunReport=null,d()}),u?.addEventListener("change",()=>{this.importFormat=u.value,this.dryRunReport=null,d()}),m?.addEventListener("input",()=>{this.importRawText=m.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?l:n,this.dryRunReport=null,d()});const r=e.querySelector("#imp-file");r?.addEventListener("change",async()=>{const h=r.files?.[0];h&&(this.importFormat=h.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await h.text(),this.dryRunReport=null,d())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=Bi(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(h){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${h.message}`}d()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const h=await Di(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${h}!`,this.dryRunReport=null,await a.onCurriculumChanged()}catch(h){this.flash=`Ошибка записи в БД: ${h.message}`}d()}})}async renderStatsTab(e,t,a,d){const{profiles:n,counts:l}=await zi(),o=a.filter(c=>c.status==="published").sort((c,u)=>c.number-u.number);e.innerHTML=`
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
                <b>${s(c.full_name||"Без имени")}</b>
                <div class="small muted">ID: ${s(c.id.slice(0,8))}… · XP: ${c.xp} · Серия: ${c.streak} дн.</div>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap">
                <select class="admin-select" data-level-user="${s(c.id)}" data-level-uname="${s(c.full_name||"Ученик")}" style="width:auto">
                  ${o.map(u=>`<option value="${u.id}" ${u.id===c.current_level_id?"selected":""}>${s(u.title)}</option>`).join("")}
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
    `,e.querySelectorAll("[data-level-user]").forEach(c=>{c.addEventListener("change",async()=>{const u=c.dataset.levelUser||"",m=c.dataset.levelUname||"Ученик",r=Number(c.value||0),h=o.find(p=>p.id===r)?.title||"выбранный уровень";if(!(!u||!r)){if(!window.confirm(`Перевести пользователя «${m}» на «${h}»?`)){d();return}try{await ia(u,r),this.flash=`✓ Пользователь «${m}» переведён на «${h}».`}catch(p){this.flash=`Ошибка изменения уровня: ${p.message}`}d()}})}),e.querySelectorAll("[data-role-user]").forEach(c=>{c.addEventListener("change",async()=>{try{await Ni(c.dataset.roleUser||"",c.value),this.flash="Роль пользователя успешно обновлена."}catch(u){this.flash=`Ошибка изменения роли: ${u.message}`}d()})})}}function Ui(i){return/[\u0600-\u06FF]/.test(i)&&!/[A-Za-zА-Яа-яЁё]/.test(i)&&i.includes("→")?i.replace(/→/g,"←"):i}const Vi=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],Gi=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function la(i){const e=[...i];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function it(i,e=t=>String(t)){if(i.length<2)return[...i];const t=i.map(e);if(new Set(t).size<2)return[...i];for(let a=0;a<12;a++){const d=la(i);if(d.some((n,l)=>e(n)!==t[l]))return d}return[...i.slice(1),i[0]]}function Bt(i){return/[\u0600-\u06FF]/.test(i)}function Ki(i){return/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(i)}const Qi=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;function Mt(i,e,t=22){if(!Bt(i))return s(i);const a=Ui(ae(i,e));if(!Ki(a))return`<span class="ar" dir="rtl" style="font-size:${t}px">${s(a)}</span>`;let d="",n=0;for(const l of a.matchAll(Qi)){const o=l.index??0;o>n&&(d+=s(a.slice(n,o))),d+=`<span class="ar-inline" dir="rtl">${s(l[0])}</span>`,n=o+l[0].length}return n<a.length&&(d+=s(a.slice(n))),d}function Ji(i){const e=F.prefs.lang,t={ar2ru:"ex_type_ar2ru",ru2ar:"ex_type_ru2ar",listen_pick:"ex_type_listen",build_sentence:"ex_type_build",fill_blank:"ex_type_fill",compose_sentence:"ex_type_compose",matching:"ex_type_match",grammar_choice:"ex_type_grammar",dialog_comprehension:"ex_type_dlg_comp",reading_comprehension:"ex_type_read_comp",translate_sentence:"ex_type_translate",writing_prompt:"ex_type_writing",pronunciation_repeat:"ex_type_pron"};return t[i]?A(e,t[i]):i}class Ze{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;shuffledOptions=[];shuffledCorrectIdx=0;tilesPool=[];hintWordsPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,t){const a=t.exercises;if(!a.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(a[0],t.finalCheckMode);const d=()=>{if(this.index>=a.length){this.renderSummary(e,a.length,t,()=>{this.mount(e,t)});return}const n=a[this.index],l=Math.round(this.index/a.length*100),o=t.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${o?s(A(F.prefs.lang,"ex_final_badge")):s(Ji(n.type))}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} / ${a.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${l}%"></i></div>

          <h3 class="ex-prompt">${s(n.prompt_ru)}</h3>

          ${this.renderPromptStimulus(n,t)}
          ${this.renderInteractiveArea(n,t)}
          ${this.renderFeedbackAndActions(n,t,a.length)}
        </div>
      `,this.bindEvents(e,n,t,d),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};d()}prepareQuestion(e,t){this.answered=null,this.lastExpected="",this.selectedOption=null,this.shuffledOptions=[],this.shuffledCorrectIdx=0,this.tilesPool=[],this.hintWordsPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const a=e.payload;if(Array.isArray(a.options)){const d=a.options.map(u=>String(u)),n=Number(a.correct??0),l=d.map((u,m)=>({text:u,origIdx:m})),o=l.length>1?la(l):l;this.shuffledOptions=o.map(u=>u.text);const c=o.findIndex(u=>u.origIdx===n);this.shuffledCorrectIdx=c>=0?c:0}if(e.type==="build_sentence"||e.type==="compose_sentence"){const d=a.target_tokens||[],n=a.distractors||[];this.tilesPool=it([...d,...n])}else if(e.type==="dictation"){const d=a.tiles||[];this.tilesPool=t?[]:it(d)}else if(e.type==="matching"){const d=a.pairs||[];this.matchRightPool=it(d.map(n=>n.right))}if(!t&&(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt")&&Array.isArray(a.hint_words)){const d=a.hint_words.map(n=>String(n).trim()).filter(Boolean);this.hintWordsPool=it(d)}if(e.type==="listen_pick"||e.type==="dictation"){const d=String(a.tts_text||e.prompt_ar||"");(d||e.audio_url)&&window.setTimeout(()=>{K.speakArabic(d,"m",e.audio_url)},220)}}renderPromptStimulus(e,t){const a=n=>A(F.prefs.lang,n),d=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const n=String(d.tts_text||e.prompt_ar||"");return`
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
      `}return""}renderInteractiveArea(e,t){const a=e.payload,d=this.answered!==null;if(Array.isArray(a.options)){const n=this.shuffledOptions.length?this.shuffledOptions:a.options,l=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(a.correct??0);return`
        <div class="options-grid">
          ${n.map((o,c)=>{let u="opt-btn";this.selectedOption===c&&(u+=" selected"),d&&!t.finalCheckMode&&(c===l?u+=" correct":c===this.selectedOption&&(u+=" wrong"));const m=Mt(o,t.harakatMode,22);return`<button type="button" class="${u}" data-opt="${c}" ${d?"disabled":""}>${m}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((n,l)=>`<button type="button" class="word-tile active" data-unpick="${l}" ${d?"disabled":""}>${s(ae(this.tilesPool[n],t.harakatMode))}</button>`).join(""):`<span class="small muted" dir="ltr">${s(A(F.prefs.lang,"ex_tap_order"))}</span>`}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((n,l)=>{const o=this.builtIndices.includes(l);return`<button type="button" class="word-tile ${o?"used":""}" data-pick-tile="${l}" ${o||d?"disabled":""}>${s(ae(n,t.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const n=a.pairs||[],l=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${n.map((o,c)=>{const u=this.matchedPairs.has(c);return`
                  <button type="button" class="match-item ${this.matchLeftPick===c?"active":""} ${u?"matched":""}" data-match-left="${c}" ${d?"disabled":""}>
                    ${Mt(o.left,t.harakatMode,21)}
                    ${u?`<span class="match-tag">#${c+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((o,c)=>{let u=null;for(const[m,r]of this.matchedPairs.entries())r===c&&(u=m+1);return`
                  <button type="button" class="match-item ${l.has(c)?"matched":""}" data-match-right="${c}" ${d?"disabled":""}>
                    ${u?`<span class="match-tag">#${u}</span>`:""}
                    ${Mt(o,t.harakatMode,21)}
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

          ${e.type==="dictation"&&this.tilesPool.length?`<div class="small muted" style="margin-top:10px">${s(A(F.prefs.lang,"ex_syllables_label"))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool.map(l=>`<button type="button" class="word-tile" data-insert-syllable="${s(l)}" ${d?"disabled":""}><span class="ar">${s(l)}</span></button>`).join("")}
                 </div>`:""}

          ${n.length?`<div class="small muted" style="margin-top:10px">${s(A(F.prefs.lang,"ex_hint_words_label"))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${n.map(l=>`<button type="button" class="word-tile" data-insert-word="${s(l)}" ${d?"disabled":""}><span class="ar">${s(l)}</span></button>`).join("")}
                 </div>`:""}

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen?"open":""}>
            <summary class="small muted" style="cursor:pointer;user-select:none">${s(A(F.prefs.lang,"ex_kbd"))}</summary>
            <div class="ar-kbd" dir="rtl">
              ${Vi.map(l=>`<button type="button" class="kbd-key ar" data-kbd="${l}" ${d?"disabled":""}>${l}</button>`).join("")}
              ${Gi.map(l=>`<button type="button" class="kbd-key ar" title="${s(l.title)}" data-kbd="${l.char}" ${d?"disabled":""}>${l.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${d?"disabled":""}>${s(A(F.prefs.lang,"ex_space"))}</button>
              <button type="button" class="kbd-key" data-kbd="BACK" ${d?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" data-kbd="CLEAR" ${d?"disabled":""}>${s(A(F.prefs.lang,"ex_clear"))}</button>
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
      `}return""}renderFeedbackAndActions(e,t,a){const d=l=>A(F.prefs.lang,l),n=this.canSubmitCurrent(e);return this.answered===null?`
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
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">${s(d("ex_right_answer"))}: <b class="${Bt(this.lastExpected)?"ar":""}">${s(this.lastExpected)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${s(e.explanation)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${s(this.index+1<a?d("quiz_next"):d("ex_show_result"))}
        </button>
      </div>
    `}canSubmitCurrent(e){const t=e.payload;if(Array.isArray(t.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const a=t.pairs||[];return this.matchedPairs.size===a.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const t=e.payload;let a=!1,d="",n="";if(Array.isArray(t.options)){const l=this.shuffledOptions.length?this.shuffledOptions:t.options,o=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(t.correct??0);d=this.selectedOption!==null?l[this.selectedOption]:"—",n=l[o]??"",a=this.selectedOption===o}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const l=(t.target_tokens||[]).join(" ");d=this.builtIndices.map(o=>this.tilesPool[o]).join(" "),n=l,a=Se(d)===Se(l)}else if(e.type==="matching"){const l=t.pairs||[];a=l.every((o,c)=>{const u=this.matchedPairs.get(c);return u!==void 0&&this.matchRightPool[u]===o.right}),d=a?"Все пары верны":"Допущена ошибка в сопоставлении пар",n=l.map(o=>`${o.left} → ${o.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const l=t.accepted||[];d=this.textAnswer.trim(),n=l[0]||"";const o=Se(d);a=l.some(c=>Se(c)===o)}else if(e.type==="writing_prompt"){const l=Number(t.min_words||2),o=t.required_any||[];d=this.textAnswer.trim(),n=String(t.sample_answer||"");const c=Se(d),u=c.split(" ").filter(Boolean).length,m=o.length===0||o.some(r=>c.includes(Se(r)));a=u>=l&&m}else e.type==="pronunciation_repeat"&&(a=!0);this.answered=a,this.lastExpected=n,a?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:d,expected:n,explanation:e.explanation})}bindEvents(e,t,a,d){e.querySelectorAll("[data-play-stimulus]").forEach(u=>{u.addEventListener("click",()=>{K.speakArabic(u.dataset.playStimulus||"","m",t.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(u=>{u.addEventListener("click",()=>{this.selectedOption=Number(u.dataset.opt),d()})}),e.querySelectorAll("[data-pick-tile]").forEach(u=>{u.addEventListener("click",()=>{this.builtIndices.push(Number(u.dataset.pickTile)),d()})}),e.querySelectorAll("[data-unpick]").forEach(u=>{u.addEventListener("click",()=>{this.builtIndices.splice(Number(u.dataset.unpick),1),d()})}),e.querySelectorAll("[data-match-left]").forEach(u=>{u.addEventListener("click",()=>{const m=Number(u.dataset.matchLeft);this.matchedPairs.has(m)?this.matchedPairs.delete(m):this.matchLeftPick=m,d()})}),e.querySelectorAll("[data-match-right]").forEach(u=>{u.addEventListener("click",()=>{const m=Number(u.dataset.matchRight);if(this.matchLeftPick!==null){for(const[r,h]of this.matchedPairs.entries())h===m&&this.matchedPairs.delete(r);this.matchedPairs.set(this.matchLeftPick,m),this.matchLeftPick=null,d()}})});const n=e.querySelector("#ar-input"),l=e.querySelector("#ar-kbd-details");l&&l.addEventListener("toggle",()=>{this.keyboardOpen=l.open});const o=(u,m)=>{if(this.textAnswer=u,n){n.value=u;const h=m??u.length;n.focus();try{n.setSelectionRange(h,h)}catch{}}const r=e.querySelector("#ex-submit");r&&(r.disabled=!this.canSubmitCurrent(t))};n&&n.addEventListener("input",()=>{this.textAnswer=n.value;const u=e.querySelector("#ex-submit");u&&(u.disabled=!this.canSubmitCurrent(t))}),e.querySelectorAll("[data-insert-word]").forEach(u=>{u.addEventListener("mousedown",m=>m.preventDefault()),u.addEventListener("click",()=>{const m=(u.dataset.insertWord||"").trim();if(!m)return;const r=n?n.value:this.textAnswer,h=n?n.selectionStart??r.length:r.length,p=n?n.selectionEnd??r.length:r.length,f=r.slice(0,h),v=r.slice(p),_=f.length>0&&!/\s$/.test(f),b=v.length===0||!/^\s/.test(v),L=`${_?" ":""}${m}${b?" ":""}`,k=f+L+v;o(k,f.length+L.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(u=>{u.addEventListener("mousedown",m=>m.preventDefault()),u.addEventListener("click",()=>{const m=u.dataset.insertSyllable||"";if(!m)return;const r=n?n.value:this.textAnswer,h=n?n.selectionStart??r.length:r.length,p=n?n.selectionEnd??r.length:r.length,f=r.slice(0,h),v=r.slice(p),_=f+m+v;o(_,f.length+m.length)})}),e.querySelectorAll("[data-kbd]").forEach(u=>{u.addEventListener("mousedown",m=>m.preventDefault()),u.addEventListener("click",()=>{const m=u.dataset.kbd||"",r=n?n.value:this.textAnswer,h=n?n.selectionStart??r.length:r.length,p=n?n.selectionEnd??r.length:r.length;if(m==="CLEAR"){o("",0);return}if(m==="BACK"){if(h!==p){const b=r.slice(0,h)+r.slice(p);o(b,h)}else if(h>0){const b=Array.from(r.slice(0,h));b.pop();const L=b.join("");o(L+r.slice(p),L.length)}return}const f=r.slice(0,h),v=r.slice(p),_=f+m+v;o(_,f.length+m.length)})});const c=e.querySelector("#rec-toggle");c&&c.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{await Bs(!1);const u=await navigator.mediaDevices.getUserMedia({audio:!0}),m=new MediaRecorder(u),r=[];m.ondataavailable=h=>r.push(h.data),m.onstop=()=>{u.getTracks().forEach(p=>p.stop());const h=new Blob(r,{type:m.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(h),d()},this.mediaRecorder=m,m.start(),c.textContent="■ Остановить запись"}catch{c.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(t),a.finalCheckMode&&(this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],!0)),d()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],a.finalCheckMode),d(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,t,a,d){const n=t>0?Math.round(this.correctCount/t*100):100,l=n>=90;a.onComplete&&a.onComplete(n,this.mistakes);const o=F.prefs.lang,c=u=>A(o,u);e.innerHTML=`
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${l?"ok":"warn"}">
          ${s(a.finalCheckMode?c(l?"ex_golden_badge":"ex_check_done_badge"):c("ex_practice_done_badge"))}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${n}%</div>
        <p class="muted" style="margin:0 0 16px">
          ${s(c("ex_correct_of").replace("{ok}",String(this.correctCount)).replace("{tot}",String(t)))}
          ${a.finalCheckMode&&!l?` ${s(c("ex_golden_hint"))}`:""}
        </p>
        <div class="row" style="justify-content:center">
          <button type="button" class="btn" id="ex-restart">${s(c("srs_train_again"))}</button>
        </div>
      </div>

      ${this.mistakes.length?`
        <h3 style="margin:22px 0 10px">${s(c("ex_mistakes_title").replace("{n}",String(this.mistakes.length)))}</h3>
        <div class="list-stack">
          ${this.mistakes.map(u=>`
            <div class="card">
              <div style="font-weight:700;margin-bottom:6px">${s(u.prompt)}</div>
              <div class="small muted">${s(c("ex_your_answer"))}: <span style="color:var(--danger)">${s(u.yours)}</span></div>
              <div class="small">${s(c("ex_correct_answer"))}: <b class="${Bt(u.expected)?"ar":""}">${s(u.expected)}</b></div>
              ${u.explanation?`<div class="small muted" style="margin-top:6px">${s(u.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",()=>{a.onRestart?a.onRestart():d()})}}const ws='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',$s='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',xs='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',ks='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',Ss='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',Xi='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',ra='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',oa='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',Yi='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',Zi='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',en='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',tn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',sn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',me='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',Dt='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function Ls(i){const e=F.prefs.lang;return i==="placement"?A(e,"ex_scope_placement"):i==="chapter"?A(e,"ex_scope_chapter"):i==="module"?A(e,"ex_scope_module"):i==="level"?A(e,"ex_scope_level"):A(e,"ex_scope_custom")}async function Es(i){const e=F.prefs.lang,t=`exams_snap:${i||"anon"}:${e}`;if(!ie())return await we(t)??{exams:[],attempts:[],levels:[]};try{const[a,d,n,l,o]=await Promise.all([x.from("exams").select("*").order("created_at",{ascending:!0}),x.from("levels").select("*").order("number"),x.from("modules").select("id, level_id, status"),x.from("chapters").select("id, module_id, status"),i?x.from("exam_attempts").select("*").eq("student_id",i).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(a.error)throw a.error;const c=(d.data??[]).filter(b=>b.status==="published"),u=new Set(c.map(b=>b.id)),m=new Set((n.data??[]).filter(b=>b.status==="published"&&u.has(b.level_id)).map(b=>b.id)),r=new Set((l.data??[]).filter(b=>b.status==="published"&&m.has(b.module_id)).map(b=>b.id)),h=(a.data??[]).filter(b=>b.status==="published"&&(b.level_id===null||u.has(b.level_id))&&(b.module_id===null||m.has(b.module_id))&&(b.chapter_id===null||r.has(b.chapter_id))),p=F.prefs.lang;let f=h,v=c;if(p!=="ru"&&(h.length>0||c.length>0)){const b=[...h.map(k=>k.id),...c.map(k=>String(k.id))],{data:L}=await x.from("translations").select("entity_type, entity_id, field, text").eq("lang",p).eq("status","published").in("entity_type",["exam","level"]).in("entity_id",b);if(L?.length){const k=new Map;for(const w of L)w.text&&k.set(`${w.entity_type}:${w.entity_id}:${w.field}`,w.text);f=h.map(w=>({...w,title:k.get(`exam:${w.id}:title`)??w.title})),v=c.map(w=>({...w,title:k.get(`level:${w.id}:title`)??w.title}))}}const _={exams:f,attempts:o.data??[],levels:v};return tt(t,_),_}catch(a){const d=await we(t);if(d)return d;if(!ie())return{exams:[],attempts:[],levels:[]};throw a}}async function an(i){const{data:e,error:t}=await x.rpc("get_exam_questions",{p_exam_id:i});if(t)throw t;const a=e??[],d=F.prefs.lang;if(d==="ru"||!a.length)return a;const{data:n}=await x.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",d).eq("status","published").in("entity_id",a.map(o=>String(o.id)));if(!n?.length)return a;const l=new Map;for(const o of n)o.text&&l.set(`${o.entity_id}:${o.field}`,o.text);return a.map(o=>({...o,prompt_ru:l.get(`${o.id}:prompt_ru`)??l.get(`${o.id}:text`)??o.prompt_ru,explanation:l.get(`${o.id}:explanation`)??o.explanation,payload:Ds(o.payload,l.get(`${o.id}:payload_json`))}))}async function qs(i){const{data:e,error:t}=await x.rpc("submit_exam_attempt",{p_exam_id:i.examId,p_score_pct:i.scorePct,p_answers:i.mistakes,p_breakdown:i.breakdown,p_recommended_level_num:i.recommendedLevelNumber??null});if(t)throw t;return e}async function nn(i){const{error:e}=await x.rpc("apply_placement_level",{p_level_number:i});if(e)throw e}async function ln(i){const{data:e,error:t}=await x.from("exams").insert({scope:i.scope,title:i.title,level_id:i.level_id,module_id:i.module_id,chapter_id:i.chapter_id,group_id:i.group_id??null,student_ids:i.student_ids&&i.student_ids.length>0?i.student_ids:null,config:{question_count:i.question_count},time_limit_min:i.time_limit_min,pass_pct:i.pass_pct,status:i.status,created_by:i.created_by,show_results:!0}).select("id").single();if(t)throw t;return e?.id??null}async function rn(i){const{error:e}=await x.from("exams").delete().eq("id",i);if(e)throw e}async function on(i,e,t){const{data:a,error:d}=await x.rpc("count_exam_pool_questions",{p_level_id:i,p_module_id:e,p_chapter_id:t});if(d)throw d;return Number(a??0)}function dn(i,e,t=!0){const a={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}};let d=0,n=0,l=0,o=0,c=0,u=0,m=0,r=0;for(const _ of i){const b=Number(_.payload?.placement_tier??0),L=!e.has(_.prompt_ru);b===0?(n++,L&&d++,a.t0.total++,L&&a.t0.correct++):b===1?(o++,L&&l++,a.t1.total++,L&&a.t1.correct++):b===2?(u++,L&&c++,a.t2.total++,L&&a.t2.correct++):(r++,L&&m++,a.t35.total++,L&&a.t35.correct++)}let h=t?0:1,p=t?"Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.":"Рекомендуем начать с Уровня 1 (Начальный I), чтобы последовательно освоить приветствия, именное предложение, базовые диалоги и словарь.";(!t||n===0||d>=Math.ceil(n*.75))&&(t&&n>0&&(h=1,p="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I)."),o>0&&l>=Math.ceil(o*.75)&&(h=2,p="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",u>0&&c>=Math.ceil(u*.66)&&(h=3,p="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",r>0&&m>=3&&(h=m===r?5:4,p=h===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II)."))));const v=t&&n>0?[a.t0,a.t1,a.t2,a.t35]:[a.t1,a.t2,a.t35];return{recommendedLevelNumber:h,tierScores:v,summaryText:p}}class cn{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,t){this.stopTimer();const a=d=>A(F.prefs.lang,d);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(a("ex_loading"))}</p></div>`;try{let{exams:d,attempts:n,levels:l}=await Es(t.studentId);const o=t.profile?.role==="admin"||t.profile?.role==="teacher";let c=[];if(o&&t.studentId)try{c=(await aa(t.studentId,t.profile?.role==="admin")).filter(f=>!f.archived_at)}catch{c=[]}const u=async()=>{await t.onProfileUpdated();const p=await Es(t.studentId);d=p.exams,n=p.attempts,l=p.levels,h()},m=async p=>{const f=t.progression?.isExamUnlocked(p)??{unlocked:!0,reason:null};if(!f.unlocked){this.flash=f.reason||a("ex_card_locked_btn"),h();return}t.onClearFocusExam?.(),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(a("ex_preparing"))}</p></div>`;try{const v=await an(p.id);if(!v.length){this.flash=a("ex_no_questions"),h();return}this.activeExam=p,this.activeQuestions=v,this.remainingSec=p.time_limit_min*60,r()}catch(v){this.flash=`${a("ex_start_err")}: ${v.message}`,h()}},r=()=>{const p=this.activeExam;if(!p)return;this.stopTimer();const f=w=>{const $=Math.floor(Math.max(0,w)/60),N=Math.max(0,w)%60;return`${String($).padStart(2,"0")}:${String(N).padStart(2,"0")}`},v=l.some(w=>w.number===0),_=v?p.title:p.title.replace(/Уровни\s*0[–-]5/gi,"Уровни 1–5");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${s(a("ex_abort"))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${s(Ls(p.scope))}</span>
              ${p.scope!=="placement"?`<span class="badge warn">${s(a("ex_pass_pct"))}: ${p.pass_pct}%</span>`:`<span class="badge ok">${s(a("ex_placement_badge"))} (${v?"0":"1"}–5)</span>`}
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
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),K.stop(),this.activeExam=null,h()});let b=!1;const L=async(w,$)=>{if(b)return;b=!0,this.stopTimer();const N=e.querySelector("#exam-runner-slot");if(!N)return;if(p.scope==="placement"){try{localStorage.setItem("ar_placement_done","1")}catch{}const P=new Set($.map(E=>E.prompt)),R=l.some(E=>E.number===0),T=dn(this.activeQuestions,P,R),y=l.find(E=>E.number===T.recommendedLevelNumber);if(t.studentId)try{await qs({examId:p.id,scorePct:w,mistakes:$.map(E=>({prompt:E.prompt,yours:E.yours,expected:E.expected})),breakdown:{tiers:T.tierScores},recommendedLevelNumber:T.recommendedLevelNumber}),await t.onProfileUpdated()}catch{}const S=document.createElement("div");S.className="card",S.style.marginBottom="16px",S.style.borderColor="var(--brand)",S.innerHTML=`
              <span class="badge ok">${s(a("ex_diag_result"))}</span>
              <h2 style="margin:8px 0 6px">
                ${s(a("ex_diag_rec_start"))}: ${s(y?y.title:`L${T.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${s(T.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${T.tierScores.map(E=>{const B=E.total>0?Math.round(E.correct/E.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${s(E.label)}</span>
                          <b>${E.correct} ${s(a("ex_diag_of"))} ${E.total} (${B}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${B}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${t.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ${s(a("ex_diag_apply").replace("{lv}",y?y.title:`L${T.recommendedLevelNumber}`))}
                       </button>`:`<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ${s(a("ex_diag_guest_apply").replace("{lv}",y?y.title:`L${T.recommendedLevelNumber}`))}
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         ${s(a("ex_diag_signin"))}
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">${s(a("ex_back_hub"))}</button>
              </div>
            `,N.prepend(S),S.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{gs(T.recommendedLevelNumber),await nn(T.recommendedLevelNumber),this.activeExam=null;const E=y?y.title:`L${T.recommendedLevelNumber}`;if(await t.onProfileUpdated(),t.onPlacementApplied){t.onPlacementApplied(y?.id??null,E);return}this.flash=`${a("ex_diag_applied")}: ${E}!`,await u()}),S.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{gs(T.recommendedLevelNumber),this.activeExam=null;const E=y?y.title:`L${T.recommendedLevelNumber}`;if(t.onPlacementApplied){t.onPlacementApplied(y?.id??null,E);return}this.flash=`${a("ex_diag_guest_applied")}: ${E}!`,await u()}),S.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,t.onRequireSignIn()}),S.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,u()});return}const C=w>=p.pass_pct;C&&li(p.id);let M=null;if(t.studentId)try{M=await qs({examId:p.id,scorePct:w,mistakes:$.map(P=>({prompt:P.prompt,yours:P.yours,expected:P.expected})),breakdown:{total:this.activeQuestions.length,mistakes:$.length}})}catch{}C&&await t.onProfileUpdated();const I=document.createElement("div");I.className="card",I.style.marginBottom="16px",I.style.borderColor=C?"var(--ok)":"var(--danger)",I.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${C?"ok":"danger-badge"}">
                ${s(a(C?"ex_passed_banner":"ex_failed_banner").replace("{pct}",String(p.pass_pct)))}
              </span>
              ${M?`<span class="small muted">${s(a("ex_attempt_saved").replace("{n}",String(M.attempt_no)))}</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${s(a(C?"ex_passed_desc":"ex_failed_desc"))}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">${s(a("ex_return_list"))}</button>
          `,N.prepend(I),I.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,u()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const w=e.querySelector("#exam-timer-badge");w&&(w.textContent=`⏱ ${f(this.remainingSec)}`,this.remainingSec<=60&&(w.classList.remove("ok"),w.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),L(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}]))},1e3);const k=e.querySelector("#exam-runner-slot");k&&new Ze().mount(k,{exercises:this.activeQuestions,harakatMode:t.harakatMode,finalCheckMode:!0,onComplete:L})},h=()=>{const p=l.some(q=>q.number===0),f=l[0]?.number??(p?0:1),v=d.filter(q=>q.scope!=="placement"),_=this.scopeFilter==="all"?v:v.filter(q=>q.scope===this.scopeFilter),b=t.profile?.role==="admin"||t.profile?.role==="teacher",L=[...l].sort((q,W)=>q.number-W.number),k=new Map(L.map(q=>[q.id,q.number])),w=[...t.overview?.modules??[]].filter(q=>q.status==="published").sort((q,W)=>{const V=k.get(q.level_id)??99,H=k.get(W.level_id)??99;return V!==H?V-H:(q.sort??q.number)-(W.sort??W.number)}),$=new Map(w.map(q=>[q.id,q])),N=[...t.overview?.chapters??[]].filter(q=>q.status==="published").sort((q,W)=>{const V=$.get(q.module_id),H=$.get(W.module_id),Z=V?k.get(V.level_id)??99:99,te=H?k.get(H.level_id)??99:99;if(Z!==te)return Z-te;const ne=V?V.sort??V.number:99,D=H?H.sort??H.number:99;return ne!==D?ne-D:(q.sort??q.number)-(W.sort??W.number)}),C=q=>['<option value="">Все модули</option>',...(q?w.filter(V=>V.level_id===q):w).map(V=>{const H=k.get(V.level_id),Z=!q&&H!==void 0?`L${H} · `:"";return`<option value="${V.id}">${s(Z+V.title)}</option>`})].join(""),M=(q,W)=>['<option value="">Все главы выбранного уровня/модуля</option>',...N.filter(H=>{const Z=$.get(H.module_id);return!(W&&H.module_id!==W||q&&Z?.level_id!==q)}).map(H=>{const Z=$.get(H.module_id),te=Z?k.get(Z.level_id):void 0,ne=!q&&te!==void 0?`L${te} · `:"";return`<option value="${H.id}">${s(ne+H.title)}</option>`})].join(""),I=t.focusExamId?v.find(q=>q.id===t.focusExamId):void 0,P=I?t.progression?.isExamUnlocked(I)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${s(this.flash)}</b></div>`:""}

          ${I&&P?.unlocked?`
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">${s(a("ex_ready_badge"))}</span>
                <h3 style="margin:6px 0 2px">${s(I.title)}</h3>
                <div class="small muted">${s(a("ex_ready_desc").replace("{min}",String(I.time_limit_min)).replace("{pct}",String(I.pass_pct)))}</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${s(I.id)}">${s(a("ex_start_now"))}</button>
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
                      ${L.map(q=>`<option value="${q.id}">${s(q.title)}</option>`).join("")}
                    </select>
                  </div>
                </div>
                <div class="grid" style="margin-top:0">
                  <div class="field">
                    <label class="small">Привязка к модулю (необязательно)</label>
                    <select name="module_id" id="ex-create-module" class="admin-select">
                      ${C(null)}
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
            ${_.map(q=>{const W=n.filter(ne=>ne.exam_id===q.id),V=W.reduce((ne,D)=>Math.max(ne,D.score_pct??0),0),H=W.some(ne=>ne.passed)||!!t.progression?.passedExamIds.has(q.id),Z=q.config?.question_count??10,te=t.progression?.isExamUnlocked(q)??{unlocked:!0,reason:null};return`
                  <article class="card ${te.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${s(Ls(q.scope))}</span>
                        <div class="row" style="gap:6px">
                          ${te.unlocked?H?`<span class="badge ok">${s(a("ex_passed_badge"))}${V>0?` · ${V}%`:""}</span>`:W.length>0?`<span class="badge warn">${s(a("ex_best_badge"))}: ${V}%</span>`:"":`<span class="badge lock-badge">${me} <span>${s(a("home_in_order"))}</span></span>`}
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
                    ${n.map(q=>{const W=d.find(Z=>Z.id===q.exam_id),V=q.recommended_level_id?l.find(Z=>Z.id===q.recommended_level_id):void 0,H=q.finished_at?new Date(q.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${s(W?.title||a("ex_default_name"))}</b></td>
                            <td>#${q.attempt_no}</td>
                            <td><b>${q.score_pct??0}%</b></td>
                            <td>
                              ${W?.scope==="placement"?`<span class="badge ok">${s(a("ex_rec_badge"))}: ${s(V?.code||`L${f}`)}</span>`:q.passed?`<span class="badge ok">${s(a("ex_status_passed"))}</span>`:`<span class="badge danger-badge">${s(a("ex_status_failed"))}</span>`}
                            </td>
                            <td class="small muted">${s(H)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:`<p class="small muted" style="margin:0">${s(a("auth_desc_signin"))}</p>`}
          </section>
        `,e.querySelectorAll("[data-ex-filter]").forEach(q=>{q.addEventListener("click",()=>{this.scopeFilter=q.dataset.exFilter||"all",h()})}),e.querySelectorAll("[data-start-exam]").forEach(q=>{q.addEventListener("click",()=>{const W=d.find(V=>V.id===q.dataset.startExam);W&&m(W)})});const R=e.querySelector("#ex-create-level"),T=e.querySelector("#ex-create-module"),y=e.querySelector("#ex-create-chapter"),S=e.querySelector("#ex-create-qcount"),E=e.querySelector("#ex-pool-hint"),B=async()=>{if(!E||!S)return;const q=Number(R?.value||0)||null,W=Number(T?.value||0)||null,V=Number(y?.value||0)||null;E.textContent="Подсчёт доступных вопросов…";try{const H=await on(q,W,V),Z=Math.max(3,Math.min(100,H));S.max=String(Z),H>0&&Number(S.value)>Z&&(S.value=String(Z)),H===0?E.innerHTML='<span style="color:var(--danger)">В выбранной области пока нет опубликованных вопросов.</span>':H>=100?E.innerHTML=`Доступно вопросов: <b style="color:var(--ok)">${H}</b> (можно задать до 100)`:E.innerHTML=`Доступно вопросов: <b style="color:var(--brand)">${H}</b> (максимум здесь: ${H})`}catch{E.textContent="Можно задать от 3 до 100 вопросов."}};b&&B(),R?.addEventListener("change",()=>{const q=Number(R.value)||null;T&&(T.innerHTML=C(q)),y&&(y.innerHTML=M(q,null)),B()}),T?.addEventListener("change",()=>{const q=Number(R?.value||0)||null,W=Number(T.value)||null;y&&(y.innerHTML=M(q,W)),B()}),y?.addEventListener("change",()=>{B()});const Y=e.querySelector("#ex-create-group"),oe=e.querySelector("#ex-create-students-wrap"),X=e.querySelector("#ex-create-students-list"),z=e.querySelector("#ex-students-summary"),j=new Set,G=()=>{z&&(j.size===0?(z.textContent="Вся группа (или отметьте конкретных 1, 2, 3… учеников)",z.style.color="var(--ink)"):(z.textContent=`✓ Назначено лично выбранным ученикам: ${j.size} чел.`,z.style.color="var(--brand)"))};Y?.addEventListener("change",async()=>{const q=Y.value;if(j.clear(),G(),!q){oe&&(oe.style.display="none"),X&&(X.innerHTML="");return}oe&&(oe.style.display=""),X&&(X.innerHTML='<span class="small muted">Загрузка списка учеников…</span>');try{const W=await Ot(q);if(!X)return;if(!W.length){X.innerHTML='<span class="small muted">В этой группе пока нет учеников.</span>';return}X.innerHTML=W.map(V=>`
                  <label class="row small" style="gap:8px;cursor:pointer">
                    <input type="checkbox" class="ex-student-cb" value="${s(V.student_id)}" style="width:16px;height:16px;accent-color:var(--brand)" />
                    <span><b>${s(V.full_name||"Ученик")}</b> <span class="muted">(${s(V.level_title||"L0")})</span></span>
                  </label>
                `).join(""),X.querySelectorAll(".ex-student-cb").forEach(V=>{V.addEventListener("change",()=>{V.checked?j.add(V.value):j.delete(V.value),G()})})}catch(W){X&&(X.innerHTML=`<span class="small" style="color:var(--danger)">Не удалось загрузить учеников: ${s(W.message)}</span>`)}}),e.querySelector("#ex-students-clear")?.addEventListener("click",()=>{j.clear(),X?.querySelectorAll(".ex-student-cb").forEach(q=>{q.checked=!1}),G()}),e.querySelector("#ex-students-all")?.addEventListener("click",()=>{X?.querySelectorAll(".ex-student-cb").forEach(q=>{q.checked=!0,j.add(q.value)}),G()}),e.querySelectorAll("[data-del-exam]").forEach(q=>{q.addEventListener("click",async()=>{const W=q.dataset.delExam||"",V=q.dataset.delExamTitle||"экзамен";if(W&&window.confirm(`Удалить авторский экзамен «${V}»?`))try{await rn(W),this.flash=`Экзамен «${V}» удалён.`,await u()}catch(H){this.flash=`Ошибка удаления экзамена: ${H.message}`,h()}})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async q=>{q.preventDefault();const W=new FormData(q.currentTarget);try{const V=W.get("chapter_id")?Number(W.get("chapter_id")):null;let H=W.get("module_id")?Number(W.get("module_id")):null,Z=W.get("level_id")?Number(W.get("level_id")):null;if(V&&t.overview){const fe=t.overview.chapters.find(ve=>ve.id===V);fe&&(H=fe.module_id)}if(H&&!Z&&t.overview){const fe=t.overview.modules.find(ve=>ve.id===H);fe&&(Z=fe.level_id)}const te=String(W.get("title")||"").trim(),ne=String(W.get("group_id")||"").trim()||null,D=ne&&j.size>0?[...j]:null,xe=W.get("notify_students")!==null;if(await ln({scope:String(W.get("scope")||"group_custom"),title:te,level_id:Z,module_id:H,chapter_id:V,group_id:ne,student_ids:D,question_count:Number(W.get("question_count")||10),time_limit_min:Number(W.get("time_limit_min")||15),pass_pct:Number(W.get("pass_pct")||80),status:"published",created_by:t.studentId}),ne&&xe)try{if(D&&D.length>0)for(const fe of D)await Pt({title:`Назначен экзамен: ${te}`,body:`Преподаватель назначил вам экзамен «${te}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"student",audienceRef:fe});else await Pt({title:`Новый экзамен: ${te}`,body:`Преподаватель открыл экзамен «${te}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"group",audienceRef:ne})}catch{}this.flash=D&&D.length>0?`✓ Экзамен назначен лично выбранным ученикам (${D.length} чел.)!`:ne?"✓ Экзамен опубликован для выбранной группы!":"✓ Новый экзамен создан и опубликован!",await u()}catch(V){this.flash=`Ошибка создания экзамена: ${V.message}`,h()}})};if(t.autoStartPlacement){t.onClearAutoStartPlacement?.();const p=d.find(f=>f.scope==="placement"&&f.status==="published");if(p){await m(p);return}}h()}catch(d){e.innerHTML=`<div class="card"><p style="color:var(--danger)">${s(a("ex_load_err"))}: ${s(d.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const As={ru:{title:"Рейтинг группы",week:"Неделя",today:"Сегодня",all:"Всё время",words:"выучено слов",you:"Вы",showAll:"Показать всю группу",showTop:"Свернуть до Топ-5",weekNote:"Очки с понедельника. Каждую неделю рейтинг начинается заново.",todayNote:"Очки, набранные учениками группы за сегодняшний день.",allNote:"Общий рейтинг группы за всё время обучения.",empty:"В группе пока нет участников.",loading:"Загрузка рейтинга…"},tt:{title:"Төркем рейтингы",week:"Атна",today:"Бүген",all:"Бөтен вакыт",words:"өйрәнелгән сүз",you:"Сез",showAll:"Бөтен төркемне күрсәтү",showTop:"Топ-5 кә калдыру",weekNote:"Очколар дүшәмбедән санала. Һәр атна саен рейтинг яңадан башлана.",todayNote:"Төркем укучылары бүген җыйган очколар.",allNote:"Бөтен уку дәверендәге гомуми төркем рейтингы.",empty:"Төркемдә әлегә катнашучылар юк.",loading:"Рейтинг йөкләнә…"},uz:{title:"Guruh reytingi",week:"Hafta",today:"Bugun",all:"Barcha vaqt",words:"oʻrganilgan soʻz",you:"Siz",showAll:"Butun guruhni koʻrsatish",showTop:"Top-5 ga yigʻish",weekNote:"Ballar dushanbadan hisoblanadi. Har hafta reyting qaytadan boshlanadi.",todayNote:"Guruh oʻquvchilari bugun toʻplagan ballar.",allNote:"Barcha oʻqish davridagi umumiy guruh reytingi.",empty:"Guruhda hozircha ishtirokchilar yoʻq.",loading:"Reyting yuklanmoqda…"},"uz-Cyrl":{title:"Гуруҳ рейтинги",week:"Ҳафта",today:"Бугун",all:"Барча вақт",words:"ўрганилган сўз",you:"Сиз",showAll:"Бутун гуруҳни кўрсатиш",showTop:"Топ-5 га йиғиш",weekNote:"Баллар душанбадан ҳисобланади. Ҳар ҳафта рейтинг қайтадан бошланади.",todayNote:"Гуруҳ ўқувчилари бугун тўплаган баллар.",allNote:"Барча ўқиш давридаги умумий гуруҳ рейтинги.",empty:"Гуруҳда ҳозирча иштирокчилар йўқ.",loading:"Рейтинг юкланмоқда…"},tg:{title:"Рейтинги гурӯҳ",week:"Ҳафта",today:"Имрӯз",all:"Ҳама вақт",words:"калимаи омӯхташуда",you:"Шумо",showAll:"Нишон додани тамоми гурӯҳ",showTop:"Ҷамъ кардан то Топ-5",weekNote:"Имтиёзҳо аз рӯзи душанбе ҳисоб мешаванд. Ҳар ҳафта рейтинг аз нав оғоз мешавад.",todayNote:"Имтиёзҳое, ки шогирдони гурӯҳ имрӯз ба даст овардаанд.",allNote:"Рейтинги умумии гурӯҳ барои тамоми давраи омӯзиш.",empty:"Дар гурӯҳ ҳанӯз иштирокчиён нестанд.",loading:"Боркунии рейтинг…"}};function un(i){return i===1?"🥇":i===2?"🥈":i===3?"🥉":String(i)}async function pn(i,e){if(!e){i.innerHTML="";return}const{data:t,error:a}=await x.from("group_members").select("group_id, groups(id, name, archived_at)").eq("student_id",e);if(a||!t?.length){i.innerHTML="";return}const d=[];for(const p of t)p.groups&&!p.groups.archived_at&&d.push({id:p.groups.id,name:p.groups.name});if(!d.length){i.innerHTML="";return}let n=d[0].id,l="week",o=!1,c=[],u=!0;const m=async()=>{u=!0,h();const{data:p,error:f}=await x.rpc("get_group_leaderboard",{p_group_id:n,p_period:l});u=!1,c=!f&&Array.isArray(p)?p:[],h()},r=(p,f,v)=>{const _=v?"border-color:var(--gold);background:rgba(228,173,59,.14)":"border-color:var(--border);background:var(--bg)",b=p.is_me?`${p.full_name} (${f.you})`:p.full_name;return`
      <div class="row" style="justify-content:space-between;padding:10px 14px;border-radius:14px;border:1px solid;${_}">
        <div class="row" style="gap:12px;min-width:0">
          <div style="min-width:26px;text-align:center;font-weight:800;font-size:${p.rank<=3?"18px":"15px"}">
            ${un(p.rank)}
          </div>
          <div style="min-width:0">
            <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s(b)}</div>
            <div class="small muted">${s(f.words)}: ${p.words_learned}</div>
          </div>
        </div>
        <div style="font-weight:800;font-size:17px;color:${v?"var(--gold)":"var(--brand)"};flex-shrink:0">
          ${p.xp}
        </div>
      </div>
    `},h=()=>{const p=As[F.prefs.lang]||As.ru,f=d.find(k=>k.id===n)??d[0],v=o?c:c.slice(0,5),_=c.find(k=>k.is_me),b=!o&&_&&!v.some(k=>k.is_me),L=l==="week"?p.weekNote:l==="today"?p.todayNote:p.allNote;i.innerHTML=`
      <section class="card" style="margin-top:16px;margin-bottom:16px">
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <h3 style="margin:0;font-size:19px">🏆 ${s(p.title)} «${s(f.name)}»</h3>
          ${d.length>1?`<select id="lb-group-select" class="admin-select" style="width:auto;padding:4px 10px;font-size:13px">
                   ${d.map(k=>`<option value="${k.id}" ${k.id===n?"selected":""}>${s(k.name)}</option>`).join("")}
                 </select>`:""}
        </div>

        <div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap">
          <button type="button" class="seg-btn ${l==="week"?"active":""}" data-lb-period="week">${s(p.week)}</button>
          <button type="button" class="seg-btn ${l==="today"?"active":""}" data-lb-period="today">${s(p.today)}</button>
          <button type="button" class="seg-btn ${l==="all"?"active":""}" data-lb-period="all">${s(p.all)}</button>
        </div>

        ${u?`<p class="small muted" style="margin:0">${s(p.loading)}</p>`:c.length===0?`<p class="small muted" style="margin:0">${s(p.empty)}</p>`:`
          <div class="list-stack" style="gap:8px">
            ${v.map(k=>r(k,p,k.is_me)).join("")}
            ${b&&_?`<div style="margin-top:4px">${r(_,p,!0)}</div>`:""}
          </div>
          ${c.length>5?`<button type="button" class="btn outline sm" id="lb-toggle-all" style="margin-top:10px;width:100%">
                   ${s(o?p.showTop:`${p.showAll} (${c.length})`)}
                 </button>`:""}
          <p class="small muted" style="margin:10px 0 0">${s(L)}</p>
        `}
      </section>
    `,i.querySelector("#lb-group-select")?.addEventListener("change",k=>{n=k.target.value||d[0].id,o=!1,m()}),i.querySelectorAll("[data-lb-period]").forEach(k=>{k.addEventListener("click",()=>{const w=k.dataset.lbPeriod||"week";w!==l&&(l=w,m())})}),i.querySelector("#lb-toggle-all")?.addEventListener("click",()=>{o=!o,h()})};await m()}const da="ar_last_lesson_id",mn="ar_placement_done";function hn(i){try{localStorage.setItem(da,String(i))}catch{}}function fn(){try{const i=localStorage.getItem(da),e=i?Number(i):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function gn(i,e){const t=e.overview,a=t?.levels??[],d=t?.modules??[],n=t?.chapters??[],l=(t?.lessons??[]).filter(O=>O.status==="published"),o=new Set(l.map(O=>O.id)),c=e.profile,u=Wt(),m=new Set,r=new Set;for(const[O,U]of Object.entries(u)){const Q=Number(O);o.has(Q)&&(U.best_score>=he&&m.add(Q),U.golden&&r.add(Q))}let h=0,p=0,f=!1;if(e.userId){const O=Gt(c?.tz||"Europe/Moscow"),U=`home_stats:${e.userId}`,Q=se=>{if(se){for(const le of se.completedIds)o.has(le)&&m.add(le);for(const le of se.goldenIds)o.has(le)&&r.add(le);h=se.learnedWords,p=se.passedExams,f=se.dayIso===O?se.normDoneToday:!1}};if(!ie())Q(await we(U));else try{const[se,le,be,$e]=await Promise.all([x.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),x.from("word_progress").select("stage, known").eq("student_id",e.userId),x.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),x.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",O).maybeSingle()]);for(const ue of se.data??[])o.has(ue.lesson_id)&&((ue.best_score>=he||ue.completed_at)&&m.add(ue.lesson_id),ue.golden&&r.add(ue.lesson_id));h=(le.data??[]).filter(ue=>Xe(ue)).length,p=(be.data??[]).filter(ue=>ue.passed&&ue.exams?.scope!=="placement").length,f=!!$e.data?.completed_at,tt(U,{completedIds:[...m],goldenIds:[...r],learnedWords:h,passedExams:p,normDoneToday:f,dayIso:O})}catch{Q(await we(U))}}const v=e.progression??null,_=O=>!v||v.unlockedLessonIds.has(O),b=c?.current_level_id?a.find(O=>O.id===c.current_level_id):void 0,L=fn(),k=L&&_(L)?l.find(O=>O.id===L):void 0,w=(()=>{if(!k)return;const O=n.find(Q=>Q.id===k.chapter_id),U=O?d.find(Q=>Q.id===O.module_id):void 0;return U?a.find(Q=>Q.id===U.level_id):void 0})(),$=a.find(O=>d.some(U=>U.level_id===O.id)&&(!v||v.unlockedLevelIds.has(O.id))),N=a.find(O=>d.some(U=>U.level_id===O.id)),C=(b&&(!v||v.unlockedLevelIds.has(b.id))?b:void 0)??w??$??N??a[0]??null,M=C?d.filter(O=>O.level_id===C.id):[],I=M.flatMap(O=>n.filter(U=>U.module_id===O.id).flatMap(U=>l.filter(Q=>Q.chapter_id===U.id))),P=I.filter(O=>m.has(O.id)).length,R=Math.max(1,I.length),T=I.length>0?Math.min(100,Math.round(P/R*100)):0,y=I.filter(O=>_(O.id)),S=l.filter(O=>_(O.id));let E;if(k&&!m.has(k.id))E=k;else if(k&&m.has(k.id)){const O=y.findIndex(U=>U.id===k.id);O>=0&&(E=y.slice(O+1).find(U=>!m.has(U.id))||y.find(U=>!m.has(U.id)))}E||(E=y.find(O=>!m.has(O.id))||S.find(O=>!m.has(O.id))||k||y[y.length-1]||S[0]||l[0]);const B=(()=>{const O=I.length>0?I:l,U=O.filter(le=>_(le.id)&&!m.has(le.id)),Q=O.find(le=>!_(le.id)),se=[...U.slice(0,3)];return Q&&se.length<3&&se.push(Q),se.length>0?se:y.slice(0,3)})(),Y=(()=>{try{return localStorage.getItem(mn)==="1"}catch{return!1}})(),oe=!c?.placement_completed_at&&!Y&&c?.study_mode!=="group"&&m.size===0;let X="Следующий шаг",z=E?E.title:"Выберите модуль для старта",j="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",G="Продолжить урок →",q=()=>{E?e.onOpenLesson(E):e.onOpenStudyAll()};const W=M.flatMap(O=>n.filter(U=>U.module_id===O.id)),V=v?W.find(O=>{const U=v.chapters.get(O.id);return!!(U&&U.unlocked&&!U.completed)}):void 0,H=V?v?.chapters.get(V.id):void 0,Z=v?M.find(O=>{const U=v.modules.get(O.id);return!!(U&&U.unlocked&&U.chaptersOk&&!U.completed)}):void 0,te=Z?v?.modules.get(Z.id):void 0,ne=F.prefs.lang,D=O=>A(ne,O);oe&&m.size===0?(X=D("home_rec_start_badge"),z=D("home_rec_start_title"),j=D("home_rec_start_desc"),G=D("home_rec_start_cta"),q=e.onOpenPlacement):te?.moduleExamId&&e.onOpenExamId?(X="Рубеж модуля",z=te.moduleExamTitle||"Сдайте итоговый экзамен модуля",j="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",G="Сдать экзамен модуля →",q=()=>e.onOpenExamId?.(te.moduleExamId)):V&&H&&H.lessonsOk&&!H.wordsOk?(X="Рубеж главы · Слова",z=`Закрепите 70% слов: ${V.title}`,j=`Все уроки главы сданы! В Практике освоено ${H.wordsPracticed} из ${H.wordsTotal} слов (нужно минимум ${H.wordsRequired}).`,G="Закрепить слова главы →",q=()=>{if(e.onPracticeChapterWords){const O=H.unpracticedWordIds.length>0?H.unpracticedWordIds:H.wordIds;e.onPracticeChapterWords(V.title,O,H.wordIds)}else e.onOpenDailyNorm()}):H&&H.examReady&&!H.examPassed&&H.chapterExamId?(X="Рубеж главы · Экзамен",z=H.chapterExamTitle||"Сдайте экзамен главы",j="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",G="Сдать экзамен главы →",q=()=>{e.onOpenExamId?e.onOpenExamId(H.chapterExamId):e.onOpenExams()}):e.userId&&!f?(X=D("home_rec_daily_badge"),z=c?.daily_goal?D("home_rec_daily_title").replace("{n}",String(c.daily_goal)):D("home_rec_daily_setup"),j=D("home_rec_daily_desc"),G=D("home_rec_daily_cta"),q=e.onOpenDailyNorm):I.length>0&&P>=I.length&&(X="Аттестация уровня",z="Все уроки текущего уровня пройдены",j="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",G="Открыть экзамены →",q=e.onOpenExams);const xe=[{label:D("home_lessons_passed"),value:`${m.size} ${r.size>0?`(${D("study_golden")}: ${r.size})`:""}`.trim(),accent:m.size>0},{label:D("home_words_and_exams"),value:`${h} ${D("home_unit_words")} · ${p} ${D("home_unit_exams")}`,accent:h>0||p>0},{label:D("home_streak_and_xp"),value:`${c?.streak??0} ${D("home_unit_days")} · ${c?.xp??0} XP`,accent:(c?.streak??0)>0||(c?.xp??0)>0}],fe=c?.role==="teacher"||c?.role==="admin",ve=c?.role==="admin";X==="Следующий шаг"&&(X=D("home_next_step")),G==="Продолжить урок →"&&(G=D("home_continue_lesson"));const Ce=(e.profile?.full_name||"").trim().split(/\s+/)[0]||"",Re=`${D("home_hero_title")}${Ce?`, ${Ce}`:""}!`;i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${s(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${s(D("home_badge"))}</span>
          ${C?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   ${s(D("home_cur_level"))}: ${s(C.code)} · ${s(C.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>${s(Re)}</h1>
        <p class="hero-sub">
          ${s(D("home_hero_sub"))}
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>${s(D("home_progress_level"))} (${s(C?.code||"L1")})</span>
            <b>${P} / ${I.length} · ${T}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${T}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${E?`<button type="button" class="btn gold" id="home-btn-continue" title="${s(E.title)}">
                   ${s(D("home_continue"))}
                 </button>`:`<button type="button" class="btn gold" id="home-btn-study">${s(D("home_goto_study"))}</button>`}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">${s(D("home_daily_norm"))}</button>
          ${oe?`<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">${s(D("home_placement"))}</button>`:""}
        </div>
        ${E?`<div class="small" style="margin-top:10px;opacity:0.88">
                 ${s(D("home_cur_lesson"))}: <b>${s(E.title)}</b>
               </div>`:""}
      </div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${f?"ok":""}">${s(D(f?"home_daily_norm_done":"home_daily_norm"))}</span>
          <span class="small muted">${c?.daily_goal?`${c.daily_goal} ${s(D("home_unit_words_day"))}`:""}</span>
        </div>
        <h3 style="margin:10px 0 4px">${s(D(f?"home_great_streak":"home_words_of_day"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${s(D("prac_sub"))}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">${s(D("home_open_words_practice"))}</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${s(X)}</span>
        <h3 style="margin:10px 0 4px">${s(z)}</h3>
        <p class="small muted" style="margin:0 0 12px">${s(j)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${s(G)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">${s(D("home_achievements"))}</span>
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
            <b>${s(D(ve?"home_staff_admin":"home_staff_teacher"))}</b>
            <div class="small muted">${s(D(ve?"home_staff_desc_admin":"home_staff_desc_teacher"))}</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">${s(D("home_btn_teacher"))}</button>
            ${ve?`<button type="button" class="btn sm" id="home-open-admin">${s(D("home_btn_admin"))}</button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Текущий уровень обучения и список модулей (п. 6 ТЗ) -->
    ${C?`
      <div class="home-section-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ok">${s(C.code)}${C.cefr_hint?` · ${s(C.cefr_hint)}`:""}</span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Qs(C.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${s(C.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">${s(D("home_all_levels"))}</button>
      </div>

      <div class="modules-grid">
        ${M.map(O=>{const U=v?.modules.get(O.id),Q=!U||U.unlocked,se=n.filter(ye=>ye.module_id===O.id),le=se.flatMap(ye=>l.filter(Be=>Be.chapter_id===ye.id)),be=le.filter(ye=>m.has(ye.id)).length,$e=le.length>0?Math.round(be/le.length*100):0;return`
              <button
                type="button"
                class="card module-card ${Q?"":"is-locked"}"
                data-home-module="${O.id}"
                ${Q?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${se.length} ${s(D("home_unit_ch"))} · ${le.length} ${s(D("home_unit_les"))}</span>
                  ${Q?U?.completed?`<span class="badge ok">${Dt} <span>${s(D("home_completed"))}</span></span>`:`<span class="badge ${be>0?"ok":""}">${$e}%</span>`:`<span class="badge lock-badge">${me} <span>${s(D("home_in_order"))}</span></span>`}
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
                    <span class="small muted">${s(D("home_passed_of"))}: <b>${be}</b> / ${le.length}</span>
                    <span class="module-card-cta">${s(D(Q?"home_open_module":"home_locked"))}</span>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `:""}

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${B.length>0?`
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">${s(D("home_upcoming_title"))}</h2>
          <p class="small muted" style="margin:2px 0 0">${s(D("home_upcoming_sub"))}</p>
        </div>
      </div>
      <div class="list-stack">
        ${B.map(O=>{const U=v?.lessons.get(O.id),Q=!U||U.unlocked,se=O.lesson_type==="alphabet"?"Письменность":O.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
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
                    ${m.has(O.id)?'<span class="badge ok">Пройден</span>':Q?"":`<span class="badge lock-badge">${me} <span>Следующий по очереди</span></span>`}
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
  `,i.querySelector("#home-btn-continue")?.addEventListener("click",()=>{E&&e.onOpenLesson(E)}),i.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),i.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#widget-rec-action")?.addEventListener("click",q),i.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.());const st=i.querySelector("#home-group-leaderboard-slot");st&&e.userId&&ie()&&pn(st,e.userId),i.querySelectorAll("[data-home-module]").forEach(O=>{O.addEventListener("click",()=>{const U=Number(O.dataset.homeModule);v&&v.modules.get(U)?.unlocked===!1||C&&U&&e.onOpenModuleInStudy(C.id,U)})}),i.querySelectorAll("[data-home-lesson]").forEach(O=>{O.addEventListener("click",()=>{const U=Number(O.dataset.homeLesson);if(v&&v.lessons.get(U)?.unlocked===!1)return;const Q=l.find(se=>se.id===U);Q&&e.onOpenLesson(Q)})})}const Ke="https://live.darulmaarif.ru";async function vn(){const{data:i}=await x.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=i?.value?.trim();return e?e.replace(/\/+$/,""):Ke}async function bn(i){const{data:e,error:t}=await x.rpc("set_live_server_url",{p_url:i});if(t)throw t;return String(e||Ke)}async function yn(){const{data:i,error:e}=await x.rpc("live_whoami");if(e)throw e;return i??null}async function Ht(){const{data:i,error:e}=await x.rpc("live_audience_get");if(e)throw e;const t=i??{};return{male:t.male??{mode:"all",students:[]},female:t.female??{mode:"all",students:[]}}}async function _n(i,e,t){const{error:a}=await x.rpc("live_audience_set",{p_section:i,p_mode:e,p_ids:e==="selected"?t:[]});if(a)throw a}async function wn(i){const{data:e,error:t}=await x.rpc("live_notify",{p_title:i.title,p_body:i.body,p_section:i.section});if(t)throw t;const d=(Array.isArray(e)?e:[]).reduce((n,l)=>n+Number(l.count??0),0);return(async()=>{try{const n=await Ht(),l=u=>u.students.filter(m=>u.mode==="all"||m.on).map(m=>m.id),o=new Set;(i.section==="male"||i.section===null)&&l(n.male).forEach(u=>o.add(u)),(i.section==="female"||i.section===null)&&l(n.female).forEach(u=>o.add(u));const c=[...o];c.length>0&&await x.functions.invoke("send-push",{body:{student_ids:c,title:i.title,body:i.body,data:{target:"live"}}})}catch{}})(),d}function $n(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class xn{liveFrame=null;liveOrigin=Ke;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,t=!1){if(!(e===this.keepAwakeActive&&!t)){this.keepAwakeActive=e;try{const a=window.Capacitor?.Plugins?.KeepAwake;a&&(e?await a.keepAwake():await a.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const a=this.wakeLock;this.wakeLock=null,await a.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await x.auth.getSession(),t=e.session?.access_token;t&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:t},this.liveOrigin)}catch{}}async mount(e,t){if(this.unmount(),!t.userId||!t.profile){e.innerHTML=`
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
      `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,t)});return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const a=t.profile.role==="admin",d=a||t.profile.role==="teacher";let n=Ke,l=null;try{[n,l]=await Promise.all([vn(),yn()])}catch(p){const f=String(p?.message||"").toLowerCase(),v=!ie()||f.includes("load failed")||f.includes("failed to fetch");e.innerHTML=v?`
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
            <p class="small muted" style="margin:0">${s(p.message)}</p>
          </div>
        `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,t)});return}if(!d){const p=l?.classes??[];if(p.length===0){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">👨‍🏫</div>
            <h2 style="margin:0 0 8px">Прямой эфир доступен участникам учебных групп</h2>
            <p class="small muted" style="margin:0 0 16px">
              Чтобы заходить на живые онлайн-трансляции уроков, введите 6-значный код приглашения вашей мужской или женской группы в Личном кабинете.
            </p>
            <button type="button" class="btn gold" id="live-join-grp-btn">Ввести код группы в Личном кабинете →</button>
          </section>
        `,e.querySelector("#live-join-grp-btn")?.addEventListener("click",t.onOpenJoinGroup);return}if(!p.some(v=>v.live)){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px">Эфир сейчас закрыт или идёт для отдельной подгруппы</h2>
            <p class="small muted" style="margin:0">
              Преподаватель включил выборочный доступ к текущему эфиру. Когда начнётся урок для вашей группы, вам придёт уведомление в колокольчик 🔔.
            </p>
          </section>
        `;return}}try{this.liveOrigin=new URL(n).origin}catch{this.liveOrigin=Ke}const o=$n()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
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
    `;const c=e.querySelector("#live-iframe-host");if(c){const p=document.createElement("iframe");p.title=d?"Видеокласс":"Прямой эфир",p.allow=o,p.src=`${n}/`,c.appendChild(p),this.liveFrame=p,p.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=p=>{if(p.origin!==this.liveOrigin||!this.liveFrame||p.source!==this.liveFrame.contentWindow||!p.data)return;const f=p.data.type;f==="vk-ready"?this.sendVkAuthToken():f==="vk-need-auth"&&x.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:u}=x.auth.onAuthStateChange(p=>{(p==="TOKEN_REFRESHED"||p==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>u.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",t.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${n}/`)});const m=e.querySelector("#live-stage-wrap"),r=e.querySelector("#live-exit-fs"),h=p=>{this.fullscreenMode=p,m?.classList.toggle("fullscreen",p),document.body.classList.toggle("live-fullscreen-on",p),r&&(r.hidden=!p)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{h(!this.fullscreenMode)}),r?.addEventListener("click",()=>h(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async p=>{p.preventDefault();const f=new FormData(p.target),v=String(f.get("url")||"").trim();if(v)try{const _=await bn(v);this.flash=`✓ Адрес видеосервера обновлён: ${_}`,await this.mount(e,t)}catch(_){this.flash=`Ошибка сохранения адреса: ${_.message}`,await this.mount(e,t)}})}}function Is(i){if(i.length<2)return[...i];const e=i.map(t=>t.id);for(let t=0;t<10;t++){const a=[...i];for(let d=a.length-1;d>0;d--){const n=Math.floor(Math.random()*(d+1));[a[d],a[n]]=[a[n],a[d]]}if(a.some((d,n)=>d.id!==e[n]))return a}return[...i.slice(1),i[0]]}class ca{direction="ar2tr";queue=[];idx=0;knownIds=new Set;flipped=!1;mount(e,t){const a=t.words.length;if(!a)return;this.direction=t.initialDirection??"ar2tr",this.queue=[...t.words],this.idx=0,this.knownIds=new Set,this.flipped=!1;const d=Je(),n=(m,r=!1)=>{K.stop(),this.direction=m,t.onDirectionChange?.(m),this.queue=r?Is(t.words):[...t.words],this.idx=0,this.knownIds=new Set,this.flipped=!1,u()},l=()=>{const m=F.prefs.lang,r=p=>A(m,p);if(this.flipped)return`
          <div class="fc-rate-row">
            <button type="button" class="btn outline fc-btn-repeat" id="fc-repeat">${s(r("fc_repeat_again"))}</button>
            <button type="button" class="btn fc-btn-know" id="fc-know">${s(r("fc_know"))}</button>
          </div>
        `;const h=this.queue.length<=1;return`
        <div class="fc-nav-row">
          <button type="button" class="btn outline fc-nav-arrow" id="fc-prev" aria-label="Previous" ${h?"disabled":""}>←</button>
          <button type="button" class="btn fc-btn-flip" id="fc-flip-btn">${s(r("fc_show_answer"))}</button>
          <button type="button" class="btn outline fc-nav-arrow" id="fc-next" aria-label="Next" ${h?"disabled":""}>→</button>
        </div>
      `},o=()=>{e.querySelector("#fc-flip-btn")?.addEventListener("click",()=>{c(!0)}),e.querySelector("#fc-prev")?.addEventListener("click",()=>{this.queue.length<=1||(K.stop(),this.idx=(this.idx-1+this.queue.length)%this.queue.length,this.flipped=!1,u())}),e.querySelector("#fc-next")?.addEventListener("click",()=>{this.queue.length<=1||(K.stop(),this.idx=(this.idx+1)%this.queue.length,this.flipped=!1,u())}),e.querySelector("#fc-repeat")?.addEventListener("click",()=>{if(K.stop(),this.queue.length>1){const[m]=this.queue.splice(this.idx,1);this.queue.push(m),this.idx>=this.queue.length&&(this.idx=0)}this.flipped=!1,u()}),e.querySelector("#fc-know")?.addEventListener("click",()=>{K.stop();const m=this.queue[this.idx];m&&(this.knownIds.add(m.id),this.queue.splice(this.idx,1),this.idx>=this.queue.length&&(this.idx=0)),this.flipped=!1,u()})},c=m=>{if(this.flipped===m)return;this.flipped=m,e.querySelector(".fc-card-inner")?.classList.toggle("is-flipped",this.flipped);const h=e.querySelector("#fc-actions-slot");h&&(h.innerHTML=l(),o())},u=()=>{const m=F.prefs.lang,r=M=>A(m,M),h=this.knownIds.size,p=Math.round(h/a*100),f=`
        <div class="fc-toolbar">
          <div class="seg-group fc-dir-seg" role="group">
            <button type="button" class="seg-btn ${this.direction==="ar2tr"?"active":""}" data-fc-dir="ar2tr">
              ${s(r("fc_dir_ar2tr"))}
            </button>
            <button type="button" class="seg-btn ${this.direction==="tr2ar"?"active":""}" data-fc-dir="tr2ar">
              ${s(r("fc_dir_tr2ar"))}
            </button>
          </div>
          ${this.queue.length>1?`<button type="button" class="btn outline sm" id="fc-shuffle">${s(r("fc_shuffle"))}</button>`:""}
        </div>
      `;if(this.queue.length===0){const M=this.direction==="ar2tr"?"tr2ar":"ar2tr",I=r(M==="ar2tr"?"fc_dir_ar2tr":"fc_dir_tr2ar");e.innerHTML=`
          <div class="fc-wrap">
            ${f}
            <div class="card fc-done-card">
              <div class="srs-done-check">✓</div>
              <h2 style="margin:10px 0 6px">${s(r("fc_done_title"))}</h2>
              <p class="small muted" style="margin:0 0 18px">
                ${s(r("fc_done_sub").replace("{t}",String(a)))}
              </p>
              <div class="list-stack">
                <button type="button" class="btn gold" id="fc-done-switch" style="width:100%">
                  ${s(r("fc_switch_dir").replace("{dir}",I))}
                </button>
                <button type="button" class="btn outline" id="fc-done-restart" style="width:100%">
                  ${s(r("fc_restart"))}
                </button>
              </div>
            </div>
          </div>
        `,e.querySelectorAll("[data-fc-dir]").forEach(P=>{P.addEventListener("click",()=>{const R=P.dataset.fcDir||"ar2tr";n(R)})}),e.querySelector("#fc-done-switch")?.addEventListener("click",()=>{n(M)}),e.querySelector("#fc-done-restart")?.addEventListener("click",()=>{n(this.direction,!0)});return}const v=this.queue[this.idx],_=d.has(v.id),b=ae(v.ar_vocalized,t.harakatMode),L=v.transcription?bt(v.transcription,m):"",k=v.examples?.[0]??null,w=`
        <div class="row" style="gap:6px">
          ${v.part_of_speech?`<span class="badge">${s(yt(v.part_of_speech))}</span>`:""}
          ${v.gender?`<span class="badge">${s(A(m,v.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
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
                ${re} <span>${s(r("les_listen"))}</span>
              </button>
            </div>
            <div class="fc-tap-hint small muted">${s(r("fc_tap_flip"))}</div>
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
            <div class="fc-tap-hint small muted">${s(r("fc_tap_flip"))}</div>
          `,N=`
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
          ${L?`<div class="small muted">[${s(L)}]</div>`:""}
          <button type="button" class="btn outline sm fc-say-btn" data-fc-say="word" data-no-flip="1">
            ${re} <span>${s(r("les_listen"))}</span>
          </button>
          ${v.root||v.plural_ar?`
                <div class="fc-meta-row small">
                  ${v.root?`<span><span class="muted">${s(r("srs_root"))}:</span> <b class="ar">${s(v.root)}</b></span>`:""}
                  ${v.plural_ar?`<span><span class="muted">${s(r("srs_plural"))}:</span> <b class="ar">${s(ae(v.plural_ar,t.harakatMode))}</b></span>`:""}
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
            <span>${s(r("fc_known_stat").replace("{k}",String(h)).replace("{t}",String(a)))}</span>
            <b>${this.idx+1} / ${this.queue.length}</b>
          </div>
          <div class="progress-track" style="margin:6px 0 16px"><i style="width:${p}%"></i></div>

          <div class="fc-card" id="fc-card">
            <div class="fc-card-inner ${this.flipped?"is-flipped":""}">
              <div class="card fc-face fc-face-front">${$}</div>
              <div class="card fc-face fc-face-back">${N}</div>
            </div>
          </div>

          <div id="fc-actions-slot" style="margin-top:16px">
            ${l()}
          </div>
        </div>
      `,e.querySelectorAll("[data-fc-dir]").forEach(M=>{M.addEventListener("click",()=>{const I=M.dataset.fcDir||"ar2tr";I!==this.direction&&n(I)})}),e.querySelector("#fc-shuffle")?.addEventListener("click",()=>{K.stop(),this.queue=Is(this.queue),this.idx=0,this.flipped=!1,u()}),e.querySelectorAll('[data-fc-say="word"]').forEach(M=>{M.addEventListener("click",I=>{I.stopPropagation(),K.speakArabic(v.ar_vocalized,"m",v.audio_url)})}),e.querySelectorAll('[data-fc-say="example"]').forEach(M=>{M.addEventListener("click",I=>{I.stopPropagation(),k&&K.speakArabic(k.ar_vocalized,"m",k.audio_url)})}),e.querySelectorAll("[data-fc-fav]").forEach(M=>{M.addEventListener("click",async I=>{I.stopPropagation();const P=Number(M.dataset.fcFav),R=await Kt(t.studentId,P,d.has(P));R?d.add(P):d.delete(P),e.querySelectorAll(`[data-fc-fav="${P}"]`).forEach(T=>{T.textContent=R?"★":"☆",T.classList.toggle("fav-active",R)})})});const C=e.querySelector("#fc-card");if(C){let M=0,I=0,P=!1;C.addEventListener("touchstart",R=>{R.touches.length===1&&(M=R.touches[0].clientX,I=R.touches[0].clientY,P=!1)},{passive:!0}),C.addEventListener("touchend",R=>{if(R.changedTouches.length!==1||this.queue.length<=1)return;const T=R.changedTouches[0].clientX-M,y=R.changedTouches[0].clientY-I;Math.abs(T)>55&&Math.abs(T)>Math.abs(y)*1.4&&(P=!0,K.stop(),this.idx=T<0?(this.idx+1)%this.queue.length:(this.idx-1+this.queue.length)%this.queue.length,this.flipped=!1,u())},{passive:!0}),C.addEventListener("click",R=>{if(P){P=!1;return}R.target?.closest("[data-no-flip], button, a")||c(!this.flipped)})}o()};u()}}function kn(i,e){if(e==="all"||i.length<=e)return[...i];const t=[...i];for(let a=t.length-1;a>0;a--){const d=Math.floor(Math.random()*(a+1));[t[a],t[d]]=[t[d],t[a]]}return t.slice(0,e)}function Sn(i,e){if(!i||e.length===0)return[];const t=new Set(e.map(c=>c.id)),a=new Map;for(const c of i.levels)a.set(c.id,c.number);const d=new Map;for(const c of i.modules){const u=a.get(c.level_id);u!==void 0&&d.set(c.id,u)}const n=new Map;for(const c of i.chapters){const u=d.get(c.module_id);u!==void 0&&n.set(c.id,u)}const l=new Map;for(const c of i.lessons){const u=n.get(c.chapter_id);u!==void 0&&l.set(c.id,u)}const o=new Map;for(const c of i.lessonWordLinks){if(!t.has(c.word_id))continue;const u=l.get(c.lesson_id);if(u===void 0||u<1)continue;let m=o.get(u);m||(m=new Set,o.set(u,m)),m.add(c.word_id)}return[...o.entries()].filter(([,c])=>c.size>0).sort((c,u)=>c[0]-u[0]).map(([c,u])=>({levelNumber:c,wordIds:u}))}class Ln{filter="all";selectedLevels=new Set;deckSize=15;direction="ar2tr";harakat=null;mountSeq=0;async mount(e,t){const a=++this.mountSeq,d=F.prefs.lang,n=l=>A(d,l);this.harakat||(this.harakat=t.harakatMode),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(n("srs_loading"))}</p></div>`;try{const l=await zt(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null);if(a!==this.mountSeq)return;const o=Sn(t.overview,l.words),c=new Set(o.map(h=>h.levelNumber));for(const h of[...this.selectedLevels])c.has(h)||this.selectedLevels.delete(h);const u=new Map(o.map(h=>[h.levelNumber,h.wordIds])),m=()=>{if(this.selectedLevels.size===0||o.length<2)return l.words;const h=new Set;for(const p of this.selectedLevels){const f=u.get(p);if(f)for(const v of f)h.add(v)}return l.words.filter(p=>h.has(p.id))},r=()=>{K.stop();const h=F.prefs.lang,p=I=>A(h,I),f=this.harakat??t.harakatMode,v=m(),_=v.filter(I=>l.favorites.has(I.id)),b=v.filter(I=>ht(l.progressMap.get(I.id))),L=v.filter(I=>{const P=l.progressMap.get(I.id);return!!(P&&P.stage>0&&P.stage<3&&!P.known)}),k=v.filter(I=>Xe(l.progressMap.get(I.id))),w=this.filter==="favorites"?_:this.filter==="difficult"?b:this.filter==="learning"?L:this.filter==="learned"?k:v,$=kn(w,this.deckSize),N=w.length>15,C=this.deckSize!=="all"&&w.length>this.deckSize;e.innerHTML=`
          <div class="card fc-practice-filters">
            ${o.length>=2?`
              <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                <span class="small muted">${s(p("prac_cards_levels_label"))}</span>
                <button type="button" class="seg-btn ${this.selectedLevels.size===0?"active":""}" data-pfc-level="all">
                  ${s(p("prac_cards_levels_all"))}
                </button>
                ${o.map(({levelNumber:I})=>`
                  <button type="button" class="seg-btn ${this.selectedLevels.has(I)?"active":""}" data-pfc-level="${I}">
                    ${s(p("prac_cards_level_short").replace("{n}",String(I)))}
                  </button>
                `).join("")}
              </div>
            `:""}

            <div class="row" style="gap:6px;flex-wrap:wrap">
              <button type="button" class="seg-btn ${this.filter==="all"?"active":""}" data-pfc-filter="all">
                ${s(p("prac_cards_open_lessons"))} (${v.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="favorites"?"active":""}" data-pfc-filter="favorites">
                ${s(p("srs_filter_fav"))} (${_.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="difficult"?"active":""}" data-pfc-filter="difficult">
                ${s(p("srs_filter_hard"))} (${b.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="learning"?"active":""}" data-pfc-filter="learning">
                ${s(p("srs_filter_learning"))} (${L.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="learned"?"active":""}" data-pfc-filter="learned">
                ${s(p("srs_filter_learned"))} (${k.length})
              </button>
            </div>

            <div class="fc-practice-subrow">
              ${N?`
                <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                  <span class="small muted">${s(p("prac_cards_pack"))}</span>
                  <div class="seg-group" role="group">
                    <button type="button" class="seg-btn ${this.deckSize===15?"active":""}" data-pfc-size="15">15</button>
                    ${w.length>30?`<button type="button" class="seg-btn ${this.deckSize===30?"active":""}" data-pfc-size="30">30</button>`:""}
                    <button type="button" class="seg-btn ${this.deckSize==="all"?"active":""}" data-pfc-size="all">${s(p("prac_cards_levels_all"))} (${w.length})</button>
                  </div>
                  ${C?`<button type="button" class="btn outline sm" id="pfc-new-pack">${s(p("prac_cards_new_pack"))}</button>`:""}
                </div>
              `:""}

              <div class="seg-group" role="group">
                ${[["full",p("les_harakat_full")],["endings",p("les_harakat_endings")],["plain",p("les_harakat_plain")]].map(([I,P])=>`<button type="button" class="seg-btn ${f===I?"active":""}" data-pfc-harakat="${I}">${s(P)}</button>`).join("")}
              </div>
            </div>
          </div>

          <div id="pfc-deck-slot" style="margin-top:16px"></div>
        `,e.querySelectorAll("[data-pfc-level]").forEach(I=>{I.addEventListener("click",()=>{const P=I.dataset.pfcLevel;if(P==="all"){this.selectedLevels.size>0&&(this.selectedLevels.clear(),r());return}const R=Number(P);Number.isFinite(R)&&(this.selectedLevels.has(R)?this.selectedLevels.delete(R):this.selectedLevels.add(R),r())})}),e.querySelectorAll("[data-pfc-filter]").forEach(I=>{I.addEventListener("click",()=>{const P=I.dataset.pfcFilter||"all";P!==this.filter&&(this.filter=P,r())})}),e.querySelectorAll("[data-pfc-size]").forEach(I=>{I.addEventListener("click",()=>{const P=I.dataset.pfcSize,R=P==="all"?"all":P==="30"?30:15;R!==this.deckSize&&(this.deckSize=R,r())})}),e.querySelector("#pfc-new-pack")?.addEventListener("click",()=>{r()}),e.querySelectorAll("[data-pfc-harakat]").forEach(I=>{I.addEventListener("click",()=>{const P=I.dataset.pfcHarakat||"full";P!==this.harakat&&(this.harakat=P,r())})});const M=e.querySelector("#pfc-deck-slot");if(M){if($.length===0){M.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(p("srs_empty_cat"))}</p></div>`;return}new ca().mount(M,{words:$,harakatMode:f,studentId:t.studentId,initialDirection:this.direction,onDirectionChange:I=>{this.direction=I}})}};r()}catch(l){if(a!==this.mountSeq)return;e.innerHTML=`<div class="card"><p style="color:var(--danger);margin:0">${s(l.message)}</p></div>`}}}const En=new Ln,Ts=[{key:"listening",icon:Yi,titleKey:"skill_listening",descKey:"skill_listening_desc"},{key:"speaking",icon:Zi,titleKey:"skill_speaking",descKey:"skill_speaking_desc"},{key:"reading",icon:en,titleKey:"skill_reading",descKey:"skill_reading_desc"},{key:"writing",icon:tn,titleKey:"skill_writing",descKey:"skill_writing_desc"},{key:"grammar_vocab",icon:sn,titleKey:"skill_grammar",descKey:"skill_grammar_desc"}];function qn(i,e){const t=F.prefs.lang,a=n=>A(t,n);if(e.subTab==="skills"&&e.activeSkill){const n=Ts.find(o=>o.key===e.activeSkill);i.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${s(a("prac_back_all"))}</button>
        <span class="badge ok">${s(n?a(n.titleKey):"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,i.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const l=i.querySelector("#practice-skill-runner");l&&new Ze().mount(l,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}i.innerHTML=`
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
  `,i.querySelectorAll("[data-practice-sub]").forEach(n=>{n.addEventListener("click",()=>{const l=n.dataset.practiceSub||"words";e.onChangeSubTab(l)})});const d=i.querySelector("#practice-sub-slot");if(d){if(e.subTab==="words"){e.wordsSrsView.mount(d,{studentId:e.studentId,profile:e.profile,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onRequireSignIn:e.onRequireSignIn,onProfileUpdated:e.onProfileUpdated});return}if(e.subTab==="cards"){En.mount(d,{studentId:e.studentId,profile:e.profile,overview:e.overview,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null});return}d.innerHTML=`
    <div class="grid" style="margin-top:0">
      ${Ts.map(n=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${n.icon}</div>
          <h3>${s(a(n.titleKey))}</h3>
          <p class="small muted" style="margin:6px 0 14px">${s(a(n.descKey))}</p>
          <button type="button" class="btn outline sm" data-start-skill="${n.key}">${s(a("prac_start_ex"))}</button>
        </article>
      `).join("")}
    </div>
  `,d.querySelectorAll("[data-start-skill]").forEach(n=>{n.addEventListener("click",()=>{e.onStartSkill(n.dataset.startSkill)})})}}class An{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,t){const a=F.prefs.lang,d=n=>A(a,n);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(d("srs_loading"))}</p></div>`;try{let n=await zt(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null);const l=async()=>{await t.onProfileUpdated(),n=await zt(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null),o()},o=()=>{const c=n.words.filter(h=>ht(n.progressMap.get(h.id))),u=n.words.filter(h=>n.favorites.has(h.id)),m=n.words.filter(h=>{const p=n.progressMap.get(h.id);return!!(p&&p.stage>0&&p.stage<3&&!p.known)}),r=n.words.filter(h=>Xe(n.progressMap.get(h.id)));e.innerHTML=`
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

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(n,t,{favWords:u,difficultWords:c,learningWords:m,learnedWords:r}):this.renderRetentionStatsAndHistory(n,t,{favCount:u.length,difficultCount:c.length,learningCount:m.length,learnedCount:r.length})}
        `,this.bindEvents(e,n,t,o,l,{favWords:u,difficultWords:c,learningWords:m,learnedWords:r})};o()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${s(n.message)}</p></div>`}}renderDailyNormCard(e,t){const a=t.profile?.daily_goal||null,d=Math.max(1,qt(e.words,e.progressMap));if(!a||this.choosingGoal){const $=F.prefs.lang,N=C=>A($,C);return`
        <section class="card srs-norm-card">
          <span class="badge warn">${s(N("home_daily_norm"))}</span>
          <h2 style="margin:10px 0 6px;font-size:22px">${s(N("srs_how_many_words"))}</h2>
          <p class="muted small" style="margin:0 0 14px">
            ${s(N("srs_pick_tier_sub"))}
          </p>

          <div class="srs-goals-grid">
            ${Ga.map(C=>{const M=C.goal===3?N("srs_tier_3"):C.goal===5?N("srs_tier_5"):C.goal===7?N("srs_tier_7"):N("srs_tier_10");return`
              <button
                type="button"
                class="srs-goal-card ${a===C.goal?"active":""}"
                data-pick-goal="${C.goal}"
              >
                <b style="font-size:18px">${s(M)}</b>
                <span style="font-weight:600">${C.goal} ${s(N("home_unit_words_day"))}</span>
                <span class="small muted">
                  ${s(N("srs_approx_min").replace("{m}",String(C.minutes)))} · ${Math.ceil(d/C.goal)} ${s(N("home_unit_days"))}
                </span>
              </button>
            `}).join("")}
          </div>

          ${a?`<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">${s(N("srs_cancel"))}</button></div>`:""}
        </section>
      `}const n=F.prefs.lang,l=$=>A(n,$),o=$=>l($===3?"srs_tier_3":$===5?"srs_tier_5":$===7?"srs_tier_7":"srs_tier_10"),c=$=>$==="intro"?l("srs_step_intro"):$==="speak"?l("srs_step_speak"):$==="practice"?l("srs_step_practice"):$==="review"?l("srs_step_review"):$==="final"?l("srs_step_final"):Ka[$]||$,u=e.words.filter($=>Xe(e.progressMap.get($.id))).length,m=e.words.filter($=>Ja(e.progressMap.get($.id))).length,r=Ue(e.words,e.progressMap,e.todayStr,999).length,h=e.todayLog,p=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${s(o(a))} · ${a} ${s(l("home_unit_words_day"))}</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">${s(l("srs_change_goal"))}</button>
      </div>
    `,f=`
      <p class="muted small" style="margin:12px 0 0">
        ${s(l("srs_total_learned"))}: <b style="color:var(--ink)">${u}</b> / ${e.words.length} · ${s(l("srs_due_today"))}: <b style="color:var(--ink)">${r}</b><br />
        ${s(l("srs_confirmed"))}: <b style="color:var(--ink)">${m}</b>
      </p>
      <div style="margin-top:8px">
        ${r>0?`<span class="badge ${r>nt?"danger-badge":"warn"}">${s(l("srs_waiting_review"))}: <b>${r}</b></span>`:`<span class="badge ok">${s(l("srs_no_reviews"))}</span>`}
      </div>
      ${r>nt?`<p class="muted small" style="margin:8px 0 0">
               ${s(l("srs_waiting_review"))}: ${r}
             </p>`:""}
    `;if(h?.completed_at){const $=qt(e.words,e.progressMap)>0&&r<=nt;return`
        <section class="card srs-norm-card">
          ${p}
          <div style="margin-top:12px">
            <span class="badge ok">${s(l("srs_norm_done_badge"))}</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            ${h.new_ids.length} / ${h.review_ids.length}${h.accuracy!=null?` · ${h.accuracy}%`:""}
          </h3>
          ${f}
          ${$?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">${s(l("srs_extra_3"))}</button>
                 </div>`:""}
        </section>
      `}let v=0,_=0,b=[];if(h?(v=h.new_ids.length,_=h.review_ids.length,b=Nt(h.new_ids,h.review_ids).map($=>[c($),!!h.steps[$]])):(v=lt(e.words,e.progressMap,hs(a,r)).length,_=Ue(e.words,e.progressMap,e.todayStr,ps[a]).length,b=Nt(Array.from({length:v},($,N)=>N),Array.from({length:_},($,N)=>N)).map($=>[c($),!1])),v===0&&_===0){const $=e.totalProgramWords>e.words.length;return`
        <section class="card srs-norm-card">
          ${p}
          <h3 style="margin:14px 0 4px">${$?"Все слова открытых уроков уже взяты в изучение!":"Все доступные слова программы освоены!"}</h3>
          <p class="muted small" style="margin:0">${$?"Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.":"Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра."}</p>
          ${f}
        </section>
      `}const L=b.filter(([,$])=>$).length,k=Math.max(1,b.length),w=2*Math.PI*34;return`
      <section class="card srs-norm-card">
        ${p}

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
                stroke-dasharray="${w*L/k} ${w}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${L}/${k}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              ${s(_>0?l("srs_today_plan_rev").replace("{n}",String(v)).replace("{r}",String(_)):l("srs_today_plan").replace("{n}",String(v)))}
            </h3>
            <p class="muted small" style="margin:0">${s(l("srs_pass_steps_hint"))}</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${b.map(([$,N])=>`
            <span class="srs-step-chip ${N?"done":""}">
              <i>${N?"✓":"•"}</i> ${s($)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${s(L>0?l("srs_continue_norm"):l("srs_start_norm"))}
        </button>

        ${f}
      </section>
    `}renderTrainingOfDayCard(e,t){const a=o=>A(F.prefs.lang,o),d=fs(e),n=!!e.todayTraining,l=d.length;return`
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
    `}renderPersonalDictionary(e,t,a){const d=this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:e.words,n=this.searchQuery.trim().toLowerCase(),l=n?d.filter(c=>c.ru.toLowerCase().includes(n)||c.ar_vocalized.includes(n)||c.ar_plain.includes(n)||c.root&&c.root.includes(n)||c.transcription&&c.transcription.toLowerCase().includes(n)):d,o=c=>A(F.prefs.lang,c);return`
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

          ${l.length>=2?`<button type="button" class="btn gold sm" id="srs-custom-drill">
                   ${s(o("srs_drill_list"))} (${Math.min(12,l.length)})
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

      ${l.length===0?`<div class="card"><p class="muted" style="margin:0">${s(o("srs_empty_cat"))}</p></div>`:`
        <div class="vocab-grid">
          ${l.map(c=>{const u=e.progressMap.get(c.id),m=e.favorites.has(c.id);return this.renderWordCard(c,u,m,t.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,t,a,d){const n=c=>A(F.prefs.lang,c);let l=`<span class="badge">${s(n("srs_badge_new"))}</span>`;t?.known||t&&t.stage>=3?l=`<span class="badge ok">${s(n("srs_badge_learned"))}${t.interval_days?` · ${t.interval_days} ${s(n("home_unit_days"))}`:""}</span>`:t&&t.stage>0&&(l=`<span class="badge warn">${s(n("srs_badge_stage"))} ${t.stage}/5${t.next_review?` · ${s(n("srs_badge_rev"))} ${t.next_review.slice(5)}`:""}</span>`);const o=ht(t)?`<span class="badge danger-badge">${s(n("srs_badge_hard"))}</span>`:"";return`
      <article class="card vocab-card">
        <div class="row" style="justify-content:space-between">
          <div class="row" style="gap:6px">
            ${l}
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
        ${e.transcription?`<div class="small muted">[${s(bt(e.transcription,F.prefs.lang))}]</div>`:""}
        <div class="vocab-ru">${s(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${s(yt(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>${s(n("srs_root"))}: <b class="ar">${s(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>${s(n("srs_plural"))}: <b class="ar">${s(ae(e.plural_ar,d))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,t,a){const d=m=>A(F.prefs.lang,m),n=Math.max(1,e.words.length),l=Math.max(0,e.words.length-a.learningCount-a.learnedCount),o=e.history.filter(m=>m.is_correct).length,c=e.history.length>0?Math.round(o/e.history.length*100):100,u=new Map(e.words.map(m=>[m.id,m]));return`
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
                ${e.history.map(m=>{const r=m.word_id?u.get(m.word_id):void 0,h=new Date(m.reviewed_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                      <tr>
                        <td class="ar" style="font-size:21px">${s(r?ae(r.ar_vocalized,t.harakatMode):"—")}</td>
                        <td>${s(r?.ru||"—")}</td>
                        <td>${m.is_correct?`<span class="badge ok">${s(d("stat_res_ok"))}${m.rating===3?` · ${s(d("quiz_rate_easy"))}`:m.rating===1?` · ${s(d("quiz_rate_hard"))}`:""}</span>`:`<span class="badge danger-badge">${s(d("stat_res_err"))}</span>`}</td>
                        <td class="small muted">${m.stage_before??0} → <b>${m.stage_after??0}</b></td>
                        <td class="small muted">${s(h)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,t,a,d,n,l){e.querySelectorAll("[data-srs-sub]").forEach(u=>{u.addEventListener("click",()=>{this.subTab=u.dataset.srsSub||"dictionary",d()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",a.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,d()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,d()}),e.querySelectorAll("[data-pick-goal]").forEach(u=>{u.addEventListener("click",async()=>{if(!a.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",a.onRequireSignIn();return}const m=Number(u.dataset.pickGoal);try{await Xa(m),this.choosingGoal=!1,this.flash=t.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${m} ${Qa(m,["новое слово","новых слова","новых слов"])} в день!`,await n()}catch(r){this.flash=`Ошибка сохранения уровня: ${r.message}`,await n()}})});const o=()=>{const u=lt(t.words,t.progressMap,3,t.todayLog?.new_ids??[]);if(!u.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,a);return}Ve.openDailyNorm({log:{student_id:a.studentId||"",day:t.todayStr,goal:3,new_ids:u.map(m=>m.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile?.streak??0,onFinished:n})};e.querySelector("#srs-start-extra")?.addEventListener("click",o),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!a.studentId||!a.profile?.daily_goal){a.onRequireSignIn();return}try{let u=t.todayLog;if(!u){const m=a.profile.daily_goal,r=Ue(t.words,t.progressMap,t.todayStr,999).length,h=lt(t.words,t.progressMap,hs(m,r)),p=Ue(t.words,t.progressMap,t.todayStr,ps[m]);u=await Ya(h.map(f=>f.id),p.map(f=>f.id))}Ve.openDailyNorm({log:u,extraMode:!1,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile.streak,onFinished:n,onStartExtra:qt(t.words,t.progressMap)>u.new_ids.length?o:void 0})}catch(u){this.flash=`Не удалось запустить норму: ${u.message}`,await n()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const u=fs(t);u.length&&Ve.openWorkout({title:A(F.prefs.lang,"srs_train_badge"),targetWords:u,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!t.todayTraining,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-filter]").forEach(u=>{u.addEventListener("click",()=>{this.filter=u.dataset.dictFilter||"all",d()})});const c=e.querySelector("#srs-dict-search");c?.addEventListener("input",()=>{this.searchQuery=c.value;const u=c.selectionStart??this.searchQuery.length;d();const m=e.querySelector("#srs-dict-search");m&&(m.focus(),m.setSelectionRange(u,u))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const m=(this.filter==="favorites"?l.favWords:this.filter==="difficult"?l.difficultWords:this.filter==="learning"?l.learningWords:this.filter==="learned"?l.learnedWords:t.words).slice(0,12);m.length<2||Ve.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:m,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-say]").forEach(u=>{u.addEventListener("click",()=>{const m=t.words.find(r=>r.id===Number(u.dataset.dictSay));m&&K.speakArabic(m.ar_vocalized,"m",m.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(u=>{u.addEventListener("click",async()=>{const m=Number(u.dataset.toggleFav),r=t.favorites.has(m),h=await Kt(a.studentId,m,r);h?t.favorites.add(m):t.favorites.delete(m),u.textContent=h?"★":"☆",u.classList.toggle("fav-active",h)})})}}async function In(i,e){let t={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},a=null,d=[],n={},l=null,o={};const c=async()=>{t=await xi(e.studentId),n={};for(const[m,r]of Object.entries(t.writtenSubs))r.files?.length&&(n[m]=await na(r.files))},u=()=>{if(a){const m=a;i.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${s(je[m.type])}</span>
              <h3 style="margin:6px 0 0">${s(m.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,i.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{a=null,u()});const r=i.querySelector("#hw-runner-slot");r&&new Ze().mount(r,{exercises:d,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(h,p)=>{await Li(m.id,h,p),a=null,l=`✓ Домашнее задание «${m.title}» сдано (${h}%)! Начислено +25 XP за первое выполнение.`,await c(),u(),await e.onChanged()}});return}i.innerHTML=`
      ${l?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${s(l)}</b></div>`:""}

      <div class="srs-top-cards" style="margin-bottom:16px">
        <!-- Мои группы + Вход по коду приглашения -->
        <section class="card">
          <h3 style="margin:0 0 8px">${s(A(F.prefs.lang,"hw_group_title"))}</h3>
          ${t.groups.length===0?`<p class="small muted" style="margin:0 0 12px">
                   ${s(A(F.prefs.lang,"hw_group_solo_desc"))}
                 </p>`:`
                <div class="list-stack" style="margin-bottom:12px">
                  ${t.groups.map(m=>`
                    <div class="admin-item-row" style="padding:10px 12px">
                      <div>
                        <b>${s(m.name)}</b>
                        <div class="small muted">${s(rt(m.section))}</div>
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
              placeholder="${s(A(F.prefs.lang,"hw_group_code_ph"))}"
              maxlength="12"
              class="admin-select"
              style="width:170px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">${s(A(F.prefs.lang,"hw_group_join"))}</button>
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
            ${t.assignments.map(m=>{const r=t.groups.find(p=>p.id===m.group_id)?.name||"Группа";if(m.type==="written"){const p=t.writtenSubs[m.id],f=n[m.id]??[],v=t.refs[m.id],_=p?p.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':p.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${s(r)}</span>
                          <span class="badge">${s(je[m.type])}</span>
                          ${m.due_date?`<span class="small muted">Срок: <b>${s(m.due_date)}</b></span>`:""}
                        </div>
                        ${_}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${s(m.title)}</h4>
                      ${m.instructions?`<p class="small muted" style="margin:0 0 10px">${s(m.instructions)}</p>`:""}

                      ${p?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>Комментарий преподавателя:</b> ${s(p.teacher_comment)}
                             </div>`:""}

                      ${p&&v?`<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>🔑 Эталон для самопроверки:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${s(v)}</div>
                             </div>`:""}

                      ${f.length?`<div class="small muted" style="margin-bottom:6px">Ваши загруженные фото тетради (${f.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${f.map(b=>b.name.toLowerCase().endsWith(".pdf")?`<a href="${s(b.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${s(b.name)}</a>`:`<a href="${s(b.url)}" target="_blank" rel="noopener">
                                          <img src="${s(b.url)}" alt="${s(b.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
                                        </a>`).join("")}
                             </div>`:""}

                      ${o[m.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>${s(o[m.id])}</b>
                             </div>`:""}

                      <details ${!p||p.status==="redo"?"open":""}>
                        <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                          ${p?"Обновить ответ или прикрепить новые фото тетради":"✍️ Сдать письменную работу / фото тетради (+25 XP)"}
                        </summary>
                        <form class="form-submit-written" data-asg-id="${m.id}" style="margin-top:10px">
                          <div class="field">
                            <label class="small">Письменный ответ или комментарий к работе</label>
                            <textarea
                              name="note"
                              rows="2"
                              class="admin-textarea"
                              placeholder="Можете написать арабский текст или комментарий к фото тетради..."
                            >${s(p?.note||"")}</textarea>
                          </div>
                          <div class="field">
                            <label class="small">Фото тетради или PDF (до 10 файлов, до 10 МБ)</label>
                            <input type="file" name="files" accept="image/jpeg,image/png,image/webp,application/pdf" multiple />
                          </div>
                          <button type="submit" class="btn sm">Отправить работу преподавателю</button>
                        </form>
                      </details>
                    </div>
                  `}const h=t.quizSubs[m.id];return`
                  <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                    <div class="row" style="justify-content:space-between;margin-bottom:6px">
                      <div class="row" style="gap:6px">
                        <span class="badge">${s(r)}</span>
                        <span class="badge">${s(je[m.type])}</span>
                        ${m.due_date?`<span class="small muted">Срок: <b>${s(m.due_date)}</b></span>`:""}
                      </div>
                      ${h?`<span class="badge ok">✓ Сдано: ${h.score}%</span>`:`<span class="badge">Вопросов: ${m.question_count}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${s(m.title)}</h4>
                    ${m.instructions?`<p class="small muted" style="margin:0 0 10px">${s(m.instructions)}</p>`:""}
                    ${h?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${s(h.teacher_comment)}
                           </div>`:""}
                    ${o[m.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>${s(o[m.id])}</b>
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${m.id}">
                      ${h?"Пройти повторно для улучшения балла":"▶ Начать выполнение (+25 XP)"}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,i.querySelectorAll("[data-leave-group]").forEach(m=>{m.addEventListener("click",async()=>{const r=m.dataset.leaveGroup||"",h=m.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${h}»?`)&&(await ki(r),l=`Вы покинули группу «${h}».`,await c(),u(),await e.onChanged())})}),i.querySelectorAll("[data-start-hw-quiz]").forEach(m=>{m.addEventListener("click",async()=>{const r=m.dataset.startHwQuiz||"",h=t.assignments.find(p=>p.id===r);if(h){m.setAttribute("disabled","true"),m.textContent="Загрузка заданий…";try{delete o[r];const p=await Si(r);if(!p.length){o[r]="В выбранном уроке пока нет опубликованных тестовых упражнений.",u();return}a=h,d=p,u()}catch(p){o[r]=`Ошибка загрузки задания: ${p.message}`,u()}}})}),i.querySelectorAll(".form-submit-written").forEach(m=>{m.addEventListener("submit",async r=>{r.preventDefault();const h=m.dataset.asgId||"",p=m.querySelector('textarea[name="note"]'),f=m.querySelector('input[type="file"]'),v=m.querySelector('button[type="submit"]'),_=(p?.value||"").trim(),b=f?.files,L=t.writtenSubs[h]?.files??[];if(!_&&(!b||b.length===0)&&L.length===0){o[h]="Напишите ответ или прикрепите хотя бы одно фото тетради.",u();return}v&&(v.disabled=!0,v.textContent="Загрузка файлов в защищённое хранилище…");try{let k=[...L];if(b&&b.length>0){const w=await Ei(e.studentId,h,b);k=[...L,...w].slice(-10)}await qi({assignmentId:h,note:_,files:k}),o[h]="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await c(),u(),await e.onChanged()}catch(k){o[h]=`Не удалось отправить работу: ${k.message}`,u()}})})};await c(),u()}const Tn={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function Mn(i,e){const t=e.profile,a=e.overview,d=Gt(t?.tz||"Europe/Moscow"),n=`cabinet_snap:${e.userId}`;let l={lp:[],wp:[],att:[],xp:[],day:null};if(ie())try{const[z,j,G,q,W]=await Promise.all([x.from("lesson_progress").select("*").eq("student_id",e.userId),x.from("word_progress").select("*").eq("student_id",e.userId),x.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),x.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),x.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",d).maybeSingle()]);l={lp:z.data??[],wp:j.data??[],att:G.data??[],xp:q.data??[],day:W.data??null},tt(n,l)}catch{l=await we(n)??l}else l=await we(n)??l;const o={data:l.lp},c={data:l.wp},u={data:l.att},m={data:l.xp};l.day;const r=Wt(),h=o.data??[],p=(a?.lessons??[]).filter(z=>z.status==="published"),f=new Set(p.map(z=>z.id)),v=new Set,_=new Set;for(const[z,j]of Object.entries(r)){const G=Number(z);f.has(G)&&(j.best_score>=he&&v.add(G),j.golden&&_.add(G))}for(const z of h)f.has(z.lesson_id)&&((z.best_score>=he||z.completed_at)&&v.add(z.lesson_id),z.golden&&_.add(z.lesson_id));const b=Math.max(1,p.length),L=Math.min(100,Math.round(v.size/b*100)),k=c.data??[],w=k.filter(z=>Xe(z)).length,$=k.filter(z=>z.stage>0&&z.stage<3&&!z.known).length,N=u.data??[],C=N.filter(z=>z.passed&&z.exams?.scope!=="placement").length,M=m.data??[],I=M.filter(z=>z.day===d).reduce((z,j)=>z+j.amount,0),P=a?.levels.find(z=>z.id===t?.current_level_id)||a?.levels.find(z=>z.number===1)||a?.levels.find(z=>z.number===0)||null,R=a?.modules.find(z=>z.id===t?.current_module_id)||a?.modules.find(z=>z.level_id===P?.id)||null,T=F.prefs.lang,y=z=>A(T,z),S=z=>z==="norm"?y("src_norm"):z==="training"?y("src_training"):z==="lesson_check"?y("src_lesson"):z==="skill"?y("src_skill"):z==="exam"?y("src_exam"):z==="hw"?y("src_hw"):Tn[z]||z,E=[{title:y("ach_1_t"),sub:y("ach_1_s"),unlocked:v.size>=1},{title:y("ach_2_t"),sub:y("ach_2_s"),unlocked:_.size>=1},{title:y("ach_3_t"),sub:y("ach_3_s"),unlocked:(t?.streak??0)>=3},{title:y("ach_4_t"),sub:y("ach_4_s"),unlocked:w>=25},{title:y("ach_5_t"),sub:y("ach_5_s"),unlocked:C>=1},{title:y("ach_6_t"),sub:y("ach_6_s"),unlocked:v.size>=12}],B=t?.role==="teacher"||t?.role==="admin",Y=t?.role==="admin",oe=Y?y("role_admin"):t?.role==="teacher"?y("role_teacher"):y("role_student");i.innerHTML=`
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
          ${s(y("home_cur_level"))}: <b style="color:var(--ink)">${s(P?.title||"L1")}</b>
          ${R?` · ${s(y("study_module_word"))}: <b style="color:var(--ink)">${s(R.title)}</b>`:""}
        </p>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>${s(y("prof_total_prog"))}</span>
          <b>${v.size} / ${p.length} (${L}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${L}%"></div></div>
      </div>
    </section>

    ${B?`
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
        <div style="font-size:28px;font-weight:800;margin:4px 0">${C}</div>
        <div class="small muted">${s(y("prof_exams_sub"))}: <b>${N.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${s(y("prof_activity_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${t?.streak??0} ${s(y("home_unit_days"))}</div>
        <div class="small muted">${s(y("prof_activity_sub").replace("{x}",String(t?.xp??0)).replace("{t}",String(I)))}</div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">${s(y("prof_achievements"))}</h3>
        <span class="badge ok">${s(y("prof_opened_of"))}: ${E.filter(z=>z.unlocked).length} / ${E.length}</span>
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
          <span style="font-size:18px;font-weight:800">${s(y("prof_history_title"))}</span>
          <span class="badge">${M.length} ▾</span>
        </summary>
        <div style="margin-top:12px">
          ${M.length===0&&N.length===0?`<p class="small muted" style="margin:0">${s(y("prof_history_empty"))}</p>`:`
            <div class="list-stack" id="cab-history-list">
              ${M.map((z,j)=>{const G=new Date(z.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                    <div class="admin-item-row" ${j>=5?'data-hist-extra="1" style="display:none;padding:10px 12px"':'style="padding:10px 12px"'}>
                      <div>
                        <b>${s(S(z.source))}</b>
                        <div class="small muted">${s(G)}</div>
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
  `,i.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),i.querySelector("#cab-history-more")?.addEventListener("click",z=>{i.querySelectorAll('[data-hist-extra="1"]').forEach(j=>{j.style.display=""}),z.currentTarget.remove()});const X=i.querySelector("#student-groups-hw-slot");X&&await In(X,{studentId:e.userId,harakatMode:t?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}function de(i){const e=[...i];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function Ms(i){return(i||"").trim().split(/\s+/).map(e=>e.replace(/^[.,!?:;،؛؟«»"()[\]…–—-]+|[.,!?:;،؛؟«»"()[\]…–—-]+$/g,"").trim()).filter(e=>e.length>0&&/[\u0600-\u06FF]/.test(e))}function Cs(i,e,t,a=3){const d=t==="ru"?i.ru.trim().toLowerCase():Se(i.ar_vocalized),n=new Set([d]),l=[];for(const o of de(e)){const c=(t==="ru"?o.ru:o.ar_vocalized).trim();if(!c)continue;const u=t==="ru"?c.toLowerCase():Se(c);if(!(!u||n.has(u))&&(n.add(u),l.push(c),l.length>=a))break}return l}function Cn(i,e,t=3){const a=i.ru.trim().toLowerCase(),d=new Set([a]),n=[];for(const l of de(e)){const o=(l.ru||"").trim();if(!o)continue;const c=o.toLowerCase();if(!d.has(c)&&(d.add(c),n.push(o),n.length>=t))break}return n}function Rs(i,e){const t=w=>A(e,w),a=i.lesson.id,d=i.lesson.lesson_type==="alphabet"||i.lines.length<2,n=d?10:12,l=i.words.filter(w=>w.ar_vocalized?.trim()&&w.ru?.trim()),o=i.lines.filter(w=>w.ar_vocalized?.trim()&&w.ru?.trim()),c=i.exercises.filter(w=>w.type!=="pronunciation_repeat");let u=-1e3;const m=()=>--u,r=[],h=new Set,p=new Set,f=new Set,v=new Set,_=w=>{const $=Cs(w,l,"ru",3);return $.length<2?null:(h.add(w.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"listening",type:"listen_pick",prompt_ru:t("fc_listen_word"),prompt_ar:w.ar_vocalized,audio_url:w.audio_url,payload:{tts_text:w.ar_vocalized,options:[w.ru.trim(),...$],correct:0},explanation:`${w.ar_vocalized} — ${w.ru.trim()}`,difficulty:1,is_exam_pool:!1,status:"published",sort:0})},b=w=>{const $=Cs(w,l,"ar_vocalized",3);return $.length<2?null:(p.add(w.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"grammar_vocab",type:"ru2ar",prompt_ru:t("fc_ru2ar_word").replace("{meaning}",w.ru.trim()),prompt_ar:null,audio_url:null,payload:{options:[w.ar_vocalized.trim(),...$],correct:0},explanation:`${w.ar_vocalized} — ${w.ru.trim()}`,difficulty:1,is_exam_pool:!1,status:"published",sort:0})},L=w=>{const $=Ms(w.ar_vocalized);return $.length<3||$.length>8?null:(f.add(w.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"writing",type:"build_sentence",prompt_ru:t("fc_build_phrase").replace("{meaning}",w.ru.trim()),prompt_ar:null,audio_url:null,payload:{target_tokens:$,distractors:[]},explanation:`${w.ar_vocalized} — ${w.ru.trim()}`,difficulty:2,is_exam_pool:!1,status:"published",sort:0})},k=w=>{const $=Cn(w,o,3);return $.length<2?null:(f.add(w.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"listening",type:"listen_pick",prompt_ru:t("fc_listen_phrase"),prompt_ar:w.ar_vocalized,audio_url:w.audio_url,payload:{tts_text:w.ar_vocalized,options:[w.ru.trim(),...$],correct:0},explanation:`${w.ar_vocalized} — ${w.ru.trim()}`,difficulty:2,is_exam_pool:!1,status:"published",sort:0})};if(d){for(const $ of de(l)){if(h.size>=2)break;const N=_($);N&&r.push(N)}const w=de(l).filter($=>!h.has($.id));for(const $ of[...w,...de(l)]){if(p.size>=2)break;if(p.has($.id))continue;const N=b($);N&&r.push(N)}for(const $ of de(c)){if(r.length>=n)break;v.add($.id),r.push($)}}else{const w=[...de(l.filter(T=>!!T.audio_url)),...de(l.filter(T=>!T.audio_url))];for(const T of w){if(h.size>=3)break;if(h.has(T.id))continue;const y=_(T);y&&r.push(y)}const $=[...de(l.filter(T=>!h.has(T.id))),...de(l.filter(T=>h.has(T.id)))];for(const T of $){if(p.size>=3)break;if(p.has(T.id))continue;const y=b(T);y&&r.push(y)}let N=0;const C=de(o.filter(T=>{const y=Ms(T.ar_vocalized).length;return y>=3&&y<=8}));for(const T of C){if(N>=2)break;const y=L(T);y&&(r.push(y),N++)}const M=[...de(o.filter(T=>!f.has(T.id)&&!!T.audio_url)),...de(o.filter(T=>!f.has(T.id)&&!T.audio_url)),...de(o.filter(T=>f.has(T.id)))];for(const T of M){const y=k(T);if(y){r.push(y);break}}const I=new Set(["grammar_choice","reading_comprehension","dialog_comprehension","fill_blank","translate_sentence","matching"]),P=[...de(c.filter(T=>I.has(T.type))),...de(c.filter(T=>!I.has(T.type)))];let R=0;for(const T of P){if(R>=3||r.length>=n)break;v.add(T.id),r.push(T),R++}}for(const w of de(c)){if(r.length>=n)break;v.has(w.id)||(v.add(w.id),r.push(w))}for(const w of de(l)){if(r.length>=n)break;if(!h.has(w.id)){const $=_(w);$&&r.push($)}if(r.length>=n)break;if(!p.has(w.id)){const $=b(w);$&&r.push($)}}for(const w of de(o)){if(r.length>=n)break;if(f.has(w.id))continue;const $=k(w);$&&r.push($)}return de(r)}function pe(i,e){let t=A(document.documentElement.lang,i);if(e)for(const[a,d]of Object.entries(e))t=t.replace(`{${a}}`,d);return t}class Rn{selectedIndex=0;selectedForm="isolated";mount(e,t){const a=t.letters??[],d=t.harakat??[],n=t.audio_map??{};if(!a.length){e.innerHTML=`<p class="muted">${s(pe("alpha_empty"))}</p>`;return}const l=()=>{const o=a[this.selectedIndex]||a[0],c=[["isolated",pe("alpha_form_isolated")],["initial",pe("alpha_form_initial")],["medial",pe("alpha_form_medial")],["final",pe("alpha_form_final")]],u=o.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${a.map((r,h)=>`
            <button type="button" class="alpha-tab ${h===this.selectedIndex?"active":""}" data-letter-idx="${h}">
              <span class="ar alpha-tab-char">${s(r.char)}</span>
              <span>${s(r.name_ru)}</span>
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
                ${c.map(([r,h])=>`
                  <button type="button" class="form-box ${this.selectedForm===r?"active":""}" data-form-key="${r}">
                    <span class="ar form-glyph">${s(o.forms[r])}</span>
                    <span class="small muted">${s(h)}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">${s(pe("alpha_syllables_title"))}</div>
              <div class="row">
                ${o.syllables.map(r=>`
                  <button type="button" class="syllable-btn" data-speak="${s(r)}">
                    <span class="ar">${s(r)}</span>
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
              <p class="small muted" style="margin:2px 0 0">${s(pe("alpha_tracing_hint",{g:u}))}</p>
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
            ${d.map(r=>`
              <div class="card">
                <div class="row" style="justify-content:space-between">
                  <b>${s(r.name)}</b>
                  <button type="button" class="syllable-btn sm" data-speak="${s(r.sample)}">
                    <span class="ar">${s(r.sample)}</span>
                  </button>
                </div>
                <p class="small muted" style="margin:8px 0 0">${s(r.desc)}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      `,e.querySelectorAll("[data-letter-idx]").forEach(r=>{r.addEventListener("click",()=>{this.selectedIndex=Number(r.dataset.letterIdx||0),this.selectedForm="isolated",l()})}),e.querySelectorAll("[data-form-key]").forEach(r=>{r.addEventListener("click",()=>{this.selectedForm=r.dataset.formKey||"isolated",l()})}),e.querySelectorAll("[data-speak]").forEach(r=>{r.addEventListener("click",()=>{const h=r.dataset.speak||"";K.speakArabic(h,"m",n[h]||null)})});const m=e.querySelector("#trace-canvas");m&&(this.initTracingCanvas(m,u),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(m,u)}))};l()}initTracingCanvas(e,t){const a=e.getContext("2d");if(!a)return;const d=e.width,n=e.height;a.clearRect(0,0,d,n),a.save(),a.strokeStyle="rgba(15, 110, 86, 0.25)",a.setLineDash([8,6]),a.lineWidth=2,a.beginPath(),a.moveTo(32,n*.68),a.lineTo(d-32,n*.68),a.stroke(),a.setLineDash([]),a.fillStyle="rgba(15, 110, 86, 0.55)",a.font="600 13px Manrope, sans-serif",a.textAlign="right",a.fillText(pe("alpha_rtl_arrow"),d-36,26),a.fillStyle="rgba(15, 110, 86, 0.16)",a.font='700 126px "Noto Naskh Arabic", "Amiri", serif',a.textAlign="center",a.textBaseline="alphabetic",a.direction="rtl",a.fillText(t,d/2,n*.68),a.restore();let l=!1;const o=u=>{const m=e.getBoundingClientRect();return{x:(u.clientX-m.left)*e.width/m.width,y:(u.clientY-m.top)*e.height/m.height}};e.onpointerdown=u=>{l=!0,e.setPointerCapture(u.pointerId);const m=o(u);a.strokeStyle="#0f6e56",a.lineWidth=7,a.lineCap="round",a.lineJoin="round",a.beginPath(),a.moveTo(m.x,m.y)},e.onpointermove=u=>{if(!l)return;const m=o(u);a.lineTo(m.x,m.y),a.stroke()};const c=()=>{l=!1};e.onpointerup=c,e.onpointercancel=c}}class zn{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;cardDirection="ar2tr";playingSectionId=null;activeLineId=null;mount(e,t){this.harakat=t.initialHarakat,this.tab="main",this.rootFilter=null;const{bundle:a}=t,d=a.lesson.lesson_type==="alphabet",n=a.sections.some(h=>h.kind==="dialog"),l=a.sections.some(h=>h.kind==="text")||a.lesson.lesson_type==="reading",o=F.prefs.lang,c=h=>A(o,h),u=c(d?"les_tab_alphabet":l&&!n?"les_tab_reading":l&&n?"les_tab_dialog_text":"les_tab_dialog"),m=new Map(t.characters.map(h=>[h.id,h])),r=()=>{K.stop(),this.playingSectionId=null,this.activeLineId=null;const h=[["main",u],["vocabulary",`${c("les_tab_vocab")} (${a.words.length})`],...a.words.length>0?[["cards",c("les_tab_cards")]]:[],["grammar",c("les_tab_grammar")],["exercises",`${c("les_tab_exercises")} (${a.exercises.length})`],["final_check",c("les_tab_final")]];e.innerHTML=`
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
            <span class="badge ok">${s(c(d?"les_tab_alphabet":l&&!n?"les_tab_reading":"les_main_course"))} · ~${a.lesson.estimated_min} ${s(c("study_min"))}</span>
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
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{K.stop(),t.onBack()}),e.querySelectorAll("[data-harakat]").forEach(f=>{f.addEventListener("click",()=>{this.harakat=f.dataset.harakat||"full",r()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,r()}),e.querySelectorAll("[data-ltab]").forEach(f=>{f.addEventListener("click",()=>{this.tab=f.dataset.ltab||"main",r()})}),e.querySelectorAll("[data-speak-source]").forEach(f=>{f.addEventListener("click",()=>{const v=f.dataset.speakSource||"",_=f.dataset.sourceAudio||null,b=f.dataset.sourceType==="quran";K.speakArabic(v,"m",_,!b)})});const p=e.querySelector("#lesson-tab-body");if(p)if(this.tab==="main")if(d){const f=a.sections.find(v=>v.kind==="alphabet");new Rn().mount(p,f?.config||{})}else this.renderDialogs(p,a,m);else this.tab==="vocabulary"?this.renderVocabulary(p,a,t.studentId,t):this.tab==="cards"?new ca().mount(p,{words:a.words,harakatMode:this.harakat,studentId:t.studentId,initialDirection:this.cardDirection,onDirectionChange:f=>{this.cardDirection=f}}):this.tab==="grammar"?this.renderGrammar(p,a):this.tab==="exercises"?new Ze().mount(p,{exercises:a.exercises,harakatMode:this.harakat,finalCheckMode:!1}):this.tab==="final_check"&&this.renderFinalCheck(p,t)};r()}renderIslamicSources(e){return e.map(t=>{let a=t.title;const d=F.prefs.lang;if(t.source_type==="quran"&&t.surah_name_ru&&t.ayah_from){const n=t.ayah_to&&t.ayah_to!==t.ayah_from?`${t.ayah_from}–${t.ayah_to}`:`${t.ayah_from}`;a=A(d,"les_quran_cite").replace("{num}",String(t.surah_number??"")).replace("{name}",t.surah_name_ru).replace("{ayah}",n)}else if(t.source_type==="hadith"&&t.collection_name){const n=t.authenticity_grade==="sahih"?A(d,"les_hadith_sahih"):t.authenticity_grade||"";a=A(d,"les_hadith_cite").replace("{col}",t.collection_name).replace("{num}",t.hadith_number?`, № ${t.hadith_number}`:"").replace("{grade}",n)}return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">${s(A(F.prefs.lang,"les_source_verified"))}</span>
                ${t.source_type==="quran"?`<span class="badge">${s(A(F.prefs.lang,"les_reciter_husary"))}</span>`:""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${s(t.ar_text)}"
                data-source-audio="${s(t.audio_url||"")}"
                data-source-type="${s(t.source_type)}"
              >
                ${re} <span>${s(A(F.prefs.lang,"les_listen"))}</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${s(ae(t.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${s(t.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${s(a)}</div>
          </aside>
        `}).join("")}renderDialogs(e,t,a){const d=t.sections.filter(u=>u.kind==="dialog"||u.kind==="text"),n=t.lesson.lesson_type==="reading",l=d.length>0?d.map(u=>({id:u.id,kind:u.kind==="text"||n?"text":"dialog",title:u.title,titleAr:u.title_ar,lines:t.lines.filter(m=>m.section_id===u.id)})):[{id:0,kind:n?"text":"dialog",title:n?"Текст для чтения":"Диалог урока",titleAr:null,lines:t.lines}],o=l.every(u=>u.kind==="text"),c=()=>{const u=F.prefs.lang,m=r=>A(u,r);e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${s(m(o?"les_reading_hint":"les_dialog_hint"))}
        </p>
        ${l.map(r=>r.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${s(r.title)}</h3>
                      ${r.titleAr?`<div class="ar small muted">${s(ae(r.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">${s(m("les_tr_paragraph"))}</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">${s(m("les_tr_sentences"))}</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===r.id?"gold":""}" data-play-scene="${r.id}">
                        ${this.playingSectionId===r.id?`${ls} <span>${s(m("les_stop"))}</span>`:`${rs} <span>${s(m("les_play_all_text"))}</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${r.lines.map((h,p)=>`
                            <div class="reading-sentence-row ${this.activeLineId===h.id?"speaking":""}" data-line-id="${h.id}">
                              <div class="reading-sentence-num">${p+1}</div>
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
                        ${r.lines.map(h=>`<span class="reading-sentence ${this.activeLineId===h.id?"speaking":""}" data-line-id="${h.id}" title="Нажмите, чтобы прослушать это предложение">${s(ae(h.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>${s(m("les_tr_divider"))}</span></div>
                        <div class="reading-tr-prose">
                          ${r.lines.map(h=>`<span class="reading-tr-sentence ${this.activeLineId===h.id?"speaking":""}" data-line-id="${h.id}">${s(h.ru)}</span>`).join(" ")}
                        </div>
                      `:""}
                    </div>
                  `}
                </article>
              `:`
              <div class="card" style="margin-bottom:16px">
                <div class="row" style="justify-content:space-between;margin-bottom:14px">
                  <div>
                    <h3 style="margin:0">${s(r.title)}</h3>
                    ${r.titleAr?`<div class="ar small muted">${s(ae(r.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===r.id?"gold":""}" data-play-scene="${r.id}">
                    ${this.playingSectionId===r.id?`${ls} <span>${s(m("les_stop"))}</span>`:`${rs} <span>${s(m("les_play_all_dialog"))}</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${r.lines.map(h=>{const p=h.character_id?a.get(h.character_id):void 0,f=p?.name_ru||"",v=h.speaker_name_ar||p?.name_ar||"",_=this.activeLineId===h.id;return`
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
      `,e.querySelectorAll("[data-tr-mode]").forEach(r=>{r.addEventListener("click",()=>{this.readingTrMode=r.dataset.trMode||"paragraph",c()})}),e.querySelectorAll("[data-line-id]").forEach(r=>{r.addEventListener("click",()=>{const h=Number(r.dataset.lineId),p=t.lines.find(f=>f.id===h);p&&(this.playingSectionId=null,this.activeLineId=p.id,c(),K.speakArabic(p.ar_vocalized,p.voice,p.audio_url).then(()=>{this.activeLineId===p.id&&(this.activeLineId=null,c())}))})}),e.querySelectorAll("[data-play-scene]").forEach(r=>{r.addEventListener("click",()=>{const h=Number(r.dataset.playScene);if(this.playingSectionId===h){K.stop(),this.playingSectionId=null,this.activeLineId=null,c();return}const p=l.find(f=>f.id===h);p&&(this.playingSectionId=h,K.playDialogSequence(p.lines,f=>{this.activeLineId=f,f===null&&(this.playingSectionId=null),c()}))})})};c()}renderVocabulary(e,t,a,d){const n=[...new Set(t.words.map(r=>r.root).filter(r=>!!r))],l=this.rootFilter?t.words.filter(r=>r.root===this.rootFilter):t.words,o=Je(),c=d?.practicedWordIds??new Set,u=t.words.filter(r=>c.has(r.id)).length,m=r=>A(F.prefs.lang,r);e.innerHTML=`
      ${t.words.length>0&&d?.onPracticeLessonWords?`
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <b>${s(m("les_vocab_practice_title"))}</b>
            <div class="small muted"><b>${u}</b> / <b>${t.words.length}</b> (≥ 70%)</div>
          </div>
          <button type="button" class="btn sm" id="lesson-practice-words">${s(m("les_vocab_practice_btn"))}</button>
        </div>
      `:""}
      ${n.length?`
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">${s(m("les_roots_nav"))}</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter===null?"active":""}" data-root="">${s(m("srs_filter_all"))} (${t.words.length})</button>
            ${n.map(r=>`<button type="button" class="seg-btn ${this.rootFilter===r?"active":""}" data-root="${s(r)}"><span class="ar">${s(r)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${l.map(r=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${r.part_of_speech?`<span class="badge">${s(yt(r.part_of_speech))}</span>`:""}
                ${r.gender?`<span class="badge">${s(A(F.prefs.lang,r.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
                ${c.has(r.id)?`<span class="badge ok">${s(m("les_in_practice"))}</span>`:""}
              </div>
              <div class="row" style="gap:6px">
                <button
                  type="button"
                  class="icon-btn ${o.has(r.id)?"fav-active":""}"
                  title="${o.has(r.id)?"Убрать из избранного":"В избранное"}"
                  data-fav-word="${r.id}"
                >${o.has(r.id)?"★":"☆"}</button>
                <button type="button" class="icon-btn" title="Прослушать слово" data-speak-word="${r.id}">
                  ${re}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${s(ae(r.ar_vocalized,this.harakat))}</div>
            ${r.transcription?`<div class="small muted">[${s(bt(r.transcription,F.prefs.lang))}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${s(r.ru)}</div>`:""}

            <div class="vocab-meta">
              ${r.plural_ar?`<div><span class="muted">${s(m("srs_plural"))}:</span> <span class="ar" style="font-size:18px">${s(ae(r.plural_ar,this.harakat))}</span></div>`:""}
              ${r.root?`<div><span class="muted">${s(m("srs_root"))}:</span> <button type="button" class="link-chip ar" data-root="${s(r.root)}">${s(r.root)}</button></div>`:""}
            </div>

            ${r.grammar_notes?`<p class="small muted" style="margin:8px 0 0" dir="ltr">${this.renderMixedArabic(r.grammar_notes)}</p>`:""}

            ${r.examples.length?`
              <div class="vocab-examples">
                ${r.examples.map(h=>`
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
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{d?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(r=>{r.addEventListener("click",()=>{const h=r.dataset.root||"";this.rootFilter=h||null,this.renderVocabulary(e,t,a,d)})}),e.querySelectorAll("[data-fav-word]").forEach(r=>{r.addEventListener("click",async()=>{const h=Number(r.dataset.favWord),p=await Kt(a,h,o.has(h));p?o.add(h):o.delete(h),r.textContent=p?"★":"☆",r.classList.toggle("fav-active",p)})}),e.querySelectorAll("[data-speak-word]").forEach(r=>{r.addEventListener("click",()=>{const h=Number(r.dataset.speakWord),p=t.words.find(f=>f.id===h);p&&K.speakArabic(p.ar_vocalized,"m",p.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(r=>{r.addEventListener("click",()=>{const h=r.dataset.speakWe||"",p=r.dataset.speakWeUrl||null;K.speakArabic(h,"m",p)})})}renderGrammar(e,t){if(!t.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=t.grammar.map(a=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${s(a.title)}</h2>
        ${a.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${s(a.title_ar)}</div>`:""}
        <div class="gram-prose">${wa(a.explanation_md)}</div>

        ${(a.tables_json||[]).map(d=>`
          <div class="table-wrap" style="margin-top:16px">
            ${d.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${s(d.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${d.headers.map(n=>`<th>${s(n)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${d.rows.map(n=>`<tr>${n.map(l=>{const o=/[\u0600-\u06FF]/.test(l),c=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(l);return o&&!c?`<td class="ar" dir="rtl" style="font-size:20px">${s(ae(l,this.harakat))}</td>`:o?`<td dir="ltr">${this.renderMixedArabic(l)}</td>`:`<td>${s(l)}</td>`}).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(a.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">${s(A(F.prefs.lang,"les_gram_compare"))}</h3>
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
          <h3 style="margin:18px 0 8px">${s(A(F.prefs.lang,"les_gram_examples"))}</h3>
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
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(a=>{a.addEventListener("click",()=>{K.speakArabic(a.dataset.speakGram||"","m",a.dataset.speakGramUrl||null)})})}renderFinalCheck(e,t){const a=F.prefs.lang,d=c=>A(a,c);let n=Rs(t.bundle,a);e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">${s(d("les_final_title"))}</h3>
        <p class="small muted" style="margin:0 0 6px">${s(d("les_final_desc"))}</p>
        <p class="small muted" style="margin:0 0 12px">
          ≥ <b>${he}%</b> (≥ <b>90%</b> — ${s(d("study_golden"))})
        </p>
        <button type="button" class="btn gold" id="start-final-check">${s(d("les_final_start"))} (${n.length})</button>
      </div>
      <div id="final-runner-slot"></div>
    `;const l=c=>{const u=e.querySelector("#final-runner-slot");if(!u)return;const m=c?n:Rs(t.bundle,F.prefs.lang);n=m,new Ze().mount(u,{exercises:m,harakatMode:this.harakat,finalCheckMode:!0,onRestart:()=>l(!1),onComplete:async(r,h)=>{await $a(t.studentId,t.bundle.lesson.id,r,h.map(_=>({prompt:_.prompt,yours:_.yours,expected:_.expected}))),await t.onProgressUpdated();const p=r>=he,f=F.prefs.lang,v=document.createElement("div");v.className="card",v.style.marginBottom="14px",v.style.borderColor=p?"var(--ok)":"var(--danger)",v.innerHTML=`
            <span class="badge ${p?"ok":"danger-badge"}">
              ${s((p?A(f,"les_passed_badge"):A(f,"les_failed_badge")).replace("{pct}",String(r)).replace("{need}",String(he)))}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${s((p?A(f,"les_passed_desc"):A(f,"les_failed_desc")).replace("{need}",String(he)))}
            </p>
            <div class="row" style="gap:8px">
              ${t.bundle.words.length>0&&t.onPracticeLessonWords?`<button type="button" class="btn sm" id="final-practice-words">${s(A(f,"les_practice_words_btn"))}</button>`:""}
              <button type="button" class="btn outline sm" id="final-back-module">${s(A(f,"les_back_module_btn"))}</button>
            </div>
          `,u.prepend(v),v.querySelector("#final-practice-words")?.addEventListener("click",()=>{t.onPracticeLessonWords?.()}),v.querySelector("#final-back-module")?.addEventListener("click",()=>{K.stop(),t.onBack()})}})};let o=!1;e.querySelector("#start-final-check")?.addEventListener("click",()=>{l(!o),o=!0})}renderMixedArabic(e){const t=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;let a="",d=0;for(const n of e.matchAll(t)){const l=n.index??0;l>d&&(a+=s(e.slice(d,l))),a+=`<span class="ar-inline" dir="rtl">${s(ae(n[0],this.harakat))}</span>`,d=l+n[0].length}return d<e.length&&(a+=s(e.slice(d))),a}renderCompareSide(e){const t=/[\u0600-\u06FF]/.test(e),a=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(e);return t&&!a?`<div class="ar" dir="rtl" style="font-size:20px">${s(ae(e,this.harakat))}</div>`:t?`<div dir="ltr" style="font-size:15px;line-height:1.5">${this.renderMixedArabic(e)}</div>`:`<div style="font-size:15px">${s(e)}</div>`}}const zs='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',Nn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';function ua(i){return`ar_inbox_cache_${i}`}function On(i){try{const e=localStorage.getItem(ua(i));if(!e)return null;const t=JSON.parse(e);return Array.isArray(t)?t:null}catch{return null}}function Ie(i,e){try{localStorage.setItem(ua(i),JSON.stringify(e))}catch{}}async function pa(i){document.getElementById("ar-notif-backdrop")?.remove();const e=On(i.studentId);let t=e?[...e]:[];const a=document.createElement("div");a.id="ar-notif-backdrop",a.className="settings-backdrop",a.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top" aria-label="Закрыть">✕</button>
      </div>
      <div id="notif-body-slot"></div>
    </div>
  `;const d=()=>{a.remove()};a.addEventListener("click",o=>{o.target===a&&d()}),a.querySelector("#notif-close-top")?.addEventListener("click",d);const n=a.querySelector("#notif-body-slot");if(!n)return;const l=(o=!1)=>{const c=t.filter(u=>!u.read_at).length;if(i.onUnreadChanged(c),o&&t.length===0){n.innerHTML=`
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
        ${t.map(u=>{const m=!u.read_at;return`
              <div
                class="notif-card ${m?"unread":""}"
                data-notif-id="${s(u.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${m?"var(--brand)":"var(--border)"};background:${m?"var(--brand-soft)":"var(--bg)"}"
              >
                <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
                  <div class="row" style="gap:6px;flex-wrap:wrap;min-width:0">
                    ${m?'<span class="badge ok">Новое</span>':""}
                    ${u.audience_label?`<span class="badge">${s(u.audience_label)}</span>`:""}
                  </div>
                  <div class="row" style="gap:8px;flex-shrink:0;align-items:center">
                    <span class="small muted">${new Date(u.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}</span>
                    <button
                      type="button"
                      class="notif-del-btn"
                      data-del-notif="${s(u.message_id)}"
                      title="Удалить уведомление"
                      aria-label="Удалить уведомление"
                      style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--muted);cursor:pointer;padding:0"
                    >${Nn}</button>
                  </div>
                </div>
                <div style="font-weight:800;margin-bottom:4px">${s(u.title)}</div>
                ${u.body?`<div class="small" style="white-space:pre-wrap;opacity:.92">${s(u.body)}</div>`:""}
                ${u.assignment_id?`<div style="margin-top:8px">
                         <button type="button" class="btn sm" data-goto-hw="${s(u.message_id)}">Открыть задание →</button>
                       </div>`:u.audience_label&&u.audience_label.includes("эфир")||u.body.includes("#live")?`<div style="margin-top:8px">
                         <button type="button" class="btn gold sm" data-goto-live="${s(u.message_id)}">📹 Войти в прямой эфир →</button>
                       </div>`:""}
              </div>
            `}).join("")}
      </div>
      <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
    `,n.querySelector("#notif-done-btn")?.addEventListener("click",d),n.querySelector("#notif-read-all")?.addEventListener("click",async()=>{const u=new Date().toISOString();t=t.map(m=>({...m,read_at:m.read_at||u})),Ie(i.studentId,t),l(),ie()&&await Ii().catch(()=>{})}),n.querySelector("#notif-clear-all")?.addEventListener("click",async()=>{t=[],Ie(i.studentId,t),l(),ie()&&await Mi().catch(()=>{})}),n.querySelectorAll("[data-del-notif]").forEach(u=>{u.addEventListener("click",async m=>{m.stopPropagation();const r=u.dataset.delNotif||"";r&&(t=t.filter(h=>h.message_id!==r),Ie(i.studentId,t),l(),ie()&&await Ti(r).catch(()=>{}))})}),n.querySelectorAll("[data-notif-id]").forEach(u=>{u.addEventListener("click",async()=>{const m=u.dataset.notifId||"",r=t.find(h=>h.message_id===m);r&&!r.read_at&&(r.read_at=new Date().toISOString(),Ie(i.studentId,t),l(),ie()&&await Tt(m).catch(()=>{}))})}),n.querySelectorAll("[data-goto-hw]").forEach(u=>{u.addEventListener("click",async m=>{m.stopPropagation();const r=u.dataset.gotoHw||"",h=t.find(p=>p.message_id===r);h&&!h.read_at&&(h.read_at=new Date().toISOString(),Ie(i.studentId,t)),i.onUnreadChanged(t.filter(p=>!p.read_at&&p.message_id!==r).length),d(),ie()&&Tt(r).catch(()=>{}),i.onOpenHomework()})}),n.querySelectorAll("[data-goto-live]").forEach(u=>{u.addEventListener("click",async m=>{m.stopPropagation();const r=u.dataset.gotoLive||"",h=t.find(p=>p.message_id===r);h&&!h.read_at&&(h.read_at=new Date().toISOString(),Ie(i.studentId,t)),i.onUnreadChanged(t.filter(p=>!p.read_at&&p.message_id!==r).length),d(),ie()&&Tt(r).catch(()=>{}),i.onOpenLive&&i.onOpenLive()})})};if(l(e===null&&ie()),document.body.appendChild(a),!!ie())try{const o=await Ai(i.studentId),c=JSON.stringify(t),u=JSON.stringify(o);t=o,Ie(i.studentId,t),a.isConnected&&(e===null||c!==u)?l(!1):i.onUnreadChanged(t.filter(m=>!m.read_at).length)}catch(o){if(e===null&&a.isConnected){const c=String(o?.message||"").toLowerCase();!ie()||c.includes("load failed")||c.includes("failed to fetch")?l(!1):(n.innerHTML=`
          <p class="small muted">Не удалось загрузить уведомления: ${s(o.message)}</p>
          <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
        `,n.querySelector("#notif-done-btn")?.addEventListener("click",d))}}}function Pn(i,e){const t=F.prefs.lang,a=b=>A(t,b),d=e.overview,n=e.progression,l=d?.lessons??[],o=d?.chapters??[],c=d?.modules??[],u=d?.levels??[];let m=e.selectedLevelId;if(m===null||!u.some(b=>b.id===m)){const b=e.profile?.current_level_id?u.find(w=>w.id===e.profile?.current_level_id&&(!n||n.unlockedLevelIds.has(w.id))):void 0,L=u.find(w=>c.some($=>$.level_id===w.id)&&(!n||n.unlockedLevelIds.has(w.id))),k=u.find(w=>c.some($=>$.level_id===w.id));m=(b??L??k??u[0])?.id??null}const r=e.activeModuleId!==null?c.find(b=>b.id===e.activeModuleId):void 0,h=r?n?.modules.get(r.id):void 0;if(r&&(!h||h.unlocked)){const b=u.find(C=>C.id===r.level_id),L=o.filter(C=>C.module_id===r.id),k=L.flatMap(C=>l.filter(M=>M.chapter_id===C.id)),w=k.filter(C=>!!n?.lessons.get(C.id)?.passed).length,$=k.length>0?Math.round(w/k.length*100):0,N=Array.isArray(r.objectives)?r.objectives:[];i.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${s(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">${s(a("study_all_modules"))}</button>
        <div class="row" style="gap:8px">
          ${b?`<span class="badge">${s(b.code)} · ${s(b.title)}</span>`:""}
          <span class="badge ok">${s(a("study_credited"))}: ${w}/${k.length} (${$}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${s(r.title)}</h1>
        ${r.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${s(r.title_ar)}</div>`:""}
        ${r.description?`<p class="small muted" style="margin:8px 0 0">${s(r.description)}</p>`:""}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${$}%"></div>
        </div>
        ${N.length>0&&t==="ru"?`
          <details class="mod-objectives">
            <summary class="small">${s(a("study_objectives"))} (${N.length})</summary>
            <ul>
              ${N.map(C=>`<li class="small muted">${s(String(C))}</li>`).join("")}
            </ul>
          </details>
        `:""}
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${L.map(C=>{const M=n?.chapters.get(C.id),I=!M||M.unlocked,P=l.filter(T=>T.chapter_id===C.id),R=P.filter(T=>!!n?.lessons.get(T.id)?.passed).length;return`
              <section class="card chapter-group-card ${I?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${s(C.title)}</div>
                      ${I?M?.completed?`<span class="badge ok">${Dt} <span>${s(a("study_chapter_done"))}</span></span>`:"":`<span class="badge lock-badge">${me} <span>${s(a("home_in_order"))}</span></span>`}
                    </div>
                    ${C.theme?`<div class="small muted">${s(C.theme)}</div>`:""}
                  </div>
                  <span class="badge ${R===P.length&&P.length>0?"ok":""}">
                    ${R}/${P.length} ${s(a("home_unit_les"))}
                  </span>
                </div>

                ${!I&&M?.lockReason?`<div class="gate-lock-note">${me} <span>${s(M.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${P.map(T=>{const y=n?.lessons.get(T.id),S=!y||y.unlocked,E=T.lesson_type==="alphabet"?a("study_lesson_alphabet"):T.lesson_type==="reading"?a("study_lesson_reading"):a("study_lesson_dialog");return`
                        <button
                          type="button"
                          class="lesson-row-btn ${S?"":"is-locked"}"
                          data-study-lesson="${T.id}"
                          ${S?"":"disabled"}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${s(E)}</span>
                              <span class="small muted">~${T.estimated_min} ${s(a("study_min"))}</span>
                              ${y&&y.bestScore>0?y.golden?`<span class="badge ok">${s(a("study_golden"))} · ${y.bestScore}%</span>`:y.passed?`<span class="badge ok">${s(a("study_passed"))} · ${y.bestScore}%</span>`:`<span class="badge warn">${y.bestScore}% (≥ ${he}%)</span>`:S?"":`<span class="badge lock-badge">${me} <span>${s(a("home_locked"))}</span></span>`}
                            </div>
                            <div class="lesson-row-title">${s(T.title)}</div>
                            ${T.title_ar?`<div class="ar small muted lesson-row-ar">${s(T.title_ar)}</div>`:""}
                            ${!S&&I&&y?.lockReason?`<div class="small muted" style="margin-top:3px">${s(y.lockReason)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${S?"→":me}</span>
                        </button>
                      `}).join("")}
                </div>

                ${I&&M?`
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
                               data-practice-chapter="${C.id}"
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
    `,i.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),i.querySelectorAll("[data-study-lesson]").forEach(C=>{C.addEventListener("click",()=>{const M=Number(C.dataset.studyLesson),I=n?.lessons.get(M);if(I&&!I.unlocked)return;const P=l.find(R=>R.id===M);P&&e.onOpenLesson(P)})}),i.querySelectorAll("[data-practice-chapter]").forEach(C=>{C.addEventListener("click",()=>{const M=Number(C.dataset.practiceChapter),I=L.find(T=>T.id===M),P=n?.chapters.get(M);if(!I||!P||!e.onPracticeChapterWords)return;const R=P.unpracticedWordIds.length>0?P.unpracticedWordIds:P.wordIds;e.onPracticeChapterWords(I.title,R,P.wordIds)})}),i.querySelectorAll("[data-open-exam]").forEach(C=>{C.addEventListener("click",()=>{const M=C.dataset.openExam;M&&e.onOpenExam&&e.onOpenExam(M)})});return}const p=u.find(b=>b.id===m)??u[0],f=p?n?.levels.get(p.id):void 0,v=p?c.filter(b=>b.level_id===p.id):[],_=v.flatMap(b=>o.filter(L=>L.module_id===b.id).flatMap(L=>l.filter(k=>k.chapter_id===L.id)));i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${s(e.flash)}</div>`:""}

    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">${s(a("study_title"))}</h1>
        <p class="small muted" style="margin:0">${s(a("study_sub"))}</p>
      </div>
    </div>

    ${u.length>1?`
      <div class="level-switcher-wrap" style="margin-top:12px">
        <div class="level-pills" role="tablist" aria-label="Уровни программы">
          ${u.map(b=>{const L=c.filter(C=>C.level_id===b.id).length,k=p?.id===b.id,w=n?.levels.get(b.id),$=!w||w.unlocked,N=b.status==="published"&&L>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${k}"
                  class="level-pill ${k?"active":""} ${N?"":"soon"}"
                  data-study-level="${b.id}"
                >
                  <span class="level-pill-code">${$?"":`${me} `}${s(b.code)}</span>
                  <span class="level-pill-name">${s(b.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
                  ${N?`<span class="level-pill-cnt">${L} мод.</span>`:'<span class="level-pill-cnt">Скоро</span>'}
                </button>
              `}).join("")}
        </div>
      </div>
    `:""}

    ${p?`
      <div class="active-level-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ${p.status==="published"&&v.length>0?"ok":""}">
              ${p.cefr_hint?s(p.cefr_hint)+" · ":""}${p.status==="published"&&v.length>0?`${_.length} ${s(a("study_lessons_in_prog"))}`:"…"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Qs(p.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${s(p.title)}</h2>
          ${p.description?`<p class="small muted" style="margin:4px 0 0">${s(p.description)}</p>`:""}
        </div>
      </div>

      ${f&&!f.unlocked&&f.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${me} <span>${s(f.lockReason)}</span></div></div>`:""}

      ${v.length>0?`
        <div class="modules-grid">
          ${v.map(b=>{const L=n?.modules.get(b.id),k=!L||L.unlocked,w=o.filter(I=>I.module_id===b.id),$=w.flatMap(I=>l.filter(P=>P.chapter_id===I.id)),N=$.filter(I=>!!n?.lessons.get(I.id)?.passed).length,C=$.filter(I=>!!n?.lessons.get(I.id)?.golden).length,M=$.length>0?Math.round(N/$.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${k?"":"is-locked"}"
                  data-study-module="${b.id}"
                  ${k?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${w.length} ${s(a("home_unit_ch"))} · ${$.length} ${s(a("home_unit_les"))}</span>
                    ${k?L?.completed?`<span class="badge ok">${Dt} <span>${s(a("home_completed"))}</span></span>`:C>0?`<span class="badge ok">${s(a("study_golden"))}: ${C}</span>`:N>0?`<span class="badge ok">${M}%</span>`:`<span class="small muted">${s(a("study_module_word"))} ${b.number}</span>`:`<span class="badge lock-badge">${me} <span>${s(a("home_in_order"))}</span></span>`}
                  </div>
                  <div class="module-card-title">${s(b.title)}</div>
                  ${b.title_ar?`<div class="ar module-card-ar">${s(b.title_ar)}</div>`:""}
                  ${b.description?`<p class="small muted module-card-desc">${s(b.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!k&&L?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${me} <span>${s(L.lockReason)}</span></div>`:""}
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${M}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">${s(a("home_passed_of"))}: <b>${N}</b> / ${$.length}</span>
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
            Модули для <b>${s(p.title)}</b> готовятся к публикации по утверждённой методической программе.
          </p>
        </div>
      `}
    `:""}
  `,i.querySelectorAll("[data-study-level]").forEach(b=>{b.addEventListener("click",()=>{e.onSelectLevel(Number(b.dataset.studyLevel))})}),i.querySelectorAll("[data-study-module]").forEach(b=>{b.addEventListener("click",()=>{const L=Number(b.dataset.studyModule),k=n?.modules.get(L);k&&!k.unlocked||(e.onSelectModule(L),window.scrollTo(0,0))})}),i.querySelector("[data-open-level-exam]")?.addEventListener("click",b=>{const L=b.currentTarget.dataset.openLevelExam;L&&e.onOpenExam&&e.onOpenExam(L)})}const Ct={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function jn(i,e){i.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let t;try{t=await Ht()}catch(r){i.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${s(r.message)}</p></div>`;return}const a={male:{mode:t.male.mode,selected:new Set(t.male.students.filter(r=>r.on).map(r=>r.id)),query:"",inviteText:"",dirty:!1},female:{mode:t.female.mode,selected:new Set(t.female.students.filter(r=>r.on).map(r=>r.id)),query:"",inviteText:"",dirty:!1}};let d=null;const n=r=>{const h=a[r],p=t[r].students;return[h.mode==="all"?p.length:p.filter(v=>h.selected.has(v.id)).length,p.length]},l=r=>{const[h,p]=n(r);return p===0?"В этом отделении пока нет учеников":h>0?`Доступ к эфиру и ссылку получат: ${h} из ${p}`:"Никто из отделения не получит доступ к эфиру"},o=`${window.location.origin}${window.location.pathname}#live`,c=r=>{const h=a[r],p=t[r].students,f=h.mode==="selected",[v]=n(r),_=h.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${r}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${s(Ct[r])}</h3>
          <span class="badge ${v>0?"ok":""}">${v} уч.</span>
        </div>

        <div class="row" style="gap:8px;margin-bottom:12px">
          <button
            type="button"
            class="seg-btn ${f?"":"active"}"
            data-lv-mode="${r}"
            data-val="all"
          >
            Всем ученикам класса
          </button>
          <button
            type="button"
            class="seg-btn ${f?"active":""}"
            data-lv-mode="${r}"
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
              data-lv-search="${r}"
              value="${s(h.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${r}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${r}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${r}">
            ${p.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':p.map(b=>{const L=_&&!b.name.toLowerCase().includes(_);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${s(b.name.toLowerCase())}"
                          ${L?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${r}"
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
          data-lv-counter="${r}"
          style="font-weight:700;margin:10px 0;color:${v>0?"var(--ok)":"var(--danger)"}"
        >
          ${s(l(r))}
        </div>

        <button
          type="button"
          class="btn sm"
          data-lv-save="${r}"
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
              data-lv-msg="${r}"
              value="${s(h.inviteText)}"
            />
          </div>
          <button
            type="button"
            class="btn gold sm"
            data-lv-send="${r}"
            style="width:100%"
            ${v>0&&!h.dirty?"":"disabled"}
          >
            ${h.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${v} уч.`}
          </button>
        </div>
      </section>
    `},u=r=>{const h=a[r],[p]=n(r),f=i.querySelector(`[data-lv-counter="${r}"]`);f&&(f.textContent=l(r),f.style.color=p>0?"var(--ok)":"var(--danger)");const v=i.querySelector(`[data-lv-save="${r}"]`);v&&(v.disabled=!h.dirty,v.textContent=h.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const _=i.querySelector(`[data-lv-send="${r}"]`);_&&(_.disabled=!(p>0&&!h.dirty),_.textContent=h.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${p} уч.`)},m=()=>{i.innerHTML=`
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
    `,i.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),i.querySelectorAll("[data-lv-mode]").forEach(r=>{r.addEventListener("click",()=>{const h=r.dataset.lvMode,p=r.dataset.val;a[h].mode!==p&&(a[h].mode=p,a[h].dirty=!0,m())})}),i.querySelectorAll("[data-lv-search]").forEach(r=>{r.addEventListener("input",()=>{const h=r.dataset.lvSearch;a[h].query=r.value;const p=r.value.trim().toLowerCase();i.querySelectorAll(`[data-lv-list="${h}"] .lv-student-row`).forEach(f=>{const v=f.dataset.stName||"";f.hidden=!!p&&!v.includes(p)})})}),i.querySelectorAll("[data-lv-msg]").forEach(r=>{r.addEventListener("input",()=>{const h=r.dataset.lvMsg;a[h].inviteText=r.value})}),i.querySelectorAll("[data-lv-check]").forEach(r=>{r.addEventListener("change",()=>{const h=r.dataset.lvCheck;r.checked?a[h].selected.add(r.value):a[h].selected.delete(r.value),a[h].dirty=!0,u(h)})}),i.querySelectorAll("[data-lv-bulk]").forEach(r=>{r.addEventListener("click",()=>{const h=r.dataset.sec,p=r.dataset.lvBulk==="all";i.querySelectorAll(`[data-lv-list="${h}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(f=>{f.checked=p,p?a[h].selected.add(f.value):a[h].selected.delete(f.value)}),a[h].dirty=!0,u(h)})}),i.querySelectorAll("[data-lv-save]").forEach(r=>{r.addEventListener("click",async()=>{const h=r.dataset.lvSave,p=a[h];r.disabled=!0,r.textContent="Сохранение…";try{await _n(h,p.mode,[...p.selected]),t=await Ht(),p.mode=t[h].mode,p.selected=new Set(t[h].students.filter(f=>f.on).map(f=>f.id)),p.dirty=!1,d=`✓ Настройки допуска к эфиру (${Ct[h]}) сохранены.`,m()}catch(f){d=`Ошибка сохранения: ${f.message}`,m()}})}),i.querySelectorAll("[data-lv-send]").forEach(r=>{r.addEventListener("click",async()=>{const h=r.dataset.lvSend,p=a[h],[f]=n(h);if(!(p.dirty||f===0)&&window.confirm(`Отправить приглашение на прямой эфир (${f} уч. · ${Ct[h]})?`)){r.disabled=!0,r.textContent="Отправка…";try{const v=p.inviteText.trim(),_=(v?`${v}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${o}`,b=await wn({title:"🔴 Прямой эфир урока в Видеоклассе",body:_,section:h});p.inviteText="",d=`✓ Приглашение на эфир отправлено допущенным ученикам (${b} уч.).`,m()}catch(v){d=`Ошибка рассылки: ${v.message}`,m()}}})})};m()}class Fn{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,t){const a=t.profile?.role==="admin";if(!(a||t.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let n=[],l=[],o=[],c={quiz:[],written:[]},u={},m=[];const r=async()=>{n=await aa(t.userId,a);const f=n.filter(v=>!v.archived_at);if((!this.selectedGroupId||!n.some(v=>v.id===this.selectedGroupId))&&(this.selectedGroupId=f[0]?.id??n[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?l=await Ot(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(l=await Ot(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(o=await gi(this.selectedGroupId),this.selectedAssignmentId&&!o.some(v=>v.id===this.selectedAssignmentId)?this.selectedAssignmentId=o[0]?.id??null:!this.selectedAssignmentId&&o.length>0&&(this.selectedAssignmentId=o[0].id),this.selectedAssignmentId){c=await yi(this.selectedAssignmentId),u={};for(const v of c.written)v.files?.length&&(u[v.id]=await na(v.files))}else c={quiz:[],written:[]},u={};this.subTab==="messages"&&(m=await $i(t.userId))},h=async()=>{try{await r(),p()}catch(f){this.flash=`Ошибка: ${f.message}`,p()}},p=()=>{const f=t.overview?.levels??[],v=n.find(b=>b.id===this.selectedGroupId)??null;e.innerHTML=`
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
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>t.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>t.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>t.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(b=>{b.addEventListener("click",()=>{this.subTab=b.dataset.tTab||"groups",this.flash=null,h()})});const _=e.querySelector("#teacher-sub-slot");_&&(this.subTab==="groups"?this.renderGroupsTab(_,n,f,t.userId,a,h):this.subTab==="gradebook"?this.renderGradebookTab(_,n,v,f,l,h):this.subTab==="homework"?this.renderHomeworkTab(_,n,v,t.overview,o,c,u,h):this.subTab==="live_audience"?jn(_,{onEnterLiveClassroom:()=>{t.onOpenLiveClassroom&&t.onOpenLiveClassroom()}}):this.renderMessagesTab(_,n,l,m,h))};await h()}renderGroupsTab(e,t,a,d,n,l){e.innerHTML=`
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
          ${t.map(o=>{const c=a.find(m=>m.id===o.current_level_id),u=!!o.archived_at;return`
                <article class="card" style="${u?"opacity:.68":""}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${u?"":"ok"}">${u?"В архиве":s(rt(o.section))}</span>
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
                    <button type="button" class="btn outline sm" data-toggle-archive="${o.id}" data-archived="${u?"1":"0"}">
                      ${u?"Вернуть из архива":"В архив"}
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
                          ${a.map(m=>`<option value="${m.id}" ${o.current_level_id===m.id?"selected":""}>${s(m.title)}</option>`).join("")}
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
    `,e.querySelector("#btn-open-family-chat-modal")?.addEventListener("click",()=>{this.openFamilyChatModal(l)}),e.querySelector("#form-create-group")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.target),u=String(c.get("name")||"").trim(),m=String(c.get("section")||""),r=m==="male"||m==="female"?m:null,h=String(c.get("level_id")||""),p=h?Number(h):null;if(u)try{const f=await di({teacherId:d,name:u,section:r,currentLevelId:p});this.selectedGroupId=f.id,this.flash=`✓ Группа «${f.name}» создана! Код приглашения для учеников: ${f.invite_code}`,await l()}catch(f){this.flash=`Ошибка создания группы: ${f.message}`,await l()}}),e.querySelectorAll("[data-copy-code]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.copyCode||"";try{await navigator.clipboard.writeText(c),o.textContent="✓ Код",window.setTimeout(()=>{o.textContent="Код"},1500)}catch{this.flash=`Код приглашения: ${c}`,await l()}})}),e.querySelectorAll("[data-copy-link]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.copyLink||"",u=`${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(c)}`;try{await navigator.clipboard.writeText(u),o.textContent="✓ Ссылка",window.setTimeout(()=>{o.textContent="Ссылка"},1500)}catch{this.flash=`Ссылка-приглашение: ${u}`,await l()}})}),e.querySelectorAll("[data-regen-code]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.regenCode||"";if(!c)return;const u=await ui(c);this.flash=`✓ Выпущен новый код приглашения группы: ${u}`,await l()})}),e.querySelectorAll("[data-open-gradebook]").forEach(o=>{o.addEventListener("click",()=>{this.selectedGroupId=o.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,l()})}),e.querySelectorAll("[data-open-hw]").forEach(o=>{o.addEventListener("click",()=>{this.selectedGroupId=o.dataset.openHw||null,this.subTab="homework",this.flash=null,l()})}),e.querySelectorAll("[data-toggle-archive]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.toggleArchive||"",u=o.dataset.archived==="1";await bs(c,{archived_at:u?null:new Date().toISOString()}),this.flash=u?"Группа возвращена из архива.":"Группа перенесена в архив.",await l()})}),e.querySelectorAll("[data-edit-group]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.editGroup||"",u=e.querySelector(`[data-edit-form="${c}"]`);if(!u)return;const m=u.style.display==="none";u.style.display=m?"grid":"none",m&&u.querySelector('input[name="name"]')?.focus()})}),e.querySelectorAll("[data-cancel-edit-group]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.cancelEditGroup||"",u=e.querySelector(`[data-edit-form="${c}"]`);u&&(u.style.display="none")})}),e.querySelectorAll("[data-edit-form]").forEach(o=>{o.addEventListener("submit",async c=>{c.preventDefault();const u=o.dataset.editForm||"",m=new FormData(o),r=String(m.get("name")||"").trim(),h=String(m.get("section")||""),p=h==="male"||h==="female"?h:null,f=String(m.get("level_id")||""),v=f?Number(f):null;if(!(!u||!r))try{await bs(u,{name:r,section:p,current_level_id:v}),this.flash=`✓ Группа «${r}» обновлена.`,await l()}catch(_){this.flash=`Ошибка обновления группы: ${_.message}`,await l()}})}),e.querySelectorAll("[data-delete-group]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.deleteGroup||"",u=t.find(h=>h.id===c);if(!c||!u)return;document.getElementById("ar-confirm-delete-group")?.remove();const m=document.createElement("div");m.id="ar-confirm-delete-group",m.className="settings-backdrop",m.innerHTML=`
          <div class="settings-sheet" role="dialog" aria-modal="true" style="max-width:420px;text-align:center">
            <div style="font-size:34px;margin-bottom:6px">🗑</div>
            <h3 style="margin:0 0 8px">Вы точно хотите удалить группу?</h3>
            <p class="small muted" style="margin:0 0 18px;line-height:1.5">
              Группа <b>«${s(u.name)}»</b>, её чат, задания и список участников будут удалены без возможности восстановления.
            </p>
            <div class="row" style="gap:10px;justify-content:center">
              <button type="button" class="btn outline" id="btn-cancel-del-grp" style="flex:1">Отмена</button>
              <button type="button" class="btn" id="btn-confirm-del-grp" style="flex:1;background:var(--danger);border-color:var(--danger);color:#fff">Удалить</button>
            </div>
          </div>
        `;const r=()=>m.remove();m.addEventListener("click",h=>{h.target===m&&r()}),m.querySelector("#btn-cancel-del-grp")?.addEventListener("click",r),m.querySelector("#btn-confirm-del-grp")?.addEventListener("click",async()=>{const h=m.querySelector("#btn-confirm-del-grp");h&&(h.disabled=!0,h.textContent="Удаление…");try{await ci(c),r(),this.selectedGroupId===c&&(this.selectedGroupId=null),this.flash=`✓ Группа «${u.name}» удалена.`,await l()}catch(p){r(),this.flash=`Ошибка удаления группы: ${p.message}`,await l()}}),document.body.appendChild(m)})})}renderGradebookTab(e,t,a,d,n,l){const o=d.filter(r=>r.status==="published").sort((r,h)=>r.number-h.number);if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const c=n.reduce((r,h)=>r+h.words_learned,0),u=n.length?Math.round(c/n.length):0,m=n.reduce((r,h)=>r+h.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${t.map(r=>`<option value="${r.id}" ${r.id===a?.id?"selected":""}>${s(r.name)} · код ${s(r.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${a?`<span class="badge ok">Код входа: ${s(a.invite_code)} · ${s(rt(a.section))}</span>`:""}
        </div>
        ${a&&n.length>0&&o.length>0?`
          <div class="row" style="gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap">
            <span class="small muted" style="font-weight:700">Перевести всю группу на уровень:</span>
            <select id="gb-bulk-level" class="admin-select" style="width:auto">
              ${o.map(r=>`<option value="${r.id}" ${r.id===a.current_level_id?"selected":""}>${s(r.title)}</option>`).join("")}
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
              ${n.map(r=>`
                <tr>
                  <td>
                    <b>${s(r.full_name||"Ученик")}</b>
                    <div class="small muted">В группе с ${new Date(r.joined_at).toLocaleDateString("ru-RU")}</div>
                  </td>
                  <td>
                    <select class="admin-select" style="width:auto;min-width:155px;padding:4px 8px;font-size:13px" data-st-level="${r.student_id}" data-st-name="${s(r.full_name||"Ученик")}">
                      ${o.map(h=>`<option value="${h.id}" ${h.id===r.current_level_id?"selected":""}>${s(h.title)}</option>`).join("")}
                    </select>
                  </td>
                  <td>
                    <b>${r.lessons_completed}</b> (${r.golden_lessons} ⭐)
                    ${r.avg_lesson_score>0?`<div class="small muted">ср. балл ${r.avg_lesson_score}%</div>`:""}
                  </td>
                  <td>
                    <b style="color:var(--ok)">${r.words_learned}</b> / ${r.words_learning}
                  </td>
                  <td>
                    <b>${r.exams_passed}</b>
                    ${r.best_exam_score!==null?`<div class="small muted">лучший: ${r.best_exam_score}%</div>`:""}
                  </td>
                  <td>
                    <b>${r.hw_submitted}</b>
                    ${r.written_pending>0?`<span class="badge danger-badge" style="margin-left:4px">ждёт: ${r.written_pending}</span>`:""}
                  </td>
                  <td>
                    <b>${r.xp} XP</b> · 🔥 ${r.streak} дн.
                    ${r.last_active?`<div class="small muted">был(а): ${s(r.last_active)}</div>`:""}
                  </td>
                  <td>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" title="Изменить имя ученика" data-rename-student="${r.student_id}" data-rename-name="${s(r.full_name||"Ученик")}">✏️</button>
                      ${t.filter(h=>!h.archived_at&&h.id!==a?.id).length>0?`<button type="button" class="btn outline sm" title="Перевести в другую группу" data-transfer-student="${r.student_id}" data-transfer-name="${s(r.full_name||"Ученик")}">⇄</button>`:""}
                      <button type="button" class="btn outline sm" title="Написать сообщение" data-dm-student="${r.student_id}" data-dm-name="${s(r.full_name||"Ученик")}">✉️</button>
                      <button type="button" class="btn outline sm" title="Исключить из группы" data-kick-student="${r.student_id}" data-kick-name="${s(r.full_name||"Ученик")}">✕</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `}
    `,e.querySelector("#gb-group-select")?.addEventListener("change",r=>{this.selectedGroupId=r.target.value||null,l()}),e.querySelector("#gb-apply-group-level")?.addEventListener("click",async()=>{if(!a)return;const r=e.querySelector("#gb-bulk-level"),h=Number(r?.value||0),p=o.find(f=>f.id===h)?.title||"выбранный уровень";if(h&&window.confirm(`Перевести всех учеников группы «${a.name}» (${n.length} чел.) на «${p}»?`)){try{const f=await mi(a.id,h);this.flash=`✓ Группа «${a.name}» (${f} уч.) переведена на «${p}»!`}catch(f){this.flash=`Ошибка перевода группы: ${f.message}`}await l()}}),e.querySelectorAll("[data-st-level]").forEach(r=>{r.addEventListener("change",async()=>{const h=r.dataset.stLevel||"",p=r.dataset.stName||"Ученик",f=Number(r.value||0),v=o.find(_=>_.id===f)?.title||"выбранный уровень";if(!(!h||!f)){if(!window.confirm(`Перевести ученика «${p}» на «${v}»?`)){await l();return}try{await ia(h,f),this.flash=`✓ Ученик «${p}» переведён на «${v}»!`}catch(_){this.flash=`Ошибка смены уровня: ${_.message}`}await l()}})}),e.querySelectorAll("[data-rename-student]").forEach(r=>{r.addEventListener("click",async()=>{const h=r.dataset.renameStudent||"",p=r.dataset.renameName||"";if(!h)return;const f=window.prompt("Введите правильное имя ученика:",p);if(f===null)return;const v=f.trim();if(!(!v||v===p)){try{const _=await hi(h,v);this.flash=`✓ Имя ученика изменено на «${_}».`}catch(_){this.flash=`Ошибка изменения имени: ${_.message}`}await l()}})}),e.querySelectorAll("[data-transfer-student]").forEach(r=>{r.addEventListener("click",()=>{if(!a)return;const h=r.dataset.transferStudent||"",p=r.dataset.transferName||"Ученик",f=t.filter(b=>!b.archived_at&&b.id!==a.id);if(!h||!f.length)return;document.getElementById("transfer-student-overlay")?.remove();const v=document.createElement("div");v.id="transfer-student-overlay",v.className="settings-backdrop",v.innerHTML=`
          <div class="settings-modal" style="max-width:440px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0">⇄ Перевести ученика</h3>
              <button type="button" class="btn outline sm" id="tr-close">✕</button>
            </div>
            <p class="small muted" style="margin:0 0 12px">
              Ученик: <b style="color:var(--ink)">${s(p)}</b><br/>
              Текущая группа: <b style="color:var(--ink)">${s(a.name)}</b>
            </p>
            <div class="field">
              <label class="small">Выберите новую группу</label>
              <select id="tr-target-group" class="admin-select">
                ${f.map(b=>`<option value="${b.id}">${s(b.name)} (${s(rt(b.section))})</option>`).join("")}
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
        `;const _=()=>v.remove();v.addEventListener("click",b=>{b.target===v&&_()}),v.querySelector("#tr-close")?.addEventListener("click",_),v.querySelector("#tr-cancel")?.addEventListener("click",_),v.querySelector("#tr-confirm")?.addEventListener("click",async b=>{const L=b.currentTarget,k=v.querySelector("#tr-target-group")?.value||"",w=f.find($=>$.id===k)?.name||"новую группу";if(k){L.disabled=!0,L.textContent="Перевод…";try{await fi(h,a.id,k),this.flash=`✓ Ученик «${p}» переведён в группу «${w}»!`,_(),await l()}catch($){this.flash=`Ошибка перевода: ${$.message}`,_(),await l()}}}),document.body.appendChild(v)})}),e.querySelectorAll("[data-dm-student]").forEach(r=>{r.addEventListener("click",()=>{this.dmTargetStudent={id:r.dataset.dmStudent||"",name:r.dataset.dmName||"Ученик"},this.subTab="messages",l()})}),e.querySelectorAll("[data-kick-student]").forEach(r=>{r.addEventListener("click",()=>{if(!a)return;const h=r.dataset.kickStudent||"",p=r.dataset.kickName||"Ученик";if(!h)return;document.getElementById("kick-student-overlay")?.remove();const f=document.createElement("div");f.id="kick-student-overlay",f.className="settings-backdrop",f.innerHTML=`
          <div class="settings-modal" style="max-width:420px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0;color:var(--danger)">Исключить из группы?</h3>
              <button type="button" class="btn outline sm" id="kick-close">✕</button>
            </div>
            <p class="small" style="margin:0 0 10px;line-height:1.5">
              Вы точно хотите исключить ученика <b>«${s(p)}»</b> из группы <b>«${s(a.name)}»</b>?
            </p>
            <p class="small muted" style="margin:0 0 16px">
              Его пройденные уроки и слова останутся в профиле, но он больше не будет видеть задания и рейтинг этой группы.
            </p>
            <div class="row" style="justify-content:flex-end;gap:8px">
              <button type="button" class="btn outline sm" id="kick-cancel">Отмена</button>
              <button type="button" class="btn sm" id="kick-confirm" style="background:var(--danger);border-color:var(--danger);color:#fff">Да, исключить</button>
            </div>
          </div>
        `;const v=()=>f.remove();f.addEventListener("click",_=>{_.target===f&&v()}),f.querySelector("#kick-close")?.addEventListener("click",v),f.querySelector("#kick-cancel")?.addEventListener("click",v),f.querySelector("#kick-confirm")?.addEventListener("click",async _=>{const b=_.currentTarget;b.disabled=!0,b.textContent="Исключение…";try{await pi(a.id,h),this.flash=`Ученик «${p}» исключён из группы «${a.name}».`}catch(L){this.flash=`Ошибка исключения: ${L.message}`}v(),await l()}),document.body.appendChild(f)})})}renderHomeworkTab(e,t,a,d,n,l,o,c){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const u=(d?.levels??[]).filter(y=>y.status==="published").sort((y,S)=>y.number-S.number),m=(d?.modules??[]).filter(y=>y.status==="published"),r=(d?.chapters??[]).filter(y=>y.status==="published"),h=(d?.lessons??[]).filter(y=>y.status==="published"),p=new Map(h.map(y=>[y.id,y])),f=(a?.current_level_id&&u.some(y=>y.id===a.current_level_id)?a.current_level_id:u[0]?.id)??null,v=(y,S)=>{if(!y)return'<p class="small muted" style="margin:6px 0">Нет доступных опубликованных уроков.</p>';const E=m.filter(B=>B.level_id===y).sort((B,Y)=>(B.sort??B.number)-(Y.sort??Y.number));return E.length?E.map(B=>{const oe=r.filter(X=>X.module_id===B.id).sort((X,z)=>(X.sort??X.number)-(z.sort??z.number)).map(X=>{const z=h.filter(G=>G.chapter_id===X.id).sort((G,q)=>(G.sort??G.number)-(q.sort??q.number));if(!z.length)return"";const j=z.map(G=>G.id).join(",");return`
                <div style="margin:8px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:6px">
                    <span class="small" style="font-weight:700;color:var(--brand)">${s(X.title)}</span>
                    <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" data-hw-toggle-ch="${j}">
                      Вся глава
                    </button>
                  </div>
                  <div style="display:grid;gap:5px">
                    ${z.map(G=>`
                          <label class="row small" style="gap:8px;cursor:pointer;align-items:flex-start;line-height:1.35">
                            <input type="checkbox" class="hw-lesson-cb" value="${G.id}" ${S.has(G.id)?"checked":""} style="margin-top:2px;width:16px;height:16px;accent-color:var(--brand);flex-shrink:0" />
                            <span>${s(G.title)}</span>
                          </label>
                        `).join("")}
                  </div>
                </div>
              `}).join("");return oe?`
            <div style="margin-bottom:10px">
              <div class="small muted" style="font-weight:800;text-transform:uppercase;letter-spacing:.03em;margin-bottom:4px">
                ${s(B.title)}
              </div>
              ${oe}
            </div>
          `:""}).join(""):'<p class="small muted" style="margin:6px 0">В этом уровне пока нет опубликованных модулей.</p>'},_=y=>{const S=y.lesson_ids?.length?y.lesson_ids:y.lesson_id?[y.lesson_id]:[];if(!S.length)return"";if(S.length===1){const Y=p.get(S[0]);return Y?`<div class="small muted">Урок: ${s(Y.title)}</div>`:""}const E=S.map(Y=>p.get(Y)).filter(Boolean).map(Y=>`Ур. ${Y.number}`),B=E.length?E.join(", "):`${S.length} ур.`;return`<div class="small muted">Уроки (${S.length}): ${s(B)}</div>`},b=n.find(y=>y.id===this.selectedAssignmentId)??null,L=t.filter(y=>!y.archived_at);e.innerHTML=`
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
                  ${oi.map(y=>`<option value="${y}">${s(je[y])}</option>`).join("")}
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
                      ${u.map(y=>`<option value="${y.id}" ${y.id===f?"selected":""}>${s(y.title)}</option>`).join("")}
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

              ${b.type==="written"?this.renderWrittenSubmissionsReview(l.written,o):this.renderQuizSubmissionsReview(l.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",y=>{this.selectedGroupId=y.target.value||null,this.selectedAssignmentId=null,c()});const k=new Set,w=e.querySelector("#hw-lessons-summary"),$=e.querySelector("#hw-lessons-list"),N=e.querySelector("#hw-level-filter"),C=()=>{if(!w)return;if(k.size===0){w.textContent="По всему уровню группы (нажмите, чтобы выбрать конкретные уроки)",w.style.color="var(--text)";return}const y=[...k].map(B=>p.get(B)).filter(Boolean).sort((B,Y)=>(B.sort??B.number)-(Y.sort??Y.number)),S=y.slice(0,6).map(B=>`Ур. ${B.number}`).join(", "),E=y.length>6?` и ещё ${y.length-6}`:"";w.textContent=`✓ Выбрано уроков: ${k.size} (${S}${E})`,w.style.color="var(--brand)"},M=()=>{$&&($.querySelectorAll(".hw-lesson-cb").forEach(y=>{y.addEventListener("change",()=>{const S=Number(y.value);y.checked?k.add(S):k.delete(S),C()})}),$.querySelectorAll("[data-hw-toggle-ch]").forEach(y=>{y.addEventListener("click",()=>{const S=(y.dataset.hwToggleCh||"").split(",").map(Number).filter(B=>Number.isFinite(B)&&B>0),E=S.every(B=>k.has(B));for(const B of S)E?k.delete(B):k.add(B);$.querySelectorAll(".hw-lesson-cb").forEach(B=>{B.checked=k.has(Number(B.value))}),C()})}))};M(),N?.addEventListener("change",()=>{const y=Number(N.value)||null;$&&($.innerHTML=v(y,k),M())}),e.querySelector("#hw-lessons-clear")?.addEventListener("click",()=>{k.clear(),$?.querySelectorAll(".hw-lesson-cb").forEach(y=>{y.checked=!1}),C()}),e.querySelector("#hw-lessons-all")?.addEventListener("click",()=>{$?.querySelectorAll(".hw-lesson-cb").forEach(y=>{y.checked=!0,k.add(Number(y.value))}),C()});const I=e.querySelector("#hw-type-select"),P=e.querySelector("#hw-qcount-field"),R=e.querySelector("#hw-ref-field"),T=()=>{const y=(I?.value||"written")==="written";P&&(P.style.display=y?"none":""),R&&(R.style.display=y?"":"none")};T(),I?.addEventListener("change",T),e.querySelector("#hw-target-groups-all")?.addEventListener("click",()=>{const y=Array.from(e.querySelectorAll(".hw-target-group-cb")),S=y.every(E=>E.checked);y.forEach(E=>{E.checked=!S||E.value===a?.id})}),e.querySelector("#form-create-hw")?.addEventListener("submit",async y=>{if(y.preventDefault(),!a)return;const S=new FormData(y.target),E=String(S.get("title")||"").trim(),B=String(S.get("type")||"written")||"written",Y=[...k],oe=Y.length>0?Y[0]:null,X=Number(S.get("question_count")||8),z=String(S.get("due_date")||"").trim()||null,j=String(S.get("instructions")||"").trim(),G=String(S.get("ref_body")||"").trim(),q=S.get("notify")!==null;if(!E)return;const W=Array.from(e.querySelectorAll(".hw-target-group-cb:checked")).map(Z=>Z.value),V=W.length>0?W:[a.id];let H=null;for(const Z of V){const te=await vi({groupId:Z,lessonId:oe,lessonIds:Y,title:E,type:B,questionCount:X,instructions:j,dueDate:z,refBody:G,notify:q});Z===a.id&&(H=te)}H&&(this.selectedAssignmentId=H.id),this.flash=V.length>1?`✓ Домашнее задание «${E}» опубликовано сразу для ${V.length} групп${q?" и отправлено ученикам в уведомления":""}!`:`✓ Домашнее задание «${E}» опубликовано${q?" и отправлено ученикам в уведомления":""}!`,await c()}),e.querySelectorAll("[data-pick-asg]").forEach(y=>{y.addEventListener("click",S=>{S.target.closest("[data-del-asg]")||(this.selectedAssignmentId=y.dataset.pickAsg||null,c())})}),e.querySelectorAll("[data-del-asg]").forEach(y=>{y.addEventListener("click",async S=>{S.stopPropagation();const E=y.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await bi(E),this.selectedAssignmentId===E&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await c())})}),e.querySelectorAll("[data-review-ws]").forEach(y=>{y.addEventListener("click",async()=>{const S=y.dataset.reviewWs||"",E=y.dataset.status||"checked",Y=e.querySelector(`#ws-comment-${S}`)?.value||"";await _i({submissionId:S,status:E,comment:Y}),this.flash=E==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await c()})}),e.querySelectorAll("[data-save-qcomment]").forEach(y=>{y.addEventListener("click",async()=>{const S=y.dataset.saveQcomment||"",E=e.querySelector(`#qz-comment-${S}`);await wi(S,E?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await c()})})}renderWrittenSubmissionsReview(e,t){return e.length?`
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
                ${t.filter(o=>!o.archived_at).map(o=>`<option value="group:${o.id}">Группа: ${s(o.name)}</option>`).join("")}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${a.filter(o=>!l||o.student_id!==l.id).map(o=>`<option value="student:${o.student_id}">Лично: ${s(o.full_name||"Ученик")}</option>`).join("")}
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
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.target),u=String(c.get("audience_combo")||"all:"),[m,r]=u.split(":"),h=m||"all",p=r||null,f=String(c.get("title")||"").trim(),v=String(c.get("body")||"").trim();if(!f)return;const _=await Pt({title:f,body:v,audience:h,audienceRef:p});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${f}» отправлено (получателей: ${_}).`,await n()})}async openFamilyChatModal(e){document.getElementById("ar-family-chat-modal")?.remove();const t=document.createElement("div");t.id="ar-family-chat-modal",t.className="settings-backdrop";let a=[],d=[],n="create",l=null,o=!0,c=!1,u=null,m=null,r="",h="";const p=new Set,f=()=>t.remove(),v=async()=>{const[b,L]=await Promise.all([xa(),ka()]);a=b,d=L},_=()=>{const b=l&&d.find(R=>R.room_id===l)||null,L=new Set(b?.member_ids||[]),k=h.trim().toLowerCase(),w=b?a.filter(R=>!L.has(R.user_id)):a,$=k?w.filter(R=>R.full_name.toLowerCase().includes(k)||R.group_name.toLowerCase().includes(k)):w,N=$.filter(R=>R.section==="male"),C=$.filter(R=>R.section==="female"),M=$.filter(R=>R.section!=="male"&&R.section!=="female"),I=(R,T)=>T.length?`
          <div class="small muted" style="font-weight:700;margin:10px 0 6px">${s(R)}</div>
          <div style="display:grid;gap:6px">
            ${T.map(y=>{const S=p.has(y.user_id);return`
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

          ${u?`<div class="chat-error-bar" style="border-radius:10px;margin-bottom:10px">${s(u)}</div>`:""}
          ${m?`<div class="card" style="padding:10px 12px;margin-bottom:10px;border-color:var(--brand);background:var(--brand-soft);font-size:13.5px;font-weight:700">${s(m)}</div>`:""}

          ${n==="manage"&&!b?`<div style="max-height:340px;overflow-y:auto;display:grid;gap:10px">
                   ${o?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка…</p>':d.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Семейных чатов пока нет. Создайте первый во вкладке «+ Создать новый».</p>':d.map(R=>`
                               <div class="card" style="padding:12px 14px">
                                 <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                                   <strong style="font-size:15px">👨‍👩‍👧 ${s(R.title)}</strong>
                                   <button type="button" class="btn outline sm" data-fam-add-to="${R.room_id}">+ Добавить участника</button>
                                 </div>
                                 <div class="small muted">
                                   Участники (${R.member_names.length}): ${s(R.member_names.join(", ")||"—")}
                                 </div>
                               </div>
                             `).join("")}
                 </div>`:`
                ${b?`<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px;padding:8px 12px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border)">
                         <span class="small"><b>Добавление в:</b> ${s(b.title)}</span>
                         <button type="button" class="btn outline sm" id="fam-back-list">← Назад</button>
                       </div>`:`<div class="field" style="margin-bottom:10px">
                         <label class="small">Название семейного чата *</label>
                         <input type="text" id="fam-title-input" value="${s(r)}" maxlength="80" placeholder="Например: Семья Ахмадовых" style="font-size:16px" />
                       </div>`}

                <div class="field" style="margin-bottom:8px">
                  <input type="search" id="fam-search-input" value="${s(h)}" placeholder="🔍 Поиск ученика по имени или группе…" style="font-size:16px" />
                </div>

                <div style="max-height:240px;overflow-y:auto;padding-right:2px;margin-bottom:14px">
                  ${o?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка учеников…</p>':$.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Нет доступных учеников</p>':`${I("Мужские группы",N)}${I("Женские группы",C)}${I("Другие группы",M)}`}
                </div>

                <div class="row" style="justify-content:space-between;align-items:center;gap:10px">
                  <span class="small muted">Выбрано: <b>${p.size}</b></span>
                  <button type="button" class="btn" id="fam-create-submit" ${c?"disabled":""}>
                    ${c?"Сохранение…":b?"Добавить в семейный чат":"Создать семейный чат"}
                  </button>
                </div>
              `}
        </div>
      `,t.querySelector("#fam-modal-close")?.addEventListener("click",f),t.querySelector("#fam-tab-create")?.addEventListener("click",()=>{n="create",l=null,p.clear(),u=null,m=null,_()}),t.querySelector("#fam-tab-manage")?.addEventListener("click",()=>{n="manage",l=null,p.clear(),u=null,m=null,_()}),t.querySelector("#fam-back-list")?.addEventListener("click",()=>{l=null,p.clear(),h="",u=null,_()}),t.querySelectorAll("[data-fam-add-to]").forEach(R=>{R.addEventListener("click",()=>{l=R.dataset.famAddTo||null,p.clear(),h="",u=null,m=null,_()})}),t.querySelector("#fam-title-input")?.addEventListener("input",R=>{r=R.target.value}),t.querySelector("#fam-search-input")?.addEventListener("input",R=>{h=R.target.value,_();const T=t.querySelector("#fam-search-input");T&&(T.focus(),T.setSelectionRange(h.length,h.length))}),t.querySelectorAll("[data-fam-uid]").forEach(R=>{R.addEventListener("change",()=>{const T=R.dataset.famUid;T&&(R.checked?p.add(T):p.delete(T),_())})}),t.querySelector("#fam-create-submit")?.addEventListener("click",async()=>{if(b){if(p.size<1){u="Выберите хотя бы 1 ученика для добавления",_();return}c=!0,u=null,_();try{const T=await Sa(b.room_id,[...p]);await v(),l=null,p.clear(),h="",c=!1,m=`✓ В чат «${b.title}» добавлено участников: ${T}`,_()}catch(T){c=!1,u=T.message,_()}return}const R=r.trim();if(R.length<2){u="Введите название чата (минимум 2 символа)",_();return}if(p.size<2){u="Выберите минимум 2 членов семьи",_();return}c=!0,u=null,_();try{await La(R,[...p]),f(),this.flash=`✓ Приватный семейный чат «${R}» создан (участников: ${p.size}). Он уже появился в их чатах.`,await e()}catch(T){c=!1,u=T.message,_()}})};t.addEventListener("click",b=>{b.target===t&&f()}),document.body.appendChild(t),_();try{await v()}catch(b){u=b.message}finally{o=!1,_()}}}const Bn=new Wi,Dn=new An,Hn=new cn,Ns=new Fn,Pe=new xn;let ot=null;function Jt(i){const e=document.getElementById("chat-open-btn");e&&(e.innerHTML=`<span class="chat-pill-label">Чат</span>${i>0?`<span class="bell-badge">${i>99?"99+":i}</span>`:""}`)}let dt=null;function et(){Ca(),ot&&(ot(),ot=null),dt&&(dt(),dt=null)}function Wn(){if(et(),!g.userId)return;const i=g.profile?.hide_online_status;Ra(g.userId,i),dt=za(g.userId),ot=Na(async()=>{if(!g.userId)return;const e=await Ws();g.unreadChat=e,Jt(e)},g.userId)}const Os=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function ma(i){switch(i.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"cards":return{tab:"practice",practiceSub:"cards"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function ft(i){if(window.location.hash.includes("type=recovery"))return;const e=i==="home"?"":`#${i}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const Ps=ma(window.location.hash),g={loading:!0,tab:Os?"profile":Ps.tab,practiceSubTab:Ps.practiceSub??"words",overview:null,progression:null,focusExamId:null,autoStartPlacement:!1,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,unreadChat:0,authMode:"signin",passwordRecoveryMode:Os,flash:null},Fe={ru:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Всё в порядке, интернет есть",offlineMsg:"Работает в офлайн-режиме"},tt:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Барысы да тәртиптә, интернет бар",offlineMsg:"Офлайн-режимда эшли"},uz:{online:"Onlayn",offline:"Oflayn",onlineMsg:"Hammasi joyida, internet bor",offlineMsg:"Oflayn rejimda ishlayapti"},"uz-Cyrl":{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳаммаси жойида, интернет бор",offlineMsg:"Офлайн режимда ишлаяпти"},tg:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳамааш хуб, интернет ҳаст",offlineMsg:"Дар режими офлайн кор мекунад"}};let ct=null,ut=null;function Rt(){ct!==null&&(window.clearTimeout(ct),ct=null),ut&&(ut(),ut=null),document.getElementById("ar-net-toast")?.remove()}function Un(i){Rt();const e=Fe[F.prefs.lang]||Fe.ru,t=document.createElement("div");t.id="ar-net-toast",t.className=`ar-net-toast ${i?"online":"offline"}`,t.setAttribute("role","status"),t.innerHTML=`<span class="topbar-net-dot" aria-hidden="true"></span><span>${s(i?e.onlineMsg:e.offlineMsg)}</span>`,document.body.appendChild(t);const a=d=>{d.target?.closest("#ar-net-status-btn")||Rt()};window.setTimeout(()=>{document.addEventListener("pointerdown",a,{capture:!0,passive:!0}),ut=()=>{document.removeEventListener("pointerdown",a,{capture:!0})}},40),ct=window.setTimeout(()=>{Rt()},3e3)}function Vn(i,e){const t=document.getElementById("ar-net-status-btn");if(!t)return;const a=Fe[F.prefs.lang]||Fe.ru;t.classList.toggle("online",i),t.classList.toggle("offline",!i),t.classList.toggle("syncing",e);const d=t.querySelector(".topbar-net-label");d&&(d.textContent=i?a.online:a.offline),t.setAttribute("aria-label",i?a.onlineMsg:a.offlineMsg)}function Gn(i,e){return i==="admin"?A(e,"role_admin"):i==="teacher"?A(e,"role_teacher"):A(e,"role_student")}function J(i,e){K.stop(),g.tab==="live"&&i!=="live"&&Pe.unmount(),e?.practiceSub&&(g.practiceSubTab=e.practiceSub),(e?.resetModule||i==="study"&&g.tab==="study")&&(g.activeModuleId=null),g.activeLesson=null,g.activeSkill=null,g.tab=i,ft(i),ee(),window.scrollTo(0,0)}async function Oe(){if(g.userId){const{data:i}=await x.from("profiles").select("*").eq("id",g.userId).maybeSingle();i&&(g.profile=i)}g.progression=await Ye(g.overview,g.userId,g.profile)}function gt(){F.openModal({userId:g.userId,userEmail:g.userEmail,profile:g.profile,onProfileNameUpdated:i=>{g.profile&&(g.profile.full_name=i),ee()},onLanguageChanged:async i=>{if(g.profile&&(g.profile.lang=i),g.overview=await Vt(i),g.progression=await Ye(g.overview,g.userId,g.profile),g.activeLesson){const e=g.overview.lessons.find(t=>t.id===g.activeLesson.lesson.id)??g.activeLesson.lesson;g.activeLesson=await Ut(e,!0,i)}ee()},onSignOut:async()=>{g.userId&&await Promise.all([Vs(g.userId),Gs()]).catch(()=>{}),await x.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,mt(),et(),g.flash=A(F.prefs.lang,"auth_signed_out"),ee()},onAccountDeleted:async()=>{g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,mt(),et(),g.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",J("home")}})}const _t="arabic_room_pending_invite_v1";function Kn(){try{const i=new URLSearchParams(window.location.search),e=(i.get("invite")||"").trim().toUpperCase();if(e&&e.length>=4){localStorage.setItem(_t,e),i.delete("invite");const t=i.toString();history.replaceState(null,"",`${window.location.pathname}${t?`?${t}`:""}${window.location.hash}`)}}catch{}}function ha(){try{return(localStorage.getItem(_t)||"").trim().toUpperCase()}catch{return""}}function js(){try{localStorage.removeItem(_t)}catch{}}let ke=0,Qe=null;function Fs(i){if(!g.userId||!g.overview){Qe=i;return}if(Qe=null,i.lessonId){const e=g.overview.lessons.find(t=>t.id===i.lessonId);e?vt(e,"study"):J("study");return}if(i.examId){g.focusExamId=i.examId,J("exams");return}switch(i.target){case"chat":g.userId&&Us({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,initialRoomId:i.roomId,onUnreadChanged:e=>{g.unreadChat=e,Jt(e)}});return;case"live":J("live");return;case"exams":J("exams");return;case"study":J("study");return;case"practice":J("practice");return;case"homework":case"profile":J("profile");return;case"notifications":default:g.userId&&pa({studentId:g.userId,onUnreadChanged:e=>{g.unreadNotifications=e,ee()},onOpenHomework:()=>J("profile"),onOpenLive:()=>J("live")});return}}async function Me(){const i=++ke;Kn(),Ea({onOAuthCompleted:()=>{g.flash=null,Me()},onPasswordRecovery:()=>{g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",ee()},onInviteCodeReceived:e=>{try{localStorage.setItem(_t,e)}catch{}Me()},onPushTapped:e=>{Fs(e)},onBackButton:()=>{if(Oa())return!0;const e=document.getElementById("ar-notif-backdrop");if(e)return e.remove(),!0;if(document.getElementById("arabic-room-settings-overlay"))return F.closeModal(),!0;const t=document.querySelector(".settings-backdrop, .modal-backdrop, .srs-modal-backdrop");return t?(t.remove(),!0):g.activeLesson?(K.stop(),g.activeLesson=null,g.tab=g.activeLessonReturnTab,ft(g.tab),ee(),!0):g.activeSkill?(K.stop(),g.activeSkill=null,g.skillExercises=[],ee(),!0):g.tab!=="home"?(g.tab="home",ft("home"),ee(),!0):!1}}),F.init(),qa(()=>{g.overview&&g.userId&&Ye(g.overview,g.userId,g.profile).then(e=>{g.progression=e,ee()})}),Aa(({online:e,syncing:t})=>{Vn(e,t)}),g.loading=!0,ee();try{const{data:e}=await x.auth.getSession(),t=e.session?.user??null;if(g.userId=t?.id??null,g.userEmail=t?.email??null,t&&g.flash===A(F.prefs.lang,"auth_signed_out")&&(g.flash=null),!t){g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,mt(),et();const c=new URLSearchParams(window.location.search),u=c.get("error_description")||c.get("error");u&&(g.flash=`Ошибка входа через Google: ${u}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}let a=null;if(ie())try{const c=await x.from("profiles").select("*").eq("id",t.id).maybeSingle();if(i!==ke)return;a=c.data??null,a&&Ia(t.id,a)}catch{a=await os(t.id)}else a=await os(t.id);if(i!==ke)return;g.profile=a;try{const c=localStorage.getItem("arabic_room_preauth_lang");if(c&&Hs.some(u=>u.code===c)&&(F.prefs.lang=c,g.profile))if(g.profile.lang!==c){g.profile.lang=c;const{error:u}=await x.from("profiles").update({lang:c}).eq("id",t.id);u||localStorage.removeItem("arabic_room_preauth_lang")}else localStorage.removeItem("arabic_room_preauth_lang")}catch{}if(i!==ke)return;F.syncFromProfile(g.profile);const d=F.prefs.lang,[n,l,o]=await Promise.all([Vt(d),ie()?x.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",t.id).is("read_at",null).then(c=>c.count??0,()=>0):Promise.resolve(0),ie()?Ws().catch(()=>0):Promise.resolve(0)]);if(i!==ke||(g.overview=n,g.progression=await Ye(n,g.userId,g.profile),i!==ke))return;g.unreadNotifications=l,g.unreadChat=o,ie()&&(Wn(),Ta(t.id))}catch(e){if(i!==ke)return;g.flash=`Ошибка загрузки данных: ${e.message}`}finally{if(i===ke&&(g.loading=!1,ee(),Qe&&g.userId&&g.overview)){const e=Qe;Qe=null,Fs(e)}}}async function vt(i,e){if(g.progression&&!g.progression.bypassLocks){const t=g.progression.lessons.get(i.id);if(t&&!t.unlocked){g.flash=t.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",ee();return}}if(hn(i.id),g.activeLessonReturnTab=e??(g.tab==="home"?"home":"study"),g.overview){const t=g.overview.chapters.find(a=>a.id===i.chapter_id);if(t){g.activeModuleId=t.module_id;const a=g.overview.modules.find(d=>d.id===t.module_id);a&&(g.selectedLevelId=a.level_id)}}g.loading=!0,ee();try{g.activeLesson=await Ut(i,!1,F.prefs.lang)}catch(t){g.flash=`Не удалось открыть урок: ${t.message}`}finally{g.loading=!1,ee(),window.scrollTo(0,0)}}async function Qn(i){g.loading=!0,ee();try{const e=(g.overview?.lessons??[]).map(m=>m.id),t=g.progression&&!g.progression.bypassLocks?e.filter(m=>g.progression.unlockedLessonIds.has(m)):e;let a=x.from("exercises").select("*").eq("skill",i).eq("status","published").eq("is_exam_pool",!1);t.length>0&&(a=a.in("lesson_id",t));const{data:d,error:n}=await a.order("sort").limit(48);if(n)throw n;const l=[...d??[]];for(let m=l.length-1;m>0;m--){const r=Math.floor(Math.random()*(m+1));[l[m],l[r]]=[l[r],l[m]]}const o=l.slice(0,12),c=F.prefs.lang;let u=o;if(c!=="ru"&&o.length>0){const{data:m}=await x.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",c).eq("status","published").in("entity_id",o.map(r=>String(r.id)));if(m?.length){const r=new Map;for(const h of m)h.text&&r.set(`${h.entity_id}:${h.field}`,h.text);u=o.map(h=>({...h,prompt_ru:r.get(`${h.id}:prompt_ru`)??r.get(`${h.id}:text`)??h.prompt_ru,explanation:r.get(`${h.id}:explanation`)??h.explanation,payload:Ds(h.payload,r.get(`${h.id}:payload_json`))}))}}u.length===0?(g.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",g.activeSkill=null,g.skillExercises=[]):(g.flash=null,g.activeSkill=i,g.skillExercises=u)}catch(e){g.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{g.loading=!1,ee()}}function ee(){const i=document.getElementById("app");if(!i)return;const e=g.profile,t=F.prefs.lang,a=e?.role==="teacher"||e?.role==="admin",d=e?.role==="admin",n=a||e?.study_mode==="group",l=!g.userId||g.passwordRecoveryMode,o=!!(g.profile?.onboarding_completed_at||g.profile?.study_mode==="group"||(g.profile?.xp??0)>0),c=!!(!l&&g.profile&&g.profile.role==="student"&&(!o||ha())),u=l||c,m=g.tab==="teacher"||g.tab==="admin"?"profile":g.tab;i.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        ${u?"":(()=>{const f=ie(),v=Fe[t]||Fe.ru;return`<button
                  type="button"
                  class="topbar-net-pill ${f?"online":"offline"}"
                  id="ar-net-status-btn"
                  aria-label="${s(f?v.onlineMsg:v.offlineMsg)}"
                >
                  <span class="topbar-net-dot" aria-hidden="true"></span>
                  <span class="topbar-net-label">${s(f?v.online:v.offline)}</span>
                </button>`})()}

        ${u||!n?"":`<button
                 type="button"
                 class="topbar-live-pill ${g.tab==="live"?"active":""}"
                 data-goto-tab="live"
                 title="${s(a?A(t,"nav_live_teacher"):A(t,"nav_live_student"))}"
               >
                 ${Xi}
                 <span>${s(a?A(t,"nav_live_teacher"):A(t,"nav_live_student"))}</span>
               </button>`}

        ${g.userEmail&&!u?`<span class="topbar-user-meta small muted">${s(e?.full_name||g.userEmail)} · <b>${s(Gn(e?.role,t))}</b></span>`:""}

        ${g.userId&&!u&&n?`<button type="button" class="bell-btn" id="chat-open-btn" title="Чат" aria-label="Чат">
                 <span class="chat-pill-label">Чат</span>
                 ${g.unreadChat>0?`<span class="bell-badge">${g.unreadChat>99?"99+":g.unreadChat}</span>`:""}
               </button>
               <button type="button" class="bell-btn" id="notif-bell-btn" title="${s(A(t,"notifications"))}" aria-label="${s(A(t,"notifications"))}">
                 ${zs}
                 ${g.unreadNotifications>0?`<span class="bell-badge">${g.unreadNotifications>99?"99+":g.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${s(A(t,"settings"))}" aria-label="${s(A(t,"settings"))}">
          ${Ma}
        </button>
      </div>

      ${g.activeLesson||u?"":`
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

    <main class="container ${g.activeLesson?"container-lesson":""} ${u?"container-auth-gate":""}" id="main-slot"></main>

    ${g.activeLesson||u?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${m==="home"?"active":""}" data-goto-tab="home">
          ${ws}
          <span>${s(A(t,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="study"?"active":""}" data-goto-tab="study">
          ${$s}
          <span>${s(A(t,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="practice"?"active":""}" data-goto-tab="practice">
          ${xs}
          <span>${s(A(t,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="exams"?"active":""}" data-goto-tab="exams">
          ${ks}
          <span>${s(A(t,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="profile"?"active":""}" data-goto-tab="profile">
          ${Ss}
          <span>${s(A(t,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,i.querySelector("#brand-home")?.addEventListener("click",()=>{J("home",{resetModule:!0})}),i.querySelector("#ar-net-status-btn")?.addEventListener("click",f=>{f.stopPropagation(),Un(ie())}),i.querySelector("#chat-open-btn")?.addEventListener("click",()=>{g.userId&&Us({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,onUnreadChanged:f=>{g.unreadChat=f,Jt(f)}})}),i.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{g.userId&&pa({studentId:g.userId,onUnreadChanged:f=>{g.unreadNotifications=f;const v=document.getElementById("notif-bell-btn");v&&(v.innerHTML=`${zs}${f>0?`<span class="bell-badge">${f>99?"99+":f}</span>`:""}`)},onOpenHomework:()=>{J("profile")},onOpenLive:()=>{J("live")}})}),i.querySelector("#settings-btn")?.addEventListener("click",gt),i.querySelectorAll("[data-goto-tab]").forEach(f=>{f.addEventListener("click",()=>{const v=f.dataset.gotoTab||"home";J(v)})});const r=i.querySelector("#main-slot");if(!r)return;if(g.loading){r.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(A(t,"loading"))}</p></div>`;return}if(l){pt(r);return}if(c){Jn(r);return}if(g.activeLesson&&g.overview){const f=g.activeLesson;new zn().mount(r,{bundle:f,characters:g.overview.characters,studentId:g.userId,initialHarakat:g.profile?.harakat_mode||"full",practicedWordIds:g.progression?.practicedWordIds,onPracticeLessonWords:()=>{const v=f.words.map(_=>_.id);vs({title:`Слова урока: ${f.lesson.title}`,targetWordIds:v,fallbackAllWordIds:[...g.progression?.unlockedWordIds??v],harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await Oe(),ee()}})},onBack:()=>{g.activeLesson=null,g.tab=g.activeLessonReturnTab,ft(g.tab),ee()},onProgressUpdated:async()=>{await Oe()}});return}const h=(f,v,_)=>{vs({title:`Слова главы: ${f}`,targetWordIds:v,fallbackAllWordIds:_,harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await Oe(),ee()}})},p=f=>{g.focusExamId=f,J("exams")};if(g.tab==="home")gn(r,{userId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onOpenLesson:f=>vt(f,"home"),onOpenModuleInStudy:(f,v)=>{g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(v)?.unlocked===!1||(g.selectedLevelId=f,g.activeModuleId=v,J("study"))},onOpenStudyAll:()=>J("study",{resetModule:!0}),onOpenDailyNorm:()=>J("practice",{practiceSub:"words"}),onOpenPlacement:()=>{g.autoStartPlacement=!0,J("exams")},onOpenExams:()=>J("exams"),onOpenExamId:p,onPracticeChapterWords:h,onOpenLive:()=>J("live"),onOpenTeacher:()=>J("teacher"),onOpenAdmin:()=>J("admin")});else if(g.tab==="study")Pn(r,{overview:g.overview,profile:g.profile,progression:g.progression,selectedLevelId:g.selectedLevelId,activeModuleId:g.activeModuleId,flash:g.flash,onSelectLevel:f=>{g.selectedLevelId=f,g.activeModuleId=null,ee()},onSelectModule:f=>{f!==null&&g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(f)?.unlocked===!1||(g.activeModuleId=f,ee())},onOpenLesson:f=>vt(f,"study"),onPracticeChapterWords:h,onOpenExam:p});else if(g.tab==="practice"){const f=!!(g.progression&&!g.progression.bypassLocks);qn(r,{subTab:g.practiceSubTab,activeSkill:g.activeSkill,skillExercises:g.skillExercises,studentId:g.userId,profile:g.profile,overview:g.overview,harakatMode:g.profile?.harakat_mode||"full",unlockedWordIds:f?g.progression.unlockedWordIds:null,unlockedLessonsCount:f?g.progression.unlockedLessonIds.size:void 0,totalLessonsCount:g.overview?.lessons.length,wordsSrsView:Dn,onChangeSubTab:v=>{g.practiceSubTab=v,g.activeSkill=null,ee()},onStartSkill:v=>Qn(v),onClearActiveSkill:()=>{g.activeSkill=null,ee()},onRequireSignIn:()=>J("profile"),onProfileUpdated:async()=>{await Oe()}})}else if(g.tab==="exams")Hn.mount(r,{studentId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,focusExamId:g.focusExamId,onClearFocusExam:()=>{g.focusExamId=null},autoStartPlacement:g.autoStartPlacement,onClearAutoStartPlacement:()=>{g.autoStartPlacement=!1},harakatMode:g.profile?.harakat_mode||"full",onRequireSignIn:()=>J("profile"),onProfileUpdated:async()=>{await Oe()},onPlacementApplied:(f,v)=>{f&&(g.selectedLevelId=f,g.activeModuleId=null),g.flash=`${A(F.prefs.lang,"ex_diag_applied")}: ${v}!`,J("study")}});else if(g.tab==="live"){if(!n){r.innerHTML=`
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
      `,r.querySelector("#solo-live-goto-profile")?.addEventListener("click",()=>J("profile")),r.querySelector("#solo-live-goto-home")?.addEventListener("click",()=>J("home"));return}Pe.mount(r,{userId:g.userId,profile:g.profile,onRequireSignIn:()=>{Pe.unmount(),J("profile")},onOpenJoinGroup:()=>{Pe.unmount(),J("profile")},onOpenAudienceSettings:()=>{Pe.unmount(),Ns.selectSubTab("live_audience"),J("teacher")}})}else g.tab==="teacher"?g.userId?a?Ns.mount(r,{userId:g.userId,profile:g.profile,overview:g.overview,onOpenLiveClassroom:()=>J("live"),onOpenCourses:()=>J("study",{resetModule:!0}),onOpenExams:()=>J("exams")}):fa(r,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):pt(r):g.tab==="admin"?Xn(r):pt(r)}function fa(i,e){i.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${s(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,i.querySelector("#denied-go-home")?.addEventListener("click",()=>J("home"))}function Jn(i){const e=F.prefs.lang,t=ha();i.innerHTML=`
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
  `,i.querySelector("#ob-choose-solo")?.addEventListener("click",async a=>{const d=a.currentTarget;d.disabled=!0,js();const n=new Date().toISOString();if(g.userId){const{error:l}=await x.rpc("complete_onboarding",{p_mode:"solo"});if(l){d.disabled=!1,g.flash=`Не удалось сохранить выбор: ${l.message}`,ee();return}g.profile&&(g.profile.study_mode="solo",g.profile.onboarding_completed_at=n)}g.flash=null,J("home")}),i.querySelector("#ob-group-form")?.addEventListener("submit",async a=>{a.preventDefault();const d=a.currentTarget,n=d.querySelector('button[type="submit"]'),l=new FormData(d),o=String(l.get("invite_code")||"").trim().toUpperCase();if(!o)return;n&&(n.disabled=!0);const{error:c}=await x.rpc("join_group",{p_code:o});if(c){n&&(n.disabled=!1),g.flash=`Не удалось присоединиться к группе: ${c.message}`,ee();return}js();const u=new Date().toISOString();g.userId&&(await x.rpc("complete_onboarding",{p_mode:"group"}),g.profile&&(g.profile.study_mode="group",g.profile.onboarding_completed_at=u)),g.flash="✓ Вы успешно присоединились к учебной группе преподавателя!",J("home")})}function pt(i){if(g.passwordRecoveryMode){i.innerHTML=`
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
    `,i.querySelector("#cancel-recovery")?.addEventListener("click",()=>{g.passwordRecoveryMode=!1,g.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),ee()});return}if(!g.userEmail||!g.userId){const e=g.authMode==="signup",t=g.authMode==="forgot",a=F.prefs.lang;i.innerHTML=`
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
    `,i.querySelectorAll("[data-auth-lang]").forEach(d=>{d.addEventListener("click",()=>{const n=d.dataset.authLang;if(n){F.prefs.lang=n;try{localStorage.setItem("arabic_room_prefs_v1",JSON.stringify(F.prefs)),localStorage.setItem("arabic_room_preauth_lang",n)}catch{}document.documentElement.lang=n,ee()}})}),i.querySelector("#google-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",F.prefs.lang)}catch{}const{error:l}=await ds("google");l&&(n.disabled=!1,g.flash=`Не удалось войти через Google: ${l}`,ee())}),i.querySelector("#apple-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",F.prefs.lang)}catch{}const{error:l}=await ds("apple");l&&(n.disabled=!1,g.flash=`Не удалось войти через Apple: ${l}`,ee())}),i.querySelector("#toggle-auth")?.addEventListener("click",()=>{g.authMode=g.authMode==="signin"?"signup":"signin",g.flash=null,ee()}),i.querySelector("#goto-forgot")?.addEventListener("click",()=>{g.authMode="forgot",g.flash=null,ee()}),i.querySelector("#back-to-signin")?.addEventListener("click",()=>{g.authMode="signin",g.flash=null,ee()}),i.querySelector("#guest-open-settings")?.addEventListener("click",gt),i.querySelector("#guest-open-live")?.addEventListener("click",()=>J("live"));return}i.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',Mn(i,{userId:g.userId,userEmail:g.userEmail,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onSignOut:async()=>{g.userId&&await Promise.all([Vs(g.userId),Gs()]).catch(()=>{}),await x.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,mt(),et(),g.flash=A(F.prefs.lang,"auth_signed_out"),ee()},onOpenSettings:gt,onOpenLive:()=>J("live"),onOpenTeacher:()=>J("teacher"),onOpenAdmin:()=>J("admin"),onOpenTab:e=>{g.flash=null,J(e)},onOpenLesson:e=>{g.flash=null,vt(e,"profile")},onProfileRefresh:async()=>{await Oe()}})}function Xn(i){if(g.profile?.role==="admin"){Bn.mount(i,{profile:g.profile,onCurriculumChanged:async()=>{g.overview=await Vt(F.prefs.lang),g.progression=await Ye(g.overview,g.userId,g.profile)},onOpenExamsManager:()=>J("exams"),onOpenLiveConfig:()=>J("live"),onOpenPlatformSettings:gt});return}if(!g.userId){pt(i);return}fa(i,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async i=>{const e=i.target;if(e.id==="auth-form"){i.preventDefault();const t=new FormData(e),a=String(t.get("email")||"").trim(),d=String(t.get("password")||""),n=String(t.get("full_name")||"").trim();if(g.authMode==="forgot"){const l=cs(),{error:o}=await x.auth.resetPasswordForEmail(a,{redirectTo:l});g.flash=o?`Не удалось отправить письмо: ${o.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",g.authMode="signin",ee();return}if(g.authMode==="signup"){const{error:l}=await x.auth.signUp({email:a,password:d,options:{emailRedirectTo:cs(),data:{full_name:n,lang:F.prefs.lang}}});g.flash=l?`Ошибка регистрации: ${l.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:l}=await x.auth.signInWithPassword({email:a,password:d});g.flash=l?`Ошибка входа: ${l.message}`:null}await Me()}else if(e.id==="new-password-form"){i.preventDefault();const t=new FormData(e),a=String(t.get("new_password")||""),d=String(t.get("confirm_password")||"");if(a.length<6){g.flash="Пароль должен содержать не менее 6 символов.",ee();return}if(a!==d){g.flash="Введённые пароли не совпадают.",ee();return}const{error:n}=await x.auth.updateUser({password:a});if(n){g.flash=`Ошибка обновления пароля: ${n.message}`,ee();return}g.passwordRecoveryMode=!1,g.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await Me()}else if(e.id==="join-group-form"){i.preventDefault();const t=new FormData(e),a=String(t.get("code")||"").trim();if(!a)return;const{error:d}=await x.rpc("join_group",{p_code:a});g.flash=d?`Ошибка: ${d.message}`:"Вы успешно присоединились к учебной группе!",await Me()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const i=ma(window.location.hash);i.practiceSub&&(g.practiceSubTab=i.practiceSub),g.tab!==i.tab&&(g.tab==="live"&&i.tab!=="live"&&Pe.unmount(),g.activeLesson=null,g.activeSkill=null,g.tab=i.tab,ee())});x.auth.onAuthStateChange((i,e)=>{if(i==="PASSWORD_RECOVERY"){g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",ee();return}i==="SIGNED_IN"&&e?.user&&(g.flash=null,window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),g.userId!==e.user.id&&Me())});Me();
