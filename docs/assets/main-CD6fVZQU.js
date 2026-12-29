import{f as Aa,g as Ke,h as Ia,p as ps,i as ms,j as ie,k as Mt,l as Ks,s as x,m as _e,a as O,n as we,q as Ve,r as it,e as t,t as q,I as re,v as kt,w as Jt,x as Xt,y as St,z as Qs,A as vt,B as bt,C as Ta,D as Ma,E as Ca,F as Ra,G as Na,H as za,J as Oa,K as Pa,L as ja,c as yt,M as Fa,N as hs,O as Js,P as Yt,Q as Xs,R as Ba,S as Da,o as Ys,T as Ha,U as Wa,b as Ua,V as Va,u as Zs,d as ea,W as fs,X as Ga,Y as gs}from"./ChatOverlay-D5DGN6gl.js";const Ka=1200,Qa=12e3,Ja=15e5,vs="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";function Ct(i){const e=new Uint8Array(i),s=32768;let a="";for(let d=0;d<e.length;d+=s){const n=e.subarray(d,Math.min(d+s,e.length));a+=String.fromCharCode.apply(null,Array.from(n))}return btoa(a)}class Xa{sharedAudio=null;sharedAudioUnlocked=!1;currentSource=null;audioCtx=null;activeCleanup=null;stopTimer=null;sequenceToken=0;lifecycleBound=!1;studioRate=1;fallbackTtsRate=.9;constructor(){this.bindLifecycleListeners()}bindLifecycleListeners(){if(this.lifecycleBound||typeof document>"u")return;this.lifecycleBound=!0;const e=()=>{if(document.visibilityState==="hidden")return;const s=this.audioCtx;s&&(s.state==="suspended"||s.state==="interrupted")&&s.resume().catch(()=>{})};document.addEventListener("visibilitychange",e),window.addEventListener("pageshow",e)}getSharedAudio(){if(typeof Audio>"u")return null;if(!this.sharedAudio){const e=new Audio;e.preload="auto",e.setAttribute?.("playsinline","true"),this.sharedAudio=e}return this.sharedAudio}unlockSharedAudioSync(){if(this.sharedAudioUnlocked)return;const e=this.getSharedAudio();if(e){this.sharedAudioUnlocked=!0;try{e.src=vs;const s=e.play();s&&typeof s.then=="function"&&s.then(()=>{e.src===vs&&e.pause()}).catch(()=>{this.sharedAudioUnlocked=!1})}catch{this.sharedAudioUnlocked=!1}}}createFreshAudioContext(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;if(this.audioCtx&&this.audioCtx.state!=="closed"){const s=this.audioCtx;this.audioCtx=null,s.close().catch(()=>{})}return this.audioCtx=new e,this.audioCtx}catch{return this.audioCtx=null,null}}ensureAudioContextSync(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;(!this.audioCtx||this.audioCtx.state==="closed")&&(this.audioCtx=new e);const s=this.audioCtx.state;return(s==="suspended"||s==="interrupted")&&this.audioCtx.resume().catch(()=>{}),this.audioCtx}catch{return null}}async resumeWithTimeout(e){const s=e.state;if(s==="running")return!0;if(s==="closed")return!1;try{return await Promise.race([e.resume().then(()=>e.state==="running"),new Promise(d=>window.setTimeout(()=>d(e.state==="running"),Ka))])}catch{return!1}}async getRunningAudioContext(){let e=this.ensureAudioContextSync();return e?await this.resumeWithTimeout(e)?e:(e=this.createFreshAudioContext(),e&&await this.resumeWithTimeout(e)?e:null):null}stopSharedAudioElement(){const e=this.sharedAudio;if(e)try{e.onended=null,e.onerror=null,e.onabort=null,e.oncanplay=null,e.pause()}catch{}}stop(){if(this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.currentSource){try{this.currentSource.onended=null,this.currentSource.stop(),this.currentSource.disconnect()}catch{}this.currentSource=null}if(this.stopSharedAudioElement(),Aa(),this.activeCleanup){const e=this.activeCleanup;this.activeCleanup=null,e()}if("speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}async speakArabic(e,s="m",a,d=!0){this.stop(),Ke()!=="ios"&&this.unlockSharedAudioSync();const n=this.sequenceToken;return this.playSingleInternal(e,s,a,n,d)}playSrcViaHtmlAudio(e,s){if(s!==this.sequenceToken)return Promise.resolve("aborted");const a=this.getSharedAudio();return a?new Promise(d=>{let n=!1,r=null;const o=l=>{n||(n=!0,r!==null&&(window.clearTimeout(r),r=null),this.activeCleanup===c&&(this.activeCleanup=null),s===this.sequenceToken&&(a.onended=null,a.onerror=null,a.oncanplay=null),d(l))},c=()=>o("aborted");this.activeCleanup=c,r=window.setTimeout(()=>{this.stopSharedAudioElement(),o("failed")},Qa),a.onended=null,a.onerror=null,a.oncanplay=null;try{a.pause()}catch{}const u=Math.max(.5,Math.min(2,this.studioRate||1));a.src=e,a.playbackRate=u,a.oncanplay=()=>{r!==null&&(window.clearTimeout(r),r=null)},a.onended=()=>o("played"),a.onerror=()=>o("failed");const m=a.play();m&&typeof m.then=="function"&&m.then(()=>{this.sharedAudioUnlocked=!0,r!==null&&(window.clearTimeout(r),r=null)}).catch(()=>o("failed"))}):Promise.resolve("failed")}async playBufferViaWebAudio(e,s){const a=await this.getRunningAudioContext();if(s!==this.sequenceToken)return"aborted";if(!a)return"context_unavailable";let d;try{d=await a.decodeAudioData(e.slice(0))}catch{return"decode_failed"}return s!==this.sequenceToken?"aborted":!d||d.duration<=0?"decode_failed":new Promise(n=>{let r=!1;const o=p=>{if(!r){r=!0,this.activeCleanup===c&&(this.activeCleanup=null),h!==null&&(window.clearTimeout(h),h=null),this.currentSource===u&&(this.currentSource=null);try{u.onended=null,u.disconnect()}catch{}n(p)}},c=()=>o("aborted");this.activeCleanup=c;const u=a.createBufferSource();u.buffer=d;const m=Math.max(.5,Math.min(2,this.studioRate||1));u.playbackRate.value=m,u.connect(a.destination),this.currentSource=u;const l=Math.ceil(d.duration/m*1e3)+2500;let h=window.setTimeout(()=>o("played"),l);u.onended=()=>o("played");try{u.start(0)}catch{o("context_unavailable")}})}async playSingleInternal(e,s,a,d,n=!0){if(d===this.sequenceToken){if(a){let r=!1;const o=await Ia(a);if(d!==this.sequenceToken)return;if(o){if(Ke()==="ios"){const m=Ct(o.buffer),l=await ps(m,this.studioRate);if(l==="played"||l==="aborted"||d!==this.sequenceToken)return;l==="decode_failed"&&(r=!0,await ms(a))}if(d!==this.sequenceToken)return;if(!r&&o.buffer.byteLength<=Ja)try{const m=`data:${o.mime||"audio/mpeg"};base64,${Ct(o.buffer)}`,l=await this.playSrcViaHtmlAudio(m,d);if(l==="played"||l==="aborted"||d!==this.sequenceToken)return}catch{}if(d!==this.sequenceToken)return;if(!r){const m=await this.playBufferViaWebAudio(o.buffer,d);if(m==="played"||m==="aborted"||d!==this.sequenceToken)return;r=!0,await ms(a)}}if(d!==this.sequenceToken)return;if(!ie())return n?this.speakWithBrowserTts(e,s,d):void 0;if(Ke()==="ios"){const m=await Mt(a,{bypassHttpCache:r});if(d!==this.sequenceToken)return;if(m){const l=await ps(Ct(m.buffer),this.studioRate);if(l==="played"||l==="aborted"||d!==this.sequenceToken)return}}if(d!==this.sequenceToken)return;Mt(a,{bypassHttpCache:r});const c=await this.playSrcViaHtmlAudio(a,d);if(c==="played"||c==="aborted"||d!==this.sequenceToken)return;const u=await Mt(a,{bypassHttpCache:r});if(d!==this.sequenceToken)return;if(u){const m=await this.playBufferViaWebAudio(u.buffer,d);if(m==="played"||m==="aborted"||d!==this.sequenceToken)return}return n?this.speakWithBrowserTts(e,s,d):void 0}if(n)return this.speakWithBrowserTts(e,s,d)}}speakWithBrowserTts(e,s,a){return a!==this.sequenceToken||!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(d=>{let n=!1;const r=()=>{n||(n=!0,this.activeCleanup===r&&(this.activeCleanup=null),d())};this.activeCleanup=r;try{window.speechSynthesis.cancel();const o=e.replace(/___/g," ").trim(),c=new SpeechSynthesisUtterance(o);c.lang="ar-SA",c.rate=this.fallbackTtsRate,c.pitch=s==="f"?1.08:.98;const m=window.speechSynthesis.getVoices().filter(l=>l.lang.toLowerCase().startsWith("ar"));m.length>0&&(c.voice=m[0]),c.onend=r,c.onerror=r,window.speechSynthesis.speak(c)}catch{r()}})}async playDialogSequence(e,s){this.stop(),Ke()!=="ios"&&this.unlockSharedAudioSync();const a=this.sequenceToken;for(const d of e){if(a!==this.sequenceToken||(s(d.id),await this.playSingleInternal(d.ar_vocalized,d.voice,d.audio_url,a,!0),a!==this.sequenceToken))break;await new Promise(n=>{let r=!1;const o=()=>{r||(r=!0,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.activeCleanup===o&&(this.activeCleanup=null),n())};this.activeCleanup=o,this.stopTimer=window.setTimeout(o,300)})}a===this.sequenceToken&&s(null)}}const K=new Xa,Ya=/[\u061C\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,Za=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,ei=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function ta(i){return(i||"").replace(Za,"")}function te(i,e="full"){return i?e==="plain"?ta(i):e==="endings"?i.replace(ei,""):i:""}function Se(i){return ta((i||"").normalize("NFKC").replace(Ya,"")).replace(/[أإآٱ]/g,"ا").replace(/[ىی]/g,"ي").replace(/ک/g,"ك").replace(/[ةھہە]/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function sa(i){return String(i).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}class aa{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;await Ks(!1),this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=s=>{s.data&&s.data.size>0&&this.chunks.push(s.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,s)=>{const a=this.mediaRecorder;if(!a){s(new Error("Запись не была запущена"));return}a.onstop=async()=>{const d=a.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const n=new Blob(this.chunks,{type:d}),r=await ti(n,24e3),o=URL.createObjectURL(r.blob);e({blob:r.blob,url:o,durationSec:r.durationSec})}catch(n){s(n)}},a.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function ti(i,e){const s=await i.arrayBuffer(),a=window.AudioContext||window.webkitAudioContext,d=new a;try{const n=await d.decodeAudioData(s.slice(0)),r=n.getChannelData(0),o=n.numberOfChannels>1?n.getChannelData(1):null,c=new Float32Array(n.length);for(let y=0;y<n.length;y++)c[y]=o?(r[y]+o[y])*.5:r[y];const u=n.sampleRate/e,m=Math.max(1,Math.round(c.length/u)),l=new Float32Array(m);for(let y=0;y<m;y++){const $=Math.min(c.length-1,Math.floor(y*u));l[y]=c[$]}const h=.012,p=Math.round(e*.08);let f=0,v=l.length-1;for(;f<v&&Math.abs(l[f])<h;)f++;for(;v>f&&Math.abs(l[v])<h;)v--;f=Math.max(0,f-p),v=Math.min(l.length-1,v+p);const _=v>f+400?l.subarray(f,v+1):l;let b=0;for(let y=0;y<_.length;y++){const $=Math.abs(_[y]);$>b&&(b=$)}const S=b>.02?Math.min(3.2,.89/b):1,k=si(_,e,S);return{blob:new Blob([k],{type:"audio/wav"}),durationSec:Number((_.length/e).toFixed(2))}}finally{await d.close().catch(()=>{})}}function si(i,e,s){const a=i.length*2,d=new ArrayBuffer(44+a),n=new DataView(d),r=(c,u)=>{for(let m=0;m<u.length;m++)n.setUint8(c+m,u.charCodeAt(m))};r(0,"RIFF"),n.setUint32(4,36+a,!0),r(8,"WAVE"),r(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,e,!0),n.setUint32(28,e*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),r(36,"data"),n.setUint32(40,a,!0);let o=44;for(let c=0;c<i.length;c++){const u=Math.max(-1,Math.min(1,i[c]*s));n.setInt16(o,u<0?u*32768:u*32767,!0),o+=2}return d}const ai=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],bs={3:8,5:12,7:15,10:20},dt=20,ii={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function ni(i,e){const s=Math.abs(i)%10,a=Math.abs(i)%100;return s===1&&a!==11?e[0]:s>=2&&s<=4&&(a<10||a>=20)?e[1]:e[2]}function Zt(i="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:i})}catch{return new Date().toISOString().slice(0,10)}}const ia="arabic_room_fav_words_v1";function et(){try{const i=localStorage.getItem(ia);return i?new Set(JSON.parse(i)):new Set}catch{return new Set}}function na(i){try{localStorage.setItem(ia,JSON.stringify([...i]))}catch{}}async function es(i,e,s){const a=!s,d=et();return a?d.add(e):d.delete(e),na(d),i&&(a?await x.from("favorite_words").upsert({student_id:i,word_id:e}):await x.from("favorite_words").delete().eq("student_id",i).eq("word_id",e)),a}async function Bt(i,e="Europe/Moscow",s=null){const a=Zt(e),d=O.prefs.lang,n=`srs_snap_v2:${i||"anon"}:${d}`,r=o=>({words:o.words,totalProgramWords:o.totalProgramWords,progressMap:new Map(o.progressEntries),favorites:new Set(o.favorites),todayStr:a,todayLog:o.todayStr===a?o.todayLog:null,todayTraining:o.todayStr===a?o.todayTraining:null,history:o.history});if(!ie()){const o=await we(n);return o?r(o):{words:[],totalProgramWords:0,progressMap:new Map,favorites:et(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}try{const[o,c,u,m,l,h,p]=await Promise.all([Ve(()=>x.from("words").select("*").eq("status","published").order("id")),Ve(()=>x.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort").order("word_id")),x.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),x.from("chapters").select("id, module_id").eq("status","published"),x.from("modules").select("id, level_id").eq("status","published"),x.from("levels").select("id").eq("status","published"),d!=="ru"?Ve(()=>x.from("translations").select("entity_id, field, text").eq("entity_type","word").eq("lang",d).eq("status","published").in("field",["ru","text"]).order("id")):Promise.resolve({data:[],error:null})]);if(o.error)throw o.error;const f=new Map;for(const F of p.data??[])F.text&&(F.field==="text"||F.field==="ru")&&f.set(F.entity_id,F.text);const v=new Map((o.data??[]).map(F=>[F.id,f.has(String(F.id))?{...F,ru:f.get(String(F.id))}:F])),_=new Set((h.data??[]).map(F=>F.id)),b=new Set((l.data??[]).filter(F=>_.has(F.level_id)).map(F=>F.id)),S=new Set((m.data??[]).filter(F=>b.has(F.module_id)).map(F=>F.id)),k=(u.data??[]).filter(F=>S.has(F.chapter_id)),y=new Set(k.map(F=>F.id)),$=[],R=new Set,M=new Map;k.forEach((F,G)=>M.set(F.id,G));const I=(c.data??[]).filter(F=>y.has(F.lesson_id)).sort((F,G)=>(M.get(F.lesson_id)??9999)-(M.get(G.lesson_id)??9999)||F.sort-G.sort);for(const F of I){const G=v.get(F.word_id);G&&!R.has(G.id)&&(R.add(G.id),$.push(G))}const j=$.length,N=ts();if(!i){const F=new Map;for(const A of N)F.set(A,{student_id:"guest",word_id:A,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:a,next_review:null,last_rating:2,learned_at:a,updated_at:a});return{words:s?$.filter(A=>s.has(A.id)||N.has(A.id)):$,totalProgramWords:j,progressMap:F,favorites:et(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}const[C,w,L,E,B]=await Promise.all([Ve(()=>x.from("word_progress").select("*").eq("student_id",i).order("word_id")),Ve(()=>x.from("favorite_words").select("word_id").eq("student_id",i).order("word_id")),x.from("daily_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),x.from("training_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),x.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",i).order("reviewed_at",{ascending:!1}).limit(40)]),Y=new Map((C.data??[]).map(F=>[F.word_id,F])),oe=new Set((w.data??[]).map(F=>F.word_id));na(oe);const X=s?$.filter(F=>{if(s.has(F.id))return!0;const G=Y.get(F.id);return!!(G&&(G.stage>0||G.known))}):$,z={words:X,totalProgramWords:j,progressMap:Y,favorites:oe,todayStr:a,todayLog:L.data??null,todayTraining:E.data??null,history:B.data??[]};return it(n,{words:X,totalProgramWords:j,progressEntries:[...Y.entries()],favorites:[...oe],todayStr:a,todayLog:z.todayLog,todayTraining:z.todayTraining,history:z.history}),z}catch(o){const c=await we(n);if(c)return r(c);throw o}}function ys(i){return!!(i&&(i.stage>0||i.known))}function tt(i){return!!(i&&(i.stage>=3||i.known))}function li(i){return!!(i&&i.stage>=3)}function _t(i){return!!(i&&i.stage>0&&(i.mistakes>=2||i.lapses>=1))}function Qe(i,e,s,a=999){return i.filter(d=>{const n=e.get(d.id);return!!(n&&n.stage>0&&n.next_review&&n.next_review<=s)}).sort((d,n)=>{const r=e.get(d.id),o=e.get(n.id),c=(r.next_review||"").localeCompare(o.next_review||"");return c!==0?c:(o.mistakes||0)-(r.mistakes||0)}).slice(0,a)}function ct(i,e,s,a=[]){const d=new Set(a),n=new Set;for(const o of i)ys(e.get(o.id))&&n.add(`${o.ar_plain}|${o.ru}`);const r=[];for(const o of i){if(r.length>=s)break;if(d.has(o.id)||ys(e.get(o.id)))continue;const c=`${o.ar_plain}|${o.ru}`;n.has(c)||(n.add(c),r.push(o))}return r}function Rt(i,e){return ct(i,e,99999).length}function _s(i,e){return e>dt?Math.max(3,Math.ceil(i/2)):i}function Dt(i,e){const s=[];return i.length>0&&s.push("intro","speak","practice"),e.length>0&&s.push("review"),i.length>0&&s.push("final"),s}function ws(i){const{words:e,progressMap:s,todayStr:a,todayLog:d}=i,n=new Set(d?.review_ids??[]),r=[],o=new Set,c=m=>{r.length>=10||o.has(m.id)||(o.add(m.id),r.push(m))},u=!!d?.completed_at;for(const m of e){const l=s.get(m.id);if(!l||l.stage<=0||l.first_seen!==a)continue;const h=l.learned_at?Date.now()-Date.parse(l.learned_at):0;(u||h>=4*3600*1e3)&&c(m)}for(const m of Qe(e,s,a,30))n.has(m.id)||c(m);for(const m of e)_t(s.get(m.id))&&c(m);for(const m of e)i.favorites.has(m.id)&&(s.get(m.id)?.stage??0)>0&&c(m);return r}async function ri(i){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}});return}try{const{error:e}=await x.rpc("set_daily_goal",{g:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}})}}async function oi(i,e){const{data:s,error:a}=await x.rpc("start_day",{p_new:i,p_review:e});if(a)throw a;return s}async function di(i){const{data:e,error:s}=await x.rpc("day_step",{p_step:i});if(s)throw s;return e}async function ci(i){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}});return}try{const{error:e}=await x.rpc("mark_word_known",{p_word_id:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}})}}async function Nt(i){if(i.length){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}});return}try{const{error:e}=await x.rpc("record_words",{items:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}})}}}async function ui(i){if(!ie())return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i};try{const{data:e,error:s}=await x.rpc("complete_day",{p_accuracy:i});if(s)throw s;return e}catch{return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i}}}async function pi(i,e){if(!ie())return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e};try{const{data:s,error:a}=await x.rpc("complete_training",{p_words:i,p_accuracy:e});if(a)throw a;return s}catch{return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e}}}function Me(i){const e=[...i];for(let s=e.length-1;s>0;s--){const a=Math.floor(Math.random()*(s+1));[e[s],e[a]]=[e[a],e[s]]}return e}function mi(i,e,s){const a=s==="ar"?i.ar_vocalized:i.ru,d=Me(e.filter(o=>o.id!==i.id).map(o=>s==="ar"?o.ar_vocalized:o.ru).filter(o=>o&&o!==a)),n=[];for(const o of d)if(n.includes(o)||n.push(o),n.length>=3)break;const r=Me([a,...n]);return{options:r,correctIdx:r.indexOf(a)}}function Ge(i,e,s){const a=i==="listen"&&!e.audio_url?"ar2ru":i,{options:d,correctIdx:n}=mi(e,s,a==="ru2ar"?"ar":"ru");return{kind:a,word:e,options:d,correctIdx:n}}class hi{recorder=new aa;clip=null;openDailyNorm(e){this.close();const s=this.createBackdrop(),a=new Map(e.allWords.map(v=>[v.id,v]));let d={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},n=d.accuracy??null;const r=v=>v.map(_=>a.get(_)).filter(_=>!!_),o=()=>{const v=Dt(d.new_ids,d.review_ids),_=v.find(k=>!d.steps[k]);if(!_){f();return}const b=v.indexOf(_)+1,S=v.length;if(_==="intro")h("intro",b,S);else if(_==="speak")h("speak",b,S);else if(_==="practice"){const k=r(d.new_ids),y=Me(k).map((R,M)=>Ge(M%2===0?"listen":"ar2ru",R,e.allWords)),$=Me(k).map(R=>Ge("ru2ar",R,e.allWords));y.length>1&&$[0]?.word.id===y[y.length-1]?.word.id&&$.push($.shift()),p("practice",[...y,...$],b,S,!1)}else if(_==="review"){const k=r(d.review_ids),y=["ar2ru","ru2ar","listen"],$=Me(k).map((R,M)=>Ge(y[M%3],R,e.allWords));p("review",$,b,S,!0)}else{const k=r(d.new_ids),y=Me(k).map($=>Ge("ru2ar",$,e.allWords));p("final",y,b,S,!1)}},c=async v=>{e.extraMode?d.steps[v]=!0:d=await di(v)},u=(v,_,b)=>{const S=Math.round((v-1)/Math.max(1,_)*100);return`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="${t(m("modal_close"))}">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${S}%"></i></div>
          <span class="small muted" style="font-weight:700">${v}/${_} · ${t(b)}</span>
        </div>
      `},m=v=>q(O.prefs.lang,v),l=v=>m(v==="intro"?"srs_step_intro":v==="speak"?"srs_step_speak":v==="practice"?"srs_step_practice":v==="review"?"srs_step_review":"srs_step_final"),h=(v,_,b)=>{let S=0;const k=()=>{const y=r(d.new_ids);if(S>=y.length){c(v).then(o);return}const $=y[S];this.clearClip(),s.innerHTML=`
          <div class="card srs-modal">
            ${u(_,b,l(v))}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${t(m(v==="intro"?"quiz_new_word":"quiz_pron_word"))} ${S+1} / ${y.length}
            </div>

            <div class="ar srs-big-word">${t(te($.ar_vocalized,e.harakatMode))}</div>
            ${$.transcription?`<div class="small muted" style="text-align:center">[${t(kt($.transcription,O.prefs.lang))}]</div>`:""}
            <div class="srs-word-ru">${t($.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="${t(m("les_listen"))}">
                ${re}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${$.root?`<span class="small muted">${t(m("srs_root"))}: <b class="ar" style="font-size:18px">${t($.root)}</b></span>`:""}
              ${$.plural_ar?`<span class="small muted">${t(m("srs_plural"))}: <b class="ar" style="font-size:18px">${t(te($.plural_ar,e.harakatMode))}</b></span>`:""}
            </div>

            ${v==="speak"?`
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
                ${t(S+1<y.length?m("quiz_next"):m(v==="intro"?"quiz_to_speak":"quiz_to_practice"))}
              </button>
              ${v==="intro"&&!e.extraMode&&y.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       ${t(m("quiz_know_already"))}
                     </button>`:""}
            </div>
          </div>
        `,s.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),s.querySelector("#srs-say-word")?.addEventListener("click",()=>{K.speakArabic($.ar_vocalized,"m",$.audio_url)}),v==="intro"&&K.speakArabic($.ar_vocalized,"m",$.audio_url);const R=s.querySelector("#srs-rec-btn");R?.addEventListener("click",async()=>{if(this.recorder.isRecording){R.disabled=!0,R.textContent=m("quiz_rec_processing");try{this.clip=await this.recorder.stop();const M=s.querySelector("#srs-rec-slot");M&&this.clip&&(M.innerHTML=`<audio controls autoplay src="${t(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}R.disabled=!1,R.textContent=m("quiz_rec_again");return}try{K.stop(),await this.recorder.start(),R.textContent=m("quiz_rec_stop")}catch{R.textContent=m("quiz_rec_no_mic")}}),s.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{zt([$.id]),await ci($.id),d.new_ids=d.new_ids.filter(M=>M!==$.id),k()}),s.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),S++,k()})};k()},p=(v,_,b,S,k)=>{this.mountQuizLoop({backdrop:s,questions:_,harakatMode:e.harakatMode,headerHtml:y=>u(b,S,`${l(v)} (${y+1}/${_.length})`),askSelfRating:k,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(y,$)=>{s.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${t(m("quiz_saving"))}</p></div>`;const R=y.size,M=[...y.values()].filter(Boolean).length;if(v==="review"){const T=[...y.entries()].map(([I,j])=>({id:I,ok:j,r:j?$.get(I)??2:0}));await Nt(T)}else if(v==="final"){n=R>0?Math.round(M/R*100):100;const T=[...y.entries()].map(([I,j])=>({id:I,ok:j,new:!0}));await Nt(T)}await c(v),o()}})},f=async()=>{s.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${t(m("srs_finishing_day"))}</p></div>`,zt([...d.new_ids,...d.review_ids]);let v=e.currentStreak;!e.extraMode&&!d.completed_at&&(d=await ui(n??100),v=Math.max(1,e.currentStreak||1));const _=r(d.new_ids);s.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${t(e.extraMode?m("quiz_extra_done_title"):m("quiz_norm_done_title"))}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`${_.length}`:`${_.length} / ${d.review_ids.length}${d.accuracy!=null?` · ${d.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${v} ${t(m("home_unit_days"))}</span>
                   <span class="badge ok">+50 XP</span>
                 </div>`}

          ${_.length?`
            <h3 style="text-align:left;margin:20px 0 8px">${t(m("quiz_session_words"))}</h3>
            <div class="list-stack" style="text-align:left">
              ${_.map(b=>`
                <div class="admin-item-row" style="padding:10px 14px">
                  <div class="row">
                    <button type="button" class="icon-btn" data-done-say="${b.id}">${re}</button>
                    <b>${t(b.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${t(te(b.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?`<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">${t(m("srs_extra_3"))}</button>`:""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">${t(m("set_done"))}</button>
          </div>
        </div>
      `,s.querySelectorAll("[data-done-say]").forEach(b=>{b.addEventListener("click",()=>{const S=a.get(Number(b.dataset.doneSay));S&&K.speakArabic(S.ar_vocalized,"m",S.audio_url)})}),s.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),s.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};o()}openWorkout(e){this.close();const s=this.createBackdrop(),a=["ar2ru","ru2ar","listen"],d=e.allWords.length>=4?e.allWords:e.targetWords,n=Me(e.targetWords).map((r,o)=>Ge(a[o%3],r,d));this.mountQuizLoop({backdrop:s,questions:n,harakatMode:e.harakatMode,headerHtml:r=>{const o=Math.round(r/Math.max(1,n.length)*100);return`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="${t(q(O.prefs.lang,"modal_close"))}">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${o}%"></i></div>
            <span class="small muted" style="font-weight:700">${r+1}/${n.length} · ${t(e.title)}</span>
          </div>
        `},askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(r,o)=>{const c=r.size,u=[...r.values()].filter(Boolean).length,m=c>0?Math.round(u/c*100):100,l=[...r.entries()].filter(([,p])=>p).map(([p])=>p);zt(l.length>0?l:[...r.keys()]);const h=p=>q(O.prefs.lang,p);if(e.studentSignedIn){s.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${t(h("quiz_saving"))}</p></div>`;const p=[...r.entries()].map(([f,v])=>({id:f,ok:v,r:v?o.get(f)??2:0}));await Nt(p),e.isOfficialDailyTraining&&await pi(c,m)}s.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${t(e.title)} — ${t(h("quiz_done"))}</h2>
            <p class="muted" style="margin:0">${t(h("quiz_correct_of"))}: <b>${u}</b> / <b>${c}</b> · ${t(h("quiz_accuracy"))} <b>${m}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 XP</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">${t(h("set_done"))}</button>
          </div>
        `,s.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let s=0,a=null;const d=new Map,n=new Map,r=()=>{if(s>=e.questions.length){e.onComplete(d,n);return}const o=l=>q(O.prefs.lang,l),c=e.questions[s],u=a!==null,m=u&&a===c.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(s)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${t(c.kind==="listen"?o("quiz_listen_pick"):c.kind==="ar2ru"?o("quiz_pick_tr"):o("quiz_how_ar"))}
          </div>

          ${c.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${re}</button>
                 </div>`:c.kind==="ar2ru"?`<div class="ar srs-big-word">${t(te(c.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${re} ${t(o("les_listen"))}</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${t(c.word.ru)}</div>`}

          <div class="options-grid">
            ${c.options.map((l,h)=>{let p="opt-btn";u&&(h===c.correctIdx?p+=" correct":h===a&&(p+=" wrong"));const f=/[\u0600-\u06FF]/.test(l),v=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(l);let _=t(l);if(f&&!v)_=`<span class="ar" dir="rtl" style="font-size:24px">${t(te(l,e.harakatMode))}</span>`;else if(f){const b=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g,S=te(l,e.harakatMode);let k="",y=0;for(const $ of S.matchAll(b)){const R=$.index??0;R>y&&(k+=t(S.slice(y,R))),k+=`<span class="ar-inline" dir="rtl">${t($[0])}</span>`,y=R+$[0].length}y<S.length&&(k+=t(S.slice(y))),_=k}return`
                  <button type="button" class="${p}" data-srs-opt="${h}" ${u?"disabled":""}>
                    ${_}
                  </button>
                `}).join("")}
          </div>

          ${u?e.askSelfRating&&m?`
                <div style="margin-top:16px;text-align:center">
                  <p class="small muted" style="margin:0 0 8px">
                    ${t(o("quiz_rate_prompt"))}
                  </p>
                  <div class="srs-rate-row">
                    <button type="button" class="btn outline sm" data-srs-rate="1">${t(o("quiz_rate_hard"))}</button>
                    <button type="button" class="btn sm" data-srs-rate="2">${t(o("quiz_rate_ok"))}</button>
                    <button type="button" class="btn gold sm" data-srs-rate="3">${t(o("quiz_rate_easy"))}</button>
                  </div>
                </div>
              `:`
                <div class="ex-footer">
                  <button type="button" class="btn" id="srs-q-next" style="width:100%">${t(o("quiz_next"))}</button>
                </div>
              `:""}
        </div>
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{K.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url)}),!u&&c.kind==="listen"&&K.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(l=>{l.addEventListener("click",()=>{a=Number(l.dataset.srsOpt);const h=a===c.correctIdx;d.has(c.word.id)?h||d.set(c.word.id,!1):d.set(c.word.id,h),K.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),r()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(l=>{l.addEventListener("click",()=>{n.set(c.word.id,Number(l.dataset.srsRate)),a=null,s++,r()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{a=null,s++,r()})};r()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),K.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const Je=new hi,he=75,fi=.7,la="arabic_room_local_practiced_words_v1",ra="arabic_room_local_passed_exams_v1",oa="ar_placement_level_num";function ts(){try{const i=localStorage.getItem(la);return i?new Set(JSON.parse(i).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function zt(i){try{const e=ts();for(const s of i)typeof s=="number"&&s>0&&e.add(s);localStorage.setItem(la,JSON.stringify([...e]))}catch{}}function da(){try{const i=localStorage.getItem(ra);return i?new Set(JSON.parse(i).filter(Boolean)):new Set}catch{return new Set}}function gi(i){if(i)try{const e=da();e.add(i),localStorage.setItem(ra,JSON.stringify([...e]))}catch{}}function vi(){try{const i=localStorage.getItem(oa);if(i===null||i==="")return null;const e=Number(i);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function $s(i){try{localStorage.setItem(oa,String(i))}catch{}}async function st(i,e,s){const a=s?.role==="admin"||s?.role==="teacher",d=Jt(),n=new Map;for(const[L,E]of Object.entries(d)){const B=Number(L);Number.isFinite(B)&&n.set(B,{bestScore:E.best_score??0,golden:!!E.golden})}const r=ts(),o=da();let c={exams:[],lp:[],wp:[],att:[]};const u=`prog_snap:${e||"anon"}`;if(ie())try{const[L,E,B,Y]=await Promise.all([x.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?x.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?x.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?x.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);c={exams:L.data??[],lp:E.data??[],wp:B.data??[],att:Y.data??[]},it(u,c)}catch{c=await we(u)??c}else c=await we(u)??c;const m={data:c.exams};for(const L of c.lp){const E=n.get(L.lesson_id);n.set(L.lesson_id,{bestScore:Math.max(E?.bestScore??0,L.best_score??0),golden:!!(E?.golden||L.golden)})}for(const L of c.wp)(L.stage>0||L.known)&&r.add(L.word_id);for(const L of c.att)L.passed&&o.add(L.exam_id);const l=new Map,h=new Map,p=new Map,f=new Map,v=new Set,_=new Set,b=new Set,S=new Set,k=new Set(r);if(!i)return{bypassLocks:a,levels:l,modules:h,chapters:p,lessons:f,unlockedLevelIds:v,unlockedModuleIds:_,unlockedChapterIds:b,unlockedLessonIds:S,unlockedWordIds:k,practicedWordIds:r,passedExamIds:o,isExamUnlocked:()=>({unlocked:!0,reason:null})};const y=O.prefs.lang,$=L=>q(y,L);let R=m.data??[];if(y!=="ru"&&R.length>0){const{data:L}=await x.from("translations").select("entity_id, text").eq("entity_type","exam").eq("field","title").eq("lang",y).eq("status","published").in("entity_id",R.map(E=>E.id));if(L?.length){const E=new Map;for(const B of L)B.text&&E.set(B.entity_id,B.text);R=R.map(B=>({...B,title:E.get(B.id)??B.title}))}}const M=new Map,T=new Map,I=new Map;for(const L of R)L.scope==="chapter"&&L.chapter_id!==null&&!M.has(L.chapter_id)?M.set(L.chapter_id,L):L.scope==="module"&&L.module_id!==null&&!T.has(L.module_id)?T.set(L.module_id,L):L.scope==="level"&&L.level_id!==null&&!I.has(L.level_id)&&I.set(L.level_id,L);const j=new Map;for(const L of i.lessonWordLinks){const E=j.get(L.lesson_id)??[];E.push(L.word_id),j.set(L.lesson_id,E)}let N=null;if(s?.current_level_id){const L=i.levels.find(E=>E.id===s.current_level_id);L&&(N=L.number)}if(N===null){const L=vi();L!==null&&(N=L)}const C=[...i.levels];for(let L=0;L<C.length;L++){const E=C[L],B=N!==null&&E.number<N;let Y=a||L===0||N!==null&&E.number<=N,oe=null;if(!Y&&L>0){const Z=C[L-1];l.get(Z.id)?.completed?Y=!0:oe=$("gate_open_after").replace("{name}",Z.title)}const X=i.modules.filter(Z=>Z.level_id===E.id);let z=0;for(let Z=0;Z<X.length;Z++){const se=X[Z];let ne=a||B,D=null;if(!ne)if(!Y)ne=!1,D=oe;else if(Z===0)ne=!0;else{const Q=X[Z-1],ae=h.get(Q.id);ae?.completed?ne=!0:ae&&!ae.chaptersOk?D=$("gate_open_after").replace("{name}",`${Q.title} (${ae.chaptersCompleted}/${ae.chaptersTotal})`):D=$("gate_open_after").replace("{name}",Q.title)}const xe=i.chapters.filter(Q=>Q.module_id===se.id);let fe=0;for(let Q=0;Q<xe.length;Q++){const ae=xe[Q];let le=a||B,be=null;if(!le)if(!ne)le=!1,be=D;else if(Q===0)le=!0;else{const ge=xe[Q-1],ce=p.get(ge.id);if(ce?.completed)le=!0;else if(ce){const Ae=[];ce.lessonsOk||Ae.push(`${$("gate_ch_lessons")} ≥ ${he}% (${ce.lessonsPassed}/${ce.lessonsTotal})`),ce.wordsOk||Ae.push(`${$("gate_ch_words")} 70% (${ce.wordsPracticed}/${ce.wordsRequired})`),!ce.examPassed&&ce.chapterExamId&&Ae.push(`${$("gate_ch_exam")} ≥ 80%`),be=`${ge.title}: ${Ae.join(" · ")}.`}}const $e=i.lessons.filter(ge=>ge.chapter_id===ae.id);let ye=0;const Ue=new Set;for(let ge=0;ge<$e.length;ge++){const ce=$e[ge],Ae=j.get(ce.id)??[];for(const Pe of Ae)Ue.add(Pe);const ds=n.get(ce.id),cs=ds?.bestScore??0,qa=!!ds?.golden,us=B||cs>=he;us&&ye++;let Ie=a||B,Tt=null;if(!Ie)if(!le)Ie=!1,Tt=be;else if(ge===0)Ie=!0;else{const Pe=$e[ge-1];f.get(Pe.id)?.passed?Ie=!0:Tt=$("gate_pass_lesson").replace("{name}",Pe.title).replace("{pct}",String(he))}if(Ie){S.add(ce.id);for(const Pe of Ae)k.add(Pe)}f.set(ce.id,{lessonId:ce.id,chapterId:ae.id,unlocked:Ie,lockReason:Ie?null:Tt,passed:us,golden:qa,bestScore:cs})}const ue=[...Ue],ns=ue.filter(ge=>!r.has(ge)),qe=ue.length,Et=B?qe:qe-ns.length,ls=Math.ceil(qe*fi),La=qe>0?Math.round(Et/qe*100):100,qt=B||qe===0||Et>=ls,At=$e.length,It=B||At===0||ye>=At,lt=M.get(ae.id)??null,Ea=It&&qt,rs=B||!lt||o.has(lt.id),os=It&&qt&&rs;le&&b.add(ae.id),os&&fe++,p.set(ae.id,{chapterId:ae.id,moduleId:se.id,unlocked:le,lockReason:le?null:be,lessonsPassed:ye,lessonsTotal:At,lessonsOk:It,wordIds:ue,unpracticedWordIds:ns,wordsPracticed:Et,wordsRequired:ls,wordsTotal:qe,wordsPct:La,wordsOk:qt,chapterExamId:lt?.id??null,chapterExamTitle:lt?.title??null,examReady:Ea,examPassed:rs,completed:os})}const ve=xe.length,ze=B||ve>0&&fe>=ve,Oe=T.get(se.id)??null,nt=ze,P=B||!Oe||o.has(Oe.id),U=ze&&P;ne&&_.add(se.id),U&&z++,h.set(se.id,{moduleId:se.id,levelId:E.id,unlocked:ne,lockReason:ne?null:D,chaptersCompleted:fe,chaptersTotal:ve,chaptersOk:ze,moduleExamId:Oe?.id??null,moduleExamTitle:Oe?.title??null,examReady:nt,examPassed:P,completed:U})}const F=X.length,G=B||F>0&&z>=F,A=I.get(E.id)??null,W=G,V=B||!A||o.has(A.id),H=G&&V;Y&&v.add(E.id),l.set(E.id,{levelId:E.id,levelNumber:E.number,unlocked:Y,lockReason:Y?null:oe,modulesCompleted:z,modulesTotal:F,modulesOk:G,levelExamId:A?.id??null,levelExamTitle:A?.title??null,examReady:W,examPassed:V,completed:H})}return{bypassLocks:a,levels:l,modules:h,chapters:p,lessons:f,unlockedLevelIds:v,unlockedModuleIds:_,unlockedChapterIds:b,unlockedLessonIds:S,unlockedWordIds:k,practicedWordIds:r,passedExamIds:o,isExamUnlocked:L=>{if(a||L.scope==="placement"||L.scope==="group_custom")return{unlocked:!0,reason:null};if(o.has(L.id))return{unlocked:!0,reason:null};if(L.scope==="chapter"&&L.chapter_id!==null){const E=p.get(L.chapter_id);if(!E)return{unlocked:!0,reason:null};if(!E.unlocked)return{unlocked:!1,reason:$("gate_reach_ch")};if(!E.lessonsOk||!E.wordsOk){const B=[];return E.lessonsOk||B.push(`${$("gate_ch_lessons")} ≥ ${he}% (${E.lessonsPassed}/${E.lessonsTotal})`),E.wordsOk||B.push(`${$("gate_ch_words")} 70% (${E.wordsPracticed}/${E.wordsRequired})`),{unlocked:!1,reason:B.join(" · ")}}return{unlocked:!0,reason:null}}if(L.scope==="module"&&L.module_id!==null){const E=h.get(L.module_id);return E?E.unlocked?E.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`${$("gate_ch_lessons")} (${E.chaptersCompleted}/${E.chaptersTotal})`}:{unlocked:!1,reason:$("gate_reach_mod")}:{unlocked:!0,reason:null}}if(L.scope==="level"&&L.level_id!==null){const E=l.get(L.level_id);return E?!E.unlocked||!E.modulesOk?{unlocked:!1,reason:$("gate_complete_mods").replace("{done}",String(E.modulesCompleted)).replace("{tot}",String(E.modulesTotal))}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function xs(i){const e=[...new Set([...i.targetWordIds,...i.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:s}=await x.from("words").select("*").in("id",e).eq("status","published"),a=s??[];if(a.length===0)return;const d=new Map(a.map(r=>[r.id,r])),n=i.targetWordIds.map(r=>d.get(r)).filter(r=>!!r).slice(0,14);n.length!==0&&Je.openWorkout({title:i.title,targetWords:n,allWords:a.length>=4?a:n,harakatMode:i.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:i.studentSignedIn,onFinished:i.onFinished})}const De={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",grammar:"📘 Грамматика (выбор и пропуски)",translate:"🌍 Перевод предложений (русский → арабский)",ar2ru:"📖 Словарь (арабский → русский и пары)",reading:"📄 Чтение и понимание текста",listen_pick:"🎧 Аудирование (Уровни 0–2)",build_sentence:"🧱 Сборка предложений (Уровни 0–2)",ru2ar:"🌍 Перевод (русский → арабский)",cards:"🧩 Интерактивный тест по уроку (микс)"},bi=["written","mix","grammar","translate","ar2ru","reading","listen_pick","build_sentence"];function ut(i){return i==="male"?"Мужская группа":i==="female"?"Женская группа":"Общая группа"}async function ca(i,e){let s=x.from("groups").select("*").order("created_at",{ascending:!1});e||(s=s.eq("teacher_id",i));const{data:a,error:d}=await s;if(d)throw d;return a??[]}async function yi(i){const{data:e,error:s}=await x.from("groups").insert({teacher_id:i.teacherId,name:i.name.trim(),section:i.section,current_level_id:i.currentLevelId}).select("*").single();if(s)throw s;return e}async function ks(i,e){const{error:s}=await x.from("groups").update(e).eq("id",i);if(s)throw s;e.name&&await x.from("chat_rooms").update({title:e.name.trim()}).eq("group_id",i)}async function _i(i){const{error:e}=await x.from("groups").delete().eq("id",i);if(e)throw e}async function wi(i){const{data:e,error:s}=await x.rpc("regenerate_group_invite_code",{p_group_id:i});if(s)throw s;return String(e||"")}async function $i(i,e){const{error:s}=await x.from("group_members").delete().eq("group_id",i).eq("student_id",e);if(s)throw s}async function ua(i,e){const{error:s}=await x.rpc("teacher_set_student_level",{p_student_id:i,p_level_id:e});if(s)throw s}async function xi(i,e){const{data:s,error:a}=await x.rpc("teacher_set_group_students_level",{p_group_id:i,p_level_id:e});if(a)throw a;return Number(s??0)}async function ki(i,e){const{data:s,error:a}=await x.rpc("teacher_rename_student",{p_student_id:i,p_full_name:e});if(a)throw a;return String(s??e)}async function Si(i,e,s){const{error:a}=await x.rpc("teacher_transfer_student_group",{p_student_id:i,p_from_group_id:e,p_to_group_id:s});if(a)throw a}async function Ht(i){const{data:e,error:s}=await x.rpc("get_group_gradebook",{p_group_id:i});if(s)throw s;return Array.isArray(e)?e:[]}async function Li(i){const{data:e,error:s}=await x.from("assignments").select("*").eq("group_id",i).order("created_at",{ascending:!1});if(s)throw s;return e??[]}async function Ei(i){const{data:e,error:s}=await x.rpc("create_group_assignment",{p_group_id:i.groupId,p_lesson_id:i.lessonId,p_title:i.title,p_type:i.type,p_question_count:i.questionCount,p_instructions:i.instructions||null,p_due_date:i.dueDate||null,p_ref_body:i.refBody||null,p_notify:i.notify,p_lesson_ids:i.lessonIds&&i.lessonIds.length>0?i.lessonIds:null});if(s)throw s;return e}async function qi(i){const{error:e}=await x.from("assignments").delete().eq("id",i);if(e)throw e}async function Ai(i){const[e,s]=await Promise.all([x.from("submissions").select("*, profiles(full_name)").eq("assignment_id",i).order("submitted_at",{ascending:!1}),x.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",i).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(s.error)throw s.error;return{quiz:e.data??[],written:s.data??[]}}async function Ii(i){const{data:e,error:s}=await x.rpc("review_written_homework",{p_submission_id:i.submissionId,p_status:i.status,p_comment:i.comment});if(s)throw s;return e}async function Ti(i,e){const{error:s}=await x.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",i);if(s)throw s}async function pa(i){if(!i.length)return[];const e=[];for(const s of i){const{data:a}=await x.storage.from("homework").createSignedUrl(s,3600);if(a?.signedUrl){const d=s.split("/");e.push({path:s,url:a.signedUrl,name:d[d.length-1]||"Файл"})}}return e}async function Wt(i){const{data:e,error:s}=await x.rpc("send_teacher_message",{p_title:i.title,p_body:i.body,p_audience:i.audience,p_audience_ref:i.audienceRef,p_assignment_id:null});if(s)throw s;return(async()=>{try{let a=[];if(i.audience==="student"&&i.audienceRef)a=[i.audienceRef];else if(i.audience==="group"&&i.audienceRef){const{data:d}=await x.from("group_members").select("student_id").eq("group_id",i.audienceRef);a=(d??[]).map(n=>n.student_id)}a.length>0&&await x.functions.invoke("send-push",{body:{student_ids:a,title:i.title,body:i.body,data:{target:"notifications",audience:i.audience}}})}catch{}})(),Number(e??0)}async function Mi(i){const{data:e,error:s}=await x.from("messages").select("*").eq("sender_id",i).order("created_at",{ascending:!1}).limit(25);if(s)throw s;return e??[]}async function Ci(i){const{data:e,error:s}=await x.from("group_members").select("group_id, groups(*)").eq("student_id",i);if(s)throw s;const a=[];for(const p of e??[])p.groups&&!p.groups.archived_at&&a.push(p.groups);if(!a.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const d=a.map(p=>p.id),[n,r,o,c]=await Promise.all([x.from("assignments").select("*").in("group_id",d).order("created_at",{ascending:!1}),x.from("submissions").select("*").eq("student_id",i),x.from("written_subs").select("*").eq("student_id",i),x.from("assignment_refs").select("assignment_id, body")]),u=n.data??[],m={};for(const p of r.data??[])m[p.assignment_id]=p;const l={};for(const p of o.data??[])l[p.assignment_id]=p;const h={};for(const p of c.data??[])p.body&&(h[p.assignment_id]=p.body);return{groups:a,assignments:u,quizSubs:m,writtenSubs:l,refs:h}}async function Ri(i){const{error:e}=await x.rpc("leave_group",{p_group_id:i});if(e)throw e}async function Ni(i){const{data:e,error:s}=await x.rpc("get_homework_questions",{p_assignment_id:i});if(s)throw s;return e??[]}async function zi(i,e,s){const{data:a,error:d}=await x.rpc("submit_homework_quiz",{p_assignment_id:i,p_score:Math.round(e),p_answers:s??[]});if(d)throw d;return a}async function Oi(i,e,s){const a=Array.from(s).slice(0,10),d=[];for(let n=0;n<a.length;n++){const r=a[n],o=r.name.replace(/[^a-zA-Z0-9._-]/g,"_"),c=`${i}/${e}/${Date.now()}_${n+1}_${o}`,{error:u}=await x.storage.from("homework").upload(c,r,{upsert:!0,contentType:r.type||"image/jpeg"});if(u)throw u;d.push(c)}return d}async function Pi(i){const{data:e,error:s}=await x.rpc("submit_written_homework",{p_assignment_id:i.assignmentId,p_note:i.note,p_files:i.files});if(s)throw s;return e}async function ji(i){const{data:e,error:s}=await x.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",i).order("message_id",{ascending:!1}).limit(30);if(s)throw s;const a=[];for(const d of e??[])d.messages&&a.push({message_id:d.message_id,read_at:d.read_at,title:d.messages.title,body:d.messages.body,audience_label:d.messages.audience_label,assignment_id:d.messages.assignment_id,created_at:d.messages.created_at});return a.sort((d,n)=>d.created_at<n.created_at?1:-1),a}async function Ot(i){await x.rpc("mark_message_read",{p_message_id:i})}async function Fi(){await x.rpc("mark_all_messages_read")}async function Bi(i){const{error:e}=await x.rpc("delete_my_notification",{p_message_id:i});if(e)throw e}async function Di(){const{error:i}=await x.rpc("clear_my_notifications");if(i)throw i}const Ut=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function Le(i){const{data:e}=await x.from("lessons").select("content_version").eq("id",i).maybeSingle();e&&await x.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",i)}async function Ss(i){const e=String(i.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),s=`human/${i.targetKind}/${e}.${i.ext}`,a=await x.storage.from("audio").upload(s,i.fileOrBlob,{contentType:i.contentType,upsert:!0});if(a.error)throw a.error;const d=`${x.storage.from("audio").getPublicUrl(s).data.publicUrl}?v=${Date.now()}`;if(i.targetKind==="w"){const{error:n}=await x.from("words").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="we"){const{error:n}=await x.from("word_examples").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="l"){const{error:n}=await x.from("dialog_lines").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="ex"){const{error:n}=await x.from("exercises").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="source"){const{error:n}=await x.from("islamic_sources").update({audio_url:d}).eq("id",String(i.targetId));if(n)throw n}else if(i.targetKind==="alpha"&&i.lessonId&&i.alphaKey){const{data:n,error:r}=await x.from("lesson_sections").select("id, config").eq("lesson_id",i.lessonId).eq("kind","alphabet").maybeSingle();if(r)throw r;if(n){const o=n.config||{},c={...o.audio_map||{},[i.alphaKey]:d},{error:u}=await x.from("lesson_sections").update({config:{...o,audio_map:c}}).eq("id",n.id);if(u)throw u}}return i.lessonId&&await Le(i.lessonId),d}async function Vt(i){const{data:e,error:s}=await x.functions.invoke("tts",{body:i});if(s)throw new Error(s.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function Ls(){const[i,e,s,a,d]=await Promise.all([x.from("levels").select("*").order("sort").order("number"),x.from("modules").select("*").order("sort").order("number"),x.from("chapters").select("*").order("sort").order("number"),x.from("lessons").select("*").order("sort").order("number"),x.from("characters").select("*").order("id")]);if(i.error)throw i.error;return{levels:i.data??[],modules:e.data??[],chapters:s.data??[],lessons:a.data??[],characters:d.data??[]}}async function Hi(){const[i,e]=await Promise.all([x.from("islamic_sources").select("*").order("created_at",{ascending:!1}),x.from("content_source_links").select("*").order("id",{ascending:!1})]);if(i.error)throw i.error;return{sources:i.data??[],links:e.data??[]}}async function Wi(){const[i,e]=await Promise.all([x.from("languages").select("*").order("sort"),x.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(i.error)throw i.error;return{languages:i.data??[],translations:e.data??[]}}async function Ui(){const[i,e,s,a,d,n,r,o]=await Promise.all([x.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),x.from("levels").select("id",{count:"exact",head:!0}),x.from("modules").select("id",{count:"exact",head:!0}),x.from("chapters").select("id",{count:"exact",head:!0}),x.from("lessons").select("id",{count:"exact",head:!0}),x.from("words").select("id",{count:"exact",head:!0}),x.from("exercises").select("id",{count:"exact",head:!0}),x.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:i.data??[],counts:{levels:e.count??0,modules:s.count??0,chapters:a.count??0,lessons:d.count??0,words:n.count??0,exercises:r.count??0,verifiedSources:o.count??0}}}async function Vi(i,e){const{error:s}=await x.from("profiles").update({role:e}).eq("id",i);if(s)throw s}const Gi=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat","listening_comprehension"]),Ki=new Set(["listening","speaking","reading","writing","grammar_vocab"]),Qi=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function Ji(i){const e=i.replace(/\r\n/g,`
`).split(`
`).map(r=>r.trim()).filter(r=>r.length>0);if(e.length<2)return[];const s=e[0],a=s.split(";").length>s.split(",").length?";":",",d=r=>{const o=[];let c="",u=!1;for(let m=0;m<r.length;m++){const l=r[m];l==='"'?u&&r[m+1]==='"'?(c+='"',m++):u=!u:l===a&&!u?(o.push(c.trim()),c=""):c+=l}return o.push(c.trim()),o},n=d(s).map(r=>r.replace(/^\uFEFF/,"").trim());return e.slice(1).map(r=>{const o=d(r),c={};return n.forEach((u,m)=>{u&&(c[u]=o[m]??"")}),c})}function Xi(i,e,s){let a=[];if(e==="json"){const r=JSON.parse(s);if(!Array.isArray(r))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");a=r}else if(a=Ji(s),!a.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const d=a.map((r,o)=>{const c=[],u=o+1;if(i==="words"){const v=String(r.ar_vocalized??r.ar??"").trim(),_=String(r.ru??"").trim(),b=String(r.part_of_speech??"").trim()||null,S=String(r.gender??"").trim()||null;return v?/[\u0600-\u06FF]/.test(v)||c.push("Поле ar_vocalized не содержит арабских букв"):c.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),_||c.push("Отсутствует русский перевод (ru)"),b&&!Qi.has(b)&&c.push(`Недопустимая часть речи: ${b}`),S&&S!=="m"&&S!=="f"&&c.push("Пол (gender) должен быть m, f или пустым"),{rowNum:u,valid:c.length===0,errors:c,summaryAr:v||"—",summaryRu:_||"—",normalized:{ar_vocalized:v,ru:_,transcription:String(r.transcription??"").trim()||null,part_of_speech:b,gender:S,plural_ar:String(r.plural_ar??"").trim()||null,root:String(r.root??"").trim()||null,grammar_notes:String(r.grammar_notes??"").trim()||null,tts_hint:String(r.tts_hint??"").trim()||null,status:r.status==="published"||r.status==="reviewed"?r.status:"published"}}}if(i==="dialog_lines"){const v=String(r.ar_vocalized??r.ar??"").trim(),_=String(r.ru??"").trim(),b=String(r.speaker_slot??"a").trim(),S=String(r.voice??"m").trim();return v||c.push("Отсутствует арабская реплика (ar_vocalized)"),_||c.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(b)||c.push("speaker_slot должен быть a, b, c или narrator"),S!=="m"&&S!=="f"&&c.push("voice должен быть m или f"),{rowNum:u,valid:c.length===0,errors:c,summaryAr:v||"—",summaryRu:_||"—",normalized:{speaker_slot:b,speaker_name_ar:String(r.speaker_name_ar??"").trim()||null,voice:S,ar_vocalized:v,ru:_,tts_hint:String(r.tts_hint??"").trim()||null,sort:Number(r.sort??u)}}}const m=String(r.type??"").trim(),l=String(r.skill??"grammar_vocab").trim(),h=String(r.prompt_ru??"").trim(),p=String(r.prompt_ar??"").trim()||null;let f={};if(Gi.has(m)||c.push(`Неизвестный тип упражнения: "${m}"`),Ki.has(l)||c.push(`Неизвестный навык (skill): "${l}"`),h||c.push("Отсутствует формулировка задания (prompt_ru)"),typeof r.payload=="object"&&r.payload!==null)f=r.payload;else if(typeof r.payload=="string"&&r.payload.trim())try{f=JSON.parse(r.payload)}catch{c.push("Поле payload содержит некорректный JSON")}else typeof r.options=="string"&&r.options.trim()&&(f={options:r.options.split("|").map(v=>v.trim()),correct:Number(r.correct??0)});return{rowNum:u,valid:c.length===0,errors:c,summaryAr:p||m,summaryRu:h||"—",normalized:{type:m,skill:l,prompt_ru:h,prompt_ar:p,payload:f,explanation:String(r.explanation??"").trim()||null,difficulty:Number(r.difficulty??1),status:"published",sort:Number(r.sort??u)}}}),n=d.filter(r=>r.valid).length;return{kind:i,total:d.length,validCount:n,errorCount:d.length-n,rows:d}}async function Yi(i,e,s){if(s.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const a=s.rows.map(r=>r.normalized);if(!a.length)return 0;if(s.kind==="words"){const{data:r,error:o}=await x.from("words").insert(a).select("id");if(o)throw o;const c=(r??[]).map((u,m)=>({lesson_id:i,word_id:u.id,is_new:!0,sort:m+1}));if(c.length){const{error:u}=await x.from("lesson_words").insert(c);if(u)throw u}return await Le(i),c.length}if(s.kind==="dialog_lines"){const r=a.map(c=>({...c,lesson_id:i,section_id:e})),{error:o}=await x.from("dialog_lines").insert(r);if(o)throw o;return await Le(i),r.length}const d=a.map(r=>({...r,lesson_id:i,section_id:e})),{error:n}=await x.from("exercises").insert(d);if(n)throw n;return await Le(i),d.length}function Xe(i){return i?i.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':i.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':i.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class Zi{recorder=new aa;clip=null;timerHandle=null;elapsedSec=0;open(e,s){this.close();const a=document.createElement("div");a.className="studio-backdrop",a.id="arabic-room-audio-studio";let d=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",n="-12%",r=e.currentTtsHint??"",o="",c=!1;const u=()=>{a.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${t(e.label)}</b>
              ${Xe(e.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${t(e.arText)}</div>
            ${e.currentAudioUrl?`<button type="button" class="btn outline sm" id="studio-play-current">
                     ${re} <span>Прослушать текущую запись</span>
                   </button>`:""}
          </div>

          ${o?`<div class="studio-status">${t(o)}</div>`:""}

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
                    value="${t(r)}"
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
                      ${Ut.map(f=>`<option value="${t(f.id)}" ${f.id===d?"selected":""}>${t(f.label)}</option>`).join("")}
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
      `,a.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),a.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&K.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const m=a.querySelector("#studio-tts-hint");m?.addEventListener("input",()=>{r=m.value}),a.querySelector("#ins-ana")?.addEventListener("click",()=>{r=(r?r+" ":"")+"{ph:ˈʔa.na|أَنَا}",u()}),a.querySelector("#ins-break")?.addEventListener("click",()=>{r=r+"{br:240}",u()}),a.querySelector("#ins-clear")?.addEventListener("click",()=>{r="",u()});const l=a.querySelector("#studio-voice-sel");l?.addEventListener("change",()=>{d=l.value}),a.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const f=Ut.find(v=>v.id===d);f&&K.speakArabic("",f.gender,f.sampleUrl,!1)});const h=a.querySelector("#studio-rate-sel");h?.addEventListener("change",()=>{n=h.value}),a.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{o="Обработка и нормализация WAV…",u(),this.clip=await this.recorder.stop(),o="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(f){o=`Ошибка обработки записи: ${f.message}`}u();return}try{K.stop(),await this.recorder.start(),this.elapsedSec=0,o="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,u()},1e3),u()}catch(f){o=`Не удалось получить доступ к микрофону: ${f.message}`,u()}}),a.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){c=!0,o="Загрузка живой записи WAV в Supabase Storage…",u();try{const f=await Ss({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=f,o="✓ Живая запись диктора сохранена и подключена к уроку!",c=!1,u(),s(f)}catch(f){c=!1,o=`Ошибка сохранения: ${f.message}`,u()}}});const p=a.querySelector("#studio-file-input");p?.addEventListener("change",async()=>{const f=p.files?.[0];if(f){c=!0,o=`Загрузка файла «${f.name}» в Supabase Storage…`,u();try{const v=(f.name.split(".").pop()||"mp3").toLowerCase(),_=await Ss({fileOrBlob:f,ext:v,contentType:f.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=_,o="✓ Аудиофайл успешно загружен и привязан к уроку!",c=!1,u(),s(_)}catch(v){c=!1,o=`Ошибка загрузки файла: ${v.message}`,u()}}}),a.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{c=!0,o="Генерация озвучки через облачный Azure Neural TTS…",u();try{const f=`${e.kind}:${e.id}`,v=await Vt({item:f,tts_hint:r,voice_override:d,rate:n});if(v.errors.length)throw new Error(v.errors.join("; "));const _=v.urls[f];_&&(e.currentAudioUrl=_,e.currentTtsHint=r||null,K.speakArabic(e.arText,e.defaultGender||"m",_,!1),s(_)),c=!1,o="✓ Новая озвучка сгенерирована и воспроизводится!",u()}catch(f){c=!1,o=`Ошибка синтеза TTS: ${f.message}`,u()}})};document.body.appendChild(a),u()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const je=new Zi;class en{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,s){const a=s.profile?.role;if(a!=="admin"&&a!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const d=a==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const n=await Ls();if(!this.selectedLessonId&&n.lessons.length>0){const o=n.lessons.find(c=>c.lesson_type==="standard")||n.lessons[0];this.selectedLessonId=o.id}const r=async()=>{const o=await Ls(),c=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",d],["sources","🕌 Исламские источники",d],["translations","🌍 Переводы",d],["import","📥 Массовый импорт (Dry-Run)",d],["stats","📊 Статистика и роли",d]];e.innerHTML=`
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
            ${c.filter(([,,m])=>m).map(([m,l])=>`<button type="button" class="ltab ${this.tab===m?"active":""}" data-admin-tab="${m}">${l}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>s.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>s.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>s.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(m=>{m.addEventListener("click",()=>{K.stop(),this.tab=m.dataset.adminTab||"lesson_studio",this.flash=null,r()})});const u=e.querySelector("#admin-tab-slot");u&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(u,o,d,s,r):this.tab==="tree"?this.renderTreeTab(u,o,s,r):this.tab==="sources"?await this.renderSourcesTab(u,o.lessons,s.profile?.id||null,r):this.tab==="translations"?await this.renderTranslationsTab(u,r):this.tab==="import"?this.renderImportTab(u,o.lessons,s,r):this.tab==="stats"&&await this.renderStatsTab(u,s.profile?.id||"",o.levels,r))};await r()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${t(n.message)}</p></div>`}}async renderLessonStudioTab(e,s,a,d,n){if(!s.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const r=s.lessons.find(p=>p.id===this.selectedLessonId)||s.lessons[0];this.selectedLessonId=r.id,this.bundle=await Xt(r,!0);const o=this.bundle,u=o.sections.find(p=>p.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${s.lessons.map(p=>`<option value="${p.id}" ${p.id===r.id?"selected":""}>[${p.status.toUpperCase()}] #${p.id} · ${t(p.title)}</option>`).join("")}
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
            ${Ut.map(p=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${t(p.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${t(p.sampleUrl)}">${re} Слушать</button>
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
                <button type="button" class="icon-btn" data-quick-play="${t(f)}" title="Слушать">${re}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${t(p)}</span>
                ${f.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${t(p)}" data-alpha-url="${t(f)}">🎙</button>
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
                  ${Xe(p.audio_url)}
                  ${p.tts_hint?`<span class="badge" title="${t(p.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${t(p.ar_vocalized)}</div>
                <div class="small muted">${t(p.ru)}</div>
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
                    ${o.sections.filter(p=>p.kind==="dialog"||p.kind==="text").map(p=>`<option value="${p.id}">${t(p.title)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${s.characters.map(p=>`<option value="${p.id}" data-gender="${p.gender}">${t(p.name_ru)} (${t(p.name_ar)})</option>`).join("")}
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
                  ${p.part_of_speech?`<span class="badge">${t(St(p.part_of_speech))}</span>`:""}
                  ${p.root?`<span class="badge ar">${t(p.root)}</span>`:""}
                  ${Xe(p.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${t(p.ar_vocalized)}</span>
                  <span>— <b>${t(p.ru)}</b></span>
                  ${p.transcription?`<span class="small muted">[${t(p.transcription)}]</span>`:""}
                </div>
                ${p.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${p.examples.map(f=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${t(f.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${f.id}" data-we-ar="${t(f.ar_vocalized)}" data-we-url="${t(f.audio_url||"")}">🎙 пример</button>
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
                  <span class="badge">${t(p.type)} · ${t(p.skill)}</span>
                  ${p.audio_url?Xe(p.audio_url):""}
                </div>
                <div style="font-weight:700">${t(p.prompt_ru)}</div>
                ${p.prompt_ar?`<div class="ar" style="font-size:21px">${t(p.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${p.audio_url?`<button type="button" class="icon-btn" data-quick-play="${t(p.audio_url)}">${re}</button>`:""}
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
    `;const m=e.querySelector("#adm-lesson-picker");m?.addEventListener("change",()=>{this.selectedLessonId=Number(m.value),n()});const l=e.querySelector("#adm-lesson-status");l?.addEventListener("change",async()=>{const p=l.value,{error:f}=await x.from("lessons").update({status:p}).eq("id",r.id);f?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${f.message}`:(this.flash=`Статус урока обновлён на «${p}».`,await d.onCurriculumChanged()),n()});const h=async p=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await n();try{const f=await Vt({lesson_id:r.id,force:p});this.flash=f.errors.length?`Озвучено: ${f.done}, ошибки: ${f.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${f.done}!`,await d.onCurriculumChanged()}catch(f){this.flash=`Ошибка пакетной озвучки: ${f.message}`}await n()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>h(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>h(!0)),e.querySelectorAll("[data-audition-url]").forEach(p=>{p.addEventListener("click",()=>{K.speakArabic("","m",p.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(p=>{p.addEventListener("click",()=>{K.speakArabic("","m",p.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.openAlphaStudio||"",v=p.dataset.alphaUrl||null;je.open({kind:"alpha",id:`l${r.id}_${f}`,label:`Буква / слог «${f}»`,arText:f,currentAudioUrl:v,lessonId:r.id,alphaKey:f},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-play-line]").forEach(p=>{p.addEventListener("click",()=>{const f=o.lines.find(v=>v.id===Number(p.dataset.playLine));f&&K.speakArabic(f.ar_vocalized,f.voice,f.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(p=>{p.addEventListener("click",()=>{const f=o.lines.find(v=>v.id===Number(p.dataset.studioLine));f&&je.open({kind:"l",id:f.id,label:`Реплика #${f.sort}`,arText:f.ar_vocalized,currentAudioUrl:f.audio_url,currentTtsHint:f.tts_hint,defaultGender:f.voice,lessonId:r.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-del-line]").forEach(p=>{p.addEventListener("click",async()=>{const f=Number(p.dataset.delLine);await x.from("dialog_lines").delete().eq("id",f),await Le(r.id),this.flash="Реплика удалена.",n()})}),e.querySelectorAll("[data-play-word]").forEach(p=>{p.addEventListener("click",()=>{const f=o.words.find(v=>v.id===Number(p.dataset.playWord));f&&K.speakArabic(f.ar_vocalized,"m",f.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(p=>{p.addEventListener("click",()=>{const f=o.words.find(v=>v.id===Number(p.dataset.studioWord));f&&je.open({kind:"w",id:f.id,label:`Слово «${f.ru}»`,arText:f.ar_vocalized,currentAudioUrl:f.audio_url,currentTtsHint:f.tts_hint,defaultGender:"m",lessonId:r.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-we]").forEach(p=>{p.addEventListener("click",()=>{const f=Number(p.dataset.studioWe),v=p.dataset.weAr||"",_=p.dataset.weUrl||null;je.open({kind:"we",id:f,label:"Пример к слову",arText:v,currentAudioUrl:_,defaultGender:"m",lessonId:r.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-ex]").forEach(p=>{p.addEventListener("click",()=>{const f=o.exercises.find(_=>_.id===Number(p.dataset.studioEx));if(!f)return;const v=String(f.payload?.tts_text||f.prompt_ar||"");je.open({kind:"ex",id:f.id,label:`Упражнение #${f.sort}`,arText:v||f.prompt_ru,currentAudioUrl:f.audio_url,currentTtsHint:typeof f.payload?.tts_text=="string"?f.payload.tts_text:null,defaultGender:"m",lessonId:r.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async p=>{p.preventDefault();const f=new FormData(p.currentTarget),v=(o.lines[o.lines.length-1]?.sort??0)+1,{error:_}=await x.from("dialog_lines").insert({lesson_id:r.id,section_id:f.get("section_id")?Number(f.get("section_id")):null,character_id:f.get("character_id")?Number(f.get("character_id")):null,speaker_slot:String(f.get("speaker_slot")||"a"),voice:String(f.get("voice")||"m"),ar_vocalized:String(f.get("ar_vocalized")||"").trim(),ru:String(f.get("ru")||"").trim(),tts_hint:String(f.get("tts_hint")||"").trim()||null,sort:v});this.flash=_?`Ошибка: ${_.message}`:"✓ Реплика добавлена в урок!",_||await Le(r.id),n()}),e.querySelector("#form-add-word")?.addEventListener("submit",async p=>{p.preventDefault();const f=new FormData(p.currentTarget),{data:v,error:_}=await x.from("words").insert({ar_vocalized:String(f.get("ar_vocalized")||"").trim(),ru:String(f.get("ru")||"").trim(),transcription:String(f.get("transcription")||"").trim()||null,root:String(f.get("root")||"").trim()||null,plural_ar:String(f.get("plural_ar")||"").trim()||null,part_of_speech:String(f.get("part_of_speech")||"noun"),gender:String(f.get("gender")||"")||null,grammar_notes:String(f.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(_||!v){this.flash=`Ошибка сохранения слова: ${_?.message||""}`,n();return}await x.from("lesson_words").insert({lesson_id:r.id,word_id:v.id,is_new:!0,sort:o.words.length+1}),await Le(r.id),this.flash="✓ Слово добавлено в словарь урока!",n()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async p=>{p.preventDefault();const f=new FormData(p.currentTarget),v=String(f.get("options_pipe")||"").split("|").map(y=>y.trim()).filter(Boolean),_=String(f.get("type")||"ar2ru"),b=String(f.get("prompt_ar")||"").trim()||null,S={options:v,correct:0};_==="listen_pick"&&b&&(S.tts_text=b);const{error:k}=await x.from("exercises").insert({lesson_id:r.id,type:_,skill:String(f.get("skill")||"grammar_vocab"),prompt_ru:String(f.get("prompt_ru")||"").trim(),prompt_ar:_==="listen_pick"?null:b,payload:S,explanation:String(f.get("explanation")||"").trim()||null,status:"published",sort:o.exercises.length+1});this.flash=k?`Ошибка: ${k.message}`:"✓ Упражнение создано!",k||await Le(r.id),n()})}renderTreeTab(e,s,a,d){e.innerHTML=`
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
          ${s.levels.map(n=>{const r=s.modules.filter(o=>o.level_id===n.id);return`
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
                  ${r.map(o=>{const c=s.chapters.filter(u=>u.module_id===o.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${t(o.title)} <span class="badge">${o.status}</span></div>
                          ${c.map(u=>{const m=s.lessons.filter(l=>l.chapter_id===u.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${t(u.title)}:</span>
                                  ${m.map(l=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${l.id}">
                                           ${t(l.title)} [${l.status}]
                                         </button>`).join("")}
                                </div>
                              `}).join("")}
                        </div>
                      `}).join("")}
                </div>
              `}).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-lv-status]").forEach(n=>{n.addEventListener("change",async()=>{const r=n.value,o=n.dataset.lvTitle||"Уровень";await x.from("levels").update({status:r}).eq("id",Number(n.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=r==="published"?`✓ «${o}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${o}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await a.onCurriculumChanged(),d()})}),e.querySelectorAll("[data-jump-lesson]").forEach(n=>{n.addEventListener("click",()=>{this.selectedLessonId=Number(n.dataset.jumpLesson),this.tab="lesson_studio",d()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async n=>{n.preventDefault();const r=new FormData(n.currentTarget),o=Number(r.get("number")||1),{error:c}=await x.from("modules").insert({level_id:Number(r.get("level_id")),number:o,title:String(r.get("title")||"").trim(),title_ar:String(r.get("title_ar")||"").trim()||null,status:String(r.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Модуль создан!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async n=>{n.preventDefault();const r=new FormData(n.currentTarget),o=Number(r.get("number")||1),{error:c}=await x.from("chapters").insert({module_id:Number(r.get("module_id")),number:o,title:String(r.get("title")||"").trim(),theme:String(r.get("theme")||"").trim()||null,status:String(r.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Глава создана!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async n=>{n.preventDefault();const r=new FormData(n.currentTarget),o=Number(r.get("number")||1),c=String(r.get("lesson_type")||"standard"),{data:u,error:m}=await x.from("lessons").insert({chapter_id:Number(r.get("chapter_id")),number:o,title:String(r.get("title")||"").trim(),title_ar:String(r.get("title_ar")||"").trim()||null,lesson_type:c,status:"draft",sort:o}).select("id").single();if(m||!u){this.flash=`Ошибка: ${m?.message||""}`,d();return}await x.from("lesson_sections").insert([{lesson_id:u.id,kind:c==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:u.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:u.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:u.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:u.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=u.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await a.onCurriculumChanged(),d()})}async renderSourcesTab(e,s,a,d){const{sources:n,links:r}=await Hi();e.innerHTML=`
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
                ${s.map(o=>`<option value="${o.id}">#${o.id} · ${t(o.title)}</option>`).join("")}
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
        ${n.map(o=>{const c=r.filter(m=>m.source_id===o.id).map(m=>s.find(l=>l.id===m.lesson_id)?.title||`Урок #${m.lesson_id}`),u=o.source_type==="quran"&&o.surah_number&&o.ayah_from?`${String(o.surah_number).padStart(3,"0")}${String(o.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${o.verification_status==="verified"?"ok":"warn"}">
                      ${o.verification_status==="verified"?"✓ Проверено редактором":o.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${t(o.source_type)}</span>
                    ${Xe(o.audio_url)}
                  </div>
                  <div class="row">
                    ${o.audio_url?`<button type="button" class="icon-btn" data-play-src="${t(o.audio_url)}">${re}</button>`:""}
                    ${u?`<button type="button" class="btn outline sm" data-mirror-husary="${t(o.id)}" data-ayah-code="${u}">
                             🕌 Загрузить чтение аль-Хусари (${u})
                           </button>`:""}
                    <button type="button" class="btn gold sm" data-studio-src="${t(o.id)}">🎙 Загрузить запись</button>
                  </div>
                </div>

                <h3 style="margin:8px 0 4px">${t(o.title)}</h3>
                <div class="ar" style="font-size:24px;margin:6px 0">${t(o.ar_text)}</div>
                <div class="small">«${t(o.ru_translation)}»</div>
                <div class="small muted" style="margin-top:6px">
                  ${o.source_type==="quran"?`Сура ${o.surah_number} «${t(o.surah_name_ru||"")}», аят ${o.ayah_from}`:`Сборник: ${t(o.collection_name||"—")} № ${t(o.hadith_number||"—")} (${t(o.authenticity_grade||"—")})`}
                  ${c.length?` · Привязан к: <b>${t(c.join(", "))}</b>`:""}
                </div>

                <!-- 6 обязательных пунктов проверки редактора (п. 9.6 ТЗ) -->
                <details style="margin-top:12px">
                  <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                    📋 Лист редакционной проверки (6 пунктов ТЗ п. 9.6) и утверждение публикации
                  </summary>
                  <form class="admin-form-box" data-verify-form="${t(o.id)}">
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
                      <input name="reviewer_notes" required value="${t(o.reviewer_notes||"")}" placeholder="Сверено по первоисточнику, одобрено к публикации." />
                    </div>
                    <div class="row">
                      <button type="submit" class="btn sm">✓ Подтвердить проверку (Verified)</button>
                      <button type="button" class="btn outline sm" data-set-draft="${t(o.id)}">Вернуть в Draft</button>
                    </div>
                  </form>
                </details>
              </article>
            `}).join("")}
      </div>
    `,e.querySelectorAll("[data-play-src]").forEach(o=>{o.addEventListener("click",()=>{K.speakArabic("","m",o.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.mirrorHusary||"",u=o.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${u}) в наш Supabase Storage…`,await d();try{const m=await Vt({quran_sources:[{source_id:c,ayah_code:u}]});this.flash=m.errors.length?`Ошибка загрузки: ${m.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${u}) сохранена в Supabase Storage!`}catch(m){this.flash=`Ошибка: ${m.message}`}await d()})}),e.querySelectorAll("[data-studio-src]").forEach(o=>{o.addEventListener("click",()=>{const c=n.find(u=>u.id===o.dataset.studioSrc);c&&je.open({kind:"source",id:c.id,label:c.title,arText:c.ar_text,currentAudioUrl:c.audio_url,disableAiTts:c.source_type==="quran"},()=>d())})}),e.querySelectorAll("[data-verify-form]").forEach(o=>{o.addEventListener("submit",async c=>{c.preventDefault();const u=o.dataset.verifyForm||"",m=new FormData(o),{error:l}=await x.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:a,reviewed_at:new Date().toISOString(),reviewer_notes:String(m.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",u);this.flash=l?`Ошибка верификации: ${l.message}`:"✓ Источник верифицирован и разрешён к публикации!",d()})}),e.querySelectorAll("[data-set-draft]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.setDraft||"",{error:u}=await x.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",c);this.flash=u?`Ошибка: ${u.message}`:"Источник переведён в статус Draft.",d()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.currentTarget),m={source_type:String(c.get("source_type")||"quran"),title:String(c.get("title")||"").trim(),ar_text:String(c.get("ar_text")||"").trim(),ru_translation:String(c.get("ru_translation")||"").trim(),surah_number:c.get("surah_number")?Number(c.get("surah_number")):null,surah_name_ru:String(c.get("surah_name_ru")||"").trim()||null,ayah_from:c.get("ayah_from")?Number(c.get("ayah_from")):null,ayah_to:c.get("ayah_from")?Number(c.get("ayah_from")):null,collection_name:String(c.get("collection_name")||"").trim()||null,hadith_number:String(c.get("hadith_number")||"").trim()||null,authenticity_grade:String(c.get("authenticity_grade")||"")||null,bibliography_ref:String(c.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:l,error:h}=await x.from("islamic_sources").insert(m).select("id").single();if(h||!l){this.flash=`Ошибка сохранения источника: ${h?.message||""}`,d();return}const p=Number(c.get("lesson_id")||0);p>0&&await x.from("content_source_links").insert({source_id:l.id,lesson_id:p,target_type:"lesson",target_id:p}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",d()})}async renderTranslationsTab(e,s){const{languages:a,translations:d}=await Wi();e.innerHTML=`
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
    `,e.querySelectorAll("[data-toggle-lang]").forEach(n=>{n.addEventListener("change",async()=>{await x.from("languages").update({is_active:n.checked}).eq("code",n.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",s()})}),e.querySelectorAll("[data-tr-entity]").forEach(n=>{n.addEventListener("change",async()=>{await x.from("translations").update({status:n.value,updated_at:new Date().toISOString()}).eq("entity_type",n.dataset.trEntity||"").eq("entity_id",n.dataset.trId||"").eq("field",n.dataset.trField||"").eq("lang",n.dataset.trLang||""),this.flash="Статус перевода обновлён.",s()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async n=>{n.preventDefault();const r=new FormData(n.currentTarget),{error:o}=await x.from("translations").upsert({lang:String(r.get("lang")),entity_type:String(r.get("entity_type")),entity_id:String(r.get("entity_id")).trim(),field:String(r.get("field")).trim(),text:String(r.get("text")).trim(),status:String(r.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=o?`Ошибка: ${o.message}`:"✓ Перевод сохранён!",s()})}renderImportTab(e,s,a,d){const n=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),r=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
    `;const o=e.querySelector("#imp-lesson"),c=e.querySelector("#imp-kind"),u=e.querySelector("#imp-format"),m=e.querySelector("#imp-textarea");o?.addEventListener("change",()=>{this.selectedLessonId=Number(o.value)}),c?.addEventListener("change",()=>{this.importKind=c.value,this.dryRunReport=null,d()}),u?.addEventListener("change",()=>{this.importFormat=u.value,this.dryRunReport=null,d()}),m?.addEventListener("input",()=>{this.importRawText=m.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?r:n,this.dryRunReport=null,d()});const l=e.querySelector("#imp-file");l?.addEventListener("change",async()=>{const h=l.files?.[0];h&&(this.importFormat=h.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await h.text(),this.dryRunReport=null,d())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=Xi(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(h){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${h.message}`}d()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const h=await Yi(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${h}!`,this.dryRunReport=null,await a.onCurriculumChanged()}catch(h){this.flash=`Ошибка записи в БД: ${h.message}`}d()}})}async renderStatsTab(e,s,a,d){const{profiles:n,counts:r}=await Ui(),o=a.filter(c=>c.status==="published").sort((c,u)=>c.number-u.number);e.innerHTML=`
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
                <b>${t(c.full_name||"Без имени")}</b>
                <div class="small muted">ID: ${t(c.id.slice(0,8))}… · XP: ${c.xp} · Серия: ${c.streak} дн.</div>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap">
                <select class="admin-select" data-level-user="${t(c.id)}" data-level-uname="${t(c.full_name||"Ученик")}" style="width:auto">
                  ${o.map(u=>`<option value="${u.id}" ${u.id===c.current_level_id?"selected":""}>${t(u.title)}</option>`).join("")}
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
    `,e.querySelectorAll("[data-level-user]").forEach(c=>{c.addEventListener("change",async()=>{const u=c.dataset.levelUser||"",m=c.dataset.levelUname||"Ученик",l=Number(c.value||0),h=o.find(p=>p.id===l)?.title||"выбранный уровень";if(!(!u||!l)){if(!window.confirm(`Перевести пользователя «${m}» на «${h}»?`)){d();return}try{await ua(u,l),this.flash=`✓ Пользователь «${m}» переведён на «${h}».`}catch(p){this.flash=`Ошибка изменения уровня: ${p.message}`}d()}})}),e.querySelectorAll("[data-role-user]").forEach(c=>{c.addEventListener("change",async()=>{try{await Vi(c.dataset.roleUser||"",c.value),this.flash="Роль пользователя успешно обновлена."}catch(u){this.flash=`Ошибка изменения роли: ${u.message}`}d()})})}}function tn(i){return/[\u0600-\u06FF]/.test(i)&&!/[A-Za-zА-Яа-яЁё]/.test(i)&&i.includes("→")?i.replace(/→/g,"←"):i}const sn=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],an=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function ma(i){const e=[...i];for(let s=e.length-1;s>0;s--){const a=Math.floor(Math.random()*(s+1));[e[s],e[a]]=[e[a],e[s]]}return e}function rt(i,e=s=>String(s)){if(i.length<2)return[...i];const s=i.map(e);if(new Set(s).size<2)return[...i];for(let a=0;a<12;a++){const d=ma(i);if(d.some((n,r)=>e(n)!==s[r]))return d}return[...i.slice(1),i[0]]}function Gt(i){return/[\u0600-\u06FF]/.test(i)}function nn(i){return/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(i)}const ln=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;function Pt(i,e,s=22){if(!Gt(i))return t(i);const a=tn(te(i,e));if(!nn(a))return`<span class="ar" dir="rtl" style="font-size:${s}px">${t(a)}</span>`;let d="",n=0;for(const r of a.matchAll(ln)){const o=r.index??0;o>n&&(d+=t(a.slice(n,o))),d+=`<span class="ar-inline" dir="rtl">${t(r[0])}</span>`,n=o+r[0].length}return n<a.length&&(d+=t(a.slice(n))),d}function rn(i){const e=O.prefs.lang,s={ar2ru:"ex_type_ar2ru",ru2ar:"ex_type_ru2ar",listen_pick:"ex_type_listen",build_sentence:"ex_type_build",fill_blank:"ex_type_fill",compose_sentence:"ex_type_compose",matching:"ex_type_match",grammar_choice:"ex_type_grammar",dialog_comprehension:"ex_type_dlg_comp",reading_comprehension:"ex_type_read_comp",translate_sentence:"ex_type_translate",writing_prompt:"ex_type_writing",pronunciation_repeat:"ex_type_pron",listening_comprehension:"lc_badge"};return s[i]?q(e,s[i]):i}class Re{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;shuffledOptions=[];shuffledCorrectIdx=0;tilesPool=[];hintWordsPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,s){const a=s.exercises;if(!a.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(a[0],s.finalCheckMode);const d=()=>{if(this.index>=a.length){this.renderSummary(e,a.length,s,()=>{this.mount(e,s)});return}const n=a[this.index],r=Math.round(this.index/a.length*100),o=s.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${o?t(q(O.prefs.lang,"ex_final_badge")):t(rn(n.type))}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} / ${a.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${r}%"></i></div>

          <h3 class="ex-prompt">${t(n.prompt_ru)}</h3>

          ${this.renderPromptStimulus(n,s)}
          ${this.renderInteractiveArea(n,s)}
          ${this.renderFeedbackAndActions(n,s,a.length)}
        </div>
      `,this.bindEvents(e,n,s,d),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};d()}prepareQuestion(e,s){this.answered=null,this.lastExpected="",this.selectedOption=null,this.shuffledOptions=[],this.shuffledCorrectIdx=0,this.tilesPool=[],this.hintWordsPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const a=e.payload;if(Array.isArray(a.options)){const d=a.options.map(u=>String(u)),n=Number(a.correct??0),r=d.map((u,m)=>({text:u,origIdx:m})),o=r.length>1?ma(r):r;this.shuffledOptions=o.map(u=>u.text);const c=o.findIndex(u=>u.origIdx===n);this.shuffledCorrectIdx=c>=0?c:0}if(e.type==="build_sentence"||e.type==="compose_sentence"){const d=a.target_tokens||[],n=a.distractors||[];this.tilesPool=rt([...d,...n])}else if(e.type==="dictation"){const d=a.tiles||[];this.tilesPool=s?[]:rt(d)}else if(e.type==="matching"){const d=a.pairs||[];this.matchRightPool=rt(d.map(n=>n.right))}if(!s&&(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt")&&Array.isArray(a.hint_words)){const d=a.hint_words.map(n=>String(n).trim()).filter(Boolean);this.hintWordsPool=rt(d)}if(e.type==="listen_pick"||e.type==="dictation"){const d=String(a.tts_text||e.prompt_ar||"");(d||e.audio_url)&&window.setTimeout(()=>{K.speakArabic(d,"m",e.audio_url)},220)}}renderPromptStimulus(e,s){const a=n=>q(O.prefs.lang,n),d=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const n=String(d.tts_text||e.prompt_ar||"");return`
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${t(n)}">
            ${re} <span>${t(a("ex_play_audio"))}</span>
          </button>
        </div>
      `}if(e.type==="reading_comprehension"&&e.prompt_ar){const n=!s.finalCheckMode&&d.passage_ru?String(d.passage_ru):"";return`
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">${t(a("ex_reading_text"))}</span>
            ${e.audio_url?`<button type="button" class="btn outline sm" data-play-stimulus="${t(e.prompt_ar)}">${re} <span>${t(a("ex_play_text"))}</span></button>`:""}
          </div>
          <div class="ar" style="font-size:24px">${t(te(e.prompt_ar,s.harakatMode))}</div>
          ${n?`<div class="small muted" style="margin-top:8px">${t(n)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const n=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${t(te(e.prompt_ar,s.harakatMode))}</span>
          ${n?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${t(e.prompt_ar)}">
                   ${re}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,s){const a=e.payload,d=this.answered!==null;if(Array.isArray(a.options)){const n=this.shuffledOptions.length?this.shuffledOptions:a.options,r=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(a.correct??0);return`
        <div class="options-grid">
          ${n.map((o,c)=>{let u="opt-btn";this.selectedOption===c&&(u+=" selected"),d&&!s.finalCheckMode&&(c===r?u+=" correct":c===this.selectedOption&&(u+=" wrong"));const m=Pt(o,s.harakatMode,22);return`<button type="button" class="${u}" data-opt="${c}" ${d?"disabled":""}>${m}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((n,r)=>`<button type="button" class="word-tile active" data-unpick="${r}" ${d?"disabled":""}>${t(te(this.tilesPool[n],s.harakatMode))}</button>`).join(""):`<span class="small muted" dir="ltr">${t(q(O.prefs.lang,"ex_tap_order"))}</span>`}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((n,r)=>{const o=this.builtIndices.includes(r);return`<button type="button" class="word-tile ${o?"used":""}" data-pick-tile="${r}" ${o||d?"disabled":""}>${t(te(n,s.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const n=a.pairs||[],r=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${n.map((o,c)=>{const u=this.matchedPairs.has(c);return`
                  <button type="button" class="match-item ${this.matchLeftPick===c?"active":""} ${u?"matched":""}" data-match-left="${c}" ${d?"disabled":""}>
                    ${Pt(o.left,s.harakatMode,21)}
                    ${u?`<span class="match-tag">#${c+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((o,c)=>{let u=null;for(const[m,l]of this.matchedPairs.entries())l===c&&(u=m+1);return`
                  <button type="button" class="match-item ${r.has(c)?"matched":""}" data-match-right="${c}" ${d?"disabled":""}>
                    ${u?`<span class="match-tag">#${u}</span>`:""}
                    ${Pt(o,s.harakatMode,21)}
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
          >${t(this.textAnswer)}</textarea>

          ${e.type==="dictation"&&this.tilesPool.length?`<div class="small muted" style="margin-top:10px">${t(q(O.prefs.lang,"ex_syllables_label"))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool.map(r=>`<button type="button" class="word-tile" data-insert-syllable="${t(r)}" ${d?"disabled":""}><span class="ar">${t(r)}</span></button>`).join("")}
                 </div>`:""}

          ${n.length?`<div class="small muted" style="margin-top:10px">${t(q(O.prefs.lang,"ex_hint_words_label"))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${n.map(r=>`<button type="button" class="word-tile" data-insert-word="${t(r)}" ${d?"disabled":""}><span class="ar">${t(r)}</span></button>`).join("")}
                 </div>`:""}

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen?"open":""}>
            <summary class="small muted" style="cursor:pointer;user-select:none">${t(q(O.prefs.lang,"ex_kbd"))}</summary>
            <div class="ar-kbd" dir="rtl">
              ${sn.map(r=>`<button type="button" class="kbd-key ar" data-kbd="${r}" ${d?"disabled":""}>${r}</button>`).join("")}
              ${an.map(r=>`<button type="button" class="kbd-key ar" title="${t(r.title)}" data-kbd="${r.char}" ${d?"disabled":""}>${r.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${d?"disabled":""}>${t(q(O.prefs.lang,"ex_space"))}</button>
              <button type="button" class="kbd-key" data-kbd="BACK" ${d?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" data-kbd="CLEAR" ${d?"disabled":""}>${t(q(O.prefs.lang,"ex_clear"))}</button>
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
      `}return""}renderFeedbackAndActions(e,s,a){const d=r=>q(O.prefs.lang,r),n=this.canSubmitCurrent(e);return this.answered===null?`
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
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">${t(d("ex_right_answer"))}: <b class="${Gt(this.lastExpected)?"ar":""}">${t(this.lastExpected)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${t(e.explanation)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${t(this.index+1<a?d("quiz_next"):d("ex_show_result"))}
        </button>
      </div>
    `}canSubmitCurrent(e){const s=e.payload;if(Array.isArray(s.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const a=s.pairs||[];return this.matchedPairs.size===a.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const s=e.payload;let a=!1,d="",n="";if(Array.isArray(s.options)){const r=this.shuffledOptions.length?this.shuffledOptions:s.options,o=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(s.correct??0);d=this.selectedOption!==null?r[this.selectedOption]:"—",n=r[o]??"",a=this.selectedOption===o}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const r=(s.target_tokens||[]).join(" ");d=this.builtIndices.map(o=>this.tilesPool[o]).join(" "),n=r,a=Se(d)===Se(r)}else if(e.type==="matching"){const r=s.pairs||[];a=r.every((o,c)=>{const u=this.matchedPairs.get(c);return u!==void 0&&this.matchRightPool[u]===o.right}),d=a?"Все пары верны":"Допущена ошибка в сопоставлении пар",n=r.map(o=>`${o.left} → ${o.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const r=s.accepted||[];d=this.textAnswer.trim(),n=r[0]||"";const o=Se(d);a=r.some(c=>Se(c)===o)}else if(e.type==="writing_prompt"){const r=Number(s.min_words||2),o=s.required_any||[];d=this.textAnswer.trim(),n=String(s.sample_answer||"");const c=Se(d),u=c.split(" ").filter(Boolean).length,m=o.length===0||o.some(l=>c.includes(Se(l)));a=u>=r&&m}else e.type==="pronunciation_repeat"&&(a=!0);this.answered=a,this.lastExpected=n,a?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:d,expected:n,explanation:e.explanation})}bindEvents(e,s,a,d){e.querySelectorAll("[data-play-stimulus]").forEach(u=>{u.addEventListener("click",()=>{K.speakArabic(u.dataset.playStimulus||"","m",s.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(u=>{u.addEventListener("click",()=>{this.selectedOption=Number(u.dataset.opt),d()})}),e.querySelectorAll("[data-pick-tile]").forEach(u=>{u.addEventListener("click",()=>{this.builtIndices.push(Number(u.dataset.pickTile)),d()})}),e.querySelectorAll("[data-unpick]").forEach(u=>{u.addEventListener("click",()=>{this.builtIndices.splice(Number(u.dataset.unpick),1),d()})}),e.querySelectorAll("[data-match-left]").forEach(u=>{u.addEventListener("click",()=>{const m=Number(u.dataset.matchLeft);this.matchedPairs.has(m)?this.matchedPairs.delete(m):this.matchLeftPick=m,d()})}),e.querySelectorAll("[data-match-right]").forEach(u=>{u.addEventListener("click",()=>{const m=Number(u.dataset.matchRight);if(this.matchLeftPick!==null){for(const[l,h]of this.matchedPairs.entries())h===m&&this.matchedPairs.delete(l);this.matchedPairs.set(this.matchLeftPick,m),this.matchLeftPick=null,d()}})});const n=e.querySelector("#ar-input"),r=e.querySelector("#ar-kbd-details");r&&r.addEventListener("toggle",()=>{this.keyboardOpen=r.open});const o=(u,m)=>{if(this.textAnswer=u,n){n.value=u;const h=m??u.length;n.focus();try{n.setSelectionRange(h,h)}catch{}}const l=e.querySelector("#ex-submit");l&&(l.disabled=!this.canSubmitCurrent(s))};n&&n.addEventListener("input",()=>{this.textAnswer=n.value;const u=e.querySelector("#ex-submit");u&&(u.disabled=!this.canSubmitCurrent(s))}),e.querySelectorAll("[data-insert-word]").forEach(u=>{u.addEventListener("mousedown",m=>m.preventDefault()),u.addEventListener("click",()=>{const m=(u.dataset.insertWord||"").trim();if(!m)return;const l=n?n.value:this.textAnswer,h=n?n.selectionStart??l.length:l.length,p=n?n.selectionEnd??l.length:l.length,f=l.slice(0,h),v=l.slice(p),_=f.length>0&&!/\s$/.test(f),b=v.length===0||!/^\s/.test(v),S=`${_?" ":""}${m}${b?" ":""}`,k=f+S+v;o(k,f.length+S.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(u=>{u.addEventListener("mousedown",m=>m.preventDefault()),u.addEventListener("click",()=>{const m=u.dataset.insertSyllable||"";if(!m)return;const l=n?n.value:this.textAnswer,h=n?n.selectionStart??l.length:l.length,p=n?n.selectionEnd??l.length:l.length,f=l.slice(0,h),v=l.slice(p),_=f+m+v;o(_,f.length+m.length)})}),e.querySelectorAll("[data-kbd]").forEach(u=>{u.addEventListener("mousedown",m=>m.preventDefault()),u.addEventListener("click",()=>{const m=u.dataset.kbd||"",l=n?n.value:this.textAnswer,h=n?n.selectionStart??l.length:l.length,p=n?n.selectionEnd??l.length:l.length;if(m==="CLEAR"){o("",0);return}if(m==="BACK"){if(h!==p){const b=l.slice(0,h)+l.slice(p);o(b,h)}else if(h>0){const b=Array.from(l.slice(0,h));b.pop();const S=b.join("");o(S+l.slice(p),S.length)}return}const f=l.slice(0,h),v=l.slice(p),_=f+m+v;o(_,f.length+m.length)})});const c=e.querySelector("#rec-toggle");c&&c.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{await Ks(!1);const u=await navigator.mediaDevices.getUserMedia({audio:!0}),m=new MediaRecorder(u),l=[];m.ondataavailable=h=>l.push(h.data),m.onstop=()=>{u.getTracks().forEach(p=>p.stop());const h=new Blob(l,{type:m.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(h),d()},this.mediaRecorder=m,m.start(),c.textContent="■ Остановить запись"}catch{c.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(s),a.finalCheckMode&&(this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],!0)),d()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],a.finalCheckMode),d(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,s,a,d){const n=s>0?Math.round(this.correctCount/s*100):100,r=n>=90;a.onComplete&&a.onComplete(n,this.mistakes);const o=O.prefs.lang,c=u=>q(o,u);e.innerHTML=`
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${r?"ok":"warn"}">
          ${t(a.finalCheckMode?c(r?"ex_golden_badge":"ex_check_done_badge"):c("ex_practice_done_badge"))}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${n}%</div>
        <p class="muted" style="margin:0 0 16px">
          ${t(c("ex_correct_of").replace("{ok}",String(this.correctCount)).replace("{tot}",String(s)))}
          ${a.finalCheckMode&&!r?` ${t(c("ex_golden_hint"))}`:""}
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
              <div class="small">${t(c("ex_correct_answer"))}: <b class="${Gt(u.expected)?"ar":""}">${t(u.expected)}</b></div>
              ${u.explanation?`<div class="small muted" style="margin-top:6px">${t(u.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",()=>{a.onRestart?a.onRestart():d()})}}const Es='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',qs='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',As='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',Is='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',Ts='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',on='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',ha='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',fa='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',dn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',cn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',un='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',pn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',mn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',me='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',Kt='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function Ms(i){const e=O.prefs.lang;return i==="placement"?q(e,"ex_scope_placement"):i==="chapter"?q(e,"ex_scope_chapter"):i==="module"?q(e,"ex_scope_module"):i==="level"?q(e,"ex_scope_level"):q(e,"ex_scope_custom")}async function Cs(i){const e=O.prefs.lang,s=`exams_snap:${i||"anon"}:${e}`;if(!ie())return await we(s)??{exams:[],attempts:[],levels:[]};try{const[a,d,n,r,o]=await Promise.all([x.from("exams").select("*").order("created_at",{ascending:!0}),x.from("levels").select("*").order("number"),x.from("modules").select("id, level_id, status"),x.from("chapters").select("id, module_id, status"),i?x.from("exam_attempts").select("*").eq("student_id",i).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(a.error)throw a.error;const c=(d.data??[]).filter(b=>b.status==="published"),u=new Set(c.map(b=>b.id)),m=new Set((n.data??[]).filter(b=>b.status==="published"&&u.has(b.level_id)).map(b=>b.id)),l=new Set((r.data??[]).filter(b=>b.status==="published"&&m.has(b.module_id)).map(b=>b.id)),h=(a.data??[]).filter(b=>b.status==="published"&&(b.level_id===null||u.has(b.level_id))&&(b.module_id===null||m.has(b.module_id))&&(b.chapter_id===null||l.has(b.chapter_id))),p=O.prefs.lang;let f=h,v=c;if(p!=="ru"&&(h.length>0||c.length>0)){const b=[...h.map(k=>k.id),...c.map(k=>String(k.id))],{data:S}=await x.from("translations").select("entity_type, entity_id, field, text").eq("lang",p).eq("status","published").in("entity_type",["exam","level"]).in("entity_id",b);if(S?.length){const k=new Map;for(const y of S)y.text&&k.set(`${y.entity_type}:${y.entity_id}:${y.field}`,y.text);f=h.map(y=>({...y,title:k.get(`exam:${y.id}:title`)??y.title})),v=c.map(y=>({...y,title:k.get(`level:${y.id}:title`)??y.title}))}}const _={exams:f,attempts:o.data??[],levels:v};return it(s,_),_}catch(a){const d=await we(s);if(d)return d;if(!ie())return{exams:[],attempts:[],levels:[]};throw a}}async function hn(i){const{data:e,error:s}=await x.rpc("get_exam_questions",{p_exam_id:i});if(s)throw s;const a=e??[],d=O.prefs.lang;if(d==="ru"||!a.length)return a;const{data:n}=await x.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",d).eq("status","published").in("entity_id",a.map(o=>String(o.id)));if(!n?.length)return a;const r=new Map;for(const o of n)o.text&&r.set(`${o.entity_id}:${o.field}`,o.text);return a.map(o=>({...o,prompt_ru:r.get(`${o.id}:prompt_ru`)??r.get(`${o.id}:text`)??o.prompt_ru,explanation:r.get(`${o.id}:explanation`)??o.explanation,payload:Qs(o.payload,r.get(`${o.id}:payload_json`))}))}async function Rs(i){const{data:e,error:s}=await x.rpc("submit_exam_attempt",{p_exam_id:i.examId,p_score_pct:i.scorePct,p_answers:i.mistakes,p_breakdown:i.breakdown,p_recommended_level_num:i.recommendedLevelNumber??null});if(s)throw s;return e}async function fn(i){const{error:e}=await x.rpc("apply_placement_level",{p_level_number:i});if(e)throw e}async function gn(i){const{data:e,error:s}=await x.from("exams").insert({scope:i.scope,title:i.title,level_id:i.level_id,module_id:i.module_id,chapter_id:i.chapter_id,group_id:i.group_id??null,student_ids:i.student_ids&&i.student_ids.length>0?i.student_ids:null,config:{question_count:i.question_count},time_limit_min:i.time_limit_min,pass_pct:i.pass_pct,status:i.status,created_by:i.created_by,show_results:!0}).select("id").single();if(s)throw s;return e?.id??null}async function vn(i){const{error:e}=await x.from("exams").delete().eq("id",i);if(e)throw e}async function bn(i,e,s){const{data:a,error:d}=await x.rpc("count_exam_pool_questions",{p_level_id:i,p_module_id:e,p_chapter_id:s});if(d)throw d;return Number(a??0)}function yn(i,e,s=!0){const a={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}};let d=0,n=0,r=0,o=0,c=0,u=0,m=0,l=0;for(const _ of i){const b=Number(_.payload?.placement_tier??0),S=!e.has(_.prompt_ru);b===0?(n++,S&&d++,a.t0.total++,S&&a.t0.correct++):b===1?(o++,S&&r++,a.t1.total++,S&&a.t1.correct++):b===2?(u++,S&&c++,a.t2.total++,S&&a.t2.correct++):(l++,S&&m++,a.t35.total++,S&&a.t35.correct++)}let h=s?0:1,p=s?"Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.":"Рекомендуем начать с Уровня 1 (Начальный I), чтобы последовательно освоить приветствия, именное предложение, базовые диалоги и словарь.";(!s||n===0||d>=Math.ceil(n*.75))&&(s&&n>0&&(h=1,p="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I)."),o>0&&r>=Math.ceil(o*.75)&&(h=2,p="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",u>0&&c>=Math.ceil(u*.66)&&(h=3,p="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",l>0&&m>=3&&(h=m===l?5:4,p=h===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II)."))));const v=s&&n>0?[a.t0,a.t1,a.t2,a.t35]:[a.t1,a.t2,a.t35];return{recommendedLevelNumber:h,tierScores:v,summaryText:p}}class _n{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,s){this.stopTimer();const a=d=>q(O.prefs.lang,d);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(a("ex_loading"))}</p></div>`;try{let{exams:d,attempts:n,levels:r}=await Cs(s.studentId);const o=s.profile?.role==="admin"||s.profile?.role==="teacher";let c=[];if(o&&s.studentId)try{c=(await ca(s.studentId,s.profile?.role==="admin")).filter(f=>!f.archived_at)}catch{c=[]}const u=async()=>{await s.onProfileUpdated();const p=await Cs(s.studentId);d=p.exams,n=p.attempts,r=p.levels,h()},m=async p=>{const f=s.progression?.isExamUnlocked(p)??{unlocked:!0,reason:null};if(!f.unlocked){this.flash=f.reason||a("ex_card_locked_btn"),h();return}s.onClearFocusExam?.(),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(a("ex_preparing"))}</p></div>`;try{const v=await hn(p.id);if(!v.length){this.flash=a("ex_no_questions"),h();return}this.activeExam=p,this.activeQuestions=v,this.remainingSec=p.time_limit_min*60,l()}catch(v){this.flash=`${a("ex_start_err")}: ${v.message}`,h()}},l=()=>{const p=this.activeExam;if(!p)return;this.stopTimer();const f=y=>{const $=Math.floor(Math.max(0,y)/60),R=Math.max(0,y)%60;return`${String($).padStart(2,"0")}:${String(R).padStart(2,"0")}`},v=r.some(y=>y.number===0),_=v?p.title:p.title.replace(/Уровни\s*0[–-]5/gi,"Уровни 1–5");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${t(a("ex_abort"))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${t(Ms(p.scope))}</span>
              ${p.scope!=="placement"?`<span class="badge warn">${t(a("ex_pass_pct"))}: ${p.pass_pct}%</span>`:`<span class="badge ok">${t(a("ex_placement_badge"))} (${v?"0":"1"}–5)</span>`}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${f(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${t(_)}</h2>
            <p class="small muted" style="margin:0">
              ${t(a("ex_active_hint").replace("{n}",String(this.activeQuestions.length)))}
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),K.stop(),this.activeExam=null,h()});let b=!1;const S=async(y,$)=>{if(b)return;b=!0,this.stopTimer();const R=e.querySelector("#exam-runner-slot");if(!R)return;if(p.scope==="placement"){try{localStorage.setItem("ar_placement_done","1")}catch{}const j=new Set($.map(E=>E.prompt)),N=r.some(E=>E.number===0),C=yn(this.activeQuestions,j,N),w=r.find(E=>E.number===C.recommendedLevelNumber);if(s.studentId)try{await Rs({examId:p.id,scorePct:y,mistakes:$.map(E=>({prompt:E.prompt,yours:E.yours,expected:E.expected})),breakdown:{tiers:C.tierScores},recommendedLevelNumber:C.recommendedLevelNumber}),await s.onProfileUpdated()}catch{}const L=document.createElement("div");L.className="card",L.style.marginBottom="16px",L.style.borderColor="var(--brand)",L.innerHTML=`
              <span class="badge ok">${t(a("ex_diag_result"))}</span>
              <h2 style="margin:8px 0 6px">
                ${t(a("ex_diag_rec_start"))}: ${t(w?w.title:`L${C.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${t(C.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${C.tierScores.map(E=>{const B=E.total>0?Math.round(E.correct/E.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${t(E.label)}</span>
                          <b>${E.correct} ${t(a("ex_diag_of"))} ${E.total} (${B}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${B}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${s.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ${t(a("ex_diag_apply").replace("{lv}",w?w.title:`L${C.recommendedLevelNumber}`))}
                       </button>`:`<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ${t(a("ex_diag_guest_apply").replace("{lv}",w?w.title:`L${C.recommendedLevelNumber}`))}
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         ${t(a("ex_diag_signin"))}
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">${t(a("ex_back_hub"))}</button>
              </div>
            `,R.prepend(L),L.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{$s(C.recommendedLevelNumber),await fn(C.recommendedLevelNumber),this.activeExam=null;const E=w?w.title:`L${C.recommendedLevelNumber}`;if(await s.onProfileUpdated(),s.onPlacementApplied){s.onPlacementApplied(w?.id??null,E);return}this.flash=`${a("ex_diag_applied")}: ${E}!`,await u()}),L.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{$s(C.recommendedLevelNumber),this.activeExam=null;const E=w?w.title:`L${C.recommendedLevelNumber}`;if(s.onPlacementApplied){s.onPlacementApplied(w?.id??null,E);return}this.flash=`${a("ex_diag_guest_applied")}: ${E}!`,await u()}),L.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,s.onRequireSignIn()}),L.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,u()});return}const M=y>=p.pass_pct;M&&gi(p.id);let T=null;if(s.studentId)try{T=await Rs({examId:p.id,scorePct:y,mistakes:$.map(j=>({prompt:j.prompt,yours:j.yours,expected:j.expected})),breakdown:{total:this.activeQuestions.length,mistakes:$.length}})}catch{}M&&await s.onProfileUpdated();const I=document.createElement("div");I.className="card",I.style.marginBottom="16px",I.style.borderColor=M?"var(--ok)":"var(--danger)",I.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${M?"ok":"danger-badge"}">
                ${t(a(M?"ex_passed_banner":"ex_failed_banner").replace("{pct}",String(p.pass_pct)))}
              </span>
              ${T?`<span class="small muted">${t(a("ex_attempt_saved").replace("{n}",String(T.attempt_no)))}</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${t(a(M?"ex_passed_desc":"ex_failed_desc"))}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">${t(a("ex_return_list"))}</button>
          `,R.prepend(I),I.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,u()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const y=e.querySelector("#exam-timer-badge");y&&(y.textContent=`⏱ ${f(this.remainingSec)}`,this.remainingSec<=60&&(y.classList.remove("ok"),y.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),S(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}]))},1e3);const k=e.querySelector("#exam-runner-slot");k&&new Re().mount(k,{exercises:this.activeQuestions,harakatMode:s.harakatMode,finalCheckMode:!0,onComplete:S})},h=()=>{const p=r.some(A=>A.number===0),f=r[0]?.number??(p?0:1),v=d.filter(A=>A.scope!=="placement"),_=this.scopeFilter==="all"?v:v.filter(A=>A.scope===this.scopeFilter),b=s.profile?.role==="admin"||s.profile?.role==="teacher",S=[...r].sort((A,W)=>A.number-W.number),k=new Map(S.map(A=>[A.id,A.number])),y=[...s.overview?.modules??[]].filter(A=>A.status==="published").sort((A,W)=>{const V=k.get(A.level_id)??99,H=k.get(W.level_id)??99;return V!==H?V-H:(A.sort??A.number)-(W.sort??W.number)}),$=new Map(y.map(A=>[A.id,A])),R=[...s.overview?.chapters??[]].filter(A=>A.status==="published").sort((A,W)=>{const V=$.get(A.module_id),H=$.get(W.module_id),Z=V?k.get(V.level_id)??99:99,se=H?k.get(H.level_id)??99:99;if(Z!==se)return Z-se;const ne=V?V.sort??V.number:99,D=H?H.sort??H.number:99;return ne!==D?ne-D:(A.sort??A.number)-(W.sort??W.number)}),M=A=>['<option value="">Все модули</option>',...(A?y.filter(V=>V.level_id===A):y).map(V=>{const H=k.get(V.level_id),Z=!A&&H!==void 0?`L${H} · `:"";return`<option value="${V.id}">${t(Z+V.title)}</option>`})].join(""),T=(A,W)=>['<option value="">Все главы выбранного уровня/модуля</option>',...R.filter(H=>{const Z=$.get(H.module_id);return!(W&&H.module_id!==W||A&&Z?.level_id!==A)}).map(H=>{const Z=$.get(H.module_id),se=Z?k.get(Z.level_id):void 0,ne=!A&&se!==void 0?`L${se} · `:"";return`<option value="${H.id}">${t(ne+H.title)}</option>`})].join(""),I=s.focusExamId?v.find(A=>A.id===s.focusExamId):void 0,j=I?s.progression?.isExamUnlocked(I)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(this.flash)}</b></div>`:""}

          ${I&&j?.unlocked?`
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">${t(a("ex_ready_badge"))}</span>
                <h3 style="margin:6px 0 2px">${t(I.title)}</h3>
                <div class="small muted">${t(a("ex_ready_desc").replace("{min}",String(I.time_limit_min)).replace("{pct}",String(I.pass_pct)))}</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${t(I.id)}">${t(a("ex_start_now"))}</button>
            </div>
          `:""}

          <!-- Фильтры экзаменов + конструктор для преподавателя/админа (Часть 8 ТЗ) -->
          <div class="row" style="justify-content:space-between;margin-bottom:14px">
            <div class="row" style="gap:6px">
              <button type="button" class="seg-btn ${this.scopeFilter==="all"?"active":""}" data-ex-filter="all">
                ${t(a("ex_filter_all"))} (${v.length})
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
                      ${S.map(A=>`<option value="${A.id}">${t(A.title)}</option>`).join("")}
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
                      ${T(null,null)}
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
                      ${c.map(A=>`<option value="${A.id}">${t(A.name)}</option>`).join("")}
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
            ${_.map(A=>{const W=n.filter(ne=>ne.exam_id===A.id),V=W.reduce((ne,D)=>Math.max(ne,D.score_pct??0),0),H=W.some(ne=>ne.passed)||!!s.progression?.passedExamIds.has(A.id),Z=A.config?.question_count??10,se=s.progression?.isExamUnlocked(A)??{unlocked:!0,reason:null};return`
                  <article class="card ${se.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${t(Ms(A.scope))}</span>
                        <div class="row" style="gap:6px">
                          ${se.unlocked?H?`<span class="badge ok">${t(a("ex_passed_badge"))}${V>0?` · ${V}%`:""}</span>`:W.length>0?`<span class="badge warn">${t(a("ex_best_badge"))}: ${V}%</span>`:"":`<span class="badge lock-badge">${me} <span>${t(a("home_in_order"))}</span></span>`}
                          ${b&&A.scope==="group_custom"?`<button type="button" class="btn outline sm" style="padding:2px 8px" title="Удалить авторский экзамен" data-del-exam="${t(A.id)}" data-del-exam-title="${t(A.title)}">🗑</button>`:""}
                        </div>
                      </div>
                      <h3 style="margin:10px 0 6px">${t(A.title)}</h3>
                      ${b&&A.group_id?`<div class="small muted" style="margin:0 0 6px">👥 ${t(c.find(ne=>ne.id===A.group_id)?.name||"Учебная группа")}${A.student_ids&&A.student_ids.length>0?` · лично для ${A.student_ids.length} уч.`:" · вся группа"}</div>`:""}
                      <p class="small muted" style="margin:0 0 12px">
                        ${t(a("ex_card_meta").replace("{q}",String(Z)).replace("{m}",String(A.time_limit_min)).replace("{p}",String(A.pass_pct)))}
                      </p>
                      ${!se.unlocked&&se.reason?`<div class="gate-lock-note" style="margin:0 0 12px">${me} <span>${t(se.reason)}</span></div>`:""}
                    </div>
                    <button
                      type="button"
                      class="btn ${se.unlocked?H?"outline":"":"outline"} sm"
                      data-start-exam="${t(A.id)}"
                      ${se.unlocked?"":"disabled"}
                    >
                      ${t(se.unlocked?W.length>0||H?a("ex_card_retake_btn"):a("ex_card_start_btn"):a("ex_card_locked_btn"))}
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
                    ${n.map(A=>{const W=d.find(Z=>Z.id===A.exam_id),V=A.recommended_level_id?r.find(Z=>Z.id===A.recommended_level_id):void 0,H=A.finished_at?new Date(A.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${t(W?.title||a("ex_default_name"))}</b></td>
                            <td>#${A.attempt_no}</td>
                            <td><b>${A.score_pct??0}%</b></td>
                            <td>
                              ${W?.scope==="placement"?`<span class="badge ok">${t(a("ex_rec_badge"))}: ${t(V?.code||`L${f}`)}</span>`:A.passed?`<span class="badge ok">${t(a("ex_status_passed"))}</span>`:`<span class="badge danger-badge">${t(a("ex_status_failed"))}</span>`}
                            </td>
                            <td class="small muted">${t(H)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:`<p class="small muted" style="margin:0">${t(a("auth_desc_signin"))}</p>`}
          </section>
        `,e.querySelectorAll("[data-ex-filter]").forEach(A=>{A.addEventListener("click",()=>{this.scopeFilter=A.dataset.exFilter||"all",h()})}),e.querySelectorAll("[data-start-exam]").forEach(A=>{A.addEventListener("click",()=>{const W=d.find(V=>V.id===A.dataset.startExam);W&&m(W)})});const N=e.querySelector("#ex-create-level"),C=e.querySelector("#ex-create-module"),w=e.querySelector("#ex-create-chapter"),L=e.querySelector("#ex-create-qcount"),E=e.querySelector("#ex-pool-hint"),B=async()=>{if(!E||!L)return;const A=Number(N?.value||0)||null,W=Number(C?.value||0)||null,V=Number(w?.value||0)||null;E.textContent="Подсчёт доступных вопросов…";try{const H=await bn(A,W,V),Z=Math.max(3,Math.min(100,H));L.max=String(Z),H>0&&Number(L.value)>Z&&(L.value=String(Z)),H===0?E.innerHTML='<span style="color:var(--danger)">В выбранной области пока нет опубликованных вопросов.</span>':H>=100?E.innerHTML=`Доступно вопросов: <b style="color:var(--ok)">${H}</b> (можно задать до 100)`:E.innerHTML=`Доступно вопросов: <b style="color:var(--brand)">${H}</b> (максимум здесь: ${H})`}catch{E.textContent="Можно задать от 3 до 100 вопросов."}};b&&B(),N?.addEventListener("change",()=>{const A=Number(N.value)||null;C&&(C.innerHTML=M(A)),w&&(w.innerHTML=T(A,null)),B()}),C?.addEventListener("change",()=>{const A=Number(N?.value||0)||null,W=Number(C.value)||null;w&&(w.innerHTML=T(A,W)),B()}),w?.addEventListener("change",()=>{B()});const Y=e.querySelector("#ex-create-group"),oe=e.querySelector("#ex-create-students-wrap"),X=e.querySelector("#ex-create-students-list"),z=e.querySelector("#ex-students-summary"),F=new Set,G=()=>{z&&(F.size===0?(z.textContent="Вся группа (или отметьте конкретных 1, 2, 3… учеников)",z.style.color="var(--ink)"):(z.textContent=`✓ Назначено лично выбранным ученикам: ${F.size} чел.`,z.style.color="var(--brand)"))};Y?.addEventListener("change",async()=>{const A=Y.value;if(F.clear(),G(),!A){oe&&(oe.style.display="none"),X&&(X.innerHTML="");return}oe&&(oe.style.display=""),X&&(X.innerHTML='<span class="small muted">Загрузка списка учеников…</span>');try{const W=await Ht(A);if(!X)return;if(!W.length){X.innerHTML='<span class="small muted">В этой группе пока нет учеников.</span>';return}X.innerHTML=W.map(V=>`
                  <label class="row small" style="gap:8px;cursor:pointer">
                    <input type="checkbox" class="ex-student-cb" value="${t(V.student_id)}" style="width:16px;height:16px;accent-color:var(--brand)" />
                    <span><b>${t(V.full_name||"Ученик")}</b> <span class="muted">(${t(V.level_title||"L0")})</span></span>
                  </label>
                `).join(""),X.querySelectorAll(".ex-student-cb").forEach(V=>{V.addEventListener("change",()=>{V.checked?F.add(V.value):F.delete(V.value),G()})})}catch(W){X&&(X.innerHTML=`<span class="small" style="color:var(--danger)">Не удалось загрузить учеников: ${t(W.message)}</span>`)}}),e.querySelector("#ex-students-clear")?.addEventListener("click",()=>{F.clear(),X?.querySelectorAll(".ex-student-cb").forEach(A=>{A.checked=!1}),G()}),e.querySelector("#ex-students-all")?.addEventListener("click",()=>{X?.querySelectorAll(".ex-student-cb").forEach(A=>{A.checked=!0,F.add(A.value)}),G()}),e.querySelectorAll("[data-del-exam]").forEach(A=>{A.addEventListener("click",async()=>{const W=A.dataset.delExam||"",V=A.dataset.delExamTitle||"экзамен";if(W&&window.confirm(`Удалить авторский экзамен «${V}»?`))try{await vn(W),this.flash=`Экзамен «${V}» удалён.`,await u()}catch(H){this.flash=`Ошибка удаления экзамена: ${H.message}`,h()}})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async A=>{A.preventDefault();const W=new FormData(A.currentTarget);try{const V=W.get("chapter_id")?Number(W.get("chapter_id")):null;let H=W.get("module_id")?Number(W.get("module_id")):null,Z=W.get("level_id")?Number(W.get("level_id")):null;if(V&&s.overview){const fe=s.overview.chapters.find(ve=>ve.id===V);fe&&(H=fe.module_id)}if(H&&!Z&&s.overview){const fe=s.overview.modules.find(ve=>ve.id===H);fe&&(Z=fe.level_id)}const se=String(W.get("title")||"").trim(),ne=String(W.get("group_id")||"").trim()||null,D=ne&&F.size>0?[...F]:null,xe=W.get("notify_students")!==null;if(await gn({scope:String(W.get("scope")||"group_custom"),title:se,level_id:Z,module_id:H,chapter_id:V,group_id:ne,student_ids:D,question_count:Number(W.get("question_count")||10),time_limit_min:Number(W.get("time_limit_min")||15),pass_pct:Number(W.get("pass_pct")||80),status:"published",created_by:s.studentId}),ne&&xe)try{if(D&&D.length>0)for(const fe of D)await Wt({title:`Назначен экзамен: ${se}`,body:`Преподаватель назначил вам экзамен «${se}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"student",audienceRef:fe});else await Wt({title:`Новый экзамен: ${se}`,body:`Преподаватель открыл экзамен «${se}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"group",audienceRef:ne})}catch{}this.flash=D&&D.length>0?`✓ Экзамен назначен лично выбранным ученикам (${D.length} чел.)!`:ne?"✓ Экзамен опубликован для выбранной группы!":"✓ Новый экзамен создан и опубликован!",await u()}catch(V){this.flash=`Ошибка создания экзамена: ${V.message}`,h()}})};if(s.autoStartPlacement){s.onClearAutoStartPlacement?.();const p=d.find(f=>f.scope==="placement"&&f.status==="published");if(p){await m(p);return}}h()}catch(d){e.innerHTML=`<div class="card"><p style="color:var(--danger)">${t(a("ex_load_err"))}: ${t(d.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const Ns={ru:{title:"Рейтинг группы",week:"Неделя",today:"Сегодня",all:"Всё время",words:"выучено слов",you:"Вы",showAll:"Показать всю группу",showTop:"Свернуть до Топ-5",weekNote:"Очки с понедельника. Каждую неделю рейтинг начинается заново.",todayNote:"Очки, набранные учениками группы за сегодняшний день.",allNote:"Общий рейтинг группы за всё время обучения.",empty:"В группе пока нет участников.",loading:"Загрузка рейтинга…"},tt:{title:"Төркем рейтингы",week:"Атна",today:"Бүген",all:"Бөтен вакыт",words:"өйрәнелгән сүз",you:"Сез",showAll:"Бөтен төркемне күрсәтү",showTop:"Топ-5 кә калдыру",weekNote:"Очколар дүшәмбедән санала. Һәр атна саен рейтинг яңадан башлана.",todayNote:"Төркем укучылары бүген җыйган очколар.",allNote:"Бөтен уку дәверендәге гомуми төркем рейтингы.",empty:"Төркемдә әлегә катнашучылар юк.",loading:"Рейтинг йөкләнә…"},uz:{title:"Guruh reytingi",week:"Hafta",today:"Bugun",all:"Barcha vaqt",words:"oʻrganilgan soʻz",you:"Siz",showAll:"Butun guruhni koʻrsatish",showTop:"Top-5 ga yigʻish",weekNote:"Ballar dushanbadan hisoblanadi. Har hafta reyting qaytadan boshlanadi.",todayNote:"Guruh oʻquvchilari bugun toʻplagan ballar.",allNote:"Barcha oʻqish davridagi umumiy guruh reytingi.",empty:"Guruhda hozircha ishtirokchilar yoʻq.",loading:"Reyting yuklanmoqda…"},"uz-Cyrl":{title:"Гуруҳ рейтинги",week:"Ҳафта",today:"Бугун",all:"Барча вақт",words:"ўрганилган сўз",you:"Сиз",showAll:"Бутун гуруҳни кўрсатиш",showTop:"Топ-5 га йиғиш",weekNote:"Баллар душанбадан ҳисобланади. Ҳар ҳафта рейтинг қайтадан бошланади.",todayNote:"Гуруҳ ўқувчилари бугун тўплаган баллар.",allNote:"Барча ўқиш давридаги умумий гуруҳ рейтинги.",empty:"Гуруҳда ҳозирча иштирокчилар йўқ.",loading:"Рейтинг юкланмоқда…"},tg:{title:"Рейтинги гурӯҳ",week:"Ҳафта",today:"Имрӯз",all:"Ҳама вақт",words:"калимаи омӯхташуда",you:"Шумо",showAll:"Нишон додани тамоми гурӯҳ",showTop:"Ҷамъ кардан то Топ-5",weekNote:"Имтиёзҳо аз рӯзи душанбе ҳисоб мешаванд. Ҳар ҳафта рейтинг аз нав оғоз мешавад.",todayNote:"Имтиёзҳое, ки шогирдони гурӯҳ имрӯз ба даст овардаанд.",allNote:"Рейтинги умумии гурӯҳ барои тамоми давраи омӯзиш.",empty:"Дар гурӯҳ ҳанӯз иштирокчиён нестанд.",loading:"Боркунии рейтинг…"}};function wn(i){return i===1?"🥇":i===2?"🥈":i===3?"🥉":String(i)}async function $n(i,e){if(!e){i.innerHTML="";return}const{data:s,error:a}=await x.from("group_members").select("group_id, groups(id, name, archived_at)").eq("student_id",e);if(a||!s?.length){i.innerHTML="";return}const d=[];for(const p of s)p.groups&&!p.groups.archived_at&&d.push({id:p.groups.id,name:p.groups.name});if(!d.length){i.innerHTML="";return}let n=d[0].id,r="week",o=!1,c=[],u=!0;const m=async()=>{u=!0,h();const{data:p,error:f}=await x.rpc("get_group_leaderboard",{p_group_id:n,p_period:r});u=!1,c=!f&&Array.isArray(p)?p:[],h()},l=(p,f,v)=>{const _=v?"border-color:var(--gold);background:rgba(228,173,59,.14)":"border-color:var(--border);background:var(--bg)",b=p.is_me?`${p.full_name} (${f.you})`:p.full_name;return`
      <div class="row" style="justify-content:space-between;padding:10px 14px;border-radius:14px;border:1px solid;${_}">
        <div class="row" style="gap:12px;min-width:0">
          <div style="min-width:26px;text-align:center;font-weight:800;font-size:${p.rank<=3?"18px":"15px"}">
            ${wn(p.rank)}
          </div>
          <div style="min-width:0">
            <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t(b)}</div>
            <div class="small muted">${t(f.words)}: ${p.words_learned}</div>
          </div>
        </div>
        <div style="font-weight:800;font-size:17px;color:${v?"var(--gold)":"var(--brand)"};flex-shrink:0">
          ${p.xp}
        </div>
      </div>
    `},h=()=>{const p=Ns[O.prefs.lang]||Ns.ru,f=d.find(k=>k.id===n)??d[0],v=o?c:c.slice(0,5),_=c.find(k=>k.is_me),b=!o&&_&&!v.some(k=>k.is_me),S=r==="week"?p.weekNote:r==="today"?p.todayNote:p.allNote;i.innerHTML=`
      <section class="card" style="margin-top:16px;margin-bottom:16px">
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <h3 style="margin:0;font-size:19px">🏆 ${t(p.title)} «${t(f.name)}»</h3>
          ${d.length>1?`<select id="lb-group-select" class="admin-select" style="width:auto;padding:4px 10px;font-size:13px">
                   ${d.map(k=>`<option value="${k.id}" ${k.id===n?"selected":""}>${t(k.name)}</option>`).join("")}
                 </select>`:""}
        </div>

        <div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap">
          <button type="button" class="seg-btn ${r==="week"?"active":""}" data-lb-period="week">${t(p.week)}</button>
          <button type="button" class="seg-btn ${r==="today"?"active":""}" data-lb-period="today">${t(p.today)}</button>
          <button type="button" class="seg-btn ${r==="all"?"active":""}" data-lb-period="all">${t(p.all)}</button>
        </div>

        ${u?`<p class="small muted" style="margin:0">${t(p.loading)}</p>`:c.length===0?`<p class="small muted" style="margin:0">${t(p.empty)}</p>`:`
          <div class="list-stack" style="gap:8px">
            ${v.map(k=>l(k,p,k.is_me)).join("")}
            ${b&&_?`<div style="margin-top:4px">${l(_,p,!0)}</div>`:""}
          </div>
          ${c.length>5?`<button type="button" class="btn outline sm" id="lb-toggle-all" style="margin-top:10px;width:100%">
                   ${t(o?p.showTop:`${p.showAll} (${c.length})`)}
                 </button>`:""}
          <p class="small muted" style="margin:10px 0 0">${t(S)}</p>
        `}
      </section>
    `,i.querySelector("#lb-group-select")?.addEventListener("change",k=>{n=k.target.value||d[0].id,o=!1,m()}),i.querySelectorAll("[data-lb-period]").forEach(k=>{k.addEventListener("click",()=>{const y=k.dataset.lbPeriod||"week";y!==r&&(r=y,m())})}),i.querySelector("#lb-toggle-all")?.addEventListener("click",()=>{o=!o,h()})};await m()}const ga="ar_last_lesson_id",xn="ar_placement_done";function kn(i){try{localStorage.setItem(ga,String(i))}catch{}}function Sn(){try{const i=localStorage.getItem(ga),e=i?Number(i):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function Ln(i,e){const s=e.overview,a=s?.levels??[],d=s?.modules??[],n=s?.chapters??[],r=(s?.lessons??[]).filter(P=>P.status==="published"),o=new Set(r.map(P=>P.id)),c=e.profile,u=Jt(),m=new Set,l=new Set;for(const[P,U]of Object.entries(u)){const Q=Number(P);o.has(Q)&&(U.best_score>=he&&m.add(Q),U.golden&&l.add(Q))}let h=0,p=0,f=!1;if(e.userId){const P=Zt(c?.tz||"Europe/Moscow"),U=`home_stats:${e.userId}`,Q=ae=>{if(ae){for(const le of ae.completedIds)o.has(le)&&m.add(le);for(const le of ae.goldenIds)o.has(le)&&l.add(le);h=ae.learnedWords,p=ae.passedExams,f=ae.dayIso===P?ae.normDoneToday:!1}};if(!ie())Q(await we(U));else try{const[ae,le,be,$e]=await Promise.all([x.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),x.from("word_progress").select("stage, known").eq("student_id",e.userId),x.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),x.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",P).maybeSingle()]);for(const ue of ae.data??[])o.has(ue.lesson_id)&&((ue.best_score>=he||ue.completed_at)&&m.add(ue.lesson_id),ue.golden&&l.add(ue.lesson_id));h=(le.data??[]).filter(ue=>tt(ue)).length,p=(be.data??[]).filter(ue=>ue.passed&&ue.exams?.scope!=="placement").length,f=!!$e.data?.completed_at,it(U,{completedIds:[...m],goldenIds:[...l],learnedWords:h,passedExams:p,normDoneToday:f,dayIso:P})}catch{Q(await we(U))}}const v=e.progression??null,_=P=>!v||v.unlockedLessonIds.has(P),b=c?.current_level_id?a.find(P=>P.id===c.current_level_id):void 0,S=Sn(),k=S&&_(S)?r.find(P=>P.id===S):void 0,y=(()=>{if(!k)return;const P=n.find(Q=>Q.id===k.chapter_id),U=P?d.find(Q=>Q.id===P.module_id):void 0;return U?a.find(Q=>Q.id===U.level_id):void 0})(),$=a.find(P=>d.some(U=>U.level_id===P.id)&&(!v||v.unlockedLevelIds.has(P.id))),R=a.find(P=>d.some(U=>U.level_id===P.id)),M=(b&&(!v||v.unlockedLevelIds.has(b.id))?b:void 0)??y??$??R??a[0]??null,T=M?d.filter(P=>P.level_id===M.id):[],I=T.flatMap(P=>n.filter(U=>U.module_id===P.id).flatMap(U=>r.filter(Q=>Q.chapter_id===U.id))),j=I.filter(P=>m.has(P.id)).length,N=Math.max(1,I.length),C=I.length>0?Math.min(100,Math.round(j/N*100)):0,w=I.filter(P=>_(P.id)),L=r.filter(P=>_(P.id));let E;if(k&&!m.has(k.id))E=k;else if(k&&m.has(k.id)){const P=w.findIndex(U=>U.id===k.id);P>=0&&(E=w.slice(P+1).find(U=>!m.has(U.id))||w.find(U=>!m.has(U.id)))}E||(E=w.find(P=>!m.has(P.id))||L.find(P=>!m.has(P.id))||k||w[w.length-1]||L[0]||r[0]);const B=(()=>{const P=I.length>0?I:r,U=P.filter(le=>_(le.id)&&!m.has(le.id)),Q=P.find(le=>!_(le.id)),ae=[...U.slice(0,3)];return Q&&ae.length<3&&ae.push(Q),ae.length>0?ae:w.slice(0,3)})(),Y=(()=>{try{return localStorage.getItem(xn)==="1"}catch{return!1}})(),oe=!c?.placement_completed_at&&!Y&&c?.study_mode!=="group"&&m.size===0;let X="Следующий шаг",z=E?E.title:"Выберите модуль для старта",F="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",G="Продолжить урок →",A=()=>{E?e.onOpenLesson(E):e.onOpenStudyAll()};const W=T.flatMap(P=>n.filter(U=>U.module_id===P.id)),V=v?W.find(P=>{const U=v.chapters.get(P.id);return!!(U&&U.unlocked&&!U.completed)}):void 0,H=V?v?.chapters.get(V.id):void 0,Z=v?T.find(P=>{const U=v.modules.get(P.id);return!!(U&&U.unlocked&&U.chaptersOk&&!U.completed)}):void 0,se=Z?v?.modules.get(Z.id):void 0,ne=O.prefs.lang,D=P=>q(ne,P);oe&&m.size===0?(X=D("home_rec_start_badge"),z=D("home_rec_start_title"),F=D("home_rec_start_desc"),G=D("home_rec_start_cta"),A=e.onOpenPlacement):se?.moduleExamId&&e.onOpenExamId?(X="Рубеж модуля",z=se.moduleExamTitle||"Сдайте итоговый экзамен модуля",F="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",G="Сдать экзамен модуля →",A=()=>e.onOpenExamId?.(se.moduleExamId)):V&&H&&H.lessonsOk&&!H.wordsOk?(X="Рубеж главы · Слова",z=`Закрепите 70% слов: ${V.title}`,F=`Все уроки главы сданы! В Практике освоено ${H.wordsPracticed} из ${H.wordsTotal} слов (нужно минимум ${H.wordsRequired}).`,G="Закрепить слова главы →",A=()=>{if(e.onPracticeChapterWords){const P=H.unpracticedWordIds.length>0?H.unpracticedWordIds:H.wordIds;e.onPracticeChapterWords(V.title,P,H.wordIds)}else e.onOpenDailyNorm()}):H&&H.examReady&&!H.examPassed&&H.chapterExamId?(X="Рубеж главы · Экзамен",z=H.chapterExamTitle||"Сдайте экзамен главы",F="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",G="Сдать экзамен главы →",A=()=>{e.onOpenExamId?e.onOpenExamId(H.chapterExamId):e.onOpenExams()}):e.userId&&!f?(X=D("home_rec_daily_badge"),z=c?.daily_goal?D("home_rec_daily_title").replace("{n}",String(c.daily_goal)):D("home_rec_daily_setup"),F=D("home_rec_daily_desc"),G=D("home_rec_daily_cta"),A=e.onOpenDailyNorm):I.length>0&&j>=I.length&&(X="Аттестация уровня",z="Все уроки текущего уровня пройдены",F="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",G="Открыть экзамены →",A=e.onOpenExams);const xe=[{label:D("home_lessons_passed"),value:`${m.size} ${l.size>0?`(${D("study_golden")}: ${l.size})`:""}`.trim(),accent:m.size>0},{label:D("home_words_and_exams"),value:`${h} ${D("home_unit_words")} · ${p} ${D("home_unit_exams")}`,accent:h>0||p>0},{label:D("home_streak_and_xp"),value:`${c?.streak??0} ${D("home_unit_days")} · ${c?.xp??0} XP`,accent:(c?.streak??0)>0||(c?.xp??0)>0}],fe=c?.role==="teacher"||c?.role==="admin",ve=c?.role==="admin";X==="Следующий шаг"&&(X=D("home_next_step")),G==="Продолжить урок →"&&(G=D("home_continue_lesson"));const ze=(e.profile?.full_name||"").trim().split(/\s+/)[0]||"",Oe=`${D("home_hero_title")}${ze?`, ${ze}`:""}!`;i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${t(D("home_badge"))}</span>
          ${M?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   ${t(D("home_cur_level"))}: ${t(M.code)} · ${t(M.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>${t(Oe)}</h1>
        <p class="hero-sub">
          ${t(D("home_hero_sub"))}
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>${t(D("home_progress_level"))} (${t(M?.code||"L1")})</span>
            <b>${j} / ${I.length} · ${C}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${C}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${E?`<button type="button" class="btn gold" id="home-btn-continue" title="${t(E.title)}">
                   ${t(D("home_continue"))}
                 </button>`:`<button type="button" class="btn gold" id="home-btn-study">${t(D("home_goto_study"))}</button>`}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">${t(D("home_daily_norm"))}</button>
          ${oe?`<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">${t(D("home_placement"))}</button>`:""}
        </div>
        ${E?`<div class="small" style="margin-top:10px;opacity:0.88">
                 ${t(D("home_cur_lesson"))}: <b>${t(E.title)}</b>
               </div>`:""}
      </div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${f?"ok":""}">${t(D(f?"home_daily_norm_done":"home_daily_norm"))}</span>
          <span class="small muted">${c?.daily_goal?`${c.daily_goal} ${t(D("home_unit_words_day"))}`:""}</span>
        </div>
        <h3 style="margin:10px 0 4px">${t(D(f?"home_great_streak":"home_words_of_day"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${t(D("prac_sub"))}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">${t(D("home_open_words_practice"))}</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${t(X)}</span>
        <h3 style="margin:10px 0 4px">${t(z)}</h3>
        <p class="small muted" style="margin:0 0 12px">${t(F)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${t(G)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">${t(D("home_achievements"))}</span>
        <div class="home-ach-list">
          ${xe.map(P=>`
            <div class="home-ach-row">
              <span class="small muted">${t(P.label)}</span>
              <b class="small ${P.accent?"text-brand":""}">${t(P.value)}</b>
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
            <b>${t(D(ve?"home_staff_admin":"home_staff_teacher"))}</b>
            <div class="small muted">${t(D(ve?"home_staff_desc_admin":"home_staff_desc_teacher"))}</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">${t(D("home_btn_teacher"))}</button>
            ${ve?`<button type="button" class="btn sm" id="home-open-admin">${t(D("home_btn_admin"))}</button>`:""}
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
            <span class="ar" style="font-size:20px;color:var(--brand)">${sa(M.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${t(M.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">${t(D("home_all_levels"))}</button>
      </div>

      <div class="modules-grid">
        ${T.map(P=>{const U=v?.modules.get(P.id),Q=!U||U.unlocked,ae=n.filter(ye=>ye.module_id===P.id),le=ae.flatMap(ye=>r.filter(Ue=>Ue.chapter_id===ye.id)),be=le.filter(ye=>m.has(ye.id)).length,$e=le.length>0?Math.round(be/le.length*100):0;return`
              <button
                type="button"
                class="card module-card ${Q?"":"is-locked"}"
                data-home-module="${P.id}"
                ${Q?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${ae.length} ${t(D("home_unit_ch"))} · ${le.length} ${t(D("home_unit_les"))}</span>
                  ${Q?U?.completed?`<span class="badge ok">${Kt} <span>${t(D("home_completed"))}</span></span>`:`<span class="badge ${be>0?"ok":""}">${$e}%</span>`:`<span class="badge lock-badge">${me} <span>${t(D("home_in_order"))}</span></span>`}
                </div>
                <div class="module-card-title">${t(P.title)}</div>
                ${P.title_ar?`<div class="ar module-card-ar">${t(P.title_ar)}</div>`:""}
                ${P.description?`<p class="small muted module-card-desc">${t(P.description)}</p>`:""}
                <div class="module-card-footer">
                  ${!Q&&U?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${me} <span>${t(U.lockReason)}</span></div>`:""}
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${$e}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">${t(D("home_passed_of"))}: <b>${be}</b> / ${le.length}</span>
                    <span class="module-card-cta">${t(D(Q?"home_open_module":"home_locked"))}</span>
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
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">${t(D("home_upcoming_title"))}</h2>
          <p class="small muted" style="margin:2px 0 0">${t(D("home_upcoming_sub"))}</p>
        </div>
      </div>
      <div class="list-stack">
        ${B.map(P=>{const U=v?.lessons.get(P.id),Q=!U||U.unlocked,ae=P.lesson_type==="alphabet"?"Письменность":P.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
              <button
                type="button"
                class="lesson-row-btn ${Q?"":"is-locked"}"
                data-home-lesson="${P.id}"
                ${Q?"":"disabled"}
              >
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${ae}</span>
                    <span class="small muted">~${P.estimated_min} мин</span>
                    ${m.has(P.id)?'<span class="badge ok">Пройден</span>':Q?"":`<span class="badge lock-badge">${me} <span>Следующий по очереди</span></span>`}
                  </div>
                  <div class="lesson-row-title">${t(P.title)}</div>
                  ${P.title_ar?`<div class="ar small muted lesson-row-ar">${t(P.title_ar)}</div>`:""}
                  ${!Q&&U?.lockReason?`<div class="small muted" style="margin-top:3px">${t(U.lockReason)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">${Q?"→":me}</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,i.querySelector("#home-btn-continue")?.addEventListener("click",()=>{E&&e.onOpenLesson(E)}),i.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),i.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#widget-rec-action")?.addEventListener("click",A),i.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.());const nt=i.querySelector("#home-group-leaderboard-slot");nt&&e.userId&&ie()&&$n(nt,e.userId),i.querySelectorAll("[data-home-module]").forEach(P=>{P.addEventListener("click",()=>{const U=Number(P.dataset.homeModule);v&&v.modules.get(U)?.unlocked===!1||M&&U&&e.onOpenModuleInStudy(M.id,U)})}),i.querySelectorAll("[data-home-lesson]").forEach(P=>{P.addEventListener("click",()=>{const U=Number(P.dataset.homeLesson);if(v&&v.lessons.get(U)?.unlocked===!1)return;const Q=r.find(ae=>ae.id===U);Q&&e.onOpenLesson(Q)})})}const Ye="https://live.darulmaarif.ru";async function En(){const{data:i}=await x.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=i?.value?.trim();return e?e.replace(/\/+$/,""):Ye}async function qn(i){const{data:e,error:s}=await x.rpc("set_live_server_url",{p_url:i});if(s)throw s;return String(e||Ye)}async function An(){const{data:i,error:e}=await x.rpc("live_whoami");if(e)throw e;return i??null}async function Qt(){const{data:i,error:e}=await x.rpc("live_audience_get");if(e)throw e;const s=i??{};return{male:s.male??{mode:"all",students:[]},female:s.female??{mode:"all",students:[]}}}async function In(i,e,s){const{error:a}=await x.rpc("live_audience_set",{p_section:i,p_mode:e,p_ids:e==="selected"?s:[]});if(a)throw a}async function Tn(i){const{data:e,error:s}=await x.rpc("live_notify",{p_title:i.title,p_body:i.body,p_section:i.section});if(s)throw s;const d=(Array.isArray(e)?e:[]).reduce((n,r)=>n+Number(r.count??0),0);return(async()=>{try{const n=await Qt(),r=u=>u.students.filter(m=>u.mode==="all"||m.on).map(m=>m.id),o=new Set;(i.section==="male"||i.section===null)&&r(n.male).forEach(u=>o.add(u)),(i.section==="female"||i.section===null)&&r(n.female).forEach(u=>o.add(u));const c=[...o];c.length>0&&await x.functions.invoke("send-push",{body:{student_ids:c,title:i.title,body:i.body,data:{target:"live"}}})}catch{}})(),d}function Mn(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class Cn{liveFrame=null;liveOrigin=Ye;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,s=!1){if(!(e===this.keepAwakeActive&&!s)){this.keepAwakeActive=e;try{const a=window.Capacitor?.Plugins?.KeepAwake;a&&(e?await a.keepAwake():await a.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const a=this.wakeLock;this.wakeLock=null,await a.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await x.auth.getSession(),s=e.session?.access_token;s&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:s},this.liveOrigin)}catch{}}async mount(e,s){if(this.unmount(),!s.userId||!s.profile){e.innerHTML=`
        <section class="card" style="max-width:580px;margin:0 auto;text-align:center">
          <div style="font-size:38px;margin-bottom:6px">📹</div>
          <h2 style="margin:0 0 8px">Онлайн-уроки и Видеокласс</h2>
          <p class="small muted" style="margin:0 0 16px">
            Войдите в свой аккаунт Arabic Room, чтобы подключаться к живым онлайн-урокам с преподавателем.
          </p>
          <button type="button" class="btn" id="live-signin-btn">Войти в аккаунт</button>
        </section>
      `,e.querySelector("#live-signin-btn")?.addEventListener("click",s.onRequireSignIn);return}if(!ie()){e.innerHTML=`
        <section class="card" style="max-width:560px;margin:0 auto;text-align:center;padding:28px 20px">
          <div style="font-size:38px;margin-bottom:8px">📡</div>
          <h2 style="margin:0 0 8px">Нет подключения к интернету</h2>
          <p class="small muted" style="margin:0 0 16px;line-height:1.5">
            Прямой эфир (Видеокласс) работает только при наличии интернета. Подключитесь к сети и обновите страницу.
          </p>
          <button type="button" class="btn" id="live-offline-retry">Повторить</button>
        </section>
      `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,s)});return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const a=s.profile.role==="admin",d=a||s.profile.role==="teacher";let n=Ye,r=null;try{[n,r]=await Promise.all([En(),An()])}catch(p){const f=String(p?.message||"").toLowerCase(),v=!ie()||f.includes("load failed")||f.includes("failed to fetch");e.innerHTML=v?`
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
            <p class="small muted" style="margin:0">${t(p.message)}</p>
          </div>
        `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,s)});return}if(!d){const p=r?.classes??[];if(p.length===0){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">👨‍🏫</div>
            <h2 style="margin:0 0 8px">Прямой эфир доступен участникам учебных групп</h2>
            <p class="small muted" style="margin:0 0 16px">
              Чтобы заходить на живые онлайн-трансляции уроков, введите 6-значный код приглашения вашей мужской или женской группы в Личном кабинете.
            </p>
            <button type="button" class="btn gold" id="live-join-grp-btn">Ввести код группы в Личном кабинете →</button>
          </section>
        `,e.querySelector("#live-join-grp-btn")?.addEventListener("click",s.onOpenJoinGroup);return}if(!p.some(v=>v.live)){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px">Эфир сейчас закрыт или идёт для отдельной подгруппы</h2>
            <p class="small muted" style="margin:0">
              Преподаватель включил выборочный доступ к текущему эфиру. Когда начнётся урок для вашей группы, вам придёт уведомление в колокольчик 🔔.
            </p>
          </section>
        `;return}}try{this.liveOrigin=new URL(n).origin}catch{this.liveOrigin=Ye}const o=Mn()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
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
    `;const c=e.querySelector("#live-iframe-host");if(c){const p=document.createElement("iframe");p.title=d?"Видеокласс":"Прямой эфир",p.allow=o,p.src=`${n}/`,c.appendChild(p),this.liveFrame=p,p.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=p=>{if(p.origin!==this.liveOrigin||!this.liveFrame||p.source!==this.liveFrame.contentWindow||!p.data)return;const f=p.data.type;f==="vk-ready"?this.sendVkAuthToken():f==="vk-need-auth"&&x.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:u}=x.auth.onAuthStateChange(p=>{(p==="TOKEN_REFRESHED"||p==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>u.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",s.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${n}/`)});const m=e.querySelector("#live-stage-wrap"),l=e.querySelector("#live-exit-fs"),h=p=>{this.fullscreenMode=p,m?.classList.toggle("fullscreen",p),document.body.classList.toggle("live-fullscreen-on",p),l&&(l.hidden=!p)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{h(!this.fullscreenMode)}),l?.addEventListener("click",()=>h(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async p=>{p.preventDefault();const f=new FormData(p.target),v=String(f.get("url")||"").trim();if(v)try{const _=await qn(v);this.flash=`✓ Адрес видеосервера обновлён: ${_}`,await this.mount(e,s)}catch(_){this.flash=`Ошибка сохранения адреса: ${_.message}`,await this.mount(e,s)}})}}const ss="ar_listening_comp_progress_v1";function He(){try{const i=localStorage.getItem(ss);if(!i)return{};const e=JSON.parse(i);return e&&typeof e=="object"?e:{}}catch{return{}}}function zs(i,e,s,a){if(!(!i||s<=0))try{const d=He(),n=d[i];d[i]={bestCorrect:Math.max(n?.bestCorrect??0,e),total:s,xpAwarded:!!(n?.xpAwarded||a),updatedAt:new Date().toISOString()},localStorage.setItem(ss,JSON.stringify(d))}catch{}}async function va(i){if(i)try{const{data:e,error:s}=await x.from("listening_progress").select("code, best_correct, total, xp_awarded, updated_at").eq("student_id",i);if(s||!e)return;const a=He();for(const d of e){const n=a[d.code];a[d.code]={bestCorrect:Math.max(n?.bestCorrect??0,Number(d.best_correct||0)),total:Number(d.total||4),xpAwarded:!!(n?.xpAwarded||d.xp_awarded),updatedAt:d.updated_at||n?.updatedAt||new Date().toISOString()}}localStorage.setItem(ss,JSON.stringify(a))}catch{}}function as(i){const e=i.payload;if(!e||!Array.isArray(e.questions)||!Array.isArray(e.transcript))return null;const s=String(e.audio_url||i.audio_url||"").trim();return s?{code:String(e.code||`ex_${i.id}`),title_ar:String(e.title_ar||i.prompt_ar||""),title_ru:String(e.title_ru||i.prompt_ru||""),title_i18n:e.title_i18n??void 0,mode:e.mode==="monolog"?"monolog":"dialog",audio_url:s,transcript:e.transcript,questions:e.questions}:null}function ba(i,e){return i.title_i18n?.[e]||i.title_ru||i.title_ar}function Rn(i,e){return i.tr_i18n?.[e]||i.ru||""}function Nn(i,e){if(i.length<2)return{options:[...i],correctIdx:e};const s=i.map((a,d)=>({text:a,origIdx:d}));for(let a=0;a<8;a++){const d=[...s];for(let n=d.length-1;n>0;n--){const r=Math.floor(Math.random()*(n+1));[d[n],d[r]]=[d[r],d[n]]}if(d.some((n,r)=>n.origIdx!==r)||a===7)return{options:d.map(n=>n.text),correctIdx:d.findIndex(n=>n.origIdx===e)}}return{options:[...i],correctIdx:e}}function ot(i){if(!Number.isFinite(i)||i<0)return"0:00";const e=Math.floor(i),s=Math.floor(e/60),a=e%60;return`${s}:${a<10?"0":""}${a}`}let Ce=null;function Ee(){if(Ce){try{Ce.pause(),Ce.currentTime=0}catch{}Ce=null}}class ya{audio=null;speed=1;answers=new Map;checked=!1;awardedXpNow=0;prepared=[];unmount(){if(this.audio){try{this.audio.pause()}catch{}Ce===this.audio&&(Ce=null),this.audio=null}}mount(e,s){Ee(),this.unmount();const a=as(s.exercise);if(!a){e.innerHTML='<div class="card"><p class="muted" style="margin:0">Аудирование недоступно.</p></div>';return}const d=()=>{this.answers=new Map,this.checked=!1,this.awardedXpNow=0,this.prepared=a.questions.map(c=>{if(c.kind==="tf")return{id:c.id,kind:"tf",prompt_ar:c.prompt_ar,options:[...c.options_ar],correctIdx:c.correct_index};const u=Nn(c.options_ar,c.correct_index);return{id:c.id,kind:"mcq",prompt_ar:c.prompt_ar,options:u.options,correctIdx:u.correctIdx}})};d();const n=new Audio(a.audio_url);n.preload="metadata",this.audio=n,Ce=n;const r=()=>{if(!e.isConnected){this.unmount();return}const c=e.querySelector("#lc-play"),u=e.querySelector("#lc-seek"),m=e.querySelector("#lc-time"),l=!n.paused&&!n.ended,h=O.prefs.lang;c&&(c.innerHTML=l?`${vt} <span>${t(q(h,"lc_pause"))}</span>`:`${bt} <span>${t(q(h,"lc_play"))}</span>`,c.classList.toggle("gold",l));const p=Number.isFinite(n.duration)&&n.duration>0?n.duration:0,f=Number.isFinite(n.currentTime)?n.currentTime:0;u&&(u.max=String(p>0?Math.round(p*10):100),u.value=String(p>0?Math.round(f*10):0)),m&&(m.textContent=`${ot(f)} / ${ot(p)}`)};n.addEventListener("play",()=>{n.playbackRate=this.speed,r()}),n.addEventListener("pause",r),n.addEventListener("ended",r),n.addEventListener("loadedmetadata",r),n.addEventListener("timeupdate",r);const o=()=>{const c=O.prefs.lang,u=y=>q(c,y),m=ba(a,c),l=this.prepared.length,h=this.answers.size,p=h>=l&&l>0,f=this.checked?this.prepared.filter(y=>this.answers.get(y.id)===y.correctIdx).length:0,v=!n.paused&&!n.ended,_=Number.isFinite(n.duration)&&n.duration>0?n.duration:0,b=Number.isFinite(n.currentTime)?n.currentTime:0,S=s.harakatMode;e.innerHTML=`
        <div class="card lc-card">
          <div class="lc-head">
            <div>
              <div class="row" style="gap:6px;flex-wrap:wrap">
                <span class="badge ok">🎧 ${t(u("lc_badge"))}</span>
                <span class="badge">${t(a.mode==="dialog"?u("lc_mode_dialog"):u("lc_mode_monolog"))}</span>
              </div>
              <div class="ar lc-title-ar" dir="rtl">${t(te(a.title_ar,S))}</div>
              <div class="small muted">${t(m)}</div>
            </div>
          </div>

          <div class="lc-player">
            <div class="lc-player-top">
              <button type="button" class="btn sm ${v?"gold":""}" id="lc-play">
                ${v?`${vt} <span>${t(u("lc_pause"))}</span>`:`${bt} <span>${t(u("lc_play"))}</span>`}
              </button>
              <button type="button" class="btn outline sm" id="lc-restart">↺ ${t(u("lc_from_start"))}</button>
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
                max="${_>0?Math.round(_*10):100}"
                value="${_>0?Math.round(b*10):0}"
                step="1"
              />
              <span class="small muted lc-time" id="lc-time">${ot(b)} / ${ot(_)}</span>
            </div>
            <p class="small muted" style="margin:8px 0 0">${t(u("lc_hint"))}</p>
          </div>

          ${this.checked?`
            <div class="feedback-box ${f===l||f>=Math.ceil(l*.75)?"ok":"bad"}" style="margin-bottom:16px">
              <div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
                <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">
                  <b>${t(u("lc_result").replace("{c}",String(f)).replace("{t}",String(l)))}</b>
                  ${this.awardedXpNow>0?`<span class="badge ok">★ ${t(u("lc_xp_awarded"))}</span>`:""}
                </div>
                <button type="button" class="btn outline sm" id="lc-retry">↻ ${t(u("lc_retry"))}</button>
              </div>
              ${f*100<l*75&&!He()[a.code]?.xpAwarded?`<div class="small muted" style="margin-top:6px">${t(u("lc_xp_need_pass"))}</div>`:""}
            </div>
          `:""}

          <div class="lc-questions">
            ${this.prepared.map((y,$)=>{const R=this.answers.get(y.id);return`
                  <div class="lc-q-box">
                    <div class="lc-q-prompt" dir="rtl">
                      <span class="lc-q-num">${$+1}.</span>
                      <span class="ar">${t(te(y.prompt_ar,S))}</span>
                    </div>
                    <div class="lc-q-opts ${y.kind==="tf"?"is-tf":""}" dir="rtl">
                      ${y.options.map((M,T)=>{let I="opt-btn lc-opt-btn";return R===T&&(I+=" selected"),this.checked&&(T===y.correctIdx?I+=" correct":R===T&&(I+=" wrong")),`
                            <button
                              type="button"
                              class="${I}"
                              data-lc-q="${y.id}"
                              data-lc-opt="${T}"
                              ${this.checked?"disabled":""}
                            >
                              <span class="ar" dir="rtl">${t(te(M,S))}</span>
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
                <span class="small muted">${t(u("lc_transcript_title"))}</span>
              </div>
              <div class="lc-transcript-lines">
                ${a.transcript.map(y=>`
                  <div class="lc-t-line" dir="rtl">
                    ${a.mode==="dialog"&&y.speaker_ar?`<span class="lc-t-speaker ar">${t(te(y.speaker_ar,S))}:</span> `:""}
                    <span class="ar lc-t-ar">${t(te(y.ar_vocalized,S))}</span>
                  </div>
                `).join("")}
              </div>

              <details class="lc-tr-details">
                <summary class="btn outline sm lc-tr-summary">${t(u("lc_show_translation"))}</summary>
                <div class="lc-tr-list">
                  ${a.transcript.map(y=>`
                    <div class="lc-tr-line">
                      ${a.mode==="dialog"&&y.speaker_ru?`<b>${t(y.speaker_ru)}:</b> `:""}
                      <span>${t(Rn(y,c))}</span>
                    </div>
                  `).join("")}
                </div>
              </details>
            </div>
          `:`
            <div class="ex-footer" style="margin-top:18px">
              <button type="button" class="btn" id="lc-check" style="width:100%" ${p?"":"disabled"}>
                ${t(u("lc_check_answers"))} (${h} / ${l})
              </button>
            </div>
          `}
        </div>
      `,e.querySelector("#lc-play")?.addEventListener("click",()=>{n.paused||n.ended?(K.stop(),n.playbackRate=this.speed,n.play().catch(()=>{})):n.pause()}),e.querySelector("#lc-restart")?.addEventListener("click",()=>{K.stop(),n.currentTime=0,n.playbackRate=this.speed,n.play().catch(()=>{})}),e.querySelectorAll("[data-lc-speed]").forEach(y=>{y.addEventListener("click",()=>{const $=Number(y.dataset.lcSpeed)===.85?.85:1;this.speed=$,n.playbackRate=$,e.querySelectorAll("[data-lc-speed]").forEach(R=>{R.classList.toggle("active",Number(R.dataset.lcSpeed)===$)})})});const k=e.querySelector("#lc-seek");k?.addEventListener("input",()=>{const y=Number(k.value)/10;Number.isFinite(y)&&(n.currentTime=y)}),e.querySelectorAll("[data-lc-q]").forEach(y=>{y.addEventListener("click",()=>{if(this.checked)return;const $=Number(y.dataset.lcQ),R=Number(y.dataset.lcOpt);this.answers.set($,R),o()})}),e.querySelector("#lc-check")?.addEventListener("click",()=>{if(!p)return;this.checked=!0;const y=this.prepared.filter($=>this.answers.get($.id)===$.correctIdx).length;zs(a.code,y,l),s.onChecked?.(y,l),o(),window.requestAnimationFrame(()=>{e.querySelector(".lc-transcript-box")?.scrollIntoView({behavior:"smooth",block:"nearest"})}),s.studentId&&x.rpc("complete_listening_comprehension",{p_code:a.code,p_correct:y,p_total:l}).then(async({data:$,error:R})=>{if(R||!$)return;const M=$;zs(a.code,Number(M.best_correct??y),Number(M.total??l),!!M.xp_awarded);const T=Number(M.awarded_now??0);T>0&&(this.awardedXpNow=T,o(),await s.onProfileUpdated?.())})}),e.querySelector("#lc-retry")?.addEventListener("click",()=>{n.pause(),n.currentTime=0,d(),o()})};o()}}function Os(i){if(i.length<2)return[...i];const e=i.map(s=>s.id);for(let s=0;s<10;s++){const a=[...i];for(let d=a.length-1;d>0;d--){const n=Math.floor(Math.random()*(d+1));[a[d],a[n]]=[a[n],a[d]]}if(a.some((d,n)=>d.id!==e[n]))return a}return[...i.slice(1),i[0]]}class _a{direction="ar2tr";queue=[];idx=0;knownIds=new Set;flipped=!1;mount(e,s){const a=s.words.length;if(!a)return;this.direction=s.initialDirection??"ar2tr",this.queue=[...s.words],this.idx=0,this.knownIds=new Set,this.flipped=!1;const d=et(),n=(m,l=!1)=>{K.stop(),this.direction=m,s.onDirectionChange?.(m),this.queue=l?Os(s.words):[...s.words],this.idx=0,this.knownIds=new Set,this.flipped=!1,u()},r=()=>{const m=O.prefs.lang,l=p=>q(m,p);if(this.flipped)return`
          <div class="fc-rate-row">
            <button type="button" class="btn outline fc-btn-repeat" id="fc-repeat">${t(l("fc_repeat_again"))}</button>
            <button type="button" class="btn fc-btn-know" id="fc-know">${t(l("fc_know"))}</button>
          </div>
        `;const h=this.queue.length<=1;return`
        <div class="fc-nav-row">
          <button type="button" class="btn outline fc-nav-arrow" id="fc-prev" aria-label="Previous" ${h?"disabled":""}>←</button>
          <button type="button" class="btn fc-btn-flip" id="fc-flip-btn">${t(l("fc_show_answer"))}</button>
          <button type="button" class="btn outline fc-nav-arrow" id="fc-next" aria-label="Next" ${h?"disabled":""}>→</button>
        </div>
      `},o=()=>{e.querySelector("#fc-flip-btn")?.addEventListener("click",()=>{c(!0)}),e.querySelector("#fc-prev")?.addEventListener("click",()=>{this.queue.length<=1||(K.stop(),this.idx=(this.idx-1+this.queue.length)%this.queue.length,this.flipped=!1,u())}),e.querySelector("#fc-next")?.addEventListener("click",()=>{this.queue.length<=1||(K.stop(),this.idx=(this.idx+1)%this.queue.length,this.flipped=!1,u())}),e.querySelector("#fc-repeat")?.addEventListener("click",()=>{if(K.stop(),this.queue.length>1){const[m]=this.queue.splice(this.idx,1);this.queue.push(m),this.idx>=this.queue.length&&(this.idx=0)}this.flipped=!1,u()}),e.querySelector("#fc-know")?.addEventListener("click",()=>{K.stop();const m=this.queue[this.idx];m&&(this.knownIds.add(m.id),this.queue.splice(this.idx,1),this.idx>=this.queue.length&&(this.idx=0)),this.flipped=!1,u()})},c=m=>{if(this.flipped===m)return;this.flipped=m,e.querySelector(".fc-card-inner")?.classList.toggle("is-flipped",this.flipped);const h=e.querySelector("#fc-actions-slot");h&&(h.innerHTML=r(),o())},u=()=>{const m=O.prefs.lang,l=T=>q(m,T),h=this.knownIds.size,p=Math.round(h/a*100),f=`
        <div class="fc-toolbar">
          <div class="seg-group fc-dir-seg" role="group">
            <button type="button" class="seg-btn ${this.direction==="ar2tr"?"active":""}" data-fc-dir="ar2tr">
              ${t(l("fc_dir_ar2tr"))}
            </button>
            <button type="button" class="seg-btn ${this.direction==="tr2ar"?"active":""}" data-fc-dir="tr2ar">
              ${t(l("fc_dir_tr2ar"))}
            </button>
          </div>
          ${this.queue.length>1?`<button type="button" class="btn outline sm" id="fc-shuffle">${t(l("fc_shuffle"))}</button>`:""}
        </div>
      `;if(this.queue.length===0){const T=this.direction==="ar2tr"?"tr2ar":"ar2tr",I=l(T==="ar2tr"?"fc_dir_ar2tr":"fc_dir_tr2ar");e.innerHTML=`
          <div class="fc-wrap">
            ${f}
            <div class="card fc-done-card">
              <div class="srs-done-check">✓</div>
              <h2 style="margin:10px 0 6px">${t(l("fc_done_title"))}</h2>
              <p class="small muted" style="margin:0 0 18px">
                ${t(l("fc_done_sub").replace("{t}",String(a)))}
              </p>
              <div class="list-stack">
                <button type="button" class="btn gold" id="fc-done-switch" style="width:100%">
                  ${t(l("fc_switch_dir").replace("{dir}",I))}
                </button>
                <button type="button" class="btn outline" id="fc-done-restart" style="width:100%">
                  ${t(l("fc_restart"))}
                </button>
              </div>
            </div>
          </div>
        `,e.querySelectorAll("[data-fc-dir]").forEach(j=>{j.addEventListener("click",()=>{const N=j.dataset.fcDir||"ar2tr";n(N)})}),e.querySelector("#fc-done-switch")?.addEventListener("click",()=>{n(T)}),e.querySelector("#fc-done-restart")?.addEventListener("click",()=>{n(this.direction,!0)});return}const v=this.queue[this.idx],_=d.has(v.id),b=te(v.ar_vocalized,s.harakatMode),S=v.transcription?kt(v.transcription,m):"",k=v.examples?.[0]??null,y=`
        <div class="row" style="gap:6px">
          ${v.part_of_speech?`<span class="badge">${t(St(v.part_of_speech))}</span>`:""}
          ${v.gender?`<span class="badge">${t(q(m,v.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
        </div>
      `,$=this.direction==="ar2tr"?`
            <div class="fc-face-top">
              ${y}
              <button type="button" class="icon-btn ${_?"fav-active":""}" data-fc-fav="${v.id}" data-no-flip="1" aria-label="Favorite">
                ${_?"★":"☆"}
              </button>
            </div>
            <div class="fc-face-center">
              <div class="ar fc-ar-main" dir="rtl">${t(b)}</div>
              <button type="button" class="btn outline sm fc-say-btn" data-fc-say="word" data-no-flip="1">
                ${re} <span>${t(l("les_listen"))}</span>
              </button>
            </div>
            <div class="fc-tap-hint small muted">${t(l("fc_tap_flip"))}</div>
          `:`
            <div class="fc-face-top">
              ${y}
              <button type="button" class="icon-btn ${_?"fav-active":""}" data-fc-fav="${v.id}" data-no-flip="1" aria-label="Favorite">
                ${_?"★":"☆"}
              </button>
            </div>
            <div class="fc-face-center">
              <div class="fc-tr-main">${t(v.ru)}</div>
            </div>
            <div class="fc-tap-hint small muted">${t(l("fc_tap_flip"))}</div>
          `,R=`
        <div class="fc-face-top">
          ${y}
          <button type="button" class="icon-btn ${_?"fav-active":""}" data-fc-fav="${v.id}" data-no-flip="1" aria-label="Favorite">
            ${_?"★":"☆"}
          </button>
        </div>
        <div class="fc-face-center">
          ${this.direction==="ar2tr"?`
                <div class="fc-tr-answer">${t(v.ru)}</div>
                <div class="ar fc-ar-sub" dir="rtl">${t(b)}</div>
              `:`
                <div class="ar fc-ar-main" dir="rtl">${t(b)}</div>
                <div class="fc-tr-sub muted">${t(v.ru)}</div>
              `}
          ${S?`<div class="small muted">[${t(S)}]</div>`:""}
          <button type="button" class="btn outline sm fc-say-btn" data-fc-say="word" data-no-flip="1">
            ${re} <span>${t(l("les_listen"))}</span>
          </button>
          ${v.root||v.plural_ar?`
                <div class="fc-meta-row small">
                  ${v.root?`<span><span class="muted">${t(l("srs_root"))}:</span> <b class="ar">${t(v.root)}</b></span>`:""}
                  ${v.plural_ar?`<span><span class="muted">${t(l("srs_plural"))}:</span> <b class="ar">${t(te(v.plural_ar,s.harakatMode))}</b></span>`:""}
                </div>
              `:""}
          ${k?`
                <div class="fc-example-box" data-fc-say="example" data-no-flip="1" role="button" tabindex="0">
                  <div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px">
                    <div class="ar" dir="rtl" style="font-size:19px">${t(te(k.ar_vocalized,s.harakatMode))}</div>
                    <span class="muted" style="opacity:.75;flex-shrink:0">${re}</span>
                  </div>
                  <div class="small muted" style="margin-top:3px">${t(k.ru)}</div>
                </div>
              `:""}
        </div>
      `;e.innerHTML=`
        <div class="fc-wrap">
          ${f}

          <div class="fc-progress-meta small muted">
            <span>${t(l("fc_known_stat").replace("{k}",String(h)).replace("{t}",String(a)))}</span>
            <b>${this.idx+1} / ${this.queue.length}</b>
          </div>
          <div class="progress-track" style="margin:6px 0 16px"><i style="width:${p}%"></i></div>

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
      `,e.querySelectorAll("[data-fc-dir]").forEach(T=>{T.addEventListener("click",()=>{const I=T.dataset.fcDir||"ar2tr";I!==this.direction&&n(I)})}),e.querySelector("#fc-shuffle")?.addEventListener("click",()=>{K.stop(),this.queue=Os(this.queue),this.idx=0,this.flipped=!1,u()}),e.querySelectorAll('[data-fc-say="word"]').forEach(T=>{T.addEventListener("click",I=>{I.stopPropagation(),K.speakArabic(v.ar_vocalized,"m",v.audio_url)})}),e.querySelectorAll('[data-fc-say="example"]').forEach(T=>{T.addEventListener("click",I=>{I.stopPropagation(),k&&K.speakArabic(k.ar_vocalized,"m",k.audio_url)})}),e.querySelectorAll("[data-fc-fav]").forEach(T=>{T.addEventListener("click",async I=>{I.stopPropagation();const j=Number(T.dataset.fcFav),N=await es(s.studentId,j,d.has(j));N?d.add(j):d.delete(j),e.querySelectorAll(`[data-fc-fav="${j}"]`).forEach(C=>{C.textContent=N?"★":"☆",C.classList.toggle("fav-active",N)})})});const M=e.querySelector("#fc-card");if(M){let T=0,I=0,j=!1;M.addEventListener("touchstart",N=>{N.touches.length===1&&(T=N.touches[0].clientX,I=N.touches[0].clientY,j=!1)},{passive:!0}),M.addEventListener("touchend",N=>{if(N.changedTouches.length!==1||this.queue.length<=1)return;const C=N.changedTouches[0].clientX-T,w=N.changedTouches[0].clientY-I;Math.abs(C)>55&&Math.abs(C)>Math.abs(w)*1.4&&(j=!0,K.stop(),this.idx=C<0?(this.idx+1)%this.queue.length:(this.idx-1+this.queue.length)%this.queue.length,this.flipped=!1,u())},{passive:!0}),M.addEventListener("click",N=>{if(j){j=!1;return}N.target?.closest("[data-no-flip], button, a")||c(!this.flipped)})}o()};u()}}function zn(i,e){if(e==="all"||i.length<=e)return[...i];const s=[...i];for(let a=s.length-1;a>0;a--){const d=Math.floor(Math.random()*(a+1));[s[a],s[d]]=[s[d],s[a]]}return s.slice(0,e)}function On(i,e){if(!i||e.length===0)return[];const s=new Set(e.map(c=>c.id)),a=new Map;for(const c of i.levels)a.set(c.id,c.number);const d=new Map;for(const c of i.modules){const u=a.get(c.level_id);u!==void 0&&d.set(c.id,u)}const n=new Map;for(const c of i.chapters){const u=d.get(c.module_id);u!==void 0&&n.set(c.id,u)}const r=new Map;for(const c of i.lessons){const u=n.get(c.chapter_id);u!==void 0&&r.set(c.id,u)}const o=new Map;for(const c of i.lessonWordLinks){if(!s.has(c.word_id))continue;const u=r.get(c.lesson_id);if(u===void 0||u<1)continue;let m=o.get(u);m||(m=new Set,o.set(u,m)),m.add(c.word_id)}return[...o.entries()].filter(([,c])=>c.size>0).sort((c,u)=>c[0]-u[0]).map(([c,u])=>({levelNumber:c,wordIds:u}))}class Pn{filter="all";selectedLevels=new Set;deckSize=15;direction="ar2tr";harakat=null;mountSeq=0;async mount(e,s){const a=++this.mountSeq,d=O.prefs.lang,n=r=>q(d,r);this.harakat||(this.harakat=s.harakatMode),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(n("srs_loading"))}</p></div>`;try{const r=await Bt(s.studentId,s.profile?.tz||"Europe/Moscow",s.unlockedWordIds??null);if(a!==this.mountSeq)return;const o=On(s.overview,r.words),c=new Set(o.map(h=>h.levelNumber));for(const h of[...this.selectedLevels])c.has(h)||this.selectedLevels.delete(h);const u=new Map(o.map(h=>[h.levelNumber,h.wordIds])),m=()=>{if(this.selectedLevels.size===0||o.length<2)return r.words;const h=new Set;for(const p of this.selectedLevels){const f=u.get(p);if(f)for(const v of f)h.add(v)}return r.words.filter(p=>h.has(p.id))},l=()=>{K.stop();const h=O.prefs.lang,p=I=>q(h,I),f=this.harakat??s.harakatMode,v=m(),_=v.filter(I=>r.favorites.has(I.id)),b=v.filter(I=>_t(r.progressMap.get(I.id))),S=v.filter(I=>{const j=r.progressMap.get(I.id);return!!(j&&j.stage>0&&j.stage<3&&!j.known)}),k=v.filter(I=>tt(r.progressMap.get(I.id))),y=this.filter==="favorites"?_:this.filter==="difficult"?b:this.filter==="learning"?S:this.filter==="learned"?k:v,$=zn(y,this.deckSize),R=y.length>15,M=this.deckSize!=="all"&&y.length>this.deckSize;e.innerHTML=`
          <div class="card fc-practice-filters">
            ${o.length>=2?`
              <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                <span class="small muted">${t(p("prac_cards_levels_label"))}</span>
                <button type="button" class="seg-btn ${this.selectedLevels.size===0?"active":""}" data-pfc-level="all">
                  ${t(p("prac_cards_levels_all"))}
                </button>
                ${o.map(({levelNumber:I})=>`
                  <button type="button" class="seg-btn ${this.selectedLevels.has(I)?"active":""}" data-pfc-level="${I}">
                    ${t(p("prac_cards_level_short").replace("{n}",String(I)))}
                  </button>
                `).join("")}
              </div>
            `:""}

            <div class="row" style="gap:6px;flex-wrap:wrap">
              <button type="button" class="seg-btn ${this.filter==="all"?"active":""}" data-pfc-filter="all">
                ${t(p("prac_cards_open_lessons"))} (${v.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="favorites"?"active":""}" data-pfc-filter="favorites">
                ${t(p("srs_filter_fav"))} (${_.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="difficult"?"active":""}" data-pfc-filter="difficult">
                ${t(p("srs_filter_hard"))} (${b.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="learning"?"active":""}" data-pfc-filter="learning">
                ${t(p("srs_filter_learning"))} (${S.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="learned"?"active":""}" data-pfc-filter="learned">
                ${t(p("srs_filter_learned"))} (${k.length})
              </button>
            </div>

            <div class="fc-practice-subrow">
              ${R?`
                <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                  <span class="small muted">${t(p("prac_cards_pack"))}</span>
                  <div class="seg-group" role="group">
                    <button type="button" class="seg-btn ${this.deckSize===15?"active":""}" data-pfc-size="15">15</button>
                    ${y.length>30?`<button type="button" class="seg-btn ${this.deckSize===30?"active":""}" data-pfc-size="30">30</button>`:""}
                    <button type="button" class="seg-btn ${this.deckSize==="all"?"active":""}" data-pfc-size="all">${t(p("prac_cards_levels_all"))} (${y.length})</button>
                  </div>
                  ${M?`<button type="button" class="btn outline sm" id="pfc-new-pack">${t(p("prac_cards_new_pack"))}</button>`:""}
                </div>
              `:""}

              <div class="seg-group" role="group">
                ${[["full",p("les_harakat_full")],["endings",p("les_harakat_endings")],["plain",p("les_harakat_plain")]].map(([I,j])=>`<button type="button" class="seg-btn ${f===I?"active":""}" data-pfc-harakat="${I}">${t(j)}</button>`).join("")}
              </div>
            </div>
          </div>

          <div id="pfc-deck-slot" style="margin-top:16px"></div>
        `,e.querySelectorAll("[data-pfc-level]").forEach(I=>{I.addEventListener("click",()=>{const j=I.dataset.pfcLevel;if(j==="all"){this.selectedLevels.size>0&&(this.selectedLevels.clear(),l());return}const N=Number(j);Number.isFinite(N)&&(this.selectedLevels.has(N)?this.selectedLevels.delete(N):this.selectedLevels.add(N),l())})}),e.querySelectorAll("[data-pfc-filter]").forEach(I=>{I.addEventListener("click",()=>{const j=I.dataset.pfcFilter||"all";j!==this.filter&&(this.filter=j,l())})}),e.querySelectorAll("[data-pfc-size]").forEach(I=>{I.addEventListener("click",()=>{const j=I.dataset.pfcSize,N=j==="all"?"all":j==="30"?30:15;N!==this.deckSize&&(this.deckSize=N,l())})}),e.querySelector("#pfc-new-pack")?.addEventListener("click",()=>{l()}),e.querySelectorAll("[data-pfc-harakat]").forEach(I=>{I.addEventListener("click",()=>{const j=I.dataset.pfcHarakat||"full";j!==this.harakat&&(this.harakat=j,l())})});const T=e.querySelector("#pfc-deck-slot");if(T){if($.length===0){T.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(p("srs_empty_cat"))}</p></div>`;return}new _a().mount(T,{words:$,harakatMode:f,studentId:s.studentId,initialDirection:this.direction,onDirectionChange:I=>{this.direction=I}})}};l()}catch(r){if(a!==this.mountSeq)return;e.innerHTML=`<div class="card"><p style="color:var(--danger);margin:0">${t(r.message)}</p></div>`}}}const jn=new Pn,Ps=[{key:"listening",icon:dn,titleKey:"skill_listening",descKey:"skill_listening_desc"},{key:"speaking",icon:cn,titleKey:"skill_speaking",descKey:"skill_speaking_desc"},{key:"reading",icon:un,titleKey:"skill_reading",descKey:"skill_reading_desc"},{key:"writing",icon:pn,titleKey:"skill_writing",descKey:"skill_writing_desc"},{key:"grammar_vocab",icon:mn,titleKey:"skill_grammar",descKey:"skill_grammar_desc"}];function Fn(i,e){Ee();const s=O.prefs.lang,a=n=>q(s,n);if(e.subTab==="skills"&&e.activeSkill==="listening"&&e.listeningCompExercises.length>0){Bn(i,e);return}if(e.subTab==="skills"&&e.activeSkill){const n=Ps.find(o=>o.key===e.activeSkill);i.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${t(a("prac_back_all"))}</button>
        <span class="badge ok">${t(n?a(n.titleKey):"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,i.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const r=i.querySelector("#practice-skill-runner");r&&new Re().mount(r,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}i.innerHTML=`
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
      <button
        type="button"
        role="tab"
        aria-selected="${e.subTab==="cards"}"
        class="practice-subbtn ${e.subTab==="cards"?"active":""}"
        data-practice-sub="cards"
      >
        ${t(a("prac_sub_cards"))}
      </button>
    </div>

    <div id="practice-sub-slot"></div>
  `,i.querySelectorAll("[data-practice-sub]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.practiceSub||"words";e.onChangeSubTab(r)})});const d=i.querySelector("#practice-sub-slot");if(d){if(e.subTab==="words"){e.wordsSrsView.mount(d,{studentId:e.studentId,profile:e.profile,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onRequireSignIn:e.onRequireSignIn,onProfileUpdated:e.onProfileUpdated});return}if(e.subTab==="cards"){jn.mount(d,{studentId:e.studentId,profile:e.profile,overview:e.overview,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null});return}d.innerHTML=`
    <div class="grid" style="margin-top:0">
      ${Ps.map(n=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${n.icon}</div>
          <h3>${t(a(n.titleKey))}</h3>
          <p class="small muted" style="margin:6px 0 14px">${t(a(n.descKey))}</p>
          <button type="button" class="btn outline sm" data-start-skill="${n.key}">${t(a("prac_start_ex"))}</button>
        </article>
      `).join("")}
    </div>
  `,d.querySelectorAll("[data-start-skill]").forEach(n=>{n.addEventListener("click",()=>{e.onStartSkill(n.dataset.startSkill)})})}}function Bn(i,e){let s="hub",a=null;const d=new Map;if(e.overview){const r=new Map(e.overview.chapters.map(o=>[o.id,o.title]));for(const o of e.overview.lessons){const c=r.get(o.chapter_id);c&&d.set(o.id,c)}}const n=()=>{Ee(),K.stop();const r=O.prefs.lang,o=u=>q(r,u);if(s==="comp"&&a){i.innerHTML=`
        <div class="row" style="justify-content:space-between;margin-bottom:14px">
          <button type="button" class="btn outline sm" id="lc-hub-back">${t(o("lc_back_list"))}</button>
          <span class="badge ok">🎧 ${t(o("lc_badge"))}</span>
        </div>
        <div id="lc-hub-runner"></div>
      `,i.querySelector("#lc-hub-back")?.addEventListener("click",()=>{s="hub",a=null,n()});const u=i.querySelector("#lc-hub-runner");u&&new ya().mount(u,{exercise:a,harakatMode:e.harakatMode,studentId:e.studentId,onProfileUpdated:e.onProfileUpdated});return}if(s==="drill"){i.innerHTML=`
        <div class="row" style="justify-content:space-between;margin-bottom:14px">
          <button type="button" class="btn outline sm" id="lc-hub-back">${t(o("lc_back_list"))}</button>
          <span class="badge ok">${t(o("skill_listening"))}</span>
        </div>
        <div id="lc-hub-runner"></div>
      `,i.querySelector("#lc-hub-back")?.addEventListener("click",()=>{s="hub",n()});const u=i.querySelector("#lc-hub-runner");u&&new Re().mount(u,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}const c=He();i.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${t(o("prac_back_all"))}</button>
        <span class="badge ok">${t(o("skill_listening"))}</span>
      </div>

      <div class="section-page-head" style="margin-bottom:12px">
        <div>
          <h2 style="margin:0 0 4px;font-size:21px">🎧 ${t(o("lc_practice_title"))}</h2>
          <p class="small muted" style="margin:0">${t(o("lc_practice_sub"))}</p>
        </div>
      </div>

      <div class="grid" style="margin-top:0">
        ${e.listeningCompExercises.map((u,m)=>{const l=as(u);if(!l)return"";const h=c[l.code],p=u.lesson_id?d.get(u.lesson_id):void 0,f=ba(l,r);return`
              <article class="card lc-hub-card">
                <div class="row" style="justify-content:space-between;gap:6px;margin-bottom:8px;flex-wrap:wrap">
                  <span class="badge">${t(l.mode==="dialog"?o("lc_mode_dialog"):o("lc_mode_monolog"))}</span>
                  ${h?`<span class="badge ok">✓ ${t(o("lc_status_done").replace("{c}",String(h.bestCorrect)).replace("{t}",String(h.total)))}</span>`:`<span class="badge warn">${t(o("lc_status_new"))}</span>`}
                </div>
                ${p?`<div class="small muted" style="margin-bottom:4px">${t(p)}</div>`:""}
                <div class="ar" dir="rtl" style="font-size:22px;color:var(--brand);margin-bottom:4px">${t(te(l.title_ar,e.harakatMode))}</div>
                <div style="font-weight:700;margin-bottom:14px">${t(f)}</div>
                <button type="button" class="btn outline sm" data-open-lc="${m}">${t(o("lc_open_btn"))}</button>
              </article>
            `}).join("")}
      </div>

      ${e.skillExercises.length>0?`
        <div class="card" style="margin-top:18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
          <div>
            <h3 style="margin:0 0 4px">🎯 ${t(o("lc_short_drill_title"))}</h3>
            <p class="small muted" style="margin:0">${t(o("lc_short_drill_sub"))}</p>
          </div>
          <button type="button" class="btn sm" id="lc-start-short-drill">
            ${t(o("lc_short_drill_btn").replace("{n}",String(e.skillExercises.length)))}
          </button>
        </div>
      `:""}
    `,i.querySelector("#practice-skill-back")?.addEventListener("click",()=>{Ee(),e.onClearActiveSkill()}),i.querySelectorAll("[data-open-lc]").forEach(u=>{u.addEventListener("click",()=>{const m=Number(u.dataset.openLc),l=e.listeningCompExercises[m];l&&(a=l,s="comp",n())})}),i.querySelector("#lc-start-short-drill")?.addEventListener("click",()=>{s="drill",n()})};n(),e.studentId&&va(e.studentId).then(()=>{s==="hub"&&i.isConnected&&n()})}class Dn{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,s){const a=O.prefs.lang,d=n=>q(a,n);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(d("srs_loading"))}</p></div>`;try{let n=await Bt(s.studentId,s.profile?.tz||"Europe/Moscow",s.unlockedWordIds??null);const r=async()=>{await s.onProfileUpdated(),n=await Bt(s.studentId,s.profile?.tz||"Europe/Moscow",s.unlockedWordIds??null),o()},o=()=>{const c=n.words.filter(h=>_t(n.progressMap.get(h.id))),u=n.words.filter(h=>n.favorites.has(h.id)),m=n.words.filter(h=>{const p=n.progressMap.get(h.id);return!!(p&&p.stage>0&&p.stage<3&&!p.known)}),l=n.words.filter(h=>tt(n.progressMap.get(h.id)));e.innerHTML=`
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

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(n,s,{favWords:u,difficultWords:c,learningWords:m,learnedWords:l}):this.renderRetentionStatsAndHistory(n,s,{favCount:u.length,difficultCount:c.length,learningCount:m.length,learnedCount:l.length})}
        `,this.bindEvents(e,n,s,o,r,{favWords:u,difficultWords:c,learningWords:m,learnedWords:l})};o()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${t(n.message)}</p></div>`}}renderDailyNormCard(e,s){const a=s.profile?.daily_goal||null,d=Math.max(1,Rt(e.words,e.progressMap));if(!a||this.choosingGoal){const $=O.prefs.lang,R=M=>q($,M);return`
        <section class="card srs-norm-card">
          <span class="badge warn">${t(R("home_daily_norm"))}</span>
          <h2 style="margin:10px 0 6px;font-size:22px">${t(R("srs_how_many_words"))}</h2>
          <p class="muted small" style="margin:0 0 14px">
            ${t(R("srs_pick_tier_sub"))}
          </p>

          <div class="srs-goals-grid">
            ${ai.map(M=>{const T=M.goal===3?R("srs_tier_3"):M.goal===5?R("srs_tier_5"):M.goal===7?R("srs_tier_7"):R("srs_tier_10");return`
              <button
                type="button"
                class="srs-goal-card ${a===M.goal?"active":""}"
                data-pick-goal="${M.goal}"
              >
                <b style="font-size:18px">${t(T)}</b>
                <span style="font-weight:600">${M.goal} ${t(R("home_unit_words_day"))}</span>
                <span class="small muted">
                  ${t(R("srs_approx_min").replace("{m}",String(M.minutes)))} · ${Math.ceil(d/M.goal)} ${t(R("home_unit_days"))}
                </span>
              </button>
            `}).join("")}
          </div>

          ${a?`<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">${t(R("srs_cancel"))}</button></div>`:""}
        </section>
      `}const n=O.prefs.lang,r=$=>q(n,$),o=$=>r($===3?"srs_tier_3":$===5?"srs_tier_5":$===7?"srs_tier_7":"srs_tier_10"),c=$=>$==="intro"?r("srs_step_intro"):$==="speak"?r("srs_step_speak"):$==="practice"?r("srs_step_practice"):$==="review"?r("srs_step_review"):$==="final"?r("srs_step_final"):ii[$]||$,u=e.words.filter($=>tt(e.progressMap.get($.id))).length,m=e.words.filter($=>li(e.progressMap.get($.id))).length,l=Qe(e.words,e.progressMap,e.todayStr,999).length,h=e.todayLog,p=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${t(o(a))} · ${a} ${t(r("home_unit_words_day"))}</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">${t(r("srs_change_goal"))}</button>
      </div>
    `,f=`
      <p class="muted small" style="margin:12px 0 0">
        ${t(r("srs_total_learned"))}: <b style="color:var(--ink)">${u}</b> / ${e.words.length} · ${t(r("srs_due_today"))}: <b style="color:var(--ink)">${l}</b><br />
        ${t(r("srs_confirmed"))}: <b style="color:var(--ink)">${m}</b>
      </p>
      <div style="margin-top:8px">
        ${l>0?`<span class="badge ${l>dt?"danger-badge":"warn"}">${t(r("srs_waiting_review"))}: <b>${l}</b></span>`:`<span class="badge ok">${t(r("srs_no_reviews"))}</span>`}
      </div>
      ${l>dt?`<p class="muted small" style="margin:8px 0 0">
               ${t(r("srs_waiting_review"))}: ${l}
             </p>`:""}
    `;if(h?.completed_at){const $=Rt(e.words,e.progressMap)>0&&l<=dt;return`
        <section class="card srs-norm-card">
          ${p}
          <div style="margin-top:12px">
            <span class="badge ok">${t(r("srs_norm_done_badge"))}</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            ${h.new_ids.length} / ${h.review_ids.length}${h.accuracy!=null?` · ${h.accuracy}%`:""}
          </h3>
          ${f}
          ${$?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">${t(r("srs_extra_3"))}</button>
                 </div>`:""}
        </section>
      `}let v=0,_=0,b=[];if(h?(v=h.new_ids.length,_=h.review_ids.length,b=Dt(h.new_ids,h.review_ids).map($=>[c($),!!h.steps[$]])):(v=ct(e.words,e.progressMap,_s(a,l)).length,_=Qe(e.words,e.progressMap,e.todayStr,bs[a]).length,b=Dt(Array.from({length:v},($,R)=>R),Array.from({length:_},($,R)=>R)).map($=>[c($),!1])),v===0&&_===0){const $=e.totalProgramWords>e.words.length;return`
        <section class="card srs-norm-card">
          ${p}
          <h3 style="margin:14px 0 4px">${$?"Все слова открытых уроков уже взяты в изучение!":"Все доступные слова программы освоены!"}</h3>
          <p class="muted small" style="margin:0">${$?"Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.":"Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра."}</p>
          ${f}
        </section>
      `}const S=b.filter(([,$])=>$).length,k=Math.max(1,b.length),y=2*Math.PI*34;return`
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
                stroke-dasharray="${y*S/k} ${y}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${S}/${k}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              ${t(_>0?r("srs_today_plan_rev").replace("{n}",String(v)).replace("{r}",String(_)):r("srs_today_plan").replace("{n}",String(v)))}
            </h3>
            <p class="muted small" style="margin:0">${t(r("srs_pass_steps_hint"))}</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${b.map(([$,R])=>`
            <span class="srs-step-chip ${R?"done":""}">
              <i>${R?"✓":"•"}</i> ${t($)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${t(S>0?r("srs_continue_norm"):r("srs_start_norm"))}
        </button>

        ${f}
      </section>
    `}renderTrainingOfDayCard(e,s){const a=o=>q(O.prefs.lang,o),d=ws(e),n=!!e.todayTraining,r=d.length;return`
      <section class="card srs-train-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge warn">${t(a("srs_train_badge"))}</span>
          ${n?`<span class="badge ok">${t(a("srs_train_done"))}</span>`:""}
        </div>

        ${s.studentId?r===0&&!n?`<p class="muted small" style="margin:12px 0 0">
                 ${t(a("srs_empty_cat"))}
               </p>`:`<p class="muted small" style="margin:12px 0 16px">
                 ${r>0?t(a("srs_train_desc").replace("{n}",String(r))):t(a("srs_no_reviews"))}
               </p>
               ${r>0?`<button type="button" class="btn ${n?"outline":""}" id="srs-start-training">
                        ${t(a(n?"srs_train_again":"srs_train_btn"))}
                      </button>`:""}`:`<p class="muted small" style="margin:12px 0 14px">
                 ${t(a("auth_desc_signin"))}
               </p>
               <button type="button" class="btn outline sm" id="srs-goto-signin">${t(a("sign_in"))}</button>`}
      </section>
    `}renderPersonalDictionary(e,s,a){const d=this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:e.words,n=this.searchQuery.trim().toLowerCase(),r=n?d.filter(c=>c.ru.toLowerCase().includes(n)||c.ar_vocalized.includes(n)||c.ar_plain.includes(n)||c.root&&c.root.includes(n)||c.transcription&&c.transcription.toLowerCase().includes(n)):d,o=c=>q(O.prefs.lang,c);return`
      <div class="card" style="margin-bottom:14px">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div class="row" style="gap:6px">
            <button type="button" class="seg-btn ${this.filter==="all"?"active":""}" data-dict-filter="all">
              ${t(o("srs_filter_all"))} (${e.words.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="favorites"?"active":""}" data-dict-filter="favorites">
              ${t(o("srs_filter_fav"))} (${a.favWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="difficult"?"active":""}" data-dict-filter="difficult">
              ${t(o("srs_filter_hard"))} (${a.difficultWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learning"?"active":""}" data-dict-filter="learning">
              ${t(o("srs_filter_learning"))} (${a.learningWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learned"?"active":""}" data-dict-filter="learned">
              ${t(o("srs_filter_learned"))} (${a.learnedWords.length})
            </button>
          </div>

          ${r.length>=2?`<button type="button" class="btn gold sm" id="srs-custom-drill">
                   ${t(o("srs_drill_list"))} (${Math.min(12,r.length)})
                 </button>`:""}
        </div>

        <div style="margin-top:12px">
          <input
            type="search"
            id="srs-dict-search"
            class="admin-select"
            placeholder="${t(o("srs_search_ph"))}"
            value="${t(this.searchQuery)}"
          />
        </div>
      </div>

      ${r.length===0?`<div class="card"><p class="muted" style="margin:0">${t(o("srs_empty_cat"))}</p></div>`:`
        <div class="vocab-grid">
          ${r.map(c=>{const u=e.progressMap.get(c.id),m=e.favorites.has(c.id);return this.renderWordCard(c,u,m,s.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,s,a,d){const n=c=>q(O.prefs.lang,c);let r=`<span class="badge">${t(n("srs_badge_new"))}</span>`;s?.known||s&&s.stage>=3?r=`<span class="badge ok">${t(n("srs_badge_learned"))}${s.interval_days?` · ${s.interval_days} ${t(n("home_unit_days"))}`:""}</span>`:s&&s.stage>0&&(r=`<span class="badge warn">${t(n("srs_badge_stage"))} ${s.stage}/5${s.next_review?` · ${t(n("srs_badge_rev"))} ${s.next_review.slice(5)}`:""}</span>`);const o=_t(s)?`<span class="badge danger-badge">${t(n("srs_badge_hard"))}</span>`:"";return`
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

        <div class="ar vocab-ar">${t(te(e.ar_vocalized,d))}</div>
        ${e.transcription?`<div class="small muted">[${t(kt(e.transcription,O.prefs.lang))}]</div>`:""}
        <div class="vocab-ru">${t(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${t(St(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>${t(n("srs_root"))}: <b class="ar">${t(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>${t(n("srs_plural"))}: <b class="ar">${t(te(e.plural_ar,d))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,s,a){const d=m=>q(O.prefs.lang,m),n=Math.max(1,e.words.length),r=Math.max(0,e.words.length-a.learningCount-a.learnedCount),o=e.history.filter(m=>m.is_correct).length,c=e.history.length>0?Math.round(o/e.history.length*100):100,u=new Map(e.words.map(m=>[m.id,m]));return`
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
              <b>${r}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(r/n*100)}%"></i></div>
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
                ${e.history.map(m=>{const l=m.word_id?u.get(m.word_id):void 0,h=new Date(m.reviewed_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                      <tr>
                        <td class="ar" style="font-size:21px">${t(l?te(l.ar_vocalized,s.harakatMode):"—")}</td>
                        <td>${t(l?.ru||"—")}</td>
                        <td>${m.is_correct?`<span class="badge ok">${t(d("stat_res_ok"))}${m.rating===3?` · ${t(d("quiz_rate_easy"))}`:m.rating===1?` · ${t(d("quiz_rate_hard"))}`:""}</span>`:`<span class="badge danger-badge">${t(d("stat_res_err"))}</span>`}</td>
                        <td class="small muted">${m.stage_before??0} → <b>${m.stage_after??0}</b></td>
                        <td class="small muted">${t(h)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,s,a,d,n,r){e.querySelectorAll("[data-srs-sub]").forEach(u=>{u.addEventListener("click",()=>{this.subTab=u.dataset.srsSub||"dictionary",d()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",a.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,d()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,d()}),e.querySelectorAll("[data-pick-goal]").forEach(u=>{u.addEventListener("click",async()=>{if(!a.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",a.onRequireSignIn();return}const m=Number(u.dataset.pickGoal);try{await ri(m),this.choosingGoal=!1,this.flash=s.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${m} ${ni(m,["новое слово","новых слова","новых слов"])} в день!`,await n()}catch(l){this.flash=`Ошибка сохранения уровня: ${l.message}`,await n()}})});const o=()=>{const u=ct(s.words,s.progressMap,3,s.todayLog?.new_ids??[]);if(!u.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,a);return}Je.openDailyNorm({log:{student_id:a.studentId||"",day:s.todayStr,goal:3,new_ids:u.map(m=>m.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:s.words,harakatMode:a.harakatMode,currentStreak:a.profile?.streak??0,onFinished:n})};e.querySelector("#srs-start-extra")?.addEventListener("click",o),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!a.studentId||!a.profile?.daily_goal){a.onRequireSignIn();return}try{let u=s.todayLog;if(!u){const m=a.profile.daily_goal,l=Qe(s.words,s.progressMap,s.todayStr,999).length,h=ct(s.words,s.progressMap,_s(m,l)),p=Qe(s.words,s.progressMap,s.todayStr,bs[m]);u=await oi(h.map(f=>f.id),p.map(f=>f.id))}Je.openDailyNorm({log:u,extraMode:!1,allWords:s.words,harakatMode:a.harakatMode,currentStreak:a.profile.streak,onFinished:n,onStartExtra:Rt(s.words,s.progressMap)>u.new_ids.length?o:void 0})}catch(u){this.flash=`Не удалось запустить норму: ${u.message}`,await n()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const u=ws(s);u.length&&Je.openWorkout({title:q(O.prefs.lang,"srs_train_badge"),targetWords:u,allWords:s.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!s.todayTraining,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-filter]").forEach(u=>{u.addEventListener("click",()=>{this.filter=u.dataset.dictFilter||"all",d()})});const c=e.querySelector("#srs-dict-search");c?.addEventListener("input",()=>{this.searchQuery=c.value;const u=c.selectionStart??this.searchQuery.length;d();const m=e.querySelector("#srs-dict-search");m&&(m.focus(),m.setSelectionRange(u,u))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const m=(this.filter==="favorites"?r.favWords:this.filter==="difficult"?r.difficultWords:this.filter==="learning"?r.learningWords:this.filter==="learned"?r.learnedWords:s.words).slice(0,12);m.length<2||Je.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:m,allWords:s.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-say]").forEach(u=>{u.addEventListener("click",()=>{const m=s.words.find(l=>l.id===Number(u.dataset.dictSay));m&&K.speakArabic(m.ar_vocalized,"m",m.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(u=>{u.addEventListener("click",async()=>{const m=Number(u.dataset.toggleFav),l=s.favorites.has(m),h=await es(a.studentId,m,l);h?s.favorites.add(m):s.favorites.delete(m),u.textContent=h?"★":"☆",u.classList.toggle("fav-active",h)})})}}async function Hn(i,e){let s={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},a=null,d=[],n={},r=null,o={};const c=async()=>{s=await Ci(e.studentId),n={};for(const[m,l]of Object.entries(s.writtenSubs))l.files?.length&&(n[m]=await pa(l.files))},u=()=>{if(a){const m=a;i.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${t(De[m.type])}</span>
              <h3 style="margin:6px 0 0">${t(m.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,i.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{a=null,u()});const l=i.querySelector("#hw-runner-slot");l&&new Re().mount(l,{exercises:d,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(h,p)=>{await zi(m.id,h,p),a=null,r=`✓ Домашнее задание «${m.title}» сдано (${h}%)! Начислено +25 XP за первое выполнение.`,await c(),u(),await e.onChanged()}});return}i.innerHTML=`
      ${r?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(r)}</b></div>`:""}

      <div class="srs-top-cards" style="margin-bottom:16px">
        <!-- Мои группы + Вход по коду приглашения -->
        <section class="card">
          <h3 style="margin:0 0 8px">${t(q(O.prefs.lang,"hw_group_title"))}</h3>
          ${s.groups.length===0?`<p class="small muted" style="margin:0 0 12px">
                   ${t(q(O.prefs.lang,"hw_group_solo_desc"))}
                 </p>`:`
                <div class="list-stack" style="margin-bottom:12px">
                  ${s.groups.map(m=>`
                    <div class="admin-item-row" style="padding:10px 12px">
                      <div>
                        <b>${t(m.name)}</b>
                        <div class="small muted">${t(ut(m.section))}</div>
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
              placeholder="${t(q(O.prefs.lang,"hw_group_code_ph"))}"
              maxlength="12"
              class="admin-select"
              style="width:170px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">${t(q(O.prefs.lang,"hw_group_join"))}</button>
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
            ${s.assignments.map(m=>{const l=s.groups.find(p=>p.id===m.group_id)?.name||"Группа";if(m.type==="written"){const p=s.writtenSubs[m.id],f=n[m.id]??[],v=s.refs[m.id],_=p?p.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':p.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${t(l)}</span>
                          <span class="badge">${t(De[m.type])}</span>
                          ${m.due_date?`<span class="small muted">Срок: <b>${t(m.due_date)}</b></span>`:""}
                        </div>
                        ${_}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${t(m.title)}</h4>
                      ${m.instructions?`<p class="small muted" style="margin:0 0 10px">${t(m.instructions)}</p>`:""}

                      ${p?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>Комментарий преподавателя:</b> ${t(p.teacher_comment)}
                             </div>`:""}

                      ${p&&v?`<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>🔑 Эталон для самопроверки:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${t(v)}</div>
                             </div>`:""}

                      ${f.length?`<div class="small muted" style="margin-bottom:6px">Ваши загруженные фото тетради (${f.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${f.map(b=>b.name.toLowerCase().endsWith(".pdf")?`<a href="${t(b.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${t(b.name)}</a>`:`<a href="${t(b.url)}" target="_blank" rel="noopener">
                                          <img src="${t(b.url)}" alt="${t(b.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
                                        </a>`).join("")}
                             </div>`:""}

                      ${o[m.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>${t(o[m.id])}</b>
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
                            >${t(p?.note||"")}</textarea>
                          </div>
                          <div class="field">
                            <label class="small">Фото тетради или PDF (до 10 файлов, до 10 МБ)</label>
                            <input type="file" name="files" accept="image/jpeg,image/png,image/webp,application/pdf" multiple />
                          </div>
                          <button type="submit" class="btn sm">Отправить работу преподавателю</button>
                        </form>
                      </details>
                    </div>
                  `}const h=s.quizSubs[m.id];return`
                  <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                    <div class="row" style="justify-content:space-between;margin-bottom:6px">
                      <div class="row" style="gap:6px">
                        <span class="badge">${t(l)}</span>
                        <span class="badge">${t(De[m.type])}</span>
                        ${m.due_date?`<span class="small muted">Срок: <b>${t(m.due_date)}</b></span>`:""}
                      </div>
                      ${h?`<span class="badge ok">✓ Сдано: ${h.score}%</span>`:`<span class="badge">Вопросов: ${m.question_count}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${t(m.title)}</h4>
                    ${m.instructions?`<p class="small muted" style="margin:0 0 10px">${t(m.instructions)}</p>`:""}
                    ${h?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${t(h.teacher_comment)}
                           </div>`:""}
                    ${o[m.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>${t(o[m.id])}</b>
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${m.id}">
                      ${h?"Пройти повторно для улучшения балла":"▶ Начать выполнение (+25 XP)"}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,i.querySelectorAll("[data-leave-group]").forEach(m=>{m.addEventListener("click",async()=>{const l=m.dataset.leaveGroup||"",h=m.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${h}»?`)&&(await Ri(l),r=`Вы покинули группу «${h}».`,await c(),u(),await e.onChanged())})}),i.querySelectorAll("[data-start-hw-quiz]").forEach(m=>{m.addEventListener("click",async()=>{const l=m.dataset.startHwQuiz||"",h=s.assignments.find(p=>p.id===l);if(h){m.setAttribute("disabled","true"),m.textContent="Загрузка заданий…";try{delete o[l];const p=await Ni(l);if(!p.length){o[l]="В выбранном уроке пока нет опубликованных тестовых упражнений.",u();return}a=h,d=p,u()}catch(p){o[l]=`Ошибка загрузки задания: ${p.message}`,u()}}})}),i.querySelectorAll(".form-submit-written").forEach(m=>{m.addEventListener("submit",async l=>{l.preventDefault();const h=m.dataset.asgId||"",p=m.querySelector('textarea[name="note"]'),f=m.querySelector('input[type="file"]'),v=m.querySelector('button[type="submit"]'),_=(p?.value||"").trim(),b=f?.files,S=s.writtenSubs[h]?.files??[];if(!_&&(!b||b.length===0)&&S.length===0){o[h]="Напишите ответ или прикрепите хотя бы одно фото тетради.",u();return}v&&(v.disabled=!0,v.textContent="Загрузка файлов в защищённое хранилище…");try{let k=[...S];if(b&&b.length>0){const y=await Oi(e.studentId,h,b);k=[...S,...y].slice(-10)}await Pi({assignmentId:h,note:_,files:k}),o[h]="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await c(),u(),await e.onChanged()}catch(k){o[h]=`Не удалось отправить работу: ${k.message}`,u()}})})};await c(),u()}const Wn={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function Un(i,e){const s=e.profile,a=e.overview,d=Zt(s?.tz||"Europe/Moscow"),n=`cabinet_snap:${e.userId}`;let r={lp:[],wp:[],att:[],xp:[],day:null};if(ie())try{const[z,F,G,A,W]=await Promise.all([x.from("lesson_progress").select("*").eq("student_id",e.userId),x.from("word_progress").select("*").eq("student_id",e.userId),x.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),x.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),x.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",d).maybeSingle()]);r={lp:z.data??[],wp:F.data??[],att:G.data??[],xp:A.data??[],day:W.data??null},it(n,r)}catch{r=await we(n)??r}else r=await we(n)??r;const o={data:r.lp},c={data:r.wp},u={data:r.att},m={data:r.xp};r.day;const l=Jt(),h=o.data??[],p=(a?.lessons??[]).filter(z=>z.status==="published"),f=new Set(p.map(z=>z.id)),v=new Set,_=new Set;for(const[z,F]of Object.entries(l)){const G=Number(z);f.has(G)&&(F.best_score>=he&&v.add(G),F.golden&&_.add(G))}for(const z of h)f.has(z.lesson_id)&&((z.best_score>=he||z.completed_at)&&v.add(z.lesson_id),z.golden&&_.add(z.lesson_id));const b=Math.max(1,p.length),S=Math.min(100,Math.round(v.size/b*100)),k=c.data??[],y=k.filter(z=>tt(z)).length,$=k.filter(z=>z.stage>0&&z.stage<3&&!z.known).length,R=u.data??[],M=R.filter(z=>z.passed&&z.exams?.scope!=="placement").length,T=m.data??[],I=T.filter(z=>z.day===d).reduce((z,F)=>z+F.amount,0),j=a?.levels.find(z=>z.id===s?.current_level_id)||a?.levels.find(z=>z.number===1)||a?.levels.find(z=>z.number===0)||null,N=a?.modules.find(z=>z.id===s?.current_module_id)||a?.modules.find(z=>z.level_id===j?.id)||null,C=O.prefs.lang,w=z=>q(C,z),L=z=>z==="norm"?w("src_norm"):z==="training"?w("src_training"):z==="lesson_check"?w("src_lesson"):z==="skill"?w("src_skill"):z==="exam"?w("src_exam"):z==="hw"?w("src_hw"):Wn[z]||z,E=[{title:w("ach_1_t"),sub:w("ach_1_s"),unlocked:v.size>=1},{title:w("ach_2_t"),sub:w("ach_2_s"),unlocked:_.size>=1},{title:w("ach_3_t"),sub:w("ach_3_s"),unlocked:(s?.streak??0)>=3},{title:w("ach_4_t"),sub:w("ach_4_s"),unlocked:y>=25},{title:w("ach_5_t"),sub:w("ach_5_s"),unlocked:M>=1},{title:w("ach_6_t"),sub:w("ach_6_s"),unlocked:v.size>=12}],B=s?.role==="teacher"||s?.role==="admin",Y=s?.role==="admin",oe=Y?w("role_admin"):s?.role==="teacher"?w("role_teacher"):w("role_student");i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

    <!-- Шапка профиля -->
    <section class="card" style="margin-bottom:16px">
      <div>
        <div class="row" style="gap:8px">
          <span class="badge ok">${t(s?.study_mode==="group"?w("prof_mode_group"):w("prof_mode_solo"))}</span>
          <span class="badge">${t(oe)}</span>
        </div>
        <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${t(s?.full_name||e.userEmail)}</h1>
        <p class="small muted" style="margin:0">${t(e.userEmail)}</p>
        <p class="small muted" style="margin:4px 0 0">
          ${t(w("home_cur_level"))}: <b style="color:var(--ink)">${t(j?.title||"L1")}</b>
          ${N?` · ${t(w("study_module_word"))}: <b style="color:var(--ink)">${t(N.title)}</b>`:""}
        </p>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>${t(w("prof_total_prog"))}</span>
          <b>${v.size} / ${p.length} (${S}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${S}%"></div></div>
      </div>
    </section>

    ${B?`
      <!-- Ролевая панель управления (отображается ТОЛЬКО преподавателю и администратору — п. 5 ТЗ) -->
      <section class="card" style="margin-bottom:16px;border-color:var(--brand)">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div>
            <span class="badge ok">${t(w("prof_staff_badge"))}</span>
            <h3 style="margin:8px 0 4px">${t(w(Y?"prof_staff_title_admin":"home_btn_teacher"))}</h3>
            <p class="small muted" style="margin:0">
              ${t(w(Y?"prof_staff_desc_admin":"prof_staff_desc_teacher"))}
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${ha} <span>${t(w("home_btn_teacher"))}</span>
            </button>
            ${Y?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${fa} <span>${t(w("home_btn_admin"))}</span>
                   </button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Статистика обучения -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">${t(w("home_lessons_passed"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${v.size}</div>
        <div class="small muted">${t(w("prof_golden_lessons"))}: <b>${_.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(w("prof_vocab_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--ok);margin:4px 0">${y}</div>
        <div class="small muted">${t(w("prof_vocab_sub"))}: <b>${$}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(w("prof_exams_title"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${M}</div>
        <div class="small muted">${t(w("prof_exams_sub"))}: <b>${R.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(w("prof_activity_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${s?.streak??0} ${t(w("home_unit_days"))}</div>
        <div class="small muted">${t(w("prof_activity_sub").replace("{x}",String(s?.xp??0)).replace("{t}",String(I)))}</div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">${t(w("prof_achievements"))}</h3>
        <span class="badge ok">${t(w("prof_opened_of"))}: ${E.filter(z=>z.unlocked).length} / ${E.length}</span>
      </div>
      <div class="ach-grid">
        ${E.map(z=>`
          <div class="ach-chip ${z.unlocked?"unlocked":""}">
            <div class="ach-dot">${z.unlocked?"✓":"•"}</div>
            <div>
              <div class="ach-title">${t(z.title)}</div>
              <div class="small muted">${t(z.sub)}</div>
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
          <span style="font-size:18px;font-weight:800">${t(w("prof_history_title"))}</span>
          <span class="badge">${T.length} ▾</span>
        </summary>
        <div style="margin-top:12px">
          ${T.length===0&&R.length===0?`<p class="small muted" style="margin:0">${t(w("prof_history_empty"))}</p>`:`
            <div class="list-stack" id="cab-history-list">
              ${T.map((z,F)=>{const G=new Date(z.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                    <div class="admin-item-row" ${F>=5?'data-hist-extra="1" style="display:none;padding:10px 12px"':'style="padding:10px 12px"'}>
                      <div>
                        <b>${t(L(z.source))}</b>
                        <div class="small muted">${t(G)}</div>
                      </div>
                      <span class="badge ok">+${z.amount} XP</span>
                    </div>
                  `}).join("")}
            </div>
            ${T.length>5?`<button type="button" class="btn outline sm" id="cab-history-more" style="margin-top:10px;width:100%">Показать все (${T.length})</button>`:""}
          `}
        </div>
      </details>
    </section>
  `,i.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),i.querySelector("#cab-history-more")?.addEventListener("click",z=>{i.querySelectorAll('[data-hist-extra="1"]').forEach(F=>{F.style.display=""}),z.currentTarget.remove()});const X=i.querySelector("#student-groups-hw-slot");X&&await Hn(X,{studentId:e.userId,harakatMode:s?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}function de(i){const e=[...i];for(let s=e.length-1;s>0;s--){const a=Math.floor(Math.random()*(s+1));[e[s],e[a]]=[e[a],e[s]]}return e}function js(i){return(i||"").trim().split(/\s+/).map(e=>e.replace(/^[.,!?:;،؛؟«»"()[\]…–—-]+|[.,!?:;،؛؟«»"()[\]…–—-]+$/g,"").trim()).filter(e=>e.length>0&&/[\u0600-\u06FF]/.test(e))}function Fs(i,e,s,a=3){const d=s==="ru"?i.ru.trim().toLowerCase():Se(i.ar_vocalized),n=new Set([d]),r=[];for(const o of de(e)){const c=(s==="ru"?o.ru:o.ar_vocalized).trim();if(!c)continue;const u=s==="ru"?c.toLowerCase():Se(c);if(!(!u||n.has(u))&&(n.add(u),r.push(c),r.length>=a))break}return r}function Vn(i,e,s=3){const a=i.ru.trim().toLowerCase(),d=new Set([a]),n=[];for(const r of de(e)){const o=(r.ru||"").trim();if(!o)continue;const c=o.toLowerCase();if(!d.has(c)&&(d.add(c),n.push(o),n.length>=s))break}return n}function Bs(i,e){const s=y=>q(e,y),a=i.lesson.id,d=i.lesson.lesson_type==="alphabet"||i.lines.length<2,n=d?10:12,r=i.words.filter(y=>y.ar_vocalized?.trim()&&y.ru?.trim()),o=i.lines.filter(y=>y.ar_vocalized?.trim()&&y.ru?.trim()),c=i.exercises.filter(y=>y.type!=="pronunciation_repeat"&&y.type!=="listening_comprehension");let u=-1e3;const m=()=>--u,l=[],h=new Set,p=new Set,f=new Set,v=new Set,_=y=>{const $=Fs(y,r,"ru",3);return $.length<2?null:(h.add(y.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"listening",type:"listen_pick",prompt_ru:s("fc_listen_word"),prompt_ar:y.ar_vocalized,audio_url:y.audio_url,payload:{tts_text:y.ar_vocalized,options:[y.ru.trim(),...$],correct:0},explanation:`${y.ar_vocalized} — ${y.ru.trim()}`,difficulty:1,is_exam_pool:!1,status:"published",sort:0})},b=y=>{const $=Fs(y,r,"ar_vocalized",3);return $.length<2?null:(p.add(y.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"grammar_vocab",type:"ru2ar",prompt_ru:s("fc_ru2ar_word").replace("{meaning}",y.ru.trim()),prompt_ar:null,audio_url:null,payload:{options:[y.ar_vocalized.trim(),...$],correct:0},explanation:`${y.ar_vocalized} — ${y.ru.trim()}`,difficulty:1,is_exam_pool:!1,status:"published",sort:0})},S=y=>{const $=js(y.ar_vocalized);return $.length<3||$.length>8?null:(f.add(y.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"writing",type:"build_sentence",prompt_ru:s("fc_build_phrase").replace("{meaning}",y.ru.trim()),prompt_ar:null,audio_url:null,payload:{target_tokens:$,distractors:[]},explanation:`${y.ar_vocalized} — ${y.ru.trim()}`,difficulty:2,is_exam_pool:!1,status:"published",sort:0})},k=y=>{const $=Vn(y,o,3);return $.length<2?null:(f.add(y.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"listening",type:"listen_pick",prompt_ru:s("fc_listen_phrase"),prompt_ar:y.ar_vocalized,audio_url:y.audio_url,payload:{tts_text:y.ar_vocalized,options:[y.ru.trim(),...$],correct:0},explanation:`${y.ar_vocalized} — ${y.ru.trim()}`,difficulty:2,is_exam_pool:!1,status:"published",sort:0})};if(d){for(const $ of de(r)){if(h.size>=2)break;const R=_($);R&&l.push(R)}const y=de(r).filter($=>!h.has($.id));for(const $ of[...y,...de(r)]){if(p.size>=2)break;if(p.has($.id))continue;const R=b($);R&&l.push(R)}for(const $ of de(c)){if(l.length>=n)break;v.add($.id),l.push($)}}else{const y=[...de(r.filter(C=>!!C.audio_url)),...de(r.filter(C=>!C.audio_url))];for(const C of y){if(h.size>=3)break;if(h.has(C.id))continue;const w=_(C);w&&l.push(w)}const $=[...de(r.filter(C=>!h.has(C.id))),...de(r.filter(C=>h.has(C.id)))];for(const C of $){if(p.size>=3)break;if(p.has(C.id))continue;const w=b(C);w&&l.push(w)}let R=0;const M=de(o.filter(C=>{const w=js(C.ar_vocalized).length;return w>=3&&w<=8}));for(const C of M){if(R>=2)break;const w=S(C);w&&(l.push(w),R++)}const T=[...de(o.filter(C=>!f.has(C.id)&&!!C.audio_url)),...de(o.filter(C=>!f.has(C.id)&&!C.audio_url)),...de(o.filter(C=>f.has(C.id)))];for(const C of T){const w=k(C);if(w){l.push(w);break}}const I=new Set(["grammar_choice","reading_comprehension","dialog_comprehension","fill_blank","translate_sentence","matching"]),j=[...de(c.filter(C=>I.has(C.type))),...de(c.filter(C=>!I.has(C.type)))];let N=0;for(const C of j){if(N>=3||l.length>=n)break;v.add(C.id),l.push(C),N++}}for(const y of de(c)){if(l.length>=n)break;v.has(y.id)||(v.add(y.id),l.push(y))}for(const y of de(r)){if(l.length>=n)break;if(!h.has(y.id)){const $=_(y);$&&l.push($)}if(l.length>=n)break;if(!p.has(y.id)){const $=b(y);$&&l.push($)}}for(const y of de(o)){if(l.length>=n)break;if(f.has(y.id))continue;const $=k(y);$&&l.push($)}return de(l)}function pe(i,e){let s=q(document.documentElement.lang,i);if(e)for(const[a,d]of Object.entries(e))s=s.replace(`{${a}}`,d);return s}class Gn{selectedIndex=0;selectedForm="isolated";mount(e,s){const a=s.letters??[],d=s.harakat??[],n=s.audio_map??{};if(!a.length){e.innerHTML=`<p class="muted">${t(pe("alpha_empty"))}</p>`;return}const r=()=>{const o=a[this.selectedIndex]||a[0],c=[["isolated",pe("alpha_form_isolated")],["initial",pe("alpha_form_initial")],["medial",pe("alpha_form_medial")],["final",pe("alpha_form_final")]],u=o.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${a.map((l,h)=>`
            <button type="button" class="alpha-tab ${h===this.selectedIndex?"active":""}" data-letter-idx="${h}">
              <span class="ar alpha-tab-char">${t(l.char)}</span>
              <span>${t(l.name_ru)}</span>
            </button>
          `).join("")}
        </div>

        <div class="card alpha-spotlight">
          <div class="alpha-main">
            <div class="alpha-glyph-box">
              <div class="ar alpha-big-glyph">${t(o.char)}</div>
              <button type="button" class="btn outline sm" data-speak="${t(o.name_ar)}">
                ${re} <span>${t(o.name_ru)} (${t(o.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${o.connects_left?"ok":"warn"}">
                  ${t(o.connects_left?pe("alpha_connects_both"):pe("alpha_no_connect_left"))}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">${t(pe("alpha_sound_prefix"))}: ${t(o.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${t(o.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">${t(pe("alpha_positions_title"))}</div>
              <div class="forms-grid">
                ${c.map(([l,h])=>`
                  <button type="button" class="form-box ${this.selectedForm===l?"active":""}" data-form-key="${l}">
                    <span class="ar form-glyph">${t(o.forms[l])}</span>
                    <span class="small muted">${t(h)}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">${t(pe("alpha_syllables_title"))}</div>
              <div class="row">
                ${o.syllables.map(l=>`
                  <button type="button" class="syllable-btn" data-speak="${t(l)}">
                    <span class="ar">${t(l)}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top:14px">
          <div class="row" style="justify-content:space-between;margin-bottom:10px">
            <div>
              <h3 style="margin:0">${t(pe("alpha_tracing_title"))}</h3>
              <p class="small muted" style="margin:2px 0 0">${t(pe("alpha_tracing_hint",{g:u}))}</p>
            </div>
            <div class="row">
              <button type="button" class="btn outline sm" id="canvas-clear">${t(pe("alpha_clear_sheet"))}</button>
            </div>
          </div>
          <div class="canvas-wrap">
            <canvas id="trace-canvas" width="640" height="220"></canvas>
          </div>
        </div>

        ${d.length?`
          <h3 style="margin:22px 0 10px">${t(pe("alpha_harakat_title"))}</h3>
          <div class="grid" style="margin-top:0">
            ${d.map(l=>`
              <div class="card">
                <div class="row" style="justify-content:space-between">
                  <b>${t(l.name)}</b>
                  <button type="button" class="syllable-btn sm" data-speak="${t(l.sample)}">
                    <span class="ar">${t(l.sample)}</span>
                  </button>
                </div>
                <p class="small muted" style="margin:8px 0 0">${t(l.desc)}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      `,e.querySelectorAll("[data-letter-idx]").forEach(l=>{l.addEventListener("click",()=>{this.selectedIndex=Number(l.dataset.letterIdx||0),this.selectedForm="isolated",r()})}),e.querySelectorAll("[data-form-key]").forEach(l=>{l.addEventListener("click",()=>{this.selectedForm=l.dataset.formKey||"isolated",r()})}),e.querySelectorAll("[data-speak]").forEach(l=>{l.addEventListener("click",()=>{const h=l.dataset.speak||"";K.speakArabic(h,"m",n[h]||null)})});const m=e.querySelector("#trace-canvas");m&&(this.initTracingCanvas(m,u),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(m,u)}))};r()}initTracingCanvas(e,s){const a=e.getContext("2d");if(!a)return;const d=e.width,n=e.height;a.clearRect(0,0,d,n),a.save(),a.strokeStyle="rgba(15, 110, 86, 0.25)",a.setLineDash([8,6]),a.lineWidth=2,a.beginPath(),a.moveTo(32,n*.68),a.lineTo(d-32,n*.68),a.stroke(),a.setLineDash([]),a.fillStyle="rgba(15, 110, 86, 0.55)",a.font="600 13px Manrope, sans-serif",a.textAlign="right",a.fillText(pe("alpha_rtl_arrow"),d-36,26),a.fillStyle="rgba(15, 110, 86, 0.16)",a.font='700 126px "Noto Naskh Arabic", "Amiri", serif',a.textAlign="center",a.textBaseline="alphabetic",a.direction="rtl",a.fillText(s,d/2,n*.68),a.restore();let r=!1;const o=u=>{const m=e.getBoundingClientRect();return{x:(u.clientX-m.left)*e.width/m.width,y:(u.clientY-m.top)*e.height/m.height}};e.onpointerdown=u=>{r=!0,e.setPointerCapture(u.pointerId);const m=o(u);a.strokeStyle="#0f6e56",a.lineWidth=7,a.lineCap="round",a.lineJoin="round",a.beginPath(),a.moveTo(m.x,m.y)},e.onpointermove=u=>{if(!r)return;const m=o(u);a.lineTo(m.x,m.y),a.stroke()};const c=()=>{r=!1};e.onpointerup=c,e.onpointercancel=c}}class Kn{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;cardDirection="ar2tr";exercisesSubMode="regular";playingSectionId=null;activeLineId=null;mount(e,s){this.harakat=s.initialHarakat,this.tab="main",this.rootFilter=null,this.exercisesSubMode="regular";const{bundle:a}=s,d=a.lesson.lesson_type==="alphabet",n=a.sections.some(h=>h.kind==="dialog"),r=a.sections.some(h=>h.kind==="text")||a.lesson.lesson_type==="reading",o=O.prefs.lang,c=h=>q(o,h),u=c(d?"les_tab_alphabet":r&&!n?"les_tab_reading":r&&n?"les_tab_dialog_text":"les_tab_dialog"),m=new Map(s.characters.map(h=>[h.id,h])),l=()=>{K.stop(),Ee(),this.playingSectionId=null,this.activeLineId=null;const h=[["main",u],["vocabulary",`${c("les_tab_vocab")} (${a.words.length})`],...a.words.length>0?[["cards",c("les_tab_cards")]]:[],["grammar",c("les_tab_grammar")],["exercises",`${c("les_tab_exercises")} (${a.exercises.length})`],["final_check",c("les_tab_final")]];e.innerHTML=`
        <div class="lesson-topbar">
          <button type="button" class="btn outline sm" id="lesson-back">${t(c("les_back"))}</button>
          <div class="row">
            <div class="seg-group" role="group">
              ${[["full",c("les_harakat_full")],["endings",c("les_harakat_endings")],["plain",c("les_harakat_plain")]].map(([f,v])=>`<button type="button" class="seg-btn ${this.harakat===f?"active":""}" data-harakat="${f}">${t(v)}</button>`).join("")}
            </div>
            <button type="button" class="seg-btn ${this.showTranslation?"active":""}" id="toggle-tr">
              ${t(this.showTranslation?c("les_tr_on"):c("les_tr_off"))}
            </button>
          </div>
        </div>

        <section class="card lesson-banner">
          <div class="row" style="justify-content:space-between">
            <span class="badge ok">${t(c(d?"les_tab_alphabet":r&&!n?"les_tab_reading":"les_main_course"))} · ~${a.lesson.estimated_min} ${t(c("study_min"))}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${t(a.lesson.title)}</h1>
          ${a.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${t(te(a.lesson.title_ar,this.harakat))}</div>`:""}
          ${a.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${t(a.lesson.summary)}</p>`:""}
        </section>

        ${a.sources.length?this.renderIslamicSources(a.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${h.map(([f,v])=>`<button type="button" class="ltab ${this.tab===f?"active":""}" data-ltab="${f}">${v}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{K.stop(),Ee(),s.onBack()}),e.querySelectorAll("[data-harakat]").forEach(f=>{f.addEventListener("click",()=>{this.harakat=f.dataset.harakat||"full",l()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,l()}),e.querySelectorAll("[data-ltab]").forEach(f=>{f.addEventListener("click",()=>{this.tab=f.dataset.ltab||"main",l()})}),e.querySelectorAll("[data-speak-source]").forEach(f=>{f.addEventListener("click",()=>{const v=f.dataset.speakSource||"",_=f.dataset.sourceAudio||null,b=f.dataset.sourceType==="quran";K.speakArabic(v,"m",_,!b)})});const p=e.querySelector("#lesson-tab-body");if(p)if(this.tab==="main")if(d){const f=a.sections.find(v=>v.kind==="alphabet");new Gn().mount(p,f?.config||{})}else this.renderDialogs(p,a,m);else if(this.tab==="vocabulary")this.renderVocabulary(p,a,s.studentId,s);else if(this.tab==="cards")new _a().mount(p,{words:a.words,harakatMode:this.harakat,studentId:s.studentId,initialDirection:this.cardDirection,onDirectionChange:f=>{this.cardDirection=f}});else if(this.tab==="grammar")this.renderGrammar(p,a);else if(this.tab==="exercises"){const f=a.exercises.filter(_=>_.type!=="listening_comprehension"),v=a.exercises.filter(_=>_.type==="listening_comprehension");v.length===0?new Re().mount(p,{exercises:f,harakatMode:this.harakat,finalCheckMode:!1}):this.renderExercisesWithListening(p,f,v,s)}else this.tab==="final_check"&&this.renderFinalCheck(p,s)};l()}renderIslamicSources(e){return e.map(s=>{let a=s.title;const d=O.prefs.lang;if(s.source_type==="quran"&&s.surah_name_ru&&s.ayah_from){const n=s.ayah_to&&s.ayah_to!==s.ayah_from?`${s.ayah_from}–${s.ayah_to}`:`${s.ayah_from}`;a=q(d,"les_quran_cite").replace("{num}",String(s.surah_number??"")).replace("{name}",s.surah_name_ru).replace("{ayah}",n)}else if(s.source_type==="hadith"&&s.collection_name){const n=s.authenticity_grade==="sahih"?q(d,"les_hadith_sahih"):s.authenticity_grade||"";a=q(d,"les_hadith_cite").replace("{col}",s.collection_name).replace("{num}",s.hadith_number?`, № ${s.hadith_number}`:"").replace("{grade}",n)}return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">${t(q(O.prefs.lang,"les_source_verified"))}</span>
                ${s.source_type==="quran"?`<span class="badge">${t(q(O.prefs.lang,"les_reciter_husary"))}</span>`:""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${t(s.ar_text)}"
                data-source-audio="${t(s.audio_url||"")}"
                data-source-type="${t(s.source_type)}"
              >
                ${re} <span>${t(q(O.prefs.lang,"les_listen"))}</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${t(te(s.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${t(s.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${t(a)}</div>
          </aside>
        `}).join("")}renderDialogs(e,s,a){const d=s.sections.filter(u=>u.kind==="dialog"||u.kind==="text"),n=s.lesson.lesson_type==="reading",r=d.length>0?d.map(u=>({id:u.id,kind:u.kind==="text"||n?"text":"dialog",title:u.title,titleAr:u.title_ar,lines:s.lines.filter(m=>m.section_id===u.id)})):[{id:0,kind:n?"text":"dialog",title:n?"Текст для чтения":"Диалог урока",titleAr:null,lines:s.lines}],o=r.every(u=>u.kind==="text"),c=()=>{const u=O.prefs.lang,m=l=>q(u,l);e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${t(m(o?"les_reading_hint":"les_dialog_hint"))}
        </p>
        ${r.map(l=>l.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${t(l.title)}</h3>
                      ${l.titleAr?`<div class="ar small muted">${t(te(l.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">${t(m("les_tr_paragraph"))}</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">${t(m("les_tr_sentences"))}</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===l.id?"gold":""}" data-play-scene="${l.id}">
                        ${this.playingSectionId===l.id?`${vt} <span>${t(m("les_stop"))}</span>`:`${bt} <span>${t(m("les_play_all_text"))}</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${l.lines.map((h,p)=>`
                            <div class="reading-sentence-row ${this.activeLineId===h.id?"speaking":""}" data-line-id="${h.id}">
                              <div class="reading-sentence-num">${p+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${t(te(h.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${t(h.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${l.lines.map(h=>`<span class="reading-sentence ${this.activeLineId===h.id?"speaking":""}" data-line-id="${h.id}" title="Нажмите, чтобы прослушать это предложение">${t(te(h.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>${t(m("les_tr_divider"))}</span></div>
                        <div class="reading-tr-prose">
                          ${l.lines.map(h=>`<span class="reading-tr-sentence ${this.activeLineId===h.id?"speaking":""}" data-line-id="${h.id}">${t(h.ru)}</span>`).join(" ")}
                        </div>
                      `:""}
                    </div>
                  `}
                </article>
              `:`
              <div class="card" style="margin-bottom:16px">
                <div class="row" style="justify-content:space-between;margin-bottom:14px">
                  <div>
                    <h3 style="margin:0">${t(l.title)}</h3>
                    ${l.titleAr?`<div class="ar small muted">${t(te(l.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===l.id?"gold":""}" data-play-scene="${l.id}">
                    ${this.playingSectionId===l.id?`${vt} <span>${t(m("les_stop"))}</span>`:`${bt} <span>${t(m("les_play_all_dialog"))}</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${l.lines.map(h=>{const p=h.character_id?a.get(h.character_id):void 0,f=p?.name_ru||"",v=h.speaker_name_ar||p?.name_ar||"",_=this.activeLineId===h.id;return`
                        <div class="dlg-line slot-${h.speaker_slot} ${_?"speaking":""}" data-line-id="${h.id}">
                          <div class="dlg-avatar slot-${h.speaker_slot}">
                            <span class="ar">${t((v||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${t(f)}</span>
                              ${v?`<span class="ar small muted">${t(te(v,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${t(te(h.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${t(h.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(l=>{l.addEventListener("click",()=>{this.readingTrMode=l.dataset.trMode||"paragraph",c()})}),e.querySelectorAll("[data-line-id]").forEach(l=>{l.addEventListener("click",()=>{const h=Number(l.dataset.lineId),p=s.lines.find(f=>f.id===h);p&&(this.playingSectionId=null,this.activeLineId=p.id,c(),K.speakArabic(p.ar_vocalized,p.voice,p.audio_url).then(()=>{this.activeLineId===p.id&&(this.activeLineId=null,c())}))})}),e.querySelectorAll("[data-play-scene]").forEach(l=>{l.addEventListener("click",()=>{const h=Number(l.dataset.playScene);if(this.playingSectionId===h){K.stop(),this.playingSectionId=null,this.activeLineId=null,c();return}const p=r.find(f=>f.id===h);p&&(this.playingSectionId=h,K.playDialogSequence(p.lines,f=>{this.activeLineId=f,f===null&&(this.playingSectionId=null),c()}))})})};c()}renderVocabulary(e,s,a,d){const n=[...new Set(s.words.map(l=>l.root).filter(l=>!!l))],r=this.rootFilter?s.words.filter(l=>l.root===this.rootFilter):s.words,o=et(),c=d?.practicedWordIds??new Set,u=s.words.filter(l=>c.has(l.id)).length,m=l=>q(O.prefs.lang,l);e.innerHTML=`
      ${s.words.length>0&&d?.onPracticeLessonWords?`
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <b>${t(m("les_vocab_practice_title"))}</b>
            <div class="small muted"><b>${u}</b> / <b>${s.words.length}</b> (≥ 70%)</div>
          </div>
          <button type="button" class="btn sm" id="lesson-practice-words">${t(m("les_vocab_practice_btn"))}</button>
        </div>
      `:""}
      ${n.length?`
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">${t(m("les_roots_nav"))}</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter===null?"active":""}" data-root="">${t(m("srs_filter_all"))} (${s.words.length})</button>
            ${n.map(l=>`<button type="button" class="seg-btn ${this.rootFilter===l?"active":""}" data-root="${t(l)}"><span class="ar">${t(l)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${r.map(l=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${l.part_of_speech?`<span class="badge">${t(St(l.part_of_speech))}</span>`:""}
                ${l.gender?`<span class="badge">${t(q(O.prefs.lang,l.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
                ${c.has(l.id)?`<span class="badge ok">${t(m("les_in_practice"))}</span>`:""}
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

            <div class="ar vocab-ar">${t(te(l.ar_vocalized,this.harakat))}</div>
            ${l.transcription?`<div class="small muted">[${t(kt(l.transcription,O.prefs.lang))}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${t(l.ru)}</div>`:""}

            <div class="vocab-meta">
              ${l.plural_ar?`<div><span class="muted">${t(m("srs_plural"))}:</span> <span class="ar" style="font-size:18px">${t(te(l.plural_ar,this.harakat))}</span></div>`:""}
              ${l.root?`<div><span class="muted">${t(m("srs_root"))}:</span> <button type="button" class="link-chip ar" data-root="${t(l.root)}">${t(l.root)}</button></div>`:""}
            </div>

            ${l.grammar_notes?`<p class="small muted" style="margin:8px 0 0" dir="ltr">${this.renderMixedArabic(l.grammar_notes)}</p>`:""}

            ${l.examples.length?`
              <div class="vocab-examples">
                ${l.examples.map(h=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${t(h.ar_vocalized)}" data-speak-we-url="${t(h.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${t(te(h.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${re}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${t(h.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{d?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(l=>{l.addEventListener("click",()=>{const h=l.dataset.root||"";this.rootFilter=h||null,this.renderVocabulary(e,s,a,d)})}),e.querySelectorAll("[data-fav-word]").forEach(l=>{l.addEventListener("click",async()=>{const h=Number(l.dataset.favWord),p=await es(a,h,o.has(h));p?o.add(h):o.delete(h),l.textContent=p?"★":"☆",l.classList.toggle("fav-active",p)})}),e.querySelectorAll("[data-speak-word]").forEach(l=>{l.addEventListener("click",()=>{const h=Number(l.dataset.speakWord),p=s.words.find(f=>f.id===h);p&&K.speakArabic(p.ar_vocalized,"m",p.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(l=>{l.addEventListener("click",()=>{const h=l.dataset.speakWe||"",p=l.dataset.speakWeUrl||null;K.speakArabic(h,"m",p)})})}renderGrammar(e,s){if(!s.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=s.grammar.map(a=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${t(a.title)}</h2>
        ${a.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${t(a.title_ar)}</div>`:""}
        <div class="gram-prose">${Ta(a.explanation_md)}</div>

        ${(a.tables_json||[]).map(d=>`
          <div class="table-wrap" style="margin-top:16px">
            ${d.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${t(d.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${d.headers.map(n=>`<th>${t(n)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${d.rows.map(n=>`<tr>${n.map(r=>{const o=/[\u0600-\u06FF]/.test(r),c=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(r);return o&&!c?`<td class="ar" dir="rtl" style="font-size:20px">${t(te(r,this.harakat))}</td>`:o?`<td dir="ltr">${this.renderMixedArabic(r)}</td>`:`<td>${t(r)}</td>`}).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(a.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">${t(q(O.prefs.lang,"les_gram_compare"))}</h3>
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
          <h3 style="margin:18px 0 8px">${t(q(O.prefs.lang,"les_gram_examples"))}</h3>
          <div class="list-stack">
            ${a.examples_json.map(d=>`
              <div class="gram-example" data-speak-gram="${t(d.ar)}" data-speak-gram-url="${t(d.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${t(te(d.ar,this.harakat))}</div>
                  <span class="muted">${re}</span>
                </div>
                <div class="muted small">${t(d.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(a=>{a.addEventListener("click",()=>{K.speakArabic(a.dataset.speakGram||"","m",a.dataset.speakGramUrl||null)})})}renderExercisesWithListening(e,s,a,d){const n=()=>{Ee(),K.stop();const r=O.prefs.lang,o=h=>q(r,h),c=a[0],u=as(c),m=u?He()[u.code]:void 0;e.innerHTML=`
        <div class="lc-lesson-subnav">
          <button type="button" class="seg-btn ${this.exercisesSubMode==="regular"?"active":""}" data-ex-sub="regular">
            ${t(o("les_tab_exercises"))} (${s.length})
          </button>
          <button type="button" class="seg-btn ${this.exercisesSubMode==="listening"?"active":""}" data-ex-sub="listening">
            🎧 ${t(o("lc_lesson_tab"))}${m?` · ✓ ${m.bestCorrect}/${m.total}`:""}
          </button>
        </div>
        <div id="lesson-ex-sub-slot" style="margin-top:14px"></div>
      `,e.querySelectorAll("[data-ex-sub]").forEach(h=>{h.addEventListener("click",()=>{const p=h.dataset.exSub==="listening"?"listening":"regular";p!==this.exercisesSubMode&&(this.exercisesSubMode=p,n())})});const l=e.querySelector("#lesson-ex-sub-slot");l&&(this.exercisesSubMode==="listening"?new ya().mount(l,{exercise:c,harakatMode:this.harakat,studentId:d.studentId,onProfileUpdated:d.onProgressUpdated,onChecked:()=>{const h=e.querySelector('[data-ex-sub="listening"]'),p=u?He()[u.code]:void 0;h&&p&&(h.textContent=`🎧 ${o("lc_lesson_tab")} · ✓ ${p.bestCorrect}/${p.total}`)}}):new Re().mount(l,{exercises:s,harakatMode:this.harakat,finalCheckMode:!1}))};n()}renderFinalCheck(e,s){const a=O.prefs.lang,d=c=>q(a,c);let n=Bs(s.bundle,a);e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">${t(d("les_final_title"))}</h3>
        <p class="small muted" style="margin:0 0 6px">${t(d("les_final_desc"))}</p>
        <p class="small muted" style="margin:0 0 12px">
          ≥ <b>${he}%</b> (≥ <b>90%</b> — ${t(d("study_golden"))})
        </p>
        <button type="button" class="btn gold" id="start-final-check">${t(d("les_final_start"))} (${n.length})</button>
      </div>
      <div id="final-runner-slot"></div>
    `;const r=c=>{const u=e.querySelector("#final-runner-slot");if(!u)return;const m=c?n:Bs(s.bundle,O.prefs.lang);n=m,new Re().mount(u,{exercises:m,harakatMode:this.harakat,finalCheckMode:!0,onRestart:()=>r(!1),onComplete:async(l,h)=>{await Ma(s.studentId,s.bundle.lesson.id,l,h.map(_=>({prompt:_.prompt,yours:_.yours,expected:_.expected}))),await s.onProgressUpdated();const p=l>=he,f=O.prefs.lang,v=document.createElement("div");v.className="card",v.style.marginBottom="14px",v.style.borderColor=p?"var(--ok)":"var(--danger)",v.innerHTML=`
            <span class="badge ${p?"ok":"danger-badge"}">
              ${t((p?q(f,"les_passed_badge"):q(f,"les_failed_badge")).replace("{pct}",String(l)).replace("{need}",String(he)))}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${t((p?q(f,"les_passed_desc"):q(f,"les_failed_desc")).replace("{need}",String(he)))}
            </p>
            <div class="row" style="gap:8px">
              ${s.bundle.words.length>0&&s.onPracticeLessonWords?`<button type="button" class="btn sm" id="final-practice-words">${t(q(f,"les_practice_words_btn"))}</button>`:""}
              <button type="button" class="btn outline sm" id="final-back-module">${t(q(f,"les_back_module_btn"))}</button>
            </div>
          `,u.prepend(v),v.querySelector("#final-practice-words")?.addEventListener("click",()=>{s.onPracticeLessonWords?.()}),v.querySelector("#final-back-module")?.addEventListener("click",()=>{K.stop(),s.onBack()})}})};let o=!1;e.querySelector("#start-final-check")?.addEventListener("click",()=>{r(!o),o=!0})}renderMixedArabic(e){const s=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;let a="",d=0;for(const n of e.matchAll(s)){const r=n.index??0;r>d&&(a+=t(e.slice(d,r))),a+=`<span class="ar-inline" dir="rtl">${t(te(n[0],this.harakat))}</span>`,d=r+n[0].length}return d<e.length&&(a+=t(e.slice(d))),a}renderCompareSide(e){const s=/[\u0600-\u06FF]/.test(e),a=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(e);return s&&!a?`<div class="ar" dir="rtl" style="font-size:20px">${t(te(e,this.harakat))}</div>`:s?`<div dir="ltr" style="font-size:15px;line-height:1.5">${this.renderMixedArabic(e)}</div>`:`<div style="font-size:15px">${t(e)}</div>`}}const Ds='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',Qn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';function wa(i){return`ar_inbox_cache_${i}`}function Jn(i){try{const e=localStorage.getItem(wa(i));if(!e)return null;const s=JSON.parse(e);return Array.isArray(s)?s:null}catch{return null}}function Te(i,e){try{localStorage.setItem(wa(i),JSON.stringify(e))}catch{}}async function $a(i){document.getElementById("ar-notif-backdrop")?.remove();const e=Jn(i.studentId);let s=e?[...e]:[];const a=document.createElement("div");a.id="ar-notif-backdrop",a.className="settings-backdrop",a.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top" aria-label="Закрыть">✕</button>
      </div>
      <div id="notif-body-slot"></div>
    </div>
  `;const d=()=>{a.remove()};a.addEventListener("click",o=>{o.target===a&&d()}),a.querySelector("#notif-close-top")?.addEventListener("click",d);const n=a.querySelector("#notif-body-slot");if(!n)return;const r=(o=!1)=>{const c=s.filter(u=>!u.read_at).length;if(i.onUnreadChanged(c),o&&s.length===0){n.innerHTML=`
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
        ${s.map(u=>{const m=!u.read_at;return`
              <div
                class="notif-card ${m?"unread":""}"
                data-notif-id="${t(u.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${m?"var(--brand)":"var(--border)"};background:${m?"var(--brand-soft)":"var(--bg)"}"
              >
                <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
                  <div class="row" style="gap:6px;flex-wrap:wrap;min-width:0">
                    ${m?'<span class="badge ok">Новое</span>':""}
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
                    >${Qn}</button>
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
    `,n.querySelector("#notif-done-btn")?.addEventListener("click",d),n.querySelector("#notif-read-all")?.addEventListener("click",async()=>{const u=new Date().toISOString();s=s.map(m=>({...m,read_at:m.read_at||u})),Te(i.studentId,s),r(),ie()&&await Fi().catch(()=>{})}),n.querySelector("#notif-clear-all")?.addEventListener("click",async()=>{s=[],Te(i.studentId,s),r(),ie()&&await Di().catch(()=>{})}),n.querySelectorAll("[data-del-notif]").forEach(u=>{u.addEventListener("click",async m=>{m.stopPropagation();const l=u.dataset.delNotif||"";l&&(s=s.filter(h=>h.message_id!==l),Te(i.studentId,s),r(),ie()&&await Bi(l).catch(()=>{}))})}),n.querySelectorAll("[data-notif-id]").forEach(u=>{u.addEventListener("click",async()=>{const m=u.dataset.notifId||"",l=s.find(h=>h.message_id===m);l&&!l.read_at&&(l.read_at=new Date().toISOString(),Te(i.studentId,s),r(),ie()&&await Ot(m).catch(()=>{}))})}),n.querySelectorAll("[data-goto-hw]").forEach(u=>{u.addEventListener("click",async m=>{m.stopPropagation();const l=u.dataset.gotoHw||"",h=s.find(p=>p.message_id===l);h&&!h.read_at&&(h.read_at=new Date().toISOString(),Te(i.studentId,s)),i.onUnreadChanged(s.filter(p=>!p.read_at&&p.message_id!==l).length),d(),ie()&&Ot(l).catch(()=>{}),i.onOpenHomework()})}),n.querySelectorAll("[data-goto-live]").forEach(u=>{u.addEventListener("click",async m=>{m.stopPropagation();const l=u.dataset.gotoLive||"",h=s.find(p=>p.message_id===l);h&&!h.read_at&&(h.read_at=new Date().toISOString(),Te(i.studentId,s)),i.onUnreadChanged(s.filter(p=>!p.read_at&&p.message_id!==l).length),d(),ie()&&Ot(l).catch(()=>{}),i.onOpenLive&&i.onOpenLive()})})};if(r(e===null&&ie()),document.body.appendChild(a),!!ie())try{const o=await ji(i.studentId),c=JSON.stringify(s),u=JSON.stringify(o);s=o,Te(i.studentId,s),a.isConnected&&(e===null||c!==u)?r(!1):i.onUnreadChanged(s.filter(m=>!m.read_at).length)}catch(o){if(e===null&&a.isConnected){const c=String(o?.message||"").toLowerCase();!ie()||c.includes("load failed")||c.includes("failed to fetch")?r(!1):(n.innerHTML=`
          <p class="small muted">Не удалось загрузить уведомления: ${t(o.message)}</p>
          <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
        `,n.querySelector("#notif-done-btn")?.addEventListener("click",d))}}}function Xn(i,e){const s=O.prefs.lang,a=b=>q(s,b),d=e.overview,n=e.progression,r=d?.lessons??[],o=d?.chapters??[],c=d?.modules??[],u=d?.levels??[];let m=e.selectedLevelId;if(m===null||!u.some(b=>b.id===m)){const b=e.profile?.current_level_id?u.find(y=>y.id===e.profile?.current_level_id&&(!n||n.unlockedLevelIds.has(y.id))):void 0,S=u.find(y=>c.some($=>$.level_id===y.id)&&(!n||n.unlockedLevelIds.has(y.id))),k=u.find(y=>c.some($=>$.level_id===y.id));m=(b??S??k??u[0])?.id??null}const l=e.activeModuleId!==null?c.find(b=>b.id===e.activeModuleId):void 0,h=l?n?.modules.get(l.id):void 0;if(l&&(!h||h.unlocked)){const b=u.find(M=>M.id===l.level_id),S=o.filter(M=>M.module_id===l.id),k=S.flatMap(M=>r.filter(T=>T.chapter_id===M.id)),y=k.filter(M=>!!n?.lessons.get(M.id)?.passed).length,$=k.length>0?Math.round(y/k.length*100):0,R=Array.isArray(l.objectives)?l.objectives:[];i.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">${t(a("study_all_modules"))}</button>
        <div class="row" style="gap:8px">
          ${b?`<span class="badge">${t(b.code)} · ${t(b.title)}</span>`:""}
          <span class="badge ok">${t(a("study_credited"))}: ${y}/${k.length} (${$}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${t(l.title)}</h1>
        ${l.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${t(l.title_ar)}</div>`:""}
        ${l.description?`<p class="small muted" style="margin:8px 0 0">${t(l.description)}</p>`:""}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${$}%"></div>
        </div>
        ${R.length>0&&s==="ru"?`
          <details class="mod-objectives">
            <summary class="small">${t(a("study_objectives"))} (${R.length})</summary>
            <ul>
              ${R.map(M=>`<li class="small muted">${t(String(M))}</li>`).join("")}
            </ul>
          </details>
        `:""}
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${S.map(M=>{const T=n?.chapters.get(M.id),I=!T||T.unlocked,j=r.filter(C=>C.chapter_id===M.id),N=j.filter(C=>!!n?.lessons.get(C.id)?.passed).length;return`
              <section class="card chapter-group-card ${I?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${t(M.title)}</div>
                      ${I?T?.completed?`<span class="badge ok">${Kt} <span>${t(a("study_chapter_done"))}</span></span>`:"":`<span class="badge lock-badge">${me} <span>${t(a("home_in_order"))}</span></span>`}
                    </div>
                    ${M.theme?`<div class="small muted">${t(M.theme)}</div>`:""}
                  </div>
                  <span class="badge ${N===j.length&&j.length>0?"ok":""}">
                    ${N}/${j.length} ${t(a("home_unit_les"))}
                  </span>
                </div>

                ${!I&&T?.lockReason?`<div class="gate-lock-note">${me} <span>${t(T.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${j.map(C=>{const w=n?.lessons.get(C.id),L=!w||w.unlocked,E=C.lesson_type==="alphabet"?a("study_lesson_alphabet"):C.lesson_type==="reading"?a("study_lesson_reading"):a("study_lesson_dialog");return`
                        <button
                          type="button"
                          class="lesson-row-btn ${L?"":"is-locked"}"
                          data-study-lesson="${C.id}"
                          ${L?"":"disabled"}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${t(E)}</span>
                              <span class="small muted">~${C.estimated_min} ${t(a("study_min"))}</span>
                              ${w&&w.bestScore>0?w.golden?`<span class="badge ok">${t(a("study_golden"))} · ${w.bestScore}%</span>`:w.passed?`<span class="badge ok">${t(a("study_passed"))} · ${w.bestScore}%</span>`:`<span class="badge warn">${w.bestScore}% (≥ ${he}%)</span>`:L?"":`<span class="badge lock-badge">${me} <span>${t(a("home_locked"))}</span></span>`}
                            </div>
                            <div class="lesson-row-title">${t(C.title)}</div>
                            ${C.title_ar?`<div class="ar small muted lesson-row-ar">${t(C.title_ar)}</div>`:""}
                            ${!L&&I&&w?.lockReason?`<div class="small muted" style="margin-top:3px">${t(w.lockReason)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${L?"→":me}</span>
                        </button>
                      `}).join("")}
                </div>

                ${I&&T?`
                  <div class="chapter-gate-box">
                    <div class="chapter-gate-title">${t(a("study_chapter_gate"))}</div>
                    <div class="chapter-gate-steps">
                      <div class="gate-step-chip ${T.lessonsOk?"done":""}">
                        <span>${T.lessonsOk?"✓":"1."} ${t(a("gate_ch_lessons"))} (≥ ${he}%): <b>${T.lessonsPassed}/${T.lessonsTotal}</b></span>
                      </div>
                      <div class="gate-step-chip ${T.wordsOk?"done":""}">
                        <span>${T.wordsOk?"✓":"2."} ${t(a("gate_ch_words"))} (≥ 70%): <b>${T.wordsPracticed}/${T.wordsTotal}</b> (${T.wordsPct}%)</span>
                      </div>
                      ${T.chapterExamId?`<div class="gate-step-chip ${T.examPassed?"done":""}">
                               <span>${T.examPassed?"✓":"3."} ${t(a("gate_ch_exam"))} (≥ 80%): <b>${t(T.examPassed?a("gate_exam_passed"):T.examReady?a("gate_exam_open"):a("home_in_order"))}</b></span>
                             </div>`:""}
                    </div>
                    <div class="row" style="margin-top:10px;gap:8px">
                      ${T.wordsTotal>0&&e.onPracticeChapterWords?`<button
                               type="button"
                               class="btn ${!T.wordsOk&&T.lessonsOk?"":"outline"} sm"
                               data-practice-chapter="${M.id}"
                             >
                               ${t(T.wordsOk?a("study_repeat_ch_words"):`${a("study_practice_ch_words")} (${a("gate_need_more").replace("{n}",String(Math.max(1,T.wordsRequired-T.wordsPracticed)))})`)}
                             </button>`:""}
                      ${T.chapterExamId&&e.onOpenExam?T.examReady?`<button
                                 type="button"
                                 class="btn ${T.examPassed?"outline":"gold"} sm"
                                 data-open-exam="${t(T.chapterExamId)}"
                               >
                                 ${t(T.examPassed?a("study_retake_ch_exam"):a("study_take_ch_exam"))}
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
    `,i.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),i.querySelectorAll("[data-study-lesson]").forEach(M=>{M.addEventListener("click",()=>{const T=Number(M.dataset.studyLesson),I=n?.lessons.get(T);if(I&&!I.unlocked)return;const j=r.find(N=>N.id===T);j&&e.onOpenLesson(j)})}),i.querySelectorAll("[data-practice-chapter]").forEach(M=>{M.addEventListener("click",()=>{const T=Number(M.dataset.practiceChapter),I=S.find(C=>C.id===T),j=n?.chapters.get(T);if(!I||!j||!e.onPracticeChapterWords)return;const N=j.unpracticedWordIds.length>0?j.unpracticedWordIds:j.wordIds;e.onPracticeChapterWords(I.title,N,j.wordIds)})}),i.querySelectorAll("[data-open-exam]").forEach(M=>{M.addEventListener("click",()=>{const T=M.dataset.openExam;T&&e.onOpenExam&&e.onOpenExam(T)})});return}const p=u.find(b=>b.id===m)??u[0],f=p?n?.levels.get(p.id):void 0,v=p?c.filter(b=>b.level_id===p.id):[],_=v.flatMap(b=>o.filter(S=>S.module_id===b.id).flatMap(S=>r.filter(k=>k.chapter_id===S.id)));i.innerHTML=`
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
          ${u.map(b=>{const S=c.filter(M=>M.level_id===b.id).length,k=p?.id===b.id,y=n?.levels.get(b.id),$=!y||y.unlocked,R=b.status==="published"&&S>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${k}"
                  class="level-pill ${k?"active":""} ${R?"":"soon"}"
                  data-study-level="${b.id}"
                >
                  <span class="level-pill-code">${$?"":`${me} `}${t(b.code)}</span>
                  <span class="level-pill-name">${t(b.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
                  ${R?`<span class="level-pill-cnt">${S} мод.</span>`:'<span class="level-pill-cnt">Скоро</span>'}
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
              ${p.cefr_hint?t(p.cefr_hint)+" · ":""}${p.status==="published"&&v.length>0?`${_.length} ${t(a("study_lessons_in_prog"))}`:"…"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${sa(p.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${t(p.title)}</h2>
          ${p.description?`<p class="small muted" style="margin:4px 0 0">${t(p.description)}</p>`:""}
        </div>
      </div>

      ${f&&!f.unlocked&&f.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${me} <span>${t(f.lockReason)}</span></div></div>`:""}

      ${v.length>0?`
        <div class="modules-grid">
          ${v.map(b=>{const S=n?.modules.get(b.id),k=!S||S.unlocked,y=o.filter(I=>I.module_id===b.id),$=y.flatMap(I=>r.filter(j=>j.chapter_id===I.id)),R=$.filter(I=>!!n?.lessons.get(I.id)?.passed).length,M=$.filter(I=>!!n?.lessons.get(I.id)?.golden).length,T=$.length>0?Math.round(R/$.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${k?"":"is-locked"}"
                  data-study-module="${b.id}"
                  ${k?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${y.length} ${t(a("home_unit_ch"))} · ${$.length} ${t(a("home_unit_les"))}</span>
                    ${k?S?.completed?`<span class="badge ok">${Kt} <span>${t(a("home_completed"))}</span></span>`:M>0?`<span class="badge ok">${t(a("study_golden"))}: ${M}</span>`:R>0?`<span class="badge ok">${T}%</span>`:`<span class="small muted">${t(a("study_module_word"))} ${b.number}</span>`:`<span class="badge lock-badge">${me} <span>${t(a("home_in_order"))}</span></span>`}
                  </div>
                  <div class="module-card-title">${t(b.title)}</div>
                  ${b.title_ar?`<div class="ar module-card-ar">${t(b.title_ar)}</div>`:""}
                  ${b.description?`<p class="small muted module-card-desc">${t(b.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!k&&S?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${me} <span>${t(S.lockReason)}</span></div>`:""}
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${T}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">${t(a("home_passed_of"))}: <b>${R}</b> / ${$.length}</span>
                      <span class="module-card-cta">${t(a(k?"study_open_lessons":"home_locked"))}</span>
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
                  ${t(f.examPassed?a("gate_level_exam_done"):f.examReady?a("gate_level_exam_open"):a("gate_level_exam_badge"))}
                </span>
                <h3 style="margin:8px 0 4px">${t(f.levelExamTitle||a("ex_scope_level"))}</h3>
                <p class="small muted" style="margin:0">
                  ${t(f.examPassed?a("gate_level_exam_done"):f.examReady?a("gate_level_exam_open"):a("gate_complete_mods").replace("{done}",String(f.modulesCompleted)).replace("{tot}",String(f.modulesTotal)))}
                </p>
              </div>
              ${f.examReady?`<button type="button" class="btn ${f.examPassed?"outline":"gold"} sm" data-open-level-exam="${t(f.levelExamId)}">
                       ${f.examPassed?"Пройти ещё раз":"Сдать выпускной экзамен →"}
                     </button>`:""}
            </div>
          </section>
        `:""}
      `:`
        <div class="card" style="margin-top:12px">
          <p class="muted" style="margin:0">
            Модули для <b>${t(p.title)}</b> готовятся к публикации по утверждённой методической программе.
          </p>
        </div>
      `}
    `:""}
  `,i.querySelectorAll("[data-study-level]").forEach(b=>{b.addEventListener("click",()=>{e.onSelectLevel(Number(b.dataset.studyLevel))})}),i.querySelectorAll("[data-study-module]").forEach(b=>{b.addEventListener("click",()=>{const S=Number(b.dataset.studyModule),k=n?.modules.get(S);k&&!k.unlocked||(e.onSelectModule(S),window.scrollTo(0,0))})}),i.querySelector("[data-open-level-exam]")?.addEventListener("click",b=>{const S=b.currentTarget.dataset.openLevelExam;S&&e.onOpenExam&&e.onOpenExam(S)})}const jt={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function Yn(i,e){i.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let s;try{s=await Qt()}catch(l){i.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${t(l.message)}</p></div>`;return}const a={male:{mode:s.male.mode,selected:new Set(s.male.students.filter(l=>l.on).map(l=>l.id)),query:"",inviteText:"",dirty:!1},female:{mode:s.female.mode,selected:new Set(s.female.students.filter(l=>l.on).map(l=>l.id)),query:"",inviteText:"",dirty:!1}};let d=null;const n=l=>{const h=a[l],p=s[l].students;return[h.mode==="all"?p.length:p.filter(v=>h.selected.has(v.id)).length,p.length]},r=l=>{const[h,p]=n(l);return p===0?"В этом отделении пока нет учеников":h>0?`Доступ к эфиру и ссылку получат: ${h} из ${p}`:"Никто из отделения не получит доступ к эфиру"},o=`${window.location.origin}${window.location.pathname}#live`,c=l=>{const h=a[l],p=s[l].students,f=h.mode==="selected",[v]=n(l),_=h.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${l}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${t(jt[l])}</h3>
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
              value="${t(h.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${l}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${l}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${l}">
            ${p.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':p.map(b=>{const S=_&&!b.name.toLowerCase().includes(_);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${t(b.name.toLowerCase())}"
                          ${S?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${l}"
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
          data-lv-counter="${l}"
          style="font-weight:700;margin:10px 0;color:${v>0?"var(--ok)":"var(--danger)"}"
        >
          ${t(r(l))}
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
              value="${t(h.inviteText)}"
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
    `},u=l=>{const h=a[l],[p]=n(l),f=i.querySelector(`[data-lv-counter="${l}"]`);f&&(f.textContent=r(l),f.style.color=p>0?"var(--ok)":"var(--danger)");const v=i.querySelector(`[data-lv-save="${l}"]`);v&&(v.disabled=!h.dirty,v.textContent=h.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const _=i.querySelector(`[data-lv-send="${l}"]`);_&&(_.disabled=!(p>0&&!h.dirty),_.textContent=h.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${p} уч.`)},m=()=>{i.innerHTML=`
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
    `,i.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),i.querySelectorAll("[data-lv-mode]").forEach(l=>{l.addEventListener("click",()=>{const h=l.dataset.lvMode,p=l.dataset.val;a[h].mode!==p&&(a[h].mode=p,a[h].dirty=!0,m())})}),i.querySelectorAll("[data-lv-search]").forEach(l=>{l.addEventListener("input",()=>{const h=l.dataset.lvSearch;a[h].query=l.value;const p=l.value.trim().toLowerCase();i.querySelectorAll(`[data-lv-list="${h}"] .lv-student-row`).forEach(f=>{const v=f.dataset.stName||"";f.hidden=!!p&&!v.includes(p)})})}),i.querySelectorAll("[data-lv-msg]").forEach(l=>{l.addEventListener("input",()=>{const h=l.dataset.lvMsg;a[h].inviteText=l.value})}),i.querySelectorAll("[data-lv-check]").forEach(l=>{l.addEventListener("change",()=>{const h=l.dataset.lvCheck;l.checked?a[h].selected.add(l.value):a[h].selected.delete(l.value),a[h].dirty=!0,u(h)})}),i.querySelectorAll("[data-lv-bulk]").forEach(l=>{l.addEventListener("click",()=>{const h=l.dataset.sec,p=l.dataset.lvBulk==="all";i.querySelectorAll(`[data-lv-list="${h}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(f=>{f.checked=p,p?a[h].selected.add(f.value):a[h].selected.delete(f.value)}),a[h].dirty=!0,u(h)})}),i.querySelectorAll("[data-lv-save]").forEach(l=>{l.addEventListener("click",async()=>{const h=l.dataset.lvSave,p=a[h];l.disabled=!0,l.textContent="Сохранение…";try{await In(h,p.mode,[...p.selected]),s=await Qt(),p.mode=s[h].mode,p.selected=new Set(s[h].students.filter(f=>f.on).map(f=>f.id)),p.dirty=!1,d=`✓ Настройки допуска к эфиру (${jt[h]}) сохранены.`,m()}catch(f){d=`Ошибка сохранения: ${f.message}`,m()}})}),i.querySelectorAll("[data-lv-send]").forEach(l=>{l.addEventListener("click",async()=>{const h=l.dataset.lvSend,p=a[h],[f]=n(h);if(!(p.dirty||f===0)&&window.confirm(`Отправить приглашение на прямой эфир (${f} уч. · ${jt[h]})?`)){l.disabled=!0,l.textContent="Отправка…";try{const v=p.inviteText.trim(),_=(v?`${v}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${o}`,b=await Tn({title:"🔴 Прямой эфир урока в Видеоклассе",body:_,section:h});p.inviteText="",d=`✓ Приглашение на эфир отправлено допущенным ученикам (${b} уч.).`,m()}catch(v){d=`Ошибка рассылки: ${v.message}`,m()}}})})};m()}class Zn{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,s){const a=s.profile?.role==="admin";if(!(a||s.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let n=[],r=[],o=[],c={quiz:[],written:[]},u={},m=[];const l=async()=>{n=await ca(s.userId,a);const f=n.filter(v=>!v.archived_at);if((!this.selectedGroupId||!n.some(v=>v.id===this.selectedGroupId))&&(this.selectedGroupId=f[0]?.id??n[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?r=await Ht(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(r=await Ht(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(o=await Li(this.selectedGroupId),this.selectedAssignmentId&&!o.some(v=>v.id===this.selectedAssignmentId)?this.selectedAssignmentId=o[0]?.id??null:!this.selectedAssignmentId&&o.length>0&&(this.selectedAssignmentId=o[0].id),this.selectedAssignmentId){c=await Ai(this.selectedAssignmentId),u={};for(const v of c.written)v.files?.length&&(u[v.id]=await pa(v.files))}else c={quiz:[],written:[]},u={};this.subTab==="messages"&&(m=await Mi(s.userId))},h=async()=>{try{await l(),p()}catch(f){this.flash=`Ошибка: ${f.message}`,p()}},p=()=>{const f=s.overview?.levels??[],v=n.find(b=>b.id===this.selectedGroupId)??null;e.innerHTML=`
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
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>s.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>s.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>s.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(b=>{b.addEventListener("click",()=>{this.subTab=b.dataset.tTab||"groups",this.flash=null,h()})});const _=e.querySelector("#teacher-sub-slot");_&&(this.subTab==="groups"?this.renderGroupsTab(_,n,f,s.userId,a,h):this.subTab==="gradebook"?this.renderGradebookTab(_,n,v,f,r,h):this.subTab==="homework"?this.renderHomeworkTab(_,n,v,s.overview,o,c,u,h):this.subTab==="live_audience"?Yn(_,{onEnterLiveClassroom:()=>{s.onOpenLiveClassroom&&s.onOpenLiveClassroom()}}):this.renderMessagesTab(_,n,r,m,h))};await h()}renderGroupsTab(e,s,a,d,n,r){e.innerHTML=`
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
                  ${a.map(o=>`<option value="${o.id}">${t(o.title)}</option>`).join("")}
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
          ${s.map(o=>{const c=a.find(m=>m.id===o.current_level_id),u=!!o.archived_at;return`
                <article class="card" style="${u?"opacity:.68":""}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${u?"":"ok"}">${u?"В архиве":t(ut(o.section))}</span>
                    <span class="small muted">${new Date(o.created_at).toLocaleDateString("ru-RU")}</span>
                  </div>
                  <h3 style="margin:0 0 4px">${t(o.name)}</h3>
                  <div class="small muted" style="margin-bottom:12px">
                    Уровень: <b>${t(c?.title||"Любой уровень")}</b>
                  </div>

                  <div style="padding:10px 12px;border-radius:12px;background:var(--bg);border:1.5px dashed var(--brand);margin-bottom:12px">
                    <div class="small muted">Код приглашения для учеников:</div>
                    <div class="row" style="justify-content:space-between;margin-top:4px">
                      <code style="font-size:22px;font-weight:800;letter-spacing:2px;color:var(--brand)">${t(o.invite_code)}</code>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" data-copy-code="${t(o.invite_code)}">Код</button>
                        <button type="button" class="btn outline sm" data-copy-link="${t(o.invite_code)}" title="Скопировать ссылку-приглашение">Ссылка</button>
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
                      <input type="text" name="name" required maxlength="80" value="${t(o.name)}" />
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
                          ${a.map(m=>`<option value="${m.id}" ${o.current_level_id===m.id?"selected":""}>${t(m.title)}</option>`).join("")}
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
    `,e.querySelector("#btn-open-family-chat-modal")?.addEventListener("click",()=>{this.openFamilyChatModal(r)}),e.querySelector("#form-create-group")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.target),u=String(c.get("name")||"").trim(),m=String(c.get("section")||""),l=m==="male"||m==="female"?m:null,h=String(c.get("level_id")||""),p=h?Number(h):null;if(u)try{const f=await yi({teacherId:d,name:u,section:l,currentLevelId:p});this.selectedGroupId=f.id,this.flash=`✓ Группа «${f.name}» создана! Код приглашения для учеников: ${f.invite_code}`,await r()}catch(f){this.flash=`Ошибка создания группы: ${f.message}`,await r()}}),e.querySelectorAll("[data-copy-code]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.copyCode||"";try{await navigator.clipboard.writeText(c),o.textContent="✓ Код",window.setTimeout(()=>{o.textContent="Код"},1500)}catch{this.flash=`Код приглашения: ${c}`,await r()}})}),e.querySelectorAll("[data-copy-link]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.copyLink||"",u=`${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(c)}`;try{await navigator.clipboard.writeText(u),o.textContent="✓ Ссылка",window.setTimeout(()=>{o.textContent="Ссылка"},1500)}catch{this.flash=`Ссылка-приглашение: ${u}`,await r()}})}),e.querySelectorAll("[data-regen-code]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.regenCode||"";if(!c)return;const u=await wi(c);this.flash=`✓ Выпущен новый код приглашения группы: ${u}`,await r()})}),e.querySelectorAll("[data-open-gradebook]").forEach(o=>{o.addEventListener("click",()=>{this.selectedGroupId=o.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,r()})}),e.querySelectorAll("[data-open-hw]").forEach(o=>{o.addEventListener("click",()=>{this.selectedGroupId=o.dataset.openHw||null,this.subTab="homework",this.flash=null,r()})}),e.querySelectorAll("[data-toggle-archive]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.toggleArchive||"",u=o.dataset.archived==="1";await ks(c,{archived_at:u?null:new Date().toISOString()}),this.flash=u?"Группа возвращена из архива.":"Группа перенесена в архив.",await r()})}),e.querySelectorAll("[data-edit-group]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.editGroup||"",u=e.querySelector(`[data-edit-form="${c}"]`);if(!u)return;const m=u.style.display==="none";u.style.display=m?"grid":"none",m&&u.querySelector('input[name="name"]')?.focus()})}),e.querySelectorAll("[data-cancel-edit-group]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.cancelEditGroup||"",u=e.querySelector(`[data-edit-form="${c}"]`);u&&(u.style.display="none")})}),e.querySelectorAll("[data-edit-form]").forEach(o=>{o.addEventListener("submit",async c=>{c.preventDefault();const u=o.dataset.editForm||"",m=new FormData(o),l=String(m.get("name")||"").trim(),h=String(m.get("section")||""),p=h==="male"||h==="female"?h:null,f=String(m.get("level_id")||""),v=f?Number(f):null;if(!(!u||!l))try{await ks(u,{name:l,section:p,current_level_id:v}),this.flash=`✓ Группа «${l}» обновлена.`,await r()}catch(_){this.flash=`Ошибка обновления группы: ${_.message}`,await r()}})}),e.querySelectorAll("[data-delete-group]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.deleteGroup||"",u=s.find(h=>h.id===c);if(!c||!u)return;document.getElementById("ar-confirm-delete-group")?.remove();const m=document.createElement("div");m.id="ar-confirm-delete-group",m.className="settings-backdrop",m.innerHTML=`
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
        `;const l=()=>m.remove();m.addEventListener("click",h=>{h.target===m&&l()}),m.querySelector("#btn-cancel-del-grp")?.addEventListener("click",l),m.querySelector("#btn-confirm-del-grp")?.addEventListener("click",async()=>{const h=m.querySelector("#btn-confirm-del-grp");h&&(h.disabled=!0,h.textContent="Удаление…");try{await _i(c),l(),this.selectedGroupId===c&&(this.selectedGroupId=null),this.flash=`✓ Группа «${u.name}» удалена.`,await r()}catch(p){l(),this.flash=`Ошибка удаления группы: ${p.message}`,await r()}}),document.body.appendChild(m)})})}renderGradebookTab(e,s,a,d,n,r){const o=d.filter(l=>l.status==="published").sort((l,h)=>l.number-h.number);if(!s.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const c=n.reduce((l,h)=>l+h.words_learned,0),u=n.length?Math.round(c/n.length):0,m=n.reduce((l,h)=>l+h.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${s.map(l=>`<option value="${l.id}" ${l.id===a?.id?"selected":""}>${t(l.name)} · код ${t(l.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${a?`<span class="badge ok">Код входа: ${t(a.invite_code)} · ${t(ut(a.section))}</span>`:""}
        </div>
        ${a&&n.length>0&&o.length>0?`
          <div class="row" style="gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap">
            <span class="small muted" style="font-weight:700">Перевести всю группу на уровень:</span>
            <select id="gb-bulk-level" class="admin-select" style="width:auto">
              ${o.map(l=>`<option value="${l.id}" ${l.id===a.current_level_id?"selected":""}>${t(l.title)}</option>`).join("")}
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
              ${n.map(l=>`
                <tr>
                  <td>
                    <b>${t(l.full_name||"Ученик")}</b>
                    <div class="small muted">В группе с ${new Date(l.joined_at).toLocaleDateString("ru-RU")}</div>
                  </td>
                  <td>
                    <select class="admin-select" style="width:auto;min-width:155px;padding:4px 8px;font-size:13px" data-st-level="${l.student_id}" data-st-name="${t(l.full_name||"Ученик")}">
                      ${o.map(h=>`<option value="${h.id}" ${h.id===l.current_level_id?"selected":""}>${t(h.title)}</option>`).join("")}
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
                    ${l.last_active?`<div class="small muted">был(а): ${t(l.last_active)}</div>`:""}
                  </td>
                  <td>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" title="Изменить имя ученика" data-rename-student="${l.student_id}" data-rename-name="${t(l.full_name||"Ученик")}">✏️</button>
                      ${s.filter(h=>!h.archived_at&&h.id!==a?.id).length>0?`<button type="button" class="btn outline sm" title="Перевести в другую группу" data-transfer-student="${l.student_id}" data-transfer-name="${t(l.full_name||"Ученик")}">⇄</button>`:""}
                      <button type="button" class="btn outline sm" title="Написать сообщение" data-dm-student="${l.student_id}" data-dm-name="${t(l.full_name||"Ученик")}">✉️</button>
                      <button type="button" class="btn outline sm" title="Исключить из группы" data-kick-student="${l.student_id}" data-kick-name="${t(l.full_name||"Ученик")}">✕</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `}
    `,e.querySelector("#gb-group-select")?.addEventListener("change",l=>{this.selectedGroupId=l.target.value||null,r()}),e.querySelector("#gb-apply-group-level")?.addEventListener("click",async()=>{if(!a)return;const l=e.querySelector("#gb-bulk-level"),h=Number(l?.value||0),p=o.find(f=>f.id===h)?.title||"выбранный уровень";if(h&&window.confirm(`Перевести всех учеников группы «${a.name}» (${n.length} чел.) на «${p}»?`)){try{const f=await xi(a.id,h);this.flash=`✓ Группа «${a.name}» (${f} уч.) переведена на «${p}»!`}catch(f){this.flash=`Ошибка перевода группы: ${f.message}`}await r()}}),e.querySelectorAll("[data-st-level]").forEach(l=>{l.addEventListener("change",async()=>{const h=l.dataset.stLevel||"",p=l.dataset.stName||"Ученик",f=Number(l.value||0),v=o.find(_=>_.id===f)?.title||"выбранный уровень";if(!(!h||!f)){if(!window.confirm(`Перевести ученика «${p}» на «${v}»?`)){await r();return}try{await ua(h,f),this.flash=`✓ Ученик «${p}» переведён на «${v}»!`}catch(_){this.flash=`Ошибка смены уровня: ${_.message}`}await r()}})}),e.querySelectorAll("[data-rename-student]").forEach(l=>{l.addEventListener("click",async()=>{const h=l.dataset.renameStudent||"",p=l.dataset.renameName||"";if(!h)return;const f=window.prompt("Введите правильное имя ученика:",p);if(f===null)return;const v=f.trim();if(!(!v||v===p)){try{const _=await ki(h,v);this.flash=`✓ Имя ученика изменено на «${_}».`}catch(_){this.flash=`Ошибка изменения имени: ${_.message}`}await r()}})}),e.querySelectorAll("[data-transfer-student]").forEach(l=>{l.addEventListener("click",()=>{if(!a)return;const h=l.dataset.transferStudent||"",p=l.dataset.transferName||"Ученик",f=s.filter(b=>!b.archived_at&&b.id!==a.id);if(!h||!f.length)return;document.getElementById("transfer-student-overlay")?.remove();const v=document.createElement("div");v.id="transfer-student-overlay",v.className="settings-backdrop",v.innerHTML=`
          <div class="settings-modal" style="max-width:440px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0">⇄ Перевести ученика</h3>
              <button type="button" class="btn outline sm" id="tr-close">✕</button>
            </div>
            <p class="small muted" style="margin:0 0 12px">
              Ученик: <b style="color:var(--ink)">${t(p)}</b><br/>
              Текущая группа: <b style="color:var(--ink)">${t(a.name)}</b>
            </p>
            <div class="field">
              <label class="small">Выберите новую группу</label>
              <select id="tr-target-group" class="admin-select">
                ${f.map(b=>`<option value="${b.id}">${t(b.name)} (${t(ut(b.section))})</option>`).join("")}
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
        `;const _=()=>v.remove();v.addEventListener("click",b=>{b.target===v&&_()}),v.querySelector("#tr-close")?.addEventListener("click",_),v.querySelector("#tr-cancel")?.addEventListener("click",_),v.querySelector("#tr-confirm")?.addEventListener("click",async b=>{const S=b.currentTarget,k=v.querySelector("#tr-target-group")?.value||"",y=f.find($=>$.id===k)?.name||"новую группу";if(k){S.disabled=!0,S.textContent="Перевод…";try{await Si(h,a.id,k),this.flash=`✓ Ученик «${p}» переведён в группу «${y}»!`,_(),await r()}catch($){this.flash=`Ошибка перевода: ${$.message}`,_(),await r()}}}),document.body.appendChild(v)})}),e.querySelectorAll("[data-dm-student]").forEach(l=>{l.addEventListener("click",()=>{this.dmTargetStudent={id:l.dataset.dmStudent||"",name:l.dataset.dmName||"Ученик"},this.subTab="messages",r()})}),e.querySelectorAll("[data-kick-student]").forEach(l=>{l.addEventListener("click",()=>{if(!a)return;const h=l.dataset.kickStudent||"",p=l.dataset.kickName||"Ученик";if(!h)return;document.getElementById("kick-student-overlay")?.remove();const f=document.createElement("div");f.id="kick-student-overlay",f.className="settings-backdrop",f.innerHTML=`
          <div class="settings-modal" style="max-width:420px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0;color:var(--danger)">Исключить из группы?</h3>
              <button type="button" class="btn outline sm" id="kick-close">✕</button>
            </div>
            <p class="small" style="margin:0 0 10px;line-height:1.5">
              Вы точно хотите исключить ученика <b>«${t(p)}»</b> из группы <b>«${t(a.name)}»</b>?
            </p>
            <p class="small muted" style="margin:0 0 16px">
              Его пройденные уроки и слова останутся в профиле, но он больше не будет видеть задания и рейтинг этой группы.
            </p>
            <div class="row" style="justify-content:flex-end;gap:8px">
              <button type="button" class="btn outline sm" id="kick-cancel">Отмена</button>
              <button type="button" class="btn sm" id="kick-confirm" style="background:var(--danger);border-color:var(--danger);color:#fff">Да, исключить</button>
            </div>
          </div>
        `;const v=()=>f.remove();f.addEventListener("click",_=>{_.target===f&&v()}),f.querySelector("#kick-close")?.addEventListener("click",v),f.querySelector("#kick-cancel")?.addEventListener("click",v),f.querySelector("#kick-confirm")?.addEventListener("click",async _=>{const b=_.currentTarget;b.disabled=!0,b.textContent="Исключение…";try{await $i(a.id,h),this.flash=`Ученик «${p}» исключён из группы «${a.name}».`}catch(S){this.flash=`Ошибка исключения: ${S.message}`}v(),await r()}),document.body.appendChild(f)})})}renderHomeworkTab(e,s,a,d,n,r,o,c){if(!s.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const u=(d?.levels??[]).filter(w=>w.status==="published").sort((w,L)=>w.number-L.number),m=(d?.modules??[]).filter(w=>w.status==="published"),l=(d?.chapters??[]).filter(w=>w.status==="published"),h=(d?.lessons??[]).filter(w=>w.status==="published"),p=new Map(h.map(w=>[w.id,w])),f=(a?.current_level_id&&u.some(w=>w.id===a.current_level_id)?a.current_level_id:u[0]?.id)??null,v=(w,L)=>{if(!w)return'<p class="small muted" style="margin:6px 0">Нет доступных опубликованных уроков.</p>';const E=m.filter(B=>B.level_id===w).sort((B,Y)=>(B.sort??B.number)-(Y.sort??Y.number));return E.length?E.map(B=>{const oe=l.filter(X=>X.module_id===B.id).sort((X,z)=>(X.sort??X.number)-(z.sort??z.number)).map(X=>{const z=h.filter(G=>G.chapter_id===X.id).sort((G,A)=>(G.sort??G.number)-(A.sort??A.number));if(!z.length)return"";const F=z.map(G=>G.id).join(",");return`
                <div style="margin:8px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:6px">
                    <span class="small" style="font-weight:700;color:var(--brand)">${t(X.title)}</span>
                    <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" data-hw-toggle-ch="${F}">
                      Вся глава
                    </button>
                  </div>
                  <div style="display:grid;gap:5px">
                    ${z.map(G=>`
                          <label class="row small" style="gap:8px;cursor:pointer;align-items:flex-start;line-height:1.35">
                            <input type="checkbox" class="hw-lesson-cb" value="${G.id}" ${L.has(G.id)?"checked":""} style="margin-top:2px;width:16px;height:16px;accent-color:var(--brand);flex-shrink:0" />
                            <span>${t(G.title)}</span>
                          </label>
                        `).join("")}
                  </div>
                </div>
              `}).join("");return oe?`
            <div style="margin-bottom:10px">
              <div class="small muted" style="font-weight:800;text-transform:uppercase;letter-spacing:.03em;margin-bottom:4px">
                ${t(B.title)}
              </div>
              ${oe}
            </div>
          `:""}).join(""):'<p class="small muted" style="margin:6px 0">В этом уровне пока нет опубликованных модулей.</p>'},_=w=>{const L=w.lesson_ids?.length?w.lesson_ids:w.lesson_id?[w.lesson_id]:[];if(!L.length)return"";if(L.length===1){const Y=p.get(L[0]);return Y?`<div class="small muted">Урок: ${t(Y.title)}</div>`:""}const E=L.map(Y=>p.get(Y)).filter(Boolean).map(Y=>`Ур. ${Y.number}`),B=E.length?E.join(", "):`${L.length} ур.`;return`<div class="small muted">Уроки (${L.length}): ${t(B)}</div>`},b=n.find(w=>w.id===this.selectedAssignmentId)??null,S=s.filter(w=>!w.archived_at);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Группа для домашних заданий:</label>
            <select id="hw-group-select" class="admin-select">
              ${s.map(w=>`<option value="${w.id}" ${w.id===a?.id?"selected":""}>${t(w.name)}</option>`).join("")}
            </select>
          </div>
          <span class="badge">Всего заданий группы: ${n.length}</span>
        </div>

        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
            + Назначить новое домашнее задание группе «${t(a?.name||"")}»
          </summary>
          <form id="form-create-hw" class="admin-form-box">
            ${S.length>1?`
              <div class="field" style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--surface);margin-bottom:12px">
                <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                  <label class="small" style="margin:0;font-weight:700">Отправить группам *</label>
                  <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" id="hw-target-groups-all">
                    Выбрать все группы (${S.length})
                  </button>
                </div>
                <div class="row" style="gap:12px;flex-wrap:wrap">
                  ${S.map(w=>`
                        <label class="row small" style="gap:6px;cursor:pointer">
                          <input type="checkbox" class="hw-target-group-cb" value="${t(w.id)}" ${w.id===a?.id?"checked":""} style="width:16px;height:16px;accent-color:var(--brand)" />
                          <span><b>${t(w.name)}</b></span>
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
                  ${bi.map(w=>`<option value="${w}">${t(De[w])}</option>`).join("")}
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
                      ${u.map(w=>`<option value="${w.id}" ${w.id===f?"selected":""}>${t(w.title)}</option>`).join("")}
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
              ${n.map(w=>{const L=w.id===b?.id;return`
                    <div class="admin-item-row" style="cursor:pointer;border-color:${L?"var(--brand)":"var(--border)"};background:${L?"var(--brand-soft)":"var(--bg)"}" data-pick-asg="${w.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${t(De[w.type]||w.type)}</span>
                          ${w.due_date?`<span class="small muted">до ${t(w.due_date)}</span>`:""}
                        </div>
                        <b>${t(w.title)}</b>
                        ${_(w)}
                      </div>
                      <button type="button" class="btn outline sm" title="Удалить задание" data-del-asg="${w.id}">🗑</button>
                    </div>
                  `}).join("")}
            </div>
          </section>

          <!-- Правая колонка: работы учеников по выбранному заданию -->
          <section class="card">
            ${b?`
              <div class="row" style="justify-content:space-between;margin-bottom:8px">
                <span class="badge ok">${t(De[b.type])}</span>
                ${b.due_date?`<span class="small muted">Срок: <b>${t(b.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${t(b.title)}</h3>
              ${b.instructions?`<p class="small muted" style="margin:0 0 14px">${t(b.instructions)}</p>`:""}

              ${b.type==="written"?this.renderWrittenSubmissionsReview(r.written,o):this.renderQuizSubmissionsReview(r.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",w=>{this.selectedGroupId=w.target.value||null,this.selectedAssignmentId=null,c()});const k=new Set,y=e.querySelector("#hw-lessons-summary"),$=e.querySelector("#hw-lessons-list"),R=e.querySelector("#hw-level-filter"),M=()=>{if(!y)return;if(k.size===0){y.textContent="По всему уровню группы (нажмите, чтобы выбрать конкретные уроки)",y.style.color="var(--text)";return}const w=[...k].map(B=>p.get(B)).filter(Boolean).sort((B,Y)=>(B.sort??B.number)-(Y.sort??Y.number)),L=w.slice(0,6).map(B=>`Ур. ${B.number}`).join(", "),E=w.length>6?` и ещё ${w.length-6}`:"";y.textContent=`✓ Выбрано уроков: ${k.size} (${L}${E})`,y.style.color="var(--brand)"},T=()=>{$&&($.querySelectorAll(".hw-lesson-cb").forEach(w=>{w.addEventListener("change",()=>{const L=Number(w.value);w.checked?k.add(L):k.delete(L),M()})}),$.querySelectorAll("[data-hw-toggle-ch]").forEach(w=>{w.addEventListener("click",()=>{const L=(w.dataset.hwToggleCh||"").split(",").map(Number).filter(B=>Number.isFinite(B)&&B>0),E=L.every(B=>k.has(B));for(const B of L)E?k.delete(B):k.add(B);$.querySelectorAll(".hw-lesson-cb").forEach(B=>{B.checked=k.has(Number(B.value))}),M()})}))};T(),R?.addEventListener("change",()=>{const w=Number(R.value)||null;$&&($.innerHTML=v(w,k),T())}),e.querySelector("#hw-lessons-clear")?.addEventListener("click",()=>{k.clear(),$?.querySelectorAll(".hw-lesson-cb").forEach(w=>{w.checked=!1}),M()}),e.querySelector("#hw-lessons-all")?.addEventListener("click",()=>{$?.querySelectorAll(".hw-lesson-cb").forEach(w=>{w.checked=!0,k.add(Number(w.value))}),M()});const I=e.querySelector("#hw-type-select"),j=e.querySelector("#hw-qcount-field"),N=e.querySelector("#hw-ref-field"),C=()=>{const w=(I?.value||"written")==="written";j&&(j.style.display=w?"none":""),N&&(N.style.display=w?"":"none")};C(),I?.addEventListener("change",C),e.querySelector("#hw-target-groups-all")?.addEventListener("click",()=>{const w=Array.from(e.querySelectorAll(".hw-target-group-cb")),L=w.every(E=>E.checked);w.forEach(E=>{E.checked=!L||E.value===a?.id})}),e.querySelector("#form-create-hw")?.addEventListener("submit",async w=>{if(w.preventDefault(),!a)return;const L=new FormData(w.target),E=String(L.get("title")||"").trim(),B=String(L.get("type")||"written")||"written",Y=[...k],oe=Y.length>0?Y[0]:null,X=Number(L.get("question_count")||8),z=String(L.get("due_date")||"").trim()||null,F=String(L.get("instructions")||"").trim(),G=String(L.get("ref_body")||"").trim(),A=L.get("notify")!==null;if(!E)return;const W=Array.from(e.querySelectorAll(".hw-target-group-cb:checked")).map(Z=>Z.value),V=W.length>0?W:[a.id];let H=null;for(const Z of V){const se=await Ei({groupId:Z,lessonId:oe,lessonIds:Y,title:E,type:B,questionCount:X,instructions:F,dueDate:z,refBody:G,notify:A});Z===a.id&&(H=se)}H&&(this.selectedAssignmentId=H.id),this.flash=V.length>1?`✓ Домашнее задание «${E}» опубликовано сразу для ${V.length} групп${A?" и отправлено ученикам в уведомления":""}!`:`✓ Домашнее задание «${E}» опубликовано${A?" и отправлено ученикам в уведомления":""}!`,await c()}),e.querySelectorAll("[data-pick-asg]").forEach(w=>{w.addEventListener("click",L=>{L.target.closest("[data-del-asg]")||(this.selectedAssignmentId=w.dataset.pickAsg||null,c())})}),e.querySelectorAll("[data-del-asg]").forEach(w=>{w.addEventListener("click",async L=>{L.stopPropagation();const E=w.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await qi(E),this.selectedAssignmentId===E&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await c())})}),e.querySelectorAll("[data-review-ws]").forEach(w=>{w.addEventListener("click",async()=>{const L=w.dataset.reviewWs||"",E=w.dataset.status||"checked",Y=e.querySelector(`#ws-comment-${L}`)?.value||"";await Ii({submissionId:L,status:E,comment:Y}),this.flash=E==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await c()})}),e.querySelectorAll("[data-save-qcomment]").forEach(w=>{w.addEventListener("click",async()=>{const L=w.dataset.saveQcomment||"",E=e.querySelector(`#qz-comment-${L}`);await Ti(L,E?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await c()})})}renderWrittenSubmissionsReview(e,s){return e.length?`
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
                         ${d.map(r=>r.name.toLowerCase().endsWith(".pdf")?`<a href="${t(r.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${t(r.name)}</a>`:`<a href="${t(r.url)}" target="_blank" rel="noopener" title="Открыть фото в полном размере">
                                    <img src="${t(r.url)}" alt="${t(r.name)}" style="width:96px;height:96px;object-fit:cover;border-radius:10px;border:1.5px solid var(--border)" />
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
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прошёл этот тест.</p>'}renderMessagesTab(e,s,a,d,n){const r=this.dmTargetStudent;e.innerHTML=`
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
                ${r?`<option value="student:${t(r.id)}" selected>Лично ученику: ${t(r.name)}</option>`:""}
                ${s.filter(o=>!o.archived_at).map(o=>`<option value="group:${o.id}">Группа: ${t(o.name)}</option>`).join("")}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${a.filter(o=>!r||o.student_id!==r.id).map(o=>`<option value="student:${o.student_id}">Лично: ${t(o.full_name||"Ученик")}</option>`).join("")}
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
                    <span class="badge">${t(o.audience_label||o.audience)}</span>
                    <span class="small muted">${new Date(o.created_at).toLocaleString("ru-RU")}</span>
                  </div>
                  <b>${t(o.title)}</b>
                  ${o.body?`<div class="small muted" style="margin-top:4px;white-space:pre-wrap">${t(o.body)}</div>`:""}
                </div>
              `).join("")}
            </div>
          `}
        </section>
      </div>
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.target),u=String(c.get("audience_combo")||"all:"),[m,l]=u.split(":"),h=m||"all",p=l||null,f=String(c.get("title")||"").trim(),v=String(c.get("body")||"").trim();if(!f)return;const _=await Wt({title:f,body:v,audience:h,audienceRef:p});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${f}» отправлено (получателей: ${_}).`,await n()})}async openFamilyChatModal(e){document.getElementById("ar-family-chat-modal")?.remove();const s=document.createElement("div");s.id="ar-family-chat-modal",s.className="settings-backdrop";let a=[],d=[],n="create",r=null,o=!0,c=!1,u=null,m=null,l="",h="";const p=new Set,f=()=>s.remove(),v=async()=>{const[b,S]=await Promise.all([Ca(),Ra()]);a=b,d=S},_=()=>{const b=r&&d.find(N=>N.room_id===r)||null,S=new Set(b?.member_ids||[]),k=h.trim().toLowerCase(),y=b?a.filter(N=>!S.has(N.user_id)):a,$=k?y.filter(N=>N.full_name.toLowerCase().includes(k)||N.group_name.toLowerCase().includes(k)):y,R=$.filter(N=>N.section==="male"),M=$.filter(N=>N.section==="female"),T=$.filter(N=>N.section!=="male"&&N.section!=="female"),I=(N,C)=>C.length?`
          <div class="small muted" style="font-weight:700;margin:10px 0 6px">${t(N)}</div>
          <div style="display:grid;gap:6px">
            ${C.map(w=>{const L=p.has(w.user_id);return`
                  <label style="display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:12px;border:1.5px solid ${L?"var(--brand)":"var(--border)"};background:var(--surface-alt);cursor:pointer">
                    <input type="checkbox" data-fam-uid="${w.user_id}" ${L?"checked":""} style="width:18px;height:18px;accent-color:var(--brand)" />
                    <div style="min-width:0;flex:1">
                      <div style="font-weight:700;font-size:14.5px">${t(w.full_name)}</div>
                      <div class="small muted">${t(w.group_name)}</div>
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
          ${m?`<div class="card" style="padding:10px 12px;margin-bottom:10px;border-color:var(--brand);background:var(--brand-soft);font-size:13.5px;font-weight:700">${t(m)}</div>`:""}

          ${n==="manage"&&!b?`<div style="max-height:340px;overflow-y:auto;display:grid;gap:10px">
                   ${o?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка…</p>':d.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Семейных чатов пока нет. Создайте первый во вкладке «+ Создать новый».</p>':d.map(N=>`
                               <div class="card" style="padding:12px 14px">
                                 <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                                   <strong style="font-size:15px">👨‍👩‍👧 ${t(N.title)}</strong>
                                   <button type="button" class="btn outline sm" data-fam-add-to="${N.room_id}">+ Добавить участника</button>
                                 </div>
                                 <div class="small muted">
                                   Участники (${N.member_names.length}): ${t(N.member_names.join(", ")||"—")}
                                 </div>
                               </div>
                             `).join("")}
                 </div>`:`
                ${b?`<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px;padding:8px 12px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border)">
                         <span class="small"><b>Добавление в:</b> ${t(b.title)}</span>
                         <button type="button" class="btn outline sm" id="fam-back-list">← Назад</button>
                       </div>`:`<div class="field" style="margin-bottom:10px">
                         <label class="small">Название семейного чата *</label>
                         <input type="text" id="fam-title-input" value="${t(l)}" maxlength="80" placeholder="Например: Семья Ахмадовых" style="font-size:16px" />
                       </div>`}

                <div class="field" style="margin-bottom:8px">
                  <input type="search" id="fam-search-input" value="${t(h)}" placeholder="🔍 Поиск ученика по имени или группе…" style="font-size:16px" />
                </div>

                <div style="max-height:240px;overflow-y:auto;padding-right:2px;margin-bottom:14px">
                  ${o?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка учеников…</p>':$.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Нет доступных учеников</p>':`${I("Мужские группы",R)}${I("Женские группы",M)}${I("Другие группы",T)}`}
                </div>

                <div class="row" style="justify-content:space-between;align-items:center;gap:10px">
                  <span class="small muted">Выбрано: <b>${p.size}</b></span>
                  <button type="button" class="btn" id="fam-create-submit" ${c?"disabled":""}>
                    ${c?"Сохранение…":b?"Добавить в семейный чат":"Создать семейный чат"}
                  </button>
                </div>
              `}
        </div>
      `,s.querySelector("#fam-modal-close")?.addEventListener("click",f),s.querySelector("#fam-tab-create")?.addEventListener("click",()=>{n="create",r=null,p.clear(),u=null,m=null,_()}),s.querySelector("#fam-tab-manage")?.addEventListener("click",()=>{n="manage",r=null,p.clear(),u=null,m=null,_()}),s.querySelector("#fam-back-list")?.addEventListener("click",()=>{r=null,p.clear(),h="",u=null,_()}),s.querySelectorAll("[data-fam-add-to]").forEach(N=>{N.addEventListener("click",()=>{r=N.dataset.famAddTo||null,p.clear(),h="",u=null,m=null,_()})}),s.querySelector("#fam-title-input")?.addEventListener("input",N=>{l=N.target.value}),s.querySelector("#fam-search-input")?.addEventListener("input",N=>{h=N.target.value,_();const C=s.querySelector("#fam-search-input");C&&(C.focus(),C.setSelectionRange(h.length,h.length))}),s.querySelectorAll("[data-fam-uid]").forEach(N=>{N.addEventListener("change",()=>{const C=N.dataset.famUid;C&&(N.checked?p.add(C):p.delete(C),_())})}),s.querySelector("#fam-create-submit")?.addEventListener("click",async()=>{if(b){if(p.size<1){u="Выберите хотя бы 1 ученика для добавления",_();return}c=!0,u=null,_();try{const C=await Na(b.room_id,[...p]);await v(),r=null,p.clear(),h="",c=!1,m=`✓ В чат «${b.title}» добавлено участников: ${C}`,_()}catch(C){c=!1,u=C.message,_()}return}const N=l.trim();if(N.length<2){u="Введите название чата (минимум 2 символа)",_();return}if(p.size<2){u="Выберите минимум 2 членов семьи",_();return}c=!0,u=null,_();try{await za(N,[...p]),f(),this.flash=`✓ Приватный семейный чат «${N}» создан (участников: ${p.size}). Он уже появился в их чатах.`,await e()}catch(C){c=!1,u=C.message,_()}})};s.addEventListener("click",b=>{b.target===s&&f()}),document.body.appendChild(s),_();try{await v()}catch(b){u=b.message}finally{o=!1,_()}}}const el=new en,tl=new Dn,sl=new _n,Hs=new Zn,Be=new Cn;let pt=null;function is(i){const e=document.getElementById("chat-open-btn");e&&(e.innerHTML=`<span class="chat-pill-label">Чат</span>${i>0?`<span class="bell-badge">${i>99?"99+":i}</span>`:""}`)}let mt=null;function at(){Ha(),pt&&(pt(),pt=null),mt&&(mt(),mt=null)}function al(){if(at(),!g.userId)return;const i=g.profile?.hide_online_status;Wa(g.userId,i),mt=Ua(g.userId),pt=Va(async()=>{if(!g.userId)return;const e=await Xs();g.unreadChat=e,is(e)},g.userId)}const Ws=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function xa(i){switch(i.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"cards":return{tab:"practice",practiceSub:"cards"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function wt(i){if(window.location.hash.includes("type=recovery"))return;const e=i==="home"?"":`#${i}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const Us=xa(window.location.hash),g={loading:!0,tab:Ws?"profile":Us.tab,practiceSubTab:Us.practiceSub??"words",overview:null,progression:null,focusExamId:null,autoStartPlacement:!1,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],listeningCompExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,unreadChat:0,authMode:"signin",passwordRecoveryMode:Ws,flash:null},We={ru:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Всё в порядке, интернет есть",offlineMsg:"Работает в офлайн-режиме"},tt:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Барысы да тәртиптә, интернет бар",offlineMsg:"Офлайн-режимда эшли"},uz:{online:"Onlayn",offline:"Oflayn",onlineMsg:"Hammasi joyida, internet bor",offlineMsg:"Oflayn rejimda ishlayapti"},"uz-Cyrl":{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳаммаси жойида, интернет бор",offlineMsg:"Офлайн режимда ишлаяпти"},tg:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳамааш хуб, интернет ҳаст",offlineMsg:"Дар режими офлайн кор мекунад"}};let ht=null,ft=null;function Ft(){ht!==null&&(window.clearTimeout(ht),ht=null),ft&&(ft(),ft=null),document.getElementById("ar-net-toast")?.remove()}function il(i){Ft();const e=We[O.prefs.lang]||We.ru,s=document.createElement("div");s.id="ar-net-toast",s.className=`ar-net-toast ${i?"online":"offline"}`,s.setAttribute("role","status"),s.innerHTML=`<span class="topbar-net-dot" aria-hidden="true"></span><span>${t(i?e.onlineMsg:e.offlineMsg)}</span>`,document.body.appendChild(s);const a=d=>{d.target?.closest("#ar-net-status-btn")||Ft()};window.setTimeout(()=>{document.addEventListener("pointerdown",a,{capture:!0,passive:!0}),ft=()=>{document.removeEventListener("pointerdown",a,{capture:!0})}},40),ht=window.setTimeout(()=>{Ft()},3e3)}function nl(i,e){const s=document.getElementById("ar-net-status-btn");if(!s)return;const a=We[O.prefs.lang]||We.ru;s.classList.toggle("online",i),s.classList.toggle("offline",!i),s.classList.toggle("syncing",e);const d=s.querySelector(".topbar-net-label");d&&(d.textContent=i?a.online:a.offline),s.setAttribute("aria-label",i?a.onlineMsg:a.offlineMsg)}function ll(i,e){return i==="admin"?q(e,"role_admin"):i==="teacher"?q(e,"role_teacher"):q(e,"role_student")}function J(i,e){K.stop(),Ee(),g.tab==="live"&&i!=="live"&&Be.unmount(),e?.practiceSub&&(g.practiceSubTab=e.practiceSub),(e?.resetModule||i==="study"&&g.tab==="study")&&(g.activeModuleId=null),g.activeLesson=null,g.activeSkill=null,g.tab=i,wt(i),ee(),window.scrollTo(0,0)}async function Fe(){if(g.userId){const{data:i}=await x.from("profiles").select("*").eq("id",g.userId).maybeSingle();i&&(g.profile=i),va(g.userId)}g.progression=await st(g.overview,g.userId,g.profile)}function $t(){O.openModal({userId:g.userId,userEmail:g.userEmail,profile:g.profile,onProfileNameUpdated:i=>{g.profile&&(g.profile.full_name=i),ee()},onLanguageChanged:async i=>{if(g.profile&&(g.profile.lang=i),g.overview=await Yt(i),g.progression=await st(g.overview,g.userId,g.profile),g.activeLesson){const e=g.overview.lessons.find(s=>s.id===g.activeLesson.lesson.id)??g.activeLesson.lesson;g.activeLesson=await Xt(e,!0,i)}ee()},onSignOut:async()=>{g.userId&&await Promise.all([Zs(g.userId),ea()]).catch(()=>{}),await x.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,yt(),at(),g.flash=q(O.prefs.lang,"auth_signed_out"),ee()},onAccountDeleted:async()=>{g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,yt(),at(),g.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",J("home")}})}const Lt="arabic_room_pending_invite_v1";function rl(){try{const i=new URLSearchParams(window.location.search),e=(i.get("invite")||"").trim().toUpperCase();if(e&&e.length>=4){localStorage.setItem(Lt,e),i.delete("invite");const s=i.toString();history.replaceState(null,"",`${window.location.pathname}${s?`?${s}`:""}${window.location.hash}`)}}catch{}}function ka(){try{return(localStorage.getItem(Lt)||"").trim().toUpperCase()}catch{return""}}function Vs(){try{localStorage.removeItem(Lt)}catch{}}let ke=0,Ze=null;function Gs(i){if(!g.userId||!g.overview){Ze=i;return}if(Ze=null,i.lessonId){const e=g.overview.lessons.find(s=>s.id===i.lessonId);e?xt(e,"study"):J("study");return}if(i.examId){g.focusExamId=i.examId,J("exams");return}switch(i.target){case"chat":g.userId&&Ys({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,initialRoomId:i.roomId,onUnreadChanged:e=>{g.unreadChat=e,is(e)}});return;case"live":J("live");return;case"exams":J("exams");return;case"study":J("study");return;case"practice":J("practice");return;case"homework":case"profile":J("profile");return;case"notifications":default:g.userId&&$a({studentId:g.userId,onUnreadChanged:e=>{g.unreadNotifications=e,ee()},onOpenHomework:()=>J("profile"),onOpenLive:()=>J("live")});return}}async function Ne(){const i=++ke;rl(),Oa({onOAuthCompleted:()=>{g.flash=null,Ne()},onPasswordRecovery:()=>{g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",ee()},onInviteCodeReceived:e=>{try{localStorage.setItem(Lt,e)}catch{}Ne()},onPushTapped:e=>{Gs(e)},onBackButton:()=>{if(Ga())return!0;const e=document.getElementById("ar-notif-backdrop");if(e)return e.remove(),!0;if(document.getElementById("arabic-room-settings-overlay"))return O.closeModal(),!0;const s=document.querySelector(".settings-backdrop, .modal-backdrop, .srs-modal-backdrop");return s?(s.remove(),!0):g.activeLesson?(K.stop(),g.activeLesson=null,g.tab=g.activeLessonReturnTab,wt(g.tab),ee(),!0):g.activeSkill?(K.stop(),g.activeSkill=null,g.skillExercises=[],ee(),!0):g.tab!=="home"?(g.tab="home",wt("home"),ee(),!0):!1}}),O.init(),Pa(()=>{g.overview&&g.userId&&st(g.overview,g.userId,g.profile).then(e=>{g.progression=e,ee()})}),ja(({online:e,syncing:s})=>{nl(e,s)}),g.loading=!0,ee();try{const{data:e}=await x.auth.getSession(),s=e.session?.user??null;if(g.userId=s?.id??null,g.userEmail=s?.email??null,s&&g.flash===q(O.prefs.lang,"auth_signed_out")&&(g.flash=null),!s){g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,yt(),at();const c=new URLSearchParams(window.location.search),u=c.get("error_description")||c.get("error");u&&(g.flash=`Ошибка входа через Google: ${u}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}let a=null;if(ie())try{const c=await x.from("profiles").select("*").eq("id",s.id).maybeSingle();if(i!==ke)return;a=c.data??null,a&&Fa(s.id,a)}catch{a=await hs(s.id)}else a=await hs(s.id);if(i!==ke)return;g.profile=a;try{const c=localStorage.getItem("arabic_room_preauth_lang");if(c&&Js.some(u=>u.code===c)&&(O.prefs.lang=c,g.profile))if(g.profile.lang!==c){g.profile.lang=c;const{error:u}=await x.from("profiles").update({lang:c}).eq("id",s.id);u||localStorage.removeItem("arabic_room_preauth_lang")}else localStorage.removeItem("arabic_room_preauth_lang")}catch{}if(i!==ke)return;O.syncFromProfile(g.profile);const d=O.prefs.lang,[n,r,o]=await Promise.all([Yt(d),ie()?x.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",s.id).is("read_at",null).then(c=>c.count??0,()=>0):Promise.resolve(0),ie()?Xs().catch(()=>0):Promise.resolve(0)]);if(i!==ke||(g.overview=n,g.progression=await st(n,g.userId,g.profile),i!==ke))return;g.unreadNotifications=r,g.unreadChat=o,ie()&&(al(),Ba(s.id))}catch(e){if(i!==ke)return;g.flash=`Ошибка загрузки данных: ${e.message}`}finally{if(i===ke&&(g.loading=!1,ee(),Ze&&g.userId&&g.overview)){const e=Ze;Ze=null,Gs(e)}}}async function xt(i,e){if(g.progression&&!g.progression.bypassLocks){const s=g.progression.lessons.get(i.id);if(s&&!s.unlocked){g.flash=s.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",ee();return}}if(kn(i.id),g.activeLessonReturnTab=e??(g.tab==="home"?"home":"study"),g.overview){const s=g.overview.chapters.find(a=>a.id===i.chapter_id);if(s){g.activeModuleId=s.module_id;const a=g.overview.modules.find(d=>d.id===s.module_id);a&&(g.selectedLevelId=a.level_id)}}g.loading=!0,ee();try{g.activeLesson=await Xt(i,!1,O.prefs.lang)}catch(s){g.flash=`Не удалось открыть урок: ${s.message}`}finally{g.loading=!1,ee(),window.scrollTo(0,0)}}async function ol(i){g.loading=!0,ee();try{const e=(g.overview?.lessons??[]).map(l=>l.id),s=g.progression&&!g.progression.bypassLocks?e.filter(l=>g.progression.unlockedLessonIds.has(l)):e;let a=x.from("exercises").select("*").eq("skill",i).neq("type","listening_comprehension").eq("status","published").eq("is_exam_pool",!1);s.length>0&&(a=a.in("lesson_id",s));let d=[];if(i==="listening"){let l=x.from("exercises").select("*").eq("type","listening_comprehension").eq("status","published");s.length>0&&(l=l.in("lesson_id",s));const{data:h}=await l,p=new Map((g.overview?.lessons??[]).map(f=>[f.id,f.sort]));d=[...h??[]].sort((f,v)=>(p.get(f.lesson_id??0)??999)-(p.get(v.lesson_id??0)??999))}const{data:n,error:r}=await a.order("sort").limit(48);if(r)throw r;const o=[...n??[]];for(let l=o.length-1;l>0;l--){const h=Math.floor(Math.random()*(l+1));[o[l],o[h]]=[o[h],o[l]]}const c=o.slice(0,12),u=O.prefs.lang;let m=c;if(u!=="ru"&&c.length>0){const{data:l}=await x.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",u).eq("status","published").in("entity_id",c.map(h=>String(h.id)));if(l?.length){const h=new Map;for(const p of l)p.text&&h.set(`${p.entity_id}:${p.field}`,p.text);m=c.map(p=>({...p,prompt_ru:h.get(`${p.id}:prompt_ru`)??h.get(`${p.id}:text`)??p.prompt_ru,explanation:h.get(`${p.id}:explanation`)??p.explanation,payload:Qs(p.payload,h.get(`${p.id}:payload_json`))}))}}m.length===0&&d.length===0?(g.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",g.activeSkill=null,g.skillExercises=[],g.listeningCompExercises=[]):(g.flash=null,g.activeSkill=i,g.skillExercises=m,g.listeningCompExercises=d)}catch(e){g.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{g.loading=!1,ee()}}function ee(){const i=document.getElementById("app");if(!i)return;const e=g.profile,s=O.prefs.lang,a=e?.role==="teacher"||e?.role==="admin",d=e?.role==="admin",n=a||e?.study_mode==="group",r=!g.userId||g.passwordRecoveryMode,o=!!(g.profile?.onboarding_completed_at||g.profile?.study_mode==="group"||(g.profile?.xp??0)>0),c=!!(!r&&g.profile&&g.profile.role==="student"&&(!o||ka())),u=r||c,m=g.tab==="teacher"||g.tab==="admin"?"profile":g.tab;i.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        ${u?"":(()=>{const f=ie(),v=We[s]||We.ru;return`<button
                  type="button"
                  class="topbar-net-pill ${f?"online":"offline"}"
                  id="ar-net-status-btn"
                  aria-label="${t(f?v.onlineMsg:v.offlineMsg)}"
                >
                  <span class="topbar-net-dot" aria-hidden="true"></span>
                  <span class="topbar-net-label">${t(f?v.online:v.offline)}</span>
                </button>`})()}

        ${u||!n?"":`<button
                 type="button"
                 class="topbar-live-pill ${g.tab==="live"?"active":""}"
                 data-goto-tab="live"
                 title="${t(a?q(s,"nav_live_teacher"):q(s,"nav_live_student"))}"
               >
                 ${on}
                 <span>${t(a?q(s,"nav_live_teacher"):q(s,"nav_live_student"))}</span>
               </button>`}

        ${g.userEmail&&!u?`<span class="topbar-user-meta small muted">${t(e?.full_name||g.userEmail)} · <b>${t(ll(e?.role,s))}</b></span>`:""}

        ${g.userId&&!u&&n?`<button type="button" class="bell-btn" id="chat-open-btn" title="Чат" aria-label="Чат">
                 <span class="chat-pill-label">Чат</span>
                 ${g.unreadChat>0?`<span class="bell-badge">${g.unreadChat>99?"99+":g.unreadChat}</span>`:""}
               </button>
               <button type="button" class="bell-btn" id="notif-bell-btn" title="${t(q(s,"notifications"))}" aria-label="${t(q(s,"notifications"))}">
                 ${Ds}
                 ${g.unreadNotifications>0?`<span class="bell-badge">${g.unreadNotifications>99?"99+":g.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${t(q(s,"settings"))}" aria-label="${t(q(s,"settings"))}">
          ${Da}
        </button>
      </div>

      ${g.activeLesson||u?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${g.tab==="home"?"active":""}" data-goto-tab="home">
            ${Es}<span>${t(q(s,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="study"?"active":""}" data-goto-tab="study">
            ${qs}<span>${t(q(s,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${As}<span>${t(q(s,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${Is}<span>${t(q(s,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${Ts}<span>${t(q(s,"nav_profile"))}</span>
          </button>
          ${a?`<button type="button" class="nav-tab ${g.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${ha}<span>${t(q(s,"nav_teacher"))}</span>
                 </button>`:""}
          ${d?`<button type="button" class="nav-tab ${g.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${fa}<span>${t(q(s,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${g.activeLesson?"container-lesson":""} ${u?"container-auth-gate":""}" id="main-slot"></main>

    ${g.activeLesson||u?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${m==="home"?"active":""}" data-goto-tab="home">
          ${Es}
          <span>${t(q(s,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="study"?"active":""}" data-goto-tab="study">
          ${qs}
          <span>${t(q(s,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="practice"?"active":""}" data-goto-tab="practice">
          ${As}
          <span>${t(q(s,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="exams"?"active":""}" data-goto-tab="exams">
          ${Is}
          <span>${t(q(s,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="profile"?"active":""}" data-goto-tab="profile">
          ${Ts}
          <span>${t(q(s,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,i.querySelector("#brand-home")?.addEventListener("click",()=>{J("home",{resetModule:!0})}),i.querySelector("#ar-net-status-btn")?.addEventListener("click",f=>{f.stopPropagation(),il(ie())}),i.querySelector("#chat-open-btn")?.addEventListener("click",()=>{g.userId&&Ys({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,onUnreadChanged:f=>{g.unreadChat=f,is(f)}})}),i.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{g.userId&&$a({studentId:g.userId,onUnreadChanged:f=>{g.unreadNotifications=f;const v=document.getElementById("notif-bell-btn");v&&(v.innerHTML=`${Ds}${f>0?`<span class="bell-badge">${f>99?"99+":f}</span>`:""}`)},onOpenHomework:()=>{J("profile")},onOpenLive:()=>{J("live")}})}),i.querySelector("#settings-btn")?.addEventListener("click",$t),i.querySelectorAll("[data-goto-tab]").forEach(f=>{f.addEventListener("click",()=>{const v=f.dataset.gotoTab||"home";J(v)})});const l=i.querySelector("#main-slot");if(!l)return;if(g.loading){l.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(q(s,"loading"))}</p></div>`;return}if(r){gt(l);return}if(c){dl(l);return}if(g.activeLesson&&g.overview){const f=g.activeLesson;new Kn().mount(l,{bundle:f,characters:g.overview.characters,studentId:g.userId,initialHarakat:g.profile?.harakat_mode||"full",practicedWordIds:g.progression?.practicedWordIds,onPracticeLessonWords:()=>{const v=f.words.map(_=>_.id);xs({title:`Слова урока: ${f.lesson.title}`,targetWordIds:v,fallbackAllWordIds:[...g.progression?.unlockedWordIds??v],harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await Fe(),ee()}})},onBack:()=>{g.activeLesson=null,g.tab=g.activeLessonReturnTab,wt(g.tab),ee()},onProgressUpdated:async()=>{await Fe()}});return}const h=(f,v,_)=>{xs({title:`Слова главы: ${f}`,targetWordIds:v,fallbackAllWordIds:_,harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await Fe(),ee()}})},p=f=>{g.focusExamId=f,J("exams")};if(g.tab==="home")Ln(l,{userId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onOpenLesson:f=>xt(f,"home"),onOpenModuleInStudy:(f,v)=>{g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(v)?.unlocked===!1||(g.selectedLevelId=f,g.activeModuleId=v,J("study"))},onOpenStudyAll:()=>J("study",{resetModule:!0}),onOpenDailyNorm:()=>J("practice",{practiceSub:"words"}),onOpenPlacement:()=>{g.autoStartPlacement=!0,J("exams")},onOpenExams:()=>J("exams"),onOpenExamId:p,onPracticeChapterWords:h,onOpenLive:()=>J("live"),onOpenTeacher:()=>J("teacher"),onOpenAdmin:()=>J("admin")});else if(g.tab==="study")Xn(l,{overview:g.overview,profile:g.profile,progression:g.progression,selectedLevelId:g.selectedLevelId,activeModuleId:g.activeModuleId,flash:g.flash,onSelectLevel:f=>{g.selectedLevelId=f,g.activeModuleId=null,ee()},onSelectModule:f=>{f!==null&&g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(f)?.unlocked===!1||(g.activeModuleId=f,ee())},onOpenLesson:f=>xt(f,"study"),onPracticeChapterWords:h,onOpenExam:p});else if(g.tab==="practice"){const f=!!(g.progression&&!g.progression.bypassLocks);Fn(l,{subTab:g.practiceSubTab,activeSkill:g.activeSkill,skillExercises:g.skillExercises,listeningCompExercises:g.listeningCompExercises,studentId:g.userId,profile:g.profile,overview:g.overview,harakatMode:g.profile?.harakat_mode||"full",unlockedWordIds:f?g.progression.unlockedWordIds:null,unlockedLessonsCount:f?g.progression.unlockedLessonIds.size:void 0,totalLessonsCount:g.overview?.lessons.length,wordsSrsView:tl,onChangeSubTab:v=>{g.practiceSubTab=v,g.activeSkill=null,ee()},onStartSkill:v=>ol(v),onClearActiveSkill:()=>{g.activeSkill=null,ee()},onRequireSignIn:()=>J("profile"),onProfileUpdated:async()=>{await Fe()}})}else if(g.tab==="exams")sl.mount(l,{studentId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,focusExamId:g.focusExamId,onClearFocusExam:()=>{g.focusExamId=null},autoStartPlacement:g.autoStartPlacement,onClearAutoStartPlacement:()=>{g.autoStartPlacement=!1},harakatMode:g.profile?.harakat_mode||"full",onRequireSignIn:()=>J("profile"),onProfileUpdated:async()=>{await Fe()},onPlacementApplied:(f,v)=>{f&&(g.selectedLevelId=f,g.activeModuleId=null),g.flash=`${q(O.prefs.lang,"ex_diag_applied")}: ${v}!`,J("study")}});else if(g.tab==="live"){if(!n){l.innerHTML=`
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
      `,l.querySelector("#solo-live-goto-profile")?.addEventListener("click",()=>J("profile")),l.querySelector("#solo-live-goto-home")?.addEventListener("click",()=>J("home"));return}Be.mount(l,{userId:g.userId,profile:g.profile,onRequireSignIn:()=>{Be.unmount(),J("profile")},onOpenJoinGroup:()=>{Be.unmount(),J("profile")},onOpenAudienceSettings:()=>{Be.unmount(),Hs.selectSubTab("live_audience"),J("teacher")}})}else g.tab==="teacher"?g.userId?a?Hs.mount(l,{userId:g.userId,profile:g.profile,overview:g.overview,onOpenLiveClassroom:()=>J("live"),onOpenCourses:()=>J("study",{resetModule:!0}),onOpenExams:()=>J("exams")}):Sa(l,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):gt(l):g.tab==="admin"?cl(l):gt(l)}function Sa(i,e){i.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${t(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,i.querySelector("#denied-go-home")?.addEventListener("click",()=>J("home"))}function dl(i){const e=O.prefs.lang,s=ka();i.innerHTML=`
    ${g.flash?`<div class="card" style="margin:0 auto 16px;max-width:720px;border-color:var(--brand)">${t(g.flash)}</div>`:""}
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
  `,i.querySelector("#ob-choose-solo")?.addEventListener("click",async a=>{const d=a.currentTarget;d.disabled=!0,Vs();const n=new Date().toISOString();if(g.userId){const{error:r}=await x.rpc("complete_onboarding",{p_mode:"solo"});if(r){d.disabled=!1,g.flash=`Не удалось сохранить выбор: ${r.message}`,ee();return}g.profile&&(g.profile.study_mode="solo",g.profile.onboarding_completed_at=n)}g.flash=null,J("home")}),i.querySelector("#ob-group-form")?.addEventListener("submit",async a=>{a.preventDefault();const d=a.currentTarget,n=d.querySelector('button[type="submit"]'),r=new FormData(d),o=String(r.get("invite_code")||"").trim().toUpperCase();if(!o)return;n&&(n.disabled=!0);const{error:c}=await x.rpc("join_group",{p_code:o});if(c){n&&(n.disabled=!1),g.flash=`Не удалось присоединиться к группе: ${c.message}`,ee();return}Vs();const u=new Date().toISOString();g.userId&&(await x.rpc("complete_onboarding",{p_mode:"group"}),g.profile&&(g.profile.study_mode="group",g.profile.onboarding_completed_at=u)),g.flash="✓ Вы успешно присоединились к учебной группе преподавателя!",J("home")})}function gt(i){if(g.passwordRecoveryMode){i.innerHTML=`
      ${g.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${t(g.flash)}</div>`:""}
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
    `,i.querySelector("#cancel-recovery")?.addEventListener("click",()=>{g.passwordRecoveryMode=!1,g.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),ee()});return}if(!g.userEmail||!g.userId){const e=g.authMode==="signup",s=g.authMode==="forgot",a=O.prefs.lang;i.innerHTML=`
      ${g.flash?`<div class="auth-flash">${t(g.flash)}</div>`:""}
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
              ${Js.map(d=>`<button type="button" class="auth-lang-pill ${a===d.code?"active":""}" data-auth-lang="${d.code}">${t(d.native)}</button>`).join("")}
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
                 ${Ke()==="ios"?`<button class="btn-apple" type="button" id="apple-auth-btn" style="margin-top:8px">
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
    `,i.querySelectorAll("[data-auth-lang]").forEach(d=>{d.addEventListener("click",()=>{const n=d.dataset.authLang;if(n){O.prefs.lang=n;try{localStorage.setItem("arabic_room_prefs_v1",JSON.stringify(O.prefs)),localStorage.setItem("arabic_room_preauth_lang",n)}catch{}document.documentElement.lang=n,ee()}})}),i.querySelector("#google-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",O.prefs.lang)}catch{}const{error:r}=await fs("google");r&&(n.disabled=!1,g.flash=`Не удалось войти через Google: ${r}`,ee())}),i.querySelector("#apple-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",O.prefs.lang)}catch{}const{error:r}=await fs("apple");r&&(n.disabled=!1,g.flash=`Не удалось войти через Apple: ${r}`,ee())}),i.querySelector("#toggle-auth")?.addEventListener("click",()=>{g.authMode=g.authMode==="signin"?"signup":"signin",g.flash=null,ee()}),i.querySelector("#goto-forgot")?.addEventListener("click",()=>{g.authMode="forgot",g.flash=null,ee()}),i.querySelector("#back-to-signin")?.addEventListener("click",()=>{g.authMode="signin",g.flash=null,ee()}),i.querySelector("#guest-open-settings")?.addEventListener("click",$t),i.querySelector("#guest-open-live")?.addEventListener("click",()=>J("live"));return}i.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',Un(i,{userId:g.userId,userEmail:g.userEmail,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onSignOut:async()=>{g.userId&&await Promise.all([Zs(g.userId),ea()]).catch(()=>{}),await x.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,yt(),at(),g.flash=q(O.prefs.lang,"auth_signed_out"),ee()},onOpenSettings:$t,onOpenLive:()=>J("live"),onOpenTeacher:()=>J("teacher"),onOpenAdmin:()=>J("admin"),onOpenTab:e=>{g.flash=null,J(e)},onOpenLesson:e=>{g.flash=null,xt(e,"profile")},onProfileRefresh:async()=>{await Fe()}})}function cl(i){if(g.profile?.role==="admin"){el.mount(i,{profile:g.profile,onCurriculumChanged:async()=>{g.overview=await Yt(O.prefs.lang),g.progression=await st(g.overview,g.userId,g.profile)},onOpenExamsManager:()=>J("exams"),onOpenLiveConfig:()=>J("live"),onOpenPlatformSettings:$t});return}if(!g.userId){gt(i);return}Sa(i,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async i=>{const e=i.target;if(e.id==="auth-form"){i.preventDefault();const s=new FormData(e),a=String(s.get("email")||"").trim(),d=String(s.get("password")||""),n=String(s.get("full_name")||"").trim();if(g.authMode==="forgot"){const r=gs(),{error:o}=await x.auth.resetPasswordForEmail(a,{redirectTo:r});g.flash=o?`Не удалось отправить письмо: ${o.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",g.authMode="signin",ee();return}if(g.authMode==="signup"){const{error:r}=await x.auth.signUp({email:a,password:d,options:{emailRedirectTo:gs(),data:{full_name:n,lang:O.prefs.lang}}});g.flash=r?`Ошибка регистрации: ${r.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:r}=await x.auth.signInWithPassword({email:a,password:d});g.flash=r?`Ошибка входа: ${r.message}`:null}await Ne()}else if(e.id==="new-password-form"){i.preventDefault();const s=new FormData(e),a=String(s.get("new_password")||""),d=String(s.get("confirm_password")||"");if(a.length<6){g.flash="Пароль должен содержать не менее 6 символов.",ee();return}if(a!==d){g.flash="Введённые пароли не совпадают.",ee();return}const{error:n}=await x.auth.updateUser({password:a});if(n){g.flash=`Ошибка обновления пароля: ${n.message}`,ee();return}g.passwordRecoveryMode=!1,g.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await Ne()}else if(e.id==="join-group-form"){i.preventDefault();const s=new FormData(e),a=String(s.get("code")||"").trim();if(!a)return;const{error:d}=await x.rpc("join_group",{p_code:a});g.flash=d?`Ошибка: ${d.message}`:"Вы успешно присоединились к учебной группе!",await Ne()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const i=xa(window.location.hash);i.practiceSub&&(g.practiceSubTab=i.practiceSub),g.tab!==i.tab&&(g.tab==="live"&&i.tab!=="live"&&Be.unmount(),g.activeLesson=null,g.activeSkill=null,g.tab=i.tab,ee())});x.auth.onAuthStateChange((i,e)=>{if(i==="PASSWORD_RECOVERY"){g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",ee();return}i==="SIGNED_IN"&&e?.user&&(g.flash=null,window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),g.userId!==e.user.id&&Ne())});Ne();
